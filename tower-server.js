'use strict';
// Сервер режима «Башня»: позиции игроков, выстрелы, HP. Урон считает сервер.
const WEAPONS = require('./public/weapons');
const BY = Object.fromEntries(WEAPONS.map(w => [w.id, w]));
const num = (v, a, b) => Math.max(a, Math.min(b, +v || 0));

function fresh() {
  return { x: 480, y: 0, face: 1, skin: 0, w: 'pistol', hp: 100, deaths: 0, kills: 0, hurtAt: 0, safeUntil: Date.now() + 8000, kb: [], burn: [], seen: 0, hitAt: {}, tick: Date.now() };
}

function damage(room, target, amount, by) {
  const t = target.tw, now = Date.now();
  if (target.god || now < t.safeUntil || amount <= 0) return;      // у учителя VIP-броня
  if (t.armor > 0) {                                  // броня держит 3 попадания, здоровье не тратится
    if (now - (t.armorAt || 0) > 350) { t.armor--; t.armorAt = now; }   // дробь одного выстрела считается за одно
    return;
  }
  if (now - (t.armorAt || 0) <= 350) return;
  t.hp -= amount; t.hurtAt = now;
  if (t.hp > 0) return;
  t.deaths++; t.hp = 100; t.armor = 0; t.safeUntil = now + 3500; t.burn = []; t.kb = [];
  if (by && by !== target && by.tw) by.tw.kills++;
  room.tfeed.push({ n: ++room.tseq, by: by && by !== target ? by.name : '', to: target.name });
  if (room.tfeed.length > 20) room.tfeed.shift();
  room.dirty = true;
}

// поддержка: артиллерия и авиация (по одной за сохранение, не больше 2 за раунд) и одна ядерная бомба лидера
const PXM = 12;
const strikesLeft = (pl) => pl.god ? 99 : Math.max(0, Math.min(2, Math.floor(pl.score / 250)) - ((pl.tw && pl.tw.used) || 0));
const nukeReady = (room, id) => !!(room.players.get(id) || {}).god || room.settings.nuke !== 'off' && room.nukeOwner === id && room.nukeUsed < (room.settings.nukeN || 1);
function callSupport(room, pl, req) {
  const t = pl.tw, now = Date.now();
  if (!req || !['art', 'air', 'nuke'].includes(req.kind)) return;
  if (req.kind === 'nuke') {
    if (!nukeReady(room, pl.id)) return;
    if (now - (t.lastNuke || 0) < 5000) return;
    t.lastNuke = now; if (!pl.god) room.nukeUsed++;            // бомба учителя не отнимает бомбу у лидера
  } else {
    if (strikesLeft(pl) <= 0 || now - (t.lastCall || 0) < 3000) return;
    t.used = (t.used || 0) + 1; t.lastCall = now;
  }
  const nuke = req.kind === 'nuke';
  room.tevents.push({ n: ++room.tseq, at: now, hitAt: now + (nuke ? 3000 : 1600), kind: req.kind, by: pl.id, name: pl.name,
    x: nuke && !pl.god ? t.x : num(req.x, 0, 4000), y: nuke && !pl.god ? t.y : num(req.y, 0, 30000), r: room.settings.nukeR || 200, drop: room.settings.nukeDrop || 50, done: false });
  if (room.tevents.length > 12) room.tevents.shift();
}
const mates = (room, a, b) => room.settings.towerTeams === 'on' && a && b && (a.team || 0) === (b.team || 0);
function resolveSupport(room) {
  const now = Date.now(), pvp = room.settings.pvp !== 'off';
  for (const e of room.tevents) {
    if (e.done || now < e.hitAt) continue;
    e.done = true;
    const by = room.players.get(e.by);
    if (!pvp && !(by && by.god)) continue;
    for (const q of room.players.values()) {
      const o = q.tw;
      if (!o || q.god || q.id === e.by || mates(room, by, q)) continue;
      if (e.kind === 'nuke') {
        if (Math.abs(o.y - e.y) <= e.r * PXM) o.kb.push({ vx: 0, vy: 0, eff: '', drop: e.drop });
      } else if (e.kind === 'art' ? Math.hypot(o.x - e.x, o.y - e.y) < 170 : Math.abs(o.y - e.y) < 90 && Math.abs(o.x - e.x) < 430) {
        o.kb.push({ vx: o.x < e.x ? -1 : 1, vy: 260, eff: '' });
        damage(room, q, e.kind === 'art' ? 45 : 35, by);
      }
    }
  }
}

