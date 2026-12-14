'use strict';
/* v32: карточки игр + окно настроек, игры для малышей (0 класс), «Растения» (группы, время), большой экран, несколько учителей */

/* ---------- тексты ---------- */
Object.assign(T.ru, {
  cat_kids: '🧒 Для малышей (0 класс)',
  kidletters_n: 'Пишем буквы', kidletters_d: 'Обведи букву по точкам, потом найди её среди других. Есть голос и подсказки!',
  kidmath_n: 'Считаем', kidmath_d: 'Считай картинки, прибавляй и убавляй. Игра сама показывает, как считать.',
  kiddraw_n: 'Рисование', kiddraw_d: 'Возьми карандаш нужного цвета и обведи фигуру по точкам.',
  kidpuzzle_n: 'Пазл', kidpuzzle_d: 'Собери картинку из кусочков: нажми на два кусочка, чтобы поменять их местами.',
  gmCreate: '🚀 Создать комнату', gmApply: '✔ Применить к комнате', gmClose: 'Закрыть', gmWords: '✏️ Свои слова и шаблоны', gmPickGame: 'Выбери игру — нажми на карточку',
  gmPickHint: 'После клика откроются настройки этой игры. У каждой игры свои настройки: они запоминаются.',
  gmDur: '⏱ Время игры', gmMin: 'мин', gmSec: 'сек',
  plGroup: '👥 Как играют', plSolo: 'Каждый сам за себя', plG2: 'Парами (по 2 ученика)', plG3: 'Тройками (по 3 ученика)', plAll: 'Все вместе — один против зомби',
  plGroupHint: 'В группе общие монеты, общие щит и бомба, очки считаются вместе.',
  plZ: '🧟 Сколько зомби', plZfew: 'Поменьше', plZnormal: 'Обычно', plZmany: 'Побольше',
  plPlan: '🧮 Программа сама рассчитала: {m} → {w} волн, примерно {z} зомби. В каждой волне в конце выходит король зомби.',
  plShop: '🛡 Магазин: щит — 30 монет (30 секунд защиты), 💣 бомба — 50 монет (взрывает всех зомби).',
  bigScreen: '📺 Большой экран', bigAuto: '📺 Показать очки на большом экране в конце игры', bsOn: 'Показывать', bsOff: 'Не показывать',
  bsTitle: 'Результаты игры', bsLive: 'Идёт игра', bsPts: 'очков', bsGroup: 'Группа', bsClose: '✖ Закрыть', bsFull: '⛶ На весь экран', bsNobody: 'Пока никто не набрал очков',
  teachName: 'Ваше имя (учитель)', teachNamePh: 'Например, Мария Ивановна', teachNameHint: 'Нужно, если на одном компьютере работают несколько учителей: каждый видит только свои комнаты.',
  roomsOthers: 'Комнаты других учителей: {n}', roomsShowAll: 'показать', roomsHideAll: 'скрыть', roomOwner: 'учитель',
  pairsShow: '⏱ Сколько секунд показывать карточки (минимум 3)',
  kidKind: '🔤 Что пишем', kidAbc: 'Буквы', kidNum: 'Цифры', joinTeacher: '🕹 Присоединиться',
  kidHow: '📖 Как играть', kidSpeak: '🔊 Послушать', kidGotIt: 'Понятно!', kidTry: 'Попробуй ещё!', kidGood: 'Молодец!', kidSuper: 'Отлично!', kidVoiceOff: 'Голос выключен', kidClear: '🧽 Стереть', kidDone: '✔ Готово'
});
Object.assign(T.en, {
  cat_kids: '🧒 For little kids (grade 0)', kidletters_n: 'Write Letters', kidletters_d: 'Trace the letter along the dots, then find it among others.',
  kidmath_n: 'Let’s Count', kidmath_d: 'Count pictures, add and take away. The game shows how to count.',
  kiddraw_n: 'Drawing', kiddraw_d: 'Pick the right pencil and trace the shape along the dots.',
  kidpuzzle_n: 'Puzzle', kidpuzzle_d: 'Build the picture: tap two pieces to swap them.'
});
Object.assign(T.uz, {
  cat_kids: '🧒 Kichkintoylar uchun (0-sinf)', kidletters_n: 'Harf yozamiz', kidletters_d: 'Harfni nuqtalar bo‘ylab chiz, keyin uni top.',
  kidmath_n: 'Sanaymiz', kidmath_d: 'Rasmlarni sana, qo‘sh va ayir.', kiddraw_n: 'Rasm chizish', kiddraw_d: 'To‘g‘ri rangli qalamni ol va shaklni chiz.', kidpuzzle_n: 'Pazl', kidpuzzle_d: 'Rasmni bo‘laklardan yig‘.'
});
Object.assign(MODE_ICO, { kidletters: '🔤', kidmath: '🧮', kiddraw: '🎨', kidpuzzle: '🧩' });
MODE_KEYS.push('kidletters', 'kidmath', 'kiddraw', 'kidpuzzle');
const KID_MODES = ['kidletters', 'kidmath', 'kiddraw', 'kidpuzzle'];
MODE_CATS.unshift({ id: 'kids', modes: KID_MODES });
CLICK_MODES.push(...KID_MODES);

const css = document.createElement('style');
css.textContent = `
.grid2.cardsOnly{grid-template-columns:1fr}
.gmBoard h3{margin:0 0 4px}
.gmBoard .modes{max-height:none;overflow:visible;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px}
.gmBoard .mode{padding:16px 10px 14px;min-height:150px}
.gmBoard .mode b{font-size:46px}
.gmBoard .mode span{font-size:16px}
.gmBoard .cat{grid-column:1/-1}
.gmHint{color:var(--mut);margin:0 0 10px}
.gm{position:fixed;inset:0;z-index:9000;background:rgba(8,4,28,.74);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px}
.gm.on{display:flex;animation:gmFade .18s}
@keyframes gmFade{from{opacity:0}to{opacity:1}}
@keyframes gmPop{from{transform:translateY(18px) scale(.96);opacity:0}to{transform:none;opacity:1}}
.gm-box{width:min(780px,100%);max-height:94vh;display:flex;flex-direction:column;background:linear-gradient(180deg,#2a1f72,#1a1250);border:2px solid #6c5cff66;border-radius:28px;box-shadow:0 30px 80px #000a,0 0 60px #6c5cff33;animation:gmPop .25s}
.gm-head{display:flex;gap:16px;align-items:center;padding:20px 24px 14px;border-bottom:1px solid #ffffff1a;position:relative}
.gm-ico{font-size:62px;line-height:1;width:92px;height:92px;border-radius:24px;background:linear-gradient(135deg,#4b3bd6,#c64bd9);display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 8px 22px #0006}
.gm-head h2{margin:0;font-size:28px}.gm-head p{margin:4px 0 0;color:#cbc4ff;font-size:15px}
.gm-x{position:absolute;right:14px;top:12px;background:#ffffff18;border:0;color:#fff;width:38px;height:38px;border-radius:50%;font-size:18px;cursor:pointer;box-shadow:none}
.gm-body{padding:18px 24px;overflow:auto;flex:1}
.gm-grid{align-items:start;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.gm-grid .fld{background:#ffffff0d;border:1px solid #ffffff1a;border-radius:16px;padding:10px 12px}
.gm-grid .fld>label,.gm-grid .fld>div>label{margin-top:0;font-weight:700;color:#d8d2ff}
.gm-grid .fld select,.gm-grid .fld input{margin-top:6px}
.gm-grid .wide{grid-column:1/-1}
.gm-grid>div[id$=Box]{background:#ffffff0d;border:1px solid #ffffff1a;border-radius:16px;padding:10px 12px}
.gm-plan{grid-column:1/-1;background:linear-gradient(90deg,#1c6b3a55,#1c4e6b55);border:1px solid #5ce08a55;border-radius:16px;padding:12px 14px;font-weight:700;line-height:1.5}
.gm-more{margin-top:14px;background:#ffffff08;border-radius:16px;padding:8px 12px}
.gm-more summary{cursor:pointer;font-weight:800;padding:6px 0;color:#d8d2ff}
.gm-foot{display:flex;gap:12px;align-items:center;padding:14px 24px 20px;border-top:1px solid #ffffff1a;flex-wrap:wrap}
.gm-foot .err{flex:1;min-width:140px}
.gm-foot button{font-size:18px;padding:14px 26px}
/* большой экран */
.bs{position:fixed;inset:0;z-index:9500;background:radial-gradient(circle at 50% 0%,#3a2a9a,#0f0a33 70%);display:none;flex-direction:column;padding:2vh 3vw;overflow:auto}
.bs.on{display:flex}
.bs-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.bs-top h1{margin:0;font-size:clamp(22px,3.4vw,52px)}
.bs-time{font-size:clamp(28px,5vw,64px);font-weight:900;color:var(--yel)}
.bs-btns button{margin-left:8px}
.bs-live{display:grid;gap:1.2vh;margin-top:2vh}
.bs-row{display:grid;grid-template-columns:clamp(150px,22vw,380px) 1fr clamp(90px,12vw,220px);align-items:center;gap:1.5vw;font-size:clamp(20px,3vw,44px);font-weight:800}
.bs-bar{height:clamp(24px,4.4vh,52px);background:#ffffff14;border-radius:99px;overflow:hidden}
.bs-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#27e1ff,#b6ff3b);transition:width .5s}
.bs-val{text-align:right;color:var(--lime)}
.bs-pod{display:flex;align-items:flex-end;justify-content:center;gap:2vw;margin:3vh 0 2vh;min-height:42vh}
.bs-pl{text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;animation:gmPop .6s backwards}
.bs-pl .nm{font-size:clamp(22px,3.4vw,52px);font-weight:900;max-width:min(30vw,520px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bs-pl .sc{font-size:clamp(26px,4vw,64px);font-weight:900;color:var(--yel)}
.bs-pl .em{font-size:clamp(46px,7vw,110px)}
.bs-pl .blk{width:clamp(120px,20vw,300px);border-radius:18px 18px 0 0;display:flex;align-items:flex-start;justify-content:center;font-size:clamp(34px,6vw,90px);padding-top:8px;box-shadow:0 0 40px #0008 inset}
.bs-rest{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:1.2vh 1.6vw;font-size:clamp(18px,2.2vw,32px);font-weight:700}
.bs-rest .rr{display:grid;grid-template-columns:2.1em 1.5em minmax(0,1fr) auto;align-items:center;gap:.45em;background:#ffffff12;border:1px solid #ffffff18;border-radius:16px;padding:8px 16px;min-width:0}
.bs-rest .rr i{font-style:normal;color:#ffd23f;font-weight:900;text-align:right}
.bs-rest .rr em{font-style:normal;text-align:center}
.bs-rest .rr .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.bs-rest .rr b{white-space:nowrap;color:var(--lime);font-variant-numeric:tabular-nums}
.bs-mem{font-size:clamp(14px,1.6vw,24px);font-weight:600;color:#cbc4ff}
@media(max-width:600px){.gm-head{padding:14px}.gm-ico{width:64px;height:64px;font-size:40px}.gm-body,.gm-foot{padding-left:14px;padding-right:14px}}
`;
document.head.appendChild(css);

