/* ============================================================
   panels/deduce.js — link analysis: cross-reference two exhibits
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let A = null, B = null, out = null;

  T.panels.deduce = {
    render(root) {
      const E = T.engine, C = E.active;
      const total = (C.deductions || []).length;
      root.appendChild(T.ui.head('LINK ANALYSIS',
        E.st.deductions.length + ' of ' + total + ' connections confirmed', [
        el('button', { class: 'btn tiny', text: 'CLEAR BENCH', onclick: () => { A = B = out = null; T.ui.repaint(); } })
      ]));

      root.appendChild(el('p', {
        style: { color: 'var(--ink-2)', maxWidth: '76ch', marginTop: 0 },
        html: T.rich('Place two exhibits side by side. If one of them means something *because* of the other, the connection registers and the file moves. Most pairs mean nothing — that is the work.')
      }));

      const stage = el('div', { class: 'ded-stage' });
      stage.appendChild(slot('A', A, e => { A = e ? e.id : null; out = null; T.ui.repaint(); }));
      stage.appendChild(el('div', { class: 'ded-op', text: '⇌' }));
      stage.appendChild(slot('B', B, e => { B = e ? e.id : null; out = null; T.ui.repaint(); }));
      root.appendChild(stage);

      root.appendChild(el('div', { style: { display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' } }, [
        el('button', { class: 'btn primary', text: 'CROSS-REFERENCE', disabled: !(A && B), onclick: run }),
        el('button', { class: 'btn', text: 'SWAP', disabled: !(A && B), onclick: () => { const t = A; A = B; B = t; T.ui.repaint(); } })
      ]));

      if (out) {
        root.appendChild(el('div', { class: 'ded-out ' + (out.ok ? 'ok' : 'no') }, [
          el('h4', { text: out.ok ? out.deduction.title : 'NO MEANINGFUL CONNECTION' }),
          el('div', { html: T.rich(out.ok ? out.deduction.text : (out.msg || 'These two items do not speak to one another. Try a different pairing.')), style: { color: 'var(--ink-2)', fontSize: '13.5px' } }),
          out.ok && out.deduction.unlocks && out.deduction.unlocks.length && out.first
            ? el('div', { style: { marginTop: '10px', fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--amber)' }, text: 'NEW MATERIAL ADDED TO FILE' }) : null
        ]));
      }

      /* confirmed log */
      const log = el('div', { class: 'ded-log' });
      log.appendChild(el('h3', {
        text: 'CONFIRMED CONNECTIONS', style: {
          fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--red)',
          margin: '26px 0 12px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
        }
      }));
      const made = (C.deductions || []).filter(d => E.didDeduce(d.id));
      if (!made.length) log.appendChild(el('div', { class: 'empty', text: 'Nothing confirmed yet.' }));
      made.forEach(d => log.appendChild(el('div', { class: 'ded-entry' }, [
        el('h5', { text: d.title }),
        el('p', { html: T.rich(d.text) }),
        el('div', { style: { marginTop: '8px', display: 'flex', gap: '6px', flexWrap: 'wrap' } },
          d.pair.map(id => { const e = E.ev(id); return el('span', { class: 'chip', text: e ? e.name : id }); }))
      ])));
      root.appendChild(log);

      if (E.st.badDeductions) root.appendChild(el('div', {
        style: { marginTop: '18px', fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--ink-3)' },
        text: E.st.badDeductions + ' invalid pairings attempted.'
      }));
    }
  };

  function slot(k, id, onSet) {
    const E = T.engine;
    const e = id ? E.ev(id) : null;
    const n = el('div', { class: 'ded-slot' + (e ? ' filled' : ''), role: 'button' }, [
      el('div', { class: 'ds-k', text: 'EXHIBIT ' + k }),
      el('div', { class: 'ds-n', text: e ? e.name : 'EMPTY — click to load' }),
      el('div', { class: 'ds-s', html: e ? T.rich(e.summary) : '' })
    ]);
    T.keyActivate(n, () => {
      T.ui.pickEvidence('LOAD EXHIBIT ' + k, null, ev => onSet(ev));
    });
    if (e) n.appendChild(el('button', { class: 'btn tiny', style: { marginTop: '8px', alignSelf: 'flex-start' }, text: 'CLEAR', onclick: ev => { ev.stopPropagation(); onSet(null); } }));
    return n;
  }

  function run() {
    const E = T.engine;
    T.audio.play('scan');
    const r = E.tryDeduce(A, B);
    if (r.ok) {
      out = { ok: true, deduction: r.deduction, first: r.first };
      if (r.first) T.ui.toast('**CONNECTION CONFIRMED** — ' + r.deduction.title, 'good', 5000);
      else T.ui.toast('Already on record.', '', 2200);
    } else {
      out = { ok: false, msg: nope(A, B) };
    }
    T.ui.repaint();
  }

  const NOPES = [
    'These two items do not speak to one another.',
    'Nothing follows from putting these side by side.',
    'A coincidence at best. The file gains nothing.',
    'No relationship the record will support.',
    'Both are true. Neither explains the other.'
  ];
  function nope(a, b) { return NOPES[T.hash(a + b) % NOPES.length]; }
})(window.TLT);
