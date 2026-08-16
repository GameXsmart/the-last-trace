/* ============================================================
   server/relay.js — OPTIONAL.

   The game is fully playable by opening index.html in a browser,
   and co-op works between windows of that browser with no server
   at all. This file exists for one reason: playing co-op across
   different devices.

   It serves the game folder over HTTP and relays team-room
   traffic over WebSocket. Zero dependencies — Node's own modules
   and a hand-rolled RFC 6455 implementation, because installing
   a package tree for eighty lines of framing would be silly.

       node server/relay.js            (port 8080)
       node server/relay.js 3000       (any port)

   Then open the printed address on every device that is playing.
   ============================================================ */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

/* Port: an explicit argument wins, then the platform's $PORT, then 8080.
   Managed hosts (Render, Railway, Fly, Heroku…) inject $PORT and expect
   the process to bind it on all interfaces, which is Node's default. */
const PORT = parseInt(process.argv[2], 10) || parseInt(process.env.PORT, 10) || 8080;
const HOST = process.env.HOST || '0.0.0.0';
const ROOT = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8'
};

/* ---------------------------------------------------------- */
/* static file serving                                        */
/* ---------------------------------------------------------- */
const server = http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(req.url.split('?')[0]); }
  catch (e) { res.writeHead(400).end('bad request'); return; }   // malformed %-escape
  if (rel === '/' || rel === '') rel = '/index.html';

  const file = path.resolve(ROOT, path.normalize(rel).replace(/^[/\\]+/, ''));

  // Stay inside the game folder. The separator matters: without it a sibling
  // directory whose name merely starts with ROOT's would pass.
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
    res.writeHead(403).end('forbidden'); return;
  }
  // Never serve dotfiles. This gets deployed from a checkout that may still
  // contain .git, .env or .claude, and none of that is anyone's business.
  if (path.relative(ROOT, file).split(/[\\/]/).some(seg => seg.startsWith('.'))) {
    res.writeHead(404).end('not found'); return;
  }

  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': st.size,
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(file).pipe(res);
  });
});

/* ---------------------------------------------------------- */
/* websocket relay                                            */
/* ---------------------------------------------------------- */
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const rooms = new Map();   // code -> Set(socket)

server.on('upgrade', (req, socket) => {
  if (req.url.split('?')[0] !== '/ws') { socket.destroy(); return; }
  const key = req.headers['sec-websocket-key'];
  if (!key) { socket.destroy(); return; }

  const accept = crypto.createHash('sha1').update(key + GUID).digest('base64');
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    'Sec-WebSocket-Accept: ' + accept + '\r\n\r\n'
  );
  socket.setNoDelay(true);

  const conn = { socket: socket, room: null, buf: Buffer.alloc(0), alive: true };

  socket.on('data', chunk => {
    conn.buf = Buffer.concat([conn.buf, chunk]);
    let frame;
    while ((frame = readFrame(conn.buf))) {
      conn.buf = conn.buf.slice(frame.total);
      if (frame.opcode === 0x8) { close(conn); return; }
      if (frame.opcode === 0x9) { socket.write(buildFrame(frame.payload, 0xA)); continue; }
      if (frame.opcode !== 0x1 && frame.opcode !== 0x2) continue;
      handle(conn, frame.payload.toString('utf8'));
    }
  });
  socket.on('error', () => close(conn));
  socket.on('close', () => close(conn));
});

function handle(conn, text) {
  let msg;
  try { msg = JSON.parse(text); } catch (e) { return; }
  if (!msg || !msg.room) return;
  const code = String(msg.room).toUpperCase().slice(0, 12);

  if (conn.room !== code) {
    leave(conn);
    conn.room = code;
    if (!rooms.has(code)) rooms.set(code, new Set());
    rooms.get(code).add(conn);
    log('join', code, rooms.get(code).size + ' in room');
  }
  if (msg.t === 'join') return;                 // handshake only

  const out = buildFrame(Buffer.from(text, 'utf8'), 0x1);
  rooms.get(code).forEach(c => {
    if (c === conn || !c.alive) return;
    try { c.socket.write(out); } catch (e) { close(c); }
  });
}

function leave(conn) {
  if (!conn.room || !rooms.has(conn.room)) return;
  const set = rooms.get(conn.room);
  set.delete(conn);
  if (!set.size) rooms.delete(conn.room);
  else log('left', conn.room, set.size + ' remain');
  conn.room = null;
}

function close(conn) {
  if (!conn.alive) return;
  conn.alive = false;
  leave(conn);
  try { conn.socket.destroy(); } catch (e) {}
}

/* ---- RFC 6455 framing (server side: read masked, write unmasked) ---- */
function readFrame(buf) {
  if (buf.length < 2) return null;
  const b0 = buf[0], b1 = buf[1];
  const opcode = b0 & 0x0f;
  const masked = (b1 & 0x80) === 0x80;
  let len = b1 & 0x7f;
  let off = 2;

  if (len === 126) { if (buf.length < off + 2) return null; len = buf.readUInt16BE(off); off += 2; }
  else if (len === 127) {
    if (buf.length < off + 8) return null;
    const hi = buf.readUInt32BE(off), lo = buf.readUInt32BE(off + 4);
    if (hi !== 0) return null;                 // > 4GB: not happening here
    len = lo; off += 8;
  }

  let mask = null;
  if (masked) { if (buf.length < off + 4) return null; mask = buf.slice(off, off + 4); off += 4; }
  if (buf.length < off + len) return null;

  const payload = Buffer.from(buf.slice(off, off + len));
  if (mask) for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];

  return { opcode: opcode, payload: payload, total: off + len };
}

function buildFrame(payload, opcode) {
  const len = payload.length;
  let head;
  if (len < 126) { head = Buffer.alloc(2); head[1] = len; }
  else if (len < 65536) { head = Buffer.alloc(4); head[1] = 126; head.writeUInt16BE(len, 2); }
  else { head = Buffer.alloc(10); head[1] = 127; head.writeUInt32BE(0, 2); head.writeUInt32BE(len, 6); }
  head[0] = 0x80 | opcode;
  return Buffer.concat([head, payload]);
}

/* ---------------------------------------------------------- */
function log() {
  const t = new Date().toLocaleTimeString();
  console.log('[' + t + ']', Array.prototype.join.call(arguments, ' '));
}

function addresses() {
  const out = ['http://localhost:' + PORT];
  const ni = os.networkInterfaces();
  Object.keys(ni).forEach(k => (ni[k] || []).forEach(a => {
    if (a.family === 'IPv4' && !a.internal) out.push('http://' + a.address + ':' + PORT);
  }));
  return out;
}

server.listen(PORT, HOST, () => {
  console.log('');
  console.log('  THE LAST TRACE — co-op relay');
  console.log('  ' + '-'.repeat(46));
  if (process.env.PORT) {
    // Managed host: the public URL belongs to the platform, not to us.
    console.log('    listening on ' + HOST + ':' + PORT);
    console.log('    serving ' + ROOT);
  } else {
    addresses().forEach(a => console.log('    ' + a));
  }
  console.log('');
  console.log('  Open the address on every device that is playing. One');
  console.log('  detective opens a team room, the rest join with the code.');
  console.log('');
});

/* Managed hosts stop a service with SIGTERM and expect a clean exit. */
['SIGTERM', 'SIGINT'].forEach(sig => process.on(sig, () => {
  console.log('\n  ' + sig + ' — closing ' + rooms.size + ' room(s).');
  rooms.forEach(set => set.forEach(c => close(c)));
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 2000).unref();
}));
