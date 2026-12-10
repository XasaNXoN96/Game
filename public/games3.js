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
  const W = 960, H = 420;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };
  function wordPool() { const w = S.content.words.filter(x => x.length >= 3 && x.length <= 7); return w.length >= 25 ? w : S.content.words; }
  function mkRng() { const me0 = S.players.find(p => p.id === me.id) || {}; return mulberry(S.content.seed + (me0.idx || 0) * 977 + 31); }
  // слово, которое не начинается с уже занятой буквы
  function pickW(rng, pool, taken, minL, maxL) {
    const ok = pool.filter(w => w.length >= minL && w.length <= maxL && !taken.has(w[0]));
    const list = ok.length ? ok : pool.filter(w => !taken.has(w[0]));
    const src = list.length ? list : pool;
    return src[(rng() * src.length) | 0];
  }
  // подпись со словом: напечатанная часть зелёная
  function label(c, x, y, word, pos, hot) {
    c.save(); c.font = 'bold 20px Segoe UI'; c.textBaseline = 'middle'; c.textAlign = 'left';
    const w = c.measureText(word).width + 22, x0 = Math.max(4, Math.min(W - w - 4, x - w / 2)), y0 = Math.max(4, y - 16);
    c.fillStyle = hot ? 'rgba(60,30,110,.96)' : 'rgba(25,14,60,.9)'; c.strokeStyle = hot ? '#ffd23f' : 'rgba(255,255,255,.4)'; c.lineWidth = 2;
    rr(c, x0, y0, w, 32, 12); c.fill(); c.stroke();
    const tw = c.measureText(word.slice(0, pos)).width;
    c.fillStyle = '#7cff6b'; c.fillText(word.slice(0, pos), x0 + 11, y0 + 17);
    c.fillStyle = '#fff'; c.fillText(word.slice(pos), x0 + 11 + tw, y0 + 17);
    c.restore();
  }
  // ввод: выбираем слово по первой букве, дальше печатаем его до конца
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
  const hudHTML = (extra) => `<div class="hud"><div><small>${t('lives')}</small><span id="hL"></span></div><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div>${extra || ''}<div><small>${t('time')}</small><span id="hT"></span></div></div>`;
  const overBox = () => document.querySelector('.stage').insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
  const frameHTML = (hint) => `<canvas id="g3c" width="${W}" height="${H}" style="width:100%;max-width:960px;display:block;margin:0 auto;border-radius:18px;background:#1b2a14"></canvas><div class="hint">${t(hint)}</div><div class="side" id="side"></div>`;

  /* ======================= ЗМЕЙКА СЛОВ ======================= */
  Engines.snake = () => {
    const diff = S.settings.diff, rng = mkRng(), pool = wordPool();
    const CS = 30, GW = W / CS, GH = H / CS;                         // сетка 32 × 14
    const tickMs = { easy: 340, medium: 250, hard: 180 }[diff], drain = { easy: 5, medium: 7, hard: 9 }[diff];
    let c, board, snake, dir, goal, foods, hunger, lives, score, combo, err, correct, dead, acc, flash;
    const ty = typer(); let tAcc = 0;
    function freeCell() {
      for (let i = 0; i < 60; i++) {
        const x = 2 + ((rng() * (GW - 4)) | 0), y = 2 + ((rng() * (GH - 3)) | 0);
        if (!snake.some(s => s.x === x && s.y === y) && !foods.some(f => Math.abs(f.x - x) + Math.abs(f.y - y) < 4)) return { x, y };
      }
      return { x: 3, y: 3 };
    }
    function addFood() { const taken = new Set(foods.map(f => f.word[0])); const p = freeCell(); foods.push({ x: p.x, y: p.y, word: pickW(rng, pool, taken, 3, 6), pos: 0 }); }
    function reset() {
      snake = [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }]; dir = { x: 1, y: 0 }; goal = null; foods = []; hunger = 100; ty.reset();
      for (let i = 0; i < 3; i++) addFood();
    }
    const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
    const bodyHit = (x, y, skipTail) => snake.some((s, i) => !(skipTail && i === snake.length - 1) && s.x === x && s.y === y);
    function step() {
      const h = snake[0];
      const dirs = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
      let pref = [dir];
      if (goal) {
        const dx = goal.x - h.x, dy = goal.y - h.y, a = [];
        if (Math.abs(dx) >= Math.abs(dy)) { if (dx) a.push({ x: Math.sign(dx), y: 0 }); if (dy) a.push({ x: 0, y: Math.sign(dy) }); }
        else { if (dy) a.push({ x: 0, y: Math.sign(dy) }); if (dx) a.push({ x: Math.sign(dx), y: 0 }); }
        pref = a.concat([dir]);
      }
      const cand = pref.concat(dirs.filter(d => !pref.includes(d)));
      let pick = null;
      for (const d of cand) {
        if (d.x === -dir.x && d.y === -dir.y && snake.length > 1) continue;
        const nx = h.x + d.x, ny = h.y + d.y;
        if (nx < 0 || ny < 0 || nx >= GW || ny >= GH || bodyHit(nx, ny, true)) continue;
        pick = d; break;
      }
      if (!pick) { loseLife(); return; }
      dir = pick; const nh = { x: h.x + dir.x, y: h.y + dir.y }; snake.unshift(nh);
      const fi = goal ? foods.indexOf(goal) : -1;
      if (goal && nh.x === goal.x && nh.y === goal.y && fi >= 0) {
        foods.splice(fi, 1); goal = null; hunger = Math.min(100, hunger + 45); combo++;
        score += 20 + Math.min(combo, 10) * 5; beep(880, .1, 'triangle', .06); addFood(); hud(); flash = 6;
        const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
      } else snake.pop();
    }
    function loseLife() {
      lives--; combo = 0; beep(120, .3, 'sawtooth', .07); hud();
      push({ lives, score });
      if (lives <= 0) { dead = true; push({ dead: true, score }); flush(); overBox(); return; }
      reset();
    }
    function draw() {
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { c.fillStyle = (x + y) % 2 ? '#2d4a1d' : '#264016'; c.fillRect(x * CS, y * CS, CS, CS); }
      for (const f of foods) { c.font = '28px Segoe UI Emoji'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🍎', f.x * CS + CS / 2, f.y * CS + CS / 2 + 2); }
      snake.forEach((s, i) => {
        const k = i / Math.max(1, snake.length - 1);
        c.fillStyle = i === 0 ? '#5dff7a' : `hsl(${130 - k * 20},70%,${48 - k * 10}%)`;
        rr(c, s.x * CS + 2, s.y * CS + 2, CS - 4, CS - 4, i === 0 ? 11 : 9); c.fill();
      });
      const h = snake[0]; c.fillStyle = '#fff';
      for (const o of [-6, 6]) { c.beginPath(); c.arc(h.x * CS + CS / 2 + dir.x * 5 + (dir.y ? o : 0), h.y * CS + CS / 2 + dir.y * 5 + (dir.x ? o : 0), 4, 0, 7); c.fill(); }
      c.fillStyle = '#111'; for (const o of [-6, 6]) { c.beginPath(); c.arc(h.x * CS + CS / 2 + dir.x * 7 + (dir.y ? o : 0), h.y * CS + CS / 2 + dir.y * 7 + (dir.x ? o : 0), 2, 0, 7); c.fill(); }
      for (const f of foods) label(c, f.x * CS + CS / 2, f.y * CS - 14, f.word, f.pos, f === goal);
      // голод
      c.fillStyle = 'rgba(0,0,0,.5)'; rr(c, 10, H - 24, 220, 14, 7); c.fill();
      c.fillStyle = hunger > 35 ? '#ffd23f' : '#ff4f4f'; rr(c, 10, H - 24, Math.max(4, 220 * hunger / 100), 14, 7); c.fill();
      c.fillStyle = '#fff'; c.font = 'bold 12px Segoe UI'; c.textAlign = 'left'; c.fillText('🍽 ' + t('hunger'), 16, H - 17);
    }
    return {
      html: hudHTML() + frameHTML('snakeHint'),
      mount() { c = $('#g3c').getContext('2d'); board = $('#side'); lives = 3; score = 0; combo = 0; err = 0; correct = 0; dead = false; flash = 0; reset(); hud(); draw(); liveBoard(board, me.id); },
      begin() { }, onSnap() { liveBoard(board, me.id); },
      frame(dt, el) {
        $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
        if (!dead) {
          hunger -= drain * dt / 1000 * (1 + Math.min(.6, snake.length / 60));
          if (hunger <= 0) loseLife();
          tAcc += dt; const ms = goal ? tickMs * .6 : tickMs;
          while (!dead && tAcc >= ms) { tAcc -= ms; step(); }
          const cc = calc(correct, err, el); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct });
        }
        draw();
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
    let c, board, cells, path, doors, pi, mi, lives, score, combo, err, correct, dead, level, banner;
    const ty = typer();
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
      // кратчайший путь от входа до выхода
      const par = new Int32Array(COLS * ROWS).fill(-2); par[0] = -1; const q = [0];
      while (q.length) {
        const cur = q.shift(), cx = cur % COLS, cy = (cur / COLS) | 0, cl = cells[cur];
        const nx = [[!cl.n && cy > 0, cur - COLS], [!cl.e && cx < COLS - 1, cur + 1], [!cl.s && cy < ROWS - 1, cur + COLS], [!cl.w && cx > 0, cur - 1]];
        for (const [ok, n] of nx) if (ok && par[n] === -2) { par[n] = cur; q.push(n); }
      }
      path = []; for (let v = COLS * ROWS - 1; v !== -1; v = par[v]) path.push(v); path.reverse();
      doors = []; let i = gap - 1 + ((rng() * 2) | 0); const used = new Set();
      while (i < path.length - 2) { const w = pickW(rng, pool, new Set(), 3, 6); doors.push({ i, word: w, pos: 0, open: false }); i += gap + ((rng() * 3) | 0) - 1; used.add(w); }
      pi = 0; mi = -4; ty.reset();
    }
    const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
    const center = v => ({ x: OX + (v % COLS) * CS + CS / 2, y: OY + ((v / COLS) | 0) * CS + CS / 2 });
    const posAt = f => {
      const i = Math.max(0, Math.min(path.length - 1, Math.floor(f))), j = Math.min(path.length - 1, i + 1), a = center(path[i]), b = center(path[j]), k = Math.max(0, Math.min(1, f - i));
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    };
    const nextDoor = () => doors.find(d => !d.open);
    const active = () => doors.filter(d => !d.open).slice(0, 2);
    function hit() {
      lives--; combo = 0; beep(120, .3, 'sawtooth', .07); hud(); push({ lives, score });
      if (lives <= 0) { dead = true; push({ dead: true, score }); flush(); overBox(); return; }
      mi = Math.max(-4, pi - 6);
    }
    function levelUp() {
      score += 100 + level * 25; level++; combo++; banner = 90; beep(1000, .25, 'triangle', .08); hud();
      const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
      gen();
    }
    function draw() {
      c.fillStyle = '#1c1740'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#2b2562'; c.fillRect(OX, OY, COLS * CS, ROWS * CS);
      // проход героя подсвечен слабо, чтобы было видно, куда идти
      c.fillStyle = 'rgba(255,226,122,.10)'; for (const v of path) { const p = center(v); c.fillRect(p.x - CS / 2 + 3, p.y - CS / 2 + 3, CS - 6, CS - 6); }
      c.strokeStyle = '#9a8cff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath();
      cells.forEach((cl, v) => {
        const x = OX + (v % COLS) * CS, y = OY + ((v / COLS) | 0) * CS;
        if (cl.n) { c.moveTo(x, y); c.lineTo(x + CS, y); } if (cl.w) { c.moveTo(x, y); c.lineTo(x, y + CS); }
        if (cl.s) { c.moveTo(x, y + CS); c.lineTo(x + CS, y + CS); } if (cl.e) { c.moveTo(x + CS, y); c.lineTo(x + CS, y + CS); }
      }); c.stroke();
      c.font = '34px Segoe UI Emoji'; c.textAlign = 'center'; c.textBaseline = 'middle';
      const ex = center(COLS * ROWS - 1); c.fillText('🏁', ex.x, ex.y);
      for (const d of doors) if (!d.open) {
        const a = center(path[d.i]), b = center(path[d.i + 1]), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        c.strokeStyle = '#c98a3d'; c.lineWidth = 8; c.beginPath();
        if (a.x === b.x) { c.moveTo(mx - CS / 2 + 4, my); c.lineTo(mx + CS / 2 - 4, my); } else { c.moveTo(mx, my - CS / 2 + 4); c.lineTo(mx, my + CS / 2 - 4); }
        c.stroke(); c.font = '20px Segoe UI Emoji'; c.fillText('🔒', mx, my);
      }
      const g = posAt(Math.max(0, mi)); c.font = '36px Segoe UI Emoji'; c.globalAlpha = .85; c.fillText('👻', g.x, g.y); c.globalAlpha = 1;
      const hp = posAt(pi); c.fillText('🧒', hp.x, hp.y);
      for (const d of active()) { const a = center(path[d.i]), b = center(path[d.i + 1]); label(c, (a.x + b.x) / 2, Math.min(a.y, b.y) - CS / 2 - 8, d.word, d.pos, d === nextDoor()); }
      c.fillStyle = '#fff'; c.font = 'bold 16px Segoe UI'; c.textAlign = 'left'; c.fillText('🧭 ' + t('levelW') + ' ' + level, 12, 18);
      if (banner > 0) { c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, H / 2 - 40, W, 80); c.fillStyle = '#ffd23f'; c.font = 'bold 40px Segoe UI'; c.textAlign = 'center'; c.fillText('🏁 ' + t('levelW') + ' ' + level + '!', W / 2, H / 2); }
    }
    return {
      html: hudHTML() + frameHTML('mazeHint'),
      mount() { c = $('#g3c').getContext('2d'); board = $('#side'); lives = 3; score = 0; combo = 0; err = 0; correct = 0; dead = false; level = 1; banner = 0; gen(); hud(); draw(); liveBoard(board, me.id); },
      begin() { }, onSnap() { liveBoard(board, me.id); },
      frame(dt, el) {
        $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
        if (!dead) {
          const nd = nextDoor(), lim = nd ? nd.i : path.length - 1;
          pi = Math.min(lim, pi + walk * dt / 1000);
          mi += ghostV * dt / 1000;
          if (mi >= pi - .15 && pi > 0.5) hit();
          if (!nd && pi >= path.length - 1) levelUp();
          if (banner > 0) banner--;
          const cc = calc(correct, err, el); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct });
        }
        draw();
      },
      key(e) {
        if (dead || e.key.length !== 1 || e.key === ' ') return;
        const items = active(); const r = ty.press(e.key.toLowerCase(), items);
        if (r.r === 'bad') { err++; combo = 0; hud(); beep(160, .08, 'sawtooth', .04); }
        else if (r.r === 'ok') { correct++; beep(520, .03, 'square', .02); }
        else {
          correct++; r.it.open = true; combo++; score += r.it.word.length * 10 + Math.min(combo, 10) * 5; beep(900, .08, 'triangle', .06); hud();
          const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
        }
      }
    };
  };

  /* ======================= РЫЦАРЬ И ДРАКОН ======================= */
  Engines.knight = () => {
    const diff = S.settings.diff, rng = mkRng(), pool = wordPool();
    const KX = 150, DX = 790, GY = 330;
    const spawnMs = { easy: 6200, medium: 4600, hard: 3400 }[diff], fbV = { easy: 62, medium: 82, hard: 105 }[diff];
    const DRAG = ['🐉', '🐲', '🦖', '🦕'];
    let c, board, lives, score, combo, err, correct, dead, level, dHp, dMax, sword, balls, nextBall, hurt, dragHurt, strike, banner, t0;
    const ty = typer();
    const items = () => [sword].concat(balls).filter(Boolean);
    const taken = () => new Set(items().map(i => i.word[0]));
    const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
    function newSword() { sword = { word: pickW(rng, pool, taken(), 3, Math.min(7, 4 + level)), pos: 0, pri: 1 }; }
    function newDragon() { dMax = dHp = 40 + level * 20; balls = []; nextBall = 2500; newSword(); ty.reset(items()); }
    function finish() {
      dead = true; push({ dead: true, score }); flush(); overBox();
    }
    function draw(el) {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2a6b'); g.addColorStop(1, '#1b1240'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#34215e'; c.fillRect(0, GY + 20, W, H - GY - 20);
      c.fillStyle = '#ffffff22'; for (let i = 0; i < 18; i++) c.fillRect((i * 97 + 20) % W, 20 + (i * 53) % 110, 3, 3);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '96px Segoe UI Emoji'; c.save(); if (dragHurt > 0) c.globalAlpha = .55 + .45 * Math.sin(el / 40);
      c.translate(DX, GY - 40 + Math.sin(el / 350) * 8); c.scale(-1, 1); c.fillText(DRAG[(level - 1) % DRAG.length], 0, 0); c.restore();
      c.font = '78px Segoe UI Emoji'; c.save(); c.translate(KX + (strike > 0 ? 40 : 0), GY - 10); if (hurt > 0) c.globalAlpha = .5 + .5 * Math.sin(el / 40); c.fillText('🤺', 0, 0); c.restore();
      if (strike > 0) { c.font = '44px Segoe UI Emoji'; c.fillText('⚔️', KX + 110 + (6 - strike) * 55, GY - 20 - (6 - strike) * 3); }
      c.font = '40px Segoe UI Emoji'; for (const b of balls) c.fillText('🔥', b.x, GY - 6);
      // полоска здоровья дракона
      c.fillStyle = 'rgba(0,0,0,.5)'; rr(c, W - 330, 14, 300, 18, 9); c.fill();
      c.fillStyle = '#ff4f4f'; rr(c, W - 330, 14, Math.max(0, 300 * dHp / dMax), 18, 9); c.fill();
      c.fillStyle = '#fff'; c.font = 'bold 14px Segoe UI'; c.textAlign = 'left'; c.fillText(t('hpDragon') + ' · ' + t('levelW') + ' ' + level, W - 322, 24);
      if (sword) label(c, KX + 30, GY - 100, sword.word, sword.pos, ty.locked() === sword);
      for (const b of balls) label(c, b.x, GY - 62, b.word, b.pos, ty.locked() === b);
      if (banner > 0) { c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, H / 2 - 40, W, 80); c.fillStyle = '#ffd23f'; c.font = 'bold 40px Segoe UI'; c.textAlign = 'center'; c.fillText('🏆 ' + t('levelW') + ' ' + level + '!', W / 2, H / 2); }
    }
    return {
      html: hudHTML() + frameHTML('knightHint'),
      mount() { c = $('#g3c').getContext('2d'); board = $('#side'); lives = 5; score = 0; combo = 0; err = 0; correct = 0; dead = false; level = 1; hurt = 0; dragHurt = 0; strike = 0; banner = 0; newDragon(); hud(); draw(0); liveBoard(board, me.id); },
      begin() { }, onSnap() { liveBoard(board, me.id); },
      frame(dt, el) {
        $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
        if (!dead) {
          nextBall -= dt;
          if (nextBall <= 0 && balls.length < 3) {
            balls.push({ x: DX - 60, word: pickW(rng, pool, taken(), 3, Math.min(6, 3 + level)), pos: 0, pri: 0 });
            nextBall = Math.max(1600, spawnMs - level * 260);
          }
          for (const b of [...balls]) {
            b.x -= (fbV + level * 4) * dt / 1000;
            if (b.x <= KX + 40) {
              balls.splice(balls.indexOf(b), 1); ty.reset(items()); lives--; combo = 0; hurt = 500; beep(120, .3, 'sawtooth', .07); hud(); push({ lives, score });
              if (lives <= 0) { finish(); break; }
            }
          }
          if (hurt > 0) hurt -= dt; if (dragHurt > 0) dragHurt -= dt; if (strike > 0) strike -= dt / 40; if (banner > 0) banner--;
          const cc = calc(correct, err, el); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct });
        }
        draw(el);
      },
      key(e) {
        if (dead || e.key.length !== 1 || e.key === ' ') return;
        const r = ty.press(e.key.toLowerCase(), items());
        if (r.r === 'bad') { err++; combo = 0; hud(); beep(160, .08, 'sawtooth', .04); return; }
        if (r.r === 'ok') { correct++; beep(520, .03, 'square', .02); return; }
        correct++; combo++;
        if (r.it === sword) {
          const dmg = 6 + r.it.word.length * 2 + Math.min(combo, 10); dHp -= dmg; dragHurt = 350; strike = 6; score += r.it.word.length * 10 + Math.min(combo, 10) * 5; beep(700, .12, 'triangle', .07);
          if (dHp <= 0) { score += 100 + level * 25; level++; banner = 90; beep(1100, .3, 'triangle', .09); newDragon(); } else newSword();
        } else {
          balls.splice(balls.indexOf(r.it), 1); score += 15 + Math.min(combo, 10) * 3; beep(900, .08, 'triangle', .06);
        }
        hud(); const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
      }
    };
  };
})();
