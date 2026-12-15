'use strict';
/* Дополнения: пары, новые игры, значки, отчёт, план урока, списки слов, домашнее задание */

/* ======================= ПЕРЕВОДЫ ======================= */
Object.assign(T.ru, {
  duo_n: 'Эстафета вдвоём', duo_d: 'Случайные пары. Печатаете слова по очереди: сначала ты, потом напарник!',
  duel_n: 'Дуэль', duel_d: 'Случайные пары соперников. Кто первым напечатает слово — получает очки.',
  whatsgone_n: 'Что пропало?', whatsgone_d: 'Запомни картинки. Одна исчезнет — нажми, какая!',
  places_n: 'Где горело?', places_d: 'Запомни, какие клетки загорелись, и нажми их.',
  recall_n: 'Запомни слова', recall_d: 'Запомни несколько слов, а потом напечатай их по порядку. Esc — подсмотреть.',
  clicktype_n: 'Кликни и напечатай', clicktype_d: 'Найди слово из задания, нажми на него мышкой, а потом напечатай.',
  keys_n: 'Тренажёр клавиш', keys_d: 'Нажимай подсвеченную клавишу нужным пальцем.',
  sentences_n: 'Предложения', sentences_d: 'Печатай предложения целиком: с большими буквами и знаками.',
  dictation_n: 'Диктант', dictation_d: 'Послушай слово и напечатай его. Tab — повторить.',
  cat_pair: 'Команды и пары', cat_mix: 'Память + клик + печать',
  yourTurn: 'ТВОЙ ХОД!', mateTurn: 'Печатает напарник:', partner: 'Напарник', rival: 'Соперник', alone: 'Ты один',
  pickBtn: '🎲 Выбрать ученика', picked: 'Выбран', pickedYou: 'Выбрали тебя!',
  planBtn: '📋 План урока', planHint: 'Нажимайте на игры по порядку. Они запустятся одна за другой с паузой 12 секунд.', planStart: '▶ Запустить план', planClear: 'Очистить', planNow: 'План: игра {i} из {n}',
  lists: 'Мои списки слов', listPick: '— выбрать список —', listSave: '💾 Сохранить список', listDel: '✖ Удалить', listName: 'Название списка (например, Животные)',
  homework: '🏠 Играть одному (домашнее задание)', soloStart: '▶ Начать', soloAgain: '🔁 Играть ещё раз', avatar: 'Выбери своего героя', enterName: 'Сначала напиши своё имя',
  b10: '🎮 10 игр', b50: '🏅 50 игр', bVar: '🌈 5 разных игр', bAcc: '🎯 Точность 95%', bFast: '🚀 20 слов/мин', bSum: '💰 1000 баллов', badgesT: 'Значки', noBadges: 'Значков пока нет',
  weekT: 'За 7 дней', allT: 'За всё время', report: 'Отчёт', byDay: 'По дням', date: 'Дата', rounds: 'Раундов', hardKeys: 'Трудные буквы (ошибки)', close: 'Закрыть', noData: 'Пока нет данных',
  say: '🔊 Повторить', tapSay: 'Нажми «Повторить», чтобы услышать слово', noVoice: 'Нет голоса для этого языка — слово появится на секунду', peekHint: 'Запоминай…', typeNow: 'Печатай по памяти!', findWord: 'Найди и нажми:', nowType: 'Теперь напечатай!', whichGone: 'Что пропало?', memorize: 'Запоминай!', finger: 'Палец',
  f0: 'левый мизинец', f1: 'левый безымянный', f2: 'левый средний', f3: 'левый указательный', f6: 'правый указательный', f7: 'правый средний', f8: 'правый безымянный', f9: 'правый мизинец'
});
Object.assign(T.en, {
  duo_n: 'Pair Relay', duo_d: 'Random pairs. Type words in turns: you, then your partner!',
  duel_n: 'Duel', duel_d: 'Random rival pairs. Whoever types the word first gets the points.',
  whatsgone_n: "What's Gone?", whatsgone_d: 'Remember the pictures. One disappears — click which one!',
  places_n: 'Which Lit Up?', places_d: 'Remember which cells lit up and click them.',
  recall_n: 'Remember Words', recall_d: 'Remember a few words, then type them in order. Esc to peek.',
  clicktype_n: 'Click and Type', clicktype_d: 'Find the asked word, click it, then type it.',
  keys_n: 'Key Trainer', keys_d: 'Press the highlighted key with the right finger.',
  sentences_n: 'Sentences', sentences_d: 'Type whole sentences with capitals and punctuation.',
  dictation_n: 'Dictation', dictation_d: 'Listen to the word and type it. Tab to repeat.',
  cat_pair: 'Teams and pairs', cat_mix: 'Memory + click + typing',
  yourTurn: 'YOUR TURN!', mateTurn: 'Your partner is typing:', partner: 'Partner', rival: 'Rival', alone: 'You are alone',
  pickBtn: '🎲 Pick a student', picked: 'Picked', pickedYou: 'You were picked!',
  planBtn: '📋 Lesson plan', planHint: 'Click games in order. They run one after another with a 12 second break.', planStart: '▶ Run plan', planClear: 'Clear', planNow: 'Plan: game {i} of {n}',
  lists: 'My word lists', listPick: '— choose a list —', listSave: '💾 Save list', listDel: '✖ Delete', listName: 'List name (for example, Animals)',
  homework: '🏠 Play alone (homework)', soloStart: '▶ Start', soloAgain: '🔁 Play again', avatar: 'Pick your hero', enterName: 'Write your name first',
  b10: '🎮 10 games', b50: '🏅 50 games', bVar: '🌈 5 different games', bAcc: '🎯 95% accuracy', bFast: '🚀 20 wpm', bSum: '💰 1000 points', badgesT: 'Badges', noBadges: 'No badges yet',
  weekT: 'Last 7 days', allT: 'All time', report: 'Report', byDay: 'By day', date: 'Date', rounds: 'Rounds', hardKeys: 'Hard letters (mistakes)', close: 'Close', noData: 'No data yet',
  say: '🔊 Repeat', tapSay: 'Press Repeat to hear the word', noVoice: 'No voice for this language — the word will flash for a second', peekHint: 'Remember…', typeNow: 'Type from memory!', findWord: 'Find and click:', nowType: 'Now type it!', whichGone: "What's gone?", memorize: 'Remember!', finger: 'Finger',
  f0: 'left pinky', f1: 'left ring', f2: 'left middle', f3: 'left index', f6: 'right index', f7: 'right middle', f8: 'right ring', f9: 'right pinky'
});
Object.assign(T.uz, {
  duo_n: 'Juftlik estafetasi', duo_d: "Tasodifiy juftliklar. So'zlarni navbat bilan yozasiz!",
  duel_n: 'Duel', duel_d: "Tasodifiy raqiblar. So'zni kim birinchi yozsa, ochko oladi.",
  whatsgone_n: "Nima yo'qoldi?", whatsgone_d: "Rasmlarni eslab qol. Bittasi yo'qoladi — qaysi biri?",
  places_n: 'Qayeri yondi?', places_d: 'Qaysi kataklar yonganini eslab, bos.',
  recall_n: "So'zlarni eslab qol", recall_d: "Bir nechta so'zni eslab, tartib bilan yoz. Esc — qarash.",
  clicktype_n: 'Bos va yoz', clicktype_d: "Aytilgan so'zni top, bos va yoz.",
  keys_n: 'Klavish mashqi', keys_d: "Yongan klavishni to'g'ri barmoq bilan bos.",
  sentences_n: 'Gaplar', sentences_d: "Gaplarni bosh harf va tinish belgilari bilan yoz.",
  dictation_n: 'Diktant', dictation_d: "So'zni eshitib yoz. Tab — takrorlash.",
  cat_pair: 'Jamoa va juftliklar', cat_mix: 'Xotira + bosish + yozish',
  yourTurn: 'SENING NAVBATING!', mateTurn: 'Sherigingiz yozmoqda:', partner: 'Sherik', rival: 'Raqib', alone: "Sen yolg'izsan",
  pickBtn: "🎲 O'quvchi tanlash", picked: 'Tanlandi', pickedYou: 'Seni tanlashdi!',
  planBtn: '📋 Dars rejasi', planHint: "O'yinlarni tartib bilan bosing. Ular 12 soniya tanaffus bilan ketma-ket boshlanadi.", planStart: '▶ Rejani boshlash', planClear: 'Tozalash', planNow: "Reja: {n} dan {i}-o'yin",
  lists: "Mening so'z ro'yxatlarim", listPick: "— ro'yxatni tanlang —", listSave: '💾 Saqlash', listDel: "✖ O'chirish", listName: "Ro'yxat nomi (masalan, Hayvonlar)",
  homework: "🏠 Yolg'iz o'ynash (uy vazifasi)", soloStart: '▶ Boshlash', soloAgain: "🔁 Yana o'ynash", avatar: 'Qahramoningni tanla', enterName: 'Avval ismingni yoz',
  b10: "🎮 10 o'yin", b50: "🏅 50 o'yin", bVar: "🌈 5 xil o'yin", bAcc: '🎯 95% aniqlik', bFast: "🚀 20 so'z/daq", bSum: '💰 1000 ball', badgesT: 'Nishonlar', noBadges: "Hozircha nishon yo'q",
  weekT: "So'nggi 7 kun", allT: 'Butun vaqt', report: 'Hisobot', byDay: "Kunlar bo'yicha", date: 'Sana', rounds: 'Raundlar', hardKeys: 'Qiyin harflar (xatolar)', close: 'Yopish', noData: "Ma'lumot yo'q",
  say: '🔊 Takrorlash', tapSay: "So'zni eshitish uchun «Takrorlash» tugmasini bos", noVoice: "Bu til uchun ovoz yo'q — so'z bir soniya ko'rinadi", peekHint: 'Eslab qol…', typeNow: 'Xotiradan yoz!', findWord: 'Top va bos:', nowType: 'Endi yoz!', whichGone: "Nima yo'qoldi?", memorize: 'Eslab qol!', finger: 'Barmoq',
  f0: 'chap jimjiloq', f1: 'chap nomsiz', f2: "chap o'rta", f3: "chap ko'rsatkich", f6: "o'ng ko'rsatkich", f7: "o'ng o'rta", f8: "o'ng nomsiz", f9: "o'ng jimjiloq"
});

