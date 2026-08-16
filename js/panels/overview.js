/* ============================================================
   panels/overview.js — case dashboard landing page
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;

  T.panels.overview = {
    render(root) {
      const E = T.engine, C = E.active, V = C.victim;
      root.appendChild(T.ui.head('CASE OVERVIEW', C.date + ' · ' + C.location, [
        el('span', { class: 'stamp small', text: E.st.solved ? 'CLOSED' : 'ACTIVE' })
      ]));

      const hero = el('div', { class: 'ov-hero' });

      /* --- brief --- */
      const brief = el('div', { class: 'ov-brief' }, [
        el('h3', { text: C.title }),
        el('div', { class: 'ov-loc', text: C.locationFull || C.location }),
        el('p', { html: T.rich(C.brief) })
      ]);
      if (C.initialFindings) {
        brief.appendChild(el('h5', {
          text: 'INITIAL POLICE FINDINGS', style: {
            fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em',
            color: 'var(--red)', margin: '18px 0 8px'
          }
        }));
        const ul = el('ul', { class: 'intro-list' });
        C.initialFindings.forEach(f => ul.appendChild(el('li', { html: T.rich(f) })));
        brief.appendChild(ul);
      }
      hero.appendChild(brief);

      /* --- victim card --- */
      const vic = el('div', { class: 'ov-victim' }, [
        el('div', { class: 'vic-top' }, [
          T.portrait(V.portrait || 'victim-' + C.id, 64, { label: V.name }),
          el('div', {}, [
            el('h4', { text: V.name }),
            el('div', { class: 'vic-role', text: 'DECEASED · ' + (V.age ? V.age + ' YRS' : '') })
          ])
        ]),
        el('dl', {}, [].concat.apply([], [
          ['OCCUPATION', V.occupation], ['FOUND', V.found], ['CAUSE', V.cause],
          ['TIME OF DEATH', V.tod], ['PRONOUNCED', V.pronounced], ['NEXT OF KIN', V.kin]
        ].filter(p => p[1]).map(p => [el('dt', { text: p[0] }), el('dd', { html: T.rich(p[1]) })])))
      ]);
      hero.appendChild(vic);
      root.appendChild(hero);

      /* --- progress --- */
      const pr = E.progress();
      const prog = el('div', { class: 'ov-objectives' }, [
        el('h3', {
          text: 'INVESTIGATION STATUS', style: {
            fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em',
            color: 'var(--red)', margin: '30px 0 12px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
          }
        })
      ]);
      const bar = el('div', { class: 'prog-bar' }, el('i', { style: { width: Math.round(pr.overall * 100) + '%' } }));
      prog.appendChild(bar);
      prog.appendChild(el('div', {
        style: { fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--ink-3)', margin: '6px 0 16px', letterSpacing: '.1em' },
        text: Math.round(pr.overall * 100) + '% OF AVAILABLE MATERIAL PROCESSED'
      }));

      const objs = [
        { t: 'Recover physical and documentary evidence', n: E.st.discovered.length, d: E.evidenceTotal() },
        { t: 'Confirm logical links between exhibits', n: E.st.deductions.length, d: (C.deductions || []).length },
        { t: 'Interview persons of interest', n: E.st.asked.length, d: Object.keys(C.questioning || {}).reduce((a, k) => a + C.questioning[k].length, 0) },
        { t: 'Reconstruct the sequence of events', n: Object.keys(E.st.timeline).length, d: ((C.timeline || {}).events || []).filter(x => E.timelineVisible(x)).length },
        { t: 'File a supportable accusation', n: E.st.solved ? 1 : 0, d: 1 }
      ];
      objs.forEach(o => prog.appendChild(el('div', { class: 'obj-row' + (o.n >= o.d ? ' done' : '') }, [
        el('span', { class: 'obj-box' }), el('span', { text: o.t }),
        el('span', { class: 'obj-count', text: o.n + ' / ' + o.d })
      ])));
      root.appendChild(prog);

      /* --- quick jumps --- */
      const quick = el('div', { style: { marginTop: '26px', display: 'flex', gap: '8px', flexWrap: 'wrap' } }, [
        el('button', { class: 'btn', text: '⌖ SEARCH LOCATIONS', onclick: () => T.ui.openPanel('scene') }),
        el('button', { class: 'btn', text: '⌗ QUESTION SUSPECTS', onclick: () => T.ui.openPanel('question') }),
        el('button', { class: 'btn', text: '⇌ LINK ANALYSIS', onclick: () => T.ui.openPanel('deduce') }),
        el('button', { class: 'btn', text: '▦ THEORY BOARD', onclick: () => T.ui.openPanel('board') }),
        el('button', { class: 'btn primary', text: '⚖ FILE ACCUSATION', onclick: () => T.accuse.open() })
      ]);
      root.appendChild(quick);

      /* --- case note from the desk sergeant --- */
      if (C.deskNote) {
        root.appendChild(el('div', {
          style: {
            marginTop: '28px', borderLeft: '2px solid var(--red)', padding: '10px 0 10px 18px',
            fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--ink-2)', maxWidth: '72ch'
          }, html: T.rich(C.deskNote)
        }));
      }
    }
  };
})(window.TLT);
