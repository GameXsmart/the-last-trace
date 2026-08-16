/* ============================================================
   fx.js — the layer that makes the work feel like something:
   breakthrough moments, deduction streaks, the command palette,
   coach marks, commendations (badges) and career rank.
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el, $ = T.$;

  /* ---------------- career ranks ---------------- */
  const RANKS = [
    { at: 0, name: 'PROBATIONER', note: 'Signed in. Nothing closed.' },
    { at: 400, name: 'DETECTIVE CONSTABLE', note: 'One file behind you.' },
    { at: 1100, name: 'DETECTIVE SERGEANT', note: 'They stopped checking your paperwork.' },
    { at: 1900, name: 'DETECTIVE INSPECTOR', note: 'You get the ones nobody wants.' },
    { at: 2700, name: 'CHIEF INSPECTOR', note: 'You get the ones nobody solved.' },
    { at: 3400, name: 'DIVISIONAL LEAD', note: 'Division 9 answers to you now.' }
  ];
  T.rankFor = function (points) {
    let r = RANKS[0];
    RANKS.forEach(x => { if (points >= x.at) r = x; });
    const next = RANKS.find(x => x.at > points);
    return { rank: r, next: next, points: points, toNext: next ? next.at - points : 0 };
  };

  /* ---------------- commendations ---------------- */
  const BADGES = [
    { id: 'closed', n: 'CASE CLOSED', d: 'Close any investigation.', test: (r) => r.solved },
    { id: 'clean', n: 'CLEAN FILING', d: 'Close a case with no rejected accusation.', test: r => r.solved && !r.wrong },
    { id: 'unaided', n: 'UNAIDED', d: 'Close a case without requesting guidance.', test: r => r.solved && !r.hints },
    { id: 'complete', n: 'FULL FILE', d: 'Recover every exhibit in a case.', test: r => r.evidence >= r.evidenceTotal },
    { id: 'quick', n: 'INSIDE THE HOUR', d: 'Close a case under its estimated time.', test: (r, c) => r.solved && r.timeMs <= (c.parMinutes || 60) * 60000 },
    { id: 'chrono', n: 'CHRONOLOGIST', d: 'Reconstruct a full timeline exactly.', test: r => (r.timelineScore || 0) >= 1 },
    { id: 'linker', n: 'EVERY THREAD', d: 'Confirm every connection in a case.', test: r => r.deductions >= r.deductionsTotal },
    { id: 'five', n: 'MASTER DETECTIVE', d: 'Earn five stars on any case.', test: r => r.stars >= 5 },
    { id: 'coop', n: 'PARTNERS', d: 'Close a case in a team room.', test: r => r.solved && r.coop }
  ];
  T.BADGES = BADGES;

  T.badgesFor = function (caseId) {
    const r = T.save.getRecord(caseId), c = T.cases[caseId];
    if (!r || !c) return [];
    return BADGES.filter(b => { try { return b.test(r, c); } catch (e) { return false; } }).map(b => b.id);
  };
  T.allBadges = function () {
    const set = {};
    (T.ORDER || []).forEach(id => T.badgesFor(id).forEach(b => set[b] = true));
    return Object.keys(set);
  };
  T.careerPoints = function () {
    return (T.ORDER || []).reduce((n, id) => n + ((T.save.getRecord(id) || {}).score || 0), 0);
  };

  /* ---------------- breakthrough overlay ---------------- */
  let btBusy = false;
  T.fx = {
    breakthrough(title, sub, kind) {
      if (btBusy) return;
      btBusy = true;
      const reduced = document.body.classList.contains('reduced');
      const n = el('div', { class: 'bt ' + (kind || '') }, [
        el('div', { class: 'bt-rings' }),
        el('div', { class: 'bt-inner' }, [
          el('div', { class: 'bt-k', text: kind === 'bad' ? 'CONTRADICTION' : 'BREAKTHROUGH' }),
          el('div', { class: 'bt-t', text: title }),
          sub ? el('div', { class: 'bt-s', html: T.rich(sub) }) : null
        ])
      ]);
      document.body.appendChild(n);
      T.audio.play(kind === 'bad' ? 'wrong' : 'deduce');
      setTimeout(() => { n.classList.add('out'); setTimeout(() => { n.remove(); btBusy = false; }, 500); }, reduced ? 900 : 2100);
    },

    /* deduction streak */
    streak: 0, best: 0,
    hitStreak() {
      this.streak++; this.best = Math.max(this.best, this.streak);
      if (this.streak >= 3) {
        const n = el('div', { class: 'streak' }, [
          el('span', { class: 'st-n', text: '×' + this.streak }),
          el('span', { class: 'st-l', text: this.streak >= 6 ? 'ON A RUN' : 'CHAIN' })
        ]);
        document.body.appendChild(n);
        setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 400); }, 1400);
      }
    },
    breakStreak() { this.streak = 0; },

    /* screen shake for the wrong-accusation moment */
    jolt() {
      if (document.body.classList.contains('reduced')) return;
      document.body.classList.remove('jolt'); void document.body.offsetWidth;
      document.body.classList.add('jolt');
      setTimeout(() => document.body.classList.remove('jolt'), 500);
    },

    /* coach marks — shown once per panel, ever */
    coach(panelId, text) {
      const s = T.save.settings();
      s.seenTips = s.seenTips || {};
      if (s.seenTips[panelId] || s.coachOff) return null;
      const n = el('div', { class: 'coach' }, [
        el('span', { class: 'coach-k', text: 'FIRST TIME HERE' }),
        el('span', { html: T.rich(text) }),
        el('button', {
          class: 'coach-x', text: 'GOT IT', onclick: () => {
            s.seenTips[panelId] = 1; T.save.setSetting('seenTips', s.seenTips);
            n.classList.add('out'); setTimeout(() => n.remove(), 300);
          }
        })
      ]);
      return n;
    }
  };

  /* ---------------- command palette ---------------- */
  const PANEL_LABELS = {
    overview: 'Case overview', scene: 'Locations', evidence: 'Evidence register', documents: 'Document archive',
    forensics: 'Forensic laboratory', prints: 'Latent print bench', suspects: 'Persons of interest',
    testimony: 'Statements', question: 'Questioning', timeline: 'Timeline', deduce: 'Link analysis',
    relations: 'Relationship map', board: 'Theory board', notes: 'Notebook', conclusions: 'Conclusions', team: 'Squad room'
  };

  T.palette = {
    open() {
      const E = T.engine;
      const items = [];
      Object.keys(PANEL_LABELS).forEach(p => items.push({
        k: 'GO', t: PANEL_LABELS[p], s: 'panel', run: () => T.ui.openPanel(p)
      }));
      if (E.active) {
        E.st.discovered.forEach(id => {
          const e = E.ev(id); if (!e) return;
          items.push({ k: 'EXHIBIT', t: e.name, s: e.id.toUpperCase() + ' · ' + e.category, run: () => T.ui.evidenceModal(e) });
        });
        (E.active.suspects || []).forEach(s => items.push({
          k: 'PERSON', t: s.name, s: s.occupation, run: () => T.panels.suspects.open(s.id)
        }));
        (E.active.documents || []).filter(d => T.ui.docVisible(d)).forEach(d => items.push({
          k: 'DOCUMENT', t: d.title, s: d.ref || '', run: () => T.panels.documents.open(d.id)
        }));
        items.push({ k: 'ACTION', t: 'File an accusation', s: 'conclusions', run: () => T.accuse.open() });
        items.push({ k: 'ACTION', t: 'Verify the timeline', s: 'timeline', run: () => { T.ui.openPanel('timeline'); setTimeout(() => T.engine.verifyTimeline(), 100); } });
      }
      items.push({ k: 'ACTION', t: T.coop.active ? 'Open squad room' : 'Start a co-op team room', s: 'co-op', run: () => T.coop.active ? T.ui.openPanel('team') : T.lobby.open('host') });

      const input = el('input', { class: 'pal-in', type: 'text', placeholder: 'Jump to a panel, an exhibit, a person, a document…', spellcheck: false });
      const list = el('div', { class: 'pal-list' });
      let cur = 0, shown = [];

      function paint() {
        const q = input.value.trim().toLowerCase();
        shown = (!q ? items.slice(0, 12) : items.filter(i => (i.t + ' ' + i.s + ' ' + i.k).toLowerCase().indexOf(q) >= 0).slice(0, 40));
        cur = 0; T.clear(list);
        if (!shown.length) { list.appendChild(el('div', { class: 'empty', text: 'Nothing matches.' })); return; }
        shown.forEach((it, i) => list.appendChild(el('button', {
          class: 'pal-item' + (i === 0 ? ' on' : ''), onclick: () => { T.ui.closeModal(); it.run(); }
        }, [
          el('span', { class: 'pal-k', text: it.k }),
          el('span', { class: 'pal-t', text: it.t }),
          el('span', { class: 'pal-s', text: it.s })
        ])));
      }
      function move(d) {
        const kids = Array.from(list.children).filter(n => n.classList.contains('pal-item'));
        if (!kids.length) return;
        kids[cur] && kids[cur].classList.remove('on');
        cur = (cur + d + kids.length) % kids.length;
        kids[cur].classList.add('on');
        kids[cur].scrollIntoView({ block: 'nearest' });
      }
      input.addEventListener('input', paint);
      input.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
        else if (e.key === 'Enter') { e.preventDefault(); if (shown[cur]) { T.ui.closeModal(); shown[cur].run(); } }
      });
      paint();
      T.ui.modal({
        title: 'COMMAND', sub: '↑ ↓ ENTER', size: 'narrow', sound: 'tick',
        body: el('div', { class: 'pal' }, [input, list])
      });
      setTimeout(() => input.focus(), 40);
    }
  };

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); T.palette.open(); }
  });

  /* ---------------- ambient bed ---------------- */
  let amb = null;
  T.ambient = {
    start() {
      if (amb || !T.save.settings().ambient || !T.save.settings().sound) return;
      try {
        T.audio.init();
        const ctx = T.audio.ctx && T.audio.ctx();
        if (!ctx) return;
        const g = ctx.createGain(); g.gain.value = 0.0001; g.connect(ctx.destination);
        const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 54;
        const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 81.5;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 240;
        o1.connect(lp); o2.connect(lp); lp.connect(g);
        o1.start(); o2.start();
        g.gain.exponentialRampToValueAtTime(0.018, ctx.currentTime + 3);
        amb = { g: g, o1: o1, o2: o2, ctx: ctx };
      } catch (e) { /* decorative */ }
    },
    stop() {
      if (!amb) return;
      try {
        amb.g.gain.exponentialRampToValueAtTime(0.0001, amb.ctx.currentTime + 1.2);
        setTimeout(() => { try { amb.o1.stop(); amb.o2.stop(); } catch (e) {} amb = null; }, 1400);
      } catch (e) { amb = null; }
    },
    sync() { if (T.save.settings().ambient && T.save.settings().sound) this.start(); else this.stop(); }
  };
})(window.TLT);
