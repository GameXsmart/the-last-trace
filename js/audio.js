/* ============================================================
   audio.js — procedural Web Audio SFX (no external assets)
   ============================================================ */
(function (T) {
  'use strict';
  let ctx = null, master = null, enabled = true, vol = 0.5;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = vol;
    master.connect(ctx.destination);
    return ctx;
  }

  function env(node, t0, a, d, peak) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
    node.connect(g); g.connect(master);
    return g;
  }

  function tone(freq, t0, dur, type, peak, slideTo) {
    const o = ctx.createOscillator();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    env(o, t0, Math.min(0.012, dur * 0.3), dur, peak == null ? 0.18 : peak);
    o.start(t0); o.stop(t0 + dur + 0.05);
    return o;
  }

  function noise(t0, dur, peak, filterFreq, q) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = filterFreq || 1800; bp.Q.value = q || 0.9;
    src.connect(bp);
    env(bp, t0, 0.006, dur, peak == null ? 0.12 : peak);
    src.start(t0);
    return src;
  }

  const recipes = {
    click()      { const t = ctx.currentTime; tone(1500, t, 0.035, 'square', 0.05, 900); },
    tick()       { const t = ctx.currentTime; noise(t, 0.03, 0.05, 3400, 2); },
    nav()        { const t = ctx.currentTime; tone(420, t, 0.07, 'triangle', 0.07); tone(630, t + 0.03, 0.08, 'triangle', 0.05); },
    paper()      { const t = ctx.currentTime; noise(t, 0.17, 0.10, 2600, 0.6); noise(t + 0.07, 0.13, 0.06, 1500, 0.5); },
    open()       { const t = ctx.currentTime; tone(300, t, 0.12, 'sine', 0.08, 460); noise(t, 0.1, 0.05, 900, 0.7); },
    close()      { const t = ctx.currentTime; tone(420, t, 0.10, 'sine', 0.07, 240); },
    evidence()   { const t = ctx.currentTime; [660, 880, 1320].forEach((f, i) => tone(f, t + i * 0.06, 0.28, 'triangle', 0.11)); noise(t, 0.06, 0.06, 4200, 1.4); },
    notify()     { const t = ctx.currentTime; tone(880, t, 0.1, 'sine', 0.09); tone(1174, t + 0.09, 0.16, 'sine', 0.08); },
    type()       { const t = ctx.currentTime; noise(t, 0.014, 0.035, 2600 + Math.random() * 1600, 3); },
    deduce()     { const t = ctx.currentTime; [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.075, 0.4, 'sine', 0.10)); },
    wrong()      { const t = ctx.currentTime; tone(180, t, 0.30, 'sawtooth', 0.10, 90); tone(126, t + 0.05, 0.34, 'sawtooth', 0.07); },
    solved()     { const t = ctx.currentTime; [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, t + i * 0.13, 0.9, 'triangle', 0.11)); },
    scan()       { const t = ctx.currentTime; tone(220, t, 0.5, 'sawtooth', 0.045, 1800); },
    match()      { const t = ctx.currentTime; tone(1046, t, 0.15, 'square', 0.07); tone(1568, t + 0.1, 0.25, 'square', 0.06); },
    nomatch()    { const t = ctx.currentTime; tone(300, t, 0.18, 'square', 0.06, 200); },
    stamp()      { const t = ctx.currentTime; noise(t, 0.09, 0.20, 420, 0.8); tone(120, t, 0.10, 'sine', 0.14, 70); },
    pin()        { const t = ctx.currentTime; noise(t, 0.035, 0.10, 5200, 3); tone(2200, t, 0.03, 'sine', 0.04); }
  };

  T.audio = {
    init() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); },
    ctx() { return ensure(); },
    setEnabled(v) { enabled = !!v; },
    setVolume(v) { vol = T.clamp(v, 0, 1); if (master) master.gain.value = vol; },
    play(name) {
      if (!enabled) return;
      try {
        if (!ensure()) return;
        if (ctx.state === 'suspended') ctx.resume();
        const r = recipes[name]; if (r) r();
      } catch (e) { /* audio is decorative */ }
    }
  };

  // resume on first gesture
  ['pointerdown', 'keydown'].forEach(ev =>
    window.addEventListener(ev, function once() {
      T.audio.init();
      window.removeEventListener(ev, once);
    }, { once: true }));

})(window.TLT);
