'use strict';
// Сервер игры: без внешних библиотек. Запуск: node server.js
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const W = require('./words');
const tts = require('./tts');
const tower = require('./tower-server');
const bots = require('./tower-bots');

// Внутри exe файлы программы лежат «внутри» и только читаются, а данные (рейтинг, комнаты, PIN) пишутся рядом с exe
const HOME = process.pkg ? path.dirname(process.execPath) : __dirname;
const BASE_PORT = +process.env.PORT || 3000;
// Несколько учителей / несколько запусков: каждый запуск занимает свой «слот» (порт и папка данных),
// поэтому комнаты, рейтинг и сохранения разных запусков не мешают друг другу.
function claimSlot() {
  for (let i = 0; i < 30; i++) {
    const lock = path.join(HOME, '.lock-' + i);
    try {
      const [host, p0] = fs.readFileSync(lock, 'utf8').split(':'), pid = +p0;
      if (host === os.hostname() && pid && pid !== process.pid) { try { process.kill(pid, 0); continue; } catch (e) { if (e.code === 'EPERM') continue; } }   // замок с чужого компьютера не считается
    } catch { }
    try { fs.writeFileSync(lock, os.hostname() + ':' + process.pid); } catch { }
    process.on('exit', () => { try { fs.unlinkSync(lock); } catch { } });
    return i;
  }
  return 0;
}
const HOSTED = !!(process.env.RENDER || process.env.RENDER_EXTERNAL_URL);   // облачный хостинг (Render): один запуск, порт строго из PORT
const SLOT = HOSTED ? 0 : claimSlot();
const PORT = BASE_PORT + SLOT;
const DATA = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : SLOT === 0 ? HOME : path.join(HOME, 'data-' + SLOT);   // DATA_DIR: диск хостинга для рейтинга
if (SLOT || process.env.DATA_DIR) { try { fs.mkdirSync(DATA, { recursive: true }); } catch { } }
process.on('SIGINT', () => process.exit(0)); process.on('SIGTERM', () => process.exit(0));
// PIN: переменная ADMIN_PIN, иначе файл config.json (его можно поменять в панели учителя), иначе 1234
const CONFIG_FILE = path.join(DATA, 'config.json');
let config = {};
try { config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')) || {}; } catch { try { config = JSON.parse(fs.readFileSync(path.join(HOME, 'config.json'), 'utf8')) || {}; } catch { config = {}; } }
let PIN = String(process.env.ADMIN_PIN || config.pin || '1234');
const pinIsDefault = () => PIN === '1234';
const EMOJI = ['🚗', '🚕', '🚙', '🏎️', '🚓', '🚑', '🚒', '🚌', '🛵', '🏍️', '🚜', '🛻', '🚲', '🛴', '🛸', '🚀', '🐢', '🐇', '🦄', '🐉', '🦊', '🐼', '🐸', '🦁'];
const MODES = ['race', 'rain', 'sprint', 'boss', 'balloon', 'anagram', 'memory', 'math', 'team', 'letters', 'missing', 'reverse', 'numbers', 'finish', 'runaway', 'zombie', 'ufo', 'bomb', 'mole', 'hangman', 'ninja', 'fish', 'ghost', 'chain', 'perfect', 'aim', 'stars', 'pairs', 'reaction', 'colors', 'count', 'mathclick', 'odd', 'simon', 'order', 'duo', 'duel', 'whatsgone', 'places', 'recall', 'clicktype', 'keys', 'sentences', 'dictation', 'tower', 'plants', 'kidletters', 'kidmath', 'kiddraw', 'kidpuzzle', 'snake', 'maze', 'knight', 'ic_buildpc', 'ic_installos', 'ic_bios', 'ic_mouse', 'ic_bincode', 'ic_subnet', 'ic_phish', 'ic_duel'];
const rooms = new Map();

function logError(where, e) {
  const line = new Date().toISOString() + ' [' + where + '] ' + ((e && e.stack) || e) + '\n';
  console.error('  Ошибка (' + where + '): ' + ((e && e.message) || e) + '  — подробности в errors.log');
  try { fs.appendFileSync(path.join(DATA, 'errors.log'), line); } catch { }
}
process.on('uncaughtException', e => logError('uncaught', e));
process.on('unhandledRejection', e => logError('promise', e));
const PAIR_MODES = ['duo', 'duel'];

const rid = () => Math.random().toString(36).slice(2, 10);
const clamp = (v, a, b) => Math.max(a, Math.min(b, +v || 0));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const newCode = () => { let c; do { c = String(1000 + (Math.random() * 9000 | 0)); } while (rooms.has(c)); return c; };

function cleanSettings(s, prev) {
  s = s || {}; prev = prev || {};
  const mode = MODES.includes(s.mode) ? s.mode : (prev.mode || 'race');
  const out = {
    mode,
    lang: ['ru', 'en', 'uz'].includes(s.lang) ? s.lang : (prev.lang || 'ru'),
    diff: ['easy', 'medium', 'hard'].includes(s.diff) ? s.diff : (prev.diff || 'easy'),
    duration: clamp(s.duration || prev.duration || (mode === 'tower' ? 600 : mode === 'plants' ? 300 : mode.startsWith('kid') ? 180 : mode === 'race' || mode === 'team' ? 120 : 60), 20, 1800),
    height: Math.round(clamp(s.height || prev.height || 500, 250, 2000) / 250) * 250,
    weather: ['mix', 'clear', 'wind', 'snow', 'rain'].includes(s.weather) ? s.weather : (prev.weather || 'mix'),
    place: ['mix', 'castle', 'forest', 'desert', 'ice', 'city', 'volcano', 'space', 'ocean', 'candy', 'jungle', 'factory', 'sakura', 'night', 'pirate', 'pyramid', 'dino', 'haunted', 'toys', 'neon', 'mushroom'].includes(s.place) ? s.place : (prev.place || 'mix'),
    energy: Math.round(clamp(Number.isFinite(+s.energy) ? s.energy : (prev.energy ?? 600), 0, 100000)),
    gain: Math.round(clamp(+s.gain || prev.gain || 150, 10, 5000)),
    rotate: [0, 10, 20, 30, 60].includes(+s.rotate) && s.rotate !== undefined ? +s.rotate : (prev.rotate ?? 20),
    mapw: [960, 2400, 3840].includes(+s.mapw) ? +s.mapw : (prev.mapw || 2400),
    nuke: ['on', 'off'].includes(s.nuke) ? s.nuke : (prev.nuke || 'on'),
    nukeAt: Math.round(clamp(+s.nukeAt || prev.nukeAt || 75, 10, 100)),
    nukeR: Math.round(clamp(+s.nukeR || prev.nukeR || 200, 20, 2000)),
    nukeDrop: Math.round(clamp(+s.nukeDrop || prev.nukeDrop || 50, 10, 1000)),
    nukeN: Math.round(clamp(+s.nukeN || prev.nukeN || 1, 1, 5)),
    skinShop: ['on', 'off'].includes(s.skinShop) ? s.skinShop : (prev.skinShop || 'off'),
    towerTeams: ['on', 'off'].includes(s.towerTeams) ? s.towerTeams : (prev.towerTeams || 'off'),
    towerBoss: ['on', 'off'].includes(s.towerBoss) ? s.towerBoss : (prev.towerBoss || 'on'),
    pvp: ['on', 'off'].includes(s.pvp) ? s.pvp : (prev.pvp || 'on'),
    dragonLv: ['easy', 'medium', 'hard', 'hell'].includes(s.dragonLv) ? s.dragonLv : (prev.dragonLv || 'medium'),
    bots: Math.round(clamp(s.bots ?? prev.bots ?? 0, 0, 10)),
    botStart: Math.round(clamp(s.botStart ?? prev.botStart ?? 10, 0, 100)),
    botGain: Math.round(clamp(+s.botGain || prev.botGain || 5, 1, 20)),
    memTime: [1, 1.5, 2, 3].includes(+s.memTime) ? +s.memTime : (prev.memTime || 2),
    plantTeams: ['off', '2', '3', '4'].includes(String(s.plantTeams)) ? String(s.plantTeams) : (prev.plantTeams || 'off'),
    plantGroup: ['solo', '2', '3', 'all'].includes(String(s.plantGroup)) ? String(s.plantGroup) : (prev.plantGroup || 'solo'),
    plantZ: ['few', 'normal', 'many'].includes(s.plantZ) ? s.plantZ : (prev.plantZ || 'normal'),
    bigScreen: ['on', 'off'].includes(s.bigScreen) ? s.bigScreen : (prev.bigScreen || 'on'),
    pairsShow: Math.max(3, Math.min(20, Math.round(+s.pairsShow || +prev.pairsShow || 5))),
    kidKind: ['abc', 'num', 'shapes'].includes(s.kidKind) ? s.kidKind : (prev.kidKind || 'abc'),
    hints: ['on', 'off'].includes(s.hints) ? s.hints : (prev.hints || 'on'),
    errPen: Math.round(clamp(s.errPen ?? prev.errPen ?? 2, 0, 50)),
    teams: clamp(s.teams || prev.teams || 2, 2, 4),
    bossHp: clamp(s.bossHp || prev.bossHp || 120, 20, 1000),
    custom: String(s.custom != null ? s.custom : (prev.custom || ''))
      .replace(/[’‘]/g, "'").replace(/[“”«»]/g, '"').replace(/[–—]/g, '-').slice(0, 3000)
  };
  return out;
}

// убираем знаки препинания и заглавные буквы (апостроф внутри слова, как в o'quvchi, остаётся)
function clean(x) {
  return String(x).toLowerCase().replace(/[-–—]/g, ' ').replace(/[^\p{L}\p{N}\s']/gu, '')
    .replace(/(^|\s)'+/g, '$1').replace(/'+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
}
// слова с апострофом (qo'l, g'ish) детям печатать трудно, поэтому их не даём нигде
const noApos = w => !/['’ʻʼ`´]/.test(w);
function genWords(s, n) {
  const own = s.custom.trim() ? clean(s.custom).split(' ').filter(Boolean).filter(noApos) : [];
  const base = own.length ? own : W.words[s.lang][s.diff].filter(noApos);
  if (!base.length) base.push('...');
  let out = [];
  while (out.length < n) out = out.concat(shuffle(base.slice()));
  return out.slice(0, n).map(w => w.toLowerCase());
}
function genText(s) {
  const own = s.custom.trim() ? clean(s.custom).split(' ').filter(noApos).join(' ') : '';
  if (own) return own;
  const target = { easy: 90, medium: 200, hard: 340 }[s.diff];
  const pool = shuffle(W.sentences[s.lang].filter(noApos));
  let t = '', i = 0;
  while (t.length < target) { t += (t ? ' ' : '') + pool[i++ % pool.length]; }
  return clean(t);
}


// ---------- Общий рейтинг: лучший балл каждого ученика в каждой игре, всё суммируется ----------
const STATS_FILE = path.join(DATA, 'stats.json');
let stats = {};
try { stats = JSON.parse(fs.readFileSync(STATS_FILE, 'utf8')) || {}; } catch { stats = {}; }
stats = Object.assign(Object.create(null), stats);
let saveTimer = null;
function saveStats() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => fs.writeFile(STATS_FILE, JSON.stringify(stats), () => { }), 400);
}
const skey = n => String(n).trim().toLowerCase();
const roundScore = (room, p) => (room.settings.mode === 'race' || room.settings.mode === 'team') ? p.progress : p.score;
const totalOf = e => Object.values(e.games).reduce((a, g) => a + g.best, 0);
const sumFor = name => { const e = stats[skey(name)]; return e ? totalOf(e) : 0; };
const bestFor = (name, mode) => { const e = stats[skey(name)]; return e && e.games[mode] ? e.games[mode].best : 0; };
// цена костюма «Башни»: первые 8 бесплатные
const PLANTS = ['pea', 'snow', 'cactus', 'cherry', 'sunflower', 'nut', 'chili', 'pumpkin', 'corn', 'melon', 'mushroom', 'lemon'];
const okPlant = v => PLANTS.includes(v) ? v : 'pea';
const okSkin = v => Number.isInteger(+v) && +v >= 0 && +v < 36 && v !== null && v !== '' ? +v : null;
const skinPrice = i => i < 8 ? 0 : i < 18 ? 40 : i < 28 ? 80 : 150;
const wallet = name => { const e = stats[skey(name)]; return { coins: (e && e.coins) || 0, skins: (e && e.skins) || [] }; };
// журнал уроков: каждый раунд записывается (кто, сколько очков, ошибок, скорость, какие буквы давались хуже всего)
const LESSONS_FILE = path.join(DATA, 'lessons.json');
let lessons = [];
try { lessons = JSON.parse(fs.readFileSync(LESSONS_FILE, 'utf8')) || []; if (!Array.isArray(lessons)) lessons = []; } catch { lessons = []; }
let lessonTimer = null;
function saveLessons() {
  clearTimeout(lessonTimer);
  lessonTimer = setTimeout(() => fs.writeFile(LESSONS_FILE, JSON.stringify(lessons), () => { }), 400);
}
function logRound(room) {
  if (room.solo) return;
  const ps = [...room.players.values()].filter(p => !p.god && !p.bot);
  if (!ps.length) return;
  lessons.push({
    t: Date.now(), room: room.code, mode: room.settings.mode, lang: room.settings.lang, diff: room.settings.diff, secs: room.settings.duration,
    players: ps.map(p => ({ name: p.name, place: p.place || 0, score: Math.round(roundScore(room, p) || 0), wpm: p.wpm || 0, acc: p.acc, err: p.err || 0, penalty: p.penalty || 0, miss: p.miss || {} }))
  });
  if (lessons.length > 400) lessons.splice(0, lessons.length - 400);
  saveLessons();
}
function recordStats(room) {
  const mode = room.settings.mode;
  logRound(room);
  for (const p of room.players.values()) {
    let sc = Math.round(roundScore(room, p) || 0);
    if (['race', 'team', 'boss', 'duo'].includes(mode)) sc -= p.penalty || 0;
    if (sc <= 0 || p.god || p.bot) { p.record = false; continue; }
    const k = skey(p.name);
    const e = stats[k] || (stats[k] = { name: p.name, emoji: p.emoji, games: {} });
    e.name = p.name; e.emoji = p.emoji;
    const g = e.games[mode] || (e.games[mode] = { best: 0, plays: 0 });
    g.plays++;
    (e.history || (e.history = [])).push({ t: Date.now(), mode, score: sc, wpm: p.wpm, acc: p.acc });
    if (e.history.length > 500) e.history.splice(0, e.history.length - 500);
    e.miss = e.miss || {};
    for (const [ch, n] of Object.entries(p.miss || {})) e.miss[ch] = (e.miss[ch] || 0) + n;
    p.record = sc > g.best;
    if (p.record) g.best = sc;
    p.coinsWon = 5 + Math.min(60, Math.ceil(sc / 20)) + (p.record ? 10 : 0) + (room.tboss && room.tboss.dead && room.tboss.by.has(p.id) ? 30 : 0);
    e.coins = (e.coins || 0) + p.coinsWon;
  }
  saveStats();
}
// резервные копии рейтинга и журнала: при запуске и раз в сутки, хранится 14 последних
const BACKUP_DIR = path.join(DATA, 'backups');
function makeBackup(force) {
  try {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const day = new Date().toISOString().slice(0, 10), name = 'backup-' + day + '.json', file = path.join(BACKUP_DIR, name);
    if (!force && fs.existsSync(file)) return null;
    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), stats, lessons }));
    const all = fs.readdirSync(BACKUP_DIR).filter(f => /^backup-.*\.json$/.test(f)).sort();
    for (const old of all.slice(0, Math.max(0, all.length - 14))) fs.unlink(path.join(BACKUP_DIR, old), () => { });
    return name;
  } catch (e) { logError('backup', e); return null; }
}
setTimeout(() => makeBackup(false), 3000);
setInterval(() => makeBackup(false), 6 * 3600e3);