// силы стихии: вызывает только учитель
const POWERS = { lightning: 2, tornado: 9, thunder: 12, ice: 12, storm: 12 };   // сколько секунд действует
function callPower(room, pl, kind) {
  if (!pl.god || !POWERS[kind]) return;
  const t = pl.tw, now = Date.now();
  t.powerAt = t.powerAt || {};
  if (now - (t.powerAt[kind] || 0) < 5000) return;
  t.powerAt[kind] = now;
  room.tevents.push({ n: ++room.tseq, at: now, hitAt: now, kind: 'pw_' + kind, by: pl.id, name: pl.name, x: t.x, y: t.y, dur: POWERS[kind], done: true });
  if (room.tevents.length > 12) room.tevents.shift();
  if (kind === 'lightning') for (const q of room.players.values()) if (!q.god && q.tw) damage(room, q, 25, null);
}

// подарки учителя: кладёт на место, где стоит (достаётся первому, кто подберёт), или отдаёт выбранному ученику
const ITEMS = ['armor', 'ammo', 'energy', 'med'];
function receive(q, item) {
  const t = q.tw;
  if (item === 'armor') t.armor = 3;
  if (item === 'med') t.hp = 100;
  (t.gifts || (t.gifts = [])).push(item);
  if (t.gifts.length > 10) t.gifts.shift();
}
function giveItem(room, pl, g) {
  if (!pl.god || !g || !(ITEMS.includes(g.item) || BY[g.item])) return;
  if (g.to === 'drop') {
    const x = num(g.x === undefined ? pl.tw.x : g.x, 0, 4000), y = num(g.y === undefined ? pl.tw.y : g.y, 0, 30000);
    // несколько подарков в одном месте кладутся рядом, а не друг на друга
    const near = room.drops.filter(d => Math.abs(d.y - y) < 20 && Math.abs(d.x - x) < 160).length;
    room.drops.push({ n: ++room.tseq, item: g.item, x: Math.max(16, x + (near % 2 ? 1 : -1) * Math.ceil(near / 2) * 34), y });
    if (room.drops.length > 60) room.drops.shift();
    return;
  }
  const q = room.players.get(g.to);
  if (q && !q.god && q.tw) receive(q, g.item);
}
function pickDrops(room, pl) {
  if (pl.god) return;
  const t = pl.tw;
  room.drops = room.drops.filter(d => {
    if (Math.abs(d.x - t.x) > 30 || Math.abs(d.y - t.y) > 40) return true;
    receive(pl, d.item);
    return false;
  });
}

// ящик с оружием достаётся только первому (с 10 м), после этого исчезает у всех
const ARM_AT = 10;
function takeCrate(room, pl, i) {
  const taken = room.ttaken || (room.ttaken = new Set());
  if (pl.god || !Number.isInteger(i) || i < 0 || i > 5000 || pl.score < ARM_AT || taken.has(i)) return false;
  taken.add(i);
  return true;
}

