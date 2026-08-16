/* ============================================================
   engine.js — case runtime: state, discovery, gating, scoring
   ============================================================ */
(function (T) {
  'use strict';

  const E = T.engine = {
    active: null,      // case definition
    st: null,          // mutable state
    listeners: {},

    /* ---------------- events ---------------- */
    on(evt, fn) { (this.listeners[evt] = this.listeners[evt] || []).push(fn); return fn; },
    emit(evt, payload) { (this.listeners[evt] || []).forEach(f => { try { f(payload); } catch (e) { console.error(e); } }); },

    /* ---------------- lifecycle ---------------- */
    freshState(def) {
      return {
        caseId: def.id,
        discovered: [],       // evidence ids
        seen: [],             // evidence ids already viewed (for NEW badge)
        searched: [],         // spot ids
        asked: [],            // question ids
        flags: [],            // arbitrary story flags
        deductions: [],       // deduction ids made
        badDeductions: 0,
        prints: [],           // "unknownId>suspectId" comparisons run
        labDone: [],          // forensic ids released
        timeline: {},         // eventId -> slot time string
        timelineChecked: false,
        timelineScore: 0,
        notes: '',
        pins: [],
        board: { nodes: [], links: [], seq: 0 },
        hints: [],            // hint indices revealed
        accusations: [],      // {culprit,motive,method,opportunity,evidence,ok,ts}
        solved: false,
        elapsed: 0,
        startedISO: new Date().toISOString(),
        finalScore: 0, stars: 0
      };
    },

    start(caseId, resume) {
      const def = T.cases[caseId];
      if (!def) { console.error('no such case', caseId); return false; }
      this.active = def;
      const saved = resume ? T.save.getCase(caseId) : null;
      this.st = saved ? Object.assign(this.freshState(def), saved) : this.freshState(def);
      this.st.board = this.st.board || { nodes: [], links: [], seq: 0 };
      this._tickStart = Date.now();
      if (!saved) {
        // seed starting evidence
        (def.evidence || []).filter(e => e.source && e.source.kind === 'start')
          .forEach(e => this.st.discovered.push(e.id));
        (def.forensics || []).filter(f => f.available === true).forEach(f => this.st.labDone.push(f.id));
        (def.timeline && def.timeline.events || []).filter(ev => ev.fixed)
          .forEach(ev => { this.st.timeline[ev.id] = ev.time; });
      }
      this.recompute();
      this.persist();
      this.emit('case:start', def);
      return true;
    },

    stop() { this.persist(); this.active = null; this.st = null; },

    persist() {
      if (!this.active || !this.st) return;
      this.st.elapsed = this.elapsedMs();
      T.save.putCase(this.active.id, this.st);
    },

    elapsedMs() {
      if (!this.st) return 0;
      return (this.st.elapsed || 0) + (this._tickStart ? Date.now() - this._tickStart : 0);
    },
    resetClock() { this.st.elapsed = this.elapsedMs(); this._tickStart = Date.now(); },

    /* ---------------- lookups ---------------- */
    ev(id) { return (this.active.evidence || []).find(e => e.id === id); },
    doc(id) { return (this.active.documents || []).find(d => d.id === id); },
    sus(id) { return (this.active.suspects || []).find(s => s.id === id); },
    susName(id) { const s = this.sus(id); return s ? s.name : (id === 'victim' ? (this.active.victim.name) : id); },
    forensic(id) { return (this.active.forensics || []).find(f => f.id === id); },
    tlEvent(id) { return ((this.active.timeline || {}).events || []).find(e => e.id === id); },

    has(id) { return this.st.discovered.indexOf(id) >= 0; },
    flag(f) { return this.st.flags.indexOf(f) >= 0; },
    asked(q) { return this.st.asked.indexOf(q) >= 0; },
    didDeduce(d) { return this.st.deductions.indexOf(d) >= 0; },

    /* requirement expression:
       string  -> evidence id, or "flag:x", "q:x", "ded:x", "print:a>b"
       array   -> ALL must be true
       {any:[]}-> at least one                                            */
    meets(req) {
      if (!req) return true;
      if (Array.isArray(req)) return req.every(r => this.meets(r));
      if (typeof req === 'object') {
        if (req.any) return req.any.some(r => this.meets(r));
        if (req.not) return !this.meets(req.not);
        if (req.all) return req.all.every(r => this.meets(r));
        if (req.count) return req.of.filter(r => this.meets(r)).length >= req.count;
        return true;
      }
      const s = String(req);
      if (s.startsWith('flag:')) return this.flag(s.slice(5));
      if (s.startsWith('q:')) return this.asked(s.slice(2));
      if (s.startsWith('ded:')) return this.didDeduce(s.slice(4));
      if (s.startsWith('print:')) return this.st.prints.indexOf(s.slice(6)) >= 0;
      if (s.startsWith('lab:')) return this.st.labDone.indexOf(s.slice(4)) >= 0;
      return this.has(s);
    },

    /* ---------------- discovery ---------------- */
    discover(ids, opts) {
      opts = opts || {};
      const list = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
      const fresh = [];
      list.forEach(id => {
        if (this.has(id)) return;
        const e = this.ev(id);
        if (!e) { console.warn('[TLT] unknown evidence', id); return; }
        this.st.discovered.push(id);
        fresh.push(e);
      });
      if (fresh.length) {
        T.audio.play(opts.silent ? 'tick' : 'evidence');
        fresh.forEach(e => T.ui && T.ui.newEvidence(e));
        this.recompute();
        this.persist();
        this.emit('evidence:new', fresh);
      }
      return fresh;
    },

    setFlag(f) {
      const list = Array.isArray(f) ? f : [f];
      let changed = false;
      list.filter(Boolean).forEach(x => { if (!this.flag(x)) { this.st.flags.push(x); changed = true; } });
      if (changed) { this.recompute(); this.persist(); this.emit('flags', list); }
    },

    /* cascade: evidence with source.kind==='auto' appears once its requirement is met */
    recompute() {
      let loops = 0, again = true;
      while (again && loops++ < 8) {
        again = false;
        (this.active.evidence || []).forEach(e => {
          if (this.has(e.id)) return;
          if (e.source && e.source.kind === 'auto' && this.meets(e.source.req)) {
            this.st.discovered.push(e.id);
            T.ui && T.ui.newEvidence(e);
            again = true;
          }
        });
        (this.active.forensics || []).forEach(f => {
          if (this.st.labDone.indexOf(f.id) >= 0) return;
          if (f.autoReq && this.meets(f.autoReq)) { this.st.labDone.push(f.id); again = true; }
        });
      }
      this.emit('state:change');
    },

    /* ---------------- scene search ---------------- */
    searchSpot(spot) {
      if (this.st.searched.indexOf(spot.id) >= 0) return { already: true, found: [] };
      this.st.searched.push(spot.id);
      const found = this.discover(spot.yields || []);
      if (spot.flags) this.setFlag(spot.flags);
      if (!found.length) { T.audio.play('tick'); this.persist(); this.emit('state:change'); }
      return { already: false, found: found };
    },

    /* ---------------- questioning ---------------- */
    availableQuestions(suspectId) {
      const bank = (this.active.questioning || {})[suspectId] || [];
      return bank.filter(q => this.meets(q.req));
    },
    lockedCount(suspectId) {
      const bank = (this.active.questioning || {})[suspectId] || [];
      return bank.filter(q => !this.meets(q.req)).length;
    },
    hasNewQuestions(suspectId) {
      return this.availableQuestions(suspectId).some(q => !this.asked(q.id));
    },
    ask(suspectId, qid) {
      const bank = (this.active.questioning || {})[suspectId] || [];
      const q = bank.find(x => x.id === qid);
      if (!q) return null;
      if (!this.asked(qid)) this.st.asked.push(qid);
      if (q.reveals) this.discover(q.reveals);
      if (q.flags) this.setFlag(q.flags);
      this.persist(); this.emit('state:change');
      return q;
    },

    /* ---------------- fingerprints ---------------- */
    runPrint(unknownId, suspectId) {
      const key = unknownId + '>' + suspectId;
      const p = (this.active.prints || {}).unknown.find(u => u.id === unknownId);
      if (!p) return null;
      if (this.st.prints.indexOf(key) < 0) this.st.prints.push(key);
      const match = p.match === suspectId;
      if (match && p.reveals) this.discover(p.reveals);
      if (match && p.flags) this.setFlag(p.flags);
      this.persist(); this.emit('state:change');
      return { match: match, print: p };
    },

    /* ---------------- lab requests ---------------- */
    requestLab(fid) {
      const f = this.forensic(fid);
      if (!f || this.st.labDone.indexOf(fid) >= 0) return false;
      if (!this.meets(f.req)) return false;
      this.st.labDone.push(fid);
      if (f.reveals) this.discover(f.reveals);
      if (f.flags) this.setFlag(f.flags);
      T.audio.play('scan');
      this.persist(); this.emit('state:change');
      return true;
    },
    labAvailable() {
      return (this.active.forensics || []).filter(f =>
        this.st.labDone.indexOf(f.id) < 0 && this.meets(f.req));
    },

    /* ---------------- deductions ---------------- */
    tryDeduce(a, b) {
      const list = this.active.deductions || [];
      const hit = list.find(d => T.sameSet(d.pair, [a, b]));
      if (!hit) {
        this.st.badDeductions++;
        T.audio.play('nomatch');
        if (T.fx) T.fx.breakStreak();
        this.persist();
        return { ok: false };
      }
      const first = !this.didDeduce(hit.id);
      if (first) {
        this.st.deductions.push(hit.id);
        if (hit.unlocks) this.discover(hit.unlocks);
        if (hit.flags) this.setFlag(hit.flags);
        T.audio.play('deduce');
        if (T.fx) {
          T.fx.hitStreak();
          if (this.isPivotal(hit)) T.fx.breakthrough(hit.title, hit.text.split('. ')[0] + '.');
        }
      }
      this.persist(); this.emit('state:change');
      return { ok: true, deduction: hit, first: first };
    },

    /* a connection between two exhibits the file itself calls decisive */
    isPivotal(d) {
      return d.pair.every(id => { const e = this.ev(id); return e && e.critical; });
    },

    /* ---------------- timeline ---------------- */
    placeEvent(evId, time) { this.st.timeline[evId] = time; this.st.timelineChecked = false; this.persist(); this.emit('state:change'); },
    unplaceEvent(evId) { delete this.st.timeline[evId]; this.st.timelineChecked = false; this.persist(); this.emit('state:change'); },
    verifyTimeline() {
      const evs = ((this.active.timeline || {}).events || []).filter(e => this.timelineVisible(e));
      let right = 0, wrong = [];
      evs.forEach(e => {
        const placed = this.st.timeline[e.id];
        if (!placed) { wrong.push({ e: e, why: 'unplaced' }); return; }
        if (placed === e.time) right++;
        else wrong.push({ e: e, why: 'misplaced' });
      });
      this.st.timelineChecked = true;
      this.st.timelineScore = evs.length ? right / evs.length : 0;
      if (this.st.timelineScore === 1 && (this.active.timeline || {}).completeFlag)
        this.setFlag(this.active.timeline.completeFlag);
      this.persist(); this.emit('state:change');
      return { total: evs.length, right: right, wrong: wrong };
    },
    timelineVisible(e) { return !e.req || this.meets(e.req); },

    /* ---------------- hints ---------------- */
    availableHints() {
      return (this.active.hints || []).map((h, i) => ({
        i: i, hint: h,
        revealed: this.st.hints.indexOf(i) >= 0,
        unlocked: !h.req || this.meets(h.req)
      }));
    },
    revealHint(i) {
      if (this.st.hints.indexOf(i) < 0) { this.st.hints.push(i); T.audio.play('notify'); this.persist(); this.emit('state:change'); }
    },

    /* ---------------- notes / pins / board ---------------- */
    setNotes(txt) { this.st.notes = txt; this.persist(); },
    pin(kind, id, label) {
      if (this.st.pins.some(p => p.id === id && p.kind === kind)) return false;
      this.st.pins.push({ kind: kind, id: id, label: label });
      T.audio.play('pin'); this.persist(); this.emit('state:change'); return true;
    },
    unpin(kind, id) {
      this.st.pins = this.st.pins.filter(p => !(p.id === id && p.kind === kind));
      this.persist(); this.emit('state:change');
    },
    isPinned(kind, id) { return this.st.pins.some(p => p.id === id && p.kind === kind); },

    /* ---------------- progress metrics ---------------- */
    evidenceTotal() { return (this.active.evidence || []).length; },
    evidenceFound() { return this.st.discovered.length; },
    progress() {
      const def = this.active, st = this.st;
      const evT = this.evidenceTotal() || 1;
      const dedT = (def.deductions || []).length || 1;
      const qT = Object.keys(def.questioning || {}).reduce((n, k) => n + def.questioning[k].length, 0) || 1;
      return {
        evidence: st.discovered.length / evT,
        deductions: st.deductions.length / dedT,
        questions: st.asked.length / qT,
        overall: T.clamp((st.discovered.length / evT) * 0.55 + (st.deductions.length / dedT) * 0.30 +
          (st.asked.length / qT) * 0.15, 0, 1)
      };
    },

    /* ---------------- accusation & scoring ---------------- */
    evaluate(acc) {
      const sol = this.active.solution;
      const res = {
        culprit: acc.culprit === sol.culprit,
        motive: acc.motive === sol.motive,
        method: acc.method === sol.method,
        opportunity: acc.opportunity === sol.opportunity,
        evidence: 0, evidenceNeed: sol.evidenceNeed || 3,
        weak: []
      };
      const key = new Set(sol.keyEvidence || []);
      res.evidence = (acc.evidence || []).filter(id => key.has(id)).length;
      res.evidenceOk = res.evidence >= res.evidenceNeed;
      res.perfect = res.culprit && res.motive && res.method && res.opportunity && res.evidenceOk;

      if (!res.culprit) res.weak.push(this.active.wrongCulpritNote ||
        'The evidence does not converge on the individual you have named. Something in your chain of reasoning excludes them.');
      else {
        if (!res.motive) res.weak.push('Your stated motive is not supported by the record. Ask what this person stood to lose, not merely to gain.');
        if (!res.method) res.weak.push('The mechanism you propose is inconsistent with the physical and medical findings.');
        if (!res.opportunity) res.weak.push('The window you propose conflicts with at least one verified timestamp.');
        if (!res.evidenceOk) res.weak.push('Your supporting exhibits are thin. A prosecutor would need at least ' +
          res.evidenceNeed + ' items that speak directly to this theory; you have offered ' + res.evidence + '.');
      }
      return res;
    },

    submitAccusation(acc) {
      const res = this.evaluate(acc);
      this.st.accusations.push({
        culprit: acc.culprit, motive: acc.motive, method: acc.method,
        opportunity: acc.opportunity, evidence: acc.evidence.slice(),
        ok: res.perfect, ts: Date.now()
      });
      if (res.perfect) {
        this.st.solved = true;
        this.st.elapsed = this.elapsedMs();
        const sc = this.score();
        this.st.finalScore = sc.total; this.st.stars = sc.stars;
        T.save.putRecord(this.active.id, {
          solved: true, score: sc.total, stars: sc.stars, timeMs: this.st.elapsed,
          hints: this.st.hints.length, wrong: this.wrongCount(),
          evidence: this.st.discovered.length, evidenceTotal: this.evidenceTotal(),
          deductions: this.st.deductions.length,
          deductionsTotal: (this.active.deductions || []).length,
          timelineScore: this.st.timelineScore || 0,
          coop: !!(T.coop && T.coop.active),
          date: new Date().toISOString()
        });
        T.audio.play('solved');
      } else {
        T.audio.play('wrong');
        if (T.fx) T.fx.jolt();
      }
      this.persist(); this.emit('state:change');
      return res;
    },
    wrongCount() { return this.st.accusations.filter(a => !a.ok).length; },

    score() {
      const def = this.active, st = this.st;
      const evT = this.evidenceTotal() || 1;
      const dedT = (def.deductions || []).length || 1;
      const par = (def.parMinutes || 60) * 60000;
      const mins = this.elapsedMs();

      const evPts = Math.round(340 * (st.discovered.length / evT));
      const dedPts = Math.round(300 * (st.deductions.length / dedT));
      const tlPts = Math.round(120 * (st.timelineScore || 0));
      const solvePts = st.solved ? 240 : 0;
      // time bonus: full 100 at or under par, decaying to 0 at 3x par
      const tRatio = T.clamp((3 * par - mins) / (2 * par), 0, 1);
      const timePts = st.solved ? Math.round(100 * tRatio) : 0;
      const hintPen = -(st.hints.length * 22);
      const wrongPen = -(this.wrongCount() * 45);
      const badDedPen = -Math.min(60, st.badDeductions * 4);

      const total = Math.max(0, evPts + dedPts + tlPts + solvePts + timePts + hintPen + wrongPen + badDedPen);
      const max = 340 + 300 + 120 + 240 + 100;
      const pct = total / max;
      const stars = !st.solved ? 0 : pct >= 0.90 ? 5 : pct >= 0.76 ? 4 : pct >= 0.60 ? 3 : pct >= 0.42 ? 2 : 1;
      const RANK = ['INVESTIGATION INCOMPLETE', 'YOU MISSED EVERYTHING', 'ROOKIE', 'COMPETENT', 'EXCELLENT', 'MASTER DETECTIVE'];
      return {
        rows: [
          ['Evidence recovered', st.discovered.length + '/' + evT, evPts],
          ['Deductions confirmed', st.deductions.length + '/' + dedT, dedPts],
          ['Timeline accuracy', Math.round((st.timelineScore || 0) * 100) + '%', tlPts],
          ['Case closed', st.solved ? 'YES' : 'NO', solvePts],
          ['Time bonus', T.hhmmss(mins), timePts],
          ['Hints requested', String(st.hints.length), hintPen],
          ['False accusations', String(this.wrongCount()), wrongPen],
          ['Invalid link attempts', String(st.badDeductions), badDedPen]
        ],
        total: total, max: max, pct: pct, stars: stars, rank: RANK[stars]
      };
    }
  };

})(window.TLT);