function badges(e) {
  const h = e.history || [], plays = Object.values(e.games).reduce((a, g) => a + g.plays, 0), out = [];
  if (plays >= 10) out.push('b10');
  if (plays >= 50) out.push('b50');
  if (Object.keys(e.games).length >= 5) out.push('bVar');
  if (h.some(x => x.acc >= 95 && x.wpm > 0)) out.push('bAcc');
  if (h.some(x => x.wpm >= 20)) out.push('bFast');
  if (totalOf(e) >= 1000) out.push('bSum');
  return out;
}
function leaderboard(week) {
  const since = Date.now() - 7 * 864e5;
  return Object.values(stats).map(e => {
    let games;
    if (week) {
      games = {};
      for (const x of e.history || []) if (x.t >= since) games[x.mode] = Math.max(games[x.mode] || 0, x.score);
    } else games = Object.fromEntries(Object.entries(e.games).map(([m, g]) => [m, g.best]));
    return {
      name: e.name, emoji: e.emoji, games, badges: badges(e), total: Object.values(games).reduce((a, v) => a + v, 0),
      plays: Object.values(e.games).reduce((a, g) => a + g.plays, 0)
    };
  }).filter(e => e.total > 0).sort((a, b) => b.total - a.total);
}

// закрыть все групповые комнаты общей комнаты (ученики вернутся в неё)
function closeGroups(room) {
  for (const g of room.groups || []) {
    const c = rooms.get(g.code);
    if (c) { for (const x of c.clients) { try { x.write('data: {"closed":true}\n\n'); x.end(); } catch { } } rooms.delete(c.code); }
  }
  room.groups = null; room.gmap = null;
}
function makeRoom(settings) {
  const code = newCode();
  const room = {
    code, settings: cleanSettings(settings), state: 'lobby', round: 0,
    players: new Map(), startAt: 0, endAt: 0, content: null, boss: null, result: null,
    clients: new Set(), dirty: true, last: Date.now(), joinCount: 0, owner: ''
  };
  rooms.set(code, room);
  return room;
}