const tname = () => { try { return (localStorage.getItem('tname') || '').trim().slice(0, 24); } catch { return ''; } };

/* ---------- вход учителя: имя ---------- */
function injectTeacherName() {
  const pinLabel = $('#ap') && $('#ap').previousElementSibling;
  if (!pinLabel || $('#tn')) return;
  pinLabel.insertAdjacentHTML('beforebegin', `<label>${t('teachName')}</label><input id="tn" maxlength="24" placeholder="${esc(t('teachNamePh'))}" value="${esc(tname())}" style="margin-bottom:10px"><div class="muted" style="font-size:12px;margin:-4px 0 10px">${t('teachNameHint')}</div>`);
  $('#tn').oninput = () => { try { localStorage.setItem('tname', $('#tn').value.trim()); } catch { } };
  $('#tn').onkeydown = ev => { if (ev.key === 'Enter') $('#ap').focus(); };
}
if (IS_ADMIN) {
  const loginBase = adminLogin;
  adminLogin = function (msg) { loginBase(msg); injectTeacherName(); };
  injectTeacherName();            // форма входа уже могла нарисоваться до загрузки этого файла
}

/* ---------- настройки каждой игры хранятся отдельно ---------- */
const gsKey = m => 'gs_' + m;
const gsLoad = m => { try { return JSON.parse(localStorage.getItem(gsKey(m)) || 'null'); } catch { return null; } };
const gsSave = () => { try { if (window.getForm) { const f = getForm(); localStorage.setItem(gsKey(f.mode), JSON.stringify(f)); } } catch { } };

// расширяем форму: группы, число зомби, большой экран, что пишем
(function formExtras() {
  const get0 = () => window.getForm, set0 = () => window.setForm;
  let wrapped = false;
  window.__v32wrap = () => {
    if (wrapped && window.getForm.__v32) return;
    const get = window.getForm, set = window.setForm;
    window.getForm = () => Object.assign(get(), {
      plantGroup: ($('#fGroup') || {}).value || 'solo', plantZ: ($('#fPlantZ') || {}).value || 'normal',
      bigScreen: ($('#fBig') || {}).value || 'on', kidKind: ($('#fKid') || {}).value || 'abc', pairsShow: Math.max(3, +($('#fPairs') || {}).value || 5)
    });
    window.getForm.__v32 = 1;
    window.setForm = s => {
      set(s);
      if ($('#fGroup')) $('#fGroup').value = s.plantGroup || 'solo';
      if ($('#fPlantZ')) $('#fPlantZ').value = s.plantZ || 'normal';
      if ($('#fBig')) $('#fBig').value = s.bigScreen || 'on';
      if ($('#fKid')) $('#fKid').value = s.kidKind || 'abc';
      if ($('#fPairs')) $('#fPairs').value = s.pairsShow || 5;
      planNote();
    };
    wrapped = true;
  };
})();

const durText = v => v >= 60 ? (v % 60 ? (v / 60).toFixed(1).replace('.', ',') : v / 60) + ' ' + t('gmMin') : v + ' ' + t('gmSec');
function planNote() {
  const box = $('#plantPlanBox'); if (!box || !$('#fDur')) return;
  const p = plantPlan(+$('#fDur').value, $('#fDiff').value, $('#fPlantZ').value);
  box.innerHTML = t('plPlan', { m: durText(+$('#fDur').value), w: p.waves, z: p.total }) + '<br><small style="font-weight:500">' + t('plShop') + '</small>';
}

