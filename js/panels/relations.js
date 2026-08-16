/* ============================================================
   panels/relations.js — force-free radial relationship map (SVG)
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  const NS = 'http://www.w3.org/2000/svg';

  const STYLE = {
    family:    { c: '#8ab08e', d: '' },
    romantic:  { c: '#c07a6e', d: '' },
    business:  { c: '#7fa3bd', d: '' },
    financial: { c: '#c9a256', d: '6 3' },
    conflict:  { c: '#c8392f', d: '' },
    concealed: { c: '#8a6bb1', d: '4 4' },
    professional: { c: '#6f7f8c', d: '' }
  };

  T.panels.relations = {
    render(root) {
      const E = T.engine, C = E.active;
      const rels = (C.relationships || []).filter(r => !r.req || E.meets(r.req));
      const hiddenCount = (C.relationships || []).length - rels.length;

      root.appendChild(T.ui.head('RELATIONSHIP MAP',
        rels.length + ' established links' + (hiddenCount ? ' · ' + hiddenCount + ' not yet established' : '')));

      const people = (C.suspects || []).map(s => ({ id: s.id, name: s.name, sub: s.occupation }));
      people.unshift({ id: 'victim', name: C.victim.name, sub: 'DECEASED', victim: true });
      (C.extraNodes || []).forEach(n => people.push(n));

      const W = 900, H = Math.max(520, 300 + people.length * 22);
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('class', 'rel-canvas');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

      const cx = W / 2, cy = H / 2;
      const R = Math.min(W, H) / 2 - 90;
      const pos = {};
      const ring = people.filter(p => !p.victim);
      pos['victim'] = { x: cx, y: cy };
      ring.forEach((p, i) => {
        const a = (i / ring.length) * Math.PI * 2 - Math.PI / 2;
        pos[p.id] = { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R * 0.86 };
      });

      // links
      rels.forEach(r => {
        const a = pos[r.a], b = pos[r.b];
        if (!a || !b) return;
        const st = STYLE[r.kind] || STYLE.professional;
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const curve = (r.a === 'victim' || r.b === 'victim') ? 0 : 22;
        const nx = -(b.y - a.y), ny = (b.x - a.x);
        const len = Math.hypot(nx, ny) || 1;
        const px = mx + nx / len * curve, py = my + ny / len * curve;
        const path = document.createElementNS(NS, 'path');
        path.setAttribute('d', 'M' + a.x + ' ' + a.y + ' Q' + px + ' ' + py + ' ' + b.x + ' ' + b.y);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', r.hidden ? STYLE.concealed.c : st.c);
        path.setAttribute('stroke-width', r.strong ? 2.4 : 1.4);
        path.setAttribute('stroke-opacity', '.72');
        if (r.hidden || st.d) path.setAttribute('stroke-dasharray', r.hidden ? '4 4' : st.d);
        svg.appendChild(path);
        const t = document.createElementNS(NS, 'text');
        t.setAttribute('x', px); t.setAttribute('y', py - 4);
        t.setAttribute('text-anchor', 'middle');
        t.setAttribute('class', 'link-label');
        t.setAttribute('fill', r.hidden ? STYLE.concealed.c : st.c);
        t.textContent = r.label;
        svg.appendChild(t);
      });

      // nodes
      people.forEach(p => {
        const q = pos[p.id]; if (!q) return;
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('transform', 'translate(' + q.x + ',' + q.y + ')');
        g.setAttribute('style', 'cursor:pointer');
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('r', p.victim ? 30 : 22);
        c.setAttribute('fill', p.victim ? '#2a1416' : '#181d23');
        c.setAttribute('stroke', p.victim ? '#c8392f' : '#39424c');
        c.setAttribute('stroke-width', p.victim ? 2 : 1.4);
        g.appendChild(c);
        const ini = document.createElementNS(NS, 'text');
        ini.setAttribute('text-anchor', 'middle'); ini.setAttribute('y', 5);
        ini.setAttribute('fill', p.victim ? '#ff9a92' : '#cfd6dd');
        ini.setAttribute('font-family', 'var(--serif)'); ini.setAttribute('font-size', '15');
        ini.textContent = initials(p.name);
        g.appendChild(ini);
        const lbl = document.createElementNS(NS, 'text');
        lbl.setAttribute('text-anchor', 'middle'); lbl.setAttribute('y', p.victim ? 48 : 40);
        lbl.setAttribute('fill', '#9aa3ad'); lbl.setAttribute('font-size', '11');
        lbl.setAttribute('font-family', 'var(--sans)');
        lbl.textContent = p.name;
        g.appendChild(lbl);
        if (p.victim) {
          const sub = document.createElementNS(NS, 'text');
          sub.setAttribute('text-anchor', 'middle'); sub.setAttribute('y', 62);
          sub.setAttribute('fill', '#7d5a58'); sub.setAttribute('font-size', '9');
          sub.setAttribute('font-family', 'var(--mono)'); sub.setAttribute('letter-spacing', '2');
          sub.textContent = 'DECEASED';
          g.appendChild(sub);
        }
        g.addEventListener('click', () => { if (!p.victim && T.engine.sus(p.id)) T.panels.suspects.open(p.id); });
        svg.appendChild(g);
      });

      root.appendChild(svg);

      const legend = el('div', { class: 'rel-legend' });
      Object.keys(STYLE).forEach(k => legend.appendChild(el('span', {}, [
        el('i', { style: { background: STYLE[k].c } }), el('span', { text: k.toUpperCase() })
      ])));
      root.appendChild(legend);

      const listed = el('div', { style: { marginTop: '22px' } });
      rels.forEach(r => listed.appendChild(el('div', {
        style: { padding: '9px 0', borderBottom: '1px dotted var(--line-soft)', fontSize: '13px' }
      }, [
        el('span', { text: E.susName(r.a) + '  ↔  ' + E.susName(r.b), style: { color: '#fff' } }),
        el('span', { text: '  ·  ' + r.label, style: { color: 'var(--ink-2)' } }),
        r.detail ? el('div', { style: { color: 'var(--ink-3)', fontSize: '12px', marginTop: '2px' }, html: T.rich(r.detail) }) : null
      ])));
      root.appendChild(listed);
    }
  };

  function initials(n) {
    return String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
  }
})(window.TLT);