function ranked(room) {
  const mode = room.settings.mode;
  return [...room.players.values()].sort((a, b) => {
    if (mode === 'race') {
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      if (a.finished) return a.finishAt - b.finishAt;
      return b.progress - a.progress;
    }
    if (mode === 'tower' && (a.finished || b.finished)) return a.finished && b.finished ? a.finishAt - b.finishAt : a.finished ? -1 : 1;
    return b.score - a.score;
  });
}

function teamStats(room) {
  if (room.settings.mode !== 'team' || !room.content) return null;
  const n = room.teamCount || 1, len = room.content.text.length;
  const T = [...Array(n)].map((_, i) => ({ id: i, members: 0, chars: 0, frac: 0, finishAt: (room.teamFin || {})[i] || 0, place: (room.teamPlace || {})[i] || 0 }));
  for (const p of room.players.values()) { const t = T[p.team || 0]; if (t) { t.members++; t.chars += p.progress; } }
  for (const t of T) t.frac = t.members ? t.chars / (t.members * len) : 0;
  return T.filter(t => t.members);
}

function makePairs(room) {
  const ids = shuffle([...room.players.keys()]);
  const pairs = [];
  for (let i = 0; i < ids.length; i += 2) pairs.push({ ids: ids.slice(i, i + 2), pos: 0 });
  if (pairs.length > 1 && pairs[pairs.length - 1].ids.length === 1) { const lone = pairs.pop(); pairs[pairs.length - 1].ids.push(lone.ids[0]); }
  pairs.forEach((pr, k) => pr.ids.forEach(id => { room.players.get(id).team = k; }));
  return pairs;
}
function pairMove(room, id, pos) {
  if (room.state !== 'playing' || !PAIR_MODES.includes(room.settings.mode) || Date.now() < room.startAt) return false;
  const pl = room.players.get(id);
  const k = pl ? (room.pairs || []).findIndex(x => x.ids.includes(id)) : -1;
  if (k < 0) return false;
  const pr = room.pairs[k];
  if (pos !== pr.pos) return false;
  const alive = pr.ids.filter(i => room.players.has(i));
  const L = room.content.words.length, word = room.content.words[(k * 37 + pr.pos) % L];
  if (room.settings.mode === 'duo') {
    if (alive[pr.pos % alive.length] !== id) return false;
    pr.pos++; pl.progress += word.length;
    for (const i of alive) room.players.get(i).score = pr.pos * 10;
  } else { pr.pos++; pl.progress += word.length; pl.score += 10; }
  room.dirty = true;
  return true;
}
function startRound(room) {
  const s = room.settings;
  room.round++;
  room.state = 'playing';
  room.result = null;
  room.paused = false;
  room.tboss = null;
  const now = Date.now();
  room.startAt = now + 4500;
  room.endAt = room.startAt + s.duration * 1000;
  room.content = (s.mode === 'race' || s.mode === 'team')
    ? { text: genText(s) }
    : { words: genWords(s, 400), seed: Math.random() * 1e9 | 0 };
  if (s.mode === 'sentences') {
    const own = s.custom.trim() ? s.custom.split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(Boolean).filter(noApos) : [];
    room.content.sentences = shuffle(own.length ? own : W.sentences[s.lang].filter(noApos));
  }
  bots.setup(room);
  let i = 0;
  for (const p of room.players.values()) {
    Object.assign(p, { progress: 0, score: 0, wpm: 0, acc: 100, finished: false, finishAt: 0, dead: false, lives: 5, place: 0, gain: 0, record: false, miss: {}, tw: null, coinsWon: 0, err: 0, penalty: 0, pe: 0, ps: 0, idx: i++ });
  }
  room.teamFin = {}; room.teamPlace = {};
  for (const p of room.players.values()) { p.sh = 0; p.bm = 0; }
  room.teamCount = Math.min(s.teams, Math.max(1, room.players.size));
  if (s.mode === 'team') shuffle([...room.players.values()]).forEach((p, i) => { p.team = i % room.teamCount; });
  if (s.mode === 'plants') {
    const kids = [...room.players.values()].filter(p => !p.god), cnt = Math.max(1, kids.length);
    if (s.plantGroup === 'solo') s.plantTeams = 'off';
    else s.plantTeams = String(s.plantGroup === 'all' ? 1 : Math.max(1, Math.ceil(cnt / +s.plantGroup)));   // группы по 2, по 3 или все вместе
    const n = s.plantTeams === 'off' ? 1 : Math.min(+s.plantTeams, cnt);
    room.teamCount = n;
    shuffle(kids).forEach((p, i) => { p.team = s.plantTeams === 'off' ? 0 : i % n; });
  }
  if (s.mode === 'tower' && s.towerTeams === 'on') shuffle([...room.players.values()].filter(p => !p.god)).forEach((p, i) => { p.team = i % 2; });
  room.pairs = PAIR_MODES.includes(s.mode) ? makePairs(room) : null;
  room.planAt = 0;
  room.tshots = null;
  room.ttaken = new Set();
  room.boss = s.mode === 'boss' ? { max: Math.max(1, [...room.players.values()].filter(p => !p.god).length) * s.bossHp } : null;
  room.dirty = true;
}

