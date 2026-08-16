/* ============================================================
   panels/scene.js — locations & searchable hotspots
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let curLoc = null;

  T.panels.scene = {
    render(root) {
      const E = T.engine, C = E.active;
      const locs = C.locations || [];
      if (!locs.length) { root.appendChild(el('div', { class: 'empty', text: 'No searchable locations in this case.' })); return; }

      const open = locs.filter(l => !l.req || E.meets(l.req));
      if (!curLoc || !open.some(l => l.id === curLoc)) curLoc = (open[0] || locs[0]).id;

      root.appendChild(T.ui.head('LOCATIONS', 'Examine a scene. Not every surface holds something.'));

      const tabs = el('div', { class: 'loc-tabs' });
      locs.forEach(l => {
        const avail = !l.req || E.meets(l.req);
        const spots = (l.spots || []).filter(s => !s.req || E.meets(s.req));
        const done = spots.length && spots.every(s => E.st.searched.indexOf(s.id) >= 0);
        tabs.appendChild(el('button', {
          class: 'loc-tab' + (l.id === curLoc ? ' active' : '') + (done ? ' done' : ''),
          disabled: !avail,
          title: avail ? l.name : 'Not yet accessible',
          text: (avail ? l.name : '🔒 ' + l.name) + (avail && spots.length ? '  (' + spots.filter(s => E.st.searched.indexOf(s.id) >= 0).length + '/' + spots.length + ')' : ''),
          onclick: () => { curLoc = l.id; T.ui.repaint(); }
        }));
      });
      root.appendChild(tabs);

      const L = locs.find(l => l.id === curLoc);
      root.appendChild(el('div', { class: 'loc-desc', html: T.rich(L.desc) }));

      const grid = el('div', { class: 'spot-grid' });
      (L.spots || []).forEach(sp => {
        const unlocked = !sp.req || E.meets(sp.req);
        const searched = E.st.searched.indexOf(sp.id) >= 0;
        const yielded = searched && (sp.yields || []).length > 0;
        const node = el('button', {
          class: 'spot' + (searched ? ' searched' : '') + (yielded ? ' yielded' : '') + (unlocked ? '' : ' locked'),
          disabled: !unlocked
        }, [
          el('span', { class: 'sp-tag', text: !unlocked ? 'SEALED' : searched ? (yielded ? 'LOGGED' : 'CLEAR') : 'UNEXAMINED' }),
          el('span', { class: 'sp-name', text: sp.name }),
          el('span', { class: 'sp-hint', text: unlocked ? (sp.hint || '') : (sp.lockedHint || 'Requires further authority.') })
        ]);
        if (unlocked && !searched) node.addEventListener('click', () => doSearch(node, sp));
        else if (searched) node.addEventListener('click', () => showResult(sp));
        grid.appendChild(node);
      });
      root.appendChild(grid);

      const total = (C.locations || []).reduce((n, l) => n + (l.spots || []).filter(s => !s.req || E.meets(s.req)).length, 0);
      root.appendChild(el('div', {
        style: { marginTop: '22px', fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--ink-3)', letterSpacing: '.1em' },
        text: E.st.searched.length + ' / ' + total + ' ACCESSIBLE POINTS EXAMINED ACROSS ALL SCENES'
      }));
    }
  };

  function doSearch(node, sp) {
    T.audio.play('scan');
    const bar = el('div', { class: 'scanbar' });
    node.appendChild(bar);
    node.disabled = true;
    const delay = T.save.settings().motion ? 850 : 120;
    setTimeout(() => {
      const res = T.engine.searchSpot(sp);
      bar.remove();
      showResult(sp, res.found);
      T.ui.repaint();
    }, delay);
  }

  function showResult(sp, found) {
    const E = T.engine;
    const yields = (sp.yields || []).map(id => E.ev(id)).filter(Boolean);
    const body = el('div', {}, [
      el('div', {
        style: { fontFamily: 'var(--serif)', fontStyle: 'italic', color: '#c8cfd6', marginBottom: '16px', fontSize: '15px' },
        html: T.rich(sp.result || (yields.length ? 'You log what you find.' : 'Nothing of evidential value.'))
      })
    ]);
    if (!yields.length) {
      body.appendChild(el('div', { class: 'empty', text: 'No exhibit recovered from this point.' }));
    } else {
      yields.forEach(e => body.appendChild(T.ui.evCard(e, ev => { T.ui.closeModal(); T.ui.evidenceModal(ev); })));
    }
    T.ui.modal({
      title: 'EXAMINATION — ' + sp.name.toUpperCase(),
      sub: found && found.length ? found.length + ' NEW EXHIBIT(S)' : '',
      body: body, sound: yields.length ? 'evidence' : 'paper',
      foot: el('button', { class: 'btn primary', text: 'CLOSE', onclick: () => T.ui.closeModal() })
    });
  }
})(window.TLT);
