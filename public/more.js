'use strict';
/* Удобства: избранное, шаблоны, пауза, списки класса, грамота, монеты, итоги команд */

Object.assign(T.ru, {
  cat_fav: '⭐ Избранное', tpl: 'Шаблоны настроек', tplPick: '— выбрать шаблон —', tplName: 'Название шаблона', tplSave: '💾 Сохранить настройки', tplDel: '✖ Удалить',
  pause: '⏸ Пауза', resume: '▶ Продолжить', pausedPill: '⏸ Пауза',
  roster: '📋 Список класса', rosterHint: 'Каждое имя с новой строки. Ученики будут выбирать своё имя из списка.', rosterApply: 'Применить к комнате', rosterClear: 'Убрать список', rosterSaved: 'Мои классы', rosterName: 'Название класса (например, 5 А)', rosterSave: '💾 Сохранить класс', rosterOn: 'Класс: {n} чел.', rosterPick: '— выбери своё имя —', e11: 'Выбери своё имя из списка класса',
  cert: '🎓 Грамота', certTitle: 'ГРАМОТА', certText: 'Награждаются победители игры', certPrint: '🖨 Распечатать', certSign: 'Учитель: ____________',
  coinsWon: 'Монеты за раунд: +{n} · всего 🪙 {t}', teamWin: 'Победила команда', teamDraw: 'Ничья!'
});
Object.assign(T.en, {
  cat_fav: '⭐ Favourites', tpl: 'Setting templates', tplPick: '— choose a template —', tplName: 'Template name', tplSave: '💾 Save settings', tplDel: '✖ Delete',
  pause: '⏸ Pause', resume: '▶ Resume', pausedPill: '⏸ Paused',
  roster: '📋 Class list', rosterHint: 'One name per line. Students will pick their name from the list.', rosterApply: 'Apply to room', rosterClear: 'Remove list', rosterSaved: 'My classes', rosterName: 'Class name (for example, 5 A)', rosterSave: '💾 Save class', rosterOn: 'Class: {n} students', rosterPick: '— pick your name —', e11: 'Pick your name from the class list',
  cert: '🎓 Certificate', certTitle: 'CERTIFICATE', certText: 'Awarded to the winners of the game', certPrint: '🖨 Print', certSign: 'Teacher: ____________',
  coinsWon: 'Coins this round: +{n} · total 🪙 {t}', teamWin: 'Winning team', teamDraw: 'Draw!'
});
Object.assign(T.uz, {
  cat_fav: '⭐ Sevimlilar', tpl: 'Sozlama shablonlari', tplPick: '— shablonni tanlang —', tplName: 'Shablon nomi', tplSave: '💾 Sozlamalarni saqlash', tplDel: "✖ O'chirish",
  pause: '⏸ Pauza', resume: '▶ Davom etish', pausedPill: '⏸ Pauza',
  roster: "📋 Sinf ro'yxati", rosterHint: "Har bir ism yangi qatordan. O'quvchilar ismini ro'yxatdan tanlaydi.", rosterApply: "Xonaga qo'llash", rosterClear: "Ro'yxatni olib tashlash", rosterSaved: 'Mening sinflarim', rosterName: 'Sinf nomi (masalan, 5-A)', rosterSave: '💾 Sinfni saqlash', rosterOn: "Sinf: {n} o'quvchi", rosterPick: '— ismingni tanla —', e11: "Ismingni sinf ro'yxatidan tanla",
  cert: '🎓 Faxriy yorliq', certTitle: 'FAXRIY YORLIQ', certText: "O'yin g'oliblari taqdirlanadi", certPrint: '🖨 Chop etish', certSign: "O'qituvchi: ____________",
  coinsWon: 'Raund uchun tanga: +{n} · jami 🪙 {t}', teamWin: "G'olib jamoa", teamDraw: 'Durang!'
});

const readJson = (key, def) => { try { return JSON.parse(localStorage.getItem(key)) || def; } catch { return def; } };
const writeJson = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { } };

/* ---------- избранные игры ---------- */
function favorites() {
  const box = $('#modes'); if (!box) return;
  const favs = readJson('favModes', []).filter(m => MODE_ICO[m]);
  box.querySelectorAll('.favblock').forEach(x => x.remove());
  box.querySelectorAll('.mode').forEach(card => {
    const m = card.dataset.m;
    let star = card.querySelector('.fav');
    if (!star) { card.insertAdjacentHTML('beforeend', '<i class="fav">★</i>'); star = card.querySelector('.fav'); }
    star.classList.toggle('on', favs.includes(m));
    star.onclick = ev => {
      ev.stopPropagation();
      const list = readJson('favModes', []);
      writeJson('favModes', list.includes(m) ? list.filter(x => x !== m) : [...list, m]);
      favorites();
    };
  });
  if (!favs.length) return;
  const originals = favs.map(m => box.querySelector(`.mode[data-m="${m}"]`)).filter(Boolean);
  const frag = document.createDocumentFragment();
  const head = document.createElement('div'); head.className = 'cat favblock'; head.textContent = t('cat_fav'); frag.appendChild(head);
  for (const card of originals) {
    const copy = card.cloneNode(true); copy.classList.add('favblock');
    copy.onclick = () => card.click();
    copy.querySelector('.fav').onclick = ev => { ev.stopPropagation(); card.querySelector('.fav').click(); };
    frag.appendChild(copy);
  }
  box.insertBefore(frag, box.firstChild);
}

/* ---------- шаблоны настроек ---------- */
function templates() {
  const create = $('#bCreate'); if (!create || $('#tplSel')) return;
  create.parentElement.insertAdjacentHTML('beforebegin', `<label>${t('tpl')}</label><select id="tplSel"></select><input id="tplName" maxlength="30" placeholder="${esc(t('tplName'))}" style="margin-top:8px"><div class="row" style="margin-top:8px"><button class="sm" id="tplSave">${t('tplSave')}</button><button class="sm gray" id="tplDel">${t('tplDel')}</button></div>`);
  const fill = sel => { $('#tplSel').innerHTML = `<option value="">${t('tplPick')}</option>` + Object.keys(readJson('templates', {})).map(n => `<option>${esc(n)}</option>`).join(''); $('#tplSel').value = sel || ''; };
  fill();
  $('#tplSel').onchange = () => { const n = $('#tplSel').value, s = readJson('templates', {})[n]; if (s) { setForm(s); $('#tplName').value = n; } };
  $('#tplSave').onclick = () => {
    const f = getForm(), n = $('#tplName').value.trim() || t(f.mode + '_n');
    const all = readJson('templates', {}); all[n] = f; writeJson('templates', all); fill(n);
  };
  $('#tplDel').onclick = () => { const n = $('#tplSel').value; if (!n) return; const all = readJson('templates', {}); delete all[n]; writeJson('templates', all); fill(); $('#tplName').value = ''; };
}
const morePanel = adminPanel;
adminPanel = async function () { await morePanel(); templates(); favorites(); };