// за каждую ошибку из результата вычитаются очки (сколько — выбирает учитель).
// В гонках место зависит от времени или пройденного текста, поэтому там минус идёт только в рейтинг.
function applyPenalty(room) {
  const s = room.settings, per = s.errPen || 0;
  for (const p of room.players.values()) {
    const raw = roundScore(room, p) || 0;
    p.penalty = p.god || p.bot ? 0 : Math.min(Math.round(raw), (p.err || 0) * per);
    if (!['race', 'team', 'boss', 'duo'].includes(s.mode)) p.score -= p.penalty;
  }
}
function endRound(room) {
  if (room.state !== 'playing') return;
  room.paused = false;
  room.state = 'finished';
  applyPenalty(room);
  const order = ranked(room).filter(p => !p.god);
  for (const p of room.players.values()) if (p.god) { p.place = 0; p.gain = 0; }
  const table = [10, 7, 5, 4, 3, 2];
  if (room.plan && room.planIdx < room.plan.length - 1) room.planAt = Date.now() + 12000;
  if (room.settings.mode === 'duo') {
    const pts = pr => pr.pos;
    const sorted = [...room.pairs].sort((a, b) => pts(b) - pts(a));
    sorted.forEach((pr, i) => pr.ids.forEach(id => { const p = room.players.get(id); if (!p) return; p.place = i + 1; p.gain = pr.pos > 0 ? (table[i] || 1) : 0; p.total += p.gain; }));
    recordStats(room); room.dirty = true; return;
  }
  if (room.settings.mode === 'team') {
    const ts = teamStats(room) || [];
    ts.sort((a, b) => (a.finishAt && b.finishAt) ? a.finishAt - b.finishAt : a.finishAt ? -1 : b.finishAt ? 1 : b.frac - a.frac);
    room.teamPlace = {}; ts.forEach((t, i) => { room.teamPlace[t.id] = i + 1; });
    room.result = { winner: ts[0] ? ts[0].id : 0 };
    for (const p of room.players.values()) {
      p.place = room.teamPlace[p.team || 0] || 0;
      p.gain = p.progress > 0 ? (table[p.place - 1] || 1) : 0; p.total += p.gain;
    }
    recordStats(room); room.dirty = true; return;
  }
  let bossWin = false;
  if (room.boss) {
    const dmg = order.reduce((a, p) => a + p.score, 0);
    bossWin = dmg >= room.boss.max;
    room.result = { bossWin, damage: dmg, max: room.boss.max };
  }
  if (room.settings.mode === 'tower' && room.settings.towerTeams === 'on') {
    const sums = [0, 0];
    for (const p of order) sums[p.team ? 1 : 0] += p.score;
    room.result = { teams: sums, winner: sums[0] === sums[1] ? -1 : sums[0] > sums[1] ? 0 : 1 };
  }
  // «Растения» командой: место зависит от суммы очков команды
  let teamRank = null;
  if (room.settings.mode === 'plants' && room.settings.plantTeams !== 'off') {
    const sums = {};
    for (const p of order) sums[p.team || 0] = (sums[p.team || 0] || 0) + p.score;
    const ranking = Object.keys(sums).sort((a, b) => sums[b] - sums[a]);
    teamRank = {}; ranking.forEach((tm, i) => { teamRank[tm] = i + 1; });
    room.result = { plantTeams: sums };
  }
  order.forEach((p, i) => {
    const rank = teamRank ? teamRank[p.team || 0] : i + 1;
    p.place = rank;
    const played = p.progress > 0 || p.score > 0;
    p.gain = played ? (table[rank - 1] || 1) + (bossWin ? 5 : 0) : 0;
    p.total += p.gain;
  });
  recordStats(room);
  room.dirty = true;
}

function bossHp(room) {
  if (!room.boss) return null;
  let d = 0; for (const p of room.players.values()) if (!p.god) d += p.score;
  return { max: room.boss.max, hp: Math.max(0, room.boss.max - d) };
}

function snapshot(room) {
  const ps = [...room.players.values()].map(p => ({
    id: p.id, name: p.name, emoji: p.emoji, progress: p.progress, score: p.score, wpm: p.wpm, acc: p.acc,
    finished: p.finished, finishAt: p.finishAt, dead: p.dead, lives: p.lives, place: p.place, gain: p.gain, total: p.total, idx: p.idx || 0, team: p.team || 0,
    plant: p.plant || 'pea', lives: p.lives, helper: !!p.helper, pe: p.pe || 0, ps: p.ps || 0, sh: p.sh || 0, bm: p.bm || 0, kills: p.tw ? p.tw.kills : 0, god: !!p.god, bot: p.bot || undefined, iq: p.iq, skin: p.god ? 36 : (p.skin ?? null), record: !!p.record, sum: sumFor(p.name), best: bestFor(p.name, room.settings.mode), coinsWon: p.coinsWon || 0, err: p.err || 0, penalty: p.penalty || 0, ...wallet(p.name)
  }));
  return {
    code: room.code, settings: room.settings, state: room.state, round: room.round, groups: room.groups || null, gmap: room.gmap || null, parent: room.parent || null, groupNo: room.groupNo || 0,
    startAt: room.startAt, endAt: room.endAt, serverTime: Date.now(),
    content: room.state === 'lobby' ? null : room.content,
    boss: bossHp(room), teams: teamStats(room), pairs: room.pairs || null, picked: room.picked || null, solo: !!room.solo, paused: !!room.paused, pausedAt: room.pausedAt || 0, roster: room.roster || null,
    plan: room.plan ? { list: room.plan, idx: room.planIdx, nextAt: room.planAt || 0 } : null, result: room.result, players: ps
  };
}

function broadcast(room) {
  const data = 'data: ' + JSON.stringify(snapshot(room)) + '\n\n';
  for (const res of room.clients) res.write(data);
  room.dirty = false;
}

setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) try {
    if (room.state === 'playing' && !room.paused) {
      const dragon = room.settings.mode === 'tower' && room.settings.towerBoss !== 'off' && room.tboss;
      if (dragon && dragon.dead) { if (!dragon.at) dragon.at = now; else if (now - dragon.at >= 4000) endRound(room); }
      const b = bossHp(room);
      if (now >= room.endAt || (b && b.hp <= 0 && now > room.startAt)) endRound(room);
    }
    if (room.plan && room.state === 'finished' && room.planAt && now >= room.planAt) {
      room.planIdx++;
      room.settings = cleanSettings(Object.assign({}, room.settings, { mode: room.plan[room.planIdx] }), room.settings);
      if (room.players.size) startRound(room); else room.planAt = 0;
    }
    if (room.dirty || room.state === 'playing') broadcast(room);
    if (now - room.last > 6 * 3600e3 && !room.clients.size) rooms.delete(room.code);
  } catch (e) { logError('комната ' + room.code, e); }
}, 200);
// боты двигаются 10 раз в секунду
let botsAt = Date.now();
setInterval(() => {
  const now = Date.now(), dt = Math.min(.25, (now - botsAt) / 1000);
  botsAt = now;
  for (const room of rooms.values()) if (room.state === 'playing' && !room.paused) try { bots.run(room, dt); } catch (e) { logError('боты ' + room.code, e); }
}, 100);
setInterval(() => { for (const r of rooms.values()) for (const c of r.clients) c.write(': ping\n\n'); }, 15000);

const ROOMS_FILE = path.join(DATA, 'rooms.json');
let savedRooms = '';
function loadRooms() {
  let list = [];
  try { savedRooms = fs.readFileSync(ROOMS_FILE, 'utf8'); list = JSON.parse(savedRooms); } catch { return; }
  for (const r of Array.isArray(list) ? list : []) {
    try {
      if (!r.code || Date.now() - r.last > 12 * 3600e3) continue;
      const room = makeRoom(r.settings);
      rooms.delete(room.code); room.code = r.code; rooms.set(room.code, room);
      room.roster = r.roster || null; room.owner = r.owner || ''; room.joinCount = r.joinCount || 0; room.last = r.last;
      for (const q of r.players || []) room.players.set(q.id, {
        id: q.id, name: q.name, emoji: q.emoji, total: q.total || 0, god: !!q.god, team: q.god ? 2 : 0, skin: q.skin ?? null, progress: 0, score: 0, wpm: 0, acc: 100,
        finished: false, finishAt: 0, dead: false, lives: 5, place: 0, gain: 0, idx: room.players.size
      });
    } catch (e) { logError('rooms.json', e); }
  }
  if (rooms.size) console.log('  Восстановлено комнат: ' + rooms.size);
}
function saveRooms() {
  const text = JSON.stringify([...rooms.values()].filter(r => !r.solo).map(r => ({
    code: r.code, owner: r.owner || '', settings: r.settings, roster: r.roster || null, joinCount: r.joinCount, last: Math.floor(r.last / 60000) * 60000,
    players: [...r.players.values()].filter(q => !q.bot).map(q => ({ id: q.id, name: q.name, emoji: q.emoji, total: q.total, god: q.god || undefined, skin: q.skin ?? undefined }))
  })));
  if (text === savedRooms) return;
  savedRooms = text;
  fs.writeFile(ROOMS_FILE + '.tmp', text, err => { if (!err) fs.rename(ROOMS_FILE + '.tmp', ROOMS_FILE, () => { }); });
}
loadRooms();
setInterval(saveRooms, 2000);

// ---------- HTTP ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.ico': 'image/x-icon' };
// Адреса, по которым ученики могут зайти. Виртуальные сети (VirtualBox, VPN, Radmin 26.x и т. п.) уходят в конец списка:
// ученики в обычном Wi-Fi до них не достучатся, поэтому первым показываем 192.168.x.x / 10.x.x.x
const VIRTUAL = /virtual|vmware|vbox|hyper-v|vethernet|wsl|docker|bluetooth|radmin|hamachi|zerotier|tailscale|vpn|tap-|tun/i;
function lanInfo() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) for (const i of list || []) {
    if (i.family !== 'IPv4' || i.internal || i.address.startsWith('169.254.')) continue;
    const a = i.address.split('.').map(Number);
    let score = a[0] === 192 && a[1] === 168 ? 3 : a[0] === 10 ? 3 : a[0] === 172 && a[1] >= 16 && a[1] <= 31 ? 2 : 0;
    if (VIRTUAL.test(name)) score -= 3;
    if (/^(192\.168\.(56|99|137|233)\.1|192\.168\.\d+\.1)$/.test(i.address) && VIRTUAL.test(name)) score -= 1;
    if (/wi-?fi|wlan|беспровод|ethernet|eth|en0|en1|wl/i.test(name)) score += 1;
    out.push({ ip: i.address, name, score });
  }
  return out.sort((x, y) => y.score - x.score);
}
const lanIPs = () => lanInfo().map(x => x.ip);

// Windows: разрешаем входящие подключения, иначе брандмауэр молча блокирует учеников («страница грузится вечно»)
const FW_RULE = 'Typing Arena';
let fwOk = null;
const FW_ARGS = ['advfirewall', 'firewall', 'add', 'rule', 'name=' + FW_RULE, 'dir=in', 'action=allow', 'protocol=TCP', 'localport=' + BASE_PORT + '-' + (BASE_PORT + 30), 'profile=any'];
function fwCheck(cb) {
  if (process.platform !== 'win32') { fwOk = null; return cb && cb(); }
  require('child_process').execFile('netsh', ['advfirewall', 'firewall', 'show', 'rule', 'name=' + FW_RULE], { windowsHide: true }, err => { fwOk = !err; cb && cb(); });
}
function fwAutoAdd() {
  fwCheck(() => {
    if (fwOk !== false) return;
    require('child_process').execFile('netsh', FW_ARGS, { windowsHide: true }, err => { if (!err) { fwOk = true; console.log('  Доступ для учеников в брандмауэре Windows открыт.'); } });
  });
}
function fwAsk() {        // показывает окно Windows «разрешить изменения?» и добавляет правило от имени администратора
  if (process.platform !== 'win32') return;
  const arg = FW_ARGS.map(x => '"' + x + '"').join(',');
  require('child_process').execFile('powershell', ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', "Start-Process netsh -Verb RunAs -WindowStyle Hidden -Wait -ArgumentList " + arg.replace(/"/g, "'")], { windowsHide: true }, () => fwCheck());
}
function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}
function readBody(req) {
  return new Promise(r => {
    let b = '';
    req.on('data', d => { b += d; if (b.length > 1e5) req.destroy(); });
    req.on('end', () => { try { const v = JSON.parse(b || '{}'); r(v && typeof v === 'object' && !Array.isArray(v) ? v : {}); } catch { r({}); } });
    req.on('error', () => r({}));
  });
}

