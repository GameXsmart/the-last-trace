/* ============================================================
   lobby.js — create / join a team room from anywhere
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;

  T.lobby = {
    open(mode) {
      if (T.coop.active) { T.ui.openPanel ? T.ui.openPanel('team') : null; return; }
      const saved = T.save.settings().handle || '';
      const isHost = mode !== 'join';

      const nameIn = el('input', { type: 'text', maxlength: 14, value: saved, placeholder: 'DETECTIVE HANDLE (optional)', class: 'lob-in' });
      const codeIn = el('input', { type: 'text', maxlength: 8, placeholder: 'TEAM CODE', class: 'lob-in code' });
      const genCode = T.net.newCode();

      const body = el('div', { class: 'lobby' });
      body.appendChild(el('p', {
        style: { color: 'var(--ink-2)', marginTop: 0 },
        html: T.rich(isHost
          ? 'Open a room and hand the code to whoever is working the file with you. Evidence, interviews, the board and the timeline stay in step for everyone.'
          : 'Enter the code you were given. You will be synchronised to whatever the team has already found.')
      }));

      body.appendChild(field('YOUR HANDLE', nameIn, 'Shown to your team. Leave blank for a call sign.'));
      if (isHost) {
        const codeBox = el('div', { class: 'code-box big' }, [
          el('div', { class: 'code-val', text: genCode }),
          el('div', { class: 'code-note', text: 'Your team code' })
        ]);
        body.appendChild(codeBox);
      } else {
        codeIn.addEventListener('input', () => {
          let v = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
          if (v.length > 3) v = v.slice(0, 3) + '-' + v.slice(3, 6);
          codeIn.value = v;
        });
        body.appendChild(field('TEAM CODE', codeIn, 'Six characters, as shown on the host\'s terminal.'));
      }

      const modeNote = el('div', { class: 'lob-mode' });
      modeNote.innerHTML = /^https?:$/.test(location.protocol)
        ? '<b>Link:</b> the game will use the relay at this address if one is running, and fall back to a local table link between windows on this machine.'
        : '<b>Link:</b> opened from disk, so co-op runs between tabs and windows of this browser. For cross-device play, serve the folder and run <code>node server/relay.js</code>.';
      body.appendChild(modeNote);

      const go = el('button', {
        class: 'btn primary', text: isHost ? 'OPEN THE ROOM' : 'JOIN THE ROOM',
        onclick: () => {
          const code = isHost ? genCode : codeIn.value.trim().toUpperCase();
          if (!code || code.replace(/-/g, '').length < 6) { T.ui.toast('That code is not complete.', 'bad'); return; }
          const handle = nameIn.value.trim();
          if (handle) T.save.setSetting('handle', handle);
          go.disabled = true; go.textContent = 'CONNECTING…';
          T.coop.start({ code: code, name: handle, host: isHost }).then(res => {
            T.ui.closeModal();
            T.audio.play('deduce');
            T.ui.toast('**Team room live** — ' + code + ' (' + (res.mode === 'relay' ? 'relay' : 'local table') + ')', 'good', 5000);
            if (T.ui.current === 'game') T.ui.openPanel('team');
            else T.app.paintTitle();
          }).catch(() => {
            go.disabled = false; go.textContent = isHost ? 'OPEN THE ROOM' : 'JOIN THE ROOM';
            T.ui.toast('Could not open a link.', 'bad');
          });
        }
      });

      T.ui.modal({
        title: isHost ? 'OPEN A TEAM ROOM' : 'JOIN A TEAM ROOM', size: 'narrow', body: body,
        foot: [
          el('button', { class: 'btn', text: isHost ? 'I HAVE A CODE' : 'OPEN ONE INSTEAD', onclick: () => { T.ui.closeModal(); setTimeout(() => T.lobby.open(isHost ? 'join' : 'host'), 60); } }),
          go
        ]
      });

      function field(label, input, note) {
        return el('div', { class: 'lob-field' }, [
          el('label', { text: label }), input, el('small', { text: note })
        ]);
      }
    }
  };
})(window.TLT);