/* ---------- пауза, список класса, грамота ---------- */
function rosterOpen() {
  const m = document.createElement('div'); m.className = 'modal';
  const classes = () => readJson('classes', {});
  m.innerHTML = `<div class="card"><h3>${t('roster')}</h3><p class="muted">${t('rosterHint')}</p>
    <label>${t('rosterSaved')}</label><select id="rsSel"></select>
    <textarea id="rsText" style="min-height:200px;margin-top:8px">${esc((S.roster || []).join('\n'))}</textarea>
    <input id="rsName" maxlength="30" placeholder="${esc(t('rosterName'))}" style="margin-top:8px">
    <div class="row" style="margin-top:12px"><button class="lime" id="rsApply">${t('rosterApply')}</button><button class="sm" id="rsSave">${t('rosterSave')}</button><button class="sm gray" id="rsClear">${t('rosterClear')}</button><button class="sm pink" id="rsX">${t('close')}</button></div><div class="err" id="rsErr"></div></div>`;
  document.body.appendChild(m);
  const q = id => m.querySelector(id);
  const fill = sel => { q('#rsSel').innerHTML = '<option value="">—</option>' + Object.keys(classes()).map(n => `<option>${esc(n)}</option>`).join(''); q('#rsSel').value = sel || ''; };
  fill();
  q('#rsSel').onchange = () => { const n = q('#rsSel').value; if (n) { q('#rsText').value = classes()[n]; q('#rsName').value = n; } };
  q('#rsSave').onclick = () => { const n = q('#rsName').value.trim(); if (!n) { q('#rsName').focus(); return; } const all = classes(); all[n] = q('#rsText').value; writeJson('classes', all); fill(n); };
  const send = async names => { try { await A('/api/setroster', { names }); m.remove(); } catch (e) { q('#rsErr').textContent = e.message; } };
  q('#rsApply').onclick = () => send(q('#rsText').value.split('\n').map(x => x.trim()).filter(Boolean));
  q('#rsClear').onclick = () => send([]);
  q('#rsX').onclick = () => m.remove();
}
function certOpen() {
  const order = [...S.players].filter(p => p.place && (p.score > 0 || p.progress > 0)).sort((a, b) => a.place - b.place).slice(0, 3);
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:100%">
    <div class="cert"><div style="font-size:60px">🏆</div><h1>${t('certTitle')}</h1><div style="font-size:20px">${t('certText')} «${esc(t(S.settings.mode + '_n'))}»</div>
    <ol>${order.map((p, i) => `<li>${['🥇', '🥈', '🥉'][i]} ${esc(p.name)} — ${resultCell(p)}</li>`).join('')}</ol>
    <div style="display:flex;justify-content:space-between;margin-top:30px;font-size:17px"><span>${new Date().toLocaleDateString()}</span><span>${t('certSign')}</span></div></div>
    <div class="row"><button class="lime" id="ctPrint">${t('certPrint')}</button><button class="pink" id="ctX">${t('close')}</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector('#ctPrint').onclick = () => window.print();
  m.querySelector('#ctX').onclick = () => m.remove();
}
const moreAdminSnap = adminSnap;
adminSnap = function () {
  moreAdminSnap();
  const row = $('#xCtl'); if (!row) return;
  if (!$('#bPause')) row.insertAdjacentHTML('beforeend', `<button class="sm pink" id="bPause" onclick="aDo('pause')"></button><button class="sm gray" id="bRoster" onclick="rosterOpen()"></button><button class="sm lime" id="bCert" onclick="certOpen()">${t('cert')}</button>`);
  const pause = $('#bPause'), roster = $('#bRoster'), cert = $('#bCert');
  pause.style.display = S.state === 'playing' ? '' : 'none';
  const label = S.paused ? t('resume') : t('pause'); if (pause.textContent !== label) pause.textContent = label;
  const rl = S.roster ? t('rosterOn', { n: S.roster.length }) : t('roster'); if (roster.textContent !== rl) roster.textContent = rl;
  cert.style.display = S.state === 'finished' && S.players.some(p => p.place && (p.score > 0 || p.progress > 0)) ? '' : 'none';
};