const server = http.createServer((req, res) => {
  handle(req, res).catch(e => {
    logError(req.url, e);
    try { if (!res.headersSent) send(res, 500, { error: 'Ошибка' }); else res.end(); } catch { }
  });
});
async function handle(req, res) {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;

  if (p === '/api/events') {
    const room = rooms.get(url.searchParams.get('code'));
    if (!room) return send(res, 404, { error: 'Комната не найдена' });
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write('retry: 1500\n\n');
    room.clients.add(res);
    res.write('data: ' + JSON.stringify(snapshot(room)) + '\n\n');
    req.on('close', () => room.clients.delete(res));
    return;
  }

  if (p === '/api/tts') return tts(res, url);

  if (p.startsWith('/api/')) {
    const b = req.method === 'POST' ? await readBody(req) : {};
    const isAdmin = String(req.headers['x-pin'] || '') === PIN;
    const room = rooms.get(String(b.code || url.searchParams.get('code') || ''));
    if (room) room.last = Date.now();

    if (p === '/api/info') return send(res, 200, { publicUrl: process.env.RENDER_EXTERNAL_URL || process.env.PUBLIC_URL || '', ips: lanIPs(), nets: lanInfo(), port, host: os.hostname(), fw: fwOk, win: process.platform === 'win32' });
    if (p === '/api/ping') return send(res, 200, { ok: true, host: os.hostname() });
    if (p === '/api/firewall') {
      if (!isAdmin) return send(res, 401, { error: 'Неверный PIN-код' });
      const ra = req.socket.remoteAddress || ''; if (!/^(::1|127\.0\.0\.1|::ffff:127\.0\.0\.1)$/.test(ra)) return send(res, 403, { error: 'Только с этого компьютера' });
      fwAsk(); return send(res, 200, { ok: true });
    }
    if (p === '/api/leaderboard') return send(res, 200, leaderboard(url.searchParams.get('week') === '1'));
    if (p === '/api/tower') {
      if (!room || room.state !== 'playing' || room.settings.mode !== 'tower') return send(res, 200, { ok: false });
      if (room.paused) return send(res, 200, { ok: false });
      const out = tower.sync(room, b.id, b);
      const who = room.players.get(b.id);
      if (who && b.err !== undefined) who.err = Math.round(clamp(b.err, 0, 9999));
      if (b.finish && room.settings.towerBoss === 'off' && (room.players.get(b.id) || {}).god && Date.now() > room.startAt) { endRound(room); return send(res, 200, out); }
      const all = [...room.players.values()];
      const kids = all.filter(x => !x.god && !x.bot);
      if (room.settings.towerBoss === 'off' && kids.length && kids.every(x => x.finished)) endRound(room);
      return send(res, 200, out);
    }
    if (p === '/api/pair') return send(res, 200, { ok: !!room && !room.paused && pairMove(room, b.id, b.pos) });
    if (p === '/api/solo') {
      const name = String(b.name || '').trim().slice(0, 16);
      if (!name) return send(res, 400, { error: 'Напиши своё имя' });
      let r = room && room.solo && room.players.has(b.id) ? room : null;
      if (r && r.state === 'playing') return send(res, 200, { code: r.code, id: b.id, name, emoji: r.players.get(b.id).emoji });
      if (!r) {
        const solos = [...rooms.values()].filter(x => x.solo);
        if (solos.length >= 100) rooms.delete(solos.sort((x, y) => x.last - y.last)[0].code);
        r = makeRoom(b.settings); r.solo = true;
        const pl = {
          id: rid(), name, emoji: EMOJI.includes(b.emoji) ? b.emoji : EMOJI[0], progress: 0, score: 0, wpm: 0, acc: 100,
          finished: false, finishAt: 0, dead: false, lives: 5, place: 0, gain: 0, total: 0, idx: 0
        };
        pl.skin = okSkin(b.skin); pl.plant = okPlant(b.plant);
        r.players.set(pl.id, pl);
      } else r.settings = cleanSettings(b.settings, r.settings);
      if (['team', 'duo', 'duel'].includes(r.settings.mode)) r.settings.mode = 'sprint';
      startRound(r);
      const me = [...r.players.values()][0];
      return send(res, 200, { code: r.code, id: me.id, name: me.name, emoji: me.emoji });
    }
    if (p === '/api/roster') return send(res, 200, { names: (room && room.roster) || [], taken: room ? [...room.players.values()].map(q => q.name) : [] });
    if (p === '/api/plant') {                       // ученик выбирает растение (пока игра не началась)
      const pl = room && room.players.get(b.id);
      if (pl && room.state !== 'playing') { pl.plant = okPlant(b.plant); room.dirty = true; }
      return send(res, 200, { ok: !!pl });
    }
    if (p === '/api/skin') {
      const pl = room && room.players.get(b.id);
      const v = okSkin(b.skin);
      if (pl && !pl.god && v !== null) { pl.skin = v; room.dirty = true; }
      return send(res, 200, { ok: !!pl });
    }
    if (p === '/api/buy') {
      const pl = room && room.players.get(b.id);
      const i = Math.floor(+b.skin);
      if (!pl || !(i >= 0 && i < 100)) return send(res, 400, { error: 'Ошибка' });
      const k = skey(pl.name);
      const e = stats[k] || (stats[k] = { name: pl.name, emoji: pl.emoji, games: {} });
      e.skins = e.skins || [];
      const price = skinPrice(i);
      if (price && !e.skins.includes(i)) {
        if ((e.coins || 0) < price) return send(res, 200, { ok: false, coins: e.coins || 0, skins: e.skins });
        e.coins -= price; e.skins.push(i); saveStats(); room.dirty = true;
      }
      return send(res, 200, { ok: true, coins: e.coins || 0, skins: e.skins });
    }
    if (p === '/api/login') return send(res, isAdmin ? 200 : 401, { ok: isAdmin, defaultPin: isAdmin && pinIsDefault() });

    if (p === '/api/join') {
      if (!room) return send(res, 404, { error: 'Комната с таким кодом не найдена' });
      let pl = b.id && room.players.get(b.id);
      if (!pl) {
        let name = String(b.name || '').trim().slice(0, 16);
        if (!name) return send(res, 400, { error: 'Напиши своё имя' });
        if (room.roster && room.roster.length) {
          const real = room.roster.find(n => n.toLowerCase() === name.toLowerCase());
          if (!real) return send(res, 400, { error: 'Выбери своё имя из списка класса' });
          name = real;
        }
        if (room.state === 'playing') return send(res, 400, { error: 'Игра уже идёт. Подожди следующий раунд!' });
        for (const q of room.players.values()) if (q.name.toLowerCase() === name.toLowerCase()) return send(res, 400, { error: 'Такое имя уже есть, добавь букву или цифру' });
        if (room.players.size >= 60) return send(res, 400, { error: 'Комната заполнена' });
        pl = {
          id: rid(), name, emoji: EMOJI.includes(b.emoji) ? b.emoji : EMOJI[room.joinCount++ % EMOJI.length], progress: 0, score: 0, wpm: 0, acc: 100,
          finished: false, finishAt: 0, dead: false, lives: 5, place: 0, gain: 0, total: 0, idx: room.players.size
        };
        pl.skin = okSkin(b.skin); pl.plant = okPlant(b.plant);
        room.players.set(pl.id, pl);
        room.dirty = true;
      }
      return send(res, 200, { id: pl.id, name: pl.name, emoji: pl.emoji });
    }

    if (p === '/api/update') {
      if (!room || room.state !== 'playing' || room.paused) return send(res, 200, { ok: false });
      const pl = room.players.get(b.id);
      if (!pl || Date.now() < room.startAt - 800) return send(res, 200, { ok: false });
      const mode = room.settings.mode;
      if (mode === 'race') {
        const len = room.content.text.length;
        pl.progress = clamp(b.progress, pl.progress, len);
        if (b.finished && !pl.finished && pl.progress >= len) { pl.finished = true; pl.finishAt = Math.max(0, Date.now() - room.startAt); }
      } else if (!PAIR_MODES.includes(mode)) {
        pl.score = Math.max(pl.score, clamp(b.score, 0, 1e6));
        if (b.dead) pl.dead = true;
        if (b.lives != null) pl.lives = clamp(b.lives, 0, mode === 'plants' ? 20 : 5);
        pl.progress = Math.max(pl.progress, clamp(b.progress, 0, 1e6));
      }
      pl.wpm = clamp(b.wpm, 0, 400); pl.acc = clamp(b.acc, 0, 100);
      if (b.err !== undefined) pl.err = Math.round(clamp(b.err, 0, 9999));
      if (b.pe !== undefined) pl.pe = Math.round(clamp(b.pe, 0, 1e6));
      if (b.ps !== undefined) pl.ps = Math.round(clamp(b.ps, 0, 1e6));
      if (b.sh !== undefined) pl.sh = Math.round(clamp(b.sh, pl.sh || 0, 999));      // щиты и бомбы группы
      if (b.bm !== undefined) pl.bm = Math.round(clamp(b.bm, pl.bm || 0, 999));
      if (b.miss && typeof b.miss === 'object') pl.miss = Object.fromEntries(Object.entries(b.miss).filter(([k]) => k.length === 1 && k !== ' ').slice(0, 60).map(([k, v]) => [k, clamp(v, 0, 999)]));
      room.dirty = true;
      const all = [...room.players.values()].filter(x => !x.god);      // учитель играет, но раунд не ждёт его
      if (mode === 'race' && all.length && all.every(x => x.finished)) endRound(room);
      if (mode === 'team') {
        const ts = teamStats(room);
        for (const t of ts) if (t.frac >= 1 && !room.teamFin[t.id]) room.teamFin[t.id] = Math.max(1, Date.now() - room.startAt);
        if (ts.every(t => room.teamFin[t.id])) endRound(room);
      }
      if (['rain', 'balloon', 'runaway', 'zombie', 'ufo', 'bomb', 'ninja', 'fish', 'ghost', 'stars', 'plants', 'snake', 'maze', 'knight'].includes(mode) && all.length && all.every(x => x.dead)) endRound(room);
      return send(res, 200, { ok: true });
    }

    // помощник (ученик, которого выбрал учитель) может запускать, ставить на паузу и останавливать игру
    if (p === '/api/hcmd') {
      const hp = room && room.players.get(b.id);
      if (!hp || !hp.helper) return send(res, 403, { error: 'Нет прав помощника' });
      if (b.cmd === 'start') {
        if (room.state === 'playing') return send(res, 400, { error: 'Игра уже идёт' });
        startRound(room);
      } else if (b.cmd === 'stop') { room.plan = null; room.planAt = 0; endRound(room); }
      else if (b.cmd === 'pause' && room.state === 'playing') {
        const now = Date.now();
        if (!room.paused) { room.paused = true; room.pausedAt = now; } else { const d = now - room.pausedAt; room.startAt += d; room.endAt += d; room.paused = false; }
        room.dirty = true;
      }
      return send(res, 200, { ok: true });
    }

    // --- только для учителя ---
    if (!isAdmin) return send(res, 401, { error: 'Неверный PIN-код' });

    if (p === '/api/setpin') {
      const np = String(b.pin || '').trim();
      if (!/^[A-Za-z0-9]{4,16}$/.test(np)) return send(res, 400, { error: 'PIN: от 4 до 16 букв или цифр' });
      config.pin = np; PIN = np;
      try { fs.writeFileSync(CONFIG_FILE, JSON.stringify(config)); } catch (e) { logError('config', e); }
      return send(res, 200, { ok: true });
    }
    if (p === '/api/backup') { const f = makeBackup(true); return send(res, 200, { ok: !!f, file: f }); }
    if (p === '/api/lessons') return send(res, 200, { lessons, defaultPin: pinIsDefault() });
    if (p === '/api/lessons/clear') { lessons.length = 0; saveLessons(); return send(res, 200, { ok: true }); }
    if (p === '/api/stats/reset') { stats = Object.create(null); saveStats(); return send(res, 200, { ok: true }); }
    if (p === '/api/stats/remove') { delete stats[skey(b.name || '')]; saveStats(); return send(res, 200, { ok: true }); }
    if (p === '/api/stats/report') {
      const e = stats[skey(b.name || '')];
      return send(res, e ? 200 : 404, e ? { name: e.name, history: e.history || [], miss: e.miss || {}, badges: badges(e) } : { error: 'Ошибка' });
    }
    if (p === '/api/stats/csv') {
      const q = v => '"' + String(v).replace(/"/g, '""') + '"';
      const rows = [['Name', 'Total', 'Rounds', ...MODES].map(q).join(',')];
      for (const e of leaderboard()) rows.push([q(e.name), e.total, e.plays, ...MODES.map(m => e.games[m] || 0)].join(','));
      return send(res, 200, { csv: '\ufeff' + rows.join('\r\n') });
    }
    if (p === '/api/rooms') return send(res, 200, [...rooms.values()].filter(r => !r.solo).map(r => ({ owner: r.owner || '', code: r.code, mode: r.settings.mode, players: r.players.size, state: r.state })));
    if (p === '/api/create') { const r = makeRoom(b.settings); r.owner = String(b.owner || '').slice(0, 24); return send(res, 200, { code: r.code }); }
    if (!room) return send(res, 404, { error: 'Комната не найдена' });

    if (p === '/api/config') {
      if (room.state === 'playing') return send(res, 400, { error: 'Нельзя менять во время игры' });
      room.settings = cleanSettings(b.settings, room.settings);
      room.state = 'lobby'; room.dirty = true;
      return send(res, 200, { ok: true });
    }
    // Группы: из общей комнаты создаются отдельные комнаты, у каждой своя игра. Учеников делит учитель или случайно.
    if (p === '/api/groups') {
      if (room.solo) return send(res, 400, { error: 'Нельзя в личной комнате' });
      if (room.parent) return send(res, 400, { error: 'Сначала вернитесь в общую комнату' });
      if (room.state === 'playing') return send(res, 400, { error: 'Сначала остановите игру' });
      const list = (Array.isArray(b.groups) ? b.groups : []).slice(0, 6).map(g => ({ mode: MODES.includes(g && g.mode) ? g.mode : null }));
      if (list.length < 2 || list.some(g => !g.mode)) return send(res, 400, { error: 'Нужно минимум 2 группы с выбранной игрой' });
      const kids = [...room.players.values()].filter(x => !x.god && !x.bot);
      if (kids.length < list.length) return send(res, 400, { error: 'Учеников меньше, чем групп' });
      closeGroups(room);
      const members = list.map(() => []), man = (b.manual && typeof b.manual === 'object') ? b.manual : {};
      if (b.assign === 'manual') {
        const rest = [];
        for (const k of kids) { const gi = (+man[k.id] || 0) - 1; if (gi >= 0 && gi < list.length) members[gi].push(k); else rest.push(k); }
        rest.forEach(k => { let m = 0; members.forEach((a, i) => { if (a.length < members[m].length) m = i; }); members[m].push(k); });   // не назначенных — в самую маленькую группу
      } else shuffle([...kids]).forEach((k, i) => members[i % list.length].push(k));
      room.groups = []; room.gmap = {};
      list.forEach((g, i) => {
        const child = makeRoom(Object.assign({}, room.settings, { mode: g.mode }, g.mode === 'plants' ? { plantGroup: 'all' } : {}));   // «Растения»: вся группа — одна команда с общими монетами
        child.owner = room.owner; child.parent = room.code; child.groupNo = i + 1; child.roster = room.roster;
        members[i].forEach((k, j) => {
          child.players.set(k.id, { id: k.id, name: k.name, emoji: k.emoji, progress: 0, score: 0, wpm: 0, acc: 100, finished: false, finishAt: 0, dead: false, lives: 5, place: 0, gain: 0, total: 0, idx: j, skin: k.skin, plant: k.plant });
          room.gmap[k.id] = child.code;
        });
        child.joinCount = members[i].length;
        room.groups.push({ no: i + 1, code: child.code, mode: g.mode, names: members[i].map(k => k.name) });
      });
      room.dirty = true;
      return send(res, 200, { ok: true, groups: room.groups });
    }
    if (p === '/api/ungroup') { closeGroups(room); room.dirty = true; return send(res, 200, { ok: true }); }
    if (p === '/api/start') {
      if (room.state === 'playing') return send(res, 400, { error: 'Игра уже идёт' });
      if (!room.players.size && !(room.settings.mode === 'tower' && room.settings.bots)) return send(res, 400, { error: 'Пока нет игроков' });
      startRound(room); return send(res, 200, { ok: true });
    }
    if (p === '/api/helper') {
      const hp = room.players.get(b.id);
      if (hp && !hp.god && !hp.bot) { hp.helper = !hp.helper; room.dirty = true; }
      return send(res, 200, { ok: !!hp });
    }
    if (p === '/api/pick') {
      const all = [...room.players.values()].filter(q => !q.god);
      if (!all.length) return send(res, 400, { error: 'Пока нет игроков' });
      const others = all.length > 1 && room.picked ? all.filter(q => q.id !== room.picked.id) : all;
      const q = others[Math.random() * others.length | 0];
      room.picked = { id: q.id, name: q.name, emoji: q.emoji, at: Date.now() }; room.dirty = true;
      return send(res, 200, { ok: true });
    }
    if (p === '/api/plan') {
      const list = (Array.isArray(b.plan) ? b.plan : []).filter(m => MODES.includes(m)).slice(0, 12);
      if (!list.length) { room.plan = null; room.planAt = 0; room.dirty = true; return send(res, 200, { ok: true }); }
      if (room.state === 'playing') return send(res, 400, { error: 'Игра уже идёт' });
      if (!room.players.size) return send(res, 400, { error: 'Пока нет игроков' });
      room.plan = list; room.planIdx = 0;
      room.settings = cleanSettings(Object.assign({}, b.settings, { mode: list[0] }), room.settings);
      startRound(room); return send(res, 200, { ok: true });
    }
    if (p === '/api/teacherjoin') {
      if (['team', 'duo', 'duel'].includes(room.settings.mode)) return send(res, 400, { error: 'В командных и парных играх учитель не играет' });
      let pl = [...room.players.values()].find(q => q.god);
      if (!pl) {
        pl = {
          id: rid(), name: String(b.name || 'Учитель').trim().slice(0, 16) || 'Учитель', emoji: '👑', god: true, team: 2, progress: 0, score: 0, wpm: 0, acc: 100,
          finished: false, finishAt: 0, dead: false, lives: 5, place: 0, gain: 0, total: 0, idx: room.players.size
        };
        room.players.set(pl.id, pl); room.dirty = true;
      }
      return send(res, 200, { id: pl.id, name: pl.name });
    }
    if (p === '/api/pause') {
      if (room.state !== 'playing') return send(res, 200, { ok: false });
      const now = Date.now();
      if (!room.paused) { room.paused = true; room.pausedAt = now; }
      else { const d = now - room.pausedAt; room.startAt += d; room.endAt += d; room.paused = false; }
      room.dirty = true; return send(res, 200, { ok: true, paused: room.paused });
    }
    if (p === '/api/setroster') {
      const seen = new Set();
      room.roster = (Array.isArray(b.names) ? b.names : []).map(n => String(n).trim().slice(0, 16)).filter(n => n && !seen.has(n.toLowerCase()) && seen.add(n.toLowerCase())).slice(0, 60);
      if (!room.roster.length) room.roster = null;
      room.dirty = true; return send(res, 200, { ok: true });
    }
    if (p === '/api/stop') { room.plan = null; room.planAt = 0; endRound(room); return send(res, 200, { ok: true }); }
    if (p === '/api/reset') { room.plan = null; room.planAt = 0; if (room.state === 'playing') endRound(room); room.state = 'lobby'; room.content = null; room.dirty = true; return send(res, 200, { ok: true }); }
    if (p === '/api/kick') { room.players.delete(b.id); room.dirty = true; return send(res, 200, { ok: true }); }
    if (p === '/api/zero') { for (const q of room.players.values()) q.total = 0; room.dirty = true; return send(res, 200, { ok: true }); }
    if (p === '/api/close') {
      closeGroups(room);
      const par = room.parent && rooms.get(room.parent);
      if (par && par.groups) { par.groups = par.groups.filter(g => g.code !== room.code); for (const k in par.gmap) if (par.gmap[k] === room.code) delete par.gmap[k]; if (!par.groups.length) { par.groups = null; par.gmap = null; } par.dirty = true; }
      for (const c of room.clients) { c.write('data: {"closed":true}\n\n'); c.end(); }
      rooms.delete(room.code); return send(res, 200, { ok: true });
    }
    return send(res, 404, { error: 'Нет такого запроса' });
  }

  // статические файлы
  let f = p === '/' || p === '/admin' ? '/index.html' : p.endsWith('/') ? p + 'index.html' : p;
  const full = path.normalize(path.join(__dirname, 'public', f));
  if (!full.startsWith(path.join(__dirname, 'public'))) { res.writeHead(403); return res.end(); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

let port = PORT;
server.on('error', e => {
  if (e.code === 'EADDRINUSE' && port < PORT + 20) { console.log('  Порт ' + port + ' занят, пробую ' + (port + 1) + '...'); port++; server.listen(port, '0.0.0.0'); }
  else { console.error(e); process.exit(1); }
});
server.on('listening', () => {
  console.log('\n  ⌨️  TYPING ARENA запущена!\n');
  if (SLOT) console.log('  Это запуск №' + (SLOT + 1) + ': у него свои комнаты и свой рейтинг (папка data-' + SLOT + ')');
  console.log('  Учитель (админ):  http://localhost:' + port + '/admin     PIN: ' + (pinIsDefault() ? PIN + '  (стандартный: смените его в панели учителя)' : '(ваш)'));
  const nets = lanInfo();
  nets.forEach((n, i) => console.log((i === 0 ? '  Ученики заходят:  ' : '  или (если не откроется): ') + 'http://' + n.ip + ':' + port + (n.score <= 0 ? '   (виртуальная сеть, обычно не подходит)' : '')));
  console.log('  Компьютер: ' + os.hostname());
  console.log('\n  (все должны быть в одной Wi-Fi сети). Остановить: Ctrl+C\n');
  if (process.env.OPEN_BROWSER || process.pkg) require('child_process').spawn('explorer.exe', ['http://localhost:' + port + '/admin'], { stdio: 'ignore', windowsHide: true }).on('error', () => { });   // без cmd
});
server.listen(port, '0.0.0.0');
setTimeout(fwAutoAdd, 800);
