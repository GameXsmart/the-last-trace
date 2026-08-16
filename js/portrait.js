/* ============================================================
   portrait.js — deterministic SVG portraits + fingerprint plates
   All artwork is generated; no external or copyrighted assets.
   ============================================================ */
(function (T) {
  'use strict';

  const SKIN = ['#e8c39e', '#d9a97c', '#c08a5e', '#9c6b45', '#7a4f33', '#5c3a26', '#f0d5b8', '#b57f56'];
  const HAIR = ['#1b1b1e', '#2e2119', '#4a3222', '#6b4b2c', '#8d6b3f', '#b79a67', '#c9c9cd', '#7d7d84', '#3a1f1a', '#111114'];
  const CLOTH = ['#25303a', '#2c2b35', '#33302a', '#1f3330', '#3a2b2b', '#2a2f3d', '#37312c', '#232a2a'];

  /* draw a portrait as an <svg> element */
  T.portrait = function (seed, size, opts) {
    opts = opts || {};
    const r = T.rng('p:' + seed);
    const pick = a => a[Math.floor(r() * a.length)];
    const s = size || 64;

    const skin = pick(SKIN), hair = pick(HAIR), cloth = pick(CLOTH);
    const hairStyle = Math.floor(r() * 6);
    const facialHair = r() < 0.32 ? Math.floor(r() * 3) + 1 : 0;
    const glasses = r() < 0.26;
    const faceW = 30 + r() * 6;          // half-width-ish
    const chin = 62 + r() * 8;
    const eyeY = 44 + r() * 3;
    const browTilt = (r() - 0.5) * 5;
    const noseL = 6 + r() * 5;
    const mouthW = 8 + r() * 6;
    const mouthCurve = (r() - 0.55) * 5;
    const earSize = 5 + r() * 3;

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('width', s); svg.setAttribute('height', s);
    svg.setAttribute('class', 'portrait ' + (opts.class || ''));
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', opts.label || ('portrait of ' + seed));

    const gid = 'pg' + T.hash(String(seed)).toString(36);
    svg.innerHTML =
      '<defs>' +
        '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#20262c"/><stop offset="1" stop-color="#0d1013"/>' +
        '</linearGradient>' +
        '<clipPath id="' + gid + 'c"><rect x="0" y="0" width="100" height="100"/></clipPath>' +
      '</defs>' +
      '<g clip-path="url(#' + gid + 'c)">' +
      '<rect width="100" height="100" fill="url(#' + gid + ')"/>' +
      /* measuring lines, like a mugshot backdrop */
      '<g stroke="#ffffff" stroke-opacity=".055" stroke-width="1">' +
        '<line x1="0" y1="26" x2="100" y2="26"/><line x1="0" y1="52" x2="100" y2="52"/>' +
        '<line x1="0" y1="78" x2="100" y2="78"/>' +
      '</g>' +
      /* shoulders */
      '<path d="M12 100 C16 80 34 72 50 72 C66 72 84 80 88 100 Z" fill="' + cloth + '"/>' +
      '<path d="M50 72 L44 86 L50 92 L56 86 Z" fill="' + cloth + '" stroke="#00000033"/>' +
      /* neck */
      '<rect x="43" y="62" width="14" height="14" rx="5" fill="' + shade(skin, -18) + '"/>' +
      /* ears */
      '<ellipse cx="' + (50 - faceW * 0.92) + '" cy="' + (eyeY + 6) + '" rx="' + earSize + '" ry="' + (earSize + 1.5) + '" fill="' + shade(skin, -10) + '"/>' +
      '<ellipse cx="' + (50 + faceW * 0.92) + '" cy="' + (eyeY + 6) + '" rx="' + earSize + '" ry="' + (earSize + 1.5) + '" fill="' + shade(skin, -10) + '"/>' +
      /* face */
      '<path d="M' + (50 - faceW) + ' ' + (eyeY - 14) +
        ' C' + (50 - faceW) + ' ' + (chin - 8) + ' ' + (50 - faceW * 0.6) + ' ' + chin + ' 50 ' + chin +
        ' C' + (50 + faceW * 0.6) + ' ' + chin + ' ' + (50 + faceW) + ' ' + (chin - 8) + ' ' + (50 + faceW) + ' ' + (eyeY - 14) +
        ' C' + (50 + faceW) + ' ' + (eyeY - 30) + ' ' + (50 - faceW) + ' ' + (eyeY - 30) + ' ' + (50 - faceW) + ' ' + (eyeY - 14) + ' Z"' +
        ' fill="' + skin + '"/>' +
      hairPath(hairStyle, hair, faceW, eyeY) +
      /* brows */
      '<g stroke="' + shade(hair, -14) + '" stroke-width="2.4" stroke-linecap="round">' +
        '<line x1="' + (50 - faceW * 0.62) + '" y1="' + (eyeY - 7 + browTilt) + '" x2="' + (50 - faceW * 0.18) + '" y2="' + (eyeY - 8 - browTilt) + '"/>' +
        '<line x1="' + (50 + faceW * 0.18) + '" y1="' + (eyeY - 8 - browTilt) + '" x2="' + (50 + faceW * 0.62) + '" y2="' + (eyeY - 7 + browTilt) + '"/>' +
      '</g>' +
      /* eyes */
      '<g>' +
        '<ellipse cx="' + (50 - faceW * 0.4) + '" cy="' + eyeY + '" rx="4.4" ry="2.8" fill="#f2f2f0"/>' +
        '<ellipse cx="' + (50 + faceW * 0.4) + '" cy="' + eyeY + '" rx="4.4" ry="2.8" fill="#f2f2f0"/>' +
        '<circle cx="' + (50 - faceW * 0.4) + '" cy="' + eyeY + '" r="1.7" fill="#20252b"/>' +
        '<circle cx="' + (50 + faceW * 0.4) + '" cy="' + eyeY + '" r="1.7" fill="#20252b"/>' +
      '</g>' +
      (glasses ?
        '<g fill="none" stroke="#8d959d" stroke-width="1.3" opacity=".85">' +
          '<circle cx="' + (50 - faceW * 0.4) + '" cy="' + eyeY + '" r="7"/>' +
          '<circle cx="' + (50 + faceW * 0.4) + '" cy="' + eyeY + '" r="7"/>' +
          '<line x1="' + (50 - faceW * 0.4 + 7) + '" y1="' + eyeY + '" x2="' + (50 + faceW * 0.4 - 7) + '" y2="' + eyeY + '"/>' +
        '</g>' : '') +
      /* nose */
      '<path d="M50 ' + (eyeY + 2) + ' L' + (48.4) + ' ' + (eyeY + noseL) + ' Q50 ' + (eyeY + noseL + 2.4) + ' ' + (51.8) + ' ' + (eyeY + noseL) + '" fill="none" stroke="' + shade(skin, -26) + '" stroke-width="1.5" stroke-linecap="round"/>' +
      /* mouth */
      '<path d="M' + (50 - mouthW) + ' ' + (eyeY + noseL + 8) +
        ' Q50 ' + (eyeY + noseL + 8 + mouthCurve) + ' ' + (50 + mouthW) + ' ' + (eyeY + noseL + 8) + '"' +
        ' fill="none" stroke="' + shade(skin, -40) + '" stroke-width="1.8" stroke-linecap="round"/>' +
      facialHairPath(facialHair, hair, faceW, eyeY, noseL, chin) +
      '</g>';
    return svg;
  };

  function hairPath(style, hair, fw, eyeY) {
    const top = eyeY - 30, dark = shade(hair, -12);
    switch (style) {
      case 0: /* short crop */
        return '<path d="M' + (50 - fw - 1) + ' ' + (eyeY - 11) + ' C' + (50 - fw - 2) + ' ' + (top - 2) + ' ' + (50 + fw + 2) + ' ' + (top - 2) + ' ' + (50 + fw + 1) + ' ' + (eyeY - 11) +
          ' C' + (50 + fw) + ' ' + (eyeY - 20) + ' ' + (50 - fw) + ' ' + (eyeY - 20) + ' ' + (50 - fw - 1) + ' ' + (eyeY - 11) + ' Z" fill="' + hair + '"/>';
      case 1: /* side part */
        return '<path d="M' + (50 - fw - 2) + ' ' + (eyeY - 12) + ' C' + (50 - fw - 3) + ' ' + (top - 4) + ' ' + (50 + fw + 3) + ' ' + (top - 3) + ' ' + (50 + fw + 1) + ' ' + (eyeY - 14) +
          ' L' + (50 - fw * 0.1) + ' ' + (eyeY - 17) + ' L' + (50 - fw - 2) + ' ' + (eyeY - 12) + ' Z" fill="' + hair + '"/>';
      case 2: /* long */
        return '<path d="M' + (50 - fw - 3) + ' ' + (eyeY + 20) + ' C' + (50 - fw - 6) + ' ' + (top) + ' ' + (50 + fw + 6) + ' ' + (top) + ' ' + (50 + fw + 3) + ' ' + (eyeY + 20) +
          ' L' + (50 + fw) + ' ' + (eyeY + 18) + ' C' + (50 + fw + 2) + ' ' + (eyeY - 16) + ' ' + (50 - fw - 2) + ' ' + (eyeY - 16) + ' ' + (50 - fw) + ' ' + (eyeY + 18) + ' Z" fill="' + hair + '"/>';
      case 3: /* tied back / bun */
        return '<circle cx="50" cy="' + (top + 1) + '" r="' + (fw * 0.55) + '" fill="' + dark + '"/>' +
          '<path d="M' + (50 - fw - 1) + ' ' + (eyeY - 12) + ' C' + (50 - fw - 2) + ' ' + (top - 1) + ' ' + (50 + fw + 2) + ' ' + (top - 1) + ' ' + (50 + fw + 1) + ' ' + (eyeY - 12) +
          ' C' + (50 + fw) + ' ' + (eyeY - 21) + ' ' + (50 - fw) + ' ' + (eyeY - 21) + ' ' + (50 - fw - 1) + ' ' + (eyeY - 12) + ' Z" fill="' + hair + '"/>';
      case 4: /* balding */
        return '<path d="M' + (50 - fw - 1) + ' ' + (eyeY - 8) + ' C' + (50 - fw - 2) + ' ' + (eyeY - 20) + ' ' + (50 - fw * 0.5) + ' ' + (eyeY - 22) + ' ' + (50 - fw * 0.5) + ' ' + (eyeY - 18) +
          ' C' + (50 - fw * 0.3) + ' ' + (eyeY - 21) + ' ' + (50 + fw + 1) + ' ' + (eyeY - 20) + ' ' + (50 + fw + 1) + ' ' + (eyeY - 8) +
          ' L' + (50 + fw) + ' ' + (eyeY - 12) + ' L' + (50 - fw) + ' ' + (eyeY - 12) + ' Z" fill="' + hair + '"/>';
      default: /* curly volume */
        return '<g fill="' + hair + '">' +
          '<circle cx="' + (50 - fw * 0.8) + '" cy="' + (eyeY - 16) + '" r="9"/>' +
          '<circle cx="50" cy="' + (eyeY - 22) + '" r="11"/>' +
          '<circle cx="' + (50 + fw * 0.8) + '" cy="' + (eyeY - 16) + '" r="9"/>' +
          '</g>';
    }
  }

  function facialHairPath(kind, hair, fw, eyeY, noseL, chin) {
    if (!kind) return '';
    const y = eyeY + noseL + 8;
    if (kind === 1) /* moustache */
      return '<path d="M' + (50 - 9) + ' ' + (y - 3.5) + ' Q50 ' + (y + 1.5) + ' ' + (50 + 9) + ' ' + (y - 3.5) + ' Q50 ' + (y - 6) + ' ' + (50 - 9) + ' ' + (y - 3.5) + ' Z" fill="' + shade(hair, -6) + '"/>';
    if (kind === 2) /* stubble */
      return '<path d="M' + (50 - fw * 0.88) + ' ' + (y - 6) + ' Q50 ' + (chin + 5) + ' ' + (50 + fw * 0.88) + ' ' + (y - 6) + ' L' + (50 + fw * 0.8) + ' ' + (y - 2) + ' Q50 ' + (chin) + ' ' + (50 - fw * 0.8) + ' ' + (y - 2) + ' Z" fill="' + hair + '" opacity=".35"/>';
    /* full beard */
    return '<path d="M' + (50 - fw * 0.9) + ' ' + (y - 9) + ' Q50 ' + (chin + 8) + ' ' + (50 + fw * 0.9) + ' ' + (y - 9) +
      ' L' + (50 + fw * 0.86) + ' ' + (y - 4) + ' Q50 ' + (chin + 2) + ' ' + (50 - fw * 0.86) + ' ' + (y - 4) + ' Z" fill="' + shade(hair, -4) + '"/>';
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const cl = v => T.clamp(v, 0, 255);
    const r = cl(((n >> 16) & 255) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  T.shade = shade;

  /* ---------- FINGERPRINT PLATE ----------
     quality: 'full' | 'partial' | 'poor'                                  */
  T.fingerprintSVG = function (seed, w, h, quality) {
    const r = T.rng('f:' + seed);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    w = w || 96; h = h || 120;
    svg.setAttribute('viewBox', '0 0 96 120');
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    svg.setAttribute('aria-hidden', 'true');

    const cx = 48 + (r() - 0.5) * 6, cy = 58 + (r() - 0.5) * 8;
    const tilt = (r() - 0.5) * 26;
    const cls = quality === 'poor' ? 'q-poor' : quality === 'partial' ? 'q-partial' : '';
    let d = '';
    const rings = 15;
    for (let i = 1; i <= rings; i++) {
      const rx = i * 2.6 + r() * 1.2;
      const ry = i * 3.4 + r() * 1.4;
      const wob = 0.6 + r() * 0.5;
      // build an elliptical loop with wobble, opened at the bottom for a loop pattern
      const pts = [];
      for (let a = -100; a <= 260; a += 12) {
        const rad = a * Math.PI / 180;
        const wobble = Math.sin(a * 0.09 + i) * wob;
        const x = cx + Math.cos(rad) * (rx + wobble);
        const y = cy + Math.sin(rad) * (ry + wobble) * 0.92;
        pts.push((pts.length ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1));
      }
      d += pts.join(' ') + ' ';
    }
    // delta / core detail lines
    let extra = '';
    for (let i = 0; i < 5; i++) {
      const x0 = 12 + r() * 70, y0 = 12 + r() * 96;
      extra += '<path class="fp-ridge ' + cls + '" d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
        ' q' + (6 + r() * 8).toFixed(1) + ' ' + ((r() - .5) * 12).toFixed(1) + ' ' + (14 + r() * 10).toFixed(1) + ' 0"/>';
    }
    const maskId = 'fpm' + T.hash(String(seed)).toString(36);
    const cut = quality === 'partial' ? '<rect x="0" y="0" width="96" height="' + (44 + r() * 22).toFixed(0) + '" fill="#fff"/>'
      : quality === 'poor' ? '<ellipse cx="' + cx + '" cy="' + cy + '" rx="30" ry="34" fill="#fff" opacity=".85"/>'
        : '<rect width="96" height="120" fill="#fff"/>';

    svg.innerHTML =
      '<defs><mask id="' + maskId + '">' + cut + '</mask></defs>' +
      '<rect width="96" height="120" fill="#0c0f12"/>' +
      '<g mask="url(#' + maskId + ')" transform="rotate(' + tilt.toFixed(1) + ' 48 60)" opacity="' + (quality === 'poor' ? .55 : 1) + '">' +
      '<path class="fp-ridge ' + cls + '" d="' + d + '"/>' + extra +
      '</g>' +
      '<rect x="1" y="1" width="94" height="118" fill="none" stroke="#262c34"/>';
    return svg;
  };

})(window.TLT);
