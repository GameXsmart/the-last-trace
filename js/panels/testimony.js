/* ============================================================
   panels/testimony.js — statements on file + contradiction check
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let showOnly = 'all';

  T.panels.testimony = {
    render(root) {
      const E = T.engine, C = E.active;
      const all = (C.testimonies || []).filter(t => !t.req || E.meets(t.req));

      root.appendChild(T.ui.head('STATEMENTS ON FILE', all.length + ' statements recorded', [
        el('button', { class: 'loc-tab' + (showOnly === 'all' ? ' active' : ''), text: 'ALL', onclick: () => { showOnly = 'all'; T.ui.repaint(); } }),
        el('button', { class: 'loc-tab' + (showOnly === 'flag' ? ' active' : ''), text: 'CONTRADICTED', onclick: () => { showOnly = 'flag'; T.ui.repaint(); } })
      ]));

      if (!all.length) { root.appendChild(el('div', { class: 'empty', text: 'No statements taken yet.' })); return; }

      let list = all;
      if (showOnly === 'flag') list = all.filter(t => contradictions(t).length);
      if (!list.length) { root.appendChild(el('div', { class: 'empty', text: 'No statement is yet contradicted by anything in your file.' })); return; }

      list.forEach(t => root.appendChild(card(t)));

      root.appendChild(el('div', {
        style: { marginTop: '24px', maxWidth: '78ch', fontSize: '12.5px', color: 'var(--ink-3)', fontStyle: 'italic' },
        text: 'Classification is assigned only once the file itself contradicts the words. Until then everything reads as true.'
      }));
    }
  };

  function contradictions(t) {
    const E = T.engine;
    return (t.contradictedBy || []).filter(c => E.meets(c.req));
  }

  function card(t) {
    const E = T.engine;
    const s = E.sus(t.suspectId);
    const cs = contradictions(t);
    const cls = cs.length ? (t.classification || 'FALSE') : 'UNVERIFIED';

    const c = el('div', { class: 'tst-card' }, [
      el('div', { class: 'tst-head' }, [
        s ? T.portrait(s.portrait || s.id, 38, { label: s.name }) : T.portrait(t.suspectId, 38),
        el('div', {}, [
          el('div', { class: 'th-n', text: s ? s.name : (t.who || t.suspectId) }),
          el('div', { class: 'th-w', text: (t.taken || 'STATEMENT') + (t.ref ? ' · ' + t.ref : '') })
        ]),
        el('div', { class: 'th-r' }, [
          el('span', { class: 'chip', text: 'CLASSIFIED: ' + cls, style: {} }),
          cs.length ? el('span', { class: 'chip red', text: cs.length + ' CONFLICT' + (cs.length > 1 ? 'S' : '') }) : null
        ])
      ]),
      el('div', { class: 'tst-body' }, [
        el('div', { class: 'tst-quote', html: T.rich('“' + t.text + '”') })
      ])
    ]);
    const body = c.querySelector('.tst-body');
    cs.forEach(x => body.appendChild(el('div', { class: 'tst-flag' }, [
      el('div', { class: 'tf-k', text: 'CONFLICTS WITH FILE' }),
      el('div', { html: T.rich(x.t), style: { marginTop: '4px' } }),
      x.ev ? el('button', {
        class: 'btn tiny', style: { marginTop: '8px' }, text: 'OPEN EXHIBIT ' + x.ev.toUpperCase(),
        onclick: () => { const e = E.ev(x.ev); if (e) T.ui.evidenceModal(e); }
      }) : null
    ])));
    if (t.note) body.appendChild(el('div', { style: { marginTop: '12px', fontSize: '12.5px', color: 'var(--ink-3)', fontStyle: 'italic' }, html: T.rich(t.note) }));
    body.appendChild(el('div', { style: { marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' } }, [
      s ? el('button', { class: 'btn tiny', text: 'PRESS ON THIS', onclick: () => T.panels.question.focus(t.suspectId) }) : null,
      el('button', { class: 'btn tiny', text: 'OPEN DOSSIER', onclick: () => s && T.panels.suspects.open(s.id) })
    ]));
    return c;
  }
})(window.TLT);