/* ---------- панель учителя: карточки → окно настроек ---------- */
function fieldBlock(id) {
  const el = $('#' + id); if (!el) return null;
  const box = document.createElement('div'); box.className = 'fld';
  const lab = el.previousElementSibling && el.previousElementSibling.tagName === 'LABEL' ? el.previousElementSibling : null;
  el.parentNode.insertBefore(box, lab || el); if (lab) box.appendChild(lab); box.appendChild(el);
  return box;
}
function setupModal() {
  const card = document.querySelector('.grid2 > .card'); if (!card || card.dataset.v32) return;
  card.dataset.v32 = '1';
  const grid2 = card.parentElement, right = $('#right'), modes = $('#modes');
  card.classList.add('gmBoard');
  // поля настроек
  const labels = [...card.children].filter(e => e.tagName === 'LABEL');
  const customLabel = labels.find(l => l.textContent.trim().startsWith(t('custom').slice(0, 8)));
  const bodyEls = [...card.children].slice([...card.children].indexOf(modes) + 1);
  const gridDiv = document.createElement('div'); gridDiv.className = 'gm-grid';
  const moreDiv = document.createElement('details'); moreDiv.className = 'gm-more'; moreDiv.innerHTML = `<summary>${t('gmWords')}</summary>`;
  // обёртки для основных полей
  const blocks = {};
  for (const id of ['fLang', 'fDiff', 'fDur', 'fErrPen', 'fHints']) blocks[id] = fieldBlock(id);
  if (blocks.fDur) { const lb = blocks.fDur.querySelector('label'); if (lb) lb.textContent = t('gmDur'); $('#fDur').innerHTML = [30, 45, 60, 90, 120, 180, 240, 300, 420, 480, 600, 900, 1200, 1800].map(v => `<option value="${v}">${durText(v)}</option>`).join(''); }
  // свои поля
  const extra = document.createElement('div'); extra.className = 'fld'; extra.id = 'plantBox';
  extra.innerHTML = `<label>${t('plGroup')}</label><select id="fGroup"><option value="solo">${t('plSolo')}</option><option value="2">${t('plG2')}</option><option value="3">${t('plG3')}</option><option value="all">${t('plAll')}</option></select><div class="muted" style="font-size:12px;margin-top:4px">${t('plGroupHint')}</div>
    <label style="margin-top:10px">${t('plZ')}</label><select id="fPlantZ"><option value="few">${t('plZfew')}</option><option value="normal" selected>${t('plZnormal')}</option><option value="many">${t('plZmany')}</option></select>`;
  const plan = document.createElement('div'); plan.className = 'gm-plan'; plan.id = 'plantPlanBox';
  const kid = document.createElement('div'); kid.className = 'fld'; kid.id = 'kidBox';
  kid.innerHTML = `<label>${t('kidKind')}</label><select id="fKid"><option value="abc">${t('kidAbc')}</option><option value="num">${t('kidNum')}</option></select>`;
  const prs = document.createElement('div'); prs.className = 'fld'; prs.id = 'pairsBox';
  prs.innerHTML = `<label>${t('pairsShow')}</label><input id="fPairs" type="number" min="3" max="20" value="5">`;
  prs.querySelector('input').addEventListener('change', e => { if (+e.target.value < 3 || !e.target.value) e.target.value = 3; });
  const big = document.createElement('div'); big.className = 'fld'; big.id = 'bigBox';
  big.innerHTML = `<label>${t('bigAuto')}</label><select id="fBig"><option value="on">${t('bsOn')}</option><option value="off">${t('bsOff')}</option></select>`;
  const oldTeams = $('#plantTeamBox'); if (oldTeams) oldTeams.style.display = 'none';
  const order = [blocks.fLang, blocks.fDiff, blocks.fDur, $('#towerBox'), $('#teamBox'), $('#bossBox'), extra, kid, prs, blocks.fErrPen, blocks.fHints, $('#memBox'), big, plan];
  for (const e of order) if (e) gridDiv.appendChild(e);
  // остальное (текст, списки слов, шаблоны, кнопка создания)
  const foot = document.createElement('div'); foot.className = 'gm-foot';
  const createRow = $('#bCreate') && $('#bCreate').parentElement;
  for (const e of bodyEls) {
    if (e === createRow || e.id === 'fErr' || e === oldTeams || e.contains(gridDiv)) continue;
    if (e.parentElement === card) moreDiv.appendChild(e);
  }
  if (customLabel && customLabel.parentElement === card) moreDiv.prepend(customLabel);
  const fErr = $('#fErr');
  const mdl = document.createElement('div'); mdl.className = 'gm'; mdl.id = 'gmodal';
  mdl.innerHTML = `<div class="gm-box"><div class="gm-head"><div class="gm-ico" id="gmIco"></div><div><h2 id="gmName"></h2><p id="gmDesc"></p></div><button class="gm-x" id="gmX" title="${esc(t('gmClose'))}">✖</button></div><div class="gm-body" id="gmBody"></div></div>`;
  mdl.querySelector('#gmBody').append(gridDiv, moreDiv);
  mdl.querySelector('.gm-box').appendChild(foot);
  if (createRow) { createRow.style.margin = '0'; foot.appendChild(createRow); }
  const apply = document.createElement('button'); apply.className = 'lime'; apply.id = 'gmApply'; apply.textContent = t('gmApply'); apply.style.display = 'none';
  apply.onclick = async () => { await aApply(); gsSave(); closeModal(); };
  foot.prepend(apply);
  if (fErr) foot.appendChild(fErr);
  const closeBtn = document.createElement('button'); closeBtn.className = 'gray'; closeBtn.textContent = t('gmClose'); closeBtn.onclick = () => closeModal(); foot.appendChild(closeBtn);
  card.appendChild(mdl);
  // заголовок карточки
  const h3 = card.querySelector('h3'); if (h3) h3.textContent = '🎮 ' + t('gmPickGame');
  const lab0 = modes.previousElementSibling; if (lab0 && lab0.tagName === 'LABEL') { lab0.className = 'gmHint'; lab0.textContent = t('gmPickHint'); lab0.style.cssText = ''; }
  grid2.classList.toggle('cardsOnly', !acode);
  window.__v32wrap();
  document.querySelectorAll('#modes .mode').forEach(x => x.addEventListener('click', () => openModal(x.dataset.m)));
  mdl.addEventListener('click', ev => { if (ev.target === mdl) closeModal(); });
  $('#gmX').onclick = () => closeModal();
  gridDiv.addEventListener('change', () => { planNote(); gsSave(); }); moreDiv.addEventListener('change', gsSave);
  if (!window.__gmEsc) { window.__gmEsc = 1; document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { closeModal(); bigClose(); } }); }
}
const WORD_MODES_HIDE = () => [...CLICK_MODES, ...KID_MODES];
function openModal(m) {
  const mdl = $('#gmodal'); if (!mdl) return;
  const saved = gsLoad(m);
  try { setForm(Object.assign(getForm(), { custom: '', lang: LANG === 'uz' ? 'uz' : LANG === 'en' ? 'en' : 'ru', diff: 'easy' }, saved || {}, { mode: m })); } catch { }
  const isKid = KID_MODES.includes(m), isClick = CLICK_MODES.includes(m) && !isKid;
  const hide = (el, on) => { if (el) el.style.display = on ? 'none' : ''; };
  const noWords = WORD_MODES_HIDE().includes(m);
  hide($('#fErrPen') && $('#fErrPen').closest('.fld'), noWords);
  hide($('#fHints') && $('#fHints').closest('.fld'), noWords);
  hide($('#memBox'), isKid);
  hide($('#plantBox'), m !== 'plants'); hide($('#plantPlanBox'), m !== 'plants');
  hide($('#kidBox'), m !== 'kidletters'); hide($('#pairsBox'), m !== 'pairs');
  hide($('#fLang') && $('#fLang').closest('.fld'), isClick);
  const more = mdl.querySelector('.gm-more'); hide(more, noWords);
  $('#gmIco').textContent = MODE_ICO[m]; $('#gmName').textContent = t(m + '_n'); $('#gmDesc').textContent = t(m + '_d');
  $('#gmApply').style.display = acode && S && S.state !== 'playing' ? '' : 'none';
  const cr = $('#bCreate'); if (cr) { cr.textContent = t('gmCreate'); cr.style.display = acode ? 'none' : ''; }
  if (!saved && $('#fDur')) { if (m === 'plants') $('#fDur').value = '300'; else if (isKid) $('#fDur').value = '180'; }
  planNote();
  mdl.classList.add('on'); $('#gmBody').scrollTop = 0;
}
function closeModal() { const m = $('#gmodal'); if (m) m.classList.remove('on'); }

const v32Panel = adminPanel;
adminPanel = async function () { await v32Panel(); setupModal(); };

// создание комнаты запоминает учителя и настройки игры
document.addEventListener('click', ev => { if (ev.target && ev.target.id === 'bCreate') { gsSave(); setTimeout(closeModal, 300); } }, true);

/* ---------- список комнат: свои / чужие ---------- */
if (IS_ADMIN) {
  let showAll = false;
  const listBase = rightList;
  rightList = async function () {
    await listBase();
    const box = $('#right'); if (!box || acode) return;
    let list = []; try { list = await api('/api/rooms', {}, pin); } catch { }
    const owner = Object.fromEntries(list.map(r => [r.code, r.owner || '']));
    let hidden = 0; const me0 = tname();
    for (const row of [...box.querySelectorAll('.row')]) {
      const pill = row.querySelector('.pill'); const code = pill && (pill.textContent.match(/\d{4}/) || [])[0];
      if (!code) continue;
      const o = owner[code] || '';
      if (o && o !== me0 && !showAll) { row.remove(); hidden++; continue; }
      if (o) pill.insertAdjacentHTML('afterend', `<span class="muted" style="font-size:13px">👤 ${esc(o)}</span>`);
    }
    const others = list.filter(r => r.owner && r.owner !== me0).length;
    if (others) box.insertAdjacentHTML('beforeend', `<p class="muted" style="margin-top:12px">${t('roomsOthers', { n: others })} · <a href="#" id="roomsAll" style="color:var(--cyan)">${t(showAll ? 'roomsHideAll' : 'roomsShowAll')}</a></p>`);
    const a = $('#roomsAll'); if (a) a.onclick = ev => { ev.preventDefault(); showAll = !showAll; rightList(); };
    if (!box.querySelector('.row')) { const all = box.querySelector('[data-delroom="all"]'); if (all) all.parentElement.remove(); }
  };
}

