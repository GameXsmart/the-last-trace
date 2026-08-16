/* ============================================================
   panels/notes.js — detective notebook + pinned items
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;

  T.panels.notes = {
    render(root) {
      const E = T.engine;
      root.appendChild(T.ui.head('NOTEBOOK', 'Saved automatically', [
        el('button', { class: 'btn tiny', text: 'INSERT TIMESTAMP', onclick: () => insert('[' + T.hhmmss(E.elapsedMs()) + '] ') }),
        el('button', { class: 'btn tiny', text: 'INSERT DIVIDER', onclick: () => insert('\n──────────────\n') })
      ]));

      const layout = el('div', { class: 'notes-layout' });

      const ta = el('textarea', {
        class: 'notepad', id: 'notepad', spellcheck: false,
        placeholder: 'Marta had a key.\nThe printer log says 20:52 — who was in the flat?\nWhy would anyone repaint a window in November?'
      });
      ta.value = E.st.notes || '';
      ta.addEventListener('input', T.debounce(() => { E.setNotes(ta.value); }, 400));
      layout.appendChild(el('div', {}, [ta,
        el('div', { style: { marginTop: '8px', fontFamily: 'var(--mono)', fontSize: '10.5px', color: 'var(--ink-3)' }, text: 'Notes persist in this browser between sessions.' })
      ]));

      const side = el('div', {});
      side.appendChild(el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.24em', color: 'var(--ink-3)', marginBottom: '10px' }, text: 'PINNED' }));
      const pl = el('div', { class: 'pin-list' });
      if (!E.st.pins.length) pl.appendChild(el('div', { style: { color: 'var(--ink-3)', fontStyle: 'italic', fontSize: '13px' }, text: 'Nothing pinned yet. Pin exhibits and documents from their detail view.' }));
      E.st.pins.forEach(p => {
        const item = el('div', { class: 'pin-item' }, [
          el('span', { class: 'pi-x', text: '✕', title: 'Unpin', onclick: () => { E.unpin(p.kind, p.id); T.ui.repaint(); } }),
          el('div', { style: { fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '.2em', color: 'var(--ink-3)' }, text: p.kind.toUpperCase() }),
          el('div', { text: p.label, style: { marginTop: '2px' } })
        ]);
        item.addEventListener('click', ev => {
          if (ev.target.classList.contains('pi-x')) return;
          if (p.kind === 'evidence') { const e = E.ev(p.id); if (e) T.ui.evidenceModal(e); }
          if (p.kind === 'document') T.panels.documents.open(p.id);
        });
        pl.appendChild(item);
      });
      side.appendChild(pl);
      layout.appendChild(side);
      root.appendChild(layout);

      function insert(txt) {
        const t = document.getElementById('notepad');
        const p = t.selectionStart;
        t.value = t.value.slice(0, p) + txt + t.value.slice(t.selectionEnd);
        t.focus(); t.selectionStart = t.selectionEnd = p + txt.length;
        E.setNotes(t.value);
      }
    }
  };
})(window.TLT);
