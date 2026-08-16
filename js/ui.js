/* ============================================================
   ui.js — shell: screens, sidenav, modals, toasts, shared widgets
   ============================================================ */
(function (T) {
  'use strict';
  const $ = T.$, el = T.el;

  const NAV = [
    { group: 'CASE' },
    { id: 'overview',   label: 'Case Overview',  ico: '▣' },
    { id: 'scene',      label: 'Locations',      ico: '⌖' },
    { id: 'timeline',   label: 'Timeline',       ico: '⏱' },
    { group: 'MATERIAL' },
    { id: 'evidence',   label: 'Evidence',       ico: '◆' },
    { id: 'documents',  label: 'Documents',      ico: '▤' },
    { id: 'forensics',  label: 'Forensics',      ico: '⚗' },
    { id: 'prints',     label: 'Fingerprints',   ico: '☍' },
    { group: 'PEOPLE' },
    { id: 'suspects',   label: 'Suspects',       ico: '☗' },
    { id: 'testimony',  label: 'Testimonies',    ico: '❝' },
    { id: 'question',   label: 'Questioning',    ico: '⌗' },
    { id: 'relations',  label: 'Relationships',  ico: '⁂' },
    { group: 'ANALYSIS' },
    { id: 'deduce',     label: 'Link Analysis',  ico: '⇌' },
    { id: 'board',      label: 'Theory Board',   ico: '▦' },
    { id: 'notes',      label: 'Notebook',       ico: '✎' },
    { id: 'conclusions',label: 'Conclusions',    ico: '⚖' },
    { group: 'SQUAD' },
    { id: 'team',       label: 'Squad Room',     ico: '⚇' }
  ];

  const COACH = {
    scene: 'Every scene has points you can examine. Some hold nothing. The ones that hold something will change what questions you are allowed to ask.',
    evidence: 'Open an exhibit to read what it *does* and *does not* establish. Pin the ones that bother you.',
    deduce: 'This is where cases break open. Load two exhibits and cross-reference them. Most pairs mean nothing — the ones that do will hand you new material.',
    question: 'Questions unlock as your file grows. Anything marked **PRESS** puts a contradiction to someone\'s face.',
    timeline: 'Drag events onto the times the record supports, or tap an event and then tap a slot. Verification tells you how many are right, never which.',
    prints: 'A print proves that a finger touched a surface. It never proves when, and it never proves why.',
    board: 'Pin cards, drag them, click one card then another to string them together. Nothing here is graded.',
    team: 'Everything you recover appears on your teammates\' terminals the moment you find it.'
  };

  const U = T.ui = {
    current: null,
    curPanel: 'overview',

    /* ---------------- screens ---------------- */
    show(name) {
      T.$$('.screen').forEach(s => s.classList.remove('on'));
      const s = $('#screen-' + name);
      if (s) s.classList.add('on');
      this.current = name;
      T.audio.play('nav');
    },

    /* ---------------- toasts ---------------- */
    toast(msg, kind, ms) {
      const t = el('div', { class: 'toast ' + (kind || ''), html: T.rich(msg) });
      $('#toast-root').appendChild(t);
      setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, ms || 3200);
    },

    newEvidence(e) {
      const n = el('div', { class: 'newev' }, [
        el('div', { class: 'ne-k', text: 'NEW EVIDENCE LOGGED' }),
        el('div', { class: 'ne-n', text: e.name }),
        el('div', { class: 'ne-w', text: e.where || e.category || '' })
      ]);
      $('#newev-root').appendChild(n);
      const chip = $('#tb-evidence');
      if (chip) { chip.classList.remove('flash'); void chip.offsetWidth; chip.classList.add('flash'); }
      setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 420); }, 3600);
    },

    /* ---------------- modal ---------------- */
    modal(opts) {
      const root = $('#modal-root');
      T.clear(root);
      const box = el('div', { class: 'modal-box ' + (opts.size || '') });
      const head = el('div', { class: 'modal-head' }, [
        el('h3', { text: opts.title || '' }),
        opts.sub ? el('span', { class: 'mh-sub', text: opts.sub }) : null,
        el('button', { class: 'modal-close', title: 'Close (Esc)', 'aria-label': 'Close', text: '✕', onclick: () => U.closeModal() })
      ]);
      const body = el('div', { class: 'modal-body' });
      if (typeof opts.body === 'string') body.innerHTML = opts.body;
      else if (opts.body) body.appendChild(opts.body);
      box.appendChild(head); box.appendChild(body);
      if (opts.foot) {
        const f = el('div', { class: 'modal-foot' });
        (Array.isArray(opts.foot) ? opts.foot : [opts.foot]).forEach(x => x && f.appendChild(x));
        box.appendChild(f);
      }
      root.appendChild(el('div', { class: 'modal-back', onclick: () => { if (opts.dismissable !== false) U.closeModal(); } }));
      root.appendChild(el('div', { class: 'modal' }, box));
      root.classList.add('on');
      T.audio.play(opts.sound || 'open');
      U._modalOpts = opts;
      setTimeout(() => { const f = box.querySelector('button,input,textarea,select'); if (f) f.focus(); }, 30);
      return { box: box, body: body, close: () => U.closeModal() };
    },
    closeModal() {
      const root = $('#modal-root');
      if (!root.classList.contains('on')) return;
      root.classList.remove('on'); T.clear(root);
      T.audio.play('close');
      if (U._modalOpts && U._modalOpts.onClose) U._modalOpts.onClose();
      U._modalOpts = null;
    },

    confirm(title, msg, onYes, yesLabel) {
      U.modal({
        size: 'narrow', title: title,
        body: el('p', { html: T.rich(msg) }),
        foot: [
          el('button', { class: 'btn', text: 'CANCEL', onclick: () => U.closeModal() }),
          el('button', { class: 'btn primary', text: yesLabel || 'CONFIRM', onclick: () => { U.closeModal(); onYes(); } })
        ]
      });
    },

    /* ---------------- dashboard ---------------- */
    buildNav() {
      const nav = T.clear($('#sidenav'));
      NAV.forEach(item => {
        if (item.group) { nav.appendChild(el('div', { class: 'nav-group', text: item.group })); return; }
        const b = el('button', { class: 'nav-item', 'data-panel': item.id, onclick: () => U.openPanel(item.id) }, [
          el('span', { class: 'ni-ico', text: item.ico }),
          el('span', { text: item.label }),
          el('span', { class: 'badge', 'data-badge': item.id })
        ]);
        nav.appendChild(b);
      });
    },

    openPanel(id) {
      if (!T.panels[id]) { console.warn('missing panel', id); return; }
      U.curPanel = id;
      T.$$('.nav-item').forEach(n => n.classList.toggle('active', n.getAttribute('data-panel') === id));
      const host = T.clear($('#panel-host'));
      host.scrollTop = 0;
      const wrap = el('div', { class: 'panel', id: 'panel-' + id });
      host.appendChild(wrap);
      T.panels[id].render(wrap);
      if (COACH[id] && T.fx) {
        const c = T.fx.coach(id, COACH[id]);
        if (c) wrap.insertBefore(c, wrap.firstChild ? wrap.firstChild.nextSibling : null);
      }
      T.audio.play('nav');
      U.refreshChrome();
      $('#sidenav').classList.remove('open');
      $('#nav-scrim').classList.remove('on');
    },
    repaint() { if (U.current === 'game') U.openPanel(U.curPanel); },

    refreshChrome() {
      const E = T.engine; if (!E.active) return;
      $('#tb-caseno').textContent = 'CASE ' + String(E.active.number).padStart(2, '0') + ' · ' + E.active.difficulty;
      $('#tb-casetitle').textContent = E.active.title;
      $('#tb-evidence').textContent = 'EV ' + E.evidenceFound() + '/' + E.evidenceTotal();
      // badges
      const b = id => document.querySelector('[data-badge="' + id + '"]');
      const set = (id, txt, cls) => { const n = b(id); if (!n) return; n.textContent = txt || ''; n.className = 'badge' + (cls ? ' ' + cls : ''); };
      set('evidence', String(E.evidenceFound()));
      set('documents', String((E.active.documents || []).filter(d => U.docVisible(d)).length));
      set('suspects', String((E.active.suspects || []).length));
      set('forensics', String(E.st.labDone.length));
      const newQ = (E.active.suspects || []).filter(s => E.hasNewQuestions(s.id)).length;
      set('question', newQ ? String(newQ) : '', newQ ? 'hot' : '');
      const lab = E.labAvailable().length;
      set('forensics', lab ? String(lab) + '!' : String(E.st.labDone.length), lab ? 'warm' : '');
      set('deduce', E.st.deductions.length + '/' + (E.active.deductions || []).length);
      const tl = (E.active.timeline || {}).events || [];
      set('timeline', Object.keys(E.st.timeline).length + '/' + tl.filter(x => E.timelineVisible(x)).length);
      set('board', E.st.board.nodes.length ? String(E.st.board.nodes.length) : '');
      set('notes', E.st.pins.length ? String(E.st.pins.length) : '');
      if (T.coop && T.coop.active) set('team', T.coop.unread ? String(T.coop.unread) : String(T.net.count()), T.coop.unread ? 'hot' : '');
      else set('team', '');
      const cc = $('#tb-coop');
      if (cc) {
        cc.textContent = T.coop && T.coop.active ? ('◍ ' + T.net.code + ' · ' + T.net.count()) : '◌ SOLO';
        cc.classList.toggle('live', !!(T.coop && T.coop.active));
      }
    },

    /* A document is on the shelf when its explicit requirement is met AND,
       if any exhibit points at it, at least one such exhibit has been recovered. */
    docVisible(d) {
      const E = T.engine;
      if (d.req && !E.meets(d.req)) return false;
      const linked = (E.active.evidence || []).filter(e => e.docId === d.id);
      if (!linked.length) return true;
      return linked.some(e => E.has(e.id));
    },

    /* ---------------- shared widgets ---------------- */
    chip(text, kind) { return el('span', { class: 'chip ' + (kind || ''), text: text }); },

    evCard(e, onClick) {
      const E = T.engine;
      const isNew = E.st.seen.indexOf(e.id) < 0;
      const c = el('div', { class: 'ev-card cat-' + e.category + (E.isPinned('evidence', e.id) ? ' pinned' : ''), role: 'button' }, [
        isNew ? el('span', { class: 'ev-new', text: 'NEW' }) : null,
        el('div', { class: 'ev-top' }, [
          el('span', { class: 'ev-id', text: e.id.toUpperCase() }),
          el('span', { class: 'ev-name', text: e.name })
        ]),
        el('div', { class: 'ev-sum', html: T.rich(e.summary) }),
        el('div', { class: 'ev-meta' }, [
          el('span', { class: 'chip ev-cat', text: e.category.toUpperCase() }),
          e.where ? el('span', { class: 'chip', text: e.where }) : null,
          e.docId ? el('span', { class: 'chip blue', text: 'DOCUMENT' }) : null,
          e.critical && E.st.solved ? el('span', { class: 'chip red', text: 'CRITICAL' }) : null
        ])
      ]);
      T.keyActivate(c, () => onClick(e));
      return c;
    },

    evidenceModal(e) {
      const E = T.engine;
      if (E.st.seen.indexOf(e.id) < 0) { E.st.seen.push(e.id); E.persist(); }
      const body = el('div', { class: 'ev-detail' }, [
        el('h4', { text: e.name }),
        el('div', { class: 'ev-where', text: [e.id.toUpperCase(), e.category.toUpperCase(), e.where].filter(Boolean).join(' · ') }),
        el('div', { class: 'ev-body', html: T.rich(e.detail || e.summary) }),
        (e.implications && e.implications.length) ? el('ul', { class: 'impl-list' },
          e.implications.map(i => el('li', {}, [
            el('span', { class: 'il-k il-' + i.k, text: i.k.toUpperCase() }),
            el('span', { html: T.rich(i.t) })
          ]))) : null
      ]);
      const foot = [];
      if (e.docId) foot.push(el('button', { class: 'btn', text: 'OPEN DOCUMENT', onclick: () => { U.closeModal(); T.panels.documents.open(e.docId); } }));
      if (e.forensicId) foot.push(el('button', { class: 'btn', text: 'OPEN LAB REPORT', onclick: () => { U.closeModal(); U.openPanel('forensics'); } }));
      foot.push(el('button', {
        class: 'btn', text: E.isPinned('evidence', e.id) ? 'UNPIN' : 'PIN TO NOTEBOOK',
        onclick: function () {
          if (E.isPinned('evidence', e.id)) { E.unpin('evidence', e.id); this.textContent = 'PIN TO NOTEBOOK'; }
          else { E.pin('evidence', e.id, e.name); this.textContent = 'UNPIN'; }
        }
      }));
      foot.push(el('button', {
        class: 'btn', text: 'ADD TO BOARD', onclick: () => {
          T.panels.board.addNode('evidence', e.id, e.name); U.toast('Pinned to theory board.', 'good');
        }
      }));
      if (T.coop && T.coop.active) foot.push(el('button', {
        class: 'btn good', text: '⚇ SHARE WITH SQUAD',
        onclick: () => T.coop.share('evidence', e.id, e.name)
      }));
      foot.push(el('button', { class: 'btn primary', text: 'CLOSE', onclick: () => U.closeModal() }));
      U.modal({ title: 'EVIDENCE FILE', sub: e.id.toUpperCase(), body: body, foot: foot, sound: 'paper', onClose: () => U.repaint() });
    },

    suspectPortrait(s, size) {
      return T.portrait(s.portrait || s.id, size || 62, { label: s.name });
    },

    /* small helper for section headers */
    head(title, sub, right) {
      return el('div', {}, [
        el('div', { class: 'panel-head' }, [
          el('h2', { text: title }),
          sub ? el('span', { class: 'ph-sub', text: sub }) : null,
          right ? el('div', { class: 'ph-right' }, right) : null
        ]),
        el('div', { class: 'panel-rule' })
      ]);
    },

    /* typewriter reveal */
    typeInto(node, text, speed, done) {
      const s = T.save.settings();
      if (!s.typewriter || document.body.classList.contains('reduced')) {
        node.innerHTML = T.rich(text); if (done) done(); return { cancel() {} };
      }
      node.textContent = '';
      node.classList.add('typing');
      let i = 0, cancelled = false;
      const chunk = Math.max(1, Math.round(text.length / 400));
      (function step() {
        if (cancelled) return;
        i = Math.min(text.length, i + chunk);
        node.innerHTML = T.rich(text.slice(0, i));
        node.classList.add('typing');
        if (i % 7 === 0) T.audio.play('type');
        if (i < text.length) setTimeout(step, speed || 14);
        else { node.classList.remove('typing'); if (done) done(); }
      })();
      return { cancel() { cancelled = true; node.innerHTML = T.rich(text); node.classList.remove('typing'); } };
    },

    /* picker used by deduction & accusation screens */
    pickEvidence(title, filterFn, onPick) {
      const E = T.engine;
      const list = E.st.discovered.map(id => E.ev(id)).filter(Boolean).filter(filterFn || (() => true));
      const wrap = el('div', {});
      const search = el('input', { type: 'search', placeholder: 'Filter evidence…', class: '', style: { width: '100%', marginBottom: '10px', background: 'var(--bg-3)', border: '1px solid var(--line)', padding: '8px 12px', borderRadius: '3px' } });
      const pl = el('div', { class: 'pick-list' });
      function paint(q) {
        T.clear(pl);
        const ql = (q || '').toLowerCase();
        const items = list.filter(e => !ql || (e.name + ' ' + e.summary + ' ' + e.id).toLowerCase().indexOf(ql) >= 0);
        if (!items.length) pl.appendChild(el('div', { class: 'empty', text: 'No matching exhibits.' }));
        items.forEach(e => pl.appendChild(el('button', { class: 'pick-item', onclick: () => { U.closeModal(); onPick(e); } }, [
          el('span', { text: e.name }), el('small', { text: e.id.toUpperCase() + ' · ' + e.category })
        ])));
      }
      search.addEventListener('input', () => paint(search.value));
      paint('');
      wrap.appendChild(search); wrap.appendChild(pl);
      U.modal({ title: title, body: wrap, size: 'narrow' });
    }
  };

  /* --------- global key handling --------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { U.closeModal(); }
    if (U.current !== 'game') return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if ($('#modal-root').classList.contains('on')) return;
    const map = { '1': 'overview', '2': 'scene', '3': 'timeline', '4': 'evidence', '5': 'documents', '6': 'forensics', '7': 'prints', '8': 'suspects', '9': 'question', '0': 'board' };
    if (map[e.key]) { U.openPanel(map[e.key]); e.preventDefault(); }
    if (e.key === 'n' || e.key === 'N') U.openPanel('notes');
    if (e.key === 't' || e.key === 'T') U.openPanel('team');
    if (e.key === '?') U.openPanel('overview');
  });

})(window.TLT);
