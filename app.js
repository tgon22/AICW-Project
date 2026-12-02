const UI = {
  pick: { en: 'Which document do you need?', hi: 'आपको कौन सा दस्तावेज़ चाहिए?' },
  pickHelp: { en: 'Tap one. I will ask simple questions, one at a time. You can listen or speak your answers.', hi: 'एक चुनें। मैं एक-एक करके आसान सवाल पूछूँगा। आप सुन सकते हैं या बोलकर जवाब दे सकते हैं।' },
  q: { en: 'Question', hi: 'प्रश्न' }, of: { en: 'of', hi: 'में से' },
  listen: { en: '🔊 Listen', hi: '🔊 सुनें' }, speak: { en: '🎤 Speak', hi: '🎤 बोलें' },
  next: { en: 'Next ➜', hi: 'आगे ➜' }, back: { en: '⬅ Back', hi: '⬅ पीछे' },
  heard: { en: 'I heard you. Please check the box.', hi: 'मैंने सुना। कृपया डिब्बा जाँच लें।' },
  nomic: { en: 'Voice input is not supported in this browser. Please type, or use Chrome or Edge.', hi: 'इस ब्राउज़र में आवाज़ से इनपुट उपलब्ध नहीं है। कृपया टाइप करें या Chrome/Edge उपयोग करें।' },
  proofsT: { en: 'Keep these documents ready', hi: 'ये दस्तावेज़ तैयार रखें' },
  proofsH: { en: 'Tick the ones you have with you.', hi: 'जो आपके पास हैं उन पर निशान लगाएँ।' },
  review: { en: 'Please check your answers', hi: 'कृपया अपने जवाब जाँचें' },
  edit: { en: 'Change', hi: 'बदलें' }, submit: { en: 'Send to office ✔', hi: 'कार्यालय को भेजें ✔' },
  missing: { en: 'Some documents are not ticked. The office will ask you to bring them.', hi: 'कुछ दस्तावेज़ों पर निशान नहीं है। कार्यालय आपसे उन्हें लाने को कहेगा।' },
  done: { en: 'Application sent', hi: 'आवेदन भेज दिया गया' },
  officeT: { en: 'What the office sees', hi: 'कार्यालय को क्या दिखता है' },
  complete: { en: 'Completeness', hi: 'पूर्णता' },
  ready: { en: 'Complete – ready for officer review', hi: 'पूरा – अधिकारी की जाँच के लिए तैयार' },
  pending: { en: 'Documents pending – applicant will be told what to bring', hi: 'दस्तावेज़ बाकी – आवेदक को बताया जाएगा क्या लाना है' },
  human: { en: 'A human officer makes the final decision.', hi: 'अंतिम निर्णय एक अधिकारी ही लेते हैं।' },
  again: { en: 'Start a new application', hi: 'नया आवेदन शुरू करें' },
  foot: { en: 'Demo prototype. Do not enter real personal data. Data stays in your browser and is never sent anywhere.', hi: 'डेमो प्रोटोटाइप। असली निजी जानकारी न भरें। डेटा केवल आपके ब्राउज़र में रहता है, कहीं भेजा नहीं जाता।' },
  proofsL: { en: 'Documents', hi: 'दस्तावेज़' }, fieldsL: { en: 'Details correct', hi: 'सही जानकारी' },
};
const S = { lang: 'en', doc: null, i: 0, ans: {}, proofs: {}, stage: 'pick', editing: false, err: null, heard: false };
const t = o => o[S.lang] || o.en;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = LANGS[S.lang].speech; u.rate = 0.9; speechSynthesis.speak(u);
}
function listen() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { alert(t(UI.nomic)); return; }
  const r = new R(); r.lang = LANGS[S.lang].speech;
  r.onresult = e => { const f = cur(); const v = normalize(f, e.results[0][0].transcript); const el = $('#inp'); if (el) { el.value = v; S.heard = true; $('#heard').textContent = t(UI.heard); } };
  r.start();
}
const cur = () => S.doc.fields[S.i];
const setLang = l => { S.lang = l; render(); };
function pickDoc(k) { S.doc = DOCS[k]; S.i = 0; S.ans = {}; S.proofs = {}; S.stage = 'ask'; S.err = null; S.editing = false; render(); speak(t(cur().label)); }
function value() {
  const f = cur(); if (f.type === 'choice') return S.ans[f.id] || '';
  return normalize(f, $('#inp').value);
}
function pickOpt(v) { S.ans[cur().id] = v; render(); }
function next() {
  const f = cur(), v = value(), e = check(f, v);
  if (e) { S.err = e; S.ans[f.id] = v; render(); speak(t(ERR[e])); return; }
  S.ans[f.id] = v; S.err = null;
  if (S.editing) { S.editing = false; S.stage = 'review'; }
  else if (S.i + 1 < S.doc.fields.length) { S.i++; }
  else S.stage = 'proofs';
  render(); if (S.stage === 'ask') speak(t(cur().label));
}
function back() { S.err = null; if (S.stage === 'proofs') { S.stage = 'ask'; S.i = S.doc.fields.length - 1; } else if (S.i > 0) S.i--; render(); }
function toggleProof(i) { S.proofs[i] = !S.proofs[i]; }
function goReview() { S.stage = 'review'; render(); }
function editField(i) { S.i = i; S.editing = true; S.stage = 'ask'; S.err = null; render(); }
function submit() { S.stage = 'done'; render(); }
function restart() { S.stage = 'pick'; render(); }
function shown(f, v) { return f.type === 'choice' ? t(f.options.find(o => o.v === v) || { en: '' }) : v; }

