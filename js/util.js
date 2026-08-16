/* ============================================================
   util.js — global namespace, DOM helpers, formatting
   ============================================================ */
window.TLT = window.TLT || {};
TLT.cases = {};
TLT.panels = {};

(function (T) {
  'use strict';

  /* ---------- DOM ---------- */
  T.$  = (sel, root) => (root || document).querySelector(sel);
  T.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  T.el = function (tag, attrs, kids) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else if (k.startsWith('data') || k === 'for') n.setAttribute(k, v);
      else if (k in n) { try { n[k] = v; } catch (e) { n.setAttribute(k, v); } }
      else n.setAttribute(k, v);
    }
    if (kids != null) {
      (Array.isArray(kids) ? kids : [kids]).forEach(c => {
        if (c == null || c === false) return;
        n.appendChild(typeof c === 'string' || typeof c === 'number'
          ? document.createTextNode(String(c)) : c);
      });
    }
    return n;
  };

  T.clear = function (node) { while (node && node.firstChild) node.removeChild(node.firstChild); return node; };

  T.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /* Very small inline markup: **bold**  *ital*  `code`  [[hl]]  \n */
  T.rich = function (s) {
    return T.esc(s)
      .replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(])\*([^*]+?)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  };

  /* ---------- time ---------- */
  T.hhmmss = function (ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const q = String(s % 60).padStart(2, '0');
    return h + ':' + m + ':' + q;
  };
  T.humanTime = function (ms) {
    const m = Math.round(ms / 60000);
    if (m < 60) return m + ' min';
    return Math.floor(m / 60) + 'h ' + (m % 60) + 'm';
  };
  /* "21:14" -> 1274  |  handles "01:05 (+1d)" */
  T.mins = function (t) {
    if (t == null) return null;
    const m = /^(\d{1,2}):(\d{2})/.exec(String(t).trim());
    if (!m) return null;
    let v = (+m[1]) * 60 + (+m[2]);
    if (/\+1d/.test(t)) v += 1440;
    return v;
  };

  /* ---------- misc ---------- */
  T.uid = (p) => (p || 'x') + Math.random().toString(36).slice(2, 9);
  T.clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  T.dedupe = (a) => Array.from(new Set(a));
  T.sameSet = function (a, b) {
    if (a.length !== b.length) return false;
    const s = new Set(a); return b.every(x => s.has(x));
  };
  T.shuffleSeeded = function (arr, seed) {
    const a = arr.slice(); let s = seed || 1;
    for (let i = a.length - 1; i > 0; i--) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      const j = s % (i + 1); const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  T.hash = function (str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  /* deterministic PRNG from a string seed */
  T.rng = function (seed) {
    let s = T.hash(String(seed)) || 1;
    return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  };

  T.debounce = function (fn, ms) {
    let t; return function () { const a = arguments, c = this; clearTimeout(t); t = setTimeout(() => fn.apply(c, a), ms || 250); };
  };

  /* keyboard helper: make a div behave like a button */
  T.keyActivate = function (node, fn) {
    node.setAttribute('tabindex', '0');
    node.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); }
    });
    node.addEventListener('click', fn);
    return node;
  };

})(window.TLT);
