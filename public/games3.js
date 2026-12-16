/* games3.js — три новые игры: Змейка слов, Лабиринт, Рыцарь и дракон */
(function () {
  const TX = {
    ru: {
      cat_new: '🆕 Новые игры',
      snake_n: 'Змейка слов', snake_d: 'Напечатай слово у яблока — змейка поползёт к нему, съест и вырастет. Не дай ей проголодаться!',
      maze_n: 'Лабиринт', maze_d: 'Герой идёт к выходу, а за ним гонится призрак. Напечатай слово — дверь откроется!',
      knight_n: 'Рыцарь и дракон', knight_d: 'Печатай слова — рыцарь бьёт дракона. Огненные шары сбивай словами!',
      snakeHint: 'Печатай слово у яблока. Змейка не должна проголодаться!',
      mazeHint: 'Печатай слово на двери. Призрак сзади — не задерживайся!',
      knightHint: 'Слово над рыцарем — удар по дракону. Слова на шарах — защита.',
      hunger: 'Голод', hpDragon: 'Дракон', levelW: 'Уровень'
    },
    en: {
      cat_new: '🆕 New games',
      snake_n: 'Word Snake', snake_d: 'Type the word by the apple — the snake crawls to it, eats it and grows. Do not let it starve!',
      maze_n: 'Maze', maze_d: 'The hero walks to the exit with a ghost behind. Type the word to open each door!',
      knight_n: 'Knight vs Dragon', knight_d: 'Type words — the knight hits the dragon. Shoot down fireballs with words!',
      snakeHint: 'Type the word by the apple. Do not let the snake starve!',
      mazeHint: 'Type the word on the door. A ghost is behind you — hurry!',
      knightHint: 'The word above the knight is a strike. Words on fireballs are a shield.',
      hunger: 'Hunger', hpDragon: 'Dragon', levelW: 'Level'
    },
    uz: {
      cat_new: '🆕 Yangi oʻyinlar',
      snake_n: 'Soʻz iloni', snake_d: 'Olma yonidagi soʻzni yoz — ilon unga oʻrmalab borib, yeydi va oʻsadi. Och qoldirma!',
      maze_n: 'Labirint', maze_d: 'Qahramon chiqishga boradi, ortidan arvoh quvadi. Soʻzni yoz — eshik ochiladi!',
      knight_n: 'Ritsar va ajdar', knight_d: 'Soʻz yoz — ritsar ajdarni uradi. Olov sharlarini soʻz bilan ur!',
      snakeHint: 'Olma yonidagi soʻzni yoz. Ilon och qolmasin!',
      mazeHint: 'Eshikdagi soʻzni yoz. Orqangda arvoh bor — shoshil!',
      knightHint: 'Ritsar ustidagi soʻz — zarba. Sharlardagi soʻzlar — himoya.',
      hunger: 'Ochlik', hpDragon: 'Ajdar', levelW: 'Daraja'
    }
  };
  for (const l of ['ru', 'en', 'uz']) Object.assign(T[l], TX[l]);
  const NEW = ['snake', 'maze', 'knight'];
  Object.assign(MODE_ICO, { snake: '🐍', maze: '🧭', knight: '🐉' });
  MODE_KEYS.push(...NEW);
  MODE_CATS.unshift({ id: 'new', modes: NEW });

  /* ---------- общее ---------- */
  const W = 960, H = 420, TAU = Math.PI * 2, INK = '#2a1646';
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const hash = n => { n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d); n = Math.imul(n ^ n >>> 12, 0x297a2d39); return ((n ^ n >>> 15) >>> 0) / 4294967296; };
  function wordPool() { const w = S.content.words.filter(x => x.length >= 3 && x.length <= 7); return w.length >= 25 ? w : S.content.words; }
  function mkRng() { const me0 = S.players.find(p => p.id === me.id) || {}; return mulberry(S.content.seed + (me0.idx || 0) * 977 + 31); }
  function pickW(rng, pool, taken, minL, maxL) {
    const ok = pool.filter(w => w.length >= minL && w.length <= maxL && !taken.has(w[0]));
    const list = ok.length ? ok : pool.filter(w => !taken.has(w[0]));
    const src = list.length ? list : pool;
    return src[(rng() * src.length) | 0];
  }
  function label(c, x, y, word, pos, hot, t) {
    c.save(); c.font = 'bold 20px Segoe UI'; c.textBaseline = 'middle'; c.textAlign = 'left';
    const w = c.measureText(word).width + 24, x0 = Math.max(4, Math.min(W - w - 4, x - w / 2)), y0 = Math.max(4, y - 16) + (hot ? Math.sin((t || 0) / 140) * 1.5 : 0);
    c.fillStyle = 'rgba(0,0,0,.28)'; rr(c, x0 + 2, y0 + 4, w, 32, 13); c.fill();
    c.fillStyle = hot ? '#4a2a8a' : '#241552'; c.strokeStyle = hot ? '#ffd23f' : 'rgba(255,255,255,.55)'; c.lineWidth = hot ? 3 : 2;
    rr(c, x0, y0, w, 32, 13); c.fill(); c.stroke();
    const tw = c.measureText(word.slice(0, pos)).width;
    c.fillStyle = '#7cff6b'; c.fillText(word.slice(0, pos), x0 + 12, y0 + 17);
    c.fillStyle = '#fff'; c.fillText(word.slice(pos), x0 + 12 + tw, y0 + 17);
    c.restore();
  }
  function typer() {
    let lock = null, pos = 0;
    return {
      press(k, items) {
        if (lock && !items.includes(lock)) { lock = null; pos = 0; }
        if (!lock) {
          const cand = items.filter(i => i.word[0] === k);
          if (!cand.length) { items.forEach(i => i.pos = 0); return { r: 'bad' }; }
          lock = cand.sort((a, b) => (a.pri || 0) - (b.pri || 0))[0]; pos = 0;
        }
        if (lock.word[pos] === k) {
          pos++;
          if (pos >= lock.word.length) { const it = lock; lock = null; pos = 0; items.forEach(i => i.pos = 0); return { r: 'done', it }; }
          items.forEach(i => i.pos = i === lock ? pos : 0); return { r: 'ok' };
        }
        lock = null; pos = 0; items.forEach(i => i.pos = 0); return { r: 'bad' };
      },
      reset(items) { lock = null; pos = 0; (items || []).forEach(i => i.pos = 0); },
      locked: () => lock
    };
  }
  const hudHTML = extra => `<div class="hud"><div><small>${t('lives')}</small><span id="hL"></span></div><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div>${extra || ''}<div><small>${t('time')}</small><span id="hT"></span></div></div>`;
  const overBox = () => document.querySelector('.stage').insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
  const frameHTML = hint => `<canvas id="g3c" width="${W}" height="${H}" style="width:100%;max-width:960px;display:block;margin:0 auto;border-radius:18px;background:#1b2a14"></canvas><div class="hint">${t(hint)}</div><div class="side" id="side"></div>`;

  /* ---------- частицы ---------- */
  function burst(list, x, y, n, cols, sp, life, grav) {
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (.3 + Math.random()) * (sp || 160); list.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (sp || 160) * .3, life: (life || 700) * (.6 + Math.random() * .6), max: life || 700, col: cols[(Math.random() * cols.length) | 0], r: 2 + Math.random() * 4, g: grav == null ? 380 : grav }); }
  }
  function partsStep(list, dt) { for (let i = list.length - 1; i >= 0; i--) { const p = list[i]; p.life -= dt; if (p.life <= 0) { list.splice(i, 1); continue; } p.vy += p.g * dt / 1000; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000; } }
  function partsDraw(c, list) { for (const p of list) { c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r * (.4 + .6 * p.life / p.max), 0, TAU); c.fill(); } c.globalAlpha = 1; }
  function floatText(list, x, y, txt, col) { list.push({ x, y, txt, col, life: 900, max: 900 }); }
  function floatsDraw(c, list, dt) {
    for (let i = list.length - 1; i >= 0; i--) { const f = list[i]; f.life -= dt; f.y -= 40 * dt / 1000; if (f.life <= 0) { list.splice(i, 1); continue; } c.globalAlpha = Math.min(1, f.life / 400); c.font = 'bold 26px Segoe UI'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = INK; c.strokeText(f.txt, f.x, f.y); c.fillStyle = f.col; c.fillText(f.txt, f.x, f.y); }
    c.globalAlpha = 1;
  }
  const blob = (c, x, y, rx, ry, fill, line, lw) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.lineWidth = lw || 3; c.strokeStyle = line; c.stroke(); } };
  const lg = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };

  /* ======================= РИСУНКИ ПЕРСОНАЖЕЙ (2D) ======================= */
  // Рыцарь смотрит вправо. (x, y) — точка под ногами. o: {swing 0..1, alpha}
  function drawKnight(c, x, y, s, t, o) {
    o = o || {}; const bob = Math.sin(t / 260) * 2.2, sw = o.swing || 0, blink = (t % 3200) < 140;
    c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = o.alpha == null ? 1 : o.alpha; c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 3;
    blob(c, 0, 2, 40, 9, 'rgba(0,0,0,.32)');
    // плащ
    const cw = Math.sin(t / 170) * 7;
    c.fillStyle = lg(c, -50, -100, -10, -10, [[0, '#ff4f6e'], [1, '#a11a3a']]);
    c.beginPath(); c.moveTo(-14, -98 + bob); c.quadraticCurveTo(-58 - cw, -60, -50 - cw * 1.4, -8); c.quadraticCurveTo(-30 - cw, -16, -10, -6); c.closePath(); c.fill(); c.stroke();
    // ноги
    for (const dx of [-13, 11]) {
      c.fillStyle = lg(c, dx - 8, 0, dx + 8, 0, [[0, '#7d89a6'], [.5, '#dfe6f7'], [1, '#7d89a6']]); rr(c, dx - 8, -38, 16, 32, 6); c.fill(); c.stroke();
      c.fillStyle = '#6b4a34'; rr(c, dx - 10, -11, 26, 13, 6); c.fill(); c.stroke();
    }
    // корпус
    c.fillStyle = lg(c, -28, 0, 28, 0, [[0, '#95a3c4'], [.45, '#f0f5ff'], [1, '#8190b3']]);
    rr(c, -28, -98 + bob, 56, 66, 16); c.fill(); c.stroke();
    c.fillStyle = '#f2c14e'; rr(c, -28, -52 + bob, 56, 9, 3); c.fill(); c.stroke();
    blob(c, 0, -47.5 + bob, 6, 6, '#ffe27a', INK, 2);
    c.fillStyle = '#d62f4b'; c.beginPath(); c.moveTo(0, -88 + bob); c.lineTo(10, -70 + bob); c.lineTo(0, -60 + bob); c.lineTo(-10, -70 + bob); c.closePath(); c.fill(); c.stroke();
    // голова — шлем
    const hy = -120 + bob;
    c.fillStyle = '#d62f4b'; c.beginPath(); c.moveTo(-3, hy - 20); c.quadraticCurveTo(-20 - cw * .7, hy - 52, -30 - cw, hy - 30); c.quadraticCurveTo(-12, hy - 34, 8, hy - 18); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = lg(c, -24, hy - 24, 24, hy + 24, [[0, '#f4f7ff'], [.5, '#a9b6d4'], [1, '#76839f']]);
    blob(c, 0, hy, 25, 26, c.fillStyle, INK, 3);
    c.fillStyle = '#1b1235'; rr(c, -2, hy - 10, 27, 15, 6); c.fill();
    if (!blink) { for (const ex of [7, 17]) { blob(c, ex, hy - 3, 4, 4.6, '#fff'); blob(c, ex + 1.5, hy - 3, 2, 2.4, '#222'); } } else { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(3, hy - 3); c.lineTo(21, hy - 3); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3; }
    c.strokeStyle = '#6f7c9a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, hy - 24); c.lineTo(0, hy - 12); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3;
    // щит
    c.save(); c.translate(-28, -68 + bob); c.rotate(-.08);
    c.fillStyle = lg(c, -16, -22, 16, 22, [[0, '#5b8bff'], [1, '#2a45c4']]); c.beginPath(); c.moveTo(-17, -22); c.lineTo(17, -22); c.quadraticCurveTo(20, 10, 0, 28); c.quadraticCurveTo(-20, 10, -17, -22); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4.5 : 11, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r - 2); } c.closePath(); c.fill(); c.restore();
    // рука с мечом
    c.save(); c.translate(24, -82 + bob); c.rotate(-1.0 + sw * 2.3 + Math.sin(t / 400) * .04);
    c.fillStyle = lg(c, 0, -6, 0, 8, [[0, '#f0f5ff'], [1, '#8190b3']]); rr(c, -6, -6, 36, 13, 6); c.fill(); c.stroke();
    blob(c, 31, 0, 8, 8, '#e3eaf9', INK, 2.5);
    c.fillStyle = lg(c, 0, -5, 0, 5, [[0, '#ffffff'], [.5, '#cfd8ee'], [1, '#8b97b6']]); c.beginPath(); c.moveTo(38, -5); c.lineTo(112, -4); c.lineTo(124, 0); c.lineTo(112, 4); c.lineTo(38, 5); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(44, -1); c.lineTo(110, -1); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3;
    c.fillStyle = '#f2c14e'; rr(c, 34, -14, 8, 28, 3); c.fill(); c.stroke(); blob(c, 30, 0, 4, 4, '#d62f4b', INK, 2);
    c.restore();
    c.restore();
  }
  // Дракон смотрит влево. hue — цвет, o: {mouth 0..1, hurt 0..1}
  function drawDragon(c, x, y, s, t, hue, o) {
    o = o || {}; const fl = Math.sin(t / 210), bob = Math.sin(t / 420) * 4, mouth = o.mouth || 0;
    const body = `hsl(${hue},52%,42%)`, dark = `hsl(${hue},55%,26%)`, light = `hsl(${hue},58%,58%)`, belly = `hsl(${(hue + 45) % 360},70%,78%)`, wing = `hsl(${(hue + 320) % 360},58%,52%)`;
    c.save(); c.translate(x, y + bob); c.scale(-s, s); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 3.5;
    blob(c, 0, 64 - bob, 96, 12, 'rgba(0,0,0,.3)');
    // дальнее крыло
    drawWing(c, -22, -64, -.35 + fl * .35, wing, dark, .85);
    // хвост
    const tw = Math.sin(t / 300) * 14;
    c.fillStyle = body; c.beginPath(); c.moveTo(-60, 4); c.bezierCurveTo(-130, 10 + tw, -150, -30, -176, -22 + tw); c.bezierCurveTo(-150, -8, -130, 34, -58, 40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-176, -22 + tw); c.lineTo(-198, -42 + tw); c.lineTo(-190, -14 + tw); c.lineTo(-206, -8 + tw); c.lineTo(-176, -4 + tw); c.closePath(); c.fill(); c.stroke();
    // задние лапы
    for (const lx of [-46, 34]) { c.fillStyle = dark; rr(c, lx - 15, 28, 30, 34, 12); c.fill(); c.stroke(); c.fillStyle = '#f8efd0'; for (const k of [-9, 0, 9]) { c.beginPath(); c.moveTo(lx + k - 4, 62); c.lineTo(lx + k, 70); c.lineTo(lx + k + 4, 62); c.closePath(); c.fill(); } }
    // шипы
    c.fillStyle = '#ffd23f'; for (let i = 0; i < 6; i++) { const sx = -64 + i * 24, sy = -62 + Math.sin(i * .9) * 6 + (i > 3 ? i * 3 : 0); c.beginPath(); c.moveTo(sx - 9, sy + 2); c.lineTo(sx, sy - 22); c.lineTo(sx + 9, sy + 2); c.closePath(); c.fill(); c.stroke(); }
    // туловище
    c.fillStyle = lg(c, 0, -70, 0, 56, [[0, light], [.55, body], [1, dark]]); blob(c, 0, -6, 92, 62, c.fillStyle, INK, 3.5);
    c.fillStyle = belly; c.beginPath(); c.ellipse(16, 12, 62, 38, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(42,22,70,.35)'; c.lineWidth = 2; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(16 + i * 16 - 6, -20); c.quadraticCurveTo(16 + i * 16, 12, 16 + i * 16 - 6, 44); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 3.5;
    for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(255,255,255,.12)'; blob(c, -60 + (i % 3) * 22, -40 + ((i / 3) | 0) * 18, 7, 5); }
    // шея и голова
    c.fillStyle = lg(c, 40, -110, 100, -30, [[0, light], [1, body]]);
    c.beginPath(); c.moveTo(40, -42); c.quadraticCurveTo(70, -108, 100, -98); c.lineTo(118, -52); c.quadraticCurveTo(80, -34, 56, 12); c.closePath(); c.fill(); c.stroke();
    const hx = 124, hy = -86;
    // нижняя челюсть
    c.save(); c.translate(hx - 8, hy + 18); c.rotate(mouth * .55);
    c.fillStyle = dark; c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(30, 18, 70, 4); c.lineTo(62, -8); c.lineTo(-10, -8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.ellipse(26, -4, 24, 5, 0, 0, TAU); c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(i * 15 + 6, -8); c.lineTo(i * 15 + 11, -18); c.lineTo(i * 15 + 16, -8); c.closePath(); c.fill(); }
    c.restore();
    // голова
    c.fillStyle = lg(c, hx - 40, hy - 40, hx + 50, hy + 30, [[0, light], [1, body]]); blob(c, hx, hy, 46, 33, c.fillStyle, INK, 3.5);
    c.fillStyle = body; rr(c, hx + 22, hy - 16, 52, 34, 15); c.fill(); c.stroke();
    c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(hx + 30 + i * 14, hy + 16); c.lineTo(hx + 35 + i * 14, hy + 25 + mouth * 4); c.lineTo(hx + 40 + i * 14, hy + 16); c.closePath(); c.fill(); }
    blob(c, hx + 62, hy - 4, 3.5, 4.5, '#2a1646'); blob(c, hx + 50, hy - 5, 3, 4, '#2a1646');
    c.fillStyle = '#ffd23f'; for (const k of [0, 1]) { c.beginPath(); c.moveTo(hx - 22 - k * 16, hy - 24); c.quadraticCurveTo(hx - 48 - k * 20, hy - 62 - k * 8, hx - 72 - k * 16, hy - 52 - k * 6); c.quadraticCurveTo(hx - 52 - k * 12, hy - 40, hx - 8 - k * 14, hy - 18); c.closePath(); c.fill(); c.stroke(); }
    // глаз
    blob(c, hx + 14, hy - 12, 13, 12, '#fff', INK, 3);
    if (o.hurt > 0) { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(hx + 8, hy - 18); c.lineTo(hx + 20, hy - 6); c.moveTo(hx + 20, hy - 18); c.lineTo(hx + 8, hy - 6); c.stroke(); }
    else { blob(c, hx + 17, hy - 11, 7, 8, '#ffcf3a'); blob(c, hx + 18, hy - 11, 2.6, 7, '#1b1235'); blob(c, hx + 15, hy - 15, 2.2, 2.2, '#fff'); }
    c.strokeStyle = INK; c.lineWidth = 4.5; c.beginPath(); c.moveTo(hx - 2, hy - 30); c.lineTo(hx + 30, hy - 20 + (o.hurt > 0 ? 6 : 0)); c.stroke();
    // ближнее крыло
    drawWing(c, 8, -64, -.6 - fl * .4, wing, dark, 1);
    // передняя лапа
    c.strokeStyle = INK; c.lineWidth = 3.5; c.fillStyle = body; rr(c, 52, 22, 28, 40, 12); c.fill(); c.stroke(); c.fillStyle = '#f8efd0'; for (const k of [-8, 2, 12]) { c.beginPath(); c.moveTo(58 + k, 62); c.lineTo(62 + k, 71); c.lineTo(66 + k, 62); c.closePath(); c.fill(); }
    if (o.hurt > 0) { c.globalAlpha = Math.min(.55, o.hurt); c.fillStyle = '#fff'; blob(c, 0, -6, 92, 62, '#fff'); blob(c, hx, hy, 46, 33, '#fff'); c.globalAlpha = 1; }
    c.restore();
  }
  function drawWing(c, x, y, a, col, edge, al) {
    c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = al; c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, -92); c.quadraticCurveTo(-56, -64, -70, -86); c.quadraticCurveTo(-78, -40, -102, -42); c.quadraticCurveTo(-84, -18, -90, 8); c.quadraticCurveTo(-48, -2, 0, 14); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = edge; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, -92); c.moveTo(0, 2); c.lineTo(-74, -80); c.moveTo(0, 6); c.lineTo(-98, -34); c.stroke();
    c.restore();
  }
  function drawFire(c, x, y, t, s) {
    s = s || 1; c.save(); c.translate(x, y); c.scale(s, s);
    c.globalCompositeOperation = 'lighter'; const gr = c.createRadialGradient(0, 0, 4, 0, 0, 52); gr.addColorStop(0, 'rgba(255,180,60,.75)'); gr.addColorStop(1, 'rgba(255,80,0,0)'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 52, 0, TAU); c.fill();
    c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 5; i++) { const r = 5 - i * .6; blob(c, 24 + i * 15, Math.sin(t / 90 + i * 1.7) * 5, r * 3.1 - i * 2, r * 2.2 - i, `rgba(255,${130 + i * 15},40,${.7 - i * .12})`); }
    const f = Math.sin(t / 70) * 2;
    c.fillStyle = '#ff5a1f'; c.beginPath(); c.moveTo(24, 0); c.quadraticCurveTo(10, -28 - f, -22, -6); c.quadraticCurveTo(-30, 0, -22, 6); c.quadraticCurveTo(10, 28 + f, 24, 0); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke();
    blob(c, -2, 0, 14, 10 + f / 2, '#ffb02e'); blob(c, -6, 0, 8, 6, '#fff3a0'); c.restore();
  }
  // Герой лабиринта: dx — направление взгляда (−1/1), run — идёт ли
  function drawHero(c, x, y, s, t, run, dx) {
    c.save(); c.translate(x, y + 16 * s); c.scale(s * (dx < 0 ? -1 : 1), s); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 2.6;
    const ph = t / (run ? 90 : 500), bob = run ? Math.abs(Math.sin(ph)) * -3 : Math.sin(ph) * 1.2;
    blob(c, 0, 2, 17, 5, 'rgba(0,0,0,.35)');
    c.translate(0, bob);
    for (const k of [0, 1]) { const sw = run ? Math.sin(ph + k * Math.PI) * 6 : 0; c.fillStyle = k ? '#7a4a2a' : '#8d5a35'; rr(c, -9 + k * 9 + sw, -12, 9, 14, 4); c.fill(); c.stroke(); }
    c.fillStyle = '#6b4a2f'; rr(c, -17, -34, 12, 20, 6); c.fill(); c.stroke();
    c.fillStyle = lg(c, -12, -38, 12, -12, [[0, '#6fe36c'], [1, '#2f9a49']]); rr(c, -12, -36, 24, 26, 9); c.fill(); c.stroke();
    c.fillStyle = '#8b5a2b'; rr(c, -12, -22, 24, 5, 2); c.fill();
    if (run) { c.fillStyle = '#ffd9b0'; rr(c, 7 + Math.sin(ph) * 3, -30, 8, 6, 3); c.fill(); c.stroke(); }
    blob(c, 0, -50, 15, 14, '#ffd9b0', INK, 2.6);
    c.fillStyle = '#b4743a'; c.beginPath(); c.ellipse(0, -59, 21, 6, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = lg(c, 0, -80, 0, -56, [[0, '#d28b46'], [1, '#9a5d2a']]); c.beginPath(); c.moveTo(-13, -60); c.quadraticCurveTo(-12, -80, 0, -80); c.quadraticCurveTo(12, -80, 13, -60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#d62f4b'; rr(c, -13, -64, 26, 5, 2); c.fill();
    const bl = (t % 2600) < 120; for (const ex of [3, 10]) { if (bl) { c.strokeStyle = INK; c.beginPath(); c.moveTo(ex - 2.5, -49); c.lineTo(ex + 2.5, -49); c.stroke(); } else { blob(c, ex, -49, 3.4, 4.2, '#fff'); blob(c, ex + 1, -49, 1.8, 2.3, '#222'); } }
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(7, -43, 4, .2, Math.PI - .2); c.stroke(); blob(c, 12, -45, 2.5, 1.6, 'rgba(255,90,90,.5)');
    c.restore();
  }
  function drawGhost(c, x, y, s, t, a) {
    c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = a;
    const fy = Math.sin(t / 300) * 4; c.translate(0, fy);
    c.globalCompositeOperation = 'lighter'; const gr = c.createRadialGradient(0, -6, 6, 0, -6, 46); gr.addColorStop(0, 'rgba(150,230,255,.5)'); gr.addColorStop(1, 'rgba(100,150,255,0)'); c.fillStyle = gr; c.beginPath(); c.arc(0, -6, 46, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over';
    c.fillStyle = lg(c, 0, -34, 0, 20, [[0, '#ffffff'], [1, '#bfd8ff']]); c.strokeStyle = '#4b5fbf'; c.lineWidth = 2.6; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-18, 18); c.lineTo(-18, -10); c.quadraticCurveTo(-18, -36, 0, -36); c.quadraticCurveTo(18, -36, 18, -10); c.lineTo(18, 18);
    for (let i = 0; i < 4; i++) { const w = Math.sin(t / 150 + i) * 3; c.quadraticCurveTo(13.5 - i * 9, 26 + w, 9 - i * 9, 18); }
    c.closePath(); c.fill(); c.stroke();
    for (const k of [-1, 1]) { c.fillStyle = '#bfd8ff'; c.beginPath(); c.ellipse(k * 20, -2 + Math.sin(t / 200 + k) * 3, 6, 4, k * .6, 0, TAU); c.fill(); c.stroke(); }
    for (const ex of [-7, 7]) blob(c, ex, -14, 4.2, 6.2, '#1b1235');
    blob(c, 0, 0, 4, 5 + Math.sin(t / 200) * 1, '#1b1235'); c.restore();
  }
  function drawApple(c, x, y, t, pop, hot) {
    const sc = Math.min(1, pop) , w = 1 + Math.sin(t / 220 + x) * .04;
    c.save(); c.translate(x, y); c.scale(sc * w, sc / w); blob(c, 0, 13, 13, 4, 'rgba(0,0,0,.3)');
    if (hot) { c.globalCompositeOperation = 'lighter'; const gr = c.createRadialGradient(0, 0, 4, 0, 0, 30); gr.addColorStop(0, 'rgba(255,230,120,.8)'); gr.addColorStop(1, 'rgba(255,200,0,0)'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 30, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over'; }
    c.fillStyle = lg(c, -10, -10, 10, 12, [[0, '#ff7a7a'], [1, '#c0172e']]); c.strokeStyle = INK; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(0, -8); c.bezierCurveTo(-8, -15, -18, -8, -15, 4); c.bezierCurveTo(-12, 15, -4, 16, 0, 13); c.bezierCurveTo(4, 16, 12, 15, 15, 4); c.bezierCurveTo(18, -8, 8, -15, 0, -8); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#5a3a1a'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(2, -14, 5, -17); c.stroke();
    c.fillStyle = '#4fd35a'; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(3, -13); c.quadraticCurveTo(12, -22, 17, -12); c.quadraticCurveTo(9, -8, 3, -13); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.ellipse(-8, -2, 3, 5, -.5, 0, TAU); c.fill(); c.restore();
  }
  function snakeColor(i, n) { const k = i / Math.max(1, n - 1); return [`hsl(${135 - k * 25},62%,${52 - k * 12}%)`, `hsl(${135 - k * 25},60%,${34 - k * 8}%)`]; }

  /* ======================= ЗМЕЙКА СЛОВ ======================= */
  Engines.snake = () => {
    const diff = S.settings.diff, rng = mkRng(), pool = wordPool();
    const CS = 30, GW = W / CS, GH = H / CS;
    const tickMs = { easy: 340, medium: 250, hard: 180 }[diff], drain = { easy: 5, medium: 7, hard: 9 }[diff];
    const deco = Array.from({ length: 46 }, (_, i) => ({ x: hash(i * 3 + 1) * W, y: hash(i * 3 + 2) * H, k: (hash(i * 3 + 3) * 4) | 0 }));
    let c, board, snake, old, dir, goal, foods, hunger, lives, score, combo, err, correct, dead, T = 0, tongue = 0;
    const ty = typer(); let tAcc = 0, curMs = tickMs; const parts = [], floats = [];
    function freeCell() {
      for (let i = 0; i < 60; i++) {
        const x = 2 + ((rng() * (GW - 4)) | 0), y = 2 + ((rng() * (GH - 3)) | 0);
        if (!snake.some(s => s.x === x && s.y === y) && !foods.some(f => Math.abs(f.x - x) + Math.abs(f.y - y) < 4)) return { x, y };
      }
      return { x: 3, y: 3 };
    }
    function addFood() { const taken = new Set(foods.map(f => f.word[0])); const p = freeCell(); foods.push({ x: p.x, y: p.y, word: pickW(rng, pool, taken, 3, 6), pos: 0, born: T }); }
    function reset() {
      snake = [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }]; old = snake.map(s => ({ ...s })); dir = { x: 1, y: 0 }; goal = null; foods = []; hunger = 100; ty.reset();
      for (let i = 0; i < 3; i++) addFood();
    }
    const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
    const bodyHit = (x, y, skipTail) => snake.some((s, i) => !(skipTail && i === snake.length - 1) && s.x === x && s.y === y);
    function step() {
      const h = snake[0], dirs = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
      let pref = [dir];
      if (goal) {
        const dx = goal.x - h.x, dy = goal.y - h.y, a = [];
        if (Math.abs(dx) >= Math.abs(dy)) { if (dx) a.push({ x: Math.sign(dx), y: 0 }); if (dy) a.push({ x: 0, y: Math.sign(dy) }); }
        else { if (dy) a.push({ x: 0, y: Math.sign(dy) }); if (dx) a.push({ x: Math.sign(dx), y: 0 }); }
        pref = a.concat([dir]);
      }
      let pick = null;
      for (const d of pref.concat(dirs)) {
        if (d.x === -dir.x && d.y === -dir.y && snake.length > 1) continue;
        const nx = h.x + d.x, ny = h.y + d.y;
        if (nx < 0 || ny < 0 || nx >= GW || ny >= GH || bodyHit(nx, ny, true)) continue;
        pick = d; break;
      }
      if (!pick) { loseLife(); return; }
      old = snake.map(s => ({ ...s })); dir = pick; snake.unshift({ x: h.x + dir.x, y: h.y + dir.y });
      const nh = snake[0], fi = goal ? foods.indexOf(goal) : -1;
      if (goal && nh.x === goal.x && nh.y === goal.y && fi >= 0) {
        foods.splice(fi, 1); goal = null; hunger = Math.min(100, hunger + 45); combo++;
        const gain = 20 + Math.min(combo, 10) * 5; score += gain; beep(880, .1, 'triangle', .06); addFood(); hud();
        burst(parts, nh.x * CS + CS / 2, nh.y * CS + CS / 2, 16, ['#ff6b6b', '#ffd23f', '#7cff6b', '#fff'], 190, 800); floatText(floats, nh.x * CS + CS / 2, nh.y * CS - 6, '+' + gain, '#ffe27a'); tongue = 500;
        const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
      } else snake.pop();
    }
    function loseLife() {
      lives--; combo = 0; beep(120, .3, 'sawtooth', .07); hud(); push({ lives, score });
      burst(parts, snake[0].x * CS + CS / 2, snake[0].y * CS + CS / 2, 22, ['#ff4f4f', '#ffd23f', '#fff'], 240, 800);
      if (lives <= 0) { dead = true; push({ dead: true, score }); flush(); overBox(); return; }
      reset();
    }
    function draw(dt) {
      const g = lg(c, 0, 0, 0, H, [[0, '#3f7a2c'], [1, '#2c5a1d']]); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if ((x + y) % 2) { c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x * CS, y * CS, CS, CS); }
      for (const d of deco) {
        if (d.k === 0) { c.strokeStyle = 'rgba(160,255,120,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(d.x - 4, d.y + 5); c.lineTo(d.x - 6, d.y - 3); c.moveTo(d.x, d.y + 5); c.lineTo(d.x, d.y - 6); c.moveTo(d.x + 4, d.y + 5); c.lineTo(d.x + 6, d.y - 3); c.stroke(); }
        else if (d.k === 1) { for (let i = 0; i < 5; i++) blob(c, d.x + Math.cos(i * 1.26) * 4, d.y + Math.sin(i * 1.26) * 4, 3, 3, ['#ffd23f', '#ff8fd0', '#fff', '#a7e1ff'][(d.x | 0) % 4]); blob(c, d.x, d.y, 2.4, 2.4, '#ffb02e'); }
        else if (d.k === 2) { c.fillStyle = 'rgba(0,0,0,.16)'; blob(c, d.x, d.y + 2, 9, 4, 'rgba(0,0,0,.16)'); blob(c, d.x, d.y, 8, 6, '#9c9aa8'); blob(c, d.x - 2, d.y - 2, 3, 2, 'rgba(255,255,255,.4)'); }
        else { c.fillStyle = '#f2e9d0'; rr(c, d.x - 2, d.y, 4, 8, 2); c.fill(); c.fillStyle = '#e4483c'; c.beginPath(); c.ellipse(d.x, d.y, 8, 5, 0, Math.PI, 0); c.fill(); c.fillStyle = '#fff'; blob(c, d.x - 3, d.y - 2, 1.4, 1.4, '#fff'); blob(c, d.x + 3, d.y - 3, 1.2, 1.2, '#fff'); }
      }
      for (const f of foods) drawApple(c, f.x * CS + CS / 2, f.y * CS + CS / 2, T, (T - f.born) / 300, f === goal);
      // змейка: плавно между клетками
      const k = Math.min(1, tAcc / curMs), n = snake.length;
      const pts = snake.map((s, i) => { const o = old[Math.min(i, old.length - 1)]; return { x: lerp(o.x, s.x, k) * CS + CS / 2, y: lerp(o.y, s.y, k) * CS + CS / 2 }; });
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (let i = n - 1; i >= 0; i--) {
        const p = pts[i], r = CS * (.46 - .12 * (i / Math.max(1, n - 1))), [lt, dk] = snakeColor(i, n);
        if (i < n - 1) { const q = pts[i + 1]; c.strokeStyle = INK; c.lineWidth = r * 2 + 4; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); }
      }
      for (let i = n - 1; i >= 0; i--) {
        const p = pts[i], r = CS * (.46 - .12 * (i / Math.max(1, n - 1))), [lt, dk] = snakeColor(i, n);
        if (i < n - 1) { const q = pts[i + 1]; c.strokeStyle = dk; c.lineWidth = r * 2; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); }
        c.fillStyle = lt; c.beginPath(); c.arc(p.x, p.y, r, 0, TAU); c.fill();
        if (i > 0) { c.fillStyle = i % 2 ? 'rgba(255,230,80,.55)' : 'rgba(0,70,20,.35)'; c.beginPath(); c.arc(p.x, p.y, r * .5, 0, TAU); c.fill(); }
        c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.arc(p.x - r * .3, p.y - r * .35, r * .35, 0, TAU); c.fill();
      }
      const hp = pts[0], hr = CS * .54, ang = Math.atan2(dir.y, dir.x);
      c.save(); c.translate(hp.x, hp.y); c.rotate(ang);
      c.fillStyle = INK; c.beginPath(); c.ellipse(1, 0, hr + 2.5, hr * .92 + 2.5, 0, 0, TAU); c.fill();
      c.fillStyle = lg(c, -hr, -hr, hr, hr, [[0, '#7bff8b'], [1, '#2fb24a']]); c.beginPath(); c.ellipse(1, 0, hr, hr * .92, 0, 0, TAU); c.fill();
      if (tongue > 0 || (T % 2400) < 260) { const tl = tongue > 0 ? 18 : 14 * Math.sin((T % 2400) / 260 * Math.PI); c.strokeStyle = '#ff3b5c'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(hr, 0); c.lineTo(hr + tl, 0); c.moveTo(hr + tl, 0); c.lineTo(hr + tl + 4, -3); c.moveTo(hr + tl, 0); c.lineTo(hr + tl + 4, 3); c.stroke(); }
      for (const ey of [-1, 1]) { blob(c, 4, ey * 6.4, 5.4, 5.8, '#fff', INK, 1.8); blob(c, 6, ey * 6.4 + (goal ? 0 : 0), 2.8, 3.2, '#16102e'); blob(c, 5, ey * 6.4 - 1.4, 1, 1, '#fff'); }
      c.restore();
      partsStep(parts, dt); partsDraw(c, parts);
      for (const f of foods) label(c, f.x * CS + CS / 2, f.y * CS - 18, f.word, f.pos, f === goal, T);
      floatsDraw(c, floats, dt);
      c.fillStyle = 'rgba(0,0,0,.45)'; rr(c, 10, H - 26, 226, 16, 8); c.fill();
      c.fillStyle = hunger > 35 ? lg(c, 10, 0, 236, 0, [[0, '#ffd23f'], [1, '#ff9a3d']]) : '#ff4f4f'; rr(c, 12, H - 24, Math.max(6, 222 * hunger / 100), 12, 6); c.fill();
      c.fillStyle = '#fff'; c.font = 'bold 12px Segoe UI'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t('hunger'), 18, H - 17);
    }
    return {
      html: hudHTML() + frameHTML('snakeHint'),
      mount() { c = $('#g3c').getContext('2d'); board = $('#side'); lives = 3; score = 0; combo = 0; err = 0; correct = 0; dead = false; reset(); hud(); draw(0); liveBoard(board, me.id); },
      begin() { }, onSnap() { liveBoard(board, me.id); },
      frame(dt, el) {
        T = el; if (tongue > 0) tongue -= dt;
        $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
        if (!dead) {
          hunger -= drain * dt / 1000 * (1 + Math.min(.6, snake.length / 60));
          if (hunger <= 0) loseLife();
          curMs = goal ? tickMs * .6 : tickMs; tAcc += dt;
          while (!dead && tAcc >= curMs) { tAcc -= curMs; step(); curMs = goal ? tickMs * .6 : tickMs; }
          const cc = calc(correct, err, el); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct });
        }
        draw(dt);
      },
      key(e) {
        if (dead || e.key.length !== 1 || e.key === ' ') return;
        const r = ty.press(e.key.toLowerCase(), foods);
        if (r.r === 'bad') { err++; combo = 0; hud(); beep(160, .08, 'sawtooth', .04); }
        else if (r.r === 'ok') { correct++; beep(520, .03, 'square', .02); }
        else { correct++; goal = r.it; beep(760, .06, 'triangle', .05); }
      }
    };
  };

  /* ======================= ЛАБИРИНТ ======================= */
  Engines.maze = () => {
    const diff = S.settings.diff, rng = mkRng(), pool = wordPool();
    const COLS = 16, ROWS = 7, CS = 56, OX = (W - COLS * CS) / 2, OY = (H - ROWS * CS) / 2;
    const gap = { easy: 7, medium: 5, hard: 4 }[diff], walk = { easy: 2.6, medium: 3.2, hard: 3.8 }[diff], ghostV = { easy: .9, medium: 1.35, hard: 1.8 }[diff];
    let c, board, cells, path, doors, pi, mi, lives, score, combo, err, correct, dead, level, banner, T = 0, shake = 0, hdx = 1, seed0 = 0, torches;
    const ty = typer(), parts = [], floats = [];
    function gen() {
      cells = Array.from({ length: COLS * ROWS }, () => ({ n: 1, e: 1, s: 1, w: 1 }));
      const seen = new Uint8Array(COLS * ROWS), st = [0]; seen[0] = 1;
      while (st.length) {
        const cur = st[st.length - 1], cx = cur % COLS, cy = (cur / COLS) | 0, nb = [];
        if (cy > 0 && !seen[cur - COLS]) nb.push([cur - COLS, 'n', 's']);
        if (cx < COLS - 1 && !seen[cur + 1]) nb.push([cur + 1, 'e', 'w']);
        if (cy < ROWS - 1 && !seen[cur + COLS]) nb.push([cur + COLS, 's', 'n']);
        if (cx > 0 && !seen[cur - 1]) nb.push([cur - 1, 'w', 'e']);
        if (!nb.length) { st.pop(); continue; }
        const [n, a, b] = nb[(rng() * nb.length) | 0]; cells[cur][a] = 0; cells[n][b] = 0; seen[n] = 1; st.push(n);
      }
      const par = new Int32Array(COLS * ROWS).fill(-2); par[0] = -1; const q = [0];
      while (q.length) {
        const cur = q.shift(), cx = cur % COLS, cy = (cur / COLS) | 0, cl = cells[cur];
        for (const [ok, n] of [[!cl.n && cy > 0, cur - COLS], [!cl.e && cx < COLS - 1, cur + 1], [!cl.s && cy < ROWS - 1, cur + COLS], [!cl.w && cx > 0, cur - 1]]) if (ok && par[n] === -2) { par[n] = cur; q.push(n); }
      }
      path = []; for (let v = COLS * ROWS - 1; v !== -1; v = par[v]) path.push(v); path.reverse();
      doors = []; let i = gap - 1 + ((rng() * 2) | 0);
      while (i < path.length - 2) { doors.push({ i, word: pickW(rng, pool, new Set(), 3, 6), pos: 0, open: false, anim: 0 }); i += gap + ((rng() * 3) | 0) - 1; }
      pi = 0; mi = -4; ty.reset(); seed0 = (rng() * 1e6) | 0;
      torches = []; for (let v = 0; v < COLS * ROWS; v++) if (cells[v].n && hash(seed0 + v) < .1) torches.push({ x: OX + (v % COLS) * CS + CS / 2, y: OY + ((v / COLS) | 0) * CS + 4, ph: hash(v) * 9 });
    }
    const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
    const center = v => ({ x: OX + (v % COLS) * CS + CS / 2, y: OY + ((v / COLS) | 0) * CS + CS / 2 });
    const posAt = f => {
      const i = Math.max(0, Math.min(path.length - 1, Math.floor(f))), j = Math.min(path.length - 1, i + 1), a = center(path[i]), b = center(path[j]), k = Math.max(0, Math.min(1, f - i));
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, dx: b.x - a.x };
    };
    const nextDoor = () => doors.find(d => !d.open);
    const active = () => doors.filter(d => !d.open).slice(0, 2);
    function hit() {
      lives--; combo = 0; beep(120, .3, 'sawtooth', .07); hud(); push({ lives, score }); shake = 350;
      const p = posAt(pi); burst(parts, p.x, p.y, 20, ['#bfe3ff', '#fff', '#ff6b8a'], 230, 800);
      if (lives <= 0) { dead = true; push({ dead: true, score }); flush(); overBox(); return; }
      mi = Math.max(-4, pi - 6);
    }
    function levelUp() {
      score += 100 + level * 25; level++; combo++; banner = 90; beep(1000, .25, 'triangle', .08); hud();
      const p = posAt(pi); burst(parts, p.x, p.y, 40, ['#ffd23f', '#7cff6b', '#6ee7ff', '#ff8fd0'], 300, 1200);
      const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
      gen();
    }
    function drawDoor(d, hot) {
      const a = center(path[d.i]), b = center(path[d.i + 1]), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, horiz = a.x === b.x;
      const al = d.open ? Math.max(0, d.anim / 500) : 1; if (al <= 0) return;
      c.save(); c.translate(mx, my); c.globalAlpha = al; if (!horiz) c.rotate(Math.PI / 2); const sl = d.open ? (1 - al) * 26 : 0;
      if (hot) { c.globalCompositeOperation = 'lighter'; const gr = c.createRadialGradient(0, 0, 6, 0, 0, 44); gr.addColorStop(0, 'rgba(255,210,63,.6)'); gr.addColorStop(1, 'rgba(255,210,63,0)'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 44, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over'; }
      c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = lg(c, 0, -8, 0, 8, [[0, '#d99a52'], [1, '#8a5628']]); rr(c, -23 - sl, -8, 46, 16, 5); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(60,30,10,.5)'; c.lineWidth = 1.5; for (const k of [-10, 0, 10]) { c.beginPath(); c.moveTo(k - sl, -7); c.lineTo(k - sl, 7); c.stroke(); }
      c.fillStyle = '#9ba6c0'; for (const k of [-16, 16]) blob(c, k - sl, 0, 2.4, 2.4, '#cfd8ee', INK, 1.4);
      c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 2; rr(c, -6, -5, 12, 10, 3); c.fill(); c.stroke(); c.beginPath(); c.arc(0, -5, 4, Math.PI, 0); c.stroke(); blob(c, 0, 0, 1.6, 1.6, INK);
      c.restore();
    }
    function draw(dt) {
      c.save(); if (shake > 0) c.translate((Math.random() - .5) * 8, (Math.random() - .5) * 8);
      c.fillStyle = '#17112f'; c.fillRect(-10, -10, W + 20, H + 20);
      for (let v = 0; v < COLS * ROWS; v++) { const x = OX + (v % COLS) * CS, y = OY + ((v / COLS) | 0) * CS, h = hash(v + seed0); c.fillStyle = `hsl(250,${22 + h * 8}%,${20 + h * 6}%)`; c.fillRect(x, y, CS, CS); c.strokeStyle = 'rgba(255,255,255,.04)'; c.strokeRect(x + .5, y + .5, CS - 1, CS - 1); if (h > .78) { c.fillStyle = 'rgba(255,255,255,.05)'; blob(c, x + 10 + h * 30, y + 14 + h * 20, 6, 3); } }
      c.fillStyle = 'rgba(255,226,122,.07)'; for (const v of path) { const p = center(v); c.fillRect(p.x - CS / 2 + 4, p.y - CS / 2 + 4, CS - 8, CS - 8); }
      const walls = () => { c.beginPath(); cells.forEach((cl, v) => { const x = OX + (v % COLS) * CS, y = OY + ((v / COLS) | 0) * CS; if (cl.n) { c.moveTo(x, y); c.lineTo(x + CS, y); } if (cl.w) { c.moveTo(x, y); c.lineTo(x, y + CS); } if (cl.s) { c.moveTo(x, y + CS); c.lineTo(x + CS, y + CS); } if (cl.e) { c.moveTo(x + CS, y); c.lineTo(x + CS, y + CS); } }); };
      c.lineCap = 'round'; c.strokeStyle = '#0c0820'; c.lineWidth = 12; walls(); c.stroke();
      c.strokeStyle = '#7a6fd6'; c.lineWidth = 8; walls(); c.stroke();
      c.strokeStyle = '#a79cff'; c.lineWidth = 4; walls(); c.stroke();
      c.save(); c.translate(0, -1.5); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5; walls(); c.stroke(); c.restore();
      for (const tc of torches) {
        const f = Math.sin(T / 90 + tc.ph) * 2;
        c.globalCompositeOperation = 'lighter'; const gr = c.createRadialGradient(tc.x, tc.y + 10, 2, tc.x, tc.y + 10, 56); gr.addColorStop(0, 'rgba(255,170,60,.5)'); gr.addColorStop(1, 'rgba(255,120,0,0)'); c.fillStyle = gr; c.beginPath(); c.arc(tc.x, tc.y + 10, 56, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over';
        c.fillStyle = '#6b4a2f'; rr(c, tc.x - 2.5, tc.y + 6, 5, 12, 2); c.fill(); c.fillStyle = '#ff6a1f'; c.beginPath(); c.moveTo(tc.x, tc.y - 8 - f); c.quadraticCurveTo(tc.x + 7, tc.y + 2, tc.x, tc.y + 8); c.quadraticCurveTo(tc.x - 7, tc.y + 2, tc.x, tc.y - 8 - f); c.fill(); c.fillStyle = '#ffd23f'; blob(c, tc.x, tc.y + 3, 2.8, 4.2, '#ffd23f');
      }
      const ex = center(COLS * ROWS - 1);
      c.save(); c.translate(ex.x, ex.y); for (let i = 0; i < 3; i++) { c.rotate(T / 600 + i); c.strokeStyle = ['#6ee7ff', '#c46bff', '#fff'][i]; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 22 - i * 5, 9 + i * 4, 0, 0, TAU); c.stroke(); } c.rotate(0); c.restore();
      c.save(); c.translate(ex.x, ex.y - 6); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 12); c.lineTo(0, -20); c.stroke(); c.fillStyle = '#ff4f6e'; c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(10, -22 + Math.sin(T / 160) * 2, 18, -14); c.quadraticCurveTo(10, -10, 0, -8); c.fill(); c.stroke(); c.restore();
      for (const d of doors) { if (d.open && d.anim > 0) d.anim -= dt; if (!d.open || d.anim > 0) drawDoor(d, d === nextDoor()); }
      const g = posAt(Math.max(0, mi)); if (mi > -3.5) drawGhost(c, g.x, g.y - 2, .8, T, .85);
      const hp = posAt(pi); if (Math.abs(hp.dx) > 0.5) hdx = Math.sign(hp.dx); const run = !nextDoor() || pi < nextDoor().i - .001;
      drawHero(c, hp.x, hp.y - 2, .64, T, run, hdx);
      partsStep(parts, dt); partsDraw(c, parts);
      for (const d of active()) { const a = center(path[d.i]), b = center(path[d.i + 1]); label(c, (a.x + b.x) / 2, Math.min(a.y, b.y) - CS / 2 - 8, d.word, d.pos, d === nextDoor(), T); }
      floatsDraw(c, floats, dt);
      // мягкое затемнение по краям
      const vg = c.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, W * .62); vg.addColorStop(0, 'rgba(10,5,30,0)'); vg.addColorStop(1, 'rgba(10,5,30,.5)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
      c.fillStyle = '#fff'; c.font = 'bold 16px Segoe UI'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(t('levelW') + ' ' + level, W - 14, H - 12); c.fillText(t('levelW') + ' ' + level, W - 14, H - 12);
      if (banner > 0) { c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, H / 2 - 40, W, 80); c.fillStyle = '#ffd23f'; c.font = 'bold 40px Segoe UI'; c.textAlign = 'center'; c.fillText(t('levelW') + ' ' + level + '!', W / 2, H / 2); }
      c.restore();
    }
    return {
      html: hudHTML() + frameHTML('mazeHint'),
      mount() { c = $('#g3c').getContext('2d'); board = $('#side'); lives = 3; score = 0; combo = 0; err = 0; correct = 0; dead = false; level = 1; banner = 0; gen(); hud(); draw(0); liveBoard(board, me.id); },
      begin() { }, onSnap() { liveBoard(board, me.id); },
      frame(dt, el) {
        T = el; if (shake > 0) shake -= dt;
        $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
        if (!dead) {
          const nd = nextDoor(), lim = nd ? nd.i : path.length - 1;
          pi = Math.min(lim, pi + walk * dt / 1000); mi += ghostV * (1 + Math.max(0, Math.min(.8, (pi - mi - 4) / 10))) * dt / 1000;   // оторвался далеко — призрак ускоряется
          if (mi >= pi - .15 && pi > 0.5) hit();
          if (!nd && pi >= path.length - 1) levelUp();
          if (banner > 0) banner--;
          const cc = calc(correct, err, el); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct });
        }
        draw(dt);
      },
      key(e) {
        if (dead || e.key.length !== 1 || e.key === ' ') return;
        const r = ty.press(e.key.toLowerCase(), active());
        if (r.r === 'bad') { err++; combo = 0; hud(); beep(160, .08, 'sawtooth', .04); }
        else if (r.r === 'ok') { correct++; beep(520, .03, 'square', .02); }
        else {
          correct++; r.it.open = true; r.it.anim = 500; combo++; const gain = r.it.word.length * 10 + Math.min(combo, 10) * 5; score += gain; beep(900, .08, 'triangle', .06); hud();
          const a = center(path[r.it.i]), b = center(path[r.it.i + 1]); burst(parts, (a.x + b.x) / 2, (a.y + b.y) / 2, 18, ['#ffd23f', '#d99a52', '#fff'], 200, 700); floatText(floats, (a.x + b.x) / 2, (a.y + b.y) / 2 - 20, '+' + gain, '#ffe27a');
          const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
        }
      }
    };
  };

  /* ======================= РЫЦАРЬ И ДРАКОН ======================= */
  Engines.knight = () => {
    const diff = S.settings.diff, rng = mkRng(), pool = wordPool();
    const KX = 150, DX = 760, GY = 352;
    const spawnMs = { easy: 6200, medium: 4600, hard: 3400 }[diff], fbV = { easy: 62, medium: 82, hard: 105 }[diff];
    const HUES = [130, 350, 270, 28, 190], clouds = [[120, 60, .8, 12], [420, 40, 1, 8], [720, 78, .7, 15], [900, 50, .9, 10]];
    let c, board, lives, score, combo, err, correct, dead, level, dHp, dMax, sword, balls, nextBall, hurt, dragHurt, strike, banner, T = 0, shake = 0, mouth = 0, dying = 0;
    const ty = typer(), parts = [], floats = [];
    const items = () => [sword].concat(balls).filter(Boolean);
    const taken = () => new Set(items().map(i => i.word[0]));
    const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
    function newSword() { sword = { word: pickW(rng, pool, taken(), 3, Math.min(7, 4 + level)), pos: 0, pri: 1 }; }
    function newDragon() { dMax = dHp = 40 + level * 20; balls = []; nextBall = 2500; dying = 0; newSword(); ty.reset(items()); }
    function sky() {
      c.fillStyle = lg(c, 0, 0, 0, GY, [[0, '#2a1a63'], [.55, '#8a3f9a'], [1, '#ff9a6b']]); c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 26; i++) { const tw = .5 + .5 * Math.sin(T / 400 + i); c.globalAlpha = tw * .8; c.fillRect((i * 83 + 17) % W, 12 + (i * 41) % 150, 2, 2); } c.globalAlpha = 1;
      const sg = c.createRadialGradient(480, GY - 10, 10, 480, GY - 10, 150); sg.addColorStop(0, 'rgba(255,230,150,.9)'); sg.addColorStop(1, 'rgba(255,150,80,0)'); c.fillStyle = sg; c.beginPath(); c.arc(480, GY - 10, 150, 0, TAU); c.fill(); blob(c, 480, GY - 10, 46, 46, '#fff1b0');
      for (const [cx0, cy0, sc, sp] of clouds) { const cx = ((cx0 + T / 1000 * sp) % (W + 200)) - 100; c.fillStyle = 'rgba(255,230,240,.35)'; for (const [dx, dy, r] of [[0, 0, 26], [28, -8, 32], [60, 0, 24], [30, 8, 28]]) blob(c, cx + dx * sc, cy0 + dy * sc, r * sc, r * .7 * sc, 'rgba(255,230,240,.35)'); }
      c.fillStyle = '#3b2370'; c.beginPath(); c.moveTo(0, GY); for (let i = 0; i <= 12; i++) c.lineTo(i * 80, GY - 40 - Math.sin(i * 1.3) * 28 - (i % 2) * 20); c.lineTo(W, GY); c.closePath(); c.fill();
      c.fillStyle = '#2b1858'; c.beginPath(); c.moveTo(0, GY); for (let i = 0; i <= 16; i++) c.lineTo(i * 60, GY - 18 - Math.cos(i * 1.7) * 16); c.lineTo(W, GY); c.closePath(); c.fill();
      // замок вдали
      c.fillStyle = '#231446'; rr(c, 330, GY - 92, 120, 92, 2); c.fill(); for (const [tx, th] of [[318, 120], [440, 120], [372, 140]]) { rr(c, tx, GY - th, 34, th, 2); c.fill(); c.beginPath(); c.moveTo(tx - 4, GY - th); c.lineTo(tx + 17, GY - th - 26); c.lineTo(tx + 38, GY - th); c.closePath(); c.fill(); }
      c.fillStyle = '#ffd86b'; for (const [wx, wy] of [[386, GY - 80], [350, GY - 56], [416, GY - 56], [328, GY - 98], [450, GY - 98]]) { c.globalAlpha = .75 + .25 * Math.sin(T / 300 + wx); rr(c, wx, wy, 8, 12, 3); c.fill(); } c.globalAlpha = 1;
      c.fillStyle = lg(c, 0, GY, 0, H, [[0, '#4a8a3a'], [1, '#2a5a2a']]); c.fillRect(0, GY, W, H - GY);
      c.fillStyle = '#6fbf55'; c.fillRect(0, GY, W, 6);
      c.strokeStyle = 'rgba(160,255,120,.5)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { const gx = (i * 29 + 7) % W, gy = GY + 12 + (i * 17) % (H - GY - 14), sw = Math.sin(T / 500 + i) * 2; c.beginPath(); c.moveTo(gx, gy + 5); c.lineTo(gx + sw, gy - 4); c.stroke(); }
    }
    function draw(el, dt) {
      c.save(); if (shake > 0) c.translate((Math.random() - .5) * 9, (Math.random() - .5) * 9);
      sky();
      const sd = dying > 0 ? dying / 700 : 1;
      c.save(); if (dying > 0) { c.globalAlpha = sd; c.translate(0, (1 - sd) * 60); }
      drawDragon(c, DX, GY - 12, .95, el, HUES[(level - 1) % HUES.length], { mouth, hurt: dragHurt > 0 ? dragHurt / 350 : 0 }); c.restore();
      drawKnight(c, KX, GY + 26, 1, el, { swing: strike > 0 ? 1 - strike / 6 : 0, alpha: hurt > 0 ? .5 + .5 * Math.sin(el / 35) : 1 });
      for (const b of balls) drawFire(c, b.x, GY - 56, el, 1);
      if (strike > 0) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 5; c.lineCap = 'round'; const k = 1 - strike / 6; c.beginPath(); c.arc(KX + 40, GY - 74, 80 + k * 22, -.9 + k * .6, .5 + k * .9); c.stroke(); }
      partsStep(parts, dt); partsDraw(c, parts);
      c.fillStyle = 'rgba(0,0,0,.5)'; rr(c, W - 330, 14, 300, 20, 10); c.fill();
      c.fillStyle = lg(c, W - 330, 0, W - 30, 0, [[0, '#ff7a3d'], [1, '#ff2e4f']]); rr(c, W - 328, 16, Math.max(0, 296 * dHp / dMax), 16, 8); c.fill();
      c.fillStyle = '#fff'; c.font = 'bold 14px Segoe UI'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t('hpDragon') + ' · ' + t('levelW') + ' ' + level, W - 322, 25);
      if (sword && dying <= 0) label(c, KX + 30, GY - 140, sword.word, sword.pos, ty.locked() === sword, el);
      for (const b of balls) label(c, b.x, GY - 96, b.word, b.pos, ty.locked() === b, el);
      floatsDraw(c, floats, dt);
      if (hurt > 0) { c.fillStyle = `rgba(255,40,60,${hurt / 500 * .3})`; c.fillRect(0, 0, W, H); }
      if (banner > 0) { c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, H / 2 - 40, W, 80); c.fillStyle = '#ffd23f'; c.font = 'bold 40px Segoe UI'; c.textAlign = 'center'; c.fillText(t('levelW') + ' ' + level + '!', W / 2, H / 2); }
      c.restore();
    }
    return {
      html: hudHTML() + frameHTML('knightHint'),
      mount() { c = $('#g3c').getContext('2d'); board = $('#side'); lives = 5; score = 0; combo = 0; err = 0; correct = 0; dead = false; level = 1; hurt = 0; dragHurt = 0; strike = 0; banner = 0; newDragon(); hud(); draw(0, 0); liveBoard(board, me.id); },
      begin() { }, onSnap() { liveBoard(board, me.id); },
      frame(dt, el) {
        T = el; $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
        if (shake > 0) shake -= dt; if (mouth > 0) mouth = Math.max(0, mouth - dt / 400);
        if (!dead) {
          if (dying > 0) { dying -= dt; if (dying <= 0) newDragon(); }
          else {
            nextBall -= dt;
            if (nextBall <= 0 && balls.length < 3) {
              balls.push({ x: DX - 150, word: pickW(rng, pool, taken(), 3, Math.min(6, 3 + level)), pos: 0, pri: 0 }); mouth = 1;
              burst(parts, DX - 150, GY - 60, 10, ['#ff9a3d', '#ffd23f', '#fff'], 150, 500, 0);
              nextBall = Math.max(1600, spawnMs - level * 260);
            }
          }
          for (const b of [...balls]) {
            b.x -= (fbV + level * 4) * dt / 1000;
            if (Math.random() < .5) parts.push({ x: b.x + 30, y: GY - 56 + (Math.random() - .5) * 14, vx: 30, vy: -20, life: 400, max: 400, col: Math.random() < .5 ? '#ff9a3d' : '#ffd23f', r: 3 + Math.random() * 3, g: -40 });
            if (b.x <= KX + 50) {
              balls.splice(balls.indexOf(b), 1); ty.reset(items()); lives--; combo = 0; hurt = 500; shake = 350; beep(120, .3, 'sawtooth', .07); hud(); push({ lives, score });
              burst(parts, KX + 40, GY - 50, 18, ['#ff4f4f', '#ffd23f', '#fff'], 230, 700);
              if (lives <= 0) { dead = true; push({ dead: true, score }); flush(); overBox(); break; }
            }
          }
          if (hurt > 0) hurt -= dt; if (dragHurt > 0) dragHurt -= dt; if (strike > 0) strike -= dt / 40; if (banner > 0) banner--;
          const cc = calc(correct, err, el); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct });
        }
        draw(el, dt);
      },
      key(e) {
        if (dead || dying > 0 || e.key.length !== 1 || e.key === ' ') return;
        const r = ty.press(e.key.toLowerCase(), items());
        if (r.r === 'bad') { err++; combo = 0; hud(); beep(160, .08, 'sawtooth', .04); return; }
        if (r.r === 'ok') { correct++; beep(520, .03, 'square', .02); return; }
        correct++; combo++;
        if (r.it === sword) {
          const dmg = 6 + r.it.word.length * 2 + Math.min(combo, 10); dHp -= dmg; dragHurt = 350; strike = 6; shake = 160; const gain = r.it.word.length * 10 + Math.min(combo, 10) * 5; score += gain; beep(700, .12, 'triangle', .07);
          burst(parts, DX - 130, GY - 90, 16, ['#fff', '#ffd23f', '#ff8a3d'], 260, 700); floatText(floats, DX - 120, GY - 170, '-' + dmg, '#ff7a7a');
          if (dHp <= 0) { score += 100 + level * 25; level++; banner = 90; dying = 700; balls = []; sword = null; beep(1100, .3, 'triangle', .09); burst(parts, DX - 20, GY - 70, 50, ['#ffd23f', '#ff8a3d', '#fff', '#7cff6b'], 340, 1200); } else newSword();
        } else {
          balls.splice(balls.indexOf(r.it), 1); const gain = 15 + Math.min(combo, 10) * 3; score += gain; beep(900, .08, 'triangle', .06);
          burst(parts, r.it.x, GY - 46, 18, ['#ff9a3d', '#ffd23f', '#fff', '#6ee7ff'], 230, 700); floatText(floats, r.it.x, GY - 100, '+' + gain, '#ffe27a');
        }
        hud(); const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
      }
    };
  };
})();