/* ---------- учитель играет сам (только «Башня») ---------- */
Object.assign(T.ru, { playSelf: '🕹 Играть самому', teacherName: 'Учитель', playHere: 'Открыть игру' });
Object.assign(T.en, { playSelf: '🕹 Play myself', teacherName: 'Teacher', playHere: 'Open the game' });
Object.assign(T.uz, { playSelf: "🕹 O'zim o'ynayman", teacherName: "O'qituvchi", playHere: "O'yinni ochish" });
async function playSelf() {
  const win = window.open('about:blank', '_blank');         // открываем сразу, иначе браузер заблокирует окно
  try {
    if (S.state !== 'playing') await A('/api/config', { settings: getForm() });
    const r = await A('/api/teacherjoin', { name: t('teacherName') });
    const url = location.origin + '/#play=' + acode + '.' + r.id;
    if (win) win.location = url;
    $('#aErr').innerHTML = `<a href="${url}" target="_blank" style="color:var(--cyan)">${t(win ? 'playAgainLink' : 'playHere')}</a>`;
  } catch (e) { if (win) win.close(); $('#aErr').textContent = e.message; }
}
const playSnap = adminSnap;
adminSnap = function () {
  playSnap();
  const row = $('#xCtl'); if (!row) return;
  if (!$('#bSelf')) row.insertAdjacentHTML('afterbegin', `<button class="lime" id="bSelf" onclick="playSelf()">${t('playSelf')}</button>`);
  const chosen = document.querySelector('#modes .mode.on'), mode = S.state === 'lobby' && chosen ? chosen.dataset.m : S.settings.mode;
  $('#bSelf').style.display = ['team', 'duo', 'duel'].includes(mode) ? 'none' : '';      // играть самому можно почти везде
};
async function teacherEnter() {
  const m = location.hash.match(/^#play=(\d{4})\.([a-z0-9]+)$/);
  if (!m || IS_ADMIN) return;
  history.replaceState(null, '', location.pathname);
  try {
    const r = await api('/api/join', { code: m[1], id: m[2] });
    me = { id: r.id, code: m[1], name: r.name, emoji: r.emoji };
    sessionStorage.setItem('me', JSON.stringify(me));
    view = ''; enterRoom();
  } catch (e) { joinScreen(e.message); }
}
teacherEnter();
window.addEventListener('hashchange', teacherEnter);   // ссылка открыта в уже открытой вкладке

/* ---------- все персонажи: выбор при входе и в лобби ---------- */
const picked = () => { try { return Math.min(SUPER - 1, +localStorage.getItem('twskin') || 0); } catch { return 0; } };
const avatarGrid = () => `<div class="avagrid">${Array.from({ length: SUPER }, (_, i) => `<button type="button" class="avabtn ${i === picked() ? 'on' : ''}" data-ava="${i}">${avatarImg(i)}</button>`).join('')}</div>`;
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-ava]'); if (!b) return;
  try { localStorage.setItem('twskin', b.dataset.ava); } catch { }
  document.querySelectorAll('[data-ava]').forEach(x => x.classList.toggle('on', x.dataset.ava === b.dataset.ava));
  beep(700, .05, 'triangle', .04);
  if (me && me.code && view === 'lobby') api('/api/skin', { code: me.code, id: me.id, skin: +b.dataset.ava }).catch(() => { });
});
// на входе героя не выбирают (игра ещё неизвестна): выбор есть только в ожидании «Башни»
function joinHeroes() { const box = $('#avas'); if (!box) return; if (box.previousElementSibling && box.previousElementSibling.tagName === 'LABEL') box.previousElementSibling.remove(); box.remove(); }
const heroJoin = joinScreen;
joinScreen = function (msg) { heroJoin(msg); joinHeroes(); };
if (!IS_ADMIN && view === 'join') joinHeroes();
const heroLobby = renderLobby;
renderLobby = function () {
  heroLobby();
  const card = $('#root .card');
  if (card && S.settings.mode === 'tower' && !(myRowSafe() || {}).god) card.insertAdjacentHTML('beforeend', `<h3 style="margin-top:14px">${t('avatar')}</h3>${avatarGrid()}`);
};
const myRowSafe = () => S && me && S.players.find(p => p.id === me.id);

/* учитель сам запускает игру со своего экрана (нужен PIN) */
Object.assign(T.ru, { tStart: '▶ Начать игру', tAgain: '▶ Играть ещё раз' });
Object.assign(T.en, { tStart: '▶ Start the game', tAgain: '▶ Play again' });
Object.assign(T.uz, { tStart: "▶ O'yinni boshlash", tAgain: "▶ Yana o'ynash" });
async function teacherStart() {
  const code = me.code, pn = sessionStorage.getItem('pin') || prompt(t('pin'));
  if (!pn) return;
  try { await api('/api/start', { code }, pn); sessionStorage.setItem('pin', pn); }
  catch (e) { sessionStorage.removeItem('pin'); alert(e.message); }
}
function teacherStartButton(label) {
  const card = $('#root .card');
  if (!card || !(myRowSafe() || {}).god || card.querySelector('#bTeacherStart')) return;
  card.insertAdjacentHTML('afterbegin', `<div style="text-align:center;margin-bottom:14px"><button class="lime" id="bTeacherStart" onclick="teacherStart()" style="font-size:22px;padding:14px 34px">${t(label)}</button></div>`);
}
const startLobby = renderLobby;
renderLobby = function () {
  startLobby();
  teacherStartButton('tStart');
  if ((myRowSafe() || {}).god) $('#root .card .pill.y')?.remove();
};
const startResults = renderResults;
renderResults = function () { startResults(); teacherStartButton('tAgain'); };

const apiHero = api;
api = function (path, body, pin) {
  if (path === '/api/join' || path === '/api/solo') body = Object.assign({ skin: picked(), plant: typeof myPlant === 'function' ? myPlant() : 'pea' }, body);
  return apiHero(path, body, pin);
};
// вместо значка-машинки везде показываем самого персонажа
function dress() {
  if (!S || S._dressed) return;
  S._dressed = true;
  if (S.settings.mode !== 'tower') {                       // в других играх персонажей «Башни» нет
    const own = myRowSafe();
    if (own && me) me.emoji = own.emoji;
    return;
  }
  for (const q of S.players) if (q.skin !== null && q.skin !== undefined) q.emoji = avatarImg(q.skin);
  const mine = myRowSafe();
  if (mine && mine.skin !== null) me.emoji = mine.emoji;
}
const dressSnap = onSnap;
onSnap = function () { dress(); dressSnap(); };
const dressAdmin = adminSnap;
adminSnap = function () { dress(); dressAdmin(); };

/* ---------- ученик выбирает имя из списка класса ---------- */
async function rosterJoin() {
  const code = $('#jc'), name = $('#jn'); if (!code || !name) return;
  let sel = $('#jr');
  let data = { names: [], taken: [] };
  if (/^\d{4}$/.test(code.value.trim())) { try { data = await (await fetch('/api/roster?code=' + code.value.trim())).json(); } catch { } }
  if (!data.names || !data.names.length) { if (sel) { sel.remove(); name.style.display = ''; } return; }
  if (!sel) { name.insertAdjacentHTML('beforebegin', '<select id="jr"></select>'); sel = $('#jr'); }
  name.style.display = 'none';
  const taken = new Set((data.taken || []).map(x => x.toLowerCase()));
  const keep = data.names.includes(name.value) ? name.value : '';
  sel.innerHTML = `<option value="">${t('rosterPick')}</option>` + data.names.map(n => `<option value="${esc(n)}">${esc(n)}${taken.has(n.toLowerCase()) ? ' ✓' : ''}</option>`).join('');
  sel.value = keep; name.value = keep;
  sel.onchange = () => { name.value = sel.value; };
}
function watchCode() {
  const code = $('#jc'); if (!code || code._watched) return;
  code._watched = true;
  code.addEventListener('input', rosterJoin);
  rosterJoin();
}
const moreJoin = joinScreen;
joinScreen = function (msg) { moreJoin(msg); watchCode(); };
if (!IS_ADMIN && view === 'join') watchCode();