/* ======================= СПИСОК ИГР ======================= */
Object.assign(MODE_ICO, { duo: '🤝', duel: '⚔️', whatsgone: '🫥', places: '💡', recall: '🗂️', clicktype: '👆', keys: '⌨️', sentences: '📝', dictation: '🗣️' });
MODE_KEYS.push('duo', 'duel', 'whatsgone', 'places', 'recall', 'clicktype', 'keys', 'sentences', 'dictation');
const cat = id => MODE_CATS.find(c => c.id === id);
cat('type').modes = cat('type').modes.filter(m => m !== 'team').concat('sentences');
cat('keys').modes.push('keys');
MODE_CATS.unshift({ id: 'pair', modes: ['team', 'duo', 'duel'] }, { id: 'mix', modes: ['clicktype', 'recall', 'whatsgone', 'places', 'dictation'] });
CLICK_MODES.push('whatsgone', 'places');

const myRow = () => S.players.find(p => p.id === me.id) || {};
const wordStart = () => (myRow().idx || 0) * 23;
const flashBad = el => { el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04); };
const okSpans = (w, pos, mask) => [...w].map((c, i) => `<span class="${i < pos ? 'ok' : ''}">${esc(i < pos || !mask ? c : mask)}</span>`).join('');
const stdHud = () => `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>`;