/* ---------- большой экран ---------- */
let bsEl = null, bsRound = -1;
const MEDAL = ['🥇', '🥈', '🥉'], PODIUM = ['#ffd23f', '#c9d3e6', '#d98c4a'];
function bsData() {
  const mode = S.settings.mode, kids = S.players.filter(p => !p.god && !p.bot);
  const teamOn = mode === 'plants' && S.settings.plantTeams && S.settings.plantTeams !== 'off';
  const val = p => mode === 'race' ? (p.finished || S.state === 'finished' ? p.wpm : Math.round(p.progress)) : p.score;
  const unit = mode === 'race' ? t('wpmUnit') : t('bsPts');
  let rows;
  if (teamOn) {
    const g = {};
    for (const p of kids) { const k = p.team || 0; (g[k] = g[k] || { name: '', emoji: TEAM_EMO[k % 4] || '👥', v: 0, members: [] }); g[k].v += p.score; g[k].members.push(p.name); }
    rows = Object.keys(g).map(k => ({ name: t('bsGroup') + ' ' + (+k + 1), emoji: g[k].emoji, v: g[k].v, mem: g[k].members.join(', ') }));
  } else rows = kids.map(p => ({ name: p.name, emoji: p.emoji, v: val(p), place: p.place }));
  rows.sort((a, b) => S.state === 'finished' && a.place && b.place ? a.place - b.place : b.v - a.v);
  return { rows, unit };
}
function bsHTML() {
  const m = MODES[S.settings.mode], { rows, unit } = bsData(), fin = S.state === 'finished';
  let body;
  if (!rows.length || !rows.some(r => r.v > 0) && fin) body = `<p style="font-size:3vw;text-align:center;margin-top:10vh">${t('bsNobody')}</p>`;
  else if (fin) {
    const top = rows.slice(0, 3), order = [1, 0, 2].filter(i => top[i]);
    body = `<div class="bs-pod">${order.map(i => { const r = top[i]; return `<div class="bs-pl" style="animation-delay:${(2 - i) * .35}s"><div class="em">${r.emoji}</div><div class="nm" title="${esc(r.name)}">${esc(r.name)}</div>${r.mem ? `<div class="bs-mem">${esc(r.mem)}</div>` : ''}<div class="sc">${r.v} ${unit}</div><div class="blk" style="height:${[30, 21, 14][i]}vh;background:linear-gradient(180deg,${PODIUM[i]},${PODIUM[i]}99)">${MEDAL[i]}</div></div>`; }).join('')}</div>
      <div class="bs-rest">${rows.slice(3).map((r, i) => `<div class="rr" title="${esc(r.name)}"><i>${i + 4}</i><em>${r.emoji}</em><span class="n">${esc(r.name)}</span><b>${r.v} ${unit}</b></div>`).join('')}</div>`;
  } else {
    const max = Math.max(1, ...rows.map(r => r.v));
    body = `<div class="bs-live">${rows.slice(0, 10).map(r => `<div class="bs-row"><span style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${r.emoji} ${esc(r.name)}</span><div class="bs-bar"><i style="width:${Math.max(2, r.v / max * 100)}%"></i></div><span class="bs-val">${r.v}</span></div>`).join('')}</div>`;
  }
  return `<div class="bs-top"><h1>${m.ico} ${esc(m.name)} · ${fin ? '🏆 ' + t('bsTitle') : t('bsLive')}</h1><div style="display:flex;align-items:center;gap:14px"><span class="bs-time" id="bsTime">${fin ? '' : aTimeText()}</span><span class="bs-btns"><button class="sm" id="bsFull">${t('bsFull')}</button><button class="sm pink" id="bsX">${t('bsClose')}</button></span></div></div>${body}`;
}
function bigOpen() {
  if (!bsEl) { bsEl = document.createElement('div'); bsEl.className = 'bs'; document.body.appendChild(bsEl); }
  bsEl.classList.add('on'); bigRender();
}
function bigClose() { if (bsEl) { bsEl.classList.remove('on'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); } }
function bigRender() {
  if (!bsEl || !bsEl.classList.contains('on') || !S) return;
  const h = bsHTML(); if (bsEl._h === h) return; bsEl._h = h; bsEl.innerHTML = h;
  $('#bsX').onclick = bigClose;
  $('#bsFull').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else bsEl.requestFullscreen && bsEl.requestFullscreen().catch(() => { }); };
}
if (IS_ADMIN) {
  const bigSnap = adminSnap;
  adminSnap = function () {
    bigSnap();
    const row = $('#xCtl');
    if (row && !$('#bBig')) row.insertAdjacentHTML('beforeend', `<button class="sm cyan" id="bBig" onclick="bigOpen()">${t('bigScreen')}</button>`);
    if (S.state === 'finished' && bsRound !== S.round && S.settings.bigScreen !== 'off') { bsRound = S.round; setTimeout(bigOpen, 700); }
    bigRender();
  };
  setInterval(() => { const el = $('#bsTime'); if (el && S && S.state !== 'finished') { const v = aTimeText(); if (el.textContent !== v) el.textContent = v; } }, 250);
}

/* =====================================================================
   ИГРЫ ДЛЯ МАЛЫШЕЙ (0 класс): подробные объяснения, голос, подсказки
   ===================================================================== */
const KID_HELP = {
  kidletters: [
    { ico: '👀', text: 'Смотри: на экране большая буква из точек.' },
    { ico: '☝️', text: 'Води пальцем или мышкой по буквам. Рисуй так, чтобы закрасить всю букву.' },
    { ico: '⭐', text: 'Если закрасил всю букву — получишь звёздочки!' },
    { ico: '🔎', text: 'Потом найди эту же букву среди других и нажми на неё.' },
    { ico: '🔊', text: 'Нажми на колокольчик, и я назову букву вслух.' }
  ],
  kidmath: [
    { ico: '🍎', text: 'На экране картинки. Их нужно посчитать.' },
    { ico: '☝️', text: 'Показывай пальцем на каждую картинку и говори: один, два, три…' },
    { ico: '➕', text: 'Если есть плюс — сложи: посчитай картинки слева и справа вместе.' },
    { ico: '➖', text: 'Если есть минус — зачёркнутые картинки убрали. Посчитай, сколько осталось.' },
    { ico: '👆', text: 'Нажми на кнопку с правильным числом. Нажми «Покажи, как считать», если трудно.' }
  ],
  kiddraw: [
    { ico: '🖍️', text: 'Сначала возьми карандаш: нажми на нужный цвет внизу.' },
    { ico: '🟢', text: 'Найди зелёную точку — это старт. Начинай рисовать отсюда.' },
    { ico: '☝️', text: 'Води пальцем или мышкой по точкам, не отпуская, пока не вернёшься.' },
    { ico: '🎉', text: 'Фигура получилась? Она сама закрасится!' },
    { ico: '🧽', text: 'Не получилось? Нажми «Стереть» и попробуй ещё раз.' }
  ],
  kidpuzzle: [
    { ico: '🖼️', text: 'Вверху маленькая картинка: вот такой должна получиться картина.' },
    { ico: '🧩', text: 'Внизу кусочки перепутались.' },
    { ico: '👆', text: 'Нажми на один кусочек, потом на другой — они поменяются местами.' },
    { ico: '✅', text: 'Когда кусочек на своём месте, он зеленеет и замирает.' },
    { ico: '💡', text: 'Трудно? Нажми лампочку — я покажу, куда поставить кусочек.' }
  ]
};
const voiceOn = () => { try { return localStorage.getItem('kidVoice') !== '0'; } catch { return true; } };
function speak(text) {
  try {
    if (!window.speechSynthesis || !voiceOn()) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ''));
    u.lang = { ru: 'ru-RU', en: 'en-US', uz: 'ru-RU' }[(S && S.settings.lang) || 'ru'] || 'ru-RU'; u.rate = .85; u.pitch = 1.15;
    speechSynthesis.speak(u);
  } catch { }
}
const kidAlphabet = lang => lang === 'en' ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : lang === 'uz' ? 'ABDEFGHIJKLMNOPQRSTUVXYZ' : 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ';
const kidSay = (txt, quiet) => { const e = $('#kSay'); if (e) e.innerHTML = txt; if (!quiet) speak(txt); };
const kidBar = () => `<div class="kid-say"><div class="kid-mascot">🐻</div><div class="kid-txt" id="kSay"></div><button class="kid-btn" id="kSpeak" title="${esc(t('kidSpeak'))}">🔊</button><button class="kid-btn" id="kHow" title="${esc(t('kidHow'))}">❓</button><button class="kid-btn" id="kVoice" title="voice">${voiceOn() ? '🔔' : '🔕'}</button></div>`;
function kidBarWire(getText, mode) {
  $('#kSpeak').onclick = () => speak(getText());
  $('#kVoice').onclick = () => { try { localStorage.setItem('kidVoice', voiceOn() ? '0' : '1'); } catch { } $('#kVoice').textContent = voiceOn() ? '🔔' : '🔕'; if (!voiceOn()) try { speechSynthesis.cancel(); } catch { } };
  $('#kHow').onclick = () => helpOverlay(mode);
}
function helpHTML(mode) {
  return `<div class="kid-help"><h2>${MODE_ICO[mode]} ${esc(t(mode + '_n'))}</h2>${KID_HELP[mode].map((s, i) => `<div class="kid-step"><span class="n">${i + 1}</span><span class="e">${s.ico}</span><span class="x">${s.text}</span></div>`).join('')}<div class="row" style="justify-content:center;margin-top:14px"><button class="kid-btn big" data-kidspeak="${mode}">${t('kidSpeak')}</button></div></div>`;
}
function helpOverlay(mode) {
  const old = $('#kidHelpOv'); if (old) old.remove();
  const ov = document.createElement('div'); ov.id = 'kidHelpOv'; ov.className = 'gm on';
  ov.innerHTML = `<div class="gm-box" style="max-width:640px"><div class="gm-body">${helpHTML(mode)}</div><div class="gm-foot" style="justify-content:center"><button class="lime" id="kidOk">${t('kidGotIt')}</button></div></div>`;
  document.body.appendChild(ov);
  $('#kidOk').onclick = () => { ov.remove(); try { speechSynthesis.cancel(); } catch { } };
}
document.addEventListener('click', ev => { const b = ev.target.closest('[data-kidspeak]'); if (b) speak(KID_HELP[b.dataset.kidspeak].map(s => s.text).join(' ')); });
// объяснение в комнате ожидания: ученик читает (или слушает) до начала игры
const lobbyBase = renderLobby;
renderLobby = function () {
  lobbyBase();
  if (!KID_MODES.includes(S.settings.mode)) return;
  const card = $('#root .card'); if (card) card.insertAdjacentHTML('beforeend', helpHTML(S.settings.mode));
};