/* ---------- итоги: монеты и команды ---------- */
const moreResults = renderResults;
renderResults = function () {
  moreResults();
  const mine = S.players.find(p => p.id === me.id), box = $('#lbBox');
  if (!mine || !box) return;
  box.insertAdjacentHTML('beforebegin', `<p style="text-align:center;font-weight:800;color:var(--yel)">${t('coinsWon', { n: mine.coinsWon || 0, t: mine.coins || 0 })}</p>`);
  if (S.settings.mode === 'tower' && S.result && S.result.teams) {
    const r = S.result;
    box.insertAdjacentHTML('beforebegin', `<h3 style="text-align:center">${r.winner < 0 ? t('teamDraw') : t('teamWin') + ': ' + t(r.winner ? 'twBlue' : 'twRed')} · 🔴 ${r.teams[0]} м — 🔵 ${r.teams[1]} м</h3>`);
  }
};

/* ---------- удаление комнат ---------- */
Object.assign(T.ru, { delRoom: '🗑 Удалить', delAll: '🗑 Удалить все комнаты', delOne: 'Удалить комнату {n}? Все, кто в ней, выйдут из игры.', delAllQ: 'Удалить все комнаты ({n})? Все ученики выйдут из игры.', allRooms: '📋 Все комнаты' });
Object.assign(T.en, { delRoom: '🗑 Delete', delAll: '🗑 Delete all rooms', delOne: 'Delete room {n}? Everyone in it will leave the game.', delAllQ: 'Delete all rooms ({n})? All students will leave the game.', allRooms: '📋 All rooms' });
Object.assign(T.uz, { delRoom: "🗑 O'chirish", delAll: "🗑 Barcha xonalarni o'chirish", delOne: "{n} xonasi o'chirilsinmi? Undagilar o'yindan chiqadi.", delAllQ: "Barcha xonalar ({n}) o'chirilsinmi? Hamma o'quvchilar o'yindan chiqadi.", allRooms: '📋 Barcha xonalar' });
const roomsBase = rightList;
rightList = async function () {
  await roomsBase();
  const box = $('#right'); if (!box || acode) return;
  const rows = [...box.querySelectorAll('.row')];
  if (!rows.length) return;
  for (const row of rows) {
    const code = (row.querySelector('.pill').textContent.match(/\d{4}/) || [])[0];
    if (code) row.insertAdjacentHTML('beforeend', `<button class="sm pink" data-delroom="${code}">${t('delRoom')}</button>`);
  }
  box.insertAdjacentHTML('beforeend', `<div style="margin-top:14px"><button class="sm gray" data-delroom="all">${t('delAll')}</button></div>`);
};
// вернуться к списку, не закрывая комнату
function showRooms() {
  if (aes) aes.close();
  acode = ''; sessionStorage.removeItem('acode');
  pendingForm = getForm();
  adminPanel();
}
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-delroom]'); if (!b || !IS_ADMIN) return;
  const codes = b.dataset.delroom === 'all' ? [...document.querySelectorAll('[data-delroom]')].map(x => x.dataset.delroom).filter(x => x !== 'all') : [b.dataset.delroom];
  if (!confirm(b.dataset.delroom === 'all' ? t('delAllQ', { n: codes.length }) : t('delOne', { n: codes[0] }))) return;
  for (const code of codes) try { await api('/api/close', { code }, pin); } catch { }
  rightList();
});
const roomsSnap = adminSnap;
adminSnap = function () {
  roomsSnap();
  const row = $('#xCtl'); if (row && !$('#bRooms')) row.insertAdjacentHTML('beforeend', `<button class="sm gray" id="bRooms" onclick="showRooms()">${t('allRooms')}</button>`);
};

/* ---------- учитель присоединяется к идущей игре ---------- */
Object.assign(T.ru, { joinRunning: '🕹 Присоединиться к игре', playAgainLink: 'Вкладка с игрой не видна? Нажмите здесь', iTeacher: '👑 Я учитель — войти в игру', teachPin: 'PIN учителя', teachGo: 'Войти как учитель', teachCode: 'Сначала напишите код комнаты' });
Object.assign(T.en, { joinRunning: '🕹 Join the game', playAgainLink: 'Cannot see the game tab? Click here', iTeacher: '👑 I am the teacher — join', teachPin: 'Teacher PIN', teachGo: 'Join as teacher', teachCode: 'Type the room code first' });
Object.assign(T.uz, { joinRunning: "🕹 O'yinga qo'shilish", playAgainLink: "O'yin oynasi ko'rinmayaptimi? Shu yerni bosing", iTeacher: "👑 Men o'qituvchiman — kirish", teachPin: "O'qituvchi PIN kodi", teachGo: "O'qituvchi bo'lib kirish", teachCode: 'Avval xona kodini yozing' });
const lateSnap = adminSnap;
adminSnap = function () {
  lateSnap();
  const b = $('#bSelf'); if (!b) return;
  const label = t(S.state === 'playing' ? 'joinRunning' : 'playSelf');
  if (b.textContent !== label) b.textContent = label;
};
// вход с ученической страницы: код комнаты и PIN, работает и во время раунда
function teacherDoor() {
  const card = $('#jc') && $('#jc').closest('.card');
  if (!card || card.querySelector('#teachBox')) return;
  card.insertAdjacentHTML('beforeend', `<div id="teachBox" style="margin-top:14px;text-align:center"><button type="button" class="sm gray" id="teachOpen">${t('iTeacher')}</button>
    <div id="teachForm" style="display:none;margin-top:8px"><input id="teachPin" type="password" placeholder="${t('teachPin')}" autocomplete="off"><button type="button" class="lime" id="teachGo" style="margin-top:8px">${t('teachGo')}</button></div><div class="err" id="teachErr"></div></div>`);
  const go = async () => {
    const code = $('#jc').value.trim(), pn = $('#teachPin').value;
    if (!/^\d{4}$/.test(code)) { $('#teachErr').textContent = t('teachCode'); return; }
    try {
      const r = await api('/api/teacherjoin', { code, name: t('teacherName') }, pn);
      sessionStorage.setItem('pin', pn);
      location.hash = 'play=' + code + '.' + r.id;
    } catch (e) { $('#teachErr').textContent = e.message; }
  };
  $('#teachOpen').onclick = () => { $('#teachForm').style.display = ''; $('#teachPin').focus(); };
  $('#teachGo').onclick = go;
  $('#teachPin').onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') go(); };
}
const doorJoin = joinScreen;
joinScreen = function (msg) { doorJoin(msg); teacherDoor(); };
if (!IS_ADMIN && view === 'join') teacherDoor();

