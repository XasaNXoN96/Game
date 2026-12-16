'use strict';
/* ======================= РАСТЕНИЯ ПРОТИВ ЗОМБИ =======================
   У каждого ученика свой огород и своё растение. Зомби очень медленно идут к нему, над каждым — слово.
   Напечатал слово — растение стреляет по этому зомби. За убитых дают монеты, за монеты растение
   улучшается: атака сильнее, а слова короче. */
Object.assign(T.ru, {
  plants_n: 'Растения против зомби', plants_d: 'У каждого свой огород. Напечатай слово из облачка — растение выстрелит в зомби! Монеты усиливают растение.',
  pl_pea: 'Горохострел', pl_pea_d: 'Надёжный: средняя атака, слова средние.',
  pl_snow: 'Ледяной горох', pl_snow_d: 'Замораживает: зомби идут медленнее.',
  pl_cactus: 'Кактус', pl_cactus_d: 'Бьёт сильно, но слова длиннее.',
  pl_cherry: 'Вишня-бомба', pl_cherry_d: 'Взрыв ранит и соседних зомби.',
  pl_sunflower: 'Подсолнух', pl_sunflower_d: 'Сам приносит монеты, слова короткие.',
  pl_nut: 'Орех-защитник', pl_nut_d: 'Крепкий: 15 жизней вместо 10.',
  pl_chili: 'Перец-огонь', pl_chili_d: 'Поджигает зомби: горят ещё пару секунд.',
  pl_pumpkin: 'Тыква', pl_pumpkin_d: 'Крепкая: 12 жизней и лечится с каждой волной.',
  pl_corn: 'Кукуруза', pl_corn_d: 'Одно слово бьёт сразу трёх ближайших зомби.',
  pl_melon: 'Арбуз', pl_melon_d: 'Тяжёлый удар по площади, слова длинные.',
  pl_mushroom: 'Гриб-соня', pl_mushroom_d: 'Усыпляет зомби: они стоят на месте.',
  pl_lemon: 'Лимон', pl_lemon_d: 'Кислота: съедает часть здоровья, лучше против силачей.',
  zn_normal: 'Обычный', zn_cone: 'Конус', zn_bucket: 'Ведро', zn_runner: 'Бегун — быстрый', zn_flag: 'Флаг — волна', zn_giant: 'Великан',
  zn_jock: 'Качок — силач, не мёрзнет', zn_koschei: 'Кощей — оживает', zn_dancer: 'Танцор — то стоит, то бежит', zn_jumper: 'Прыгун — скачет', zn_thief: 'Вор — крадёт монеты', zn_doctor: 'Лекарь — лечит других',
  pzTwin: '🌱🌱 Второе растение! Одно слово — два выстрела', pzDies: 'Растение выдерживает 10 укусов',
  zn_boss: 'КОРОЛЬ зомби', pzRevive: '💀 оживает!', pzBoss: '👑 Идёт король зомби!', pzBossDead: '👑 Король повержен! +2 ❤', pzTeam: 'Команда {n} · общие монеты', pzTeamsLbl: '👥 Играть командами', pzTeamsOff: 'Каждый сам за себя', pzTeamsN: '{n} команды(а)',
  pzPlan: '🧟 {w} волн, примерно {z} зомби. Держись!', pzShield: 'Щит', pzShieldTip: 'Щит на 30 секунд (стрелка ←). Зомби не кусают растение', pzShieldOn: '🛡 Щит на 30 секунд!', pzBomb: 'Бомба', pzBombTip: 'Бомба взрывает всех зомби на экране (стрелка →)', pzBombOn: '💣 БУМ! Все зомби взорваны!', sec: 'с',
  pzChoose: 'Выбери своё растение', pzCoins: 'Монеты', pzUp: '⬆ Усилить', pzLevel: 'Уровень', pzMax: 'Самый сильный!', pzNeed: 'Нужно {n} монет', pzSpeed: '⏩ Зомби быстрее', pzSpeedTip: 'Зомби идут быстрее, а монет за них больше (Tab)',
  pzInfo: 'Атака {d} · слова до {n} букв', pzWave: 'Волна', pzHint: 'Печатай слово из облачка над растением: оно выстрелит в ближайшего зомби. Enter — усилить растение за монеты.', pzNew: 'Новая волна!', pzLvUp: 'Уровень {n}!'
});
Object.assign(T.en, {
  plants_n: 'Plants vs Zombies', plants_d: 'Everyone has their own garden. Type the word in the bubble — your plant shoots a zombie! Coins make the plant stronger.',
  pl_pea: 'Peashooter', pl_pea_d: 'Reliable: medium attack, medium words.',
  pl_snow: 'Snow pea', pl_snow_d: 'Freezes: zombies walk slower.',
  pl_cactus: 'Cactus', pl_cactus_d: 'Hits hard, but words are longer.',
  pl_cherry: 'Cherry bomb', pl_cherry_d: 'The blast hurts nearby zombies too.',
  pl_sunflower: 'Sunflower', pl_sunflower_d: 'Makes coins by itself, short words.',
  pl_nut: 'Wall-nut', pl_nut_d: 'Tough: 15 lives instead of 10.',
  pl_chili: 'Chili', pl_chili_d: 'Sets zombies on fire: they burn for a couple of seconds.',
  pl_pumpkin: 'Pumpkin', pl_pumpkin_d: 'Sturdy: more lives and heals every wave.',
  pl_corn: 'Corn', pl_corn_d: 'One word hits the three nearest zombies.',
  pl_melon: 'Watermelon', pl_melon_d: 'Heavy area blow, long words.',
  pl_mushroom: 'Sleepy mushroom', pl_mushroom_d: 'Puts zombies to sleep: they stand still.',
  pl_lemon: 'Lemon', pl_lemon_d: 'Acid: eats part of their health, great against bruisers.',
  zn_normal: 'Plain', zn_cone: 'Cone', zn_bucket: 'Bucket', zn_runner: 'Runner — fast', zn_flag: 'Flag — a wave', zn_giant: 'Giant',
  zn_jock: 'Jock — strong, never freezes', zn_koschei: 'Koschei — comes back', zn_dancer: 'Dancer — stops, then dashes', zn_jumper: 'Jumper — hops', zn_thief: 'Thief — steals coins', zn_doctor: 'Medic — heals others',
  pzTwin: '🌱🌱 A second plant! One word — two shots', pzDies: 'The plant survives 10 bites',
  zn_boss: 'ZOMBIE KING', pzRevive: '💀 rises again!', pzBoss: '👑 The zombie king is coming!', pzBossDead: '👑 The king is down! +2 ❤', pzTeam: 'Team {n} · shared coins', pzTeamsLbl: '👥 Play in teams', pzTeamsOff: 'Everyone for themselves', pzTeamsN: '{n} teams',
  pzChoose: 'Choose your plant', pzCoins: 'Coins', pzUp: '⬆ Upgrade', pzLevel: 'Level', pzMax: 'Fully grown!', pzNeed: 'Need {n} coins', pzSpeed: '⏩ Faster zombies', pzSpeedTip: 'Zombies walk faster and give more coins (Tab)',
  pzInfo: 'Attack {d} · words up to {n} letters', pzWave: 'Wave', pzHint: 'Type the word in the bubble above your plant: it shoots the nearest zombie. Enter upgrades the plant for coins.', pzNew: 'New wave!', pzLvUp: 'Level {n}!'
});
Object.assign(T.uz, {
  plants_n: "O'simliklar zombilarga qarshi", plants_d: "Har kimning o'z bog'i. Bulutchadagi so'zni yoz — o'simlik zombiga otadi! Tangalar o'simlikni kuchaytiradi.",
  pl_pea: "No'xat otar", pl_pea_d: "Ishonchli: o'rtacha zarba, o'rtacha so'zlar.",
  pl_snow: "Muzli no'xat", pl_snow_d: "Muzlatadi: zombilar sekin yuradi.",
  pl_cactus: 'Kaktus', pl_cactus_d: "Qattiq uradi, lekin so'zlar uzunroq.",
  pl_cherry: 'Gilos-bomba', pl_cherry_d: "Portlash yon-atrofdagi zombilarga ham tegadi.",
  pl_sunflower: 'Kungaboqar', pl_sunflower_d: "O'zi tanga topadi, so'zlar qisqa.",
  pl_nut: 'Yong\'oq-himoyachi', pl_nut_d: "Pishiq: 10 o'rniga 15 jon.",
  pl_chili: "Achchiq qalampir", pl_chili_d: "Zombilarni yondiradi: yana bir necha soniya yonadi.",
  pl_pumpkin: 'Qovoq', pl_pumpkin_d: "Pishiq: jonlari ko'proq, har to'lqinda davolanadi.",
  pl_corn: 'Makkajo\'xori', pl_corn_d: "Bitta so'z eng yaqin uchta zombiga uradi.",
  pl_melon: 'Tarvuz', pl_melon_d: "Maydonga og'ir zarba, so'zlar uzun.",
  pl_mushroom: "Uyqusirovchi qo'ziqorin", pl_mushroom_d: "Zombilarni uxlatadi: turib qoladi.",
  pl_lemon: 'Limon', pl_lemon_d: "Kislota: sog'ligining bir qismini yeydi, kuchlilarga qarshi yaxshi.",
  zn_normal: 'Oddiy', zn_cone: 'Konus', zn_bucket: 'Chelak', zn_runner: 'Yuguruvchi — tez', zn_flag: "Bayroq — to'lqin", zn_giant: 'Devqomat',
  zn_jock: 'Polvon — kuchli, muzlamaydi', zn_koschei: 'Koshchey — tiriladi', zn_dancer: "Raqqos — to'xtaydi, keyin chopadi", zn_jumper: 'Sakraguvchi — sakraydi', zn_thief: "O'g'ri — tanga o'g'irlaydi", zn_doctor: 'Shifokor — boshqalarni davolaydi',
  pzTwin: "🌱🌱 Ikkinchi o'simlik! Bitta so'z — ikki o'q", pzDies: 'O\'simlik 10 ta tishlashga dosh beradi',
  zn_boss: 'ZOMBI QIROL', pzRevive: '💀 qayta tiriladi!', pzBoss: '👑 Zombi qirol kelyapti!', pzBossDead: '👑 Qirol yengildi! +2 ❤', pzTeam: '{n}-jamoa · umumiy tangalar', pzTeamsLbl: "👥 Jamoalar bilan o'ynash", pzTeamsOff: "Har kim o'zi uchun", pzTeamsN: '{n} jamoa',
  pzChoose: "O'simligingni tanla", pzCoins: 'Tangalar', pzUp: '⬆ Kuchaytirish', pzLevel: 'Daraja', pzMax: 'Eng kuchli!', pzNeed: '{n} tanga kerak', pzSpeed: '⏩ Tezroq zombilar', pzSpeedTip: "Zombilar tezroq yuradi, tangalar ko'proq (Tab)",
  pzInfo: "Zarba {d} · so'zlar {n} harfgacha", pzWave: "To'lqin", pzHint: "O'simlik ustidagi bulutchadagi so'zni yoz: u eng yaqin zombiga otadi. Enter — tanga evaziga kuchaytirish.", pzNew: "Yangi to'lqin!", pzLvUp: '{n}-daraja!'
});
MODE_ICO.plants = '🌻';
MODE_KEYS.push('plants');
(MODE_CATS.find(c => c.id === 'arcade') || MODE_CATS[0]).modes.push('plants');

