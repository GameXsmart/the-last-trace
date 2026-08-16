/* ============================================================
   panels/forensics.js — lab bench: released results + requests
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;

  T.panels.forensics = {
    render(root) {
      const E = T.engine, C = E.active;
      const done = (C.forensics || []).filter(f => E.st.labDone.indexOf(f.id) >= 0);
      const open = E.labAvailable();

      root.appendChild(T.ui.head('FORENSIC LABORATORY', done.length + ' reports released · ' + open.length + ' tests available'));

      if (open.length) {
        const q = el('div', { class: 'lab-queue' }, [
          el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--amber)', marginBottom: '10px' }, text: 'TESTS YOU CAN NOW AUTHORISE' })
        ]);
        open.forEach(f => q.appendChild(el('div', {
          style: { display: 'flex', gap: '12px', alignItems: 'center', padding: '8px 0', borderBottom: '1px dotted var(--line-soft)' }
        }, [
          el('div', {}, [
            el('div', { text: f.title, style: { fontSize: '13.5px' } }),
            el('div', { style: { fontSize: '11.5px', color: 'var(--ink-3)' }, text: f.requestNote || 'Submit exhibit for analysis.' })
          ]),
          el('button', {
            class: 'btn tiny primary', text: 'AUTHORISE', style: { marginLeft: 'auto' },
            onclick: function () { runTest(this, f); }
          })
        ])));
        root.appendChild(q);
      }

      if (!done.length) { root.appendChild(el('div', { class: 'empty', text: 'No results have come back from the laboratory yet.' })); return; }

      const grid = el('div', { class: 'for-grid' });
      done.forEach(f => grid.appendChild(card(f)));
      root.appendChild(grid);
    }
  };

  function runTest(btn, f) {
    btn.disabled = true; btn.textContent = 'PROCESSING…';
    const d = T.save.settings().motion ? 1100 : 100;
    T.audio.play('scan');
    setTimeout(() => {
      T.engine.requestLab(f.id);
      T.ui.toast('Laboratory result released: **' + f.title + '**', 'good');
      T.ui.repaint();
    }, d);
  }

  function card(f) {
    const c = el('div', { class: 'for-card' }, [
      el('div', { class: 'for-head' }, [
        el('span', { class: 'fh-k', text: (f.kind || 'ANALYSIS').toUpperCase() }),
        el('h4', { text: f.title })
      ])
    ]);
    const body = el('div', { class: 'for-body' });
    (f.fields || []).forEach(fl => {
      const row = el('dl', { class: 'for-row' }, [el('dt', { text: fl[0] }), el('dd', { html: T.rich(fl[1]) })]);
      body.appendChild(row);
    });
    if (typeof f.confidence === 'number') {
      body.appendChild(el('dl', { class: 'for-row' }, [
        el('dt', { text: 'CONFIDENCE' }),
        el('dd', {}, [
          el('div', { text: Math.round(f.confidence * 100) + '%', style: { fontFamily: 'var(--mono)', fontSize: '12px' } }),
          el('div', { class: 'bar-meter' }, el('i', { style: { width: Math.round(f.confidence * 100) + '%' } }))
        ])
      ]));
    }
    if (f.note) body.appendChild(el('div', { class: 'for-note', html: T.rich(f.note) }));
    if (f.evidenceId) body.appendChild(el('button', {
      class: 'btn tiny', style: { marginTop: '12px' }, text: 'OPEN LINKED EXHIBIT',
      onclick: () => { const e = T.engine.ev(f.evidenceId); if (e) T.ui.evidenceModal(e); }
    }));
    c.appendChild(body);
    return c;
  }
})(window.TLT);