/* ---------- минус за ошибки ---------- */
Object.assign(T.ru, { errPen: '➖ Минус очков за одну ошибку', errNone: 'Не вычитать', errLine: 'Ошибок: {n}, вычтено очков: {m}' });
Object.assign(T.en, { errPen: '➖ Points taken per mistake', errNone: 'Do not subtract', errLine: 'Mistakes: {n}, points taken: {m}' });
Object.assign(T.uz, { errPen: '➖ Bitta xato uchun ayiriladigan ochko', errNone: 'Ayirilmasin', errLine: 'Xatolar: {n}, ayirilgan ochko: {m}' });
function penaltyField() {
  const dur = $('#fDur'); if (!dur || $('#fErrPen')) return;
  dur.parentElement.querySelector('#fCustom').insertAdjacentHTML('beforebegin', `<label>${t('errPen')}</label><select id="fErrPen">${[0, 1, 2, 5, 10].map(v => `<option value="${v}" ${v === 2 ? 'selected' : ''}>${v ? '−' + v : t('errNone')}</option>`).join('')}</select>`);
  const get = window.getForm, set = window.setForm;
  window.getForm = () => Object.assign(get(), { errPen: +$('#fErrPen').value });
  window.setForm = s => { set(s); $('#fErrPen').value = s.errPen ?? 2; };
}
const penPanel = adminPanel;
adminPanel = async function () { await penPanel(); penaltyField(); };
// в результатах видно, сколько и за что вычтено
const penCell = resultCell;
resultCell = function (p) { return penCell(p) + (p.penalty ? ` <small style="color:#ff7a8a;font-weight:800" title="${esc(t('errLine', { n: p.err, m: p.penalty }))}">−${p.penalty}</small>` : ''); };
const penResults = renderResults;
renderResults = function () {
  penResults();
  const mine = myRowSafe(), card = $('#root .card');
  if (mine && mine.err && card) card.querySelector('table').parentElement.insertAdjacentHTML('beforebegin', `<p style="text-align:center;color:#ff9aa8;font-weight:800">${t('errLine', { n: mine.err, m: mine.penalty })}</p>`);
};

/* ---------- темп игры: для всех игр, где что-то движется или исчезает ---------- */
Object.assign(T.ru, { memTime: '⏳ Темп игры (и время на запоминание)', mem1: 'Быстрый', mem15: 'Спокойный', mem2: 'Медленный', mem3: 'Очень медленный' });
Object.assign(T.en, { memTime: '⏳ Game pace (and time to memorise)', mem1: 'Fast', mem15: 'Calm', mem2: 'Slow', mem3: 'Very slow' });
Object.assign(T.uz, { memTime: "⏳ O'yin sur'ati (va eslab qolish vaqti)", mem1: 'Tez', mem15: 'Sokin', mem2: 'Sekin', mem3: 'Juda sekin' });
function memField() {
  const pen = $('#fErrPen'); if (!pen || $('#memBox')) return;
  pen.insertAdjacentHTML('afterend', `<div id="memBox"><label>${t('memTime')}</label><select id="fMem">${[[1, 'mem1'], [1.5, 'mem15'], [2, 'mem2'], [3, 'mem3']].map(([v, k]) => `<option value="${v}" ${v === 2 ? 'selected' : ''}>${t(k)}</option>`).join('')}</select></div>`);
  const show = () => { $('#memBox').style.display = document.querySelector('#modes .mode.on[data-m="tower"]') ? 'none' : ''; };
  document.querySelectorAll('#modes .mode').forEach(x => x.addEventListener('click', show));
  const get = window.getForm, set = window.setForm;
  window.getForm = () => Object.assign(get(), { memTime: +$('#fMem').value });
  window.setForm = s => { set(s); $('#fMem').value = s.memTime || 2; show(); };
  show();
}
const memPanel = adminPanel;
adminPanel = async function () { await memPanel(); memField(); };

/* ---------- «Растения против зомби»: выбор растения в ожидании ---------- */
const myPlant = () => { try { return localStorage.getItem('plant') || 'pea'; } catch { return 'pea'; } };
const plantLobby = renderLobby;
renderLobby = function () {
  plantLobby();
  if (S.settings.mode !== 'plants' || IS_ADMIN) return;
  const card = $('#root .card'); if (!card) return;
  const mineP = myRowSafe(), cur = (mineP && mineP.plant) || myPlant();
  card.insertAdjacentHTML('beforeend', `<h3 style="margin-top:14px">${t('pzChoose')}</h3><div class="pz-pick">${Object.keys(PZ.PLANTS).map(id => `<div class="pz-card ${id === cur ? 'on' : ''}" data-plant="${id}"><img src="${PZ.icon(id)}" alt=""><b>${esc(t('pl_' + id))}</b><small>${esc(t('pl_' + id + '_d'))}</small></div>`).join('')}</div>`);
};
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-plant]'); if (!b || IS_ADMIN || !me) return;
  try { localStorage.setItem('plant', b.dataset.plant); } catch { }
  document.querySelectorAll('[data-plant]').forEach(x => x.classList.toggle('on', x === b));
  beep(700, .05, 'triangle', .04);
  api('/api/plant', { code: me.code, id: me.id, plant: b.dataset.plant }).catch(() => { });
});

// «Растения против зомби» по умолчанию идёт 3 минуты
const plantsPanel = adminPanel;
adminPanel = async function () {
  await plantsPanel();
  document.querySelectorAll('#modes .mode').forEach(x => x.addEventListener('click', () => { if (x.dataset.m === 'plants' && $('#fDur')) $('#fDur').value = '180'; }));
};

// кнопка «Играть самому» меняется сразу при выборе игры
const selfPanel = adminPanel;
adminPanel = async function () {
  await selfPanel();
  document.querySelectorAll('#modes .mode').forEach(x => x.addEventListener('click', () => {
    const b = $('#bSelf'); if (b) b.style.display = ['team', 'duo', 'duel'].includes(x.dataset.m) ? 'none' : '';
  }));
};