function render() {
  ['en', 'hi'].forEach(l => $('#l-' + l).classList.toggle('on', S.lang === l));
  document.documentElement.lang = S.lang; $('#foot').textContent = t(UI.foot);
  const a = $('#app'), d = S.doc; let h = '';
  if (S.stage === 'pick') {
    h = `<div class="card"><div class="q">${t(UI.pick)}</div><div class="help">${t(UI.pickHelp)}</div>` +
      Object.keys(DOCS).map(k => `<button class="pick" onclick="pickDoc('${k}')">📄 ${t(DOCS[k].title)}</button>`).join('') + '</div>';
  } else if (S.stage === 'ask') {
    const f = cur(), n = d.fields.length, v = S.ans[f.id] || '';
    let inp;
    if (f.type === 'choice') inp = f.options.map(o => `<span class="opt ${v === o.v ? 'sel' : ''}" tabindex="0" onclick="pickOpt('${o.v}')">${t(o)}</span>`).join('');
    else if (f.type === 'date') inp = `<input id="inp" type="date" value="${esc(v)}" max="${new Date().toISOString().slice(0, 10)}">`;
    else inp = `<input id="inp" type="text" value="${esc(v)}" ${f.type !== 'text' ? 'inputmode="numeric"' : ''} autocomplete="off">`;
    h = `<div class="card"><div class="bar"><i style="width:${Math.round(S.i / n * 100)}%"></i></div>
      <div class="help">${t(d.title)} · ${t(UI.q)} ${S.i + 1} ${t(UI.of)} ${n}</div>
      <div class="q">${t(f.label)}</div><div class="help">${t(f.help)}</div>${inp}
      <div id="heard" class="ok"></div>${S.err ? `<div class="err">⚠ ${t(ERR[S.err])}</div>` : ''}
      <div><button class="b alt" onclick="speak(t(cur().label)+'. '+t(cur().help))">${t(UI.listen)}</button>
      ${f.type === 'text' || f.type === 'digits' || f.type === 'number' ? `<button class="b alt" onclick="listen()">${t(UI.speak)}</button>` : ''}</div>
      <div style="margin-top:14px">${S.i > 0 && !S.editing ? `<button class="b alt" onclick="back()">${t(UI.back)}</button>` : ''}<button class="b" onclick="next()">${t(UI.next)}</button></div></div>`;
  } else if (S.stage === 'proofs') {
    h = `<div class="card"><div class="q">${t(UI.proofsT)}</div><div class="help">${t(UI.proofsH)}</div>` +
      d.proofs.map((p, i) => `<label class="chk"><input type="checkbox" ${S.proofs[i] ? 'checked' : ''} onchange="toggleProof(${i})"> ${t(p)}</label>`).join('') +
      `<button class="b alt" onclick="back()">${t(UI.back)}</button><button class="b" onclick="goReview()">${t(UI.next)}</button></div>`;
  } else if (S.stage === 'review') {
    const s = summarize(d, S.ans, S.proofs);
    h = `<div class="card"><div class="q">${t(UI.review)}</div><table>` +
      d.fields.map((f, i) => `<tr><td>${t(f.label)}</td><td>${s.rows[i].err ? '<span class="bad">⚠</span> ' : '<span class="ok">✔</span> '}${esc(shown(f, S.ans[f.id]))}
      <br><button class="b alt" style="font-size:16px;padding:4px 10px" onclick="editField(${i})">${t(UI.edit)}</button></td></tr>`).join('') + '</table>' +
      (s.okProofs < d.proofs.length ? `<div class="verdict pending">${t(UI.missing)}</div>` : '') +
      `<button class="b alt" onclick="S.stage='proofs';render()">${t(UI.back)}</button><button class="b ok" onclick="submit()">${t(UI.submit)}</button></div>`;
  } else {
    const s = summarize(d, S.ans, S.proofs);
    h = `<div class="card"><div class="q ok">✅ ${t(UI.done)}</div></div>
      <div class="card"><div class="q">🏢 ${t(UI.officeT)}</div><div class="bar"><i style="width:${s.pct}%"></i></div>
      <table><tr><td>${t(UI.complete)}</td><td><b>${s.pct}%</b></td></tr><tr><td>${t(UI.fieldsL)}</td><td>${s.okFields} / ${d.fields.length}</td></tr>
      <tr><td>${t(UI.proofsL)}</td><td>${s.okProofs} / ${d.proofs.length}</td></tr></table>
      <div class="verdict ${s.ready ? 'ready' : 'pending'}">${t(s.ready ? UI.ready : UI.pending)}</div><div class="help">${t(UI.human)}</div>
      <button class="b" onclick="restart()">${t(UI.again)}</button></div>`;
  }
  a.innerHTML = h; const el = $('#inp'); if (el) el.focus();
}
render();
