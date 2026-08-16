/* ============================================================
   app.js — boot sequence, title, case select, intro, settings
   ============================================================ */
(function (T) {
  'use strict';
  const $ = T.$, el = T.el;
  const ORDER = T.ORDER = ['case1', 'case2', 'case3'];

  const App = T.app = {
    introIdx: 0, introDef: null, timerHandle: null,

    boot() {
      applySettings();
      const lines = [
        'DIVISION 9 — CASE MANAGEMENT TERMINAL',
        'authenticating badge ................. <b>OK</b>',
        'mounting evidence vault .............. <b>OK</b>',
        'forensic services link ............... <b>OK</b>',
        'latent print index (2.1M records) .... <b>OK</b>',
        'restoring local case state ........... <b>' + (T.save.lastCase() ? 'FOUND' : 'NONE') + '</b>',
        '',
        'five files remain open.'
      ];
      const log = $('#bootlog');
      let i = 0;
      const fast = !T.save.settings().motion;
      (function step() {
        if (i < lines.length) {
          log.innerHTML += lines[i] + '\n';
          i++;
          setTimeout(step, fast ? 10 : (i === 1 ? 260 : 150 + Math.random() * 120));
        } else {
          setTimeout(() => {
            $('#boot').classList.add('done');
            setTimeout(() => $('#boot').remove(), 600);
            T.ui.show('title');
          }, fast ? 60 : 620);
        }
      })();
      this.wire();
      this.paintTitle();
      setInterval(() => {
        const c = $('#title-clock');
        if (c) c.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }, 1000);
    },

    wire() {
      T.$$('[data-nav]').forEach(b => b.addEventListener('click', () => {
        const to = b.getAttribute('data-nav');
        if (to === 'title') App.paintTitle();
        T.ui.show(to);
      }));
      T.$$('.tbtn[data-act]').forEach(b => b.addEventListener('click', () => App.titleAction(b.getAttribute('data-act'))));

      $('#nav-toggle').addEventListener('click', () => {
        $('#sidenav').classList.toggle('open');
        $('#nav-scrim').classList.toggle('on', $('#sidenav').classList.contains('open'));
      });
      $('#nav-scrim').addEventListener('click', () => { $('#sidenav').classList.remove('open'); $('#nav-scrim').classList.remove('on'); });
      $('#tb-hint').addEventListener('click', () => T.ui.openPanel('conclusions'));
      $('#tb-accuse').addEventListener('click', () => T.accuse.open());
      $('#tb-coop').addEventListener('click', () => T.coop.active ? T.ui.openPanel('team') : T.lobby.open('host'));
      $('#tb-menu').addEventListener('click', () => App.caseMenu());
      $('#intro-next').addEventListener('click', () => App.introNext());
      $('#intro-skip').addEventListener('click', () => App.enterGame());
    },

    /* ---------------- title ---------------- */
    paintTitle() {
      const last = T.save.lastCase();
      const btn = $('#btn-continue');
      const lbl = $('#continue-label');
      if (last && T.cases[last] && T.save.getCase(last)) {
        btn.disabled = false;
        lbl.textContent = T.cases[last].title.toUpperCase();
      } else { btn.disabled = true; lbl.textContent = 'NO ACTIVE FILE'; }
      const cl = $('#coop-label');
      if (cl) cl.textContent = T.coop && T.coop.active ? (T.net.code + ' · ' + T.net.count() + ' ONLINE') : 'PLAY WITH OTHERS';
      const pts = T.careerPoints();
      const rk = T.rankFor(pts);
      const solved = ORDER.filter(id => (T.save.getRecord(id) || {}).solved).length;
      const rl = $('#title-rank');
      if (rl) rl.textContent = rk.rank.name + ' · ' + pts + ' PTS · ' + solved + '/' + ORDER.length + ' CLOSED';
    },

    titleAction(a) {
      if (a === 'continue') { const l = T.save.lastCase(); if (l) App.startCase(l, true); }
      else if (a === 'new') { App.toFiles(); }
      else if (a === 'files') { App.toFiles(); }
      else if (a === 'coop') { T.coop.active ? App.coopStatus() : T.lobby.open('host'); }
      else if (a === 'howto') { App.paintHowTo(); T.ui.show('howto'); }
      else if (a === 'settings') { App.paintSettings(); T.ui.show('settings'); }
      else if (a === 'stats') { App.paintStats(); T.ui.show('stats'); }
    },

    coopStatus() {
      const body = el('div', {}, [
        el('div', { class: 'code-box big' }, [
          el('div', { class: 'code-val', text: T.net.code }),
          el('div', { class: 'code-note', text: (T.net.mode === 'relay' ? 'Relay link' : 'Local table link') + ' · ' + T.net.count() + ' detective(s)' })
        ]),
        el('div', { style: { marginTop: '14px' } }, T.net.peerList().concat([T.net.self]).map(p =>
          el('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', padding: '6px 0' } }, [
            el('span', { class: 'peer-dot', style: { background: p.colour } }),
            el('span', { text: p.name })
          ])))
      ]);
      T.ui.modal({
        title: 'TEAM ROOM', size: 'narrow', body: body,
        foot: [
          el('button', { class: 'btn danger', text: 'LEAVE ROOM', onclick: () => { T.coop.stop(); T.ui.closeModal(); App.paintTitle(); } }),
          el('button', { class: 'btn primary', text: 'CLOSE', onclick: () => T.ui.closeModal() })
        ]
      });
    },

    /* ---------------- case select ---------------- */
    toFiles() { App.paintCases(); T.ui.show('files'); },

    paintCases() {
      const grid = T.clear($('#case-grid'));
      ORDER.forEach((id, idx) => {
        const C = T.cases[id];
        if (!C) return;
        const unlocked = idx === 0 || (T.save.getRecord(ORDER[idx - 1]) || {}).solved;
        const rec = T.save.getRecord(id);
        const prog = T.save.getCase(id);
        const status = rec && rec.solved ? ['SOLVED', 'st-solved'] : prog ? ['IN PROGRESS', 'st-active'] : unlocked ? ['OPEN', 'st-open'] : ['SEALED', 'st-locked'];

        const card = el('div', { class: 'case-card' + (unlocked ? '' : ' locked'), role: 'button', 'aria-label': C.title }, [
          el('div', { class: 'cc-top' }, [
            el('div', { class: 'cc-no', text: 'CASE FILE ' + String(C.number).padStart(2, '0') + ' / ' + C.fileRef }),
            el('div', { class: 'cc-title', text: C.title }),
            el('span', { class: 'cc-diff d-' + C.difficulty.replace(' ', '\\ '), text: C.difficulty, style: { color: diffColor(C.difficulty), borderColor: diffColor(C.difficulty) } }),
            el('span', { class: 'cc-diff', text: C.estTime, style: { marginLeft: '6px', color: 'var(--ink-3)' } })
          ]),
          el('div', { class: 'cc-body' }, [
            el('div', { class: 'cc-teaser', text: '“' + C.teaser + '”' }),
            el('dl', { class: 'cc-facts' }, [].concat.apply([], [
              ['VICTIM', C.victim.name], ['LOCATION', C.location], ['DATE', C.date],
              ['SUSPECTS', String((C.suspects || []).length)], ['EXHIBITS', String((C.evidence || []).length)]
            ].map(p => [el('dt', { text: p[0] }), el('dd', { text: p[1] })]))),
            rec && rec.solved ? el('div', { class: 'cc-seals' }, T.badgesFor(id).map(b => {
              const bd = T.BADGES.find(x => x.id === b);
              return el('span', { class: 'seal', title: bd.n + ' — ' + bd.d, text: '★' });
            })) : null,
            el('div', { class: 'cc-foot ' + status[1] }, [
              el('span', { class: 'status-dot' }),
              el('span', { text: status[0], style: { color: 'var(--ink-3)' } }),
              rec && rec.solved ? el('span', { class: 'cc-rating', text: '★'.repeat(rec.stars) + '☆'.repeat(5 - rec.stars) }) : null
            ]),
            prog && !(rec && rec.solved) ? el('div', { class: 'cc-progress' }, el('i', { style: { width: Math.round(((prog.discovered || []).length / ((C.evidence || []).length || 1)) * 100) + '%' } })) : null
          ])
        ]);
        if (!unlocked) card.appendChild(el('div', { class: 'cc-lock' },
          el('span', { text: 'SEALED\nCLOSE CASE ' + String(idx).padStart(2, '0') + ' TO UNSEAL', style: { whiteSpace: 'pre-line' } })));
        else T.keyActivate(card, () => App.openCaseCard(id));
        grid.appendChild(card);
      });
    },

    openCaseCard(id) {
      const C = T.cases[id];
      const prog = T.save.getCase(id);
      const rec = T.save.getRecord(id);
      const body = el('div', {}, [
        el('p', { style: { fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '16px', color: '#c8cfd6' }, text: '“' + C.teaser + '”' }),
        el('p', { style: { color: 'var(--ink-2)' }, html: T.rich(C.blurb || C.brief) }),
        el('div', { class: 'stat-grid', style: { marginTop: '16px' } }, [
          box(C.difficulty, 'DIFFICULTY'), box(C.estTime, 'ESTIMATED'),
          box(String((C.suspects || []).length), 'SUSPECTS'), box(String((C.evidence || []).length), 'EXHIBITS'),
          box(String((C.documents || []).length), 'DOCUMENTS'), box(String((C.deductions || []).length), 'CONNECTIONS')
        ])
      ]);
      if (rec && rec.solved) body.appendChild(el('div', {
        style: { marginTop: '16px', padding: '12px 14px', border: '1px solid #2c4d38', background: 'rgba(79,157,105,.07)', fontSize: '13px' },
        html: 'Previously closed — <b>' + '★'.repeat(rec.stars) + '</b> · ' + rec.score + ' pts · ' + T.hhmmss(rec.timeMs)
      }));

      const foot = [];
      if (prog) {
        foot.push(el('button', { class: 'btn primary', text: 'RESUME FILE', onclick: () => { T.ui.closeModal(); App.startCase(id, true); } }));
        foot.push(el('button', {
          class: 'btn', text: 'RESTART FROM SCRATCH', onclick: () => T.ui.confirm('RESTART', 'Discard all progress on this file and begin again?', () => {
            T.save.dropCase(id); T.ui.closeModal(); App.startCase(id, false);
          })
        }));
      } else {
        foot.push(el('button', { class: 'btn primary', text: 'OPEN INVESTIGATION', onclick: () => { T.ui.closeModal(); App.startCase(id, false); } }));
      }
      foot.push(el('button', { class: 'btn', text: 'CLOSE', onclick: () => T.ui.closeModal() }));
      T.ui.modal({ title: 'CASE ' + String(C.number).padStart(2, '0'), sub: C.title.toUpperCase(), body: body, foot: foot, sound: 'paper' });
      function box(v, k) { return el('div', { class: 'stat-box' }, [el('b', { text: v, style: { fontSize: '18px' } }), el('span', { text: k })]); }
    },

    /* ---------------- start / intro ---------------- */
    startCase(id, resume) {
      const had = !!T.save.getCase(id);
      T.engine.start(id, resume);
      T.ui.buildNav();
      if (resume && had) { App.enterGame(); return; }
      App.introDef = T.cases[id];
      App.introIdx = 0;
      T.clear($('#intro-content'));
      T.ui.show('intro');
      App.introNext();
    },

    introNext() {
      const C = App.introDef;
      const slides = C.intro || [];
      if (App.introIdx >= slides.length) { App.enterGame(); return; }
      const s = slides[App.introIdx++];
      const host = $('#intro-content');
      let inner = host.querySelector('.inner');
      if (!inner) { inner = el('div', { class: 'inner' }); host.appendChild(inner); }
      inner.appendChild(renderSlide(s, C));
      T.audio.play(s.h ? 'notify' : 'paper');
      host.scrollTop = host.scrollHeight;
      $('#intro-next').textContent = App.introIdx >= slides.length ? 'BEGIN INVESTIGATION ▸' : 'CONTINUE ▸';
    },

    enterGame() {
      T.ui.show('game');
      T.engine.resetClock();
      T.ui.buildNav();
      T.ui.openPanel('overview');
      T.ui.refreshChrome();
      if (App.timerHandle) clearInterval(App.timerHandle);
      App.timerHandle = setInterval(() => {
        if (T.ui.current !== 'game' || !T.engine.active) return;
        $('#tb-timer').textContent = T.hhmmss(T.engine.elapsedMs());
        if (Date.now() % 20000 < 1000) T.engine.persist();
      }, 1000);
    },

    caseMenu() {
      const E = T.engine;
      const body = el('div', {}, [
        el('p', { style: { color: 'var(--ink-2)' }, text: 'Progress on this file is written to this browser automatically.' })
      ]);
      T.ui.modal({
        title: 'CASE MENU', size: 'narrow', body: body,
        foot: [
          el('button', { class: 'btn', text: 'SAVE NOW', onclick: () => { E.persist(); T.save.commitNow(); T.ui.toast('File saved.', 'good'); } }),
          el('button', { class: 'btn', text: 'HOW TO PLAY', onclick: () => { T.ui.closeModal(); App.paintHowTo(); T.ui.show('howto'); } }),
          el('button', { class: 'btn', text: 'SETTINGS', onclick: () => { T.ui.closeModal(); App.paintSettings(); T.ui.show('settings'); } }),
          el('button', {
            class: 'btn', text: 'LEAVE FILE', onclick: () => {
              E.persist(); T.ui.closeModal(); if (App.timerHandle) clearInterval(App.timerHandle);
              App.toFiles();
            }
          }),
          el('button', { class: 'btn primary', text: 'BACK TO WORK', onclick: () => T.ui.closeModal() })
        ]
      });
    },

    /* ---------------- static screens ---------------- */
    paintHowTo() {
      const b = T.clear($('#howto-body'));
      b.appendChild(el('div', { class: 'inner', html: HOWTO }));
    },

    paintSettings() {
      const b = T.clear($('#settings-body'));
      const inner = el('div', { class: 'inner' });
      const s = T.save.settings();

      inner.appendChild(el('h3', { text: 'PRESENTATION' }));
      inner.appendChild(toggle('Sound effects', 'Procedural audio generated in the browser. No external files.', 'sound'));
      inner.appendChild(volRow());
      inner.appendChild(toggle('Animations', 'Turn off for reduced motion.', 'motion'));
      inner.appendChild(toggle('Larger text', 'Increases base font size across the terminal.', 'bigtext'));
      inner.appendChild(toggle('Typewriter dialogue', 'Interview answers type out. Off shows them instantly.', 'typewriter'));
      inner.appendChild(toggle('Ambient room tone', 'A low bed under the terminal. Needs sound on.', 'ambient'));
      inner.appendChild(toggle('Hide first-time tips', 'Stop showing the coach note at the top of a panel you have not used.', 'coachOff'));

      inner.appendChild(el('h3', { text: 'CO-OP' }));
      inner.appendChild(el('p', { html: T.rich('Your handle is what your squad sees. Co-op runs between windows on this machine with no setup; for other devices, serve the folder and run <code>node server/relay.js</code>.') }));
      const handle = el('input', {
        type: 'text', maxlength: 14, value: s.handle || '', placeholder: 'DETECTIVE HANDLE',
        style: { background: 'var(--bg-3)', border: '1px solid var(--line)', padding: '8px 12px', borderRadius: '3px', minWidth: '200px' }
      });
      handle.addEventListener('change', () => T.save.setSetting('handle', handle.value.trim()));
      inner.appendChild(el('div', { class: 'kv-row' }, [
        el('label', {}, [el('span', { text: 'Detective handle' }), el('small', { text: 'Shown to your team.' })]), handle
      ]));
      inner.appendChild(el('div', { style: { display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' } }, [
        el('button', { class: 'btn', text: T.coop.active ? 'LEAVE TEAM ROOM' : 'OPEN A TEAM ROOM', onclick: () => { if (T.coop.active) { T.coop.stop(); App.paintSettings(); } else T.lobby.open('host'); } }),
        el('button', { class: 'btn', text: 'JOIN WITH A CODE', onclick: () => T.lobby.open('join') })
      ]));

      inner.appendChild(el('h3', { text: 'DATA' }));
      inner.appendChild(toggle('Autosave', 'Write progress continuously.', 'autosave'));
      inner.appendChild(el('div', { style: { display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' } }, [
        el('button', { class: 'btn', text: 'EXPORT SAVE', onclick: exportSave }),
        el('button', { class: 'btn', text: 'IMPORT SAVE', onclick: importSave }),
        el('button', {
          class: 'btn primary', text: 'RESET ALL PROGRESS', onclick: () => T.ui.confirm('RESET EVERYTHING',
            'This erases every case file, note, board and record from this browser. It cannot be undone.',
            () => { T.save.reset(); applySettings(); App.paintTitle(); T.ui.show('title'); T.ui.toast('All local data erased.', 'warn'); }, 'ERASE')
        })
      ]));

      inner.appendChild(el('h3', { text: 'KEYBOARD' }));
      inner.appendChild(el('p', {
        html: '<code>Ctrl</code>/<code>⌘</code>+<code>K</code> opens the command bar from anywhere — jump to a panel, an exhibit, a person or a document by name. ' +
          'Inside a case: <code>1</code>–<code>9</code>/<code>0</code> jump between panels · <code>N</code> notebook · <code>T</code> squad room · <code>Esc</code> closes any dialogue. ' +
          'Every card and control is reachable by <code>Tab</code>.'
      }));

      b.appendChild(inner);

      function toggle(label, sub, key) {
        const sw = el('div', { class: 'switch' + (s[key] ? ' on' : ''), role: 'switch', 'aria-checked': String(!!s[key]), 'aria-label': label });
        const row = el('div', { class: 'kv-row' }, [
          el('label', {}, [el('span', { text: label }), el('small', { text: sub })]), sw
        ]);
        T.keyActivate(sw, () => {
          const v = !T.save.settings()[key];
          T.save.setSetting(key, v);
          sw.classList.toggle('on', v); sw.setAttribute('aria-checked', String(v));
          applySettings(); T.audio.play('tick');
        });
        return row;
      }
      function volRow() {
        const r = el('input', { type: 'range', min: 0, max: 100, value: Math.round((s.volume || .5) * 100), style: { width: '160px' } });
        r.addEventListener('input', () => { T.save.setSetting('volume', r.value / 100); T.audio.setVolume(r.value / 100); });
        r.addEventListener('change', () => T.audio.play('click'));
        return el('div', { class: 'kv-row' }, [el('label', {}, [el('span', { text: 'Volume' }), el('small', { text: 'Master level for generated sound.' })]), r]);
      }
    },

    paintStats() {
      const b = T.clear($('#stats-body'));
      const inner = el('div', { class: 'inner' });
      const recs = ORDER.map(id => ({ id: id, C: T.cases[id], r: T.save.getRecord(id) })).filter(x => x.C);
      const solved = recs.filter(x => x.r && x.r.solved);
      const totalScore = solved.reduce((n, x) => n + (x.r.score || 0), 0);
      const totalTime = solved.reduce((n, x) => n + (x.r.timeMs || 0), 0);
      const totalStars = solved.reduce((n, x) => n + (x.r.stars || 0), 0);

      /* rank */
      const rk = T.rankFor(totalScore);
      const pct = rk.next ? T.clamp((totalScore - rk.rank.at) / (rk.next.at - rk.rank.at), 0, 1) : 1;
      inner.appendChild(el('div', { class: 'rank-card' }, [
        el('div', { class: 'rank-k', text: 'CURRENT RANK' }),
        el('div', { class: 'rank-n', text: rk.rank.name }),
        el('div', { class: 'rank-note', text: rk.rank.note }),
        el('div', { class: 'prog-bar', style: { marginTop: '12px' } }, el('i', { style: { width: Math.round(pct * 100) + '%' } })),
        el('div', { class: 'rank-next', text: rk.next ? (rk.toNext + ' points to ' + rk.next.name) : 'Nothing above this.' })
      ]));

      /* commendations */
      const earned = T.allBadges();
      inner.appendChild(el('h3', { text: 'COMMENDATIONS — ' + earned.length + '/' + T.BADGES.length }));
      inner.appendChild(el('div', { class: 'badge-grid' }, T.BADGES.map(b => {
        const has = earned.indexOf(b.id) >= 0;
        return el('div', { class: 'badge' + (has ? ' on' : '') }, [
          el('div', { class: 'badge-seal', text: has ? '★' : '·' }),
          el('div', {}, [el('div', { class: 'badge-n', text: b.n }), el('div', { class: 'badge-d', text: b.d })])
        ]);
      })));

      inner.appendChild(el('h3', { text: 'CAREER' }));
      inner.appendChild(el('div', { class: 'stat-grid' }, [
        st(solved.length + '/' + recs.length, 'CASES CLOSED'),
        st(String(totalScore), 'CAREER POINTS'),
        st(totalStars + '/' + (recs.length * 5), 'STARS'),
        st(totalTime ? T.humanTime(totalTime) : '—', 'TIME INVESTED'),
        st(String(solved.reduce((n, x) => n + (x.r.hints || 0), 0)), 'HINTS TAKEN'),
        st(String(solved.reduce((n, x) => n + (x.r.wrong || 0), 0)), 'FALSE ACCUSATIONS')
      ]));

      inner.appendChild(el('h3', { text: 'FILE BY FILE' }));
      recs.forEach(x => {
        const r = x.r;
        inner.appendChild(el('div', {
          style: {
            display: 'flex', gap: '14px', alignItems: 'center', padding: '12px 0',
            borderBottom: '1px dotted var(--line-soft)', flexWrap: 'wrap'
          }
        }, [
          el('div', { style: { minWidth: '210px' } }, [
            el('div', { style: { color: '#fff' }, text: 'CASE ' + String(x.C.number).padStart(2, '0') + ' — ' + x.C.title }),
            el('div', { style: { fontFamily: 'var(--mono)', fontSize: '10.5px', color: 'var(--ink-3)' }, text: x.C.difficulty })
          ]),
          el('div', { style: { color: r && r.solved ? 'var(--amber)' : 'var(--ink-3)', letterSpacing: '3px' }, text: r && r.solved ? '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars) : 'UNSOLVED' }),
          r && r.solved ? el('div', { style: { fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--ink-2)', marginLeft: 'auto' }, text: r.score + ' pts · ' + T.hhmmss(r.timeMs) + ' · ' + r.evidence + '/' + r.evidenceTotal + ' exhibits' }) : null
        ]));
      });

      if (!solved.length) inner.appendChild(el('p', { style: { marginTop: '20px', fontStyle: 'italic' }, text: 'No closed files yet. Everything below is still someone waiting for an answer.' }));
      b.appendChild(inner);
      function st(v, k) { return el('div', { class: 'stat-box' }, [el('b', { text: v }), el('span', { text: k })]); }
    }
  };

  /* ---------------- helpers ---------------- */
  function diffColor(d) {
    return { 'EASY': '#5ea87a', 'NORMAL': '#5b93c4', 'HARD': '#d99a2b', 'VERY HARD': '#dd6a3a', 'EXTREME': '#d3453a' }[d] || '#9aa3ad';
  }

  function renderSlide(s, C) {
    const b = el('div', { class: 'intro-block' });
    if (s.slug) b.appendChild(el('div', { class: 'intro-slug', text: s.slug }));
    if (s.h) b.appendChild(el('h2', { class: 'intro-h', text: s.h }));
    if (s.p) b.appendChild(el('p', { class: 'intro-p', html: T.rich(s.p) }));
    if (s.quote) b.appendChild(el('div', { class: 'intro-quote', html: T.rich(s.quote) }));
    if (s.facts) {
      const dl = el('dl', {});
      s.facts.forEach(f => { dl.appendChild(el('dt', { text: f[0] })); dl.appendChild(el('dd', { html: T.rich(f[1]) })); });
      b.appendChild(el('div', { class: 'intro-facts' }, dl));
    }
    if (s.list) {
      const ul = el('ul', { class: 'intro-list' });
      s.list.forEach(li => ul.appendChild(el('li', { html: T.rich(li) })));
      b.appendChild(ul);
    }
    if (s.people) {
      const wrap = el('div', { style: { display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))' } });
      (C.suspects || []).forEach(p => wrap.appendChild(el('div', {
        style: { display: 'flex', gap: '10px', alignItems: 'center', border: '1px solid var(--line)', padding: '10px', background: 'rgba(20,24,29,.6)' }
      }, [
        T.portrait(p.portrait || p.id, 46, { label: p.name }),
        el('div', {}, [
          el('div', { style: { fontSize: '14px', color: '#fff' }, text: p.name }),
          el('div', { style: { fontSize: '11.5px', color: 'var(--ink-3)' }, text: p.occupation }),
          el('div', { style: { fontSize: '11.5px', color: 'var(--ink-2)', fontStyle: 'italic' }, text: p.relation })
        ])
      ])));
      b.appendChild(wrap);
    }
    return b;
  }

  function applySettings() {
    const s = T.save.settings();
    document.body.classList.toggle('reduced', !s.motion);
    document.body.classList.toggle('bigtext', !!s.bigtext);
    T.audio.setEnabled(!!s.sound);
    T.audio.setVolume(s.volume == null ? 0.5 : s.volume);
    if (T.ambient) T.ambient.sync();
  }

  function exportSave() {
    const txt = T.save.exportJSON();
    const blob = new Blob([txt], { type: 'application/json' });
    const a = el('a', { href: URL.createObjectURL(blob), download: 'the-last-trace-save.json' });
    document.body.appendChild(a); a.click(); a.remove();
    T.ui.toast('Save exported.', 'good');
  }
  function importSave() {
    const ta = el('textarea', { rows: 10, placeholder: 'Paste an exported save file here…', style: { width: '100%', background: 'var(--bg-3)', border: '1px solid var(--line)', color: 'var(--ink)', padding: '10px', fontFamily: 'var(--mono)', fontSize: '11px' } });
    T.ui.modal({
      title: 'IMPORT SAVE', size: 'narrow', body: ta,
      foot: el('button', {
        class: 'btn primary', text: 'IMPORT', onclick: () => {
          try { T.save.importJSON(ta.value); T.ui.closeModal(); applySettings(); App.paintTitle(); T.ui.toast('Save imported.', 'good'); }
          catch (e) { T.ui.toast('That is not a valid save file.', 'bad'); }
        }
      })
    });
  }

  const HOWTO = [
    '<h3>THE JOB</h3>',
    '<p>Five files. Each one has exactly one answer, decided before the case was written, and every exhibit in it was placed to lead you there — or to look as though it does. Nothing is randomised. If you can justify the conclusion, it is the conclusion.</p>',
    '<h3>THE LOOP</h3>',
    '<ul>',
    '<li><strong>Locations</strong> — examine points at each scene. Some yield exhibits, some yield nothing, some open only once you have authority to be there.</li>',
    '<li><strong>Evidence</strong> — everything you recover, searchable. Open an exhibit to read what it does and does not establish.</li>',
    '<li><strong>Documents</strong> — reports, logs, statements, bank records. Read the small print: several cases turn on a reference number or a timestamp.</li>',
    '<li><strong>Forensics &amp; Fingerprints</strong> — authorise tests as they become possible, and run latents against elimination sets. A print proves contact, never intent.</li>',
    '<li><strong>Questioning</strong> — questions unlock as your file grows. A question marked <code>PRESS</code> puts a contradiction to someone directly. Expect people to lie for reasons unrelated to the murder.</li>',
    '<li><strong>Link Analysis</strong> — the core mechanic. Put two exhibits side by side. If one changes the meaning of the other, the connection registers, and usually opens something new. Most pairs are meaningless; that is the point.</li>',
    '<li><strong>Timeline</strong> — position events at the times the record supports. Verification tells you how many are right, never which.</li>',
    '<li><strong>Theory Board</strong> — cards and string. Ungraded, entirely yours.</li>',
    '</ul>',
    '<h3>CO-OP — WORKING A FILE WITH OTHER PEOPLE</h3>',
    '<p>From the title screen choose <strong>CO-OP INVESTIGATION</strong>. One detective opens a room and reads out the six-character team code; everyone else joins with it. Whoever joins late is synchronised to whatever the squad has already found.</p>',
    '<ul>',
    '<li>Everything is shared the instant it happens — exhibits recovered, questions put, lab results, print identifications, confirmed connections, the timeline and the theory board. The feed in the <strong>Squad Room</strong> names who did what.</li>',
    '<li><strong>Case chat</strong> sits beside the roster. Any exhibit, document or dossier can be thrown into the chat as a card that your squad can open with one click.</li>',
    '<li>The <strong>Case Conference</strong> replaces the solo accusation. Each detective locks in their own culprit, motive, method and window. The filing can only go to the prosecutor when <em>everyone</em> has locked in <em>and everyone agrees</em>. Disagreement is the point — argue it out.</li>',
    '</ul>',
    '<p><strong>Same machine:</strong> works with no setup at all — open a second browser window at the same address and join. <strong>Different devices:</strong> run the small relay bundled with the game (<code>node server/relay.js</code>) and open the address it prints on every device. The game detects the relay automatically.</p>',
    '<h3>THE ACCUSATION</h3>',
    '<p>Naming the right person is not enough. You must also state the <strong>motive</strong>, the <strong>method</strong>, the <strong>window of opportunity</strong>, and attach the exhibits that carry the theory. Get the name right and the reasoning wrong and the prosecutor sends it back — you will be told which part fails, not why. Every rejected filing costs you.</p>',
    '<h3>SCORING, RANK AND COMMENDATIONS</h3>',
    '<p>Points come from exhibits recovered, connections confirmed, timeline accuracy, closing the case, and speed. Points are lost for hints, false filings, and flailing at the link bench. Five stars requires a near-complete file, quickly, unaided.</p>',
    '<p>Career points accumulate across all three files and carry you from <strong>Probationer</strong> to <strong>Divisional Lead</strong>. Nine <strong>commendations</strong> sit behind specific feats — a full file, a perfect timeline, a case closed with no hints, a case closed with a partner. Both are on the <strong>Service Record</strong> screen.</p>',
    '<h3>SPEED</h3>',
    '<p>Press <code>Ctrl</code>/<code>⌘</code>+<code>K</code> anywhere for the command bar: type any panel, exhibit, person or document by name and go straight there. Confirming connections back-to-back builds a chain; the ones the file itself calls decisive land as a <strong>breakthrough</strong>.</p>',
    '<h3>HINTS</h3>',
    '<p>Under <strong>Conclusions</strong>. They escalate — the first ones only say that something does not add up; the last ones name the contradiction. Each costs 22 points.</p>',
    '<h3>SAVING</h3>',
    '<p>Everything — evidence, notes, board, interviews, timeline — is written to this browser continuously. Close the tab whenever you like. Export a copy from <strong>Settings</strong> if you want it elsewhere.</p>',
    '<h3>A WORD OF ADVICE</h3>',
    '<p>Read the documents properly. In every one of these files, at least one person is lying about something that has nothing to do with the death, and at least one document is not what it claims to be.</p>'
  ].join('');

  /* ---------------- go ---------------- */
  document.addEventListener('DOMContentLoaded', () => App.boot());
  if (document.readyState !== 'loading') { /* already loaded */ }

})(window.TLT);