/* ---------- итоги урока, резервная копия, смена PIN ---------- */
Object.assign(T.ru, { lesBtn: '📊 Итоги урока', bakBtn: '💾 Копия данных', pinBtn: '🔑 Сменить PIN', lesTitle: 'Итоги урока', lesToday: 'Сегодня', lesAll: 'За всё время', lesName: 'Ученик', lesRounds: 'Раундов', lesPts: 'Очки', lesErr: 'Ошибок', lesAcc: 'Точность', lesHard: 'Трудные буквы класса', lesList: 'Раунды', lesCsv: '⬇ Скачать таблицу', lesClear: 'Очистить журнал', lesEmpty: 'Пока нет сыгранных раундов', bakDone: 'Копия сохранена в папке backups: {f}', pinNew: 'Новый PIN (4–16 букв или цифр)', pinDone: 'PIN изменён. Входите с новым PIN.', pinWarn: '⚠ Стоит стандартный PIN 1234. Смените его кнопкой «Сменить PIN».', lesClearQ: 'Очистить журнал уроков?' });
Object.assign(T.en, { lesBtn: '📊 Lesson summary', bakBtn: '💾 Back up data', pinBtn: '🔑 Change PIN', lesTitle: 'Lesson summary', lesToday: 'Today', lesAll: 'All time', lesName: 'Student', lesRounds: 'Rounds', lesPts: 'Points', lesErr: 'Mistakes', lesAcc: 'Accuracy', lesHard: 'Hardest letters of the class', lesList: 'Rounds', lesCsv: '⬇ Download table', lesClear: 'Clear log', lesEmpty: 'No rounds played yet', bakDone: 'Backup saved in the backups folder: {f}', pinNew: 'New PIN (4–16 letters or digits)', pinDone: 'PIN changed. Use the new PIN to sign in.', pinWarn: '⚠ The default PIN 1234 is set. Change it with the “Change PIN” button.', lesClearQ: 'Clear the lesson log?' });
Object.assign(T.uz, { lesBtn: '📊 Dars yakunlari', bakBtn: "💾 Nusxa saqlash", pinBtn: "🔑 PIN ni o'zgartirish", lesTitle: 'Dars yakunlari', lesToday: 'Bugun', lesAll: 'Hamma vaqt', lesName: "O'quvchi", lesRounds: 'Raundlar', lesPts: 'Ochko', lesErr: 'Xatolar', lesAcc: 'Aniqlik', lesHard: 'Sinfning qiyin harflari', lesList: 'Raundlar', lesCsv: '⬇ Jadvalni yuklash', lesClear: 'Jurnalni tozalash', lesEmpty: "Hali o'ynalgan raund yo'q", bakDone: 'Nusxa backups papkasida saqlandi: {f}', pinNew: 'Yangi PIN (4–16 harf yoki raqam)', pinDone: "PIN o'zgardi. Yangi PIN bilan kiring.", pinWarn: "⚠ Standart PIN 1234 turibdi. «PIN ni o'zgartirish» tugmasi bilan o'zgartiring.", lesClearQ: 'Dars jurnali tozalansinmi?' });
function lessonModal(list) {
  const day0 = new Date(); day0.setHours(0, 0, 0, 0);
  const build = rows => {
    const by = {}, miss = {};
    for (const r of rows) for (const p of r.players) {
      const o = by[p.name] || (by[p.name] = { n: 0, pts: 0, err: 0, acc: 0, accN: 0 });
      o.n++; o.pts += p.score; o.err += p.err; if (p.acc != null) { o.acc += p.acc; o.accN++; }
      for (const [ch, v] of Object.entries(p.miss || {})) miss[ch] = (miss[ch] || 0) + v;
    }
    const names = Object.entries(by).sort((a, b) => b[1].pts - a[1].pts);
    const hard = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 10);
    return `<table><tr><th>${t('lesName')}</th><th>${t('lesRounds')}</th><th>${t('lesPts')}</th><th>${t('lesErr')}</th><th>${t('lesAcc')}</th></tr>${names.map(([n, o]) => `<tr><td>${esc(n)}</td><td>${o.n}</td><td><b>${o.pts}</b></td><td>${o.err}</td><td>${o.accN ? Math.round(o.acc / o.accN) + '%' : '-'}</td></tr>`).join('')}</table>`
      + (hard.length ? `<p class="muted" style="margin-top:10px">${t('lesHard')}: ${hard.map(([c, v]) => `<b style="color:var(--yel)">${esc(c)}</b> ×${v}`).join(' &nbsp; ')}</p>` : '');
  };
  const today = list.filter(r => r.t >= day0.getTime());
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card" style="max-width:860px;width:100%;max-height:92vh;overflow:auto"><div class="row" style="justify-content:space-between"><h3>${t('lesTitle')}</h3><button class="sm gray" id="lesX">✖</button></div>
    ${list.length ? `<h4>${t('lesToday')}</h4>${today.length ? build(today) : `<p class="muted">${t('lesEmpty')}</p>`}<h4 style="margin-top:14px">${t('lesAll')}</h4>${build(list)}
    <h4 style="margin-top:14px">${t('lesList')}</h4><table><tr><th></th><th>${t('lesName')}</th><th>${t('lesPts')}</th><th>${t('lesErr')}</th></tr>${[...list].reverse().slice(0, 40).map(r => `<tr class="grp"><td colspan="4"><b>${new Date(r.t).toLocaleString()}</b> · ${esc((MODE_ICO[r.mode] || '') + ' ' + t(r.mode + '_n'))}</td></tr>${r.players.sort((a, b) => b.score - a.score).map(p => `<tr><td>${p.place || ''}</td><td>${esc(p.name)}</td><td>${p.score}${p.penalty ? ` <small style="color:#ff7a8a">−${p.penalty}</small>` : ''}</td><td>${p.err}</td></tr>`).join('')}`).join('')}</table>` : `<p class="muted">${t('lesEmpty')}</p>`}
    <div class="row" style="margin-top:14px"><button class="lime" id="lesCsv" ${list.length ? '' : 'disabled'}>${t('lesCsv')}</button><button class="sm gray" id="lesClr">${t('lesClear')}</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector('#lesX').onclick = () => m.remove();
  m.querySelector('#lesCsv').onclick = () => {
    const q = v => '"' + String(v).replace(/"/g, '""') + '"', rows = [['Date', 'Game', 'Place', 'Name', 'Points', 'Mistakes', 'Penalty', 'WPM', 'Accuracy'].map(q).join(',')];
    for (const r of list) for (const p of r.players) rows.push([new Date(r.t).toLocaleString(), r.mode, p.place, p.name, p.score, p.err, p.penalty, p.wpm, p.acc].map(q).join(','));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.join('\r\n')], { type: 'text/csv' })); a.download = 'lessons.csv'; a.click();
  };
  m.querySelector('#lesClr').onclick = async () => { if (confirm(t('lesClearQ'))) { await api('/api/lessons/clear', {}, pin); m.remove(); } };
}
async function lessonOpen() { try { const r = await api('/api/lessons', {}, pin); lessonModal(r.lessons || []); } catch (e) { alert(e.message); } }
async function backupNow() { try { const r = await api('/api/backup', {}, pin); alert(t('bakDone', { f: r.file || '' })); } catch (e) { alert(e.message); } }
async function changePin() {
  const np = prompt(t('pinNew')); if (!np) return;
  try { await api('/api/setpin', { pin: np }, pin); pin = np; sessionStorage.setItem('pin', np); alert(t('pinDone')); const w = $('#pinWarn'); if (w) w.remove(); } catch (e) { alert(e.message); }
}
const toolsPanel = adminPanel;
adminPanel = async function () {
  await toolsPanel();
  const head = $('#lbCard .row .row'); if (!head || $('#lesBtn')) return;
  head.insertAdjacentHTML('afterbegin', `<button class="sm" id="lesBtn" onclick="lessonOpen()">${t('lesBtn')}</button><button class="sm gray" onclick="backupNow()">${t('bakBtn')}</button><button class="sm gray" onclick="changePin()">${t('pinBtn')}</button>`);
  try { const r = await api('/api/login', {}, pin); if (r.defaultPin && !$('#pinWarn')) $('#lbCard').insertAdjacentHTML('beforebegin', `<div id="pinWarn" class="card" style="margin-top:14px;border-color:#ffb300;color:#ffe27a;font-weight:800">${t('pinWarn')}</div>`); } catch { }
};

