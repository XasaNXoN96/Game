'use strict';
// Боты в «Башне». Бот — обычный игрок: он ходит по той же башне и обменивается с сервером так же, как ученик,
// поэтому оружие, урон, броня и поддержка у него работают по тем же правилам.
// Ум растёт с высотой: каждые 10 м прибавляется заданный учителем процент, максимум 100%.
const fs = require('fs'), path = require('path'), vm = require('vm');
const tower = require('./tower-server');
const WEAPONS = require('./public/weapons');
const BY = Object.fromEntries(WEAPONS.map(w => [w.id, w]));
const PXM = 12, AMMO = 20, G = 1650;
const NAMES = ['Робо', 'Пикси', 'Бип', 'Гайка', 'Винтик', 'Искра', 'Чип', 'Болт', 'Нано', 'Зуммер'];
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// башня строится тем же кодом, что и у игроков
let lib = null;
function level(room) {
  if (!lib) {
    const src = fs.readFileSync(path.join(__dirname, 'public', 'tower.js'), 'utf8');
    const app = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
    const code = app.match(/function mulberry\(a\) \{.*\}/)[0] + '\n'
      + src.slice(src.indexOf('const PXM'), src.indexOf('/* ---------- игра ---------- */')) + '\n({ buildTower, twX });';
    lib = vm.runInNewContext(code, { WEAPONS, nowS: () => Date.now(), Math });
  }
  const s = room.settings;
  if (!room.blv || room.blv.seed !== room.content.seed) {
    const lv = lib.buildTower(room.content.seed, s.height, s.diff, s.mapw || 2400);
    // платформы, где бота может задеть препятствие
    const danger = new Set([...lv.spikes, ...lv.saws, ...lv.fires, ...lv.hammers].map(k => k.q));
    for (const h of [...lv.lasers, ...lv.rocks.map(k => ({ y: k.bottom + 40 })), ...lv.bees, ...lv.gloves, ...lv.holes]) {
      let best = null;
      for (const q of lv.plats) if (q.y > 0 && !q.cp && (!best || Math.abs(q.y - h.y) < Math.abs(best.y - h.y))) best = q;
      if (best) danger.add(best);
    }
    room.blv = { seed: room.content.seed, lv, danger };
  }
  return room.blv;
}
const px = q => lib.twX(q);

// убрать старых ботов и добавить столько, сколько выбрал учитель
function setup(room) {
  for (const [id, p] of room.players) if (p.bot) room.players.delete(id);
  const s = room.settings;
  if (s.mode !== 'tower' || room.solo && !s.bots) return;
  const used = new Set([...room.players.values()].map(p => p.name.toLowerCase()));
  const names = NAMES.slice().sort(() => Math.random() - .5);
  for (let i = 0; i < (s.bots || 0) && room.players.size < 60; i++) {
    let name = '🤖 ' + names[i % names.length];
    if (used.has(name.toLowerCase())) name += ' ' + (i + 2);
    const id = 'bot' + Math.random().toString(36).slice(2, 8);
    room.players.set(id, { id, name, emoji: '🤖', bot: true, skin: Math.random() * 36 | 0, iq: s.botStart || 0, total: 0, team: 0 });
  }
}

function fresh(room, pl) {
  const x = (room.settings.mapw || 2400) / 2 - 150 + Math.random() * 300;
  return {
    x, y: 0, face: 1, i: 0, mode: 'wait', t: rnd(.3, 2), air: null, vx: 0, vy: 0, cp: { x, y: 0, i: 0, m: 0 }, best: 0,
    energy: room.settings.energy ?? 600, hp: 100, deaths: 0, inv: {}, cur: 'none',
    taken: new Map(), rot: 0, rotId: '', shotAt: Date.now() + rnd(6000, 12000), slow: 0, solved: 0, out: { shots: [], hits: [], selfDmg: 0, heal: 0, armor: false, support: null }
  };
}

