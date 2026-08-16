/* ============================================================
   panels/timeline.js — chronology reconstruction
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let held = null;   // event id selected for click-to-place

  T.panels.timeline = {
    render(root) {
      const E = T.engine, C = E.active;
      const TL = C.timeline || { slots: [], events: [] };
      const events = (TL.events || []).filter(e => E.timelineVisible(e));
      const placed = E.st.timeline;

      root.appendChild(T.ui.head('TIMELINE', TL.label || 'Place each established event where the record puts it.', [
        el('button', { class: 'btn tiny', text: 'VERIFY SEQUENCE', onclick: verify }),
        el('button', { class: 'btn tiny', text: 'CLEAR PLACED', onclick: () => {
          T.ui.confirm('CLEAR TIMELINE', 'Remove every event you have positioned? Fixed police reference points stay.', () => {
            Object.keys(E.st.timeline).forEach(k => { const ev = E.tlEvent(k); if (!ev || !ev.fixed) delete E.st.timeline[k]; });
            E.st.timelineChecked = false; E.persist(); T.ui.repaint();
          });
        } })
      ]));

      const wrap = el('div', { class: 'tl-wrap' });

      /* ---- track ---- */
      const track = el('div', { class: 'tl-track' });
      (TL.slots || []).forEach(slot => {
        const s = el('div', { class: 'tl-slot', 'data-time': slot });
        const here = events.filter(e => placed[e.id] === slot);
        if (here.length) s.classList.add('filled');
        if (here.some(e => e.fixed)) s.classList.add('fixed');
        here.forEach(e => s.appendChild(evChip(e, true)));
        s.addEventListener('dragover', ev => { ev.preventDefault(); s.classList.add('drop-hover'); });
        s.addEventListener('dragleave', () => s.classList.remove('drop-hover'));
        s.addEventListener('drop', ev => {
          ev.preventDefault(); s.classList.remove('drop-hover');
          const id = ev.dataTransfer.getData('text/plain');
          if (id) { E.placeEvent(id, slot); T.audio.play('pin'); T.ui.repaint(); }
        });
        s.addEventListener('click', () => {
          if (!held) return;
          E.placeEvent(held, slot); held = null; T.audio.play('pin'); T.ui.repaint();
        });
        track.appendChild(s);
      });
      const trackBox = el('div', {}, [
        el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--ink-3)', marginBottom: '10px' }, text: (TL.dateLabel || 'CHRONOLOGY') }),
        track
      ]);
      wrap.appendChild(trackBox);

      /* ---- pool ---- */
      const pool = el('div', { class: 'tl-pool' });
      pool.appendChild(el('h4', { text: 'UNPLACED EVENTS' }));
      const unplaced = events.filter(e => !placed[e.id]);
      if (!unplaced.length) pool.appendChild(el('div', { style: { color: 'var(--ink-3)', fontSize: '12.5px', fontStyle: 'italic' }, text: 'Everything you know has been positioned.' }));
      unplaced.forEach(e => pool.appendChild(evChip(e, false)));

      if (held) pool.appendChild(el('div', { style: { marginTop: '10px', fontFamily: 'var(--mono)', fontSize: '10.5px', color: 'var(--amber)' }, text: 'HOLDING: ' + (E.tlEvent(held) || {}).label + ' — now click a time slot.' }));

      if (E.st.timelineChecked) {
        pool.appendChild(el('div', {
          class: 'tl-verify', style: {
            padding: '10px 12px', border: '1px solid ' + (E.st.timelineScore === 1 ? '#2c4d38' : 'var(--red-dim)'),
            background: E.st.timelineScore === 1 ? 'rgba(79,157,105,.08)' : 'rgba(200,57,47,.06)', fontSize: '12.5px'
          },
          html: E.st.timelineScore === 1
            ? '<b>SEQUENCE CONFIRMED.</b> Every event sits where the record puts it.'
            : 'Accuracy <b>' + Math.round(E.st.timelineScore * 100) + '%</b>. Some events are wrong or missing — the verification does not say which.'
        }));
      }
      pool.appendChild(el('div', { class: 'tl-note', text: 'Drag an event onto a time, or tap it and then tap a slot. Red markers are police-fixed reference points and cannot move.' }));
      wrap.appendChild(pool);

      root.appendChild(wrap);
    }
  };

  function evChip(e, onTrack) {
    const E = T.engine;
    const fixed = !!e.fixed;
    const chip = el('div', {
      class: 'tl-ev' + (fixed ? ' fixed' : '') + (held === e.id ? ' dragging' : ''),
      draggable: !fixed, title: e.hint || ''
    }, [
      el('span', { text: e.label }),
      e.uncertain && !fixed ? el('span', { class: 'chip amber', text: e.uncertain }) : null,
      onTrack && !fixed ? el('span', { class: 'tle-x', text: '✕', title: 'Return to pool', onclick: ev => { ev.stopPropagation(); E.unplaceEvent(e.id); T.ui.repaint(); } }) : null
    ]);
    if (!fixed) {
      chip.addEventListener('dragstart', ev => { ev.dataTransfer.setData('text/plain', e.id); chip.classList.add('dragging'); });
      chip.addEventListener('dragend', () => chip.classList.remove('dragging'));
      chip.addEventListener('click', ev => {
        if (ev.target.classList.contains('tle-x')) return;
        held = (held === e.id) ? null : e.id;
        T.audio.play('tick'); T.ui.repaint();
      });
    }
    if (e.ev) chip.addEventListener('dblclick', () => { const x = E.ev(e.ev); if (x) T.ui.evidenceModal(x); });
    return chip;
  }

  function verify() {
    const r = T.engine.verifyTimeline();
    if (r.right === r.total && r.total > 0) { T.audio.play('deduce'); T.ui.toast('**Sequence confirmed.** ' + r.total + '/' + r.total + ' events correctly positioned.', 'good', 4500); }
    else { T.audio.play('nomatch'); T.ui.toast(r.right + ' of ' + r.total + ' events correctly positioned.', 'warn', 4000); }
    T.ui.repaint();
  }
})(window.TLT);
