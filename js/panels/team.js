/* ============================================================
   panels/team.js — the squad room: roster, chat, case conference
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let conf = { culprit: null, motive: null, method: null, opportunity: null, ready: false };
  let tab = 'chat';

  T.panels.team = {
    render(root) {
      const C = T.coop;
      T.coop.unread = 0;

      if (!C.active) { renderLobbyPanel(root); return; }

      root.appendChild(T.ui.head('SQUAD ROOM',
        'Code ' + T.net.code + ' · ' + (T.net.mode === 'relay' ? 'relay link' : 'local table') + ' · ' + T.net.count() + ' detective(s)', [
        el('button', { class: 'btn tiny', text: 'COPY CODE', onclick: () => copy(T.net.code) }),
        el('button', { class: 'btn tiny danger', text: 'LEAVE ROOM', onclick: () => T.ui.confirm('LEAVE ROOM', 'Disconnect from the team? Your local file is kept.', () => { T.coop.stop(); T.ui.repaint(); }) })
      ]));

      const layout = el('div', { class: 'team-layout' });

      /* ---------- left: roster ---------- */
      const left = el('div', { class: 'team-roster' });
      left.appendChild(el('div', { class: 'tr-k', text: 'DETECTIVES ON THIS FILE' }));
      left.appendChild(peerRow(Object.assign({}, T.net.self, { panel: T.ui.curPanel, host: T.net.isHost }), true));
      T.net.peerList().forEach(p => left.appendChild(peerRow(p, false)));

      left.appendChild(el('div', { class: 'tr-k', style: { marginTop: '18px' }, text: 'INVITE' }));
      left.appendChild(el('div', { class: 'code-box' }, [
        el('div', { class: 'code-val', text: T.net.code }),
        el('div', { class: 'code-note', text: T.net.mode === 'relay' ? 'Share this code. Anyone on this address can join from any device.' : 'Share this code with another tab or window on this machine. Run the relay server for cross-device play.' })
      ]));
      layout.appendChild(left);

      /* ---------- right: tabs ---------- */
      const right = el('div', { class: 'team-main' });
      const tabs = el('div', { class: 'loc-tabs', style: { marginBottom: '12px' } }, [
        el('button', { class: 'loc-tab' + (tab === 'chat' ? ' active' : ''), text: 'CASE CHAT', onclick: () => { tab = 'chat'; T.ui.repaint(); } }),
        el('button', { class: 'loc-tab' + (tab === 'conf' ? ' active' : ''), text: 'CASE CONFERENCE', onclick: () => { tab = 'conf'; T.ui.repaint(); } })
      ]);
      right.appendChild(tabs);
      if (tab === 'chat') right.appendChild(chatBox());
      else right.appendChild(conference());
      layout.appendChild(right);

      root.appendChild(layout);
    },

    quickShare(kind, id, label) {
      if (!T.coop.active) { T.ui.toast('Open a team room first (title screen → CO-OP).', 'warn'); return; }
      T.coop.share(kind, id, label);
    }
  };

  /* ================= lobby (not connected) ================= */
  function renderLobbyPanel(root) {
    root.appendChild(T.ui.head('SQUAD ROOM', 'Not connected'));
    root.appendChild(el('p', {
      style: { color: 'var(--ink-2)', maxWidth: '74ch' },
      html: T.rich('Investigations can be worked by more than one detective. Everything you recover, every question you put and every ' +
        'connection you confirm appears instantly on your teammates\' terminals, and the accusation has to be agreed in conference before it can be filed.')
    }));
    root.appendChild(el('div', { style: { display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' } }, [
      el('button', { class: 'btn primary', text: 'OPEN A TEAM ROOM', onclick: () => T.lobby.open('host') }),
      el('button', { class: 'btn', text: 'JOIN WITH A CODE', onclick: () => T.lobby.open('join') })
    ]));
    root.appendChild(el('div', { class: 'coop-help' }, [
      el('h4', { text: 'HOW CO-OP CONNECTS' }),
      el('p', { html: T.rich('**Same machine, different windows** — works with no setup at all. Open a room, copy the code, open a second browser window at the same address and join.') }),
      el('p', { html: T.rich('**Different devices** — run the small relay included with the game and everyone opens it from the same address:') }),
      el('pre', { class: 'cmd', text: 'node server/relay.js' }),
      el('p', { html: T.rich('Then play at the address it prints. The game detects the relay automatically; nothing else changes.') })
    ]));
  }

  /* ================= pieces ================= */
  function peerRow(p, isSelf) {
    const panelName = {
      overview: 'Case overview', scene: 'Locations', evidence: 'Evidence', documents: 'Documents',
      forensics: 'Forensics', prints: 'Fingerprints', suspects: 'Suspects', testimony: 'Testimonies',
      question: 'Questioning', timeline: 'Timeline', deduce: 'Link analysis', relations: 'Relationships',
      board: 'Theory board', notes: 'Notebook', conclusions: 'Conclusions', team: 'Squad room'
    }[p.panel] || '—';
    return el('div', { class: 'peer' + (isSelf ? ' self' : '') }, [
      el('span', { class: 'peer-dot', style: { background: p.colour || '#9aa3ad' } }),
      el('div', { style: { minWidth: 0 } }, [
        el('div', { class: 'peer-n', text: p.name + (isSelf ? '  (you)' : '') }),
        el('div', { class: 'peer-s', text: panelName })
      ]),
      p.host ? el('span', { class: 'chip', text: 'HOST', style: { marginLeft: 'auto' } }) : null
    ]);
  }

  function chatBox() {
    const box = el('div', { class: 'chat-box' });
    const log = el('div', { class: 'chat-log', id: 'chat-log' });
    if (!T.coop.chat.length) log.appendChild(el('div', { class: 'empty', text: 'No traffic yet. Say something — or share an exhibit from its detail view.' }));
    T.coop.chat.forEach(m => log.appendChild(msgEl(m)));
    box.appendChild(log);

    const form = el('div', { class: 'chat-form' });
    const input = el('input', { type: 'text', placeholder: 'Say something to the squad…', maxlength: 400, id: 'chat-input' });
    const send = () => { const v = input.value.trim(); if (!v) return; T.coop.say(v); input.value = ''; };
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
    form.appendChild(input);
    form.appendChild(el('button', { class: 'btn primary', text: 'SEND', onclick: send }));
    box.appendChild(form);

    const quick = el('div', { class: 'chat-quick' });
    ['I think it\'s the timeline that\'s wrong.', 'Check the documents again.', 'Who has a print match?',
      'Someone run the lab on that.', 'That contradicts the statement.', 'Ready to file.'].forEach(q =>
        quick.appendChild(el('button', { class: 'chip', text: q, onclick: () => T.coop.say(q) })));
    box.appendChild(quick);

    setTimeout(() => { const l = document.getElementById('chat-log'); if (l) l.scrollTop = l.scrollHeight; }, 20);
    return box;
  }

  function msgEl(m) {
    if (m.system) return el('div', { class: 'chat-sys', html: T.rich(m.text) });
    const mine = T.net.self && m.id === T.net.self.id;
    const body = el('div', { class: 'chat-msg' + (mine ? ' mine' : '') }, [
      el('div', { class: 'cm-who', text: m.name, style: { color: m.colour || 'var(--ink-3)' } }),
      m.text ? el('div', { class: 'cm-t', html: T.rich(m.text) }) : null
    ]);
    if (m.card) {
      const c = el('button', { class: 'cm-card', onclick: () => openCard(m.card) }, [
        el('span', { class: 'cmc-k', text: m.card.kind.toUpperCase() }),
        el('span', { class: 'cmc-n', text: m.card.label })
      ]);
      body.appendChild(c);
    }
    body.appendChild(el('div', { class: 'cm-ts', text: new Date(m.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }));
    return body;
  }

  function openCard(card) {
    const E = T.engine;
    if (card.kind === 'evidence') { const e = E.ev(card.id); if (e) T.ui.evidenceModal(e); }
    else if (card.kind === 'document') T.panels.documents.open(card.id);
    else if (card.kind === 'suspect') T.panels.suspects.open(card.id);
    else T.ui.toast('Nothing to open.', '');
  }

  /* ================= conference ================= */
  function conference() {
    const E = T.engine, CA = E.active;
    const wrap = el('div', { class: 'conf' });

    if (E.st.solved) {
      wrap.appendChild(el('div', { class: 'conf-done' }, [
        el('h4', { text: 'CASE CLOSED' }),
        el('p', { text: 'The team filing was accepted. Open the final analysis from Conclusions.' })
      ]));
      return wrap;
    }

    wrap.appendChild(el('p', {
      style: { color: 'var(--ink-2)', marginTop: 0 },
      html: T.rich('Each detective locks in a theory. The filing can only go to the prosecutor when **every connected detective agrees on all four**. Disagreement is the point — argue it out in chat.')
    }));

    const opts = CA.accusationOptions || {};
    wrap.appendChild(pick('CULPRIT', (CA.suspects || []).map(s => ({ v: s.id, l: s.name, s: s.occupation })), 'culprit'));
    wrap.appendChild(pick('MOTIVE', (opts.motives || []).map(m => ({ v: m.id, l: m.label, s: m.sub })), 'motive'));
    wrap.appendChild(pick('METHOD', (opts.methods || []).map(m => ({ v: m.id, l: m.label, s: m.sub })), 'method'));
    wrap.appendChild(pick('WINDOW', (opts.opportunities || []).map(m => ({ v: m.id, l: m.label, s: m.sub })), 'opportunity'));

    const done = conf.culprit && conf.motive && conf.method && conf.opportunity;
    wrap.appendChild(el('div', { style: { display: 'flex', gap: '10px', flexWrap: 'wrap', margin: '16px 0' } }, [
      el('button', {
        class: 'btn ' + (conf.ready ? 'good' : 'primary'), disabled: !done,
        text: conf.ready ? '✔ LOCKED IN — CHANGE' : 'LOCK IN MY THEORY',
        onclick: () => { conf.ready = !conf.ready; T.coop.setVote(conf); T.audio.play(conf.ready ? 'stamp' : 'tick'); T.ui.repaint(); }
      }),
      el('button', { class: 'btn tiny', text: 'RESET ALL VOTES', onclick: () => { conf.ready = false; T.coop.clearVotes(); T.ui.repaint(); } })
    ]));

    /* live board of votes */
    const cons = T.coop.consensus();
    const board = el('div', { class: 'vote-board' });
    board.appendChild(el('div', { class: 'tr-k', text: 'CONFERENCE FLOOR' }));
    const all = [T.net.self].concat(T.net.peerList());
    all.forEach(p => {
      const v = T.coop.votes[p.id];
      board.appendChild(el('div', { class: 'vote-row' }, [
        el('span', { class: 'peer-dot', style: { background: p.colour || '#9aa3ad' } }),
        el('span', { class: 'vr-n', text: p.name }),
        v && v.ready
          ? el('span', { class: 'vr-v', text: E.susName(v.culprit) + ' · ' + lbl(opts.motives, v.motive) })
          : el('span', { class: 'vr-w', text: 'still deciding…' }),
        v && v.ready ? el('span', { class: 'chip green', text: 'LOCKED' }) : el('span', { class: 'chip', text: 'OPEN' })
      ]));
    });
    wrap.appendChild(board);

    const status = el('div', { class: 'conf-status ' + (cons.agreed ? 'ok' : '') });
    if (cons.need) status.textContent = cons.need + ' detective(s) still to lock in.';
    else if (!cons.agreed) status.textContent = 'Everyone has locked in — but you do not agree. Compare theories and try again.';
    else status.textContent = 'UNANIMOUS. The filing is ready to go to the prosecutor.';
    wrap.appendChild(status);

    wrap.appendChild(el('button', {
      class: 'btn primary', disabled: !cons.agreed, style: { marginTop: '12px' },
      text: 'FILE THE TEAM ACCUSATION',
      onclick: () => fileTeam(cons.pick)
    }));

    return wrap;

    function lbl(arr, id) { const x = (arr || []).find(o => o.id === id); return x ? x.label : '—'; }

    function pick(title, items, key) {
      const b = el('div', { class: 'acc-block' }, [el('h4', { text: title })]);
      const g = el('div', { class: 'opt-grid' });
      items.forEach(it => g.appendChild(el('button', {
        class: 'opt' + (conf[key] === it.v ? ' sel' : ''), disabled: conf.ready,
        onclick: () => { conf[key] = it.v; T.audio.play('tick'); T.ui.repaint(); }
      }, [el('span', { text: it.l }), it.s ? el('small', { text: it.s }) : null])));
      b.appendChild(g);
      return b;
    }
  }

  function fileTeam(pick) {
    const E = T.engine;
    // the team's exhibits: everything the file marks as key that has been recovered
    const key = (E.active.solution.keyEvidence || []).filter(id => E.has(id));
    const evidence = key.length >= (E.active.solution.evidenceNeed || 3)
      ? key : E.st.discovered.slice(0, 6);
    const res = E.submitAccusation({
      culprit: pick.culprit, motive: pick.motive, method: pick.method,
      opportunity: pick.opportunity, evidence: evidence
    });
    T.net.send('verdict', { ok: res.perfect });
    T.coop.system('CONFERENCE FILED — ' + (res.perfect ? 'ACCEPTED' : 'REJECTED'));
    if (res.perfect) { T.fx.breakthrough('CASE CLOSED', 'The team filing was accepted.'); setTimeout(() => T.accuse.reveal(), 700); }
    else {
      T.ui.modal({
        title: 'TEAM FILING REJECTED', size: 'narrow', sound: 'wrong',
        body: el('div', {}, [
          el('p', { text: 'The prosecutor has returned the file. The weaknesses:' }),
          el('ul', { class: 'weak-list' }, res.weak.map(w => el('li', { html: T.rich(w) })))
        ]),
        foot: el('button', { class: 'btn primary', text: 'BACK TO THE ROOM', onclick: () => { conf.ready = false; T.coop.clearVotes(); T.ui.closeModal(); T.ui.repaint(); } })
      });
    }
  }

  function copy(txt) {
    try { navigator.clipboard.writeText(txt); T.ui.toast('Code copied.', 'good'); }
    catch (e) { T.ui.toast('Code: ' + txt, ''); }
  }
})(window.TLT);