/* ---------- подсказка слабым ---------- */
Object.assign(T.ru, { hintNext: 'Следующая буква', hintsOn: '💡 Подсказка после 3 ошибок подряд', hintYes: 'Включена', hintNo: 'Выключена' });
Object.assign(T.en, { hintNext: 'Next letter', hintsOn: '💡 Hint after 3 mistakes in a row', hintYes: 'On', hintNo: 'Off' });
Object.assign(T.uz, { hintNext: 'Keyingi harf', hintsOn: "💡 Ketma-ket 3 xatodan keyin maslahat", hintYes: 'Yoqilgan', hintNo: "O'chirilgan" });
function hintField() {
  const pen = $('#fErrPen'); if (!pen || $('#fHints')) return;
  pen.insertAdjacentHTML('afterend', `<label>${t('hintsOn')}</label><select id="fHints"><option value="on">${t('hintYes')}</option><option value="off">${t('hintNo')}</option></select>`);
  const get = window.getForm, set = window.setForm;
  window.getForm = () => Object.assign(get(), { hints: $('#fHints').value });
  window.setForm = s => { set(s); $('#fHints').value = s.hints || 'on'; };
}
const hintPanel = adminPanel;
adminPanel = async function () { await hintPanel(); hintField(); };

/* ---------- ученик-помощник ---------- */
Object.assign(T.ru, { helperOn: '⭐ Назначить помощником', helperOff: '⭐ Снять помощника', hStart: '▶ Старт', hStop: '⏹ Стоп', hPause: '⏸ Пауза', hLabel: 'Ты помощник учителя' });
Object.assign(T.en, { helperOn: '⭐ Make helper', helperOff: '⭐ Remove helper', hStart: '▶ Start', hStop: '⏹ Stop', hPause: '⏸ Pause', hLabel: "You are the teacher's helper" });
Object.assign(T.uz, { helperOn: "⭐ Yordamchi qilish", helperOff: "⭐ Yordamchilikdan olish", hStart: '▶ Boshlash', hStop: "⏹ To'xtatish", hPause: '⏸ Pauza', hLabel: "Sen o'qituvchining yordamchisisan" });
async function helperToggle(id) { try { await A('/api/helper', { id }); } catch (e) { $('#aErr').textContent = e.message; } }
const helperAdmin = adminSnap;
adminSnap = function () {
  helperAdmin();
  // звёздочка рядом с кнопкой «выгнать»
  document.querySelectorAll('#aTable button[onclick^="kick("]').forEach(b => {
    if (b.previousElementSibling && b.previousElementSibling.dataset && b.previousElementSibling.dataset.helper) return;
    const id = (b.getAttribute('onclick').match(/'([^']+)'/) || [])[1], p = S.players.find(x => x.id === id);
    if (!p || p.god || p.bot) return;
    b.insertAdjacentHTML('beforebegin', `<button class="sm ${p.helper ? 'lime' : 'gray'}" data-helper="1" title="${esc(t(p.helper ? 'helperOff' : 'helperOn'))}" onclick="helperToggle('${id}')">⭐</button>`);
  });
};
// у помощника на экране появляются кнопки управления
setInterval(() => {
  if (IS_ADMIN || !S || !me) return;
  const mine = S.players.find(p => p.id === me.id), bar = $('#helpBar');
  if (!mine || !mine.helper) { if (bar) bar.remove(); return; }
  const playing = S.state === 'playing', key = S.state + ':' + S.paused + ':' + LANG;
  let el = bar; if (!el) { el = document.createElement('div'); el.id = 'helpBar'; document.body.appendChild(el); }
  if (el._k === key) return; el._k = key;
  el.innerHTML = `<small>${t('hLabel')}</small>` + (playing ? `<button class="sm pink" data-hc="stop">${t('hStop')}</button><button class="sm gray" data-hc="pause">${t('hPause')}</button>` : `<button class="sm lime" data-hc="start">${t('hStart')}</button>`);
}, 500);
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-hc]'); if (!b || !me) return;
  try { await api('/api/hcmd', { code: me.code, id: me.id, cmd: b.dataset.hc }); } catch (e) { alert(e.message); }
  b.blur();
});

/* ---------- слова из файла ---------- */
Object.assign(T.ru, { fileWords: '📄 Загрузить слова из файла (.txt, .csv)', fileDone: 'Загружено слов: {n}' });
Object.assign(T.en, { fileWords: '📄 Load words from a file (.txt, .csv)', fileDone: 'Words loaded: {n}' });
Object.assign(T.uz, { fileWords: "📄 So'zlarni fayldan yuklash (.txt, .csv)", fileDone: "Yuklangan so'zlar: {n}" });
function fileField() {
  const ta = $('#fCustom'); if (!ta || $('#fFile')) return;
  ta.insertAdjacentHTML('afterend', `<label class="fileBtn gray sm" style="display:inline-block;margin-top:6px;cursor:pointer">${t('fileWords')}<input type="file" id="fFile" accept=".txt,.csv,text/plain" style="display:none"></label><div class="muted" id="fFileInfo" style="font-size:13px"></div>`);
  $('#fFile').onchange = ev => {
    const f = ev.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      const text = String(rd.result).replace(/^\ufeff/, '').split(/[\r\n,;\t]+/).map(x => x.trim()).filter(Boolean).join(' ').slice(0, 3000);
      ta.value = text; $('#fFileInfo').textContent = t('fileDone', { n: text.split(/\s+/).filter(Boolean).length });
    };
    rd.readAsText(f, 'utf-8');
  };
}
const filePanel = adminPanel;
adminPanel = async function () { await filePanel(); fileField(); };