/* общая основа для печатных игр */
function typing() {
  const st = { score: 0, combo: 0, err: 0, correct: 0 };
  st.hud = () => { $('#hS').textContent = st.score; $('#hC').textContent = 'x' + st.combo; };
  st.stat = () => calc(st.correct, st.err, nowS() - S.startAt);
  st.send = () => { const c = st.stat(); push({ score: st.score, wpm: c.wpm, acc: c.acc, progress: st.correct }); };
  st.tick = el => { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); const w = $('#hW'); if (w) w.textContent = st.stat().wpm; st.send(); };
  st.good = pts => { st.combo++; st.score += pts + Math.min(st.combo, 10) * 5; st.hud(); st.send(); flush(); beep(900, .08, 'triangle', .06); };
  st.bad = el => { st.err++; st.combo = 0; st.hud(); flashBad(el); };
  st.char = n => { st.correct++; beep(520 + n * 30, .03, 'square', .02); };
  return st;
}

/* ======================= ПАРЫ: эстафета и дуэль ======================= */
function pairGame(kind) {
  const words = S.content.words, L = words.length, st = typing();
  let pos = 0, seen = -1, sending = false, wc, info, board;
  const myK = () => (S.pairs || []).findIndex(x => x.ids.includes(me.id));
  const pr = () => (S.pairs || [])[myK()] || { ids: [me.id], pos: 0 };
  const alive = () => pr().ids.filter(id => S.players.some(p => p.id === id));
  const myTurn = () => kind === 'duel' || alive()[pr().pos % alive().length] === me.id;
  const word = () => words[(myK() * 37 + pr().pos) % L];
  function draw() {
    if (!wc) return;
    if (pr().pos !== seen) { seen = pr().pos; pos = 0; sending = false; }
    const mates = alive().filter(id => id !== me.id).map(id => S.players.find(p => p.id === id));
    const turn = S.players.find(p => p.id === alive()[pr().pos % alive().length]);
    const names = mates.length ? `${t(kind === 'duo' ? 'partner' : 'rival')}: ${mates.map(p => p.emoji + ' ' + esc(p.name)).join(', ')}` : t('alone');
    info.innerHTML = `<span class="pill">${names}</span> ${kind === 'duo' ? `<span class="pill ${myTurn() ? 'g' : 'y'}">${myTurn() ? t('yourTurn') : t('mateTurn') + ' ' + esc(turn ? turn.name : '')}</span>` : mates.map(p => `<span class="pill r">${esc(p.name)}: ${p.score}</span>`).join(' ')}`;
    wc.innerHTML = okSpans(word(), pos);
    wc.style.opacity = myTurn() ? 1 : .4;
    $('#hS').textContent = myRow().score || 0;
  }
  return {
    html: `<div id="pinfo" style="text-align:center;margin-bottom:10px"></div><div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div><div class="word" id="wc"></div><div class="hint">${t(kind + '_d')}</div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); info = $('#pinfo'); board = $('#side'); draw(); liveBoard(board, me.id); },
    begin() { }, onSnap() { draw(); liveBoard(board, me.id); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); const c = st.stat(); $('#hW').textContent = c.wpm; push({ wpm: c.wpm, acc: c.acc }); },
    key(e) {
      if (sending || !myTurn() || e.key.length !== 1) return;
      const w = word();
      if (e.key.toLowerCase() !== w[pos]) { st.err++; flashBad(wc); return; }
      pos++; st.char(pos); wc.innerHTML = okSpans(w, pos);
      if (pos >= w.length) {
        sending = true;
        api('/api/pair', { code: me.code, id: me.id, pos: seen }).then(r => { if (r.ok) beep(900, .08, 'triangle', .06); else { sending = false; pos = 0; draw(); } }).catch(() => { sending = false; });
      }
    }
  };
}
Engines.duo = () => pairGame('duo');
Engines.duel = () => pairGame('duel');

/* ======================= ТРЕНАЖЁР КЛАВИШ ======================= */
const LAYOUT = { ru: ['йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбю'], en: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], uz: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'] };
const FCOL = ['#ff4fa3', '#ff8a3d', '#ffd23f', '#b6ff3b', 0, 0, '#3ddc5a', '#27e1ff', '#7f9bff', '#a77bff'];
const fingerOf = i => [0, 1, 2, 3, 3, 6, 6, 7, 8, 9][Math.min(i, 9)];
Engines.keys = () => {
  const rows = LAYOUT[S.settings.lang], diff = S.settings.diff, st = typing();
  const pool = diff === 'easy' ? rows[1] : diff === 'medium' ? rows[1] + rows[0] : rows.join('');
  let cur = '', big, fin;
  function next() {
    let c; do c = pool[Math.random() * pool.length | 0]; while (c === cur); cur = c;
    big.textContent = cur.toUpperCase();
    document.querySelectorAll('.kk').forEach(k => k.classList.toggle('on', k.dataset.k === cur));
    const row = rows.find(r => r.includes(cur)); fin.textContent = t('finger') + ': ' + t('f' + fingerOf(row.indexOf(cur)));
  }
  return {
    html: stdHud() + `<div class="big-letter" id="bl"></div><div class="hint" id="fin" style="font-size:20px"></div><div class="kb">${rows.map((r, ri) => `<div class="kr" style="margin-left:${ri * 22}px">${[...r].map((c, i) => `<div class="kk" data-k="${c}" style="background:${FCOL[fingerOf(i)]}">${c.toUpperCase()}</div>`).join('')}</div>`).join('')}</div><div class="side" id="side"></div>`,
    mount() { big = $('#bl'); fin = $('#fin'); next(); liveBoard($('#side'), me.id); },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); }, frame(dt, el) { st.tick(el); },
    expected: () => cur,
    key(e) {
      if (e.key.length !== 1) return;
      if (e.key.toLowerCase() === cur) { st.char(1); st.good(5); next(); } else st.bad(big);
    }
  };
};

/* ======================= ПРЕДЛОЖЕНИЯ ======================= */
Engines.sentences = () => {
  const list = S.content.sentences || ['…'], st = typing();
  let n = (myRow().idx || 0), pos = 0, cur = '', box;
  const norm = c => c.replace(/[’‘ʻ`]/g, "'").replace(/ё/g, 'е').replace(/Ё/g, 'Е').replace(/[—–]/g, '-');
  function draw() { box.innerHTML = [...cur].map((c, i) => `<span class="${i < pos ? 'ok' : i === pos ? 'cur' : ''}">${esc(c)}</span>`).join(''); }
  function next() { cur = list[n % list.length]; pos = 0; draw(); }
  return {
    html: stdHud() + `<div class="sent" id="sb"></div><div class="hint">${t('sentences_d')}</div><div class="side" id="side"></div>`,
    mount() { box = $('#sb'); next(); liveBoard($('#side'), me.id); },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); }, frame(dt, el) { st.tick(el); },
    expected: () => cur[pos],
    key(e) {
      if (e.key.length !== 1) return;
      if (norm(e.key) === norm(cur[pos])) {
        pos++; st.char(pos % 8);
        if (pos >= cur.length) { st.good(cur.length * 3); n++; next(); } else draw();
      } else st.bad(box);
    }
  };
};

