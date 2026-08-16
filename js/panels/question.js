/* ============================================================
   panels/question.js — interrogation room
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let who = null;
  const transcript = {};   // suspectId -> [{q,a,stage}]
  let typer = null;

  T.panels.question = {
    render(root) {
      const E = T.engine, C = E.active;
      const people = (C.suspects || []).filter(s => (C.questioning || {})[s.id]);
      if (!people.length) { root.appendChild(el('div', { class: 'empty', text: 'No one available for interview.' })); return; }
      if (!who || !people.some(p => p.id === who)) who = people[0].id;

      root.appendChild(T.ui.head('QUESTIONING', 'Interview room · recorded'));

      const layout = el('div', { class: 'q-layout' });

      const roster = el('div', { class: 'q-roster' });
      people.forEach(s => {
        const nq = E.hasNewQuestions(s.id);
        const asked = ((C.questioning || {})[s.id] || []).filter(q => E.asked(q.id)).length;
        const tot = ((C.questioning || {})[s.id] || []).length;
        roster.appendChild(el('button', { class: 'q-who' + (s.id === who ? ' active' : ''), onclick: () => { who = s.id; T.ui.repaint(); } }, [
          T.portrait(s.portrait || s.id, 34, { label: s.name }),
          el('div', {}, [el('div', { class: 'qw-n', text: s.name }), el('div', { class: 'qw-c', text: asked + '/' + tot + ' asked' })]),
          nq ? el('span', { class: 'qw-new', title: 'New line of questioning available' }) : null
        ]));
      });
      layout.appendChild(roster);

      const s = E.sus(who);
      const iv = el('div', { class: 'interview' });
      iv.appendChild(el('div', { class: 'iv-head' }, [
        T.portrait(s.portrait || s.id, 52, { label: s.name }),
        el('div', {}, [
          el('div', { class: 'ivh-n', text: s.name }),
          el('div', { class: 'ivh-s', text: s.occupation.toUpperCase() + ' · ' + (s.relation || '') })
        ]),
        el('div', { class: 'iv-mood' }, [
          el('div', { class: 'ivm-l', text: 'DEMEANOUR' }),
          el('div', { class: 'ivm-v', text: mood(s), style: { color: moodColor(s) } }),
          el('div', { class: 'press-meter', title: 'Pressure applied' },
            el('i', { style: { width: Math.round(pressure(s) * 100) + '%', background: moodColor(s) } })),
          el('div', { class: 'ivm-l', style: { marginTop: '3px' }, text: 'PRESSURE ' + Math.round(pressure(s) * 100) + '%' })
        ])
      ]));

      const log = el('div', { class: 'iv-log', id: 'iv-log' });
      const hist = transcript[who] || [];
      if (!hist.length) {
        log.appendChild(el('div', { style: { color: 'var(--ink-3)', fontStyle: 'italic', fontFamily: 'var(--serif)' }, html: T.rich(s.interviewOpen || 'They sit down. The recorder light turns red.') }));
      }
      hist.forEach(h => log.appendChild(turn(h.q, h.a, h.stage)));
      iv.appendChild(log);

      const ask = el('div', { class: 'iv-ask' });
      const avail = E.availableQuestions(who);
      const locked = E.lockedCount(who);
      if (!avail.length) ask.appendChild(el('div', { class: 'q-locked-note', text: 'No available line of questioning. Find something first.' }));
      avail.forEach(q => {
        const asked = E.asked(q.id);
        ask.appendChild(el('button', {
          class: 'q-opt' + (asked ? ' asked' : '') + (q.press ? ' press' : ''),
          onclick: () => askQ(q)
        }, [
          q.press ? el('span', { class: 'qo-k', text: 'PRESS' }) : (q.tag ? el('span', { class: 'qo-k', text: q.tag }) : null),
          el('span', { text: q.q })
        ]));
      });
      if (locked) ask.appendChild(el('div', { class: 'q-locked-note', text: locked + ' further question(s) remain closed to you. Evidence opens them.' }));
      iv.appendChild(ask);

      layout.appendChild(iv);
      root.appendChild(layout);
      setTimeout(() => { const l = document.getElementById('iv-log'); if (l) l.scrollTop = l.scrollHeight; }, 20);
    },

    focus(id) { who = id; T.ui.openPanel('question'); }
  };

  function pressure(s) {
    const E = T.engine;
    const bank = (E.active.questioning || {})[s.id] || [];
    const presses = bank.filter(q => q.press);
    if (!presses.length) return 0;
    return T.clamp(presses.filter(q => E.asked(q.id)).length / presses.length, 0, 1);
  }

  function mood(s) {
    const E = T.engine;
    const asked = ((E.active.questioning || {})[s.id] || []).filter(q => E.asked(q.id));
    const pressed = asked.filter(q => q.press).length;
    if (E.st.solved && E.active.solution.culprit === s.id) return 'BROKEN';
    if (pressed >= 3) return 'HOSTILE';
    if (pressed === 2) return 'DEFENSIVE';
    if (pressed === 1) return 'GUARDED';
    return (s.baseMood || 'COOPERATIVE');
  }
  function moodColor(s) {
    const m = mood(s);
    return m === 'HOSTILE' || m === 'BROKEN' ? '#e4776c' : m === 'DEFENSIVE' ? '#d99a2b' : m === 'GUARDED' ? '#d0b96a' : '#79c395';
  }

  function turn(q, a, stage) {
    return el('div', { class: 'iv-turn' }, [
      el('div', { class: 'iv-q', text: q }),
      el('div', { class: 'iv-a' }, [
        stage ? el('span', { class: 'stage', text: stage }) : null,
        el('span', { html: T.rich(a) })
      ])
    ]);
  }

  function askQ(q) {
    const E = T.engine;
    if (typer) { typer.cancel(); typer = null; }
    const res = E.ask(who, q.id);
    if (!res) return;
    transcript[who] = transcript[who] || [];
    transcript[who].push({ q: q.q, a: q.a, stage: q.stage });
    const log = document.getElementById('iv-log');
    const t = turn(q.q, '', q.stage);
    if (log) {
      if (log.querySelector('.empty') || (transcript[who].length === 1)) {
        const intro = log.firstChild;
        if (intro && !intro.classList.contains('iv-turn')) intro.remove();
      }
      log.appendChild(t);
      log.scrollTop = log.scrollHeight;
      const target = t.querySelector('.iv-a span:last-child');
      typer = T.ui.typeInto(target, q.a, 12, () => { log.scrollTop = log.scrollHeight; typer = null; });
    }
    if (q.reveals && q.reveals.length) T.ui.toast('The interview produced new material.', 'good');
    if (q.note) setTimeout(() => T.ui.toast(q.note, 'warn', 4600), 900);
    setTimeout(() => { T.ui.refreshChrome(); }, 50);
    // repaint the question list without wiping the log
    setTimeout(() => {
      const panel = document.getElementById('panel-question');
      if (!panel) return;
      const oldAsk = panel.querySelector('.iv-ask');
      if (!oldAsk) return;
      const fresh = el('div', { class: 'iv-ask' });
      const avail = E.availableQuestions(who);
      const locked = E.lockedCount(who);
      avail.forEach(qq => fresh.appendChild(el('button', {
        class: 'q-opt' + (E.asked(qq.id) ? ' asked' : '') + (qq.press ? ' press' : ''),
        onclick: () => askQ(qq)
      }, [qq.press ? el('span', { class: 'qo-k', text: 'PRESS' }) : (qq.tag ? el('span', { class: 'qo-k', text: qq.tag }) : null), el('span', { text: qq.q })])));
      if (locked) fresh.appendChild(el('div', { class: 'q-locked-note', text: locked + ' further question(s) remain closed to you. Evidence opens them.' }));
      oldAsk.replaceWith(fresh);
    }, 30);
  }
})(window.TLT);