const smart = (room, pl, b) => {
  // адаптация: если ученики поднялись заметно выше бота, он «умнеет» (до +25), если бот сильно впереди — немного упрощается (до −15)
  let adj = 0;
  const hum = [...room.players.values()].filter(x => !x.bot && !x.god);
  if (hum.length) { const d = Math.max(...hum.map(x => x.score || 0)) - b.best; adj = d > 20 ? Math.min(25, (d - 20) / 4) : d < -40 ? -Math.min(15, (-d - 40) / 4) : 0; }
  pl.iq = Math.round(clamp((room.settings.botStart ?? 10) + Math.floor(b.best / 10) * (room.settings.botGain || 5) + adj, 0, 100));
  return pl.iq / 100;
};

function give(b, w) { b.inv[w.id] = w.melee ? Infinity : (b.inv[w.id] || 0) + AMMO; b.cur = w.id; }
function nextWeapon(b) {
  const have = WEAPONS.find(w => !w.melee && b.inv[w.id] > 0) || WEAPONS.find(w => b.inv[w.id] > 0);
  b.cur = have ? have.id : 'none';
}
const NONE = { id: 'none', melee: true, cost: 0, cd: 1000 };

function respawn(b) {
  Object.assign(b, { x: b.cp.x, y: b.cp.y, i: b.cp.i, mode: 'wait', t: rnd(.6, 1.6), air: null, vx: 0, vy: 0, hp: 100 });
}

function fall(b, vx, vy) { b.mode = 'fall'; b.vx = vx; b.vy = vy; b.air = null; }

// бот встал на платформу
function land(room, pl, b, q, iq) {
  const { lv, danger } = level(room), s = room.settings, now = Date.now();
  const main = lv.plats.indexOf(q);
  if (main >= 0) b.i = main;
  else { let i = 0; for (let k = 0; k < lv.plats.length && lv.plats[k].y <= q.y; k++) i = k; b.i = i; }
  b.y = q.y; b.x = clamp(b.x, px(q) + 8, px(q) + q.w - 8); b.on = q; b.onX = px(q); b.air = null; b.vx = b.vy = 0;
  b.mode = 'wait'; b.t = rnd(.08, .3) + (1 - iq) * rnd(0, 1.6);
  b.best = Math.max(b.best, Math.min(s.height, Math.floor(q.y / PXM)));
  if (q.cp && q.cp > b.cp.m) { b.cp = { x: px(q) + q.w / 2, y: q.y, i: b.i, m: q.cp }; b.out.heal = 100; b.hp = 100; b.energy += 100; }
  // припасы на этой платформе
  for (const c of lv.crates) {
    if (c.y !== q.y || c.x < px(q) - 5 || c.x > px(q) + q.w + 5 || (b.taken.get(c) || 0) > now) continue;
    if (BY[c.kind]) {                                  // оружие: с 10 м и только одно на всех
      const n = lv.crates.indexOf(c);
      if (b.best >= 10 && !(room.ttaken && room.ttaken.has(n))) { pl.score = Math.max(pl.score || 0, b.best); if (tower.takeCrate(room, pl, n)) give(b, BY[c.kind]); }
      continue;
    }
    const gun = BY[b.cur] && !BY[b.cur].melee ? b.cur : (WEAPONS.find(w => !w.melee && b.inv[w.id] !== undefined) || {}).id;
    if (c.kind === 'ammo' && !gun) continue;
    b.taken.set(c, now + 30000);
    if (c.kind === 'med') { b.out.heal = Math.min(100, b.out.heal + 50); }
    else if (c.kind === 'armor') b.out.armor = true;
    else if (c.kind === 'ammo') { b.inv[gun] = (b.inv[gun] || 0) + AMMO; b.cur = gun; }
  }
  // препятствие или монстр: чем бот глупее, тем чаще попадается
  const monster = lv.monsters.some(m => m.y === q.y && m.px === q.x);
  if ((danger.has(q) || monster) && Math.random() < .04 + (1 - iq) * .55) {
    const hit = { easy: 8, medium: 12, hard: 18 }[s.diff] || 12;
    b.out.selfDmg += hit;
    if (Math.random() < (1 - iq) * .4) fall(b, rnd(-220, 220), 330);
    else b.t += .5;
  } else if (q.ice && Math.random() < (1 - iq) * .35) fall(b, b.face * 160, 60);   // поскользнулся
}

