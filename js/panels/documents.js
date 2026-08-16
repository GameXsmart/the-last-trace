/* ============================================================
   panels/documents.js — document shelf + paper renderer
   ============================================================ */
(function (T) {
  'use strict';
  const el = T.el;
  let zoom = '1';

  const TYPE_LABEL = {
    'police-report': 'POLICE REPORT', 'autopsy': 'POST-MORTEM', 'forensic': 'FORENSIC REPORT',
    'bank': 'FINANCIAL RECORD', 'invoice': 'INVOICE', 'receipt': 'RECEIPT', 'sms': 'MESSAGE THREAD',
    'email': 'ELECTRONIC MAIL', 'log': 'SYSTEM LOG', 'transcript': 'TRANSCRIPT', 'contract': 'LEGAL INSTRUMENT',
    'memo': 'INTERNAL MEMORANDUM', 'search': 'SEARCH HISTORY', 'phone': 'CALL DATA RECORD',
    'medical': 'MEDICAL RECORD', 'insurance': 'INSURANCE DOCUMENT', 'letter': 'CORRESPONDENCE',
    'manifest': 'MANIFEST', 'permit': 'PERMIT / FILING', 'news': 'PRESS ARCHIVE', 'note': 'HANDWRITTEN NOTE'
  };

  T.panels.documents = {
    render(root) {
      const E = T.engine, C = E.active;
      const docs = (C.documents || []).filter(d => T.ui.docVisible(d));
      root.appendChild(T.ui.head('DOCUMENT ARCHIVE', docs.length + ' items released to this investigation'));
      if (!docs.length) { root.appendChild(el('div', { class: 'empty', text: 'No documents have been released yet. Recover exhibits first.' })); return; }

      const shelf = el('div', { class: 'doc-shelf' });
      docs.forEach(d => shelf.appendChild(el('button', { class: 'doc-tile', onclick: () => T.panels.documents.open(d.id) }, [
        el('div', { class: 'dt-type', text: TYPE_LABEL[d.type] || 'DOCUMENT' }),
        el('div', { class: 'dt-title', text: d.title }),
        el('div', { class: 'dt-meta', text: [d.ref, d.date].filter(Boolean).join(' · ') })
      ])));
      root.appendChild(shelf);
    },

    open(id) {
      const d = T.engine.doc(id);
      if (!d) { T.ui.toast('Document not on file.', 'bad'); return; }
      const wrap = el('div', { class: 'paper-wrap', 'data-z': zoom });
      wrap.appendChild(render(d));
      const zctl = el('div', { class: 'doc-zoom' }, ['0.85', '1', '1.25', '1.5'].map(z =>
        el('button', { class: 'btn tiny' + (z === zoom ? ' primary' : ''), text: z + '×', onclick: () => { zoom = z; wrap.setAttribute('data-z', z); T.audio.play('tick'); T.ui.closeModal(); T.panels.documents.open(id); } })));
      T.ui.modal({
        title: (TYPE_LABEL[d.type] || 'DOCUMENT'), sub: d.ref || '', size: 'wide',
        body: wrap, sound: 'paper',
        foot: [zctl,
          el('button', { class: 'btn', text: 'PIN TO NOTEBOOK', onclick: () => { T.engine.pin('document', d.id, d.title); T.ui.toast('Pinned.', 'good'); } }),
          T.coop.active ? el('button', { class: 'btn good', text: '⚇ SHARE WITH SQUAD', onclick: () => T.coop.share('document', d.id, d.title) }) : null,
          el('button', { class: 'btn primary', text: 'CLOSE', onclick: () => T.ui.closeModal() })]
      });
    },

    renderPaper: render
  };

  function render(d) {
    const p = el('div', { class: 'paper' + (d.dark ? ' dark-form' : '') });
    p.appendChild(el('div', { class: 'p-head' }, [
      el('div', { class: 'p-org', text: d.org || 'METROPOLITAN POLICE — DIVISION 9' }),
      el('div', { class: 'p-title', text: d.title }),
      d.ref ? el('div', { class: 'p-ref', text: 'REF ' + d.ref + (d.date ? '   ·   ' + d.date : '') }) : null
    ]));

    if (d.meta && d.meta.length) {
      const dl = el('dl', { class: 'p-grid' });
      d.meta.forEach(m => { dl.appendChild(el('dt', { text: m[0] })); dl.appendChild(el('dd', { html: T.rich(m[1]) })); });
      p.appendChild(dl);
    }

    (d.blocks || []).forEach(b => {
      if (b.h) p.appendChild(el('h5', { text: b.h }));
      else if (b.p) p.appendChild(el('p', { html: T.rich(b.p) }));
      else if (b.pre) p.appendChild(el('pre', { style: { whiteSpace: 'pre-wrap', margin: '0 0 12px', fontSize: '11.5px' }, html: T.rich(b.pre) }));
      else if (b.list) {
        const ul = el('ul', { style: { margin: '0 0 12px', paddingLeft: '18px' } });
        b.list.forEach(li => ul.appendChild(el('li', { html: T.rich(li) })));
        p.appendChild(ul);
      }
      else if (b.table) {
        const t = el('table');
        if (b.table.cols) t.appendChild(el('thead', {}, el('tr', {}, b.table.cols.map(c => el('th', { text: c })))));
        const tb = el('tbody');
        (b.table.rows || []).forEach((r, i) => {
          const tr = el('tr', { class: (b.table.flag || []).indexOf(i) >= 0 ? 'flagged' : '' });
          r.forEach(c => tr.appendChild(el('td', { html: T.rich(c) })));
          tb.appendChild(tr);
        });
        t.appendChild(tb);
        p.appendChild(t);
      }
      else if (b.sms) {
        const th = el('div', { class: 'sms-thread', style: { margin: '4px 0 16px' } });
        b.sms.forEach(m => {
          const box = el('div', { class: 'sms ' + (m.who === 'me' ? 'me' : 'them') }, [
            el('span', { html: T.rich(m.text) }), el('span', { class: 't', text: m.t })
          ]);
          const w = el('div', { style: { display: 'flex', flexDirection: 'column', alignItems: m.who === 'me' ? 'flex-end' : 'flex-start' } }, [
            m.name ? el('span', { class: 'sms-who', text: m.name }) : null, box
          ]);
          th.appendChild(w);
        });
        p.appendChild(th);
      }
      else if (b.sign) p.appendChild(el('div', { class: 'p-sign', html: T.rich(b.sign) }));
      else if (b.hr) p.appendChild(el('div', { style: { borderTop: '1px dashed rgba(0,0,0,.35)', margin: '14px 0' } }));
    });

    if (d.stamp) p.appendChild(el('div', { class: 'p-stamp', text: d.stamp }));
    return p;
  }
})(window.TLT);
