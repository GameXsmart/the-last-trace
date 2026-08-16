/* ============================================================
   accuse.js — the accusation form, verdict, and final revelation
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;

  const draft = { culprit: null, motive: null, method: null, opportunity: null, evidence: [] };

  T.accuse = {
    open() {
      const E = T.engine, C = E.active;
      if (E.st.solved) { T.accuse.reveal(); return; }
      const opts = C.accusationOptions || {};
      const body = el('div', { class: 'acc-form' });

      body.appendChild(el('p', {
        style: { color: 'var(--ink-2)', margin: 0, maxWidth: '74ch' },
        html: T.rich('A name is not a case. State who, why, how, and when — then produce the exhibits that carry it. ' +
          'An unsupported accusation is recorded against you and the file stays open.')
      }));

      body.appendChild(block('CULPRIT', (C.suspects || []).map(s => ({ v: s.id, l: s.name, s: s.occupation })), 'culprit'));
      body.appendChild(block('MOTIVE', (opts.motives || []).map(m => ({ v: m.id, l: m.label, s: m.sub })), 'motive'));
      body.appendChild(block('METHOD', (opts.methods || []).map(m => ({ v: m.id, l: m.label, s: m.sub })), 'method'));
      body.appendChild(block('OPPORTUNITY / WINDOW', (opts.opportunities || []).map(m => ({ v: m.id, l: m.label, s: m.sub })), 'opportunity'));

      /* evidence */
      const evBlock = el('div', { class: 'acc-block' }, [
        el('h4', { text: 'SUPPORTING EXHIBITS (choose ' + (C.solution.evidenceNeed || 3) + ' or more)' })
      ]);
      const chosen = el('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' } });
      function paintChosen() {
        T.clear(chosen);
        if (!draft.evidence.length) chosen.appendChild(el('span', { style: { color: 'var(--ink-3)', fontSize: '12.5px', fontStyle: 'italic' }, text: 'No exhibits attached.' }));
        draft.evidence.forEach(id => {
          const e = E.ev(id);
          chosen.appendChild(el('button', {
            class: 'chip amber', text: (e ? e.name : id) + '  ✕',
            onclick: () => { draft.evidence = draft.evidence.filter(x => x !== id); paintChosen(); }
          }));
        });
      }
      paintChosen();
      evBlock.appendChild(chosen);
      evBlock.appendChild(el('button', {
        class: 'btn', text: '+ ATTACH EXHIBIT',
        onclick: () => T.ui.pickEvidence('ATTACH EXHIBIT', e => draft.evidence.indexOf(e.id) < 0, e => {
          draft.evidence.push(e.id); paintChosen();
          setTimeout(() => T.accuse.open(), 0);
        })
      }));
      body.appendChild(evBlock);

      function block(title, items, key) {
        const b = el('div', { class: 'acc-block' }, [el('h4', { text: title })]);
        const g = el('div', { class: 'opt-grid' });
        if (!items.length) g.appendChild(el('div', { class: 'empty', text: 'Nothing to choose.' }));
        items.forEach(it => g.appendChild(el('button', {
          class: 'opt' + (draft[key] === it.v ? ' sel' : ''),
          onclick: function () {
            draft[key] = it.v;
            Array.from(g.children).forEach(c => c.classList.remove('sel'));
            this.classList.add('sel'); T.audio.play('tick');
          }
        }, [el('span', { text: it.l }), it.s ? el('small', { text: it.s }) : null])));
        b.appendChild(g);
        return b;
      }

      T.ui.modal({
        title: 'FILE AN ACCUSATION', sub: C.title.toUpperCase(), size: 'wide', body: body,
        foot: [
          el('button', { class: 'btn', text: 'KEEP INVESTIGATING', onclick: () => T.ui.closeModal() }),
          el('button', { class: 'btn primary', text: 'SUBMIT TO THE PROSECUTOR', onclick: submit })
        ]
      });
    },

    reveal: reveal
  };

  function submit() {
    const E = T.engine, C = E.active;
    if (!draft.culprit || !draft.motive || !draft.method || !draft.opportunity) {
      T.ui.toast('Every field must be completed before submission.', 'bad'); return;
    }
    if (draft.evidence.length < (C.solution.evidenceNeed || 3)) {
      T.ui.toast('Attach at least ' + (C.solution.evidenceNeed || 3) + ' supporting exhibits.', 'bad'); return;
    }
    const res = E.submitAccusation(draft);
    T.ui.closeModal();
    if (res.perfect) {
      T.fx.breakthrough('CASE CLOSED', 'The prosecutor has accepted the filing.');
      setTimeout(reveal, 900);
      return;
    }

    const body = el('div', { class: 'acc-verdict bad' }, [
      el('div', { style: { fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.3em', color: 'var(--red)' }, text: 'RETURNED BY THE PROSECUTOR' }),
      el('h3', { style: { fontFamily: 'var(--serif)', fontSize: '26px', margin: '8px 0 10px' }, text: 'Your theory contains contradictions.' }),
      el('p', { style: { color: 'var(--ink-2)' }, text: 'The file goes back to you. Below is where it fails — no more than that.' }),
      el('ul', { class: 'weak-list' }, res.weak.map(w => el('li', { html: T.rich(w) })))
    ]);
    if (res.culprit) body.appendChild(el('div', {
      style: { marginTop: '14px', padding: '10px 14px', border: '1px solid var(--amber-dim)', background: 'rgba(217,154,43,.07)', fontSize: '13px' },
      html: T.rich('*The name, at least, survives scrutiny.*')
    }));
    T.ui.modal({
      title: 'ACCUSATION REJECTED', size: 'narrow', body: body, sound: 'wrong',
      foot: [
        el('button', { class: 'btn', text: 'REVIEW THE FILE', onclick: () => { T.ui.closeModal(); T.ui.openPanel('evidence'); } }),
        el('button', { class: 'btn primary', text: 'CONTINUE INVESTIGATING', onclick: () => T.ui.closeModal() })
      ]
    });
  }

  /* ================= FINAL REVELATION ================= */
  function reveal() {
    const E = T.engine, C = E.active, S = C.solution;
    const culprit = E.sus(S.culprit);
    const sc = E.score();
    const body = el('div', { class: 'reveal' });

    body.appendChild(el('div', { class: 'final-hero' }, [
      el('div', { class: 'fh-k', text: 'CASE ' + String(C.number).padStart(2, '0') + ' — CLOSED' }),
      el('div', { class: 'fh-t', text: C.title }),
      el('div', { class: 'stars', text: '★'.repeat(sc.stars) + '☆'.repeat(5 - sc.stars) }),
      el('div', { class: 'fh-s', text: sc.rank })
    ]));

    /* commendations earned on this file */
    const earned = T.badgesFor(C.id);
    if (earned.length) {
      body.appendChild(el('div', { class: 'badge-strip' }, earned.map(id => {
        const b = T.BADGES.find(x => x.id === id);
        return el('span', { class: 'badge-chip', title: b.d }, [el('span', { text: '★' }), el('span', { text: b.n })]);
      })));
    }

    /* culprit card — the name lifts out from under a redaction bar */
    const nameEl = el('div', {
      class: 'redact-line reveal-name',
      style: { fontFamily: 'var(--serif)', fontSize: '30px' }, text: culprit.name
    });
    body.appendChild(el('div', { class: 'culprit-card' }, [
      T.portrait(culprit.portrait || culprit.id, 92, { label: culprit.name }),
      el('div', {}, [
        el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.3em', color: 'var(--red)' }, text: 'CHARGED' }),
        nameEl,
        el('div', { style: { color: 'var(--ink-2)', fontSize: '13px' }, text: culprit.age + ' · ' + culprit.occupation })
      ])
    ]));
    setTimeout(() => { nameEl.classList.add('open'); T.audio.play('stamp'); }, 900);

    const EP = C.epilogue || {};
    sect('WHY THEY DID IT', EP.why);
    sect('HOW THEY DID IT', EP.how);
    sect('WHEN', EP.when);
    sect('WHAT THEY DID AFTERWARD', EP.after);
    sect('HOW THE EVIDENCE PROVES IT', EP.proof);

    function sect(h, txt) {
      if (!txt) return;
      body.appendChild(el('h3', {
        text: h, style: {
          fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--red)',
          margin: '26px 0 10px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
        }
      }));
      body.appendChild(el('div', { style: { color: '#c3cbd3', maxWidth: '76ch' }, html: T.rich(txt) }));
    }

    /* reconstruction */
    if (C.reconstruction && C.reconstruction.length) {
      body.appendChild(el('h3', {
        text: 'RECONSTRUCTION', style: {
          fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--red)',
          margin: '28px 0 10px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
        }
      }));
      const rec = el('div', { class: 'recon' });
      C.reconstruction.forEach(r => rec.appendChild(el('div', { class: 'recon-row' }, [
        el('div', { class: 'rr-t', text: r.t }),
        el('div', {}, [
          el('div', { class: 'rr-b', html: T.rich(r.b) }),
          el('div', { class: 'rr-e' }, (r.ev || []).map(id => {
            const e = E.ev(id);
            return el('button', {
              class: 'chip amber', text: e ? e.name : id,
              onclick: () => { if (e) T.ui.evidenceModal(e); }
            });
          }))
        ])
      ])));
      body.appendChild(rec);
    }

    /* red herrings & critical clues */
    if (C.redHerrings && C.redHerrings.length) {
      body.appendChild(el('h3', {
        text: 'WHAT WAS NOISE', style: {
          fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--amber)',
          margin: '28px 0 10px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
        }
      }));
      C.redHerrings.forEach(r => body.appendChild(el('div', { style: { padding: '10px 0', borderBottom: '1px dotted var(--line-soft)' } }, [
        el('div', { style: { color: '#fff', fontSize: '14px' }, text: r.what }),
        el('div', { style: { color: 'var(--ink-2)', fontSize: '13px', marginTop: '2px' }, html: T.rich(r.why) })
      ])));
    }

    const crit = (S.keyEvidence || []).map(id => E.ev(id)).filter(Boolean);
    if (crit.length) {
      body.appendChild(el('h3', {
        text: 'WHAT WAS DECISIVE', style: {
          fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--green)',
          margin: '28px 0 10px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
        }
      }));
      crit.forEach(e => body.appendChild(el('div', { style: { padding: '9px 0', borderBottom: '1px dotted var(--line-soft)' } }, [
        el('span', { class: 'chip green', text: e.id.toUpperCase() }),
        el('span', { text: '  ' + e.name, style: { color: '#fff' } }),
        el('div', { style: { color: 'var(--ink-2)', fontSize: '12.5px', marginTop: '3px' }, html: T.rich(e.summary) })
      ])));
    }

    /* how you solved it */
    body.appendChild(el('h3', {
      text: 'HOW YOU SOLVED IT', style: {
        fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--blue)',
        margin: '28px 0 10px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
      }
    }));
    const mine = (C.deductions || []).filter(d => E.didDeduce(d.id));
    if (mine.length) mine.forEach(d => body.appendChild(el('div', { style: { padding: '8px 0', borderBottom: '1px dotted var(--line-soft)', fontSize: '13px' } }, [
      el('span', { style: { color: '#fff' }, text: d.title }),
      el('div', { style: { color: 'var(--ink-3)', fontSize: '12.5px' }, html: T.rich(d.text) })
    ])));
    else body.appendChild(el('div', { class: 'empty', text: 'You reached the name without confirming the connections. Effective; unrepeatable.' }));

    /* score */
    body.appendChild(el('h3', {
      text: 'DETECTIVE RATING', style: {
        fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.26em', color: 'var(--red)',
        margin: '28px 0 10px', paddingBottom: '8px', borderBottom: '1px solid var(--line)'
      }
    }));
    const tbl = el('table', { class: 'score-table' });
    sc.rows.forEach(r => tbl.appendChild(el('tr', {}, [
      el('td', { text: r[0] }), el('td', { text: r[1], style: { color: 'var(--ink-3)' } }),
      el('td', { text: (r[2] > 0 ? '+' : '') + r[2], style: { color: r[2] < 0 ? '#e4776c' : '#8ed0a7' } })
    ])));
    tbl.appendChild(el('tr', { class: 'total' }, [
      el('td', { text: 'TOTAL', colSpan: 2 }), el('td', { text: sc.total + ' / ' + sc.max })
    ]));
    body.appendChild(tbl);

    const nextId = 'case' + (C.number + 1);
    const foot = [
      el('button', { class: 'btn', text: 'REMAIN IN THE FILE', onclick: () => T.ui.closeModal() }),
      el('button', { class: 'btn', text: 'CASE FILES', onclick: () => { T.ui.closeModal(); T.app.toFiles(); } })
    ];
    if (T.cases[nextId]) foot.push(el('button', {
      class: 'btn primary', text: 'OPEN CASE ' + String(C.number + 1).padStart(2, '0') + ' ▸',
      onclick: () => { T.ui.closeModal(); T.app.startCase(nextId, false); }
    }));

    T.ui.modal({ title: 'FINAL CASE ANALYSIS', sub: 'CASE ' + String(C.number).padStart(2, '0'), size: 'wide', body: body, foot: foot, sound: 'solved' });
  }
})(window.TLT);