// начать прыжок к следующей платформе
function jump(room, pl, b, iq, bad) {
  const { lv } = level(room), from = lv.plats[b.i];
  let j = b.i + 1, kind = 'jump';
  if (j >= lv.plats.length) return;
  if (from && b.on === from && from.tramp && Math.random() < .15 + iq * .75) {     // прыгнул на батут
    while (j + 1 < lv.plats.length && lv.plats[j + 1].y <= from.y + 120) j++;
    kind = 'tramp';
  } else if (from && b.on === from && from.rocket && Math.random() < .1 + iq * .85) {
    j = Math.min(lv.plats.length - 1, b.i + 6);
    for (let k = b.i + 1; k < j; k++) if (lv.plats[k].cp) { j = k; break; }
    kind = 'rocket';
  }
  const q = lv.plats[j];
  let miss = kind === 'jump' ? .45 - .44 * iq : (1 - iq) * .15;
  miss += { easy: -.04, medium: 0, hard: .04 }[room.settings.diff] || 0;
  if (bad) miss += .15 * (1.3 - iq);
  const fail = Math.random() < miss;
  const dir = px(q) + q.w / 2 >= b.x ? 1 : -1;
  let tx = px(q) + q.w * rnd(.25, .75);
  // промах: не долетел до края или перелетел
  if (fail) tx = Math.random() < .65 ? (dir > 0 ? px(q) - rnd(18, 55) : px(q) + q.w + rnd(18, 55)) : (dir > 0 ? px(q) + q.w + rnd(18, 50) : px(q) - rnd(18, 50));
  const rise = q.y - b.y, dist = Math.abs(tx - b.x);
  const T = kind === 'rocket' ? 1.3 : kind === 'tramp' ? 1.2 : clamp(.42 + Math.max(0, rise) / 420 + dist / 800, .5, 1.1);
  b.energy = Math.max(0, b.energy - (kind === 'jump' ? (rise > 70 || dist > 90 ? 30 : 12) : 6));
  b.face = dir; b.mode = 'jump'; b.on = null;
  b.air = { x0: b.x, y0: b.y, tx, ty: q.y, t: 0, T, arc: kind === 'rocket' ? 0 : kind === 'tramp' ? 90 : 55, q, fail };
}

// решает примеры, когда кончилась энергия: ошибается и думает дольше, если глупый
function think(room, pl, b, iq, dt) {
  b.t -= dt;
  if (b.t > 0) return;
  if (Math.random() < .55 + .45 * iq) { b.energy += room.settings.gain || 150; b.solved++; }
  if (b.solved >= 1 + (iq > .5 ? 1 : 0)) { b.mode = 'wait'; b.t = .3; pl.think = false; }
  else b.t = 1.2 + (1 - iq) * rnd(1, 4);
}

function move(room, pl, b, iq, dt, bad) {
  const { lv } = level(room), now = Date.now();
  if (now < b.slow) dt *= .5;
  if (b.mode === 'think') return think(room, pl, b, iq, dt);
  if (b.on) { const nx = px(b.on); b.x += nx - b.onX; b.onX = nx; }          // машина везёт
  if (b.mode === 'jump') {
    const a = b.air;
    a.t += dt;
    const k = Math.min(1, a.t / a.T), tx = a.tx + (a.fail ? 0 : px(a.q) - a.q.x);
    b.x = a.x0 + (tx - a.x0) * k;
    b.y = a.y0 + (a.ty - a.y0) * k + 4 * a.arc * k * (1 - k);
    if (k < 1) return;
    if (!a.fail) return land(room, pl, b, a.q, iq);
    return fall(b, b.face * rnd(30, 90), -120);
  }
  if (b.mode === 'fall') {
    const oy = b.y;
    b.vy = Math.max(-900, b.vy - G * dt);
    b.x = clamp(b.x + b.vx * dt, 16, lv.world - 16); b.y += b.vy * dt;
    if (b.vy <= 0) {
      let hit = null;
      for (const q of lv.all) if (q.y <= oy + .5 && q.y >= b.y && b.x + 12 > px(q) && b.x - 12 < px(q) + q.w && (!hit || q.y > hit.y)) hit = q;
      if (hit) return land(room, pl, b, hit, iq);
    }
    if (b.y < b.cp.y - 360 || b.y < -100) respawn(b);
    return;
  }
  // стоит на платформе
  if (b.energy < 30) { b.mode = 'think'; b.t = 1 + (1 - iq) * 3; b.solved = 0; pl.think = true; return; }
  const q = b.i + 1 < lv.plats.length ? lv.plats[b.i + 1] : null;
  if (!q) return;
  const here = b.on || lv.plats[b.i];
  if (b.mode === 'wait') {
    b.t -= dt;
    if (b.t > 0) return;
    // подходит к краю в сторону следующей платформы
    const goal = clamp(px(q) + q.w / 2, px(here) + 12, px(here) + here.w - 12);
    b.target = here.y === 0 ? clamp(goal, 16, lv.world - 16) : goal;
    if (here.tramp && Math.random() < iq) b.target = px(here) + here.tramp;
    if (here.rocket && Math.random() < iq) b.target = px(here) + here.rocket;
    if (Math.random() < (1 - iq) * .18) b.target = rnd(px(here) + 12, px(here) + here.w - 12);   // глупый бродит
    b.mode = 'walk';
    return;
  }
  const d = b.target - b.x, step = (140 + 125 * iq) * dt;
  if (d) b.face = d > 0 ? 1 : -1;
  if (Math.abs(d) > step) { b.x += Math.sign(d) * step; return; }
  b.x = b.target;
  jump(room, pl, b, iq, bad);
}

