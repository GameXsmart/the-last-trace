/* ============================================================
   net.js — transport for co-op play.

   Two backends, chosen automatically:

   1. RELAY  — a WebSocket at ws(s)://<host>/ws, provided by the
      optional zero-dependency server in /server/relay.js.
      Works across devices, networks and machines.

   2. TABLE  — BroadcastChannel, keyed by the team code.
      Needs no server at all and works between tabs and windows
      of the same browser on one machine. This is the fallback
      when the page is opened straight from disk.

   The rest of the game does not care which one is in use.
   ============================================================ */
(function (T) {
  'use strict';

  const NAMES = ['RAVEN', 'MAGPIE', 'HALLOW', 'VESPER', 'CINDER', 'MARLOW', 'QUILL', 'ASHFORD',
    'BRIAR', 'CORVID', 'DUSK', 'ELDER', 'FEN', 'GRIST', 'HOLLOW', 'IVORY', 'JACKDAW', 'KESTREL'];
  const COLOURS = ['#c8392f', '#d99a2b', '#4f9d69', '#4d7ea8', '#8a6bb1', '#c9705b', '#5fa8a3', '#b0894a'];

  const N = T.net = {
    mode: null,          // 'relay' | 'table' | null
    code: null,
    self: null,          // {id, name, colour}
    open: false,
    peers: {},           // id -> {id,name,colour,panel,seen,host}
    isHost: false,
    _h: {},              // handlers
    _ws: null, _bc: null, _beat: null, _reap: null,

    /* ---------------- identity ---------------- */
    makeIdentity(name) {
      const id = T.uid('d');
      const r = T.rng(id);
      return {
        id: id,
        name: (name && name.trim().slice(0, 14).toUpperCase()) || ('DET. ' + NAMES[Math.floor(r() * NAMES.length)]),
        colour: COLOURS[Math.floor(r() * COLOURS.length)]
      };
    },

    newCode() {
      const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let s = '';
      for (let i = 0; i < 6; i++) s += A[Math.floor(Math.random() * A.length)];
      return s.slice(0, 3) + '-' + s.slice(3);
    },

    /* ---------------- events ---------------- */
    on(type, fn) { (this._h[type] = this._h[type] || []).push(fn); },
    _emit(type, msg) { (this._h[type] || []).forEach(f => { try { f(msg); } catch (e) { console.error(e); } }); },

    /* ---------------- lifecycle ---------------- */
    connect(opts) {
      const self = this;
      this.disconnect(true);
      this.code = String(opts.code || '').toUpperCase();
      this.self = opts.identity || this.makeIdentity(opts.name);
      this.isHost = !!opts.host;
      this.peers = {};

      return new Promise(resolve => {
        const done = mode => {
          self.mode = mode; self.open = true;
          self._startBeat();
          self._emit('status', { mode: mode, open: true });
          self.send('hello', self._me());
          resolve({ mode: mode });
        };

        // Relay is only possible over http(s)
        if (!/^https?:$/.test(location.protocol) || opts.forceTable) { self._openTable(); done('table'); return; }

        let settled = false;
        const url = (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws';
        let ws;
        try { ws = new WebSocket(url); } catch (e) { self._openTable(); done('table'); return; }

        const fail = () => {
          if (settled) return; settled = true;
          try { ws.close(); } catch (e) {}
          self._openTable(); done('table');
        };
        const timer = setTimeout(fail, 1800);

        ws.onopen = () => {
          if (settled) return; settled = true; clearTimeout(timer);
          self._ws = ws;
          ws.send(JSON.stringify({ t: 'join', room: self.code, from: self.self.id }));
          done('relay');
        };
        ws.onerror = fail;
        ws.onclose = () => {
          if (!settled) { fail(); return; }
          if (self._ws === ws) { self.open = false; self._emit('status', { mode: self.mode, open: false }); }
        };
        ws.onmessage = ev => {
          let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
          self._inbound(m);
        };
      });
    },

    /* The "table" transport runs two carriers at once and de-duplicates,
       because neither one works everywhere:
         · BroadcastChannel is instant, but pages opened straight from
           disk have opaque origins and never hear each other.
         · A localStorage key plus the `storage` event does reach other
           file:// windows, which is the only thing that does.
       Whichever arrives first wins; the other is discarded by id.      */
    _openTable() {
      const self = this;
      this._busKey = 'tlt.bus.' + this.code;

      if (typeof BroadcastChannel !== 'undefined') {
        try {
          this._bc = new BroadcastChannel('tlt.room.' + this.code);
          this._bc.onmessage = ev => self._inbound(ev.data);
        } catch (e) { this._bc = null; }
      }

      this._onStorage = ev => {
        if (ev.key !== self._busKey || !ev.newValue) return;
        let m; try { m = JSON.parse(ev.newValue); } catch (e) { return; }
        self._inbound(m);
      };
      window.addEventListener('storage', this._onStorage);
    },

    _tableSend(msg) {
      if (this._bc) { try { this._bc.postMessage(msg); } catch (e) {} }
      if (this._busKey) {
        try { localStorage.setItem(this._busKey, JSON.stringify(msg)); }
        catch (e) { /* quota or private mode — BroadcastChannel may still carry it */ }
      }
    },

    disconnect(quiet) {
      if (this.open && !quiet) this.send('bye', {});
      if (this._ws) { try { this._ws.close(); } catch (e) {} this._ws = null; }
      if (this._bc) { try { this._bc.close(); } catch (e) {} this._bc = null; }
      if (this._onStorage) { window.removeEventListener('storage', this._onStorage); this._onStorage = null; }
      this._busKey = null; this._seen = [];
      if (this._beat) { clearInterval(this._beat); this._beat = null; }
      if (this._reap) { clearInterval(this._reap); this._reap = null; }
      this.open = false; this.mode = null; this.peers = {};
      if (!quiet) this._emit('status', { mode: null, open: false });
    },

    _me() {
      return {
        id: this.self.id, name: this.self.name, colour: this.self.colour,
        panel: T.ui ? T.ui.curPanel : null,
        caseId: T.engine && T.engine.active ? T.engine.active.id : null,
        host: this.isHost
      };
    },

    _startBeat() {
      const self = this;
      this._beat = setInterval(() => { if (self.open) self.send('hello', self._me()); }, 4000);
      this._reap = setInterval(() => {
        const now = Date.now(); let changed = false;
        Object.keys(self.peers).forEach(k => {
          if (now - self.peers[k].seen > 14000) { delete self.peers[k]; changed = true; }
        });
        if (changed) self._emit('roster', self.peers);
      }, 5000);
    },

    /* ---------------- messaging ---------------- */
    send(type, payload) {
      if (!this.open && type !== 'hello') return;
      const msg = {
        t: type, from: this.self.id, room: this.code, d: payload,
        ts: Date.now(), m: T.uid('m')
      };
      if (this._ws && this._ws.readyState === 1) this._ws.send(JSON.stringify(msg));
      else this._tableSend(msg);
    },

    /* direct-ish message: relay broadcasts, receiver filters */
    to(id, type, payload) { this.send(type, Object.assign({ _to: id }, payload)); },

    _seen: [],
    _dupe(id) {
      if (!id) return false;
      if (this._seen.indexOf(id) >= 0) return true;
      this._seen.push(id);
      if (this._seen.length > 240) this._seen.splice(0, 120);
      return false;
    },

    _inbound(m) {
      if (!m || !m.t) return;
      if (m.from === this.self.id) return;                     // never echo self
      if (this._dupe(m.m)) return;                             // both carriers delivered it
      if (m.room && m.room !== this.code) return;
      if (m.d && m.d._to && m.d._to !== this.self.id) return;  // addressed elsewhere

      if (m.t === 'hello') {
        const was = this.peers[m.from];
        this.peers[m.from] = Object.assign({}, m.d, { id: m.from, seen: Date.now() });
        if (!was) {
          this._emit('join', this.peers[m.from]);
          this.send('hello', this._me());                        // answer so they see us
        }
        this._emit('roster', this.peers);
        return;
      }
      if (m.t === 'bye') {
        const p = this.peers[m.from];
        delete this.peers[m.from];
        this._emit('leave', p || { id: m.from, name: '—' });
        this._emit('roster', this.peers);
        return;
      }
      this._emit(m.t, { from: m.from, peer: this.peers[m.from], d: m.d, ts: m.ts });
    },

    peerList() {
      return Object.keys(this.peers).map(k => this.peers[k])
        .sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    },
    count() { return this.peerList().length + (this.open ? 1 : 0); }
  };
})(window.TLT);