const kidCss = document.createElement('style');
kidCss.textContent = `
.kid-say{display:flex;align-items:center;gap:12px;background:linear-gradient(90deg,#3b2a8a,#5a2f8f);border:2px solid #ffffff30;border-radius:22px;padding:10px 14px;margin:0 0 10px}
.kid-mascot{font-size:54px;line-height:1;animation:kidBob 2s ease-in-out infinite}
@keyframes kidBob{50%{transform:translateY(-5px) rotate(-4deg)}}
.kid-txt{flex:1;font-size:clamp(20px,2.6vw,30px);font-weight:800;line-height:1.25}
.kid-btn{letter-spacing:0;text-transform:none;width:52px;height:52px;border-radius:16px;font-size:26px;padding:0;background:#ffffff1f;border:2px solid #ffffff40;color:#fff;cursor:pointer;box-shadow:0 4px 0 #0005}
.kid-btn.big{width:auto;padding:0 22px;font-size:20px}
.kid-help{text-align:left}.kid-help h2{text-align:center;margin:0 0 12px}
.kid-step{display:flex;align-items:center;gap:12px;background:#ffffff10;border-radius:16px;padding:10px 14px;margin:8px 0;font-size:19px;font-weight:600}
.kid-step .n{width:30px;height:30px;border-radius:50%;background:#b6ff3b;color:#222;display:flex;align-items:center;justify-content:center;font-weight:900;flex:none}
.kid-step .e{font-size:34px;flex:none}
.kid-stage{display:flex;flex-direction:column;align-items:center;gap:10px}
.kid-opts{display:grid;grid-template-columns:repeat(4,minmax(70px,130px));gap:14px;justify-content:center;margin-top:6px}
.kid-opt{font-size:clamp(34px,6vw,64px);font-weight:900;padding:16px 0;border-radius:22px;border:3px solid #ffffff40;background:linear-gradient(180deg,#5b46e6,#3a2aa8);color:#fff;cursor:pointer;box-shadow:0 7px 0 #1b1260;touch-action:manipulation}
.kid-opt:active{transform:translateY(4px);box-shadow:0 3px 0 #1b1260}
.kid-opt.wrong{animation:kidShake .35s;background:#a22}
.kid-opt.glow{animation:kidGlow .7s infinite alternate;border-color:#b6ff3b}
@keyframes kidShake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
@keyframes kidGlow{to{box-shadow:0 0 28px 6px #b6ff3b,0 7px 0 #1b1260}}
.kid-cv{position:relative;width:min(100%,460px);aspect-ratio:460/380;background:#fffdf2;border-radius:26px;border:5px solid #ffd23f;box-shadow:0 10px 30px #0008;touch-action:none;overflow:hidden}
.kid-cv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.kid-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center}
.kid-pal{width:58px;height:58px;border-radius:50%;border:5px solid #fff5;cursor:pointer;box-shadow:0 4px 0 #0006}
.kid-pal.on{border-color:#fff;transform:scale(1.18);box-shadow:0 0 0 4px #b6ff3b}
.kid-pal.hint{animation:kidGlow .6s infinite alternate}
.kid-eq{font-size:clamp(26px,4.4vw,50px);font-weight:900;display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center;background:#ffffff12;border-radius:24px;padding:14px 20px;min-height:120px}
.kid-grp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:46%}
.kid-it{position:relative;font-size:clamp(34px,5.4vw,58px);line-height:1.1;transition:transform .2s}
.kid-it.hl{transform:scale(1.5);filter:drop-shadow(0 0 10px #ffd23f)}
.kid-it.cut::after{content:'❌';position:absolute;inset:0;font-size:inherit;opacity:.95}
.kid-it i{position:absolute;top:-8px;right:-6px;background:#b6ff3b;color:#222;border-radius:50%;width:24px;height:24px;font-size:15px;font-style:normal;font-weight:900;display:flex;align-items:center;justify-content:center}
.kid-pz{display:grid;gap:4px;background:#fff3;padding:4px;border-radius:14px;width:min(100%,460px)}
.kid-pz canvas{width:100%;display:block;border-radius:8px;cursor:pointer;border:3px solid transparent}
.kid-pz canvas.sel{border-color:#ffd23f;box-shadow:0 0 0 3px #ffd23f88;transform:scale(.96)}
.kid-pz canvas.ok{border-color:#3ddc5a;opacity:.95;cursor:default}
.kid-pz canvas.tip{animation:kidGlow .6s infinite alternate;border-color:#27e1ff}
.kid-stars{font-size:32px;min-height:40px}
.kid-ref{width:130px;border-radius:12px;border:3px solid #fff;box-shadow:0 4px 10px #0007}
@media(max-width:560px){.kid-opts{grid-template-columns:repeat(2,minmax(70px,150px))}}
`;
document.head.appendChild(kidCss);

const KID_COL = [['красный', '#ff3b3b'], ['жёлтый', '#ffd21f'], ['зелёный', '#2fc24a'], ['синий', '#2b6bff'], ['оранжевый', '#ff8a1f'], ['розовый', '#ff5fb0']];
const kidWait = fn => (...a) => { const E = engine; if (!E || E.over || !E.started) return; return fn(...a); };
const kidPts = (o) => 12 + (S.settings.diff === 'hard' ? 8 : S.settings.diff === 'medium' ? 4 : 0) + (o || 0);
const cheer = () => ['Молодец!', 'Отлично!', 'Здорово!', 'Супер!', 'Умница!'][rint(0, 4)];

