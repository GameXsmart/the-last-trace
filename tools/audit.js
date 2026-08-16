/* ============================================================
   tools/audit.js — development consistency checker.
   Not loaded by the game. Run from the browser console with:
     fetch('tools/audit.js').then(r=>r.text()).then(eval)
     .then(()=>console.log(TLT.audit('case1')))
   Verifies that every reference resolves and that a player who
   exhausts every available action reaches 100% of the content
   and a perfect accusation.
   ============================================================ */
(function (T) {
  'use strict';

  T.audit = function (caseId) {
    const C = T.cases[caseId], E = T.engine;
    if (!C) return { case: caseId, problems: ['case not registered'] };
    const rep = { case: caseId, title: C.title, problems: [] };

    const evIds = new Set((C.evidence || []).map(e => e.id));
    const susIds = new Set((C.suspects || []).map(s => s.id)); susIds.add('victim');
    (C.extraNodes || []).forEach(n => susIds.add(n.id));
    const docIds = new Set((C.documents || []).map(d => d.id));
    const forIds = new Set((C.forensics || []).map(f => f.id));
    const P = rep.problems;
    const chk = (id, where) => { if (id && !evIds.has(id)) P.push('missing evidence ' + id + ' @ ' + where); };

    // duplicate ids
    const seen = {};
    (C.evidence || []).forEach(e => { if (seen[e.id]) P.push('duplicate evidence id ' + e.id); seen[e.id] = 1; });
    const qseen = {};
    Object.keys(C.questioning || {}).forEach(k => (C.questioning[k] || []).forEach(q => {
      if (qseen[q.id]) P.push('duplicate question id ' + q.id); qseen[q.id] = 1;
    }));

    (C.evidence || []).forEach(e => {
      if (e.docId && !docIds.has(e.docId)) P.push('missing doc ' + e.docId + ' @ ' + e.id);
      if (e.forensicId && !forIds.has(e.forensicId)) P.push('missing forensic ' + e.forensicId + ' @ ' + e.id);
      (e.people || []).forEach(p => { if (!susIds.has(p)) P.push('bad person ' + p + ' @ ' + e.id); });
      if (!e.category) P.push('no category @ ' + e.id);
      if (!e.source) P.push('no source @ ' + e.id);
    });
    (C.locations || []).forEach(l => (l.spots || []).forEach(s => (s.yields || []).forEach(y => chk(y, 'spot ' + s.id))));
    (C.deductions || []).forEach(d => {
      if (!d.pair || d.pair.length !== 2) P.push('bad pair @ ded ' + d.id);
      else d.pair.forEach(p => chk(p, 'ded ' + d.id));
      (d.unlocks || []).forEach(u => chk(u, 'ded ' + d.id));
    });
    // no two deductions sharing the same pair
    const pairKey = {};
    (C.deductions || []).forEach(d => {
      const k = d.pair.slice().sort().join('|');
      if (pairKey[k]) P.push('deductions ' + pairKey[k] + ' and ' + d.id + ' share a pair');
      pairKey[k] = d.id;
    });
    Object.keys(C.questioning || {}).forEach(k => {
      if (!susIds.has(k)) P.push('questioning for unknown ' + k);
      (C.questioning[k] || []).forEach(q => (q.reveals || []).forEach(r => chk(r, 'q ' + q.id)));
    });
    (C.forensics || []).forEach(f => (f.reveals || []).forEach(r => chk(r, 'lab ' + f.id)));
    ((C.prints || {}).unknown || []).forEach(u => {
      if (u.match && !susIds.has(u.match)) P.push('bad print match ' + u.match + ' @ ' + u.id);
      (u.reveals || []).forEach(r => chk(r, 'print ' + u.id));
    });
    ((C.prints || {}).samples || []).forEach(s => { if (!susIds.has(s.suspectId)) P.push('bad print sample ' + s.suspectId); });
    (C.testimonies || []).forEach(t => {
      if (!susIds.has(t.suspectId)) P.push('testimony for unknown ' + t.suspectId);
      (t.contradictedBy || []).forEach(c => { if (c.ev) chk(c.ev, 'testimony ' + t.id); });
    });
    (C.solution.keyEvidence || []).forEach(k => chk(k, 'solution'));
    const ids = o => new Set((o || []).map(x => x.id));
    if (!ids(C.accusationOptions.motives).has(C.solution.motive)) P.push('solution motive not an option');
    if (!ids(C.accusationOptions.methods).has(C.solution.method)) P.push('solution method not an option');
    if (!ids(C.accusationOptions.opportunities).has(C.solution.opportunity)) P.push('solution opportunity not an option');
    if (!susIds.has(C.solution.culprit)) P.push('solution culprit unknown');
    const slots = new Set(((C.timeline || {}).slots) || []);
    ((C.timeline || {}).events || []).forEach(ev => {
      if (!slots.has(ev.time)) P.push('timeline event ' + ev.id + ' time "' + ev.time + '" not a slot');
      if (ev.ev) chk(ev.ev, 'tl ' + ev.id);
    });
    (C.relationships || []).forEach((r, i) => {
      if (!susIds.has(r.a) || !susIds.has(r.b)) P.push('bad relationship ' + i + ' ' + r.a + '/' + r.b);
    });
    (C.reconstruction || []).forEach(r => (r.ev || []).forEach(x => chk(x, 'recon')));

    /* ---- exhaustive play simulation ---- */
    const savedActive = E.active, savedSt = E.st;
    T.save.reset();
    E.start(caseId, false);
    let loop = 0, changed = true;
    const sig = () => E.st.discovered.length + '|' + E.st.flags.length + '|' + E.st.labDone.length + '|' +
      E.st.asked.length + '|' + E.st.deductions.length + '|' + E.st.prints.length + '|' + E.st.searched.length;
    while (changed && loop++ < 40) {
      const before = sig();
      (C.locations || []).forEach(l => {
        if (l.req && !E.meets(l.req)) return;
        (l.spots || []).forEach(s => {
          if (s.req && !E.meets(s.req)) return;
          if (E.st.searched.indexOf(s.id) >= 0) return;
          E.searchSpot(s);
        });
      });
      E.labAvailable().forEach(f => E.requestLab(f.id));
      ((C.prints || {}).unknown || []).forEach(u => {
        if (u.req && !E.meets(u.req)) return;
        ((C.prints || {}).samples || []).forEach(s => E.runPrint(u.id, s.suspectId));
      });
      (C.suspects || []).forEach(s => E.availableQuestions(s.id).forEach(q => { if (!E.asked(q.id)) E.ask(s.id, q.id); }));
      (C.deductions || []).forEach(d => { if (!E.didDeduce(d.id)) E.tryDeduce(d.pair[0], d.pair[1]); });
      changed = sig() !== before;
    }
    const un = (list, has, label) => {
      const miss = list.filter(x => !has(x));
      if (miss.length) P.push('UNREACHABLE ' + label + ': ' + miss.join(', '));
    };
    un((C.evidence || []).map(e => e.id), id => E.has(id), 'evidence');
    const allQ = []; Object.keys(C.questioning || {}).forEach(k => (C.questioning[k] || []).forEach(q => allQ.push(q.id)));
    un(allQ, id => E.asked(id), 'questions');
    un((C.deductions || []).map(d => d.id), id => E.didDeduce(id), 'deductions');
    un((C.forensics || []).map(f => f.id), id => E.st.labDone.indexOf(id) >= 0, 'labs');
    un((C.documents || []).map(d => d.id), id => T.ui.docVisible(T.engine.doc(id)), 'documents');
    un((C.locations || []).map(l => l.id), id => { const l = (C.locations || []).find(x => x.id === id); return !l.req || E.meets(l.req); }, 'locations');
    const allSpots = []; (C.locations || []).forEach(l => (l.spots || []).forEach(s => allSpots.push(s.id)));
    un(allSpots, id => E.st.searched.indexOf(id) >= 0, 'spots');
    (C.hints || []).forEach((h, i) => { if (h.req && !E.meets(h.req)) P.push('hint ' + (i + 1) + ' never unlocks'); });
    (C.suspects || []).forEach(s => (s.secrets || []).forEach((sec, i) => {
      if (sec.req && !E.meets(sec.req)) P.push('secret ' + (i + 1) + ' of ' + s.id + ' never unlocks');
    }));
    (C.testimonies || []).forEach(t => (t.contradictedBy || []).forEach((c, i) => {
      if (c.req && !E.meets(c.req)) P.push('contradiction ' + (i + 1) + ' of ' + t.id + ' never fires');
    }));
    (C.relationships || []).forEach((r, i) => { if (r.req && !E.meets(r.req)) P.push('relationship ' + i + ' never appears'); });

    ((C.timeline || {}).events || []).forEach(ev => { if (E.timelineVisible(ev)) E.placeEvent(ev.id, ev.time); });
    const tl = E.verifyTimeline();
    rep.timeline = tl.right + '/' + tl.total;
    if (tl.total !== ((C.timeline || {}).events || []).length) P.push('timeline events hidden even after full play');

    const res = E.evaluate({
      culprit: C.solution.culprit, motive: C.solution.motive, method: C.solution.method,
      opportunity: C.solution.opportunity, evidence: (C.solution.keyEvidence || []).slice(0, C.solution.evidenceNeed || 3)
    });
    rep.accusationPerfect = res.perfect;
    if (!res.perfect) P.push('canonical accusation does not evaluate as perfect');

    rep.counts = {
      evidence: (C.evidence || []).length, documents: (C.documents || []).length,
      deductions: (C.deductions || []).length, forensics: (C.forensics || []).length,
      questions: allQ.length, spots: allSpots.length, suspects: (C.suspects || []).length,
      prints: ((C.prints || {}).unknown || []).length, timeline: ((C.timeline || {}).events || []).length,
      hints: (C.hints || []).length
    };
    rep.maxScore = E.score().total;
    T.save.reset();
    E.active = savedActive; E.st = savedSt;
    rep.ok = P.length === 0;
    return rep;
  };

  T.auditAll = function () {
    return (T.ORDER || ['case1', 'case2', 'case3'])
      .filter(id => T.cases[id]).map(id => T.audit(id));
  };
})(window.TLT);
