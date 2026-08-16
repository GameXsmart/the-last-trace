/* ============================================================
   coop.js — shared investigations.

   Every player runs the same deterministic case data, so the
   only thing that has to travel between them is INTENT:
   "searched this spot", "asked this question", "linked these two
   exhibits". Replaying an intent produces identical state on
   every machine, which keeps the wire traffic tiny and means a
   dropped packet can never corrupt a file.

   Also carries: chat, presence, shared pins, the shared board,
   and the case conference (co-op accusation).
   ============================================================ */
(function (T) {
  'use strict';

  let muted = false;   // true while replaying a remote action

  const C = T.coop = {
    active: false,
    chat: [],           // {id, name, colour, text, kind, card, ts, system}
    unread: 0,
    votes: {},          // peerId -> {culprit,motive,method,opportunity,evidence,ready}
    lastSyncFrom: null,

    /* ---------------- session ---------------- */
    start(opts) {
      const self = this;
      return T.net.connect(opts).then(res => {
        self.active = true;
        self.chat = []; self.unread = 0; self.votes = {};
        self.system((opts.host ? 'Team room opened' : 'Joined team room') + ' — code ' + T.net.code +
          ' · ' + (res.mode === 'relay' ? 'relay link' : 'local table link'));
        if (!opts.host) setTimeout(() => T.net.send('needsync', {}), 400);
        T.ui && T.ui.refreshChrome();
        return res;
      });
    },

    stop() {
      T.net.disconnect();
      this.active = false;
      this.votes = {};
      T.ui && T.ui.refreshChrome();
      T.ui && T.ui.toast('You have left the team room.', 'warn');
    },

    /* ---------------- chat ---------------- */
    say(text, card) {
      text = String(text || '').slice(0, 400);
      if (!text && !card) return;
      const m = {
        id: T.net.self.id, name: T.net.self.name, colour: T.net.self.colour,
        text: text, card: card || null, ts: Date.now()
      };
      this.chat.push(m); this._trim();
      T.net.send('chat', { text: text, card: card || null, name: m.name, colour: m.colour });
      this._paint();
    },
    system(text) {
      this.chat.push({ system: true, text: text, ts: Date.now() });
      this._trim(); this._paint();
    },
    _trim() { if (this.chat.length > 300) this.chat.splice(0, this.chat.length - 300); },
    _paint() {
      if (T.ui && T.ui.curPanel === 'team') T.ui.repaint();
      else { this.unread++; T.ui && T.ui.refreshChrome(); }
    },

    share(kind, id, label, note) {
      if (!this.active) { T.ui.toast('Not in a team room.', 'bad'); return; }
      this.say(note || '', { kind: kind, id: id, label: label });
      T.ui.toast('Shared with the team.', 'good');
    },

    /* ---------------- action mirroring ---------------- */
    broadcast(a) { if (!muted && this.active && T.net.open) T.net.send('act', a); },

    apply(a, who) {
      const E = T.engine;
      // Nothing to replay an intent against yet — ask for the file instead
      // of silently dropping it. Happens when you join before the host has
      // opened a case, or open a different one.
      if (!E.active) { T.net.send('needsync', {}); return; }
      muted = true;
      try {
        switch (a.a) {
          case 'search': {
            const sp = findSpot(a.id); if (sp) E.searchSpot(sp); break;
          }
          case 'ask': E.ask(a.s, a.q); break;
          case 'lab': E.requestLab(a.id); break;
          case 'print': E.runPrint(a.u, a.s); break;
          case 'deduce': E.tryDeduce(a.p[0], a.p[1]); break;
          case 'tl': E.placeEvent(a.id, a.t); break;
          case 'tlx': E.unplaceEvent(a.id); break;
          case 'tlv': E.verifyTimeline(); break;
          case 'hint': E.revealHint(a.i); break;
          case 'bnode': if (!E.st.board.nodes.some(n => n.nid === a.n.nid)) { E.st.board.nodes.push(a.n); E.st.board.seq = Math.max(E.st.board.seq || 0, +String(a.n.nid).slice(1) || 0); } break;
          case 'bmove': { const n = E.st.board.nodes.find(x => x.nid === a.nid); if (n) { n.x = a.x; n.y = a.y; } break; }
          case 'bdel': E.st.board.nodes = E.st.board.nodes.filter(n => n.nid !== a.nid);
            E.st.board.links = E.st.board.links.filter(l => l.a !== a.nid && l.b !== a.nid); break;
          case 'blink': E.st.board.links.push({ a: a.f, b: a.t2, label: a.l }); break;
          case 'bcut': E.st.board.links.splice(a.i, 1); break;
        }
      } finally { muted = false; }
      E.persist();
      this.feed(a, who);
      if (T.ui) { T.ui.refreshChrome(); if (T.ui.current === 'game') T.ui.repaint(); }
    },

    /* narrate a teammate's action in the chat feed */
    feed(a, who) {
      const E = T.engine, n = (who && who.name) || 'A DETECTIVE';
      let txt = null;
      switch (a.a) {
        case 'search': { const sp = findSpot(a.id); txt = 'examined **' + (sp ? sp.name : a.id) + '**'; break; }
        case 'ask': { const s = E.sus(a.s); txt = 'questioned **' + (s ? s.name : a.s) + '**'; break; }
        case 'lab': { const f = E.forensic(a.id); txt = 'authorised **' + (f ? f.title : a.id) + '**'; break; }
        case 'print': { const p = (E.active.prints || {}).unknown.find(u => u.id === a.u); txt = 'ran a print comparison on **' + (p ? p.item : a.u) + '**'; break; }
        case 'deduce': { const d = (E.active.deductions || []).find(x => T.sameSet(x.pair, a.p)); txt = d ? 'confirmed a connection: **' + d.title + '**' : null; break; }
        case 'tlv': txt = 'verified the timeline'; break;
        case 'hint': txt = 'requested guidance (−22 pts)'; break;
      }
      if (txt) { this.chat.push({ system: true, text: n + ' ' + txt, ts: Date.now() }); this._trim(); this._paint(); }
    },

    /* ---------------- state sync for late joiners ---------------- */
    snapshot() {
      const st = T.engine.st;
      return {
        caseId: st.caseId, discovered: st.discovered, searched: st.searched, asked: st.asked,
        flags: st.flags, deductions: st.deductions, prints: st.prints, labDone: st.labDone,
        timeline: st.timeline, timelineChecked: st.timelineChecked, timelineScore: st.timelineScore,
        board: st.board, hints: st.hints, seen: st.seen, elapsed: st.elapsed,
        accusations: st.accusations, solved: st.solved, badDeductions: st.badDeductions
      };
    },

    absorb(snap) {
      const E = T.engine;
      if (!snap || !snap.caseId) return;
      if (!E.active || E.active.id !== snap.caseId) {
        if (!T.cases[snap.caseId]) return;
        E.start(snap.caseId, false);
      }
      muted = true;
      Object.keys(snap).forEach(k => { if (k !== 'caseId') E.st[k] = snap[k]; });
      E.recompute();
      muted = false;
      E.persist();
      this.system('Case file synchronised from the team.');
      if (T.ui) { T.ui.buildNav(); if (T.ui.current !== 'game') T.app.enterGame(); else T.ui.repaint(); }
    },

    /* ---------------- case conference ---------------- */
    setVote(v) {
      this.votes[T.net.self.id] = Object.assign({ name: T.net.self.name, colour: T.net.self.colour }, v);
      T.net.send('vote', this.votes[T.net.self.id]);
      if (T.ui.curPanel === 'team') T.ui.repaint();
    },
    consensus() {
      const ids = [T.net.self.id].concat(T.net.peerList().map(p => p.id));
      const vs = ids.map(i => this.votes[i]).filter(v => v && v.ready);
      if (!vs.length || vs.length < ids.length) return { agreed: false, need: ids.length - vs.length, votes: vs, total: ids.length };
      const same = k => vs.every(v => v[k] === vs[0][k]);
      const agreed = same('culprit') && same('motive') && same('method') && same('opportunity');
      return { agreed: agreed, need: 0, votes: vs, total: ids.length, pick: vs[0] };
    },
    clearVotes() { this.votes = {}; T.net.send('votereset', {}); if (T.ui.curPanel === 'team') T.ui.repaint(); },

    /* ---------------- helpers ---------------- */
    label() {
      if (!this.active) return 'SOLO';
      return T.net.code + ' · ' + T.net.count();
    }
  };

  function findSpot(id) {
    const C2 = T.engine.active; if (!C2) return null;
    for (const l of (C2.locations || [])) {
      const s = (l.spots || []).find(x => x.id === id);
      if (s) return s;
    }
    return null;
  }

  /* ================= wire the engine ================= */
  function hook() {
    const E = T.engine;
    const wrap = (name, build) => {
      const orig = E[name];
      E[name] = function () {
        const r = orig.apply(E, arguments);
        if (!muted && C.active && T.net.open) {
          const a = build.apply(null, [].slice.call(arguments).concat([r]));
          if (a) T.net.send('act', a);
        }
        return r;
      };
    };
    wrap('searchSpot', (sp, r) => (r && !r.already) ? { a: 'search', id: sp.id } : null);
    wrap('ask', (s, q, r) => r ? { a: 'ask', s: s, q: q } : null);
    wrap('requestLab', (id, r) => r ? { a: 'lab', id: id } : null);
    wrap('runPrint', (u, s, r) => r ? { a: 'print', u: u, s: s } : null);
    wrap('tryDeduce', (a, b, r) => (r && r.ok && r.first) ? { a: 'deduce', p: [a, b] } : null);
    wrap('placeEvent', (id, t) => ({ a: 'tl', id: id, t: t }));
    wrap('unplaceEvent', id => ({ a: 'tlx', id: id }));
    wrap('verifyTimeline', () => ({ a: 'tlv' }));
    wrap('revealHint', i => ({ a: 'hint', i: i }));
  }

  /* ================= receive ================= */
  function listen() {
    const net = T.net;
    net.on('act', m => C.apply(m.d, m.peer));
    net.on('chat', m => {
      C.chat.push({
        id: m.from, name: (m.d.name || (m.peer && m.peer.name) || 'DETECTIVE'),
        colour: m.d.colour || (m.peer && m.peer.colour) || '#9aa3ad',
        text: m.d.text, card: m.d.card, ts: m.ts
      });
      C._trim();
      T.audio.play('notify');
      if (T.ui.curPanel !== 'team') {
        C.unread++;
        T.ui.toast('**' + (m.d.name || 'TEAM') + ':** ' + (m.d.text || (m.d.card ? 'shared ' + m.d.card.label : '')), '', 4200);
        T.ui.refreshChrome();
      } else T.ui.repaint();
    });
    net.on('needsync', m => {
      if (T.engine.active) net.to(m.from, 'sync', { snap: C.snapshot() });
    });
    net.on('sync', m => { if (m.d && m.d.snap) C.absorb(m.d.snap); });
    net.on('vote', m => { C.votes[m.from] = m.d; if (T.ui.curPanel === 'team') T.ui.repaint(); });
    net.on('votereset', () => { C.votes = {}; if (T.ui.curPanel === 'team') T.ui.repaint(); });
    net.on('verdict', m => {
      C.system('CONFERENCE FILED — ' + (m.d.ok ? 'ACCEPTED' : 'REJECTED'));
      if (m.d.ok) { T.engine.st.solved = true; T.engine.persist(); setTimeout(() => T.accuse.reveal(), 300); }
      else T.ui.toast('The prosecutor returned the team filing.', 'bad', 5000);
    });
    net.on('join', p => {
      C.system(p.name + ' joined the room.');
      T.audio.play('notify');
      T.ui.refreshChrome();
      // Offer the file unprompted. Covers the case where they joined an
      // empty room and asked for a sync before anyone had one to give.
      if (T.engine.active) setTimeout(() => net.to(p.id, 'sync', { snap: C.snapshot() }), 250);
    });
    net.on('leave', p => { C.system((p.name || 'A detective') + ' left the room.'); T.ui.refreshChrome(); });
    net.on('roster', () => { if (T.ui.curPanel === 'team') T.ui.repaint(); T.ui.refreshChrome(); });
    net.on('status', s => {
      if (!s.open && C.active) { C.system('Connection lost.'); T.ui.refreshChrome(); }
    });
  }

  hook(); listen();

  /* When someone opens a different case while the room is live, push the
     whole file at once rather than trying to reconcile two investigations. */
  T.engine.on('case:start', () => {
    if (!muted && C.active && T.net.open) {
      setTimeout(() => T.net.send('sync', { snap: C.snapshot() }), 200);
    }
  });

  /* board helpers used by panels/board.js when co-op is live */
  C.boardAdd = n => C.broadcast({ a: 'bnode', n: n });
  C.boardMove = (nid, x, y) => C.broadcast({ a: 'bmove', nid: nid, x: x, y: y });
  C.boardDel = nid => C.broadcast({ a: 'bdel', nid: nid });
  C.boardLink = (f, t2, l) => C.broadcast({ a: 'blink', f: f, t2: t2, l: l });
  C.boardCut = i => C.broadcast({ a: 'bcut', i: i });

})(window.TLT);