/* ---------- «Растения»: игра командами ---------- */
function plantTeamField() {
  const pen = $('#fErrPen'); if (!pen || $('#fPlantTeams')) return;
  pen.insertAdjacentHTML('afterend', `<div id="plantTeamBox" style="display:none"><label>${t('pzTeamsLbl')}</label><select id="fPlantTeams"><option value="off">${t('pzTeamsOff')}</option>${[2, 3, 4].map(n => `<option value="${n}">${t('pzTeamsN', { n })}</option>`).join('')}</select></div>`);
  const show = () => { $('#plantTeamBox').style.display = document.querySelector('#modes .mode.on[data-m="plants"]') ? '' : 'none'; };
  document.querySelectorAll('#modes .mode').forEach(x => x.addEventListener('click', show));
  const get = window.getForm, set = window.setForm;
  window.getForm = () => Object.assign(get(), { plantTeams: $('#fPlantTeams').value });
  window.setForm = s => { set(s); $('#fPlantTeams').value = s.plantTeams || 'off'; show(); };
  show();
}
const plantTeamPanel = adminPanel;
adminPanel = async function () { await plantTeamPanel(); plantTeamField(); };


/* ---------- комната открывается сразу вверху окна, список игр прячется ---------- */
Object.assign(T.ru, { otherGame: '🎮 Другая игра', gameSet: '⚙ Настройки игры', pickBan: 'Комната {c}: ученики остаются на месте. Выберите игру для следующего раунда', backRoom: '← Вернуться в комнату', stopAsk: 'Игра ещё идёт. Остановить её и выбрать другую?', again2: '▶ Ещё раз эту игру' });
Object.assign(T.en, { otherGame: '🎮 Another game', gameSet: '⚙ Game settings', pickBan: 'Room {c}: the students stay. Pick the game for the next round', backRoom: '← Back to the room', stopAsk: 'The game is still running. Stop it and pick another?', again2: '▶ Play this game again' });
Object.assign(T.uz, { otherGame: "🎮 Boshqa o'yin", gameSet: "⚙ O'yin sozlamalari", pickBan: "{c}-xona: o'quvchilar joyida qoladi. Keyingi raund uchun o'yinni tanlang", backRoom: '← Xonaga qaytish', stopAsk: "O'yin hali davom etmoqda. To'xtatib, boshqasini tanlaysizmi?", again2: "▶ Shu o'yinni yana o'ynash" });
const roomViewOpen = openRoom;
openRoom = function () {
  roomViewOpen();
  document.body.classList.add('inroom');
  if (typeof closeModal === 'function') closeModal();
  const box = $('#right');
  if (box && !$('#bBack')) box.insertAdjacentHTML('afterbegin', `<div class="row" style="margin-bottom:12px"><button class="sm gray" id="bBack">${t('otherGame')}</button><button class="sm" id="bSetGame">${t('gameSet')}</button></div>`);
  const back = $('#bBack'); if (back) back.onclick = () => pickAnother();
  const set = $('#bSetGame'); if (set) set.onclick = () => { if (typeof openModal === 'function') openModal(S.settings.mode); };
  window.scrollTo(0, 0);
};
const roomViewPanel = adminPanel;
adminPanel = async function () { await roomViewPanel(); if (!acode) document.body.classList.remove('inroom'); };

// другая игра в той же комнате: ученики остаются, комната не закрывается
async function pickAnother() {
  if (!S || !acode) return;
  if (S.state === 'playing' && !confirm(t('stopAsk'))) return;
  try {
    if (S.state === 'playing') await A('/api/stop');
    await new Promise(r => setTimeout(r, 300));
    await A('/api/reset');
  } catch (e) { const er = $('#aErr'); if (er) er.textContent = e.message; return; }
  await new Promise(r => setTimeout(r, 400));
  document.body.classList.remove('inroom'); document.body.classList.add('picking');
  const card = document.querySelector('.grid2 > .card:has(#modes)');
  if (card && !$('#pickBanner')) card.insertAdjacentHTML('afterbegin', `<div id="pickBanner"><span>${esc(t('pickBan', { c: acode }))}</span><button class="sm gray" id="pickBack">${t('backRoom')}</button></div>`);
  const bb = $('#pickBack'); if (bb) bb.onclick = backToRoom;
  window.scrollTo(0, 0);
}
function backToRoom() {
  document.body.classList.remove('picking'); document.body.classList.add('inroom');
  const b = $('#pickBanner'); if (b) b.remove();
  if (typeof closeModal === 'function') closeModal();
  window.scrollTo(0, 0);
}
// выбрали игру и нажали «Применить к комнате» — возвращаемся в комнату, где уже ждут ученики
document.addEventListener('click', ev => {
  if (ev.target && ev.target.id === 'gmApply' && document.body.classList.contains('picking')) setTimeout(backToRoom, 900);
});
// когда игра закончилась, рядом с «Ещё раз» появляется яркая кнопка «Другая игра»
const afterPick = adminSnap;
adminSnap = function () {
  afterPick();
  const ctl = $('#aCtl'); if (!ctl) return;
  const fin = S.state === 'finished', btn = $('#bPickNext');
  if (fin && !btn) ctl.insertAdjacentHTML('beforeend', `<button class="pink" id="bPickNext" onclick="pickAnother()">${t('otherGame')}</button>`);
  else if (!fin && btn) btn.remove();
};

// «Выйти»: из комнаты — на раздел игр (без повторного ввода PIN); с раздела игр — выход из панели
function adminExit() {
  if (acode) {
    document.body.classList.remove('inroom', 'picking'); const b = $('#pickBanner'); if (b) b.remove();
    if (typeof closeModal === 'function') closeModal();
    acode = ''; sessionStorage.removeItem('acode'); window.scrollTo(0, 0);
    if (typeof showRooms === 'function') showRooms(); else adminPanel();
    return;
  }
  sessionStorage.clear(); location.reload();
}
// учитель, который заходил в игру как ученик: «Выйти» возвращает на панель, а не на экран входа
const _leave0 = leave;
leave = function () {
  if (sessionStorage.getItem('pin') && location.pathname.indexOf('/admin') === 0) { if (es) es.close(); sessionStorage.removeItem('me'); me = null; adminPanel(); return; }
  _leave0();
};