const SHIELD_COST = 30, BOMB_COST = 50;
// по времени игры считаем число волн и зомби: ~одна волна в минуту, число зомби в волне зависит от сложности и выбора учителя
function plantPlan(sec, diff, zk) {
  const dur = Math.max(20, +sec || 300) * 1000, waves = Math.max(2, Math.min(12, Math.round(dur / 60000))), waveLen = dur / waves;
  const per45 = ({ easy: 3.8, medium: 4.7, hard: 6 }[diff] || 4.7) * ({ few: .7, normal: 1, many: 1.4 }[zk] || 1);
  const perWave = Math.max(3, Math.round(per45 * waveLen / 45000));
  return { waves, waveLen, perWave, gap: waveLen * .72 / perWave, total: perWave * waves + waves * 2 };       // + король и зомби с флагом в каждой волне
}
const PZ = (() => {
  const INK = '#1b1b2e', W = 960, H = 520, LANE = 408, PLANT_X = 150, MAXLV = 8;
  // hp: сколько укусов выдерживает растение (10 — и оно погибает)
  const PLANTS = {
    pea: { dmg: 10, len: 6, hp: 10 }, snow: { dmg: 8, len: 6, hp: 10 }, cactus: { dmg: 16, len: 8, hp: 10 },
    cherry: { dmg: 9, len: 7, hp: 10 }, sunflower: { dmg: 7, len: 5, hp: 10 }, nut: { dmg: 6, len: 5, hp: 15 },
    chili: { dmg: 9, len: 6, hp: 10 }, pumpkin: { dmg: 7, len: 5, hp: 12 }, corn: { dmg: 8, len: 7, hp: 10 },
    melon: { dmg: 14, len: 8, hp: 10 }, mushroom: { dmg: 6, len: 5, hp: 10 }, lemon: { dmg: 6, len: 6, hp: 10 }
  };

  // hp: прочность, sp: скорость (1 = обычная), len: длина слова, bonus: насколько слово может быть длиннее, чем у растения
  const ZOMBIES = {
    normal: { hp: 10, sp: 1, len: [3, 4], bonus: 0, coins: 3 }, cone: { hp: 20, sp: .95, len: [4, 6], bonus: 1, coins: 5 },
    bucket: { hp: 32, sp: .85, len: [5, 7], bonus: 2, coins: 8 }, runner: { hp: 8, sp: 2.2, len: [3, 3], bonus: 0, coins: 4 },
    flag: { hp: 12, sp: 1.1, len: [3, 5], bonus: 0, coins: 4 }, giant: { hp: 80, sp: .55, len: [6, 7], bonus: 3, coins: 18 },
    jock: { hp: 45, sp: .8, len: [5, 6], bonus: 2, coins: 12 }, koschei: { hp: 26, sp: .9, len: [5, 7], bonus: 2, coins: 14 },
    dancer: { hp: 14, sp: 1, len: [4, 5], bonus: 0, coins: 6 }, jumper: { hp: 15, sp: 1, len: [4, 6], bonus: 1, coins: 7 },
    thief: { hp: 9, sp: 1.3, len: [3, 4], bonus: 0, coins: 6 }, doctor: { hp: 14, sp: .75, len: [5, 6], bonus: 1, coins: 9 },
    boss: { hp: 120, sp: .5, len: [6, 8], bonus: 4, coins: 30 }
  };
  const dmgOf = (id, l) => Math.round(PLANTS[id].dmg * (1 + .4 * (l - 1)));
  const lenOf = (id, l) => Math.max(3, PLANTS[id].len - (l - 1));
  const costOf = l => 8 + 8 * l;

  /* ---------- рисование ---------- */
  // цвета красятся с переходом от света к тени, поэтому всё выглядит объёмным, а не плоским
  const tone = (col, k) => {
    const m = /^#([0-9a-f]{6})$/i.exec(col); if (!m) return col;
    const n = parseInt(m[1], 16), f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))));
    return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
  };
  const isHex = col => /^#[0-9a-f]{6}$/i.test(col);
  const linGrad = (c, col, x0, y0, x1, y1) => {
    if (!isHex(col)) return col;
    const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, tone(col, .3)); g.addColorStop(.5, col); g.addColorStop(1, tone(col, -.28)); return g;
  };
  const edge = c => { c.strokeStyle = INK; c.lineWidth = 3; c.lineJoin = 'round'; c.stroke(); };
  const shine = (c, x, y, rx, ry, rot = -.6) => { c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); };
  const circ = (c, x, y, r, col) => {
    c.beginPath(); c.arc(x, y, r, 0, 7);
    if (isHex(col)) { const g = c.createRadialGradient(x - r * .38, y - r * .42, r * .08, x, y, r * 1.08); g.addColorStop(0, tone(col, .42)); g.addColorStop(.5, col); g.addColorStop(1, tone(col, -.32)); c.fillStyle = g; } else c.fillStyle = col;
    c.fill(); edge(c);
    if (r >= 9 && isHex(col)) shine(c, x - r * .32, y - r * .42, r * .3, r * .17);
  };
  const oval = (c, x, y, rx, ry, col, rot = 0) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7);
    c.fillStyle = linGrad(c, col, x - rx * .6, y - ry, x + rx * .6, y + ry); c.fill(); edge(c);
    if (rot === 0 && Math.min(rx, ry) >= 8 && isHex(col)) shine(c, x - rx * .38, y - ry * .5, rx * .22, ry * .3, -.3);
  };
  const poly = (c, pts, col) => {
    c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath();
    let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); }
    c.fillStyle = linGrad(c, col, x0, y0, x1 * .3 + x0 * .7, y1); c.fill(); edge(c);
  };
  const rr = (c, x, y, w, h, r, col) => {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    c.fillStyle = linGrad(c, col, x, y, x + w * .35, y + h); c.fill(); edge(c);
  };
  const line = (c, pts, col, w) => {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = INK; c.lineWidth = w + 4; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    if (isHex(col) && w >= 6) { c.strokeStyle = tone(col, .35); c.lineWidth = Math.max(1.5, w * .22); c.beginPath(); pts.forEach((p, i) => { const q = [p[0] - w * .18, p[1] - w * .18]; i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); }   // блик на стебле, руке, ноге
  };
  const eyes = (c, x, y, gap, look = 1, angry = 0) => {
    for (const d of [-gap, gap]) { oval(c, x + d, y, 7.5, 8.5, '#fff'); circ(c, x + d + look * 2.4, y + 1, 3.6, INK); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + d + look * 2.4 + 1.2, y - .6, 1.2, 0, 7); c.fill(); }
    if (angry) { c.strokeStyle = INK; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - gap - 8, y - 12 - angry); c.lineTo(x - gap + 6, y - 7); c.moveTo(x + gap + 8, y - 12 - angry); c.lineTo(x + gap - 6, y - 7); c.stroke(); }
  };
  const star = (c, x, y, R, r, n, col) => { const pts = []; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, d = i % 2 ? r : R; pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); } poly(c, pts, col); };
  const leaf = (c, x, y, a, len, col) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * .5, -len * .45, len, 0); c.quadraticCurveTo(len * .5, len * .38, 0, 0); c.fillStyle = linGrad(c, col, 0, -len * .4, len, len * .3); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(len * .1, 0); c.quadraticCurveTo(len * .5, -len * .12, len * .85, 0); c.stroke(); c.restore(); };

  // x, y: точка земли под растением; fire: 0..1 отдача после выстрела; hurt: 0..1 вспышка при укусе
  function drawPlant(c, id, x, y, s, t, fire = 0, hurt = 0) {
    const sway = Math.sin(t / 520) * 2.2, kick = fire * 7;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(4, 8, 50, 12, 0, 0, 7); c.fill();
    for (const d of [-26, 20, 34]) { c.strokeStyle = '#3fae3f'; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(d, 2); c.lineTo(d - 3, -9); c.moveTo(d, 2); c.lineTo(d + 4, -8); c.stroke(); }
    c.translate(sway * .4, 0);
    if (id === 'pea' || id === 'snow') {
      const ice = id === 'snow', body = ice ? '#9fe3ff' : '#5fd35a', barrel = ice ? '#6fc7f2' : '#46bb44', stem = ice ? '#4fb4d8' : '#3fae3f';
      line(c, [[0, 0], [sway, -30], [sway * 1.5, -52]], stem, 9);
      leaf(c, -3, -20, Math.PI + .5, 34, stem); leaf(c, 3, -14, -.5, 34, stem);
      c.save(); c.translate(sway * 1.5 - kick, -78); c.scale(1.2, 1.2);
      leaf(c, -4, -22, -2.3, 24, stem); leaf(c, 2, -23, -1.2, 22, stem); leaf(c, 6, -21, -.5, 18, stem);
      rr(c, 12, -11, 36, 24, 10, barrel); oval(c, 48, 1, 7, 13, ice ? '#4fb4d8' : '#2f922f'); oval(c, 50, 1, 4, 8, '#0e2a0e');
      circ(c, 0, 0, 27, body);
      c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-10, -12, 8, 5, -.6, 0, 7); c.fill();
      eyes(c, 2, -4, 9, 1, ice ? 0 : 2);
      c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 14, 7, .2, 2.9); c.stroke();
      if (ice) for (const [a, h] of [[-.9, 16], [-.3, 22], [.3, 17]]) poly(c, [[-5 + a * 22, -22], [a * 24, -22 - h], [5 + a * 22, -22]], '#e8f9ff');
      c.restore();
    } else if (id === 'cactus') {
      rr(c, -17, -92, 34, 94, 17, '#3ba54a');
      c.strokeStyle = '#27783a'; c.lineWidth = 2; c.beginPath(); for (const d of [-8, 0, 8]) { c.moveTo(d, -84); c.lineTo(d, -6); } c.stroke();
      line(c, [[-14, -40], [-34, -40], [-34, -66]], '#3ba54a', 13); line(c, [[14, -30], [34, -30], [34, -56]], '#3ba54a', 13);
      c.strokeStyle = '#fff'; c.lineWidth = 2; for (const [px, py] of [[-34, -76], [-30, -72], [34, -66], [30, -62], [-14, -86], [12, -84], [-10, -20], [10, -14]]) { c.beginPath(); c.moveTo(px, py); c.lineTo(px + (px < 0 ? -5 : 5), py - 5); c.stroke(); }
      eyes(c, 1 - kick * .3, -58, 7, 1, 1); c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.arc(1, -40, 6, .2, 2.9); c.stroke();
      for (let i = 0; i < 6; i++) { const a = i * 1.05; poly(c, [[0, -98], [Math.cos(a) * 15 - 3, -98 + Math.sin(a) * 15 - 8], [Math.cos(a) * 15 + 3, -98 + Math.sin(a) * 15 - 8]], '#ff6fae'); }
      circ(c, 0, -98, 6, '#ffd23f');
    } else if (id === 'cherry') {
      line(c, [[-20, -48], [-10, -86], [2, -100]], '#3fae3f', 6); line(c, [[22, -46], [14, -84], [2, -100]], '#3fae3f', 6);
      leaf(c, 2, -100, -.4, 30, '#4cc84b'); leaf(c, 2, -100, -2.6, 22, '#3fae3f');
      for (const [cx, cy, d] of [[-22, -28, -1], [22, -26, 1]]) {
        circ(c, cx - (d > 0 ? kick * .4 : 0), cy, 25, '#e8334a');
        c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(cx - 9, cy - 11, 6, 4, -.6, 0, 7); c.fill();
        eyes(c, cx, cy - 2, 7, d, 3); c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.arc(cx, cy + 14, 6, 3.3, 6.1); c.stroke();
      }
    } else if (id === 'sunflower') {
      line(c, [[0, 0], [sway, -34], [sway * 1.4, -60]], '#3fae3f', 9);
      leaf(c, -3, -22, Math.PI + .4, 38, '#3fae3f'); leaf(c, 3, -16, -.4, 38, '#3fae3f');
      c.save(); c.translate(sway * 1.4, -90); c.scale(1.22, 1.22); c.rotate(Math.sin(t / 700) * .05);
      for (let i = 0; i < 14; i++) { c.save(); c.rotate(i * Math.PI * 2 / 14); oval(c, 0, -32, 8, 15, i % 2 ? '#ffd23f' : '#ffc400'); c.restore(); }
      circ(c, 0, 0, 22, '#8b5a2b');
      c.fillStyle = '#5e3a1a'; for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 4 + (i % 4) * 4; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r + 2, 1.6, 0, 7); c.fill(); }
      eyes(c, 0, -5, 8, 0); c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 6, 8, .2, 2.9); c.stroke();
      c.restore();
    } else if (id === 'chili') {
      line(c, [[0, 0], [sway, -26]], '#3fae3f', 8);
      c.save(); c.translate(sway, -30);
      c.beginPath(); c.moveTo(-18, -8); c.bezierCurveTo(-34, -60, 10, -96, 30, -70); c.bezierCurveTo(40, -50, 22, -6, 10, 4); c.bezierCurveTo(0, 12, -14, 8, -18, -8); c.fillStyle = '#e8334a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-10, -38, 4, 14, .3, 0, 7); c.fill();
      leaf(c, 24, -74, -.4, 26, '#3fae3f'); leaf(c, 28, -72, -1.5, 22, '#4cc84b');
      eyes(c, 0 - kick * .4, -26, 7, 1, 3); c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.arc(0, -6, 7, .3, 2.9); c.stroke();
      for (const [fx, fy, r] of [[34, -84, 10], [24, -94, 7]]) { c.fillStyle = '#ffb300'; c.beginPath(); c.arc(fx + Math.sin(t / 90) * 2, fy - Math.abs(Math.sin(t / 120)) * 4, r, 0, 7); c.fill(); c.fillStyle = '#ff6d00'; c.beginPath(); c.arc(fx, fy + 2, r * .6, 0, 7); c.fill(); }
      c.restore();
    } else if (id === 'pumpkin') {
      oval(c, -17, -34, 24, 30, '#ff8a1f'); oval(c, 17, -34, 24, 30, '#ff8a1f'); oval(c, 0, -36, 24, 32, '#ff9d3a');
      c.strokeStyle = '#d96a00'; c.lineWidth = 2; c.beginPath(); c.moveTo(-9, -64); c.quadraticCurveTo(-18, -36, -9, -6); c.moveTo(9, -64); c.quadraticCurveTo(18, -36, 9, -6); c.stroke();
      rr(c, -5, -76, 10, 14, 4, '#3fae3f'); leaf(c, 5, -72, -.8, 24, '#4cc84b');
      poly(c, [[-18, -44], [-8, -52], [-2, -42]], '#ffe135'); poly(c, [[2, -42], [8, -52], [18, -44]], '#ffe135');
      c.fillStyle = INK; c.beginPath(); c.moveTo(-17, -28); c.lineTo(-9, -22); c.lineTo(-3, -28); c.lineTo(3, -22); c.lineTo(9, -28); c.lineTo(17, -28); c.lineTo(10, -14); c.lineTo(-10, -14); c.closePath(); c.fill();
      c.fillStyle = '#ffe135'; c.fillRect(-8, -27, 4, 5); c.fillRect(4, -27, 4, 5);
    } else if (id === 'corn') {
      line(c, [[0, 0], [sway, -30]], '#3fae3f', 8);
      c.save(); c.translate(sway, -34);
      oval(c, 0, -34, 18, 40, '#ffd84a');
      c.fillStyle = '#e8b800'; for (let r = 0; r < 6; r++) for (let q = -1; q <= 1; q++) { c.beginPath(); c.arc(q * 8 + (r % 2) * 4 - 2, -62 + r * 12, 3.2, 0, 7); c.fill(); }
      leaf(c, -2, 0, Math.PI + .9, 52, '#4cc84b'); leaf(c, 2, 0, -.9, 52, '#3fae3f'); leaf(c, 0, 0, -Math.PI / 2 - .2, 30, '#4cc84b');
      eyes(c, 0 - kick * .4, -42, 7, 1, 1); c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.arc(0, -26, 6, .3, 2.9); c.stroke();
      c.restore();
    } else if (id === 'melon') {
      oval(c, 0, -34, 38, 34, '#3fae5a');
      c.strokeStyle = '#1f7a3a'; c.lineWidth = 4; c.lineCap = 'round'; for (const d of [-28, -14, 0, 14, 28]) { c.beginPath(); c.moveTo(d * .9, -66); c.quadraticCurveTo(d * 1.35, -34, d * .9, -2); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-18, -50, 7, 13, .5, 0, 7); c.fill();
      rr(c, -4, -76, 8, 12, 3, '#6b8f2a'); eyes(c, 1 - kick * .4, -38, 11, 1, 2); c.strokeStyle = INK; c.lineWidth = 2.8; c.beginPath(); c.arc(0, -20, 9, .25, 2.9); c.stroke();
      poly(c, [[-12, -18], [0, -4], [12, -18]], '#ff4f6e');
    } else if (id === 'mushroom') {
      rr(c, -14, -50, 28, 52, 12, '#f3e3c3');
      eyes(c, 0, -26, 8, 1, 0); c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-6, -12); c.lineTo(6, -12); c.stroke();
      c.beginPath(); c.moveTo(-44, -44); c.bezierCurveTo(-44, -100, 44, -100, 44, -44); c.quadraticCurveTo(0, -34, -44, -44); c.closePath(); c.fillStyle = '#9b59d6'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke();
      for (const [dx, dy, r] of [[-24, -62, 8], [4, -80, 9], [24, -58, 7], [-6, -56, 5]]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(dx, dy, r, 0, 7); c.fill(); }
      c.fillStyle = '#b9e0ff'; c.font = 'bold 18px Segoe UI'; c.textAlign = 'center'; c.fillText('z', 38, -88 - Math.abs(Math.sin(t / 500)) * 6); c.font = 'bold 13px Segoe UI'; c.fillText('z', 50, -100 - Math.abs(Math.sin(t / 500 + 1)) * 6);
    } else if (id === 'lemon') {
      line(c, [[0, 0], [sway, -26]], '#3fae3f', 8);
      c.save(); c.translate(sway, -34);
      c.beginPath(); c.moveTo(-34, -30); c.quadraticCurveTo(-24, -72, 0, -72); c.quadraticCurveTo(24, -72, 34, -30); c.quadraticCurveTo(24, 6, 0, 6); c.quadraticCurveTo(-24, 6, -34, -30); c.fillStyle = '#ffe135'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke();
      poly(c, [[-36, -30], [-46, -32], [-36, -26]], '#ffe135'); poly(c, [[36, -30], [46, -32], [36, -26]], '#ffe135');
      c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-14, -50, 6, 12, .4, 0, 7); c.fill();
      leaf(c, 2, -70, -.5, 28, '#4cc84b'); eyes(c, 0 - kick * .4, -34, 9, 1, 2);
      c.fillStyle = '#6b8f2a'; c.beginPath(); c.arc(0, -14, 6, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#b9e86b'; c.beginPath(); c.arc(0, -15, 3, 0, 7); c.fill();
      c.restore();
    } else {                                                                                               // орех
      oval(c, -14, 0, 10, 6, '#7a4a22'); oval(c, 14, 0, 10, 6, '#7a4a22');
      c.save(); c.translate(0, -48); c.scale(1 + hurt * .04, 1 - hurt * .04);
      oval(c, 0, 0, 36, 48, '#c98b4a');
      c.strokeStyle = '#a56a30'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, 28, -2.2, -.9); c.moveTo(-20, 30); c.quadraticCurveTo(0, 38, 20, 30); c.moveTo(-6, -46); c.lineTo(-1, -30); c.lineTo(-9, -20); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-15, -22, 6, 14, .2, 0, 7); c.fill();
      eyes(c, 1, -8, 11, 1, 1); c.strokeStyle = INK; c.lineWidth = 2.8; c.beginPath(); c.arc(0, 12, 9, .25, 2.9); c.stroke();
      leaf(c, 0, -46, -1.2, 26, '#4cc84b'); leaf(c, 0, -46, -2.1, 22, '#3fae3f');
      c.restore();
    }
    if (hurt > 0) { c.globalAlpha = hurt * .5; c.fillStyle = '#ff2d4d'; c.beginPath(); c.ellipse(0, -50, 46, 62, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
    c.restore();
  }

  // зомби смотрит влево; x, y — земля между ногами; dying: 0..1 падение
  function drawZombie(c, kind, x, y, t, o = {}) {
    const big = kind === 'giant' || kind === 'boss', crown = kind === 'boss', run = kind === 'runner', jock = kind === 'jock', skel = kind === 'koschei', danc = kind === 'dancer', jump = kind === 'jumper', thief = kind === 'thief', doc = kind === 'doctor';
    const s = (o.scale || 1) * (crown ? 1.75 : big ? 1.55 : jock ? 1.28 : run ? .92 : 1);
    const ph = t / (run ? 150 : big ? 520 : 330) + (o.seed || 0), bob = Math.abs(Math.sin(ph)) * (run ? 4 : 3), swing = Math.sin(ph);
    const skin = crown ? '#c77dd9' : big ? '#9a86c4' : skel ? '#ece6d2' : jock ? '#b7cf85' : run ? '#b0c87a' : '#b6c8a6';
    const shirt = crown ? '#8c1f4f' : big ? '#6a4a7c' : run ? '#c9423f' : kind === 'flag' ? '#4a6fa5' : jock ? '#e8553d' : danc ? '#a53fd6' : thief ? '#2b2b3a' : doc ? '#f4f7fb' : skel ? '#3b2a55' : '#8b7762';
    c.save(); c.translate(x, y); c.scale(s, s);
    oval(c, 0, 2, 26, 7, 'rgba(0,0,0,.25)');
    if (o.hop) c.translate(0, -o.hop);
    if (o.dying) { c.rotate(o.dying * 1.45); c.globalAlpha = 1 - o.dying * .8; }
    if (skel) { poly(c, [[-4, -76], [26, -70], [34, -8], [10, -4], [-8, -40]], '#5a2b86'); }          // плащ Кощея
    if (run) c.rotate(-.18);
    if (o.frozen) { c.fillStyle = 'rgba(150,225,255,.55)'; c.beginPath(); c.ellipse(0, -52, 34, 64, 0, 0, 7); c.fill(); }
    const eating = o.eating ? Math.sin(t / 110) * 4 : 0;
    // ноги
    for (const [d, sg] of [[-9, 1], [8, -1]]) {
      const fx = d + sg * swing * (run ? 13 : 8) * (o.eating ? 0 : 1), fy = -Math.max(0, -sg * swing) * 5;
      line(c, [[d, -38], [fx, fy - 2]], skel ? '#ece6d2' : '#5d6f93', skel ? 8 : jock ? 19 : 16); oval(c, fx - 6, fy, 14, 7, '#3b2f2f');
      if (jump) { c.strokeStyle = '#8a95a5'; c.lineWidth = 3; c.beginPath(); for (let q = 0; q < 4; q++) { c.moveTo(fx - 9, fy + 2 + q * 2); c.lineTo(fx + 1, fy + 3 + q * 2); } c.stroke(); }
    }
    // туловище
    c.save(); c.translate(0, -bob); c.translate(0, -36); c.rotate(-.13); c.translate(0, 36);          // сутулится вперёд
    const tw = jock ? 29 : 22;
    rr(c, -tw, -78, tw * 2, 46, 9, shirt);
    if (!skel && !jock && !doc && !thief && !danc && kind !== 'flag') { poly(c, [[-tw, -78], [-tw + 9, -78], [-tw + 3, -62]], tone(shirt, -.25)); poly(c, [[tw, -78], [tw - 9, -78], [tw - 3, -62]], tone(shirt, -.25)); c.fillStyle = tone(shirt, -.3); c.beginPath(); c.arc(-9, -50, 3, 0, 7); c.arc(10, -44, 2.4, 0, 7); c.fill(); }   // воротник и дырки
    if (jock) { circ(c, -22, -60, 9, skin); circ(c, 22, -60, 9, skin); rr(c, -18, -72, 36, 10, 5, '#ff7a5c'); }                       // мускулы и майка
    if (skel) { c.strokeStyle = '#ece6d2'; c.lineWidth = 3; c.beginPath(); for (let q = 0; q < 4; q++) { c.moveTo(-12, -68 + q * 8); c.lineTo(12, -68 + q * 8); } c.moveTo(0, -72); c.lineTo(0, -36); c.stroke(); }
    if (danc) { c.fillStyle = '#ffd23f'; for (let q = 0; q < 5; q++) { c.beginPath(); c.arc(-10 + q * 5, -64 + Math.abs(q - 2) * 2, 2.5, 0, 7); c.fill(); } }
    if (thief) { c.fillStyle = '#fff'; for (let q = 0; q < 4; q++) c.fillRect(-17, -70 + q * 10, 34, 4); }
    if (doc) { c.fillStyle = '#2fbf71'; c.fillRect(-4, -66, 8, 22); c.fillRect(-11, -59, 22, 8); }
    if (kind !== 'flag' && !doc && !thief && !danc && !skel && !jock) poly(c, [[-3, -70], [4, -70], [6, -50], [0, -42], [-5, -50]], big ? '#c9a227' : '#b5303f');
    c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-17, -40); c.lineTo(-12, -34); c.lineTo(-6, -40); c.lineTo(0, -34); c.lineTo(6, -40); c.lineTo(12, -34); c.lineTo(17, -40); c.stroke();
    // руки вперёд
    const aw = jock ? 19 : skel ? 7 : 14, up = o.dance ? -46 : 0;
    line(c, [[-12, -64], [-34, -60 + swing * 3 + eating + up], [-52, -58 + swing * 2 + up * 1.6]], skin, aw); circ(c, -54, -58 + swing * 2 + up * 1.6, jock ? 11 : 8, skin);
    line(c, [[-6, -56], [-28, -50 - swing * 3 + up * .6], [-46, -46 - swing * 2 + eating + up]], skel ? '#d8d2bd' : '#9db98a', aw); circ(c, -48, -46 - swing * 2 + up, jock ? 11 : 8, skel ? '#d8d2bd' : '#9db98a');
    if (thief) { rr(c, -60, -44, 22, 24, 6, '#8a5a2b'); c.fillStyle = '#ffd23f'; c.font = 'bold 14px Segoe UI'; c.textAlign = 'center'; c.fillText('$', -49, -26); }
    if (doc) { rr(c, -62, -52, 26, 6, 3, '#cfe8ff'); poly(c, [[-62, -53], [-70, -49], [-62, -45]], '#cfe8ff'); }
    if (kind === 'flag') {
      line(c, [[-47, -46], [-47, -126]], '#8a5a2b', 4);
      c.beginPath(); c.moveTo(-47, -124); c.quadraticCurveTo(-30, -130 + swing * 4, -10, -122 + swing * 5); c.quadraticCurveTo(-28, -112 - swing * 3, -47, -106); c.closePath(); c.fillStyle = '#e8334a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke();
    }
    // голова
    c.translate(-4, 0); c.save(); c.translate(0, -88); c.scale(1.34, 1.34); c.translate(0, 88);
    circ(c, 0, -90, 19, skin);
    c.strokeStyle = '#2b2b3a'; c.lineWidth = 2.4; c.lineCap = 'round';
    if (kind === 'normal' || kind === 'flag' || run) { c.beginPath(); c.moveTo(-8, -108); c.lineTo(-10, -116); c.moveTo(0, -109); c.lineTo(1, -118); c.moveTo(8, -107); c.lineTo(12, -113); c.stroke(); }
    c.fillStyle = 'rgba(70,50,90,.35)'; c.beginPath(); c.ellipse(-9, -87, 8, 4, 0, 0, 7); c.ellipse(4, -88, 6, 3.4, 0, 0, 7); c.fill();
    oval(c, -9, -92, 8.5, 9.5, '#fff'); circ(c, -10.5, -90, 3.1, INK); oval(c, 4, -93, 6.5, 8, '#fff'); circ(c, 3, -92, 2.7, INK);
    c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-14, -98); c.lineTo(-4, -96); c.moveTo(0, -99); c.lineTo(8, -97); c.stroke();
    c.fillStyle = '#4a1020'; c.beginPath(); c.ellipse(-4, -80 + eating * .3, 8, 4 + Math.max(0, eating * .5), 0, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-9, -83, 3, 3); c.fillRect(-2, -83, 3, 3);
    c.strokeStyle = 'rgba(60,40,70,.7)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(8, -86); c.lineTo(14, -83); c.moveTo(10, -90); c.lineTo(10, -82); c.stroke();
    if (skel) { c.fillStyle = '#1b1b2e'; c.beginPath(); c.ellipse(-9, -92, 5, 6, 0, 0, 7); c.ellipse(3, -93, 4.5, 5.5, 0, 0, 7); c.fill(); c.fillStyle = '#7dff9a'; c.beginPath(); c.arc(-9, -92, 2, 0, 7); c.arc(3, -93, 1.8, 0, 7); c.fill(); poly(c, [[-14, -106], [-14, -122], [-7, -113], [0, -126], [7, -113], [14, -122], [14, -106]], '#ffd23f'); }
    if (danc) { circ(c, 0, -100, 25, '#7a2fb5'); circ(c, 0, -90, 19, skin); rr(c, -17, -96, 32, 10, 5, '#111'); c.fillStyle = '#7dd3ff'; c.fillRect(-14, -94, 11, 5); c.fillRect(0, -94, 11, 5); c.fillStyle = '#4a1020'; c.beginPath(); c.arc(-3, -81, 6, 0, Math.PI); c.fill(); }
    if (thief) { rr(c, -18, -106, 38, 14, 6, '#1b1b2e'); rr(c, -17, -95, 36, 10, 4, '#1b1b2e'); c.fillStyle = '#fff'; c.beginPath(); c.arc(-9, -90, 4, 0, 7); c.arc(3, -91, 3.5, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(-10, -90, 1.8, 0, 7); c.arc(2, -91, 1.6, 0, 7); c.fill(); poly(c, [[-18, -112], [-6, -126], [8, -112]], '#2b2b3a'); }
    if (doc) { rr(c, -15, -81, 30, 12, 5, '#d8f0ff'); c.strokeStyle = '#9ec9e8'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8, -78); c.lineTo(8, -78); c.moveTo(-8, -74); c.lineTo(8, -74); c.stroke(); circ(c, -10, -106, 8, '#e8f4ff'); circ(c, -10, -106, 4, '#7dd3ff'); rr(c, -20, -108, 30, 5, 2, '#e8f4ff'); }
    if (jock) { rr(c, -18, -100, 36, 7, 3, '#ff7a5c'); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-17, -86); c.lineTo(-4, -84); c.stroke(); }
    if (crown) { poly(c, [[-16, -106], [-18, -128], [-9, -117], [0, -132], [9, -117], [18, -128], [16, -106]], '#ffd23f'); circ(c, 0, -118, 3.5, '#e8334a'); c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-12, -98); c.lineTo(12, -98); c.stroke(); }
    if (kind === 'cone') { poly(c, [[-17, -104], [-3, -140], [11, -104]], '#ff8a1f'); poly(c, [[-12, -113], [-3, -129], [6, -113]], '#fff'); poly(c, [[-15, -106], [-3, -104], [11, -106], [13, -101], [-17, -101]], '#ff6a00'); }
    if (kind === 'bucket') { poly(c, [[-18, -104], [-14, -130], [10, -130], [14, -104]], '#9aa7b5'); c.strokeStyle = '#6c7a89'; c.lineWidth = 2; c.beginPath(); c.moveTo(-16, -114); c.lineTo(12, -114); c.moveTo(-17, -122); c.lineTo(13, -122); c.stroke(); rr(c, -21, -106, 36, 6, 3, '#7e8b99'); }
    if (run) { rr(c, -19, -105, 38, 7, 3, '#ff2d4d'); poly(c, [[19, -102], [32, -96], [22, -94]], '#ff2d4d'); }
    c.restore();
    if (big) { c.fillStyle = '#e8e0c8'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * 6, -70 + Math.abs(i) * 2, 3, 0, 7); c.fill(); c.stroke(); } }
    c.restore();
    if (o.flash > 0) { c.globalAlpha = Math.min(1, o.flash / 120) * .4; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-8, -70, 42, 70, 0, 0, 7); c.fill(); }
    c.restore();
  }

  function drawShot(c, type, x, y, t) {
    if (type === 'cactus') { c.save(); c.translate(x, y); poly(c, [[16, 0], [-14, -3.5], [-14, 3.5]], '#fff'); c.restore(); return; }
    if (type === 'cherry') { circ(c, x, y, 11, '#e8334a'); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(x - 4, y - 4, 3, 0, 7); c.fill(); line(c, [[x, y - 10], [x + 3, y - 18]], '#3fae3f', 3); return; }
    if (type === 'chili') { c.fillStyle = 'rgba(255,120,0,.45)'; c.beginPath(); c.arc(x - 10, y, 9, 0, 7); c.arc(x - 20, y + 2, 5, 0, 7); c.fill(); circ(c, x, y, 10, '#ff7a1a'); circ(c, x + 1, y, 5, '#ffe66b'); return; }
    if (type === 'pumpkin') { oval(c, x, y, 6, 10, '#ffb347', Math.PI / 2); return; }
    if (type === 'corn') { oval(c, x, y, 7, 7, '#ffd84a'); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(x - 2, y - 2, 2, 0, 7); c.fill(); return; }
    if (type === 'melon') { circ(c, x, y, 15, '#3fae5a'); c.strokeStyle = '#1f7a3a'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, 9, -1, 1); c.stroke(); c.beginPath(); c.moveTo(x - 12, y - 4); c.lineTo(x + 12, y + 4); c.stroke(); return; }
    if (type === 'mushroom') { c.fillStyle = 'rgba(180,120,255,.45)'; c.beginPath(); c.arc(x - 8, y, 8, 0, 7); c.arc(x - 18, y + 3, 5, 0, 7); c.fill(); circ(c, x, y, 9, '#c58bff'); return; }
    if (type === 'lemon') { c.save(); c.translate(x, y); c.beginPath(); c.moveTo(12, 0); c.quadraticCurveTo(-4, -9, -12, 0); c.quadraticCurveTo(-4, 9, 12, 0); c.fillStyle = '#ffe135'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.restore(); return; }
    if (type === 'sunflower') { circ(c, x, y, 10, '#ffd23f'); circ(c, x, y, 5, '#8b5a2b'); return; }
    if (type === 'nut') { oval(c, x, y, 9, 11, '#c98b4a'); return; }
    const ice = type === 'snow';
    c.fillStyle = ice ? 'rgba(160,225,255,.4)' : 'rgba(80,200,80,.35)'; c.beginPath(); c.arc(x - 12, y, 7, 0, 7); c.arc(x - 22, y, 4, 0, 7); c.fill();
    circ(c, x, y, 10, ice ? '#aee7ff' : '#5fd35a'); c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.arc(x - 3, y - 4, 3, 0, 7); c.fill();
  }

  // неподвижный фон рисуется один раз
  let bgCache = null;
  function background(dusk) {
    if (bgCache && bgCache.dusk === dusk) return bgCache.cv;
    const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; const c = cv.getContext('2d'); c.scale(2, 2);
    const X0 = 104, Y0 = 100, P = 80;                                           // газон: 5 дорожек по 80, клетки как в шахматах
    c.fillStyle = dusk ? '#274a2c' : '#3f9a35'; c.fillRect(0, 0, W, H);
    // верх: живая изгородь и забор
    c.fillStyle = dusk ? '#1f3d2a' : '#2f7d2f'; c.fillRect(0, 0, W, 64);
    for (let x = 0; x < W; x += 46) { c.fillStyle = dusk ? '#27503a' : '#3aa23a'; c.beginPath(); c.arc(x + 20, 62, 30, Math.PI, 0); c.fill(); }
    c.fillStyle = '#f5ead2'; c.strokeStyle = INK; c.lineWidth = 2.5;
    for (let x = 112; x < W; x += 30) { c.beginPath(); c.moveTo(x, 100); c.lineTo(x, 76); c.lineTo(x + 8, 68); c.lineTo(x + 16, 76); c.lineTo(x + 16, 100); c.closePath(); c.fill(); c.stroke(); }
    // клетки газона
    for (let r = 0; r < 5; r++) for (let i = 0; X0 + i * P < W; i++) {
      const dark = (r + i) % 2 === 0;
      c.fillStyle = dusk ? (dark ? '#2f6a35' : '#37773d') : (dark ? '#5bb83e' : '#6cca4b'); c.fillRect(X0 + i * P, Y0 + r * P, P, P);
    }
    c.fillStyle = dusk ? '#2a5c30' : '#4aa335'; c.fillRect(X0, Y0 + 5 * P, W - X0, H - Y0 - 5 * P);
    c.strokeStyle = 'rgba(0,50,0,.25)'; c.lineWidth = 1.5; for (let r = 0; r <= 5; r++) { c.beginPath(); c.moveTo(X0, Y0 + r * P); c.lineTo(W, Y0 + r * P); c.stroke(); }
    for (let i = 0; i < 160; i++) { const fx = X0 + ((i * 197 + 31) % (W - X0)), fy = Y0 + ((i * 71 + 13) % (5 * P)); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(fx, fy, 2, 6); c.fillStyle = 'rgba(0,70,0,.12)'; c.fillRect(fx + 5, fy + 3, 2, 5); }
    for (let i = 0; i < 26; i++) { const fx = X0 + 20 + ((i * 233 + 17) % (W - X0 - 40)), fy = Y0 + 8 + ((i * 97 + 29) % (5 * P - 16)); c.fillStyle = ['#fff', '#ffe36b', '#ff9ccf'][i % 3]; c.beginPath(); c.arc(fx, fy, 3, 0, 7); c.fill(); }
    // дорожка и дом слева
    c.fillStyle = dusk ? '#8a7f6a' : '#d8c9a2'; c.fillRect(0, 0, X0, H); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(X0, 0); c.lineTo(X0, H); c.stroke();
    c.fillStyle = dusk ? '#9c6a4a' : '#e9d3a6'; c.fillRect(0, 0, 56, H); c.strokeRect(0, 0, 56, H);
    poly(c, [[-4, 0], [-4, 96], [56, 96], [56, 30], [30, 0]], dusk ? '#7a3a2f' : '#c8503f');
    for (let r = 0; r < 5; r++) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(56, Y0 + r * P + 4, X0 - 56, P - 8); }
    for (const wy of [Y0 + 10, Y0 + 3 * P + 10]) rr(c, 12, wy, 30, 34, 4, '#bfeaff');
    rr(c, 10, Y0 + 2 * P + 6, 36, 60, 5, '#7a4a26'); circ(c, 38, Y0 + 2 * P + 36, 3, '#ffd23f');
    for (let r = 0; r < 5; r++) for (let q = 0; q < 3; q++) { c.fillStyle = 'rgba(120,100,70,.45)'; c.beginPath(); c.ellipse(70 + q * 11, Y0 + r * P + 20 + q * 12, 6, 3, 0, 0, 7); c.fill(); }
    // надгробия в правом верхнем углу
    for (const [gx, gy] of [[900, 66], [936, 84]]) { c.fillStyle = '#9aa3ad'; c.beginPath(); c.moveTo(gx - 13, gy + 28); c.lineTo(gx - 13, gy); c.arc(gx, gy, 13, Math.PI, 0); c.lineTo(gx + 13, gy + 28); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#6b737c'; c.fillRect(gx - 2, gy - 4, 4, 14); c.fillRect(gx - 7, gy, 14, 4); }
    c.fillStyle = 'rgba(255,255,170,.18)'; c.fillRect(X0, Y0 + 3 * P, W - X0, P);                      // дорожка игрока
    c.strokeStyle = 'rgba(255,240,120,.8)'; c.lineWidth = 3; c.setLineDash([14, 10]); c.strokeRect(X0 + 2, Y0 + 3 * P + 2, W - X0 - 4, P - 4); c.setLineDash([]);
    if (dusk) { c.fillStyle = 'rgba(20,10,60,.28)'; c.fillRect(0, 0, W, H); }
    bgCache = { dusk, cv };
    return cv;
  }

  const iconCache = {};
  function icon(id) {
    if (iconCache[id]) return iconCache[id];
    const cv = document.createElement('canvas'); cv.width = cv.height = 336; const c = cv.getContext('2d');
    c.scale(2, 2); c.translate(84, 150); drawPlant(c, id, 0, 0, 1.15, 0);
    return (iconCache[id] = cv.toDataURL());
  }

  // во сколько раз рисовать плотнее: ширина на экране × плотность пикселей (планшеты и ноутбуки), но не больше 2,5
  const sharpK = cv => Math.min(2.5, Math.max(1, Math.ceil((cv.getBoundingClientRect().width || W) * (window.devicePixelRatio || 1) / W * 4) / 4));

  /* ---------- игра ---------- */
  function engine() {
    const diff = S.settings.diff, words = S.content.words, rng = mulberry(S.content.seed + ((S.players.find(p => p.id === me.id) || {}).idx || 0) * 977);
    const mine = S.players.find(p => p.id === me.id) || {}, kind = PLANTS[mine.plant] ? mine.plant : 'pea';
    const byLen = {};
    const short = words.filter(w => w.length <= 7), pool = short.length >= 25 ? short : words;      // длинные слова заменены короткими
    for (const w of pool) (byLen[w.length] || (byLen[w.length] = [])).push(w);
    const lens = Object.keys(byLen).map(Number).sort((a, b) => a - b);
    const baseSpeed = { easy: 9, medium: 12, hard: 16 }[diff], MAXZ = { easy: 4, medium: 5, hard: 6 }[diff];
    const PLAN = plantPlan(S.settings.duration, diff, S.settings.plantZ), waveLen = PLAN.waveLen, baseGap = PLAN.gap;      // волны и число зомби считаются по времени игры
    let shieldUntil = 0, shN = 0, bmN = 0, seenSh = 0, seenBm = 0;
    const teamOn = !mine.god && S.settings.plantTeams && S.settings.plantTeams !== 'off', myTeam = mine.team || 0;        // учитель в группы не входит: у него свои монеты
    const teamSize = () => teamOn ? Math.max(1, S.players.filter(p => (p.team || 0) === myTeam && !p.god && !p.bot).length) : 1;
    const price = base => Math.round(base * (1 + .5 * (teamSize() - 1)));        // общая казна копится быстрее, поэтому улучшения, щит и бомба в команде дороже
    let earned = 0, spent = 0, bossWave = 0, bossT = 0;
    const poolNow = () => S.players.filter(p => (p.team || 0) === myTeam && !p.god && !p.bot).reduce((a, p) => a + (p.id === me.id ? earned - spent : (p.pe || 0) - (p.ps || 0)), 0);
    let boost = 1, kAt = 0, cv, c, k = 1, T = 0, level = 1, coins = 0, hpMax = PLANTS[kind].hp, lives = hpMax, score = 0, kills = 0, combo = 0, err = 0, correct = 0, dead = false;
    let zs = [], shots = [], fx = [], buf = '', nextSp = 2500, wave = 0, sunT = 0, fire = 0, hurtFx = 0, shake = 0, banner = { t: 0, text: '' }, lastPush = 0;
    const clouds = [[120, 50, 1], [420, 34, .8], [700, 62, 1.1]];
    const dmg = () => dmgOf(kind, level), cap = () => lenOf(kind, level);

    const recentW = [];
    function pickWord(z) {
      const zt = ZOMBIES[z.kind], want = Math.max(2, Math.min(zt.len[0] + Math.floor(rng() * (zt.len[1] - zt.len[0] + 1)), cap() + zt.bonus));
      const used = new Set(zs.filter(o => o !== z && !o.dying).map(o => o.word[0]));
      const usedW = new Set(zs.filter(o => o !== z && !o.dying && o.word).map(o => o.word));          // одинаковых слов в очереди не бывает
      for (const ok of [true, false]) for (let d = 0; d < lens.length; d++) {
        const order = [want, want - 1, want + 1, want - 2, want + 2];
        for (const L of order) {
          const list = (byLen[L] || []).filter(w => !usedW.has(w) && (!ok || (!used.has(w[0]) && !recentW.includes(w))));
          if (list.length && L <= cap() + zt.bonus + 1) { const pw = list[(rng() * list.length) | 0]; recentW.push(pw); if (recentW.length > 40) recentW.shift(); return pw; }
        }
      }
      const small = byLen[lens[0]] || ['a']; return small[(rng() * small.length) | 0];
    }
    function weights() {
      const w = { normal: 7 - Math.min(4, wave), runner: 2 };
      if (wave >= 2) w.cone = 3;
      if (wave >= 3) w.bucket = 2 + Math.min(2, wave - 3);
      if (wave >= 2) { w.dancer = 1.4; w.thief = 1; }
      if (wave >= 3) { w.jumper = 1.4; w.doctor = 1; }
      if (wave >= 4) { w.giant = .6 + (wave - 4) * .3; w.jock = 1.4; }
      if (wave >= 5) w.koschei = 1.1;
      return w;
    }
    function addZombie(kindZ) {
      const zt = ZOMBIES[kindZ], z = { kind: kindZ, x: W + 60 + Math.random() * 30, y: LANE + (Math.random() - .5) * 26, hp: zt.hp, max: zt.hp, sp: baseSpeed * zt.sp, word: '', bite: 0, slowUntil: 0, stunUntil: 0, burnUntil: 0, nextBurn: 0, dying: 0, flash: 0, seed: Math.random() * 6, coins: zt.coins, hopT: 0, healT: 0, revived: false, fleeing: false, pending: 0 };
      zs.push(z);                                       // слово появится, когда зомби подойдёт в очередь
    }
    function spawn(el) {
      if (zs.filter(z => !z.dying && !z.fleeing).length >= MAXZ) { nextSp = el + 1500; return; }          // не больше нескольких зомби сразу
      const w = weights(), total = Object.values(w).reduce((a, b) => a + b, 0); let r = Math.random() * total, kz = 'normal';
      for (const [name, v] of Object.entries(w)) { if ((r -= v) <= 0) { kz = name; break; } }
      addZombie(kz);
      nextSp = el + baseGap * Math.max(.6, 1 - wave * .04) * slow() / boost;
    }
    const say = text => { banner = { t: 2200, text }; };
    const floatText = (x, y, text, col) => fx.push({ k: 'text', x, y, text, col, age: 0, life: 900 });
    function puff(x, y, col, n = 8) { for (let i = 0; i < n; i++) fx.push({ k: 'dot', x, y, vx: (Math.random() - .5) * 220, vy: -Math.random() * 200, col, age: 0, life: 600 }); }
    // слова по очереди: сначала у самого близкого зомби, дальше двое следующих
    let cur = null, bubbleShake = 0;
    const alive = () => zs.filter(z => !z.dying && !z.fleeing).sort((a, b) => a.x - b.x);
    const stopX = () => PLANT_X + (level >= 3 ? 150 : 80);          // со 2-м растением зомби останавливаются дальше
    // слово, которое печатают сейчас (cur), не меняется, пока его не допечатали:
    // ни когда кто-то обгоняет, ни когда меняется порядок. Меняется только если этот зомби погиб от чужого взрыва, огня или лекаря-вора.
    const queue = () => { const rest = alive().filter(z => !z.pending && z !== cur).slice(0, cur ? 2 : 3); return cur ? [cur, ...rest] : rest; };
    function ensureWords() {
      if (cur && (cur.dying || cur.fleeing || cur.pending || !zs.includes(cur))) { cur = null; buf = ''; }
      if (!cur) { cur = alive().find(z => !z.pending) || null; buf = ''; }
      for (const z of queue()) if (!z.word) z.word = pickWord(z);
    }

    function kill(z) {
      if (z.kind === 'boss') { lives = Math.min(hpMax, lives + 2); say(t('pzBossDead')); puff(z.x, z.y - 100, '#ffd23f', 30); beep(1200, .3, 'triangle', .08); }
      const gain = Math.max(1, Math.round(z.coins * ({ 1: 1, 2: 1.5, 3: 2 }[boost])));            // чем быстрее зомби, тем больше монет
      z.dying = 1; kills++; combo++; coins += gain; earned += gain;
      score += gain * 10 + Math.min(combo, 10) * 2;
      puff(z.x, z.y - 60, '#9dc27d', 10); floatText(z.x, z.y - 120, '+' + gain + ' 🪙', '#ffd23f');
      for (let i = 0; i < Math.min(6, gain); i++) fx.push({ k: 'coin', x: z.x, y: z.y - 80, age: -i * 60, life: 700, sx: z.x, sy: z.y - 80 });
      beep(900, .09, 'triangle', .06);
    }
    function hit(z, d) {
      if (z.dying) return;
      z.flash = 160;
      if (d >= z.hp && z.kind === 'koschei' && !z.revived) {              // Кощей бессмертен: оживает с половиной здоровья
        z.revived = true; z.hp = Math.ceil(z.max / 2); z.word = ''; if (z === cur) buf = ''; z.burnUntil = 0;
        puff(z.x, z.y - 60, '#b57bff', 14); floatText(z.x, z.y - 130, t('pzRevive'), '#d9b3ff'); beep(300, .2, 'sine', .05);
      } else if (d >= z.hp) kill(z); else { z.hp -= d; z.word = ''; if (z === cur) buf = ''; floatText(z.x, z.y - 130, '-' + d, '#fff'); beep(500, .06, 'square', .04); }
    }
    // slot 0 — первое растение, slot 1 — второе (с 3-го уровня)
    function shoot(z, slot = 0) {
      fire = 1;
      shots.push({ x: PLANT_X + 50 + slot * 62, y: LANE - 78 + slot * 20, z, tx: z.x, ty: z.y - 70, t: 0 });
      beep(kind === 'cactus' ? 700 : 480, .05, 'square', .03);
    }
    function burnTick(z) {
      const d = Math.max(1, Math.round(dmg() * .3));
      puff(z.x, z.y - 70, '#ff8a1f', 4);
      if (d >= z.hp) { if (z.kind === 'koschei' && !z.revived) hit(z, d); else kill(z); } else { z.hp -= d; z.flash = 90; }
    }
    function land(s) {
      const z = s.z; let d = dmg();
      z.pending = Math.max(0, z.pending - 1);
      if (kind === 'lemon') d += Math.round(z.max * .12);                           // кислота: процент здоровья
      if (!z.dying) {
        if (kind === 'snow' && z.kind !== 'jock') z.slowUntil = T + 3500;
        if (kind === 'mushroom') z.stunUntil = T + 2500;
        hit(z, d);
        if (kind === 'chili' && !z.dying) { z.burnUntil = T + 2400; z.nextBurn = T + 800; }
      }
      if (kind === 'cherry' || kind === 'melon') {
        const k2 = kind === 'cherry' ? [140, .6] : [100, .5];
        fx.push({ k: 'boom', x: s.tx, y: s.ty, age: 0, life: 450 });
        for (const o of zs) if (o !== z && !o.dying && !o.fleeing && Math.abs(o.x - s.tx) < k2[0]) hit(o, Math.round(d * k2[1]));
        beep(160, .18, 'sawtooth', .06);
      } else if (kind === 'corn') {                                                 // зёрна летят в двух следующих зомби
        for (const o of zs.filter(o => o !== z && !o.dying && !o.fleeing).sort((a, b) => a.x - b.x).slice(0, 2)) { puff(o.x, o.y - 70, '#ffd84a', 4); hit(o, Math.round(d * .6)); }
        puff(s.tx, s.ty, '#ffd84a', 5);
      } else puff(s.tx, s.ty, { snow: '#aee7ff', chili: '#ff8a1f', mushroom: '#c58bff', lemon: '#ffe135', pumpkin: '#ffb347' }[kind] || '#7ddc5f', 5);
    }
    function upgrade() {
      if (dead || level >= MAXLV) return;
      const cost = price(costOf(level));
      if (coins < cost) { say(t('pzNeed', { n: cost })); beep(160, .1, 'sawtooth', .04); return; }
      coins -= cost; spent += cost; level++; beep(1000, .15, 'triangle', .07); beep(1400, .2, 'triangle', .05);
      say(level === 3 ? t('pzTwin') : t('pzLvUp', { n: level })); puff(PLANT_X, LANE - 70, '#ffd23f', 18);
      if (level === 3) { puff(PLANT_X + 62, LANE - 50, '#7dffb0', 18); beep(1700, .25, 'triangle', .06); }
      if (!buf) for (const z of queue()) if (z.word.length > cap() + ZOMBIES[z.kind].bonus) z.word = pickWord(z);   // слова становятся короче
      bar();
    }
    function activateShield() { shieldUntil = T + 30000; say(t('pzShieldOn')); beep(700, .12, 'sine', .06); beep(1100, .18, 'sine', .05); puff(PLANT_X + 30, LANE - 70, '#7de3ff', 16); }
    function boom() {
      fx.push({ k: 'boom', x: W / 2, y: LANE - 60, age: 0, life: 700 }); shake = 450; beep(90, .5, 'sawtooth', .09); say(t('pzBombOn'));
      for (const z of zs) {
        if (z.dying || z.fleeing) continue;
        if (z.kind === 'boss') { z.hp = Math.max(1, Math.ceil(z.hp / 2)); z.flash = 300; floatText(z.x, z.y - 130, '-50%', '#fff'); continue; }
        z.dying = 1; kills++; score += 10; puff(z.x, z.y - 60, '#ff9f2e', 12);
      }
      cur = null; buf = '';
    }
    function buyShield() {
      if (dead) return; if (coins < price(SHIELD_COST)) { say(t('pzNeed', { n: price(SHIELD_COST) })); beep(160, .1, 'sawtooth', .04); return; }
      coins -= price(SHIELD_COST); spent += price(SHIELD_COST); shN++; seenSh++; activateShield(); push({ sh: shN }); bar();
    }
    function buyBomb() {
      if (dead) return; if (coins < price(BOMB_COST)) { say(t('pzNeed', { n: price(BOMB_COST) })); beep(160, .1, 'sawtooth', .04); return; }
      coins -= price(BOMB_COST); spent += price(BOMB_COST); bmN++; seenBm++; boom(); push({ bm: bmN }); bar();
    }
    function faster() {                                 // ×1 → ×2 → ×3 → ×1
      boost = boost % 3 + 1; beep(500 + boost * 200, .1, 'triangle', .06); say(`⏩ ×${boost}`); bar();
    }
    function bar() {
      const info = $('#pzInfo'), btn = $('#pzUp'); if (!info) return;
      info.innerHTML = `${esc(t('pl_' + kind))} · ${t('pzLevel')} <b>${level}</b>/${MAXLV}${level >= 3 ? ' · 🌱🌱' : ''}<br><small>${t('pzInfo', { d: dmg(), n: cap() })}</small>`;
      const sp = $('#pzSpeed'); if (sp) sp.textContent = `${t('pzSpeed')} ×${boost}`;
      const sb = $('#pzSh'), bb = $('#pzBm');
      if (sb) { sb.classList.toggle('lime', coins >= price(SHIELD_COST)); sb.textContent = shieldUntil > T ? `🛡 ${Math.ceil((shieldUntil - T) / 1000)} ${t('sec')}` : `🛡 ${t('pzShield')} · ${price(SHIELD_COST)} 🪙`; }
      if (bb) { bb.classList.toggle('lime', coins >= price(BOMB_COST)); bb.textContent = `💣 ${t('pzBomb')} · ${price(BOMB_COST)} 🪙`; }
      btn.disabled = level >= MAXLV; btn.classList.toggle('lime', coins >= price(costOf(level)));
      btn.textContent = level >= MAXLV ? t('pzMax') : `${t('pzUp')} · ${price(costOf(level))} 🪙`;
    }
    function sync(el) {
      const cc = calc(correct, err, el);
      push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: kills, pe: earned, ps: spent });
    }
    function die() {
      dead = true; push({ dead: true, lives: 0 }); flush();
      $('.pz').insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
    }

    /* --- рисование кадра --- */
    function hud(el) {
      c.save(); c.font = 'bold 20px Segoe UI'; c.textBaseline = 'middle';
      const panel = (x, y, w, h) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#a8703a'); g.addColorStop(.5, '#7d4d24'); g.addColorStop(1, '#5a3517'); c.fillStyle = g; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 12) : c.rect(x, y, w, h); c.fill(); c.strokeStyle = '#2c1809'; c.lineWidth = 3; c.stroke(); c.strokeStyle = 'rgba(255,214,140,.55)'; c.lineWidth = 1.5; c.beginPath(); c.roundRect ? c.roundRect(x + 3, y + 3, w - 6, h - 6, 9) : c.rect(x + 3, y + 3, w - 6, h - 6); c.stroke(); };
      panel(10, 10, 300, 64);
      const frac = Math.max(0, lives / hpMax);                                      // жизни растения
      c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.roundRect ? c.roundRect(20, 20, 280, 22, 11) : c.rect(20, 20, 280, 22); c.fill();
      if (frac > 0) { c.fillStyle = frac > .5 ? '#4cd964' : frac > .25 ? '#ffcc00' : '#ff3b30'; c.beginPath(); c.roundRect ? c.roundRect(22, 22, Math.max(14, 276 * frac), 18, 9) : c.rect(22, 22, 276 * frac, 18); c.fill(); }
      c.font = 'bold 15px Segoe UI'; c.textAlign = 'center'; c.fillStyle = '#fff'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeText(`❤ ${lives} / ${hpMax}`, 160, 32); c.fillText(`❤ ${lives} / ${hpMax}`, 160, 32); c.textAlign = 'left';
      c.font = 'bold 20px Segoe UI'; c.fillStyle = teamOn ? '#7dffb0' : '#ffd23f'; c.textAlign = 'left'; c.fillText((teamOn ? '👥🪙 ' : '🪙 ') + coins, 20, 59); c.fillStyle = '#fff'; c.fillText('⭐ ' + score, 125, 59); c.fillStyle = '#9dffb0'; c.fillText('x' + combo, 245, 59);
      panel(W - 190, 10, 180, 64); c.textAlign = 'right'; c.fillStyle = '#fff'; c.fillText('⏱ ' + fmtTime(S.settings.duration * 1000 - el), W - 22, 30); c.fillStyle = '#ffb3c1'; c.fillText(`🧟 ${t('pzWave')} ${wave}/${PLAN.waves}`, W - 22, 58);
      c.restore();
    }
    // облачко со словом над растением
    function bubble() {
      const q = queue(); if (!q.length || !q[0].word || dead) return;
      const word = q[0].word, next = q.slice(1).map(z => z.word).filter(Boolean);
      c.save(); c.font = 'bold 40px Segoe UI'; c.textBaseline = 'middle'; c.textAlign = 'left';
      const ww = c.measureText(word).width, bw = Math.max(210, ww + 56), bh = 92, bx = Math.min(W - bw - 10, Math.max(86, PLANT_X + 70 - bw / 2)), by = Math.max(74, LANE - 236);
      if (bubbleShake > 0) c.translate((Math.random() - .5) * 8, 0);
      c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.roundRect ? c.roundRect(bx + 4, by + 6, bw, bh, 22) : c.rect(bx + 4, by + 6, bw, bh); c.fill();
      c.fillStyle = '#fffdf2'; c.strokeStyle = INK; c.lineWidth = 4;
      c.beginPath(); c.roundRect ? c.roundRect(bx, by, bw, bh, 22) : c.rect(bx, by, bw, bh); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(PLANT_X + 34, by + bh - 2); c.lineTo(PLANT_X + 52, by + bh + 26); c.lineTo(PLANT_X + 70, by + bh - 2); c.fillStyle = '#fffdf2'; c.fill(); c.stroke();
      c.fillStyle = '#fffdf2'; c.fillRect(PLANT_X + 37, by + bh - 6, 30, 6);
      const wx = bx + (bw - ww) / 2, typed = buf.length;
      c.fillStyle = '#16a34a'; c.fillText(word.slice(0, typed), wx, by + 34);
      c.fillStyle = INK; c.fillText(word.slice(typed), wx + c.measureText(word.slice(0, typed)).width, by + 34);
      c.fillStyle = '#ffb300'; c.fillRect(wx + c.measureText(word.slice(0, typed)).width, by + 56, Math.max(10, c.measureText(word[typed] || '').width), 4);   // следующая буква
      if (next.length) { c.font = 'bold 18px Segoe UI'; c.fillStyle = '#7a7690'; c.textAlign = 'center'; c.fillText('→ ' + next.join('  ·  '), bx + bw / 2, by + 76); }
      c.restore();
    }
    // над зомби — номер очереди, у раненых полоска здоровья
    function mark(z, i) {
      const top = z.y - (z.kind === 'giant' ? 190 : z.kind === 'boss' ? 215 : z.kind === 'jock' ? 168 : 140), hi = i === 0 || (i === 1 && level >= 3);      // со 2-м растением бьются сразу двое
      if (i >= 0) {
        const bob = hi ? Math.sin(T / 160) * 4 : 0;
        circ(c, z.x - 22, top - 16 + bob, hi ? 14 : 11, hi ? '#ffd23f' : '#fff'); c.fillStyle = INK; c.font = 'bold ' + (hi ? 17 : 14) + 'px Segoe UI'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), z.x - 22, top - 15 + bob);
        if (i === 0) { c.font = 'bold 14px Segoe UI'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(t('zn_' + z.kind), z.x - 22, top - 42); c.fillStyle = '#fff'; c.fillText(t('zn_' + z.kind), z.x - 22, top - 42); }
        if (hi) poly(c, [[z.x - 28, top + 2 + bob], [z.x - 16, top + 2 + bob], [z.x - 22, top + 12 + bob]], '#ff4f5e');
      }
      if (z.hp < z.max) { c.fillStyle = INK; c.fillRect(z.x - 33, top + 14, 56, 8); c.fillStyle = '#ff4f5e'; c.fillRect(z.x - 31, top + 16, 52 * z.hp / z.max, 4); }
    }

    /* --- остальные дорожки: настоящие ученики своей группы (в режиме «соло» их нет) --- */
    const ROWY = [168, 248, 328, 408, 488];
    const groupOn = !!S.settings.plantGroup && S.settings.plantGroup !== 'solo' && S.settings.plantTeams !== 'off';
    let decor = [];
    const DX = PLANT_X + 150;                           // растения одноклассников стоят правее облачка со словом, чтобы их было видно
    const decorKinds = ['normal', 'normal', 'cone', 'bucket', 'flag', 'runner'];
    // дорожки берутся из списка игроков: растение, имя, жизни и очки у каждого настоящие; когда у одноклассника растёт число убитых зомби, на его дорожке появляется зомби и растение стреляет
    function syncMates() {
      if (!groupOn) { decor = []; return; }
      const mates = S.players.filter(p => p.id !== me.id && (p.team || 0) === myTeam && !p.god && !p.bot).sort((a, b) => b.score - a.score).slice(0, 4);
      const keep = decor.filter(d => mates.some(p => p.id === d.id));
      const free = [0, 1, 2, 4].filter(r => !keep.some(d => d.r === r));
      for (const p of mates) {
        let d = keep.find(x => x.id === p.id);
        if (!d) {
          const r = free.shift(); if (r === undefined) continue;
          d = { id: p.id, r, y: ROWY[r], zs: [], peas: [], kills: p.progress || 0, lives: p.lives == null ? 10 : p.lives, hurt: 0, queue: 0, cd: 0 };
          keep.push(d);
        }
        d.name = p.name; d.k = PLANTS[p.plant] ? p.plant : 'pea'; d.score = p.score || 0; d.dead = !!p.dead;
        const kl = p.progress || 0; if (kl > d.kills) { d.queue += Math.min(3, kl - d.kills); } d.kills = kl;
        const lv = p.lives == null ? d.lives : p.lives; if (lv < d.lives) d.hurt = 450; d.lives = lv;
      }
      decor = keep;
    }
    function decorStep(dt) {
      for (const d of decor) {
        if (d.hurt > 0) d.hurt -= dt;
        d.cd -= dt;
        if (d.queue > 0 && !d.dead && d.cd <= 0) {                              // одноклассник убил зомби: показываем это
          d.cd = 480; d.queue--;
          d.zs.push({ x: W * .5 + Math.random() * W * .38, kind: decorKinds[(Math.random() * decorKinds.length) | 0], hp: 1, seed: Math.random() * 6, dying: 0, flash: 0 });
          d.peas.push({ x: DX + 48, ice: d.k === 'snow' });
        }
        for (const q of d.peas) { q.x += 560 * dt / 1000; const z = d.zs.find(z => !z.dying && Math.abs(z.x - q.x) < 24); if (z) { q.gone = 1; z.hp--; z.flash = 140; if (z.hp <= 0) z.dying = 1; } else if (q.x > W) q.gone = 1; }
        d.peas = d.peas.filter(q => !q.gone);
        for (const z of d.zs) { if (z.dying) { z.dying += dt; continue; } if (z.flash > 0) z.flash -= dt; if (z.x > DX + 140) z.x -= 16 * dt / 1000; }
        d.zs = d.zs.filter(z => !z.dying || z.dying < 700);
      }
    }
    function decorDraw(layer) {                         // layer 0: дорожки выше игрока, 1: дорожка ниже
      for (const d of decor) {
        if ((d.r > 3 ? 1 : 0) !== layer) continue;
        c.save(); c.fillStyle = '#d63a2e'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.roundRect ? c.roundRect(58, d.y - 26, 36, 22, 6) : c.rect(58, d.y - 26, 36, 22); c.fill(); c.stroke(); c.fillStyle = '#444'; c.beginPath(); c.arc(66, d.y - 2, 6, 0, 7); c.arc(86, d.y - 2, 6, 0, 7); c.fill(); c.stroke(); c.restore();
        if (d.dead) c.globalAlpha = .4;
        drawPlant(c, d.k, DX, d.y, .74, T + d.r * 300, 0, d.hurt > 0 ? d.hurt / 450 : 0);
        c.globalAlpha = 1;
        for (const z of [...d.zs].sort((a, b) => a.x - b.x)) drawZombie(c, z.kind, z.x, d.y, T, { scale: .74, seed: z.seed, dying: z.dying ? Math.min(1, z.dying / 600) : 0, flash: z.flash });
        for (const q of d.peas) { circ(c, q.x, d.y - 52, 7, q.ice ? '#9fe3ff' : '#7ddc5f'); }
        // подпись рядом с растением: имя ученика и название растения, ниже жизни и очки
        const nm = d.name.length > 13 ? d.name.slice(0, 12) + '…' : d.name, pn = t('pl_' + d.k), l1 = `${d.dead ? '💀 ' : ''}${nm} · ${pn}`, l2 = `❤ ${d.lives}   ⭐ ${d.score}`;
        c.save(); c.textBaseline = 'middle'; c.textAlign = 'left';
        c.font = 'bold 14px Segoe UI'; const w1 = c.measureText(l1).width; c.font = 'bold 13px Segoe UI'; const w2 = c.measureText(l2).width;
        const tw = Math.max(w1, w2) + 18, tx = DX + 44, ty = d.y - 64;
        c.fillStyle = 'rgba(30,18,60,.88)'; c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5;
        c.beginPath(); c.roundRect ? c.roundRect(tx, ty - 22, tw, 44, 12) : c.rect(tx, ty - 22, tw, 44); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(tx, ty - 5); c.lineTo(tx - 9, ty + 3); c.lineTo(tx, ty + 9); c.closePath(); c.fillStyle = 'rgba(30,18,60,.88)'; c.fill();     // уголок к растению
        c.font = 'bold 14px Segoe UI'; c.fillStyle = '#fff'; c.fillText(l1, tx + 9, ty - 8);
        c.font = 'bold 13px Segoe UI'; c.fillStyle = '#ffe27a'; c.fillText(l2, tx + 9, ty + 10); c.restore();
      }
      if (layer === 1) { c.save(); c.fillStyle = '#d63a2e'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.roundRect ? c.roundRect(58, LANE - 26, 36, 22, 6) : c.rect(58, LANE - 26, 36, 22); c.fill(); c.stroke(); c.restore(); }
    }
    function draw(el) {
      c.setTransform(k, 0, 0, k, 0, 0);
      c.drawImage(background(diff === 'hard'), 0, 0, W, H);
      decorDraw(0);
      c.save(); if (shake > 0) c.translate((Math.random() - .5) * 6, (Math.random() - .5) * 6);
      const sc = 1.25 + level * .03;
      drawPlant(c, kind, PLANT_X, LANE, sc, T, fire, hurtFx);
      if (level >= 3) drawPlant(c, kind, PLANT_X + 62, LANE + 20, sc, T + 250, fire, hurtFx);          // второе, такое же растение
      if (shieldUntil > T) {
        const pulse = 1 + Math.sin(T / 180) * .03, left = shieldUntil - T; c.save(); c.globalAlpha = left < 4000 && Math.floor(T / 200) % 2 ? .25 : .55;
        const g = c.createRadialGradient(PLANT_X + 30, LANE - 70, 20, PLANT_X + 30, LANE - 70, 120 * pulse); g.addColorStop(0, 'rgba(125,227,255,.1)'); g.addColorStop(1, 'rgba(125,227,255,.75)');
        c.fillStyle = g; c.beginPath(); c.arc(PLANT_X + 30, LANE - 70, 120 * pulse, 0, 7); c.fill(); c.strokeStyle = '#d9f6ff'; c.lineWidth = 4; c.stroke(); c.restore();
      }
      // звёзды уровня
      c.font = '16px Segoe UI Emoji'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('⭐'.repeat(Math.min(level, 8)), PLANT_X, LANE + 38);
      for (const z of [...zs].sort((a, b) => a.y - b.y)) {
        drawZombie(c, z.kind, z.x, z.y, T, { seed: z.seed, dying: z.dying ? Math.min(1, z.dying / 600) : 0, flash: z.flash, frozen: z.slowUntil > T, eating: z.x <= stopX() + 2 && !z.fleeing, hop: z.hop, dance: z.dance });
        if (z.sleeping && !z.dying) { c.font = 'bold 22px Segoe UI'; c.textAlign = 'center'; c.fillStyle = '#b9e0ff'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText('Zzz', z.x - 6, z.y - 122 - Math.abs(Math.sin(T / 400)) * 6); c.fillText('Zzz', z.x - 6, z.y - 122 - Math.abs(Math.sin(T / 400)) * 6); }
        if (z.burnUntil > T && !z.dying) { for (let q = 0; q < 3; q++) { c.fillStyle = q % 2 ? '#ffb300' : '#ff6d00'; c.beginPath(); c.arc(z.x - 14 + q * 12, z.y - 70 - Math.abs(Math.sin(T / 120 + q)) * 26, 6 - q, 0, 7); c.fill(); } }
        if (!z.dying && !z.fleeing) mark(z, queue().indexOf(z));
      }
      for (const s of shots) drawShot(c, kind, s.x, s.y, T);
      decorDraw(1);
      for (const f of fx) {
        const u = f.age / f.life;
        if (f.age < 0) continue;
        if (f.k === 'dot') { c.globalAlpha = 1 - u; c.fillStyle = f.col; c.fillRect(f.x - 3, f.y - 3, 6, 6); c.globalAlpha = 1; }
        else if (f.k === 'text') { c.globalAlpha = 1 - u; c.font = 'bold 22px Segoe UI Emoji'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(f.text, f.x, f.y - u * 40); c.fillStyle = f.col; c.fillText(f.text, f.x, f.y - u * 40); c.globalAlpha = 1; }
        else if (f.k === 'coin') { const x = f.sx + (40 - f.sx) * u * u, y = f.sy + (40 - f.sy) * u * u - Math.sin(u * 3.14) * 60; circ(c, x, y, 9, '#ffd23f'); c.fillStyle = '#b8860b'; c.font = 'bold 12px Segoe UI'; c.textAlign = 'center'; c.fillText('$', x, y + 4); }
        else if (f.k === 'boom') { c.globalAlpha = 1 - u; c.fillStyle = '#ff9f2e'; c.beginPath(); c.arc(f.x, f.y, 30 + u * 90, 0, 7); c.fill(); c.fillStyle = '#fff3a8'; c.beginPath(); c.arc(f.x, f.y, 14 + u * 40, 0, 7); c.fill(); c.globalAlpha = 1; }
      }
      c.restore();
      bubble();
      hud(el);
      if (teamOn) { c.save(); c.font = 'bold 16px Segoe UI'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = INK; const tt = t('pzTeam', { n: myTeam + 1 }); c.strokeText(tt, W / 2, 24); c.fillStyle = ['#ff7a8a', '#7dc8ff', '#7dffb0', '#ffe27a'][myTeam % 4]; c.fillText(tt, W / 2, 24); c.restore(); }
      if (banner.t > 0) { c.save(); c.globalAlpha = Math.min(1, banner.t / 400); c.font = 'bold 40px Segoe UI'; const bw0 = c.measureText(banner.text).width; if (bw0 > W - 60) c.font = 'bold ' + Math.floor(40 * (W - 60) / bw0) + 'px Segoe UI'; c.textAlign = 'center'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText(banner.text, W / 2, 130); c.fillStyle = '#ffd23f'; c.fillText(banner.text, W / 2, 130); c.restore(); }
      if (buf) { c.font = 'bold 26px Segoe UI'; c.textAlign = 'center'; c.lineWidth = 6; c.strokeStyle = INK; c.strokeText(buf, W / 2, H - 22); c.fillStyle = '#fff'; c.fillText(buf, W / 2, H - 22); }
    }

    const E = {
      html: `<div class="pz"><canvas id="pzc" width="${W}" height="${H}"></canvas><div class="pz-bar"><div class="pz-info" id="pzInfo"></div><button class="gray" id="pzUp"></button><button class="gray" id="pzSh" title="${esc(t('pzShieldTip'))}"></button><button class="gray" id="pzBm" title="${esc(t('pzBombTip'))}"></button><button class="gray" id="pzSpeed" title="${esc(t('pzSpeedTip'))}"></button></div></div><div class="hint">${t('pzHint')}</div><div class="side" id="side"></div>`,
      mount() {
        syncMates();
        cv = $('#pzc'); k = sharpK(cv);
        cv.width = Math.round(W * k); cv.height = Math.round(H * k); c = cv.getContext('2d'); c.imageSmoothingQuality = 'high';
        $('#pzUp').onclick = () => { upgrade(); $('#pzUp').blur(); };
        $('#pzSpeed').onclick = () => { faster(); $('#pzSpeed').blur(); };
        $('#pzSh').onclick = () => { buyShield(); $('#pzSh').blur(); };
        $('#pzBm').onclick = () => { buyBomb(); $('#pzBm').blur(); };
        bar(); liveBoard($('#side'), me.id); draw(0);
      },
      dbg: { give(n) { coins += n; earned += n; bar(); }, shield: () => shieldUntil > T, state: () => ({ coins, earned, spent, level, kills }), up: () => upgrade() },
      hint: () => cur && cur.word ? cur.word[buf.length] : '',
      begin() { wave = 1; say(t('pzPlan', { w: PLAN.waves, z: PLAN.total })); },
      onSnap() { syncMates(); liveBoard($('#side'), me.id); },
      stop() { },
      frame(dt, el) {
        T += dt; decorStep(dt); bubbleShake = Math.max(0, bubbleShake - dt); ensureWords(); fire = Math.max(0, fire - dt / 160); hurtFx = Math.max(0, hurtFx - dt / 300); shake = Math.max(0, shake - dt); banner.t -= dt;
        if (!dead) {
          // новая волна каждые 45 секунд: первым идёт зомби с флагом
          const w = Math.min(PLAN.waves, 1 + Math.floor(el / waveLen));
          if (w > wave) { wave = w; say(t('pzNew')); if (kind === 'pumpkin' && lives < hpMax) { lives++; floatText(PLANT_X, LANE - 140, '+1 ❤', '#ff8fa3'); } addZombie('flag'); for (let i = 0; i < Math.min(2, wave - 1); i++) setTimeout(() => { if (!dead && !E.over) addZombie(Math.random() < .5 ? 'normal' : 'runner'); }, 2500 * (i + 1)); }
          // король зомби выходит в конце каждой волны
          const inWave = el - (wave - 1) * waveLen;
          if (inWave > waveLen * .75 && bossWave !== wave && !zs.some(z => z.kind === 'boss' && !z.dying)) {
            bossWave = wave; say(t('pzBoss')); beep(110, .5, 'sawtooth', .08);
            addZombie('boss'); const bz = zs[zs.length - 1]; bz.hp = bz.max = Math.round(ZOMBIES.boss.hp * (1 + .4 * (wave - 1)) * (S.players.length > 6 ? 1.3 : 1)); bz.callT = 0;
          }
          if (el >= nextSp) spawn(el);
          if (kind === 'sunflower') { sunT += dt; if (sunT >= 4500 / (1 + .2 * (level - 1))) { sunT = 0; coins++; earned++; floatText(PLANT_X, LANE - 130, '+1 🪙', '#ffd23f'); bar(); } }
        }
        for (const z of zs) {
          if (z.flash > 0) z.flash -= dt;
          if (z.dying) { z.dying += dt; continue; }
          if (dead) continue;
          if (z.fleeing) { z.x += 320 * dt / 1000; if (z.x > W + 90) z.gone = true; continue; }          // вор убегает с монетами
          if (z.burnUntil > T && T >= z.nextBurn) { z.nextBurn = T + 800; burnTick(z); if (z.dying) continue; }
          if (z.kind === 'doctor') {                                                                    // лекарь лечит соседей
            z.healT += dt;
            if (z.healT >= 3500) {
              z.healT = 0; let healed = false;
              for (const o of zs) if (o !== z && !o.dying && !o.fleeing && o.hp < o.max && Math.abs(o.x - z.x) < 240) { o.hp = Math.min(o.max, o.hp + 6); floatText(o.x, o.y - 130, '+6 ✚', '#7dffb0'); healed = true; }
              if (healed) beep(740, .08, 'triangle', .03);
            }
          }
          if (z.kind === 'boss') {                                                                        // король зовёт подмогу
            z.callT += dt;
            if (z.callT >= 7000) { z.callT = 0; addZombie('normal'); addZombie('runner'); puff(z.x, z.y - 80, '#c77dd9', 12); beep(220, .2, 'sawtooth', .05); }
          }
          z.sleeping = z.stunUntil > T;
          if (z.sleeping) continue;
          let mult = z.slowUntil > T && z.kind !== 'jock' ? .45 : 1;                                    // качка не заморозить
          z.dance = false; z.hop = 0;
          if (z.kind === 'dancer') { if (Math.floor(T / 2500 + z.seed) % 2 === 0) { z.dance = true; mult = 0; } else mult *= 2.2; }      // то танцует, то несётся
          if (z.kind === 'jumper') { z.hopT += dt; const ph = z.hopT % 2400; if (ph < 520) { mult *= 3.3; z.hop = Math.sin(ph / 520 * Math.PI) * 36; } else mult *= .45; }
          if (z.x > stopX()) z.x -= z.sp * boost * mult * dt / 1000;
          else if (z.kind === 'thief') {
            const take = Math.min(coins, 8); coins -= take; spent += take; if (take) floatText(PLANT_X, LANE - 130, '-' + take + ' 🪙', '#ff7a8a');
            z.fleeing = true; z.word = ''; beep(200, .15, 'sawtooth', .05); bar();
          } else {
            z.bite += dt;
            if (z.bite >= 1500 && shieldUntil > T) { z.bite = 0; floatText(PLANT_X + 40, LANE - 130, '🛡', '#7de3ff'); beep(900, .06, 'sine', .03); }
            else if (z.bite >= 1500) {
              z.bite = 0; lives--; combo = 0; hurtFx = 1; shake = 250; beep(120, .2, 'sawtooth', .07);
              if (lives <= 0) { lives = 0; sync(el); die(); }
            }
          }
        }
        zs = zs.filter(z => !z.gone && (!z.dying || z.dying < 650));
        for (const s of shots) {
          const z = s.z; if (!z.dying) { s.tx = z.x; s.ty = z.y - 70; }
          const dx = s.tx - s.x, dy = s.ty - s.y, d = Math.hypot(dx, dy), step = 1500 * dt / 1000;
          if (d <= step + 8) { s.done = true; land(s); } else { s.x += dx / d * step; s.y += dy / d * step; }
        }
        shots = shots.filter(s => !s.done);
        for (const f of fx) { f.age += dt; if (f.k === 'dot') { f.x += f.vx * dt / 1000; f.y += f.vy * dt / 1000; f.vy += 600 * dt / 1000; } }
        fx = fx.filter(f => f.age < f.life);
        if (teamOn) {
          coins = Math.max(0, poolNow());
          const mates = S.players.filter(p => (p.team || 0) === myTeam && p.id !== me.id && !p.god && !p.bot);       // щит и бомба товарища действуют на всю группу
          const tsh = mates.reduce((a, p) => a + (p.sh || 0), 0), tbm = mates.reduce((a, p) => a + (p.bm || 0), 0);
          if (tsh > seenSh - shN) { seenSh = tsh + shN; if (!dead) activateShield(); }
          if (tbm > seenBm - bmN) { seenBm = tbm + bmN; if (!dead) boom(); }
        }                                  // монеты команды общие
        if (!dead && T - lastPush > 250) { lastPush = T; sync(el); bar(); }
        if (T - kAt > 500) {
          kAt = T; const nk = sharpK(cv);
          if (nk !== k) { k = nk; cv.width = Math.round(W * k); cv.height = Math.round(H * k); c.imageSmoothingQuality = 'high'; }
        }
        draw(el);
      },
      key(e) {
        if (dead) return;
        const kk = e.key;
        if (kk === 'Tab') { if (e.preventDefault) e.preventDefault(); faster(); return; }
        if (kk === 'Enter') { upgrade(); return; }
        if (kk === 'ArrowLeft') { if (e.preventDefault) e.preventDefault(); buyShield(); return; }
        if (kk === 'ArrowRight') { if (e.preventDefault) e.preventDefault(); buyBomb(); return; }
        if (kk === 'Backspace') { buf = buf.slice(0, -1); return; }
        if (kk === 'Escape') { buf = ''; return; }
        if (kk.length !== 1 || kk === ' ') return;
        ensureWords(); if (!cur || !cur.word) return;
        const cb = buf + kk.toLowerCase();
        if (!cur.word.startsWith(cb)) { err++; combo = 0; bubbleShake = 200; beep(160, .08, 'sawtooth', .04); return; }
        buf = cb; correct++; beep(620 + cb.length * 25, .03, 'square', .02);
        if (buf === cur.word) {
          const first = cur, second = level >= 3 ? (alive().find(z => !z.pending && z !== first) || first) : null;     // второе растение бьёт следующего
          buf = ''; cur = null;                                                                                      // дальше — следующее слово
          first.pending++; shoot(first, 0);
          if (second) { second.pending++; shoot(second, 1); }
        }
      }
    };
    return E;
  }
  return { engine, icon, PLANTS, ZOMBIES, drawPlant, drawZombie, lenOf, dmgOf, costOf };
})();
Engines.plants = PZ.engine;