/* ======================= ЗАПОМНИ СЛОВА ======================= */
Engines.recall = () => {
  const words = S.content.words, L = words.length, diff = S.settings.diff, st = typing();
  const N = { easy: 2, medium: 3, hard: 4 }[diff];
  let at = wordStart(), set = [], wi = 0, pos = 0, showUntil = 0, wc, head;
  function draw() {
    const show = performance.now() < showUntil;
    head.textContent = show ? t('peekHint') : t('typeNow');
    wc.innerHTML = set.map((w, i) => `<div style="font-size:48px">${i < wi ? `<span class="ok">${esc(w)}</span>` : i === wi ? okSpans(w, pos, show ? '' : '•') : show ? `<span>${esc(w)}</span>` : '<span>• • •</span>'}</div>`).join('');
  }
  const peek = ms => { showUntil = performance.now() + ms; draw(); };
  function next() { set = Array.from({ length: N }, () => words[at++ % L]); wi = 0; pos = 0; peek((2500 + N * 2200) * memK()); }
  let shown = true;
  return {
    html: stdHud() + `<div class="simon-s" id="rh"></div><div class="word" id="wc" style="padding:16px"></div><div class="hint">${t('recall_d')}</div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); head = $('#rh'); next(); liveBoard($('#side'), me.id); },
    begin() { peek((2500 + N * 2200) * memK()); }, onSnap() { liveBoard($('#side'), me.id); },
    frame(dt, el) { st.tick(el); const s = performance.now() < showUntil; if (s !== shown) { shown = s; draw(); } },
    key(e) {
      if (e.key === 'Escape') { st.combo = 0; st.hud(); peek(2000 * memK()); return; }
      if (e.key.length !== 1 || e.key === ' ') return;
      const w = set[wi];
      if (e.key.toLowerCase() !== w[pos]) { st.bad(wc); return; }
      showUntil = 0; pos++; st.char(pos);
      if (pos >= w.length) {
        wi++; pos = 0;
        if (wi >= set.length) { st.good(N * 25); next(); return; }
      }
      draw();
    }
  };
};

/* ======================= КЛИКНИ И НАПЕЧАТАЙ ======================= */
Engines.clicktype = () => {
  const words = [...new Set(S.content.words)], st = typing();
  let target = '', picked = false, pos = 0, ask, cloud;
  const head = () => { ask.innerHTML = picked ? `${t('nowType')} ${okSpans(target, pos)}` : `${t('findWord')} <b style="color:var(--yel)">${esc(target)}</b>`; };
  function next() {
    const set = shufA(words.slice()).slice(0, 9);
    target = set[Math.random() * set.length | 0]; picked = false; pos = 0;
    cloud.innerHTML = set.map(w => `<button data-w="${esc(w)}">${esc(w)}</button>`).join(''); head();
  }
  const E = {
    html: stdHud() + `<div class="word" id="ask" style="font-size:40px;padding:16px;margin-bottom:14px"></div><div class="wcloud" id="cl"></div><div class="hint">${t('clicktype_d')}</div><div class="side" id="side"></div>`,
    mount() {
      ask = $('#ask'); cloud = $('#cl'); next(); liveBoard($('#side'), me.id);
      cloud.addEventListener('click', ev => {
        const b = ev.target.closest('button'); if (!b || picked || E.over) return;
        b.blur();
        if (b.dataset.w === target) { picked = true; b.classList.add('sel'); beep(700, .06, 'triangle', .05); head(); } else st.bad(ask);
      });
    },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); }, frame(dt, el) { st.tick(el); },
    key(e) {
      if (!picked || e.key.length !== 1) return;
      if (e.key.toLowerCase() !== target[pos]) { st.bad(ask); return; }
      pos++; st.char(pos);
      if (pos >= target.length) { st.good(target.length * 10 + 10); next(); } else head();
    }
  };
  return E;
};

/* ======================= ДИКТАНТ ======================= */
Engines.dictation = () => {
  const words = S.content.words, L = words.length, st = typing(), lang = { ru: 'ru', en: 'en', uz: 'uz' }[S.settings.lang];
  let at = wordStart(), w = '', pos = 0, flashUntil = 0, flashing = false, wc, note;
  const voice = () => window.speechSynthesis && speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(lang));
  const draw = () => { wc.innerHTML = okSpans(w, pos, flashing ? '' : '•'); };
  let player = null;
  const url = x => '/api/tts?lang=' + lang + '&text=' + encodeURIComponent(x);
  function fallback() {
    const v = voice();
    if (v) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.voice = v; u.lang = v.lang; u.rate = .8; speechSynthesis.speak(u); note.textContent = ''; }
    else { flashUntil = performance.now() + (900 + w.length * 80) * memK(); note.textContent = t('noVoice'); }
  }
  // сначала звук с компьютера учителя, затем голос браузера, в крайнем случае показываем слово
  function say() {
    if (muted) { flashUntil = performance.now() + 900 + w.length * 80; return; }
    const word = w;
    if (player) player.pause();
    player = new Audio(url(word));
    note.textContent = '';
    player.onerror = () => { if (word === w) fallback(); };
    player.play().catch(err => { if (word !== w) return; if (err && err.name === 'NotAllowedError') note.textContent = t('tapSay'); else if (err && err.name !== 'AbortError') fallback(); });
  }
  function next() { w = words[at++ % L]; pos = 0; draw(); }
  const E = {
    html: stdHud() + `<div class="word" id="wc"></div><div style="text-align:center;margin-top:14px"><button class="pink" id="sayb">${t('say')}</button></div><div class="hint" id="note"></div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); note = $('#note'); next(); liveBoard($('#side'), me.id); $('#sayb').onclick = ev => { ev.target.blur(); if (!E.over) say(); }; },
    begin() { say(); }, onSnap() { liveBoard($('#side'), me.id); },
    stop() { if (player) player.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); },
    frame(dt, el) { st.tick(el); const f = performance.now() < flashUntil; if (f !== flashing) { flashing = f; draw(); } },
    key(e) {
      if (e.key === 'Tab') { e.preventDefault(); say(); return; }
      if (e.key.length !== 1 || e.key === ' ') return;
      if (e.key.toLowerCase() !== w[pos]) { st.bad(wc); return; }
      pos++; st.char(pos); draw();
      if (pos >= w.length) { st.good(w.length * 12); next(); say(); }
    }
  };
  return E;
};