function fight(room, pl, b, iq, others, strikes, nuke) {
  const s = room.settings, now = Date.now(), pvp = s.pvp !== 'off';
  const foes = pvp ? others.filter(o => !o.god && !o.safe && !(s.towerTeams === 'on' && o.team === (pl.team || 0))) : [];
  // артиллерия, авиация и бомба — умные боты тоже вызывают
  if (iq >= .4 && foes.length && Math.random() < .004) {
    const top = foes.slice().sort((x, y) => y.y - x.y)[0];
    if (nuke) b.out.support = { kind: 'nuke', x: top.x, y: top.y };
    else if (strikes > 0) b.out.support = { kind: Math.random() < .5 ? 'art' : 'air', x: Math.round(top.x), y: Math.round(top.y) };
  }
  if (s.towerBoss !== 'off' && room.tboss && !room.tboss.dead && b.y > s.height * PXM - 600 && Math.random() < .006 * (1.5 - iq)) b.out.selfDmg += { easy: 8, medium: 16, hard: 28, hell: 40 }[s.dragonLv] || 16;
  if (now < b.shotAt || b.mode === 'think') return;
  if (!(b.inv[b.cur] > 0)) {
    if (b.best < 10) return;
    nextWeapon(b);
    // без патронов покупает оружие за энергию, как ученик
    if ((b.cur === 'none' || b.cur === 'sword') && iq > .3) {
      const can = WEAPONS.filter(w => !w.melee && w.cost <= b.energy - 100);
      if (can.length) { const w = can[Math.random() * can.length | 0]; b.energy -= w.cost; give(b, w); }
    }
  }
  const w = BY[b.cur] || NONE, range = w.melee ? 60 : 420;
  if (w === NONE) { b.shotAt = now + 500; return; }
  let target = null, best = range;
  for (const o of foes) { const d = Math.hypot(o.x - b.x, o.y - b.y); if (d < best && Math.abs(o.y - b.y) < 220) { best = d; target = o; } }
  const boss = !target && s.towerBoss !== 'off' && room.tboss && !room.tboss.dead && b.y > s.height * PXM - 500;
  if (!target && !boss) { b.shotAt = now + 300; return; }
  b.shotAt = now + Math.max(w.cd, 1600) + rnd(0, 1200) + (1 - iq) * rnd(800, 3000);
  const tx = target ? target.x : b.x + b.face * 120, ty = target ? target.y + 20 : b.y + 100;
  const a = Math.atan2(ty - b.y - 20, tx - b.x) + (Math.random() - .5) * (1 - iq) * 1.1;
  b.face = Math.cos(a) >= 0 ? 1 : -1;
  b.out.shots.push({ w: w.id, x: b.x + Math.cos(a) * 20, y: b.y + 20 + Math.sin(a) * 8, a });
  b.energy = Math.max(0, b.energy - (w.melee ? 2 : 4));
  if (b.inv[b.cur] !== Infinity && --b.inv[b.cur] <= 0) nextWeapon(b);
  const chance = w.melee ? .25 + .45 * iq : (.08 + .4 * iq) * (1 - best / 900);
  if (boss) { if (Math.random() < .3 + .6 * iq) b.out.hits.push({ to: 'BOSS', w: w.id, vx: 0 }); }
  else if (Math.random() < chance) b.out.hits.push({ to: target.id, w: w.id, vx: b.face });
}

