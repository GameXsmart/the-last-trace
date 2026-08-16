/* ============================================================
   panels/board.js — the corkboard: drag nodes, string connections
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  const NS = 'http://www.w3.org/2000/svg';
  let linkFrom = null, outer = null, svg = null, canvas = null;

  const LINK_LABELS = ['knew', 'lied about', 'was seen with', 'paid', 'owed', 'threatened', 'protecting',
    'contradicts', 'proves', 'places at scene', 'motive for', 'happened before', 'happened after', 'same person as'];

  T.panels.board = {
    render(root) {
      const E = T.engine;
      const B = E.st.board;

      root.appendChild(T.ui.head('THEORY BOARD', B.nodes.length + ' cards · ' + B.links.length + ' connections', [
        el('button', { class: 'btn tiny', text: '+ SUSPECT', onclick: () => pickSuspect() }),
        el('button', { class: 'btn tiny', text: '+ EVIDENCE', onclick: () => T.ui.pickEvidence('PIN EVIDENCE TO BOARD', null, e => { add('evidence', e.id, e.name); }) }),
        el('button', { class: 'btn tiny', text: '+ EVENT', onclick: () => pickEvent() }),
        el('button', { class: 'btn tiny', text: '+ LOCATION', onclick: () => pickLocation() }),
        el('button', { class: 'btn tiny', text: '+ NOTE', onclick: () => addNote() }),
        el('button', { class: 'btn tiny', text: 'TIDY', onclick: tidy }),
        el('button', { class: 'btn tiny', text: 'CLEAR', onclick: () => T.ui.confirm('CLEAR BOARD', 'Remove every card and string?', () => { B.nodes = []; B.links = []; E.persist(); T.ui.repaint(); }) })
      ]));

      outer = el('div', { class: 'board-outer' });
      svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'board-svg');
      canvas = el('div', { class: 'board-canvas' });
      outer.appendChild(svg);
      outer.appendChild(canvas);
      outer.appendChild(el('div', {
        class: 'board-hint',
        text: linkFrom ? 'LINKING FROM: ' + (B.nodes.find(n => n.nid === linkFrom) || {}).name + ' — click a second card (Esc to cancel)'
          : 'DRAG TO MOVE · CLICK A CARD THEN ANOTHER TO STRING THEM · CLICK A STRING TO CUT IT'
      }));
      root.appendChild(outer);

      if (!B.nodes.length) {
        canvas.appendChild(el('div', {
          style: {
            position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
            color: 'rgba(255,255,255,.35)', fontFamily: 'var(--serif)', fontStyle: 'italic', textAlign: 'center', width: '80%'
          },
          text: 'An empty board. Pin the people, then the things that will not sit quietly beside them.'
        }));
      }

      B.nodes.forEach(n => canvas.appendChild(nodeEl(n)));
      drawLinks();

      root.appendChild(el('div', {
        style: { marginTop: '14px', fontSize: '12.5px', color: 'var(--ink-3)', fontStyle: 'italic', maxWidth: '78ch' },
        text: 'The board is yours. Nothing here is graded — it exists so that you can see the shape of what you already know.'
      }));
    },

    addNode: add
  };

  function add(kind, refId, name) {
    const E = T.engine, B = E.st.board;
    if (B.nodes.some(n => n.kind === kind && n.ref === refId)) { T.ui.toast('Already on the board.', ''); return; }
    const seq = B.seq = (B.seq || 0) + 1;
    const r = T.rng('b' + seq + refId);
    const node = {
      nid: (T.coop.active ? T.net.self.id.slice(-3) : 'n') + seq, kind: kind, ref: refId, name: name,
      x: 40 + r() * 520, y: 30 + r() * 380
    };
    B.nodes.push(node);
    if (T.coop.active) T.coop.boardAdd(node);
    E.persist(); T.audio.play('pin');
    if (T.ui.curPanel === 'board') T.ui.repaint(); else T.ui.refreshChrome();
  }

  function addNote() {
    const ta = el('textarea', { rows: 4, placeholder: 'Write a card…', style: { width: '100%', background: 'var(--bg-3)', border: '1px solid var(--line)', padding: '10px', borderRadius: '3px', color: 'var(--ink)' } });
    T.ui.modal({
      title: 'NEW CARD', size: 'narrow', body: ta,
      foot: [el('button', { class: 'btn primary', text: 'PIN IT', onclick: () => { const v = ta.value.trim(); T.ui.closeModal(); if (v) add('note', 'note' + Date.now(), v); } })]
    });
  }

  function pickSuspect() {
    const C = T.engine.active;
    const list = el('div', { class: 'pick-list' },
      [{ id: 'victim', name: C.victim.name, occupation: 'DECEASED' }].concat(C.suspects || []).map(s =>
        el('button', { class: 'pick-item', onclick: () => { T.ui.closeModal(); add('suspect', s.id, s.name); } },
          [el('span', { text: s.name }), el('small', { text: s.occupation })])));
    T.ui.modal({ title: 'PIN A PERSON', size: 'narrow', body: list });
  }

  function pickEvent() {
    const E = T.engine;
    const evs = ((E.active.timeline || {}).events || []).filter(e => E.timelineVisible(e));
    const list = el('div', { class: 'pick-list' }, evs.map(e =>
      el('button', { class: 'pick-item', onclick: () => { T.ui.closeModal(); add('event', e.id, e.label + (E.st.timeline[e.id] ? ' — ' + E.st.timeline[e.id] : '')); } },
        [el('span', { text: e.label }), el('small', { text: E.st.timeline[e.id] || 'unplaced' })])));
    T.ui.modal({ title: 'PIN AN EVENT', size: 'narrow', body: list.children.length ? list : el('div', { class: 'empty', text: 'No events known.' }) });
  }

  function pickLocation() {
    const E = T.engine;
    const locs = (E.active.locations || []).filter(l => !l.req || E.meets(l.req));
    const list = el('div', { class: 'pick-list' }, locs.map(l =>
      el('button', { class: 'pick-item', onclick: () => { T.ui.closeModal(); add('location', l.id, l.name); } },
        [el('span', { text: l.name })])));
    T.ui.modal({ title: 'PIN A LOCATION', size: 'narrow', body: list.children.length ? list : el('div', { class: 'empty', text: 'No locations.' }) });
  }

  function nodeEl(n) {
    const E = T.engine;
    const d = el('div', {
      class: 'board-node k-' + n.kind + (linkFrom === n.nid ? ' linking' : ''),
      style: { left: n.x + 'px', top: n.y + 'px' }
    }, [
      el('span', { class: 'bn-pin' }),
      el('span', { class: 'bn-k', text: n.kind.toUpperCase() }),
      el('span', { class: 'bn-n', text: n.name }),
      el('span', {
        class: 'bn-x', text: '✕', title: 'Remove card', onclick: ev => {
          ev.stopPropagation();
          E.st.board.nodes = E.st.board.nodes.filter(x => x.nid !== n.nid);
          E.st.board.links = E.st.board.links.filter(l => l.a !== n.nid && l.b !== n.nid);
          if (T.coop.active) T.coop.boardDel(n.nid);
          E.persist(); T.ui.repaint();
        }
      })
    ]);

    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
    d.addEventListener('pointerdown', ev => {
      if (ev.target.classList.contains('bn-x')) return;
      dragging = true; moved = false;
      sx = ev.clientX; sy = ev.clientY; ox = n.x; oy = n.y;
      d.setPointerCapture(ev.pointerId); d.classList.add('dragging');
    });
    d.addEventListener('pointermove', ev => {
      if (!dragging) return;
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      const r = outer.getBoundingClientRect();
      n.x = T.clamp(ox + dx, 0, r.width - 176);
      n.y = T.clamp(oy + dy, 0, r.height - 70);
      d.style.left = n.x + 'px'; d.style.top = n.y + 'px';
      drawLinks();
    });
    d.addEventListener('pointerup', ev => {
      if (!dragging) return;
      dragging = false; d.classList.remove('dragging');
      try { d.releasePointerCapture(ev.pointerId); } catch (e) {}
      if (moved) { T.engine.persist(); if (T.coop.active) T.coop.boardMove(n.nid, n.x, n.y); return; }
      // click = link mode
      if (!linkFrom) { linkFrom = n.nid; T.audio.play('tick'); T.ui.repaint(); }
      else if (linkFrom === n.nid) { linkFrom = null; T.ui.repaint(); }
      else { const from = linkFrom; linkFrom = null; askLabel(from, n.nid); }
    });
    return d;
  }

  function askLabel(a, b) {
    const E = T.engine;
    const sel = el('div', { class: 'pick-list' }, LINK_LABELS.map(l =>
      el('button', { class: 'pick-item', onclick: () => { T.ui.closeModal(); commit(l); } }, el('span', { text: l }))));
    const custom = el('input', { type: 'text', placeholder: 'or type your own…', style: { width: '100%', margin: '10px 0', background: 'var(--bg-3)', border: '1px solid var(--line)', padding: '8px 10px', borderRadius: '3px' } });
    custom.addEventListener('keydown', e => { if (e.key === 'Enter' && custom.value.trim()) { T.ui.closeModal(); commit(custom.value.trim()); } });
    function commit(label) {
      E.st.board.links.push({ a: a, b: b, label: label });
      if (T.coop.active) T.coop.boardLink(a, b, label);
      E.persist(); T.audio.play('pin'); T.ui.repaint();
    }
    T.ui.modal({
      title: 'LABEL THE STRING', size: 'narrow',
      body: el('div', {}, [custom, sel]),
      onClose: () => { T.ui.repaint(); }
    });
  }

  function drawLinks() {
    if (!svg) return;
    const B = T.engine.st.board;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const map = {}; B.nodes.forEach(n => map[n.nid] = n);
    B.links.forEach((l, i) => {
      const a = map[l.a], b = map[l.b];
      if (!a || !b) return;
      const ax = a.x + 86, ay = a.y + 8, bx = b.x + 86, by = b.y + 8;
      const path = document.createElementNS(NS, 'path');
      const sag = 18 + Math.abs(ax - bx) * 0.06;
      path.setAttribute('d', 'M' + ax + ' ' + ay + ' Q' + ((ax + bx) / 2) + ' ' + ((ay + by) / 2 + sag) + ' ' + bx + ' ' + by);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', '#b9483c');
      path.setAttribute('stroke-width', '1.8');
      path.setAttribute('stroke-opacity', '.85');
      path.setAttribute('style', 'pointer-events:stroke;cursor:pointer');
      path.addEventListener('click', () => {
        B.links.splice(i, 1);
        if (T.coop.active) T.coop.boardCut(i);
        T.engine.persist(); T.audio.play('tick'); T.ui.repaint();
      });
      svg.appendChild(path);
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', (ax + bx) / 2); t.setAttribute('y', (ay + by) / 2 + sag + 12);
      t.setAttribute('text-anchor', 'middle'); t.setAttribute('class', 'link-label');
      t.textContent = l.label;
      svg.appendChild(t);
    });
  }

  function tidy() {
    const B = T.engine.st.board;
    const r = outer.getBoundingClientRect();
    const cols = Math.max(1, Math.floor((r.width - 20) / 190));
    B.nodes.forEach((n, i) => { n.x = 14 + (i % cols) * 188; n.y = 16 + Math.floor(i / cols) * 104; });
    T.engine.persist(); T.ui.repaint();
  }

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && linkFrom) { linkFrom = null; if (T.ui.curPanel === 'board') T.ui.repaint(); } });
})(window.TLT);