// один обмен с клиентом (примерно 10 раз в секунду)
function sync(room, id, b) {
  const pl = room.players.get(id);
  if (!pl) return { ok: false };
  if (!room.tshots) { room.tshots = []; room.tfeed = []; room.tevents = []; room.tseq = 0; room.nukeOwner = null; room.nukeUsed = 0; room.drops = []; }
  const t = pl.tw || (pl.tw = fresh()), now = Date.now(), pvp = room.settings.pvp !== 'off';
  const dt = Math.min(2, (now - t.tick) / 1000); t.tick = now;
  t.x = num(b.x, 0, 4000); t.y = num(b.y, -200, 30000); t.face = b.face < 0 ? -1 : 1;
  t.skin = num(b.skin, 0, 99) | 0; t.w = BY[b.w] ? b.w : '';

  if (now >= room.startAt) {
    const best = Math.floor(num(b.best, 0, room.settings.height));
    if (best > pl.score) { pl.score = best; pl.progress = best; room.dirty = true; }
    if (best >= room.settings.height && !pl.finished) { pl.finished = true; pl.finishAt = now - room.startAt; room.dirty = true; }

    // лидер, первым добравшийся до заданной учителем высоты, получает ядерную бомбу
    if (!pl.god && !room.nukeOwner && room.settings.nuke !== 'off' && pl.score >= room.settings.height * (room.settings.nukeAt || 75) / 100) room.nukeOwner = id;
    callSupport(room, pl, b.support);
    if (b.power) callPower(room, pl, String(b.power));
    if (b.give) giveItem(room, pl, b.give);
    pickDrops(room, pl);
    if (b.take !== undefined && takeCrate(room, pl, b.take)) (t.won || (t.won = [])).push(b.take);
    if (b.armor) t.armor = 3;                      // подобрал броню

    for (const s of (Array.isArray(b.shots) ? b.shots.slice(0, 12) : [])) {
      if (!s || !BY[s.w]) continue;
      room.tshots.push({ n: ++room.tseq, at: now, from: id, w: s.w, x: num(s.x, -100, 4100), y: num(s.y, -200, 30000), a: num(s.a, -7, 7) });
    }
    // босс на вершине башни: здоровье общее, зависит от числа игроков
    if (!room.tboss && room.settings.towerBoss !== 'off') { const max = Math.round((200 + 120 * Math.max(1, [...room.players.values()].filter(q => !q.god).length)) * ({ easy: .6, medium: 1, hard: 1.8, hell: 3 }[room.settings.dragonLv] || 1)); room.tboss = { hp: max, max, dead: false, by: new Set() }; }
    const boss = room.tboss;
    for (const h of (Array.isArray(b.hits) ? b.hits.slice(0, 12) : [])) {
      if (!h || h.to !== 'BOSS' || !boss || boss.dead) continue;
      const w = BY[h.w];
      if (!w || t.y < room.settings.height * PXM - 900) continue;          // бить можно только у вершины
      const key = 'BOSS' + h.w, rec = t.hitAt[key] || { at: 0, n: 0 };
      if (now - rec.at > w.cd * .7) { rec.at = now; rec.n = 0; }
      if (++rec.n > (w.n || 1) + 1) continue;
      t.hitAt[key] = rec;
      boss.hp = Math.max(0, boss.hp - w.dmg); boss.by.add(id);
      if (!boss.hp) {
        boss.dead = true;
        for (const q of room.players.values()) if (boss.by.has(q.id)) q.total += 5;
        room.tfeed.push({ n: ++room.tseq, by: pl.name, to: '🐲' });
        room.dirty = true;
      }
    }
    if (pvp) for (const h of (Array.isArray(b.hits) ? b.hits.slice(0, 12) : [])) {
      if (!h) continue;
      const w = BY[h.w], target = room.players.get(h.to);
      if (!w || !target || target === pl || target.god || !target.tw || mates(room, pl, target)) continue;
      // защита от слишком частых попаданий одним оружием
      const key = h.to + h.w, rec = t.hitAt[key] || { at: 0, n: 0 };
      if (now - rec.at > w.cd * .7) { rec.at = now; rec.n = 0; }
      if (++rec.n > (w.n || 1) + 1) continue;
      t.hitAt[key] = rec;
      if (now < target.tw.safeUntil) continue;
      target.tw.kb.push({ vx: num(h.vx, -1, 1) * (w.kb || 60), vy: w.kb ? w.kb * .6 : 40, eff: w.eff || '' });
      if (target.tw.kb.length > 10) target.tw.kb.shift();
      if (w.eff === 'fire' && target.tw.burn.length < 3) target.tw.burn.push({ at: now + 900, by: id });
      damage(room, target, w.dmg, pl);
    }
    damage(room, pl, num(b.selfDmg, 0, 100), null);   // монстры
    for (const x of t.burn.filter(x => now >= x.at)) { t.burn.splice(t.burn.indexOf(x), 1); damage(room, pl, 8, room.players.get(x.by)); }
    if (b.heal) t.hp = Math.min(100, t.hp + num(b.heal, 0, 100));
    if (now - t.hurtAt > 5000) t.hp = Math.min(100, t.hp + 4 * dt);
  }

  resolveSupport(room);
  const events = room.tevents.filter(e => e.n > t.seen).map(e => ({ kind: e.kind, x: e.x, y: e.y, by: e.by, name: e.name, r: e.r, dur: e.dur, wait: Math.max(0, e.hitAt - now) }));
  while (room.tshots.length && now - room.tshots[0].at > 1500) room.tshots.shift();
  const shots = room.tshots.filter(s => s.n > t.seen && s.from !== id);
  const feed = room.tfeed.filter(f => f.n > t.seen);
  t.seen = room.tseq;
  const kb = t.kb; t.kb = [];
  const won = t.won || []; t.won = [];
  const gifts = t.gifts || []; t.gifts = [];
  const others = [];
  for (const q of room.players.values()) {
    if (q === pl || !q.tw) continue;
    const o = q.tw;
    others.push({ bot: !!q.bot, iq: q.iq, think: !!q.think, god: !!q.god, team: q.team || 0, id: q.id, name: q.name, x: o.x, y: o.y, face: o.face, skin: o.skin, w: o.w, hp: Math.ceil(o.hp), armor: o.armor || 0, safe: now < o.safeUntil, best: q.score });
  }
  return { ok: true, drops: room.drops, taken: [...(room.ttaken || [])], me: { won, gifts, armor: t.armor || 0, hp: Math.ceil(t.hp), deaths: t.deaths, kills: t.kills, kb, strikes: strikesLeft(pl), nuke: nukeReady(room, id) }, others, shots, feed, events, boss: room.tboss ? { hp: room.tboss.hp, max: room.tboss.max } : null };
}

module.exports = { sync, takeCrate };