function step(room, pl, dt) {
  const s = room.settings, now = Date.now();
  if (!pl.b || pl.bRound !== room.round) { pl.b = fresh(room, pl); pl.bRound = room.round; pl.think = false; }
  const b = pl.b, iq = smart(room, pl, b);
  const bad = (room.tevents || []).some(e => /^pw_(tornado|thunder|ice|storm)$/.test(e.kind) && now - e.at < e.dur * 1000);
  // новое случайное оружие каждые N секунд, как у всех
  if (s.rotate && b.best >= 10) {
    const idx = Math.floor((now - room.startAt) / (s.rotate * 1000));
    if (idx !== b.rot) {
      b.rot = idx;
      if (b.rotId) delete b.inv[b.rotId];
      const pool = WEAPONS.filter(w => !['pistol', 'sword'].includes(w.id) && w.id !== b.cur);
      const w = pool[Math.random() * pool.length | 0];
      b.rotId = b.inv[w.id] ? '' : w.id;
      b.inv[w.id] = w.melee ? Infinity : Math.max(AMMO, b.inv[w.id] || 0); b.cur = w.id;
    }
  }
  move(room, pl, b, iq, dt, bad);
  const out = b.out;
  b.out = { shots: [], hits: [], selfDmg: 0, heal: 0, armor: false, support: null };
  const r = tower.sync(room, pl.id, Object.assign({ x: Math.round(b.x), y: Math.round(b.y), face: b.face, skin: pl.skin, w: b.cur, best: b.best }, out));
  if (!r.ok) return;
  b.hp = r.me.hp;
  if (r.me.deaths > b.deaths) { b.deaths = r.me.deaths; respawn(b); return; }
  for (const g of r.me.gifts || []) {
    if (g === 'energy') b.energy += 500;
    else if (g === 'ammo') { const id = !BY[b.cur] || BY[b.cur].melee ? 'pistol' : b.cur; b.inv[id] = (b.inv[id] || 0) + AMMO; b.cur = id; }
    else if (BY[g]) give(b, BY[g]);
  }
  for (const k of r.me.kb) {
    if (k.drop) {                                   // ядерный взрыв: вниз
      const { lv } = level(room), target = Math.max(0, b.y - k.drop * PXM);
      let i = 0;
      for (let n = 0; n < lv.plats.length; n++) { const q = lv.plats[n]; if (!q.car && !q.crumble && !q.blink && q.y <= target + 1) i = n; }
      const q = lv.plats[i];
      if (q.y) b.x = px(q) + q.w / 2;
      if (b.cp.y > q.y) {
        let low = 0; for (let n = 0; n <= i; n++) if (lv.plats[n].cp) low = n;
        b.cp = { x: b.x, y: lv.plats[low].y, i: low, m: lv.plats[low].cp || 0 };
      }
      land(room, pl, b, q, iq);
      continue;
    }
    if (k.eff === 'ice') b.slow = now + 2000;
    if (b.mode !== 'fall' && k.vy > 60 && Math.random() < Math.min(.8, k.vy / 500) * (1 - iq * .65)) fall(b, k.vx * .8, k.vy);
  }
  if (r.events.some(e => e.kind === 'pw_tornado') && Math.random() < .7 - iq * .4) fall(b, rnd(-300, 300), 420);
  fight(room, pl, b, iq, r.others, r.me.strikes, r.me.nuke);
}

// все боты комнаты, dt в секундах
function run(room, dt) {
  if (room.settings.mode !== 'tower' || !room.content || Date.now() < room.startAt) return;
  for (const pl of room.players.values()) if (pl.bot) step(room, pl, dt);
}

module.exports = { setup, run };
