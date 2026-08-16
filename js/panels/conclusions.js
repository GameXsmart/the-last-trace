/* ============================================================
   panels/conclusions.js — working theory, hints, accusation history
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;

  T.panels.conclusions = {
    render(root) {
      const E = T.engine, C = E.active;
      root.appendChild(T.ui.head('CONCLUSIONS', E.st.solved ? 'Case closed' : 'Nothing is closed until it is supported', [
        el('button', { class: 'btn tiny primary', text: E.st.solved ? 'VIEW FINAL ANALYSIS' : 'FILE ACCUSATION', onclick: () => T.accuse.open() })
      ]));

      /* --- current standing --- */
      const pr = E.progress();
      const grid = el('div', { class: 'stat-grid', style: { marginBottom: '26px' } }, [
        stat(E.evidenceFound() + '/' + E.evidenceTotal(), 'EXHIBITS'),
        stat(E.st.deductions.length + '/' + (C.deductions || []).length, 'CONNECTIONS'),
        stat(Math.round((E.st.timelineScore || 0) * 100) + '%', 'TIMELINE'),
        stat(String(E.st.asked.length), 'QUESTIONS PUT'),
        stat(String(E.st.hints.length), 'HINTS USED'),
        stat(String(E.wrongCount()), 'FALSE ACCUSATIONS'),
        stat(T.hhmmss(E.elapsedMs()), 'TIME ON FILE'),
        stat(Math.round(pr.overall * 100) + '%', 'FILE PROCESSED')
      ]);
      root.appendChild(grid);

      /* --- hint desk --- */
      root.appendChild(el('h3', {
        text: 'GUIDANCE', style: {
          fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--amber)',
          margin: '0 0 12px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
        }
      }));
      root.appendChild(el('p', { style: { color: 'var(--ink-3)', fontSize: '13px', maxWidth: '74ch', marginTop: 0 }, text: 'Each hint costs 22 points. They escalate: the early ones only tell you where to look.' }));
      const hints = E.availableHints();
      hints.forEach(h => {
        const item = el('div', { class: 'hint-item' + (h.unlocked ? '' : ' locked') }, [
          el('div', { class: 'hi-k', text: 'HINT ' + (h.i + 1) + ' · ' + (h.hint.level || 'GENERAL').toUpperCase() })
        ]);
        if (h.revealed) item.appendChild(el('p', { html: T.rich(h.hint.text) }));
        else if (!h.unlocked) item.appendChild(el('p', { style: { fontStyle: 'italic' }, text: h.hint.lockedNote || 'Not yet relevant — find more of the file first.' }));
        else item.appendChild(el('button', { class: 'btn tiny', style: { marginTop: '6px' }, text: 'REQUEST (−22 pts)', onclick: () => { E.revealHint(h.i); T.ui.repaint(); } }));
        root.appendChild(item);
      });

      /* --- accusation history --- */
      if (E.st.accusations.length) {
        root.appendChild(el('h3', {
          text: 'FILINGS', style: {
            fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--red)',
            margin: '28px 0 12px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
          }
        }));
        E.st.accusations.forEach((a, i) => {
          const opts = C.accusationOptions || {};
          const lbl = (arr, id) => { const x = (arr || []).find(o => o.id === id); return x ? x.label : id; };
          root.appendChild(el('div', {
            style: {
              padding: '12px 14px', border: '1px solid ' + (a.ok ? '#2c4d38' : 'var(--red-dim)'),
              background: a.ok ? 'rgba(79,157,105,.06)' : 'rgba(200,57,47,.05)', marginBottom: '8px', fontSize: '13px'
            }
          }, [
            el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.2em', color: a.ok ? '#8ed0a7' : '#e4776c' }, text: 'FILING ' + (i + 1) + ' — ' + (a.ok ? 'ACCEPTED' : 'REJECTED') }),
            el('div', { style: { marginTop: '5px', color: '#fff' }, text: E.susName(a.culprit) }),
            el('div', { style: { color: 'var(--ink-2)', fontSize: '12.5px' }, text: lbl(opts.motives, a.motive) + ' · ' + lbl(opts.methods, a.method) + ' · ' + lbl(opts.opportunities, a.opportunity) })
          ]));
        });
      }

      if (E.st.solved) {
        root.appendChild(el('div', { style: { marginTop: '26px' } },
          el('button', { class: 'btn primary', text: 'OPEN FINAL CASE ANALYSIS', onclick: () => T.accuse.reveal() })));
      }
    }
  };

  function stat(v, k) { return el('div', { class: 'stat-box' }, [el('b', { text: v }), el('span', { text: k })]); }
})(window.TLT);
