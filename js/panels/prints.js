/* ============================================================
   panels/prints.js — latent print comparison bench
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let sel = null, lastResult = null;

  T.panels.prints = {
    render(root) {
      const E = T.engine, C = E.active;
      const P = C.prints || { unknown: [], samples: [] };
      const lifted = (P.unknown || []).filter(u => !u.req || E.meets(u.req));

      root.appendChild(T.ui.head('LATENT PRINT BENCH',
        lifted.length + ' latents lifted · ' + (P.samples || []).length + ' elimination sets on file'));

      if (!lifted.length) { root.appendChild(el('div', { class: 'empty', text: 'No usable latents have been lifted yet.' })); return; }
      if (!sel || !lifted.some(u => u.id === sel)) sel = lifted[0].id;

      const layout = el('div', { class: 'fp-layout' });

      /* --- left: latent list --- */
      const left = el('div', {});
      left.appendChild(el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--ink-3)', marginBottom: '10px' }, text: 'LATENTS RECOVERED' }));
      const list = el('div', { class: 'fp-list' });
      lifted.forEach(u => {
        const runs = (P.samples || []).filter(s => E.st.prints.indexOf(u.id + '>' + s.suspectId) >= 0);
        const solvedRun = runs.some(s => s.suspectId === u.match);
        const item = el('button', { class: 'fp-item' + (u.id === sel ? ' active' : ''), onclick: () => { sel = u.id; lastResult = null; T.ui.repaint(); } }, [
          T.fingerprintSVG(u.id, 42, 52, u.quality),
          el('div', {}, [
            el('div', { class: 'fpi-n', text: u.item }),
            el('div', { class: 'fpi-s', text: u.id.toUpperCase() + ' · ' + (u.quality || 'full').toUpperCase() + ' · ' + (u.surface || '') })
          ]),
          el('div', { class: 'fpi-r' },
            solvedRun ? el('span', { class: 'chip green', text: 'IDENTIFIED' })
              : runs.length ? el('span', { class: 'chip', text: runs.length + ' RUN' })
                : el('span', { class: 'chip amber', text: 'UNIDENTIFIED' }))
        ]);
        list.appendChild(item);
      });
      left.appendChild(list);

      const cur = lifted.find(u => u.id === sel);
      left.appendChild(el('div', { style: { marginTop: '18px' } }, [
        el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--ink-3)', marginBottom: '10px' }, text: 'RUN AGAINST ELIMINATION SET' }),
        el('div', { class: 'grid-auto' }, (P.samples || []).map(s => {
          const key = cur.id + '>' + s.suspectId;
          const ran = E.st.prints.indexOf(key) >= 0;
          const isMatch = cur.match === s.suspectId;
          const name = E.susName(s.suspectId);
          return el('button', {
            class: 'btn' + (ran ? (isMatch ? ' good' : '') : ''),
            style: { textAlign: 'left' },
            text: (ran ? (isMatch ? '✔ ' : '✕ ') : '') + name + '  [' + s.code + ']',
            onclick: () => compare(cur, s)
          });
        }))
      ]));
      layout.appendChild(left);

      /* --- right: comparison stage --- */
      const right = el('div', { class: 'fp-compare' });
      right.appendChild(el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--ink-3)' }, text: 'COMPARISON STAGE' }));
      const stage = el('div', { class: 'fp-stage' }, [
        el('div', { class: 'fp-slot' }, [T.fingerprintSVG(cur.id, 96, 120, cur.quality), el('div', { class: 'fps-l', text: cur.id.toUpperCase() })]),
        el('div', { class: 'fp-vs', text: 'VS' }),
        el('div', { class: 'fp-slot', id: 'fp-right' }, [
          lastResult ? T.fingerprintSVG('s:' + lastResult.suspectId, 96, 120, 'full') : blank(),
          el('div', { class: 'fps-l', text: lastResult ? lastResult.code : '—' })
        ])
      ]);
      right.appendChild(stage);
      right.appendChild(el('div', {
        class: 'fp-result ' + (lastResult ? (lastResult.match ? 'match' : 'nomatch') : 'pending'),
        text: lastResult ? (lastResult.match ? 'IDENTIFICATION — 16 POINTS' : 'EXCLUDED — NO CORRESPONDENCE')
          : 'SELECT AN ELIMINATION SET'
      }));
      right.appendChild(el('div', { style: { marginTop: '14px', fontSize: '12.5px', color: 'var(--ink-2)' }, html: T.rich(cur.note || '') }));
      if (cur.caution) right.appendChild(el('div', { class: 'for-note', html: T.rich(cur.caution) }));
      layout.appendChild(right);

      root.appendChild(layout);

      root.appendChild(el('div', {
        style: { marginTop: '24px', maxWidth: '78ch', fontSize: '12.5px', color: 'var(--ink-3)', fontStyle: 'italic' },
        text: 'A print places a finger on a surface. It does not place a person at a moment, and it never states intent.'
      }));
    }
  };

  function blank() {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 96 120'); s.setAttribute('width', 96); s.setAttribute('height', 120);
    s.innerHTML = '<rect width="96" height="120" fill="#0c0f12" stroke="#262c34"/>' +
      '<text x="48" y="64" text-anchor="middle" fill="#39424c" font-family="monospace" font-size="9">NO SAMPLE</text>';
    return s;
  }

  function compare(unknown, sample) {
    T.audio.play('scan');
    const slot = document.getElementById('fp-right');
    if (slot) slot.classList.add('fp-scan');
    const d = T.save.settings().motion ? 800 : 80;
    setTimeout(() => {
      const r = T.engine.runPrint(unknown.id, sample.suspectId);
      lastResult = { suspectId: sample.suspectId, code: sample.code, match: r.match };
      T.audio.play(r.match ? 'match' : 'nomatch');
      if (r.match) T.ui.toast('**IDENTIFICATION.** ' + unknown.item + ' → ' + T.engine.susName(sample.suspectId), 'good', 4200);
      T.ui.repaint();
    }, d);
  }
})(window.TLT);