/* ======================= ЧТО ПРОПАЛО? ======================= */
const PICS = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦁', '🐵', '🐰', '🍎', '🍌', '🍓', '⚽', '🚀', '🚗', '🎈', '⭐', '🌙', '🌸', '🎁', '🔑'];
Engines.whatsgone = () => {
  const diff = S.settings.diff, B = clickBits(), N = { easy: 4, medium: 6, hard: 8 }[diff], SHOW = { easy: 8000, medium: 6500, hard: 5000 }[diff];
  let gone = '', ready = false, timer = 0, head, seq, opts;
  function round() {
    if (E.over) return;
    const all = shufA(PICS.slice()), set = all.slice(0, N); ready = false;
    head.textContent = t('memorize'); seq.innerHTML = set.map(x => `<span>${x}</span>`).join(''); opts.innerHTML = '';
    timer = setTimeout(() => {
      gone = set[Math.random() * N | 0];
      head.textContent = t('whichGone');
      seq.innerHTML = shufA(set.filter(x => x !== gone)).map(x => `<span>${x}</span>`).join('');
      opts.innerHTML = shufA([gone, ...all.slice(N, N + 3)]).map(x => `<button class="opt" data-v="${x}">${x}</button>`).join('');
      ready = true;
    }, SHOW * memK());
  }
  const E = {
    html: clickHud(false) + `<div class="simon-s" id="wh"></div><div class="word" style="padding:20px 8px"><div class="seq" id="sq"></div></div><div class="opts" id="co"></div><div class="hint">${t('whatsgone_d')}</div><div class="side" id="side"></div>`,
    mount() {
      head = $('#wh'); seq = $('#sq'); opts = $('#co'); B.hud(); liveBoard($('#side'), me.id);
      opts.addEventListener('pointerdown', ev => {
        const b = ev.target.closest('.opt'); if (!b || !ready || E.over) return;
        ready = false;
        if (b.dataset.v === gone) { beep(900, .1, 'triangle', .06); B.good(20 + N * 2); } else { B.bad(); b.classList.add('wrong'); }
        head.textContent = (b.dataset.v === gone ? '✅ ' : '❌ ') + gone; timer = setTimeout(round, 1000);
      });
    },
    begin() { round(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { clearTimeout(timer); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ======================= ГДЕ ГОРЕЛО? ======================= */
Engines.places = () => {
  const diff = S.settings.diff, B = clickBits(), base = { easy: 3, medium: 4, hard: 5 }[diff];
  let lit = new Set(), found = 0, ready = false, rounds = 0, timer = 0, cells = [];
  function round() {
    if (E.over) return;
    const n = Math.min(9, base + Math.floor(rounds / 2));
    lit = new Set(shufA([...Array(16).keys()]).slice(0, n)); found = 0; ready = false;
    cells.forEach((c, i) => c.className = lit.has(i) ? 'lit' : '');
    timer = setTimeout(() => { cells.forEach(c => c.className = ''); ready = true; }, (2500 + n * 500) * memK());
  }
  const E = {
    html: clickHud(false) + `<div class="pgrid" id="pg">${'<div></div>'.repeat(16)}</div><div class="hint">${t('places_d')}</div><div class="side" id="side"></div>`,
    mount() {
      cells = [...$('#pg').children]; B.hud(); liveBoard($('#side'), me.id);
      cells.forEach((c, i) => c.addEventListener('pointerdown', () => {
        if (!ready || E.over || c.className) return;
        if (lit.has(i)) {
          c.className = 'good'; found++; beep(500 + found * 60, .05, 'triangle', .05); B.good(4);
          if (found === lit.size) { ready = false; rounds++; B.bonus(lit.size * 6); timer = setTimeout(round, 700); }
        } else {
          c.className = 'bad'; ready = false; B.bad(); cells.forEach((x, k) => { if (lit.has(k) && !x.className) x.className = 'lit'; }); timer = setTimeout(round, 1300);
        }
      }));
    },
    begin() { round(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { clearTimeout(timer); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ======================= ОШИБКИ ПО БУКВАМ (для отчёта) ======================= */
let missRound = '', missMap = {};
function expectedChar() {
  if (engine.expected) return engine.expected();
  const cur = document.querySelector('.textbox span.cur');
  if (cur) return cur.textContent;
  const spans = [...document.querySelectorAll('#wc > span')];
  if (spans.length && spans.every(s => s.textContent.length === 1)) { const s = spans.find(x => !x.classList.contains('ok')); return s ? s.textContent : ''; }
  return '';
}
document.addEventListener('keydown', e => {
  if (IS_ADMIN || !engine || !engine.started || engine.over || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || !me) return;
  if (['anagram', 'memory', 'hangman', 'chain'].includes(S.settings.mode)) return;
  const key = me.code + ':' + S.round;
  if (missRound !== key) { missRound = key; missMap = {}; }
  const want = String(expectedChar() || '').toLowerCase();
  if (/\p{L}/u.test(want) && want.length === 1 && e.key.toLowerCase() !== want) { missMap[want] = (missMap[want] || 0) + 1; push({ miss: missMap }); }
}, true);

/* ======================= АВАТАР, ДОМАШНЕЕ ЗАДАНИЕ ======================= */
const AVATARS = ['🚗', '🏎️', '🚓', '🚒', '🚜', '🚲', '🛸', '🚀', '🐢', '🐇', '🦄', '🐉', '🦊', '🐼', '🐸', '🦁'];
const myAva = () => { try { return localStorage.getItem('ava') || ''; } catch { return ''; } };
const apiBase = api;
api = function (path, body, pin) {
  if (path === '/api/join' && myAva()) body = Object.assign({ emoji: myAva() }, body);
  return apiBase(path, body, pin);
};
function soloModes() { return MODE_CATS.map(c => `<optgroup label="${esc(t('cat_' + c.id))}">${c.modes.filter(m => !['team', 'duo', 'duel'].includes(m)).map(m => `<option value="${m}">${MODE_ICO[m]} ${esc(t(m + '_n'))}</option>`).join('')}</optgroup>`).join(''); }
async function startSolo(settings) {
  const name = $('#jn') ? $('#jn').value.trim() : me.name;
  const prev = me && me.solo ? me : null;
  const r = await api('/api/solo', { name, emoji: myAva(), settings, code: prev ? prev.code : '', id: prev ? prev.id : '' });
  me = { id: r.id, code: r.code, name: r.name, emoji: r.emoji, solo: true, settings };
  sessionStorage.setItem('me', JSON.stringify(me));
  if (!prev) { view = ''; enterRoom(); }
}
function decorateJoin() {
  const card = $('#root .card'); if (!card || $('#avas')) return;
  $('#jb').parentElement.insertAdjacentHTML('beforebegin', `<label>${t('avatar')}</label><div class="avas" id="avas">${AVATARS.map(a => `<span class="ava ${a === myAva() ? 'on' : ''}">${a}</span>`).join('')}</div>`);
  $('#avas').onclick = ev => {
    const a = ev.target.closest('.ava'); if (!a) return;
    try { localStorage.setItem('ava', a.textContent); } catch { }
    document.querySelectorAll('.ava').forEach(x => x.classList.toggle('on', x === a));
  };
  card.insertAdjacentHTML('beforeend', `<a href="/ictera/" style="text-decoration:none"><button class="gray" style="width:100%;margin-bottom:10px">🎓 Мини-игры по информатике</button></a>`);
  card.insertAdjacentHTML('beforeend', `<button class="gray" id="hwb" style="width:100%">${t('homework')}</button><div id="hw" style="display:none">
    <label>${t('chooseGame')}</label><select id="sm">${soloModes()}</select>
    <label>${t('lang')}</label><select id="sl"><option value="ru">Русский</option><option value="en">English</option><option value="uz">Oʻzbekcha</option></select>
    <label>${t('diff')}</label><select id="sd"><option value="easy">${t('easy')}</option><option value="medium">${t('medium')}</option><option value="hard">${t('hard')}</option></select>
    <button class="lime" id="sgo" style="width:100%;margin-top:14px">${t('soloStart')}</button></div>`);
  $('#sl').value = LANG;
  $('#hwb').onclick = () => { const h = $('#hw'); h.style.display = h.style.display ? '' : 'none'; };
  $('#sgo').onclick = async () => {
    if (!$('#jn').value.trim()) { $('#je').textContent = t('enterName'); return; }
    const mode = $('#sm').value;
    try { await startSolo({ mode, lang: $('#sl').value, diff: $('#sd').value, duration: mode === 'race' || mode === 'sentences' ? 120 : 60 }); } catch (e) { $('#je').textContent = e.message; }
  };
}
const joinBase = joinScreen;
joinScreen = function (msg) { joinBase(msg); decorateJoin(); };

/* ======================= КОНФЕТТИ, ЗНАЧКИ, РЕЙТИНГ ======================= */
let partied = '';
function confetti() {
  const col = ['#ff4fa3', '#27e1ff', '#b6ff3b', '#ffd23f', '#a77bff'];
  for (let i = 0; i < 60; i++) {
    const d = document.createElement('div'); d.className = 'conf';
    d.style.cssText = `left:${Math.random() * 100}vw;background:${col[i % 5]};animation-duration:${1.8 + Math.random() * 1.8}s;animation-delay:${Math.random() * .6}s`;
    document.body.appendChild(d); setTimeout(() => d.remove(), 4500);
  }
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, .18, 'triangle', .07), i * 130));
}
const badgeHtml = list => (list || []).map(b => `<span class="badge">${t(b)}</span>`).join('');
let lbWeek = false;
loadLeaderboard = async function () { try { return await (await fetch('/api/leaderboard' + (lbWeek ? '?week=1' : ''))).json(); } catch { return []; } };
lbTable = function (list, meName, withKick) {
  const tabs = `<div class="row" style="justify-content:center;margin:8px 0"><button class="sm ${lbWeek ? 'gray' : 'lime'}" onclick="setWeek(false)">${t('allT')}</button><button class="sm ${lbWeek ? 'lime' : 'gray'}" onclick="setWeek(true)">${t('weekT')}</button></div>`;
  if (!list.length) return tabs + `<p class="muted">${t('lbEmpty')}</p>`;
  return tabs + `<table><tr><th>#</th><th>${t('lbName')}</th><th>${t('lbTotal')}</th><th>${t('lbGames')}</th>${withKick ? '<th></th>' : ''}</tr>` +
    list.map((e, i) => `<tr class="${meName && e.name.toLowerCase() === meName.toLowerCase() ? 'me' : ''}"><td>${['🥇', '🥈', '🥉'][i] || i + 1}</td><td class="n">${e.emoji} ${withKick ? `<a href="#" data-rep="${esc(e.name)}" style="color:var(--cyan)">${esc(e.name)}</a>` : esc(e.name)}<div>${badgeHtml(e.badges)}</div></td><td><b>${e.total}</b></td><td class="lbgs">${lbGames(e.games)}</td>${withKick ? `<td><button class="sm gray" data-rm="${esc(e.name)}">✖</button></td>` : ''}</tr>`).join('') + '</table>';
};
function setWeek(v) { lbWeek = v; if (IS_ADMIN) fillAdminLb(); else fillStudentLb(); }
document.addEventListener('click', ev => { const a = ev.target.closest('[data-rep]'); if (a) { ev.preventDefault(); showReport(a.dataset.rep); } });

async function showReport(name) {
  let r; try { r = await api('/api/stats/report', { name }, pin); } catch { return; }
  const days = {};
  for (const x of r.history) {
    const d = new Date(x.t).toLocaleDateString();
    const o = days[d] || (days[d] = { n: 0, wpm: 0, wn: 0, acc: 0 });
    o.n++; if (x.wpm > 0) { o.wpm += x.wpm; o.acc += x.acc; o.wn++; }
  }
  const miss = Object.entries(r.miss).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card"><h3>${t('report')}: ${esc(r.name)}</h3><p>${badgeHtml(r.badges) || `<span class="muted">${t('noBadges')}</span>`}</p>
    <h3>${t('byDay')}</h3>${r.history.length ? `<table><tr><th>${t('date')}</th><th>${t('rounds')}</th><th>${t('wpm')}</th><th>${t('acc')}</th></tr>${Object.entries(days).map(([d, o]) => `<tr><td>${d}</td><td>${o.n}</td><td>${o.wn ? Math.round(o.wpm / o.wn) : '-'}</td><td>${o.wn ? Math.round(o.acc / o.wn) + '%' : '-'}</td></tr>`).join('')}</table>` : `<p class="muted">${t('noData')}</p>`}
    <h3 style="margin-top:14px">${t('hardKeys')}</h3><p>${miss.map(([c, n]) => `<span class="badge" style="font-size:20px">${esc(c.toUpperCase())} · ${n}</span>`).join('') || `<span class="muted">${t('noData')}</span>`}</p>
    <button class="pink" style="margin-top:10px">${t('close')}</button></div>`;
  m.querySelector('button').onclick = () => m.remove();
  document.body.appendChild(m);
}

const resultsBase = renderResults;
renderResults = function () {
  resultsBase();
  const mine = myRow(), box = $('#lbBox'); if (!box) return;
  if (S.solo) {
    box.insertAdjacentHTML('beforebegin', `<div style="text-align:center;margin:12px"><button class="lime" id="again">${t('soloAgain')}</button></div>`);
    $('#again').onclick = () => startSolo(me.settings || S.settings).catch(() => { });
  }
  const key = me.code + ':' + S.round;
  if (partied !== key) { partied = key; if (mine.record || (mine.place === 1 && !S.solo && mine.gain > 0)) confetti(); }
};

/* ======================= БАННЕР «ВЫБРАН УЧЕНИК» ======================= */
let seenPick = 0;
function showPick() {
  const p = S && S.picked;
  if (!p || p.at === seenPick) return;
  seenPick = p.at;
  if (nowS() - p.at > 6000) return;
  document.querySelectorAll('.banner').forEach(x => x.remove());
  const mineNow = !IS_ADMIN && me && p.id === me.id;
  const d = document.createElement('div'); d.className = 'banner';
  d.textContent = `🎲 ${mineNow ? t('pickedYou') : t('picked') + ': ' + p.name}`;
  document.body.appendChild(d); setTimeout(() => d.remove(), 6000); beep(1000, .3, 'triangle', .09);
}
const snapBase = onSnap;
onSnap = function () { snapBase(); showPick(); };

/* ======================= УЧИТЕЛЬ: выбор ученика, план урока, списки слов ======================= */
let plan = [];
const adminSnapBase = adminSnap;
adminSnap = function () {
  adminSnapBase(); showPick();
  const ctl = $('#aCtl'); if (!ctl) return;
  if (!$('#xCtl')) {
    ctl.insertAdjacentHTML('afterend', `<div id="xCtl" class="row" style="margin-top:10px"><button class="sm lime" onclick="aDo('pick')">${t('pickBtn')}</button><button class="sm" onclick="planOpen()">${t('planBtn')}</button><span class="pill y" id="planInfo" style="display:none"></span></div>`);
  }
  const info = $('#planInfo');
  info.style.display = S.plan ? '' : 'none';
  if (S.plan) {
    const left = S.plan.nextAt ? ' · ⏳ ' + Math.max(0, Math.ceil((S.plan.nextAt - nowS()) / 1000)) : '';
    const v = t('planNow', { i: S.plan.idx + 1, n: S.plan.list.length }) + left;
    if (info.textContent !== v) info.textContent = v;
  }
};
function planOpen() {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card"><h3>${t('planBtn')}</h3><p class="muted">${t('planHint')}</p><div class="chips" id="plSel"></div>
    <div class="modes" style="max-height:300px">${modePicker()}</div>
    <div class="row" style="margin-top:12px"><button class="lime" id="plGo">${t('planStart')}</button><button class="gray" id="plClear">${t('planClear')}</button><button class="pink" id="plX">${t('close')}</button></div><div class="err" id="plErr"></div></div>`;
  document.body.appendChild(m);
  const draw = () => { m.querySelector('#plSel').innerHTML = plan.map((x, i) => `<div class="chip">${i + 1}. ${MODE_ICO[x]} ${t(x + '_n')}</div>`).join(''); };
  draw();
  m.querySelectorAll('.mode').forEach(x => x.onclick = () => { if (plan.length < 12) { plan.push(x.dataset.m); draw(); } });
  m.querySelector('#plClear').onclick = () => { plan = []; draw(); A('/api/plan', { plan: [] }).catch(() => { }); };
  m.querySelector('#plX').onclick = () => m.remove();
  m.querySelector('#plGo').onclick = async () => {
    if (!plan.length) return;
    try { await A('/api/plan', { plan, settings: getForm() }); m.remove(); } catch (e) { m.querySelector('#plErr').textContent = e.message; }
  };
}
const getLists = () => { try { return JSON.parse(localStorage.getItem('wordLists') || '{}'); } catch { return {}; } };
const setLists = v => { try { localStorage.setItem('wordLists', JSON.stringify(v)); } catch { } };
function decorateAdmin() {
  const ta = $('#fCustom'); if (!ta || $('#wl')) return;
  ta.insertAdjacentHTML('afterend', `<label>${t('lists')}</label><select id="wl"></select><input id="wlName" maxlength="30" placeholder="${esc(t('listName'))}" style="margin-top:8px"><div class="row" style="margin-top:8px"><button class="sm" id="wlSave">${t('listSave')}</button><button class="sm gray" id="wlDel">${t('listDel')}</button></div>`);
  const fill = sel => { $('#wl').innerHTML = `<option value="">${t('listPick')}</option>` + Object.keys(getLists()).map(n => `<option>${esc(n)}</option>`).join(''); $('#wl').value = sel || ''; };
  fill();
  $('#wl').onchange = () => { const n = $('#wl').value; if (n) { ta.value = getLists()[n]; $('#wlName').value = n; } };
  $('#wlSave').onclick = () => { const n = $('#wlName').value.trim(); if (!n || !ta.value.trim()) return; const l = getLists(); l[n] = ta.value; setLists(l); fill(n); };
  $('#wlDel').onclick = () => { const n = $('#wl').value; if (!n) return; const l = getLists(); delete l[n]; setLists(l); fill(); $('#wlName').value = ''; };
}
const panelBase = adminPanel;
adminPanel = async function () { await panelBase(); decorateAdmin(); };

if (!IS_ADMIN && view === 'join') decorateJoin();
