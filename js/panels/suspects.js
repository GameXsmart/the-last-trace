/* ============================================================
   panels/suspects.js — persons of interest dossiers
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;

  T.panels.suspects = {
    render(root) {
      const E = T.engine, C = E.active;
      root.appendChild(T.ui.head('PERSONS OF INTEREST',
        (C.suspects || []).length + ' individuals under consideration'));

      const grid = el('div', { class: 'sus-grid' });
      (C.suspects || []).forEach(s => grid.appendChild(card(s)));
      root.appendChild(grid);

      root.appendChild(el('div', {
        style: { marginTop: '26px', maxWidth: '78ch', fontSize: '12.5px', color: 'var(--ink-3)', fontStyle: 'italic' },
        text: 'Everyone in this list is hiding something. Most of them are hiding the wrong thing.'
      }));
    },
    open: openDossier
  };

  /* how much of this person's file the detective has actually opened */
  function knowledge(s) {
    const E = T.engine;
    const bank = (E.active.questioning || {})[s.id] || [];
    const secrets = s.secrets || [];
    const linked = (E.active.evidence || []).filter(e => (e.people || []).indexOf(s.id) >= 0);
    const parts = [];
    if (bank.length) parts.push(bank.filter(q => E.asked(q.id)).length / bank.length);
    if (secrets.length) parts.push(secrets.filter(x => E.meets(x.req)).length / secrets.length);
    if (linked.length) parts.push(linked.filter(e => E.has(e.id)).length / linked.length);
    if (!parts.length) return 0;
    return parts.reduce((a, b) => a + b, 0) / parts.length;
  }

  function statusOf(s) {
    const E = T.engine;
    if (E.st.solved && E.active.solution.culprit === s.id) return ['CHARGED', 'red'];
    if (s.clearedBy && E.meets(s.clearedBy)) return ['ALIBI VERIFIED', 'green'];
    if (s.suspicionFlag && E.meets(s.suspicionFlag)) return ['ELEVATED INTEREST', 'amber'];
    return ['UNDER REVIEW', ''];
  }

  function card(s) {
    const E = T.engine;
    const st = statusOf(s);
    const known = (s.secrets || []).filter(sec => E.meets(sec.req));
    const c = el('div', { class: 'sus-card', role: 'button' }, [
      el('div', { class: 'sc-top' }, [
        T.ui.suspectPortrait(s),
        el('div', {}, [
          el('div', { class: 'sc-n', text: s.name }),
          el('div', { class: 'sc-o', text: (s.age ? s.age + ' · ' : '') + s.occupation }),
          el('div', { class: 'sc-r', text: s.relation })
        ])
      ]),
      el('div', { class: 'sc-body' }, [
        el('div', { class: 'sc-line' }, [el('b', { text: 'STATED ALIBI' }), el('span', { html: T.rich(s.alibi) })]),
        el('div', { class: 'sc-line' }, [el('b', { text: 'APPARENT MOTIVE' }), el('span', { html: T.rich(s.motive) })]),
        el('div', { class: 'sc-tags' }, [
          known.length ? el('span', { class: 'chip violet', text: known.length + ' SECRET' + (known.length > 1 ? 'S' : '') }) : null,
          E.hasNewQuestions(s.id) ? el('span', { class: 'chip amber', text: 'NEW QUESTIONS' }) : null,
          (E.active.testimonies || []).some(t => t.suspectId === s.id && E.meets(t.req)) ? el('span', { class: 'chip', text: 'STATEMENT ON FILE' }) : null
        ])
      ]),
      el('div', { class: 'know-bar', title: 'How much of this person\'s file you have opened' },
        el('i', { style: { width: Math.round(knowledge(s) * 100) + '%' } })),
      el('div', { class: 'sus-status' }, [
        el('span', { class: 'status-dot', style: { background: st[1] === 'green' ? 'var(--green)' : st[1] === 'amber' ? 'var(--amber)' : st[1] === 'red' ? 'var(--red)' : 'var(--ink-3)' } }),
        el('span', { text: st[0], style: { color: 'var(--ink-3)' } }),
        el('span', { style: { marginLeft: 'auto', color: 'var(--ink-3)' }, text: Math.round(knowledge(s) * 100) + '% KNOWN' })
      ])
    ]);
    T.keyActivate(c, () => openDossier(s.id));
    return c;
  }

  function openDossier(id) {
    const E = T.engine;
    const s = E.sus(id); if (!s) return;
    const known = (s.secrets || []).filter(sec => E.meets(sec.req));
    const rel = (E.active.relationships || []).filter(r => (r.a === id || r.b === id) && (!r.req || E.meets(r.req)));
    const body = el('div', {});

    body.appendChild(el('div', { style: { display: 'flex', gap: '18px', alignItems: 'flex-start', marginBottom: '18px', flexWrap: 'wrap' } }, [
      T.portrait(s.portrait || s.id, 110, { label: s.name }),
      el('div', { style: { flex: '1', minWidth: '240px' } }, [
        el('h4', { text: s.name, style: { fontFamily: 'var(--serif)', fontSize: '26px', margin: '0 0 2px' } }),
        el('div', { style: { fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.16em', color: 'var(--ink-3)', marginBottom: '10px' }, text: (s.age ? s.age + ' YRS · ' : '') + s.occupation.toUpperCase() }),
        el('p', { html: T.rich(s.background), style: { color: 'var(--ink-2)', margin: 0 } })
      ])
    ]));

    const dl = el('dl', { class: 'sus-detail-grid' });
    const rows = [
      ['RELATION TO VICTIM', s.relation],
      ['PERSONALITY', s.personality],
      ['STATED ALIBI', s.alibi],
      ['ALIBI SUPPORT', s.alibiSupport],
      ['APPARENT MOTIVE', s.motive],
      ['KNOWN MOVEMENTS', s.movements],
      ['ELIMINATION PRINTS', s.printCode ? 'On file — set ' + s.printCode : 'Not taken'],
      ['DNA STATUS', s.dna || 'Not requested']
    ].filter(r => r[1]);
    rows.forEach(r => { dl.appendChild(el('dt', { text: r[0] })); dl.appendChild(el('dd', { html: T.rich(r[1]) })); });
    body.appendChild(dl);

    if (known.length) {
      body.appendChild(el('h5', { text: 'DISCOVERED SECRETS', style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: '#b294d8', margin: '22px 0 8px' } }));
      known.forEach(k => body.appendChild(el('div', { class: 'secret-box' }, [
        el('div', { class: 'sb-k', text: k.k || 'CONCEALED' }),
        el('div', { html: T.rich(k.t), style: { fontSize: '13px', marginTop: '4px' } })
      ])));
    }
    const hidden = (s.secrets || []).length - known.length;
    if (hidden > 0) body.appendChild(el('div', { style: { marginTop: '10px', fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--ink-3)' }, text: hidden + ' matter(s) still concealed by this individual.' }));

    if (rel.length) {
      body.appendChild(el('h5', { text: 'ESTABLISHED CONNECTIONS', style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--red)', margin: '22px 0 8px' } }));
      rel.forEach(r => {
        const other = r.a === id ? r.b : r.a;
        body.appendChild(el('div', { style: { padding: '8px 0', borderBottom: '1px dotted var(--line-soft)', fontSize: '13px' } }, [
          el('span', { text: E.susName(other), style: { color: '#fff' } }),
          el('span', { text: ' — ' + r.label, style: { color: 'var(--ink-2)' } }),
          r.hidden ? el('span', { class: 'chip violet', text: 'CONCEALED', style: { marginLeft: '8px' } }) : null
        ]));
      });
    }

    const linked = (E.active.evidence || []).filter(e => E.has(e.id) && (e.people || []).indexOf(id) >= 0);
    if (linked.length) {
      body.appendChild(el('h5', { text: 'EXHIBITS NAMING THIS PERSON', style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--amber)', margin: '22px 0 8px' } }));
      linked.forEach(e => body.appendChild(el('button', {
        class: 'pick-item', style: { width: '100%', marginBottom: '6px' },
        onclick: () => { T.ui.closeModal(); T.ui.evidenceModal(e); }
      }, [el('span', { text: e.name }), el('small', { text: e.id.toUpperCase() + ' · ' + e.category })])));
    }

    T.ui.modal({
      title: 'DOSSIER', sub: s.name.toUpperCase(), size: 'wide', body: body, sound: 'paper',
      foot: [
        el('button', { class: 'btn', text: 'QUESTION', onclick: () => { T.ui.closeModal(); T.panels.question.focus(id); } }),
        el('button', { class: 'btn', text: 'ADD TO BOARD', onclick: () => { T.panels.board.addNode('suspect', s.id, s.name); T.ui.toast('Added to theory board.', 'good'); } }),
        T.coop.active ? el('button', { class: 'btn good', text: '⚇ SHARE WITH SQUAD', onclick: () => T.coop.share('suspect', s.id, s.name) }) : null,
        el('button', { class: 'btn primary', text: 'CLOSE', onclick: () => T.ui.closeModal() })
      ]
    });
  }
})(window.TLT);
