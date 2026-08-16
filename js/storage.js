/* ============================================================
   storage.js — localStorage persistence
   ============================================================ */
(function (T) {
  'use strict';
  const KEY = 'tlt.save.v1';

  const DEFAULT = {
    version: 1,
    settings: {
      sound: true, volume: 0.5, motion: true, bigtext: false, typewriter: true,
      autosave: true, ambient: true, coachOff: false, handle: '', seenTips: {}
    },
    lastCase: null,
    progress: {},   // caseId -> saved case state
    record: {}      // caseId -> { solved, score, stars, timeMs, hints, wrong, evidence, deductions, date }
  };

  let data = null;

  function load() {
    if (data) return data;
    try {
      const raw = localStorage.getItem(KEY);
      data = raw ? Object.assign({}, DEFAULT, JSON.parse(raw)) : JSON.parse(JSON.stringify(DEFAULT));
      data.settings = Object.assign({}, DEFAULT.settings, data.settings || {});
      data.progress = data.progress || {};
      data.record = data.record || {};
    } catch (e) {
      data = JSON.parse(JSON.stringify(DEFAULT));
    }
    return data;
  }

  let pending = null;
  function flush() {
    try { localStorage.setItem(KEY, JSON.stringify(load())); }
    catch (e) { console.warn('[TLT] save failed', e); }
    pending = null;
  }

  T.save = {
    all() { return load(); },
    settings() { return load().settings; },
    setSetting(k, v) { load().settings[k] = v; this.commit(); },

    getCase(id) { return load().progress[id] || null; },
    putCase(id, state) { load().progress[id] = state; load().lastCase = id; this.commit(); },
    dropCase(id) { delete load().progress[id]; this.commit(); },

    getRecord(id) { return load().record[id] || null; },
    putRecord(id, rec) {
      const cur = load().record[id];
      if (!cur || (rec.score || 0) > (cur.score || 0)) load().record[id] = rec;
      else { cur.solved = cur.solved || rec.solved; }
      this.commit();
    },
    lastCase() { return load().lastCase; },
    clearLast() { load().lastCase = null; this.commit(); },

    isUnlocked(caseId, order) {
      if (order === 0) return true;
      const prev = order > 0 ? 'case' + order : null;   // case1 unlocks case2 ...
      const r = prev ? load().record[prev] : null;
      return !!(r && r.solved);
    },

    commit() {
      if (!load().settings.autosave) { flush(); return; }
      if (pending) clearTimeout(pending);
      pending = setTimeout(flush, 300);
    },
    commitNow() { if (pending) clearTimeout(pending); flush(); },

    reset() {
      try { localStorage.removeItem(KEY); } catch (e) {}
      data = null; load();
    },
    exportJSON() { return JSON.stringify(load(), null, 2); },
    importJSON(txt) {
      const obj = JSON.parse(txt);
      if (!obj || typeof obj !== 'object') throw new Error('bad save');
      data = Object.assign({}, DEFAULT, obj);
      flush();
    }
  };

  window.addEventListener('beforeunload', () => {
    try { if (T.engine && T.engine.active) T.engine.persist(); } catch (e) {}
    T.save.commitNow();
  });

})(window.TLT);
