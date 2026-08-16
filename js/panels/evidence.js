/* ============================================================
   panels/evidence.js — the evidence register
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let filter = 'all', query = '', sort = 'found';

  const CATS = ['all', 'physical', 'forensic', 'digital', 'financial', 'document', 'testimony', 'observation'];

  T.panels.evidence = {
    render(root) {
      const E = T.engine;
      root.appendChild(T.ui.head('EVIDENCE REGISTER',
        E.evidenceFound() + ' of ' + E.evidenceTotal() + ' exhibits logged', [
        el('button', { class: 'btn tiny', text: sort === 'found' ? 'SORT: ORDER FOUND' : 'SORT: CATEGORY', onclick: () => { sort = sort === 'found' ? 'cat' : 'found'; T.ui.repaint(); } })
      ]));

      const bar = el('div', { class: 'filter-bar' });
      const s = el('input', { type: 'search', placeholder: 'Search exhibits, text, IDs…', value: query });
      s.addEventListener('input', T.debounce(() => { query = s.value; paint(); }, 160));
      bar.appendChild(s);
      CATS.forEach(c => bar.appendChild(el('button', {
        class: 'loc-tab' + (filter === c ? ' active' : ''),
        text: c.toUpperCase(),
        onclick: () => { filter = c; T.ui.repaint(); }
      })));
      root.appendChild(bar);

      const list = el('div', { class: 'ev-list' });
      root.appendChild(list);

      function paint() {
        T.clear(list);
        let items = E.st.discovered.map(id => E.ev(id)).filter(Boolean);
        if (filter !== 'all') items = items.filter(e => e.category === filter);
        if (query) {
          const q = query.toLowerCase();
          items = items.filter(e => (e.name + ' ' + e.summary + ' ' + (e.detail || '') + ' ' + e.id + ' ' + (e.where || '')).toLowerCase().indexOf(q) >= 0);
        }
        if (sort === 'cat') items.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
        if (!items.length) { list.appendChild(el('div', { class: 'empty', text: 'No exhibits match. Keep looking — most of this case is not lying in the open.' })); return; }
        items.forEach(e => list.appendChild(T.ui.evCard(e, ev => T.ui.evidenceModal(ev))));
      }
      paint();
    }
  };
})(window.TLT);