/* ---------- рисование пальцем с проверкой (буквы и фигуры) ---------- */
function makeTracer(host, W, H) {
  host.innerHTML = '<canvas class="g"></canvas><canvas class="i"></canvas>';
  const g = host.querySelector('.g'), ink = host.querySelector('.i'), K = 2;
  for (const c of [g, ink]) { c.width = W * K; c.height = H * K; }
  const gc = g.getContext('2d'), ic = ink.getContext('2d');
  const mk = () => { const c = document.createElement('canvas'); c.width = W * K; c.height = H * K; return c; };
  const coreC = mk(), tolC = mk(), cc = coreC.getContext('2d'), tc = tolC.getContext('2d');
  let color = '#2b6bff', down = false, last = null, onDone = () => { }, enabled = true, brush = 30 * K / 2 * 2;
  const T = { set(draw, o) {                                 // draw(ctx, mode): mode 'core' | 'tol' | 'guide'
    for (const c of [gc, ic, cc, tc]) { c.setTransform(K, 0, 0, K, 0, 0); c.clearRect(0, 0, W, H); }
    brush = o.brush || 30; T.color = o.color || color;
    draw(cc, 'core'); draw(tc, 'tol'); draw(gc, 'guide');
    cc.setTransform(1, 0, 0, 1, 0, 0); tc.setTransform(1, 0, 0, 1, 0, 0);
    T.core = cc.getImageData(0, 0, W * K, H * K).data; T.tol = tc.getImageData(0, 0, W * K, H * K).data;
    T.hasInk = false;
  }, clear() { ic.setTransform(1, 0, 0, 1, 0, 0); ic.clearRect(0, 0, W * K, H * K); ic.setTransform(K, 0, 0, K, 0, 0); T.hasInk = false; },
  fill(draw, col) { gc.save(); gc.setTransform(K, 0, 0, K, 0, 0); gc.fillStyle = col; draw(gc, 'fill'); gc.restore(); },
  enable(v) { enabled = v; }, setColor(c) { T.color = c; }, onDone(f) { onDone = f; },
  eval() {
    const id = ic.getImageData(0, 0, W * K, H * K).data; let core = 0, hit = 0, ink0 = 0, out = 0; const st = 6;
    for (let y = 0; y < H * K; y += st) for (let x = 0; x < W * K; x += st) {
      const i = (y * W * K + x) * 4 + 3;
      if (T.core[i] > 40) { core++; if (id[i] > 40) hit++; }
      if (id[i] > 40) { ink0++; if (T.tol[i] <= 40) out++; }
    }
    return { cover: core ? hit / core : 0, out: ink0 ? out / ink0 : 1, ink: ink0 };
  } };
  const pos = e => { const r = ink.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  ink.addEventListener('pointerdown', e => { if (!enabled) { if (T.onBlocked) T.onBlocked(); return; } e.preventDefault(); ink.setPointerCapture(e.pointerId); down = true; last = pos(e); ic.fillStyle = T.color; ic.beginPath(); ic.arc(last[0], last[1], brush / 2, 0, 7); ic.fill(); T.hasInk = true; });
  ink.addEventListener('pointermove', e => { if (!down) return; e.preventDefault(); const p = pos(e); ic.strokeStyle = T.color; ic.lineWidth = brush; ic.lineCap = 'round'; ic.lineJoin = 'round'; ic.beginPath(); ic.moveTo(last[0], last[1]); ic.lineTo(p[0], p[1]); ic.stroke(); last = p; });
  const up = () => { if (!down) return; down = false; onDone(T.eval()); };
  ink.addEventListener('pointerup', up); ink.addEventListener('pointercancel', up);
  return T;
}

/* ---------- Пишем буквы ---------- */
Engines.kidletters = () => {
  const B = clickBits(), diff = S.settings.diff, nums = S.settings.kidKind === 'num';
  const ALL = nums ? '0123456789' : kidAlphabet(S.settings.lang);
  const pool = nums ? (diff === 'easy' ? '12345' : ALL) : (diff === 'easy' ? ALL.slice(0, 10) : diff === 'medium' ? ALL.slice(0, 20) : ALL);
  let idle = 0, letter = '', lower = false, phase = 'trace', tr, wrong = 0, tries = 0, idx = (myRow().idx || 0) * 3, order = [], showHint = 0;
  const glyph = () => lower ? letter.toLowerCase() : letter;
  const what = () => nums ? 'цифру' : 'букву';
  const say = () => phase === 'trace' ? `Обведи ${what()} ${glyph()}. Води пальцем по точкам.` : `Найди ${what()} ${glyph()} и нажми на неё.`;
  function draw(ctx, mode) {
    const g = glyph(); ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = `800 ${nums ? 340 : 330}px "Arial Rounded MT Bold","Trebuchet MS",Arial,sans-serif`;
    const y = 300 - (lower && !nums ? 10 : 0), x = 230;
    if (mode === 'core') { ctx.fillStyle = '#000'; ctx.fillText(g, x, y); }
    else if (mode === 'tol') { ctx.fillStyle = '#000'; ctx.strokeStyle = '#000'; ctx.lineWidth = 26; ctx.lineJoin = 'round'; ctx.strokeText(g, x, y); ctx.fillText(g, x, y); }
    else { ctx.fillStyle = '#e8e4ff'; ctx.fillText(g, x, y); ctx.setLineDash([2, 16]); ctx.lineCap = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = '#6c5cff'; ctx.strokeText(g, x, y); }
    ctx.restore();
  }
  function nextLetter() {
    if (!order.length) order = shufA([...pool]);
    letter = order.pop(); lower = diff === 'hard' ? Math.random() < .5 : false; wrong = 0; tries = 0;
    startTrace();
  }
  function startTrace() {
    phase = 'trace'; $('#kBody').innerHTML = `<div class="kid-cv" id="kCv"></div><div class="kid-row"><button class="kid-btn big" id="kClear">${t('kidClear')}</button><button class="kid-btn big" id="kOk">${t('kidDone')}</button></div><div class="kid-stars" id="kStars"></div>`;
    tr = makeTracer($('#kCv'), 460, 380); tr.set(draw, { brush: 36, color: '#ff4f9a' });
    tr.onDone(res => judge(res));
    $('#kClear').onclick = () => { tr.clear(); $('#kStars').textContent = ''; };
    $('#kOk').onclick = kidWait(() => { const r = tr.eval(); if (!r.ink) { kidSay('Сначала обведи ' + what() + ' пальцем.'); return; } judge(r, true); });
    kidSay(say());
  }
  function judge(r, force) {
    if (E.over || !E.started) return;
    if (r.cover >= .72 && r.out <= .38) {
      const stars = r.cover >= .9 && r.out <= .2 ? 3 : r.cover >= .8 ? 2 : 1;
      $('#kStars').textContent = '⭐'.repeat(stars); beep(900, .12, 'triangle', .06); beep(1250, .15, 'triangle', .05);
      B.good(kidPts(stars * 4)); kidSay(cheer() + ' Теперь найди ' + what() + ' ' + glyph() + ' среди других.');
      tr.enable(false); setTimeout(() => { if (!E.over) startFind(); }, 1300);
    } else if (force) {
      tries++; B.bad();
      kidSay(r.cover < .72 ? `Закрась ${what()} до конца — рисуй по точкам. Попробуй ещё!` : 'Рисуй только по букве. Нажми «Стереть» и попробуй ещё раз.');
      if (r.out > .55 || tries >= 3) { tr.clear(); tries = 0; }
    } else if (r.ink > 30) {                                   // между штрихами не ругаем: ребёнок рисует несколькими линиями
      clearTimeout(idle); idle = setTimeout(() => { if (phase === 'trace' && !E.over) kidSay('Продолжай! Закрась всю букву по точкам.', true); }, 3500);
    }
  }
  function startFind() {
    phase = 'find'; wrong = 0;
    const others = shufA([...pool].filter(x => x !== letter)).slice(0, 3), opts = shufA([letter, ...others]);
    $('#kBody').innerHTML = `<div class="kid-eq" style="font-size:clamp(70px,13vw,150px);min-height:160px">${esc(glyph())}</div><div class="kid-opts" id="kOpts">${opts.map(o => `<button class="kid-opt" data-l="${o}">${esc(lower ? o.toLowerCase() : o)}</button>`).join('')}</div>`;
    kidSay(say());
    $('#kOpts').onclick = kidWait(ev => {
      const b = ev.target.closest('.kid-opt'); if (!b) return;
      if (b.dataset.l === letter) { beep(950, .1, 'triangle', .06); B.good(kidPts()); kidSay(cheer()); setTimeout(() => { if (!E.over) nextLetter(); }, 700); }
      else { wrong++; B.bad(); b.classList.add('wrong'); kidSay('Это другая буква. Попробуй ещё!'); if (wrong >= 2) $('#kOpts').querySelector(`[data-l="${letter}"]`).classList.add('glow'); }
    });
  }
  const E = {
    html: clickHud(false) + `<div class="kid-stage">${kidBar()}<div id="kBody" class="kid-stage"></div></div><div class="side" id="side"></div>`,
    mount() { B.hud(); liveBoard($('#side'), me.id); kidBarWire(say, 'kidletters'); kidSay('Сейчас начнём! Смотри на экран.', true); $('#kBody').innerHTML = ''; },
    dbg: () => tr, begin() { nextLetter(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { try { speechSynthesis.cancel(); } catch { } },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ---------- Считаем ---------- */
Engines.kidmath = () => {
  const B = clickBits(), diff = S.settings.diff;
  const EM = ['🍎', '⭐', '🐟', '🚗', '🎈', '🐱', '🌸', '🍪', '🐥', '🍓'];
  let task, count = 0, wrong = 0, timers = [];
  const clearT = () => { timers.forEach(clearTimeout); timers = []; };
  const items = (n, em, cut) => Array.from({ length: n }, (_, i) => `<span class="kid-it ${cut && i >= n - cut ? 'cut' : ''}" data-i="${i}">${em}</span>`).join('');
  function gen() {
    const em = EM[rint(0, EM.length - 1)], type = diff === 'easy' ? (count % 3 === 2 ? 'add' : 'count') : diff === 'medium' ? ['add', 'sub', 'count', 'add', 'sub'][count % 5] : ['add', 'sub', 'miss', 'add', 'sub'][count % 5];
    let a, b, res, html, say, how;
    if (type === 'count') { a = diff === 'easy' ? rint(2, 6) : rint(5, 10); res = a; html = `<div class="kid-grp" style="max-width:100%">${items(a, em)}</div>`; say = `Посчитай, сколько ${em}`; how = 'Показывай пальцем на каждую картинку и считай по порядку: один, два, три…'; }
    else if (type === 'add') { const mx = diff === 'easy' ? 6 : diff === 'medium' ? 10 : 20; a = rint(1, mx - 1); b = rint(1, Math.min(mx - a, diff === 'hard' ? 10 : mx)); res = a + b; html = `<div class="kid-grp">${items(a, em)}</div><span>+</span><div class="kid-grp">${items(b, em)}</div><span>= ?</span>`; say = `Сколько будет ${a} плюс ${b}?`; how = 'Сначала посчитай картинки слева, потом справа. Потом посчитай все вместе.'; }
    else if (type === 'sub') { const mx = diff === 'medium' ? 10 : 20; a = rint(3, mx); b = rint(1, a - 1); res = a - b; html = `<div class="kid-grp" style="max-width:70%">${items(a, em, b)}</div><span>${a} − ${b} = ?</span>`; say = `Было ${a}. Убрали ${b}. Сколько осталось?`; how = `Было ${a} картинок. ${b} зачеркнули — их убрали. Посчитай, сколько осталось без крестиков.`; }
    else { const tot = rint(5, 15); a = rint(1, tot - 1); b = tot - a; res = b; html = `<div class="kid-grp">${items(a, em)}</div><span>+ ? = ${tot}</span>`; say = `Сколько надо добавить к ${a}, чтобы получилось ${tot}?`; how = `Посчитай, сколько здесь картинок: ${a}. Считай дальше, пока не дойдёшь до ${tot}. Сколько ещё посчитал — столько и надо добавить.`; }
    const s = new Set([res]); while (s.size < 4) { const v = res + rint(-3, 3); if (v >= 0 && v <= 25) s.add(v); }
    return { type, a, b, res, html, say, how, opts: shufA([...s]), em };
  }
  function demo() {
    clearT(); const all = [...document.querySelectorAll('#kEq .kid-it')]; let n = 0;
    const list = task.type === 'sub' ? all.filter(x => !x.classList.contains('cut')) : all;
    kidSay(task.how);
    list.forEach((el, i) => timers.push(setTimeout(() => {
      list.forEach(x => x.classList.remove('hl')); el.classList.add('hl'); n = i + 1;
      el.querySelector('i') || el.insertAdjacentHTML('beforeend', `<i>${n}</i>`); beep(500 + n * 40, .08, 'triangle', .05);
      if (voiceOn()) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(n)); u.lang = 'ru-RU'; u.rate = 1; speechSynthesis.speak(u); } catch { } }
    }, 800 + i * 900)));
    timers.push(setTimeout(() => { list.forEach(x => x.classList.remove('hl')); kidSay(`Получилось ${task.type === 'miss' ? task.a : task.type === 'add' ? task.a + task.b : task.res}. Теперь выбери число.`, true); }, 900 + list.length * 900));
  }
  function next() {
    clearT(); count++; wrong = 0; task = gen();
    $('#kBody').innerHTML = `<div class="kid-eq" id="kEq">${task.html}</div><div class="kid-opts" id="kOpts">${task.opts.map(o => `<button class="kid-opt" data-v="${o}">${o}</button>`).join('')}</div><button class="kid-btn big" id="kDemo">👀 Покажи, как считать</button>`;
    kidSay(task.say); $('#kDemo').onclick = demo;
    if (count <= 2) timers.push(setTimeout(demo, 3500));      // первые два задания показываем сами
    $('#kOpts').onclick = kidWait(ev => {
      const b = ev.target.closest('.kid-opt'); if (!b) return;
      if (+b.dataset.v === task.res) { clearT(); beep(950, .1, 'triangle', .06); B.good(kidPts(task.type === 'count' ? 0 : 3)); kidSay(cheer() + ` ${task.res}!`); setTimeout(() => { if (!E.over) next(); }, 900); }
      else { wrong++; B.bad(); b.classList.add('wrong'); kidSay('Не угадал. Давай посчитаем вместе!'); if (wrong === 1) demo(); if (wrong >= 2) $('#kOpts').querySelector(`[data-v="${task.res}"]`).classList.add('glow'); }
    });
  }
  const E = {
    html: clickHud(false) + `<div class="kid-stage">${kidBar()}<div id="kBody" class="kid-stage"></div></div><div class="side" id="side"></div>`,
    mount() { B.hud(); liveBoard($('#side'), me.id); kidBarWire(() => (task ? task.say : 'Сейчас начнём!'), 'kidmath'); kidSay('Сейчас начнём! Смотри на экран.', true); },
    begin() { next(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { clearT(); try { speechSynthesis.cancel(); } catch { } },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ---------- Рисование ---------- */
const SHAPES = {
  circle: { name: 'круг', start: [230, 70], path: p => p.arc(230, 190, 120, -Math.PI / 2, Math.PI * 1.5) },
  square: { name: 'квадрат', start: [120, 70], path: p => { p.moveTo(120, 70); p.lineTo(340, 70); p.lineTo(340, 290); p.lineTo(120, 290); p.closePath(); } },
  triangle: { name: 'треугольник', start: [230, 60], path: p => { p.moveTo(230, 60); p.lineTo(360, 300); p.lineTo(100, 300); p.closePath(); } },
  star: { name: 'звезда', start: [230, 55], path: p => { for (let i = 0; i < 10; i++) { const r = i % 2 ? 62 : 140, a = -Math.PI / 2 + i * Math.PI / 5, x = 230 + r * Math.cos(a), y = 195 + r * Math.sin(a); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } },
  heart: { name: 'сердце', start: [230, 120], path: p => { p.moveTo(230, 120); p.bezierCurveTo(230, 60, 130, 50, 130, 135); p.bezierCurveTo(130, 210, 230, 260, 230, 320); p.bezierCurveTo(230, 260, 330, 210, 330, 135); p.bezierCurveTo(330, 50, 230, 60, 230, 120); p.closePath(); } },
  house: { name: 'домик', start: [110, 300], path: p => { p.moveTo(110, 300); p.lineTo(110, 170); p.lineTo(230, 60); p.lineTo(350, 170); p.lineTo(350, 300); p.closePath(); } }
};
Engines.kiddraw = () => {
  const B = clickBits(), diff = S.settings.diff;
  const kinds = Object.keys(SHAPES), pool = diff === 'easy' ? kinds.slice(0, 3) : kinds;
  let tr, shape, col, picked = null, order = [], tries = 0, idle = 0;
  const say = () => `Возьми ${col[0]} карандаш и обведи ${SHAPES[shape].name}. Начинай с зелёной точки.`;
  function draw(ctx, mode) {
    const p = new Path2D(); SHAPES[shape].path(p); ctx.save();
    if (mode === 'core') { ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke(p); }
    else if (mode === 'tol') { ctx.lineWidth = 62; ctx.lineJoin = 'round'; ctx.strokeStyle = '#000'; ctx.stroke(p); }
    else if (mode === 'fill') { ctx.fill(p); }
    else { ctx.lineWidth = 6; ctx.setLineDash([2, 14]); ctx.lineCap = 'round'; ctx.strokeStyle = '#6c5cff'; ctx.stroke(p); ctx.setLineDash([]); const s = SHAPES[shape].start; ctx.fillStyle = '#2fc24a'; ctx.beginPath(); ctx.arc(s[0], s[1], 14, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('▶', s[0], s[1] + 5); }
    ctx.restore();
  }
  function nextShape() {
    if (!order.length) order = shufA([...pool]);
    shape = order.pop(); col = KID_COL[rint(0, KID_COL.length - 1)]; picked = null; tries = 0;
    $('#kBody').innerHTML = `<div class="kid-cv" id="kCv"></div><div class="kid-row" id="kPal">${KID_COL.map((c, i) => `<div class="kid-pal" data-i="${i}" style="background:${c[1]}" title="${c[0]}"></div>`).join('')}</div><div class="kid-row"><button class="kid-btn big" id="kClear">${t('kidClear')}</button><button class="kid-btn big" id="kOk">${t('kidDone')}</button></div><div class="kid-stars" id="kStars"></div>`;
    tr = makeTracer($('#kCv'), 460, 380); tr.set(draw, { brush: 26, color: col[1] });
    tr.enable(false);
    tr.onBlocked = () => { kidSay(`Сначала возьми ${col[0]} карандаш — нажми на ${col[0]} кружок внизу.`); document.querySelectorAll('.kid-pal')[KID_COL.indexOf(col)].classList.add('hint'); };
    tr.onDone(res => {
      if (E.over || !E.started) return;
      if (res.cover >= .7 && res.out <= .4) {
        tr.fill(draw, col[1] + 'aa'); const stars = res.cover >= .88 && res.out <= .22 ? 3 : res.cover >= .8 ? 2 : 1;
        $('#kStars').textContent = '⭐'.repeat(stars); beep(900, .12, 'triangle', .06); beep(1250, .15, 'triangle', .05); B.good(kidPts(stars * 5)); tr.enable(false); kidSay(cheer() + ' Получился ' + SHAPES[shape].name + '!');
        setTimeout(() => { if (!E.over) nextShape(); }, 1700);
      } else if (res.ink > 30) { clearTimeout(idle); idle = setTimeout(() => { if (!E.over) kidSay('Продолжай! Обведи фигуру по точкам до конца.', true); }, 3500); }
    });
    $('#kClear').onclick = () => { tr.clear(); $('#kStars').textContent = ''; };
    $('#kOk').onclick = kidWait(() => { const r = tr.eval(); if (!r.ink) { kidSay('Сначала обведи фигуру карандашом.'); return; } B.bad(); tries++; kidSay(r.cover < .7 ? 'Обведи фигуру по точкам до конца. Попробуй ещё!' : 'Рисуй ближе к точкам. Нажми «Стереть».'); if (r.out > .55 || tries >= 3) { tr.clear(); tries = 0; } });
    $('#kPal').onclick = ev => {
      const b = ev.target.closest('.kid-pal'); if (!b || E.over) return; const i = +b.dataset.i;
      document.querySelectorAll('.kid-pal').forEach(x => x.classList.remove('on', 'hint')); b.classList.add('on'); beep(600, .05, 'triangle', .04);
      if (KID_COL[i] === col) { picked = i; tr.setColor(col[1]); tr.enable(true); kidSay(`Правильно, ${col[0]} карандаш! Теперь обведи ${SHAPES[shape].name}.`); }
      else { tr.enable(false); B.bad(); kidSay(`Это ${KID_COL[i][0]}. Нужен ${col[0]}!`); }
    };
    kidSay(say());
  }
  const E = {
    html: clickHud(false) + `<div class="kid-stage">${kidBar()}<div id="kBody" class="kid-stage"></div></div><div class="side" id="side"></div>`,
    mount() { B.hud(); liveBoard($('#side'), me.id); kidBarWire(() => (shape ? say() : 'Сейчас начнём!'), 'kiddraw'); kidSay('Сейчас начнём! Смотри на экран.', true); },
    dbg: () => tr, col: () => col, begin() { nextShape(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { try { speechSynthesis.cancel(); } catch { } },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ---------- Пазл ---------- */
Engines.kidpuzzle = () => {
  const B = clickBits(), diff = S.settings.diff;
  const [cols, rows] = diff === 'easy' ? [2, 2] : diff === 'medium' ? [3, 2] : [3, 3];
  const PIC = [['🐱', '#7ed6ff', '#b9f27c'], ['🐶', '#ffd986', '#9be36b'], ['🚗', '#9ad8ff', '#7bd66a'], ['🏠', '#a8e0ff', '#8ee26f'], ['🐠', '#4fc3f7', '#0288d1'], ['🌸', '#ffe0f0', '#9be36b'], ['🦄', '#e1c6ff', '#b8f2a8'], ['🐘', '#ffeaa8', '#c5e88a'], ['🚀', '#1b1b5e', '#3a3a9e'], ['🦋', '#c6f0ff', '#aef28a']];
  let tiles = [], sel = -1, pic, order = [], moves = 0, wide = 460, high = Math.round(460 * rows / cols * (cols === 3 && rows === 2 ? 1 : 1)), full, tw, th, cnt = 0, tip = -1;
  const DECO = ['⭐', '☁️', '🌼', '🦋', '🎈', '🍀', '☀️', '🌈'];
  function paint(i) {
    const [em, c1, c2] = PIC[i], c = document.createElement('canvas'); c.width = 460; c.height = 360; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 360); g.addColorStop(0, c1); g.addColorStop(.7, c1); g.addColorStop(.7, c2); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, 460, 360);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '60px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    const rnd = (a) => { let s = (i + 1) * 9301 + a * 49297; s = (s * 233280 + 1) % 233280; return s / 233280; };
    for (let k = 0; k < 7; k++) { x.globalAlpha = .9; x.fillText(DECO[(i + k) % DECO.length], 30 + rnd(k) * 400, 30 + rnd(k + 9) * 300); }
    x.globalAlpha = 1; x.font = '210px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; x.fillText(em, 230, 190);
    return c;
  }
  function build() {
    if (!order.length) order = shufA(PIC.map((_, i) => i));
    pic = order.pop(); full = paint(pic); sel = -1; moves = 0; tip = -1;
    const n = cols * rows; tw = 460 / cols; th = 360 / rows;
    let perm; do { perm = shufA([...Array(n).keys()]); } while (perm.every((v, i) => v === i) || n > 1 && perm.filter((v, i) => v === i).length > n / 2);
    tiles = perm;                                  // tiles[pos] = номер куска, лежащего на месте pos
    const g = $('#kGrid'); g.style.gridTemplateColumns = `repeat(${cols},1fr)`; g.innerHTML = '';
    for (let pos = 0; pos < n; pos++) { const c = document.createElement('canvas'); c.width = tw; c.height = th; c.dataset.pos = pos; g.appendChild(c); }
    $('#kRef').getContext('2d').drawImage(full, 0, 0, 130, 105);
    drawAll(); kidSay(`Собери картинку. Нажми на кусочек, потом на другой.`);
  }
  function drawAll() {
    [...$('#kGrid').children].forEach((c, pos) => {
      const k = tiles[pos], x = c.getContext('2d'); x.clearRect(0, 0, tw, th);
      x.drawImage(full, (k % cols) * tw, Math.floor(k / cols) * th, tw, th, 0, 0, tw, th);
      c.classList.toggle('ok', k === pos); c.classList.toggle('sel', pos === sel); c.classList.toggle('tip', pos === tip);
    });
  }
  function click(pos) {
    if (E.over || !E.started || tiles[pos] === pos) return;
    tip = -1;
    if (sel < 0) { sel = pos; beep(600, .05, 'triangle', .04); drawAll(); return; }
    if (sel === pos) { sel = -1; drawAll(); return; }
    const before = tiles.filter((v, i) => v === i).length;
    [tiles[sel], tiles[pos]] = [tiles[pos], tiles[sel]]; sel = -1; moves++;
    const after = tiles.filter((v, i) => v === i).length; drawAll();
    if (after > before) { beep(900, .1, 'triangle', .06); B.good(6); kidSay(after > before + 1 ? 'Два кусочка встали на места!' : cheer()); } else beep(400, .05, 'sine', .04);
    if (after === tiles.length) { B.good(kidPts(tiles.length * 3)); kidSay('Картинка собрана! ' + cheer()); beep(1200, .3, 'triangle', .07); setTimeout(() => { if (!E.over) build(); }, 1600); }
  }
  function hint() {
    const wrongPos = tiles.map((v, i) => v === i ? -1 : i).filter(i => i >= 0); if (!wrongPos.length) return;
    const p = wrongPos[0]; tip = tiles.indexOf(p); sel = -1; drawAll();   // подсветка кусочка, который надо поставить на место p, и подсказка где он должен лежать
    const cell = $('#kGrid').children[p]; cell.classList.add('tip'); kidSay('Вот этот кусочек должен встать сюда — на голубую рамку.');
  }
  const E = {
    html: clickHud(false) + `<div class="kid-stage">${kidBar()}<div class="kid-row"><canvas id="kRef" class="kid-ref" width="130" height="105"></canvas><div style="max-width:220px" class="muted">Вот такая картинка должна получиться</div><button class="kid-btn big" id="kHint">💡 Подсказка</button></div><div class="kid-pz" id="kGrid"></div></div><div class="side" id="side"></div>`,
    mount() { B.hud(); liveBoard($('#side'), me.id); kidBarWire(() => 'Нажми на один кусочек, потом на другой. Они поменяются местами. Собери картинку как маленький образец.', 'kidpuzzle'); kidSay('Сейчас начнём! Смотри на экран.', true); $('#kGrid').onclick = ev => { const c = ev.target.closest('canvas'); if (c) click(+c.dataset.pos); }; $('#kHint').onclick = hint; },
    begin() { build(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { try { speechSynthesis.cancel(); } catch { } },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};


/* =====================================================================
   Адрес для учеников: понятный выбор адреса, подсказки, доступ в брандмауэре Windows
   ===================================================================== */
Object.assign(T.ru, {
  netOther: 'Если у учеников не открывается, попробуйте другой адрес:', netHost: 'Это компьютер',
  netFwBad: 'Windows не пускает учеников на этот компьютер — поэтому страница «грузится и грузится».', netFwBtn: '🔓 Разрешить доступ ученикам', netFwWait: 'Нажмите «Да» в окне Windows, потом обновите страницу у ученика.',
  netCopy: '📋 Скопировать ссылку', netCopied: 'Скопировано!', netHelp: '❓ Ученики не могут открыть ссылку?',
  netH1: 'Ученик и учитель должны быть в одной Wi-Fi сети (не «гостевой» и не мобильный интернет).',
  netH2: 'Адрес пишется в строке браузера целиком, вместе с «:3000» (двоеточие и цифры в конце).',
  netH3: 'Выключите VPN на компьютере учителя и ученика. Адреса, которые начинаются на 26., 25. или 100., — это VPN, они не подойдут.',
  netH4: 'Если Windows спросил «Разрешить доступ?», нужно нажать «Разрешить». Или нажмите кнопку «Разрешить доступ ученикам» выше.',
  netH5: 'В школьном Wi-Fi иногда стоит «изоляция клиентов»: устройства не видят друг друга. Тогда попросите администратора выключить её или раздайте Wi-Fi с телефона.',
  netPrivate: 'обычный Wi-Fi', netVirt: 'виртуальная сеть'
});
function netBlock() {
  const i = info || { ips: [], nets: [], port: location.port };
  const nets = i.nets && i.nets.length ? i.nets : (i.ips || []).map(ip => ({ ip, score: 1 }));
  const pub = i.publicUrl ? String(i.publicUrl).replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  const best = nets[0], url = pub || (best ? best.ip + ':' + i.port : location.host), others = pub ? [] : nets.slice(1);
  window.__netUrl = (pub ? 'https://' : 'http://') + url;
  return `<div class="muted" style="font-size:13px">${t('studentsGo')}</div>
    <div style="font-size:26px;font-weight:800;color:var(--cyan);word-break:break-all">${esc(url)}</div>
    <div class="row" style="margin-top:6px"><button class="sm gray" onclick="netCopy(this)">${t('netCopy')}</button>${i.host ? `<span class="muted" style="font-size:13px">${t('netHost')}: ${esc(i.host)}</span>` : ''}</div>
    ${others.length ? `<div class="muted" style="font-size:13px;margin-top:8px">${t('netOther')}</div><div style="font-size:16px;font-weight:700">${others.map(n => esc(n.ip + ':' + i.port) + ` <span class="muted" style="font-weight:400">(${n.score > 0 ? t('netPrivate') : t('netVirt')})</span>`).join('<br>')}</div>` : ''}
    ${i.win && i.fw === false ? `<div class="err" style="margin-top:8px;text-align:left">⚠ ${t('netFwBad')}<br><button class="lime" style="margin-top:6px" onclick="netFw(this)">${t('netFwBtn')}</button></div>` : ''}
    <details style="margin-top:8px"><summary class="muted" style="cursor:pointer">${t('netHelp')}</summary><ol class="muted" style="font-size:13px;padding-left:18px;margin:6px 0">${[1, 2, 3, 4, 5].map(n => `<li>${t('netH' + n)}</li>`).join('')}</ol></details>`;
}
function netCopy(btn) { try { navigator.clipboard.writeText(window.__netUrl); btn.textContent = t('netCopied'); setTimeout(() => { btn.textContent = t('netCopy'); }, 1500); } catch { } }
async function netFw(btn) {
  btn.disabled = true; btn.textContent = t('netFwWait');
  try { await api('/api/firewall', {}, pin); } catch (e) { btn.textContent = e.message; return; }
  setTimeout(async () => { try { info = await (await fetch('/api/info')).json(); const b = $('#netBox'); if (b) b.innerHTML = netBlock(); } catch { } }, 6000);
}
