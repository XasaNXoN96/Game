'use strict';
// 2D-оформление «Башни». Фон и платформы рисуются один раз в запасные холсты и потом только копируются,
// поэтому красота не тормозит игру на слабых компьютерах.
const ART = (() => {
  const INKC = '#1b1b2e', W = 960, H = 540;
  // far: вид дальнего фона; hill1/hill2: цвета дальнего и ближнего слоя; cap: верх платформы
  const THEME = {
    castle: { far: 'castle', hill1: '#8fb8d8', hill2: '#5f8fb4', cap: '#7ed957', top: '#2f8be6' },
    forest: { far: 'trees', hill1: '#6fb98a', hill2: '#3d8b5a', cap: '#6fd13f', top: '#4fb4e8' },
    desert: { far: 'dunes', hill1: '#f0b866', hill2: '#d99545', cap: '#ffe08a', top: '#ff9e5e' },
    ice: { far: 'peaks', hill1: '#a9cfe8', hill2: '#7fb0d4', cap: '#ffffff', top: '#6fa8e0' },
    city: { far: 'city', hill1: '#2f3a6b', hill2: '#1c2347', cap: '#8f96b0', top: '#0b1030', dark: true },
    volcano: { far: 'peaks', hill1: '#6e2a22', hill2: '#3d1512', cap: '#ff7a1a', top: '#200a14', dark: true, lava: true },
    space: { far: 'planets', hill1: '#2a2466', hill2: '#1c174a', cap: '#b9a8ff', top: '#04041a', dark: true },
    ocean: { far: 'waves', hill1: '#12828f', hill2: '#0a5a6e', cap: '#ffd98a', top: '#0a3f7a', bubbles: true },
    candy: { far: 'candy', hill1: '#ffb0d4', hill2: '#ff8cc0', cap: '#fff0f7', top: '#ff9ccf', drip: true },
    jungle: { far: 'trees', hill1: '#3fa862', hill2: '#1f6b3f', cap: '#9be23f', top: '#35a7b8' },
    factory: { far: 'city', hill1: '#7d8896', hill2: '#59636f', cap: '#ffd23f', top: '#6d7b8c' },
    sakura: { far: 'dunes', hill1: '#e8b4c8', hill2: '#c98aa6', cap: '#ffb7d0', top: '#ff9ebf' },
    night: { far: 'trees', hill1: '#1d2c63', hill2: '#101a40', cap: '#6f86e8', top: '#03061c', dark: true },
    pirate: { far: 'waves', hill1: '#2f9fc4', hill2: '#176f95', cap: '#e8c27a', top: '#2f86d6' },
    pyramid: { far: 'pyramids', hill1: '#e0a54a', hill2: '#c4852f', cap: '#ffe39a', top: '#ff8f4a' },
    dino: { far: 'peaks', hill1: '#9bbf6a', hill2: '#6f9446', cap: '#8fd14f', top: '#78c0c8' },
    haunted: { far: 'castle', hill1: '#3d2761', hill2: '#23143d', cap: '#8cff9e', top: '#0f0620', dark: true },
    toys: { far: 'candy', hill1: '#8fc4ff', hill2: '#6aa5f2', cap: '#ffe23f', top: '#5f9ef5' },
    neon: { far: 'city', hill1: '#240a4a', hill2: '#12042b', cap: '#27e1ff', top: '#05000f', dark: true, glow: true },
    mushroom: { far: 'dunes', hill1: '#a8d878', hill2: '#7cb852', cap: '#f4f0dc', top: '#6fc4f0' }
  };
  const theme = n => THEME[n] || THEME.castle;

  function canvas(w, h) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return [cv, cv.getContext('2d')]; }
  function seeded(s) { return () => { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; }; }
  const circle = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const poly = (c, pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
  function rrect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  /* ---------- фон ---------- */
  // один бесшовный по горизонтали слой пейзажа
  function layer(kind, col, near, seed) {
    const [cv, c] = canvas(W, 300), r = seeded(seed), base = near ? 220 : 150;
    // всё, что выходит за край, повторяется с другой стороны
    const wrap = (x, draw) => { for (const dx of [-W, 0, W]) draw(x + dx); };
    const wave = (y0, a, k1, k2) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(0, 300);
      for (let x = 0; x <= W; x += 8) c.lineTo(x, y0 + Math.sin(x / W * Math.PI * 2 * k1 + seed) * a + Math.sin(x / W * Math.PI * 2 * k2) * a * .4);
      c.lineTo(W, 300); c.fill();
    };
    if (kind === 'dunes' || kind === 'waves') {
      wave(base, kind === 'waves' ? 16 : 34, kind === 'waves' ? 6 : 2, kind === 'waves' ? 13 : 5);
      if (kind === 'waves') { c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let i = 0; i < 18; i++) { const x = r() * W, y = base + 40 + r() * 80; wrap(x, X => { c.beginPath(); c.arc(X, y, 12, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }); } }
    } else if (kind === 'peaks' || kind === 'pyramids') {
      const n = near ? 5 : 7;
      for (let i = 0; i < n; i++) {
        const x = (i + r() * .6) * W / n, h = (near ? 90 : 130) + r() * 80, w = h * (kind === 'pyramids' ? .95 : .85 + r() * .4), top = 300 - h - (near ? 0 : 40);
        wrap(x, X => {
          poly(c, [[X - w, 300], [X, top], [X + w, 300]], col);
          poly(c, [[X, top], [X + w, 300], [X + w * .15, 300]], 'rgba(0,0,0,.13)');
          if (kind === 'peaks' && !near) poly(c, [[X - w * .2, top + h * .22], [X, top], [X + w * .2, top + h * .22], [X + w * .07, top + h * .17], [X - w * .05, top + h * .25]], 'rgba(255,255,255,.75)');
        });
      }
      wave(268, 10, 3, 7);
    } else if (kind === 'trees') {
      wave(base + 40, 18, 2, 5);
      for (let i = 0; i < (near ? 16 : 28); i++) {
        const x = r() * W, h = (near ? 70 : 52) + r() * 50, y = base + 55 + r() * 18, round = r() < .45;
        wrap(x, X => {
          c.fillStyle = col; c.fillRect(X - 4, y - h * .4, 8, h * .5);
          if (round) { circle(c, X, y - h * .65, h * .3, col); circle(c, X - h * .2, y - h * .45, h * .22, col); circle(c, X + h * .2, y - h * .45, h * .22, col); }
          else for (let k = 0; k < 3; k++) poly(c, [[X - h * .32 + k * 5, y - h * .25 - k * h * .24], [X, y - h * .65 - k * h * .24], [X + h * .32 - k * 5, y - h * .25 - k * h * .24]], col);
        });
      }
    } else if (kind === 'city') {
      for (let x = 0; x < W;) {
        const w = 40 + r() * 50, h = (near ? 60 : 110) + r() * (near ? 80 : 120), bx = x;
        c.fillStyle = col; c.fillRect(bx, 300 - h, w + 1, h);
        if (r() < .4) c.fillRect(bx + w / 2 - 2, 300 - h - 18, 4, 18);
        for (let yy = 300 - h + 10; yy < 292; yy += 17) for (let xx = bx + 7; xx < bx + w - 9; xx += 14) if (r() < .33) { c.fillStyle = r() < .8 ? 'rgba(255,225,130,.75)' : 'rgba(110,220,255,.75)'; c.fillRect(xx, yy, 6, 8); }
        x += w + 6;
      }
    } else if (kind === 'castle') {
      wave(base + 60, 22, 2, 4);
      for (let i = 0; i < (near ? 2 : 3); i++) {
        const x = (i + .25 + r() * .4) * W / (near ? 2 : 3), h = (near ? 80 : 110) + r() * 40;
        wrap(x, X => {
          c.fillStyle = col; c.fillRect(X - 50, 300 - h, 100, h);
          for (let k = -50; k < 50; k += 20) c.fillRect(X + k, 300 - h - 10, 11, 10);
          for (const dx of [-68, 50]) { c.fillRect(X + dx, 300 - h - 40, 20, h + 40); poly(c, [[X + dx - 4, 300 - h - 40], [X + dx + 10, 300 - h - 78], [X + dx + 24, 300 - h - 40]], col); }
          c.fillStyle = 'rgba(255,220,120,.8)'; for (const dx of [-62, -25, 12, 56]) c.fillRect(X + dx, 300 - h + 18, 8, 13);
        });
      }
    } else if (kind === 'planets') {
      if (!near) for (let i = 0; i < 3; i++) {
        const x = (i + .3 + r() * .4) * W / 3, y = 60 + r() * 150, rad = 22 + r() * 30, pc = ['#ff8f6b', '#6bd5ff', '#c58bff'][i];
        wrap(x, X => {
          circle(c, X, y, rad, pc); circle(c, X + rad * .25, y + rad * .2, rad * .75, 'rgba(0,0,0,.2)');
          if (i === 1) { c.strokeStyle = 'rgba(255,240,200,.8)'; c.lineWidth = 5; c.beginPath(); c.ellipse(X, y, rad * 1.7, rad * .4, -.3, 0, 7); c.stroke(); }
        });
      }
      else wave(262, 16, 4, 9);
    } else if (kind === 'candy') {
      wave(base + 45, 24, 3, 7);
      for (let i = 0; i < (near ? 6 : 9); i++) {
        const x = r() * W, h = 70 + r() * 70, y = base + 70, pc = ['#ff5f9e', '#ffd23f', '#63d6ff', '#8be26b', '#c58bff'][i % 5];
        wrap(x, X => {
          c.fillStyle = '#fff'; c.fillRect(X - 3, y - h, 6, h);
          circle(c, X, y - h, 22, pc); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.beginPath(); c.arc(X, y - h, 13, 0, 4.5); c.stroke();
        });
      }
    }
    return cv;
  }

  const scenes = {};
  function scene(name, loc) {
    if (scenes[name]) return scenes[name];
    const th = theme(name), [sky, c] = canvas(W, H), r = seeded(name.length * 977 + name.charCodeAt(0));
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, th.top); g.addColorStop(.72, loc.sky); g.addColorStop(1, th.dark ? loc.sky : '#fff3d6');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (th.dark) {
      for (let i = 0; i < 110; i++) circle(c, r() * W, r() * H * .75, r() * 1.5 + .4, `rgba(255,255,255,${.3 + r() * .6})`);
      const glow = c.createRadialGradient(780, 105, 20, 780, 105, 110); glow.addColorStop(0, 'rgba(255,250,215,.45)'); glow.addColorStop(1, 'rgba(255,250,215,0)'); c.fillStyle = glow; c.fillRect(660, 0, 240, 230);
      circle(c, 780, 105, 34, '#fff6cf'); circle(c, 769, 96, 7, '#e6dcae'); circle(c, 792, 115, 5, '#e6dcae');
    } else {
      if (th.bubbles) c.globalAlpha = .18;                    // под водой солнце еле видно
      const glow = c.createRadialGradient(790, 110, 20, 790, 110, 140); glow.addColorStop(0, 'rgba(255,245,190,.8)'); glow.addColorStop(1, 'rgba(255,245,190,0)'); c.fillStyle = glow; c.fillRect(640, 0, 300, 270);
      circle(c, 790, 110, 36, '#fff2a8');
      c.globalAlpha = 1;
    }
    return (scenes[name] = { sky, far: layer(th.far, th.hill1, false, 11 + name.length), near: layer(th.far === 'planets' ? 'planets' : th.far, th.hill2, true, 53 + name.length) });
  }

  let cloud = null;
  function cloudSprite() {
    if (cloud) return cloud;
    const [cv, c] = canvas(170, 80);
    for (const [x, y, rad] of [[45, 50, 24], [78, 38, 32], [115, 48, 26], [138, 56, 18], [25, 58, 16]]) circle(c, x, y, rad, '#fff');
    c.fillRect(25, 50, 115, 24);
    return (cloud = cv);
  }

  function background(c, name, loc, camX, camY, time) {
    const th = theme(name), s = scene(name, loc);
    c.drawImage(s.sky, 0, 0);
    if (!th.dark && !th.bubbles) {
      for (let i = 0; i < 4; i++) {
        const k = .6 + (i % 3) * .25, x = ((i * 283 + time * .008 * (1 + i % 2) - camX * .08) % (W + 200) + W + 200) % (W + 200) - 180;
        const y = ((i * 131 + camY * .12) % (H * .7) + H * .7) % (H * .7);
        c.globalAlpha = .75; c.drawImage(cloudSprite(), x, y, 170 * k, 80 * k);
      }
      c.globalAlpha = 1;
    }
    // чем выше поднялся, тем ниже уходит пейзаж
    const drop = Math.max(0, camY + 60);
    for (const [img, speed, down] of [[s.far, .12, Math.min(90, drop * .02)], [s.near, .26, Math.min(150, drop * .045)]]) {
      const x = -(((camX * speed) % W) + W) % W, y = H - 300 + 20 + down;
      c.drawImage(img, x, y); c.drawImage(img, x + W - 1, y);
    }
    // значки места
    c.globalAlpha = .5; c.textAlign = 'center'; c.fillStyle = '#000';
    for (let i = 0; i < 4; i++) {
      c.font = (30 + i % 3 * 12) + 'px Segoe UI Emoji';
      c.fillText(loc.deco[i % 3], (((i * 257 + 90 - camX * .38) % (W + 80)) + W + 80) % (W + 80) - 40, ((i * 191 + 40 + camY * .4) % (H + 140) + H + 140) % (H + 140) - 60);
    }
    c.globalAlpha = 1;
    if (th.bubbles) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc((i * 127 + Math.sin(time / 500 + i) * 12) % W, H - ((time * (.03 + i % 4 * .008) + i * 83) % (H + 20)), 3 + i % 4 * 2, 0, 7); c.stroke(); } }
    if (th.lava) { for (let i = 0; i < 18; i++) circle(c, (i * 173) % W, H - ((time * (.04 + i % 5 * .01) + i * 71) % (H * .8)), 1.5 + i % 3, 'rgba(255,170,60,.8)'); }
  }

  /* ---------- платформы ---------- */
  const sprites = new Map();
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))));
    return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
  }
  function sprite(name, brick, w, wz) {
    w = Math.round(w);
    const key = name + w + wz;
    let s = sprites.get(key);
    if (s) return s;
    const th = theme(name), [cv, c] = canvas((w + 8) * 2, 52 * 2), r = seeded(w * 31 + name.length);
    c.scale(2, 2); c.translate(4, 8);
    // каменный низ с опорами
    const g = c.createLinearGradient(0, 0, 0, 20); g.addColorStop(0, shade(brick, .22)); g.addColorStop(1, shade(brick, -.28));
    if (w < 900) for (const x of [12, w - 24]) poly(c, [[x - 3, 16], [x + 15, 16], [x + 9, 38], [x + 3, 38]], shade(brick, -.42));
    rrect(c, 0, 0, w, 20, 7); c.fillStyle = g; c.fill(); c.strokeStyle = INKC; c.lineWidth = 2.5; c.stroke();
    c.strokeStyle = shade(brick, -.35); c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(3, 12); c.lineTo(w - 3, 12);
    for (let x = 24; x < w - 8; x += 26) { c.moveTo(x, 7); c.lineTo(x, 12); c.moveTo(x - 13, 12); c.lineTo(x - 13, 18); }
    c.stroke();
    // верхушка: трава, снег, песок, глазурь... а в дождь грязь
    const cap = wz === 'snow' ? '#f4fbff' : wz === 'rain' ? '#7a5233' : th.cap;
    c.beginPath(); c.moveTo(-1, 5); c.arcTo(-1, -4, 8, -4, 7); c.lineTo(w - 8, -4); c.arcTo(w + 1, -4, w + 1, 5, 7); c.lineTo(w + 1, 5);
    for (let x = w; x > 0; x -= 11) { const d = th.drip || wz === 'snow' ? 4 + r() * 6 : 2 + r() * 4; c.quadraticCurveTo(x - 5, 5 + d, Math.max(-1, x - 11), 5); }
    c.closePath();
    if (th.glow) { c.shadowColor = cap; c.shadowBlur = 14; }
    c.fillStyle = cap; c.fill(); c.shadowBlur = 0; c.strokeStyle = INKC; c.lineWidth = 2; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.45)'; rrect(c, 6, -2, Math.max(4, w - 12), 2.5, 1.2); c.fill();
    if (['castle', 'forest', 'jungle', 'dino', 'mushroom'].includes(name) && !wz) {
      for (let x = 10; x < w - 8; x += 18 + r() * 22) {
        c.strokeStyle = shade(th.cap, -.25); c.lineWidth = 2; c.beginPath(); c.moveTo(x, -3); c.lineTo(x - 3, -8); c.moveTo(x, -3); c.lineTo(x + 1, -9); c.moveTo(x, -3); c.lineTo(x + 4, -7); c.stroke();
        if (r() < .22) circle(c, x + 9, -6, 2.5, ['#ff5f9e', '#ffd23f', '#fff'][r() * 3 | 0]);
      }
    }
    s = { cv, w: w + 8, h: 52 };
    if (sprites.size > 600) sprites.clear();
    sprites.set(key, s);
    return s;
  }
  // x, y: левый верхний угол поверхности
  function platform(c, name, brick, x, y, w, wz) {
    const s = sprite(name, brick, w, wz === 'snow' || wz === 'rain' ? wz : '');
    c.drawImage(s.cv, x - 4, y - 8, s.w, s.h);
  }

  /* ---------- существа и припасы ---------- */
  function shadow(c, x, y, w) { c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(x, y + 1, w || 15, 4, 0, 0, 7); c.fill(); }

  // x, y: точка опоры; face: куда ползёт
  function monster(c, x, y, face, time) {
    const hop = Math.abs(Math.sin(time / 190 + x / 50)), sq = 1 - (1 - hop) * .14;
    shadow(c, x, y, 17);
    c.save(); c.translate(x, y - hop * 4); c.scale(2 - sq, sq);
    c.lineWidth = 2.5; c.strokeStyle = INKC;
    for (const d of [-1, 1]) { c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(d * 6, -25); c.lineTo(d * 15, -35); c.lineTo(d * 13, -20); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(-17, 0); c.bezierCurveTo(-20, -36, 20, -36, 17, 0); c.quadraticCurveTo(11, -5, 6, 0); c.quadraticCurveTo(0, -5, -6, 0); c.quadraticCurveTo(-11, -5, -17, 0); c.closePath();
    c.fillStyle = '#9b5cf0'; c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(-7, -21, 4, 6, .5, 0, 7); c.fill();
    const blink = (time + x * 13) % 3200 < 130;
    for (const d of [-6, 6]) {
      if (blink) { c.beginPath(); c.moveTo(d - 4 + face * 2, -15); c.lineTo(d + 4 + face * 2, -15); c.stroke(); }
      else { circle(c, d + face * 2, -15, 5, '#fff'); circle(c, d + face * 3.5, -14.5, 2.4, INKC); }
    }
    c.beginPath(); c.moveTo(-10 + face * 2, -23); c.lineTo(-2 + face * 2, -20); c.moveTo(10 + face * 2, -23); c.lineTo(2 + face * 2, -20); c.stroke();
    c.fillStyle = INKC; c.beginPath(); c.moveTo(-6 + face * 2, -8); c.quadraticCurveTo(face * 2, -2, 6 + face * 2, -8); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-4 + face * 2, -8, 3, 2.5); c.fillRect(2 + face * 2, -8, 3, 2.5);
    c.restore();
  }

  const GLOW = { med: '255,90,110', ammo: '255,170,60', armor: '60,210,255', weapon: '255,225,70' };
  const glows = {};
  function glow(kind) {
    if (glows[kind]) return glows[kind];
    const [cv, c] = canvas(52, 52), g = c.createRadialGradient(26, 26, 4, 26, 26, 26);
    g.addColorStop(0, `rgba(${GLOW[kind]},.95)`); g.addColorStop(1, `rgba(${GLOW[kind]},0)`); c.fillStyle = g; c.fillRect(0, 0, 52, 52);
    return (glows[kind] = cv);
  }
  function crate(c, x, y, kind, icon, time) {
    const k = GLOW[kind] ? kind : 'weapon';
    c.drawImage(glow(k), x - 26, y - 26);
    c.fillStyle = 'rgba(255,255,255,.94)'; rrect(c, x - 14, y - 14, 28, 28, 9); c.fill();
    c.strokeStyle = `rgb(${GLOW[k]})`; c.lineWidth = 3; c.stroke();
    if (WART.ids.includes(kind)) WART.draw(c, kind, x, y, 30);
    else { c.textAlign = 'center'; c.font = '18px Segoe UI Emoji'; c.fillStyle = '#000'; c.fillText(icon, x, y + 6); }
    if ((time + x * 7) % 1800 < 300) { c.fillStyle = '#fff'; c.beginPath(); const sx = x + 11, sy = y - 12; c.moveTo(sx, sy - 6); c.lineTo(sx + 2, sy - 2); c.lineTo(sx + 6, sy); c.lineTo(sx + 2, sy + 2); c.lineTo(sx, sy + 6); c.lineTo(sx - 2, sy + 2); c.lineTo(sx - 6, sy); c.lineTo(sx - 2, sy - 2); c.fill(); }
  }

  // скруглённая полупрозрачная панель с цифрами
  function panel(c, x, y, w, h) {
    rrect(c, x, y, w, h, Math.min(11, h / 2)); c.fillStyle = 'rgba(24,16,58,.8)'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.5; c.stroke();
  }
  function bar(c, x, y, f, col) {
    f = Math.max(0, Math.min(1, f));
    rrect(c, x - 21, y, 42, 7, 3.5); c.fillStyle = INKC; c.fill();
    if (f > 0) { rrect(c, x - 20, y + 1, Math.max(5, 40 * f), 5, 2.5); c.fillStyle = col; c.fill(); }
  }

  /* ---------- дракон ---------- */
  // x, y: середина тела; d: { face: -1..1 (плавный разворот), tilt, flap (фаза крыльев), look (угол головы) }
  // attack: '' | 'fire' | 'bolt' | 'bomb' | 'dive'
  function dragon(c, x, y, d, time, attack, hell) {
    const SKIN = hell ? ['#c62828', '#8e1212', '#ffcc80', '#4a148c', '#6a1b9a'] : ['#2f9e57', '#1d6b3b', '#f3dc9b', '#7b1fa2', '#a43fc0'];
    const [body, dark, belly, wingFar, wingNear] = SKIN;
    const beat = Math.sin(d.flap), lag = Math.sin(d.flap - .9), diving = attack === 'dive';
    c.save(); c.translate(x, y - beat * 6);
    c.scale((d.face >= 0 ? 1 : -1) * Math.max(.18, Math.abs(d.face)) * 1.2, 1.2);
    c.rotate(-d.tilt); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INKC; c.lineWidth = 2.4;
    const fill = (col, draw) => { c.beginPath(); draw(); c.closePath(); c.fillStyle = col; c.fill(); c.stroke(); };
    // гибкая часть тела (шея, хвост): цепочка кругов от толстого к тонкому
    const limbChain = (pts, r0, r1, col) => {
      const at = u => { const [a0, a1, a2] = pts, v = 1 - u; return [v * v * a0[0] + 2 * v * u * a1[0] + u * u * a2[0], v * v * a0[1] + 2 * v * u * a1[1] + u * u * a2[1]]; };
      for (const [extra, color] of [[2.2, INKC], [0, col]]) for (let i = 0; i <= 14; i++) { const u = i / 14, [px, py] = at(u); circle(c, px, py, r0 + (r1 - r0) * u + extra, color); }
      return at;
    };
    // крыло с костями и перепонкой
    const wing = (rootX, col, phase) => {
      const w = diving ? -.15 : Math.sin(phase), elbow = [rootX - 26, -26 - w * 30], tip = [rootX - 74 + (diving ? -10 : w * 8), -22 - w * 62];
      const f1 = [rootX - 66, tip[1] + 34 + w * 10], f2 = [rootX - 46, tip[1] + 50 + w * 18], f3 = [rootX - 22, 6 + w * 4];
      fill(col, () => {
        c.moveTo(rootX + 6, -6); c.quadraticCurveTo(elbow[0] + 6, elbow[1] - 14, tip[0], tip[1]);
        c.quadraticCurveTo(f1[0] + 14, f1[1] - 14, f1[0], f1[1]); c.quadraticCurveTo(f2[0] + 8, f2[1] - 18, f2[0], f2[1]);
        c.quadraticCurveTo(f3[0] - 2, f3[1] - 20, f3[0], f3[1]); c.lineTo(rootX - 4, 6);
      });
      c.strokeStyle = 'rgba(30,10,45,.75)'; c.lineWidth = 3.2; c.beginPath();
      c.moveTo(rootX + 2, -4); c.quadraticCurveTo(elbow[0] + 4, elbow[1] - 6, tip[0], tip[1]);
      for (const f of [f1, f2, f3]) { c.moveTo(elbow[0], elbow[1]); c.lineTo(f[0], f[1]); }
      c.stroke(); c.strokeStyle = INKC; c.lineWidth = 2.4;
      fill('#fff3d6', () => { c.moveTo(elbow[0] - 2, elbow[1] - 6); c.lineTo(elbow[0] + 4, elbow[1] - 18); c.lineTo(elbow[0] + 7, elbow[1] - 5); });
    };
    wing(16, wingFar, d.flap + .35);
    // хвост волной
    const sway = Math.sin(time / 260) * 12;
    const tail = limbChain([[-26, 8], [-62, 24 + sway + lag * 6], [-100, 2 - sway]], 15, 3, dark);
    for (const u of [.2, .4, .6, .8]) { const [px, py] = tail(u); fill('#ffb300', () => { c.moveTo(px - 5, py - 9 + u * 6); c.lineTo(px - 2, py - 20 + u * 9); c.lineTo(px + 5, py - 9 + u * 6); }); }
    const [ex, ey] = tail(1);
    fill('#ff5252', () => { c.moveTo(ex + 6, ey); c.lineTo(ex - 14, ey - 13); c.lineTo(ex - 8, ey); c.lineTo(ex - 15, ey + 12); });
    // дальние лапы
    const leg = (lx, col) => {
      const k = diving ? 14 : lag * 3;
      limbChain([[lx, 14], [lx + 12, 30], [lx + 2 - (diving ? 14 : 0), 38 - k * .3]], 8, 4.5, col);
      const fx = lx + 2 - (diving ? 14 : 0), fy = 38 - k * .3;
      for (const t0 of [-4, 2, 8]) fill('#fff', () => { c.moveTo(fx + t0 - 2, fy + 2); c.lineTo(fx + t0 + 5, fy + 9); c.lineTo(fx + t0 + 3, fy); });
    };
    leg(-18, dark); leg(8, dark);
    // тело
    fill(body, () => c.ellipse(-2, 4, 36, 23 + Math.sin(time / 330), -.12, 0, 7));
    fill(belly, () => { c.moveTo(-24, 14); c.quadraticCurveTo(2, 34, 30, 6); c.quadraticCurveTo(8, 16, -24, 14); });
    c.strokeStyle = 'rgba(120,80,20,.55)'; c.lineWidth = 1.4; c.beginPath();
    for (let i = -14; i <= 22; i += 9) { c.moveTo(i, 15); c.lineTo(i + 3, 24 - Math.abs(i) * .15); }
    c.stroke(); c.strokeStyle = 'rgba(0,0,0,.28)';
    c.beginPath(); for (let r = 0; r < 3; r++) for (let i = -24 + r * 5; i < 18; i += 11) { c.moveTo(i + 4, -10 + r * 8); c.arc(i, -10 + r * 8, 4, 0, Math.PI); } c.stroke();
    c.strokeStyle = INKC; c.lineWidth = 2.4;
    for (const [sx, sy2] of [[-22, -14], [-9, -19], [5, -20]]) fill('#ffb300', () => { c.moveTo(sx - 6, sy2 + 3); c.lineTo(sx - 4, sy2 - 12); c.lineTo(sx + 6, sy2 + 1); });
    leg(-8, body);
    // шея тянется к цели, голова на её конце
    const stretch = attack && !diving ? 8 : 0, look = d.look + (diving ? .25 : 0);
    const hx = 52 + stretch + Math.cos(look) * 6, hy = -26 + Math.sin(look) * 34 + Math.sin(time / 380) * 3;
    limbChain([[18, -2], [34, hy - 6 + 18], [hx - 8, hy]], 14, 9, body);
    c.translate(hx, hy); c.rotate(look * .8);
    const open = attack && !diving ? 15 : diving ? 9 : 2 + Math.max(0, Math.sin(time / 520)) * 3;
    for (const dx of [-8, 4]) fill('#fff3d6', () => { c.moveTo(dx - 4, -11); c.quadraticCurveTo(dx - 12, -28, dx - 24, -29); c.quadraticCurveTo(dx - 4, -25, dx + 6, -12); });
    fill(dark, () => { c.moveTo(-6, 5); c.quadraticCurveTo(14, 9 + open, 31, 5 + open); c.quadraticCurveTo(12, 17 + open, -10, 11); });     // челюсть
    if (open > 6) {
      c.fillStyle = '#6d0f2b'; c.beginPath(); c.moveTo(-3, 5); c.lineTo(31, 3); c.lineTo(29, 4 + open); c.closePath(); c.fill();
      c.fillStyle = '#fff'; for (const k of [10, 19, 26]) { c.beginPath(); c.moveTo(k, 5 + open); c.lineTo(k + 2, open - 1); c.lineTo(k + 4, 5 + open); c.fill(); }
    }
    if (attack === 'fire') {
      const f = Math.sin(time / 35) * 4;
      circle(c, 40 + f, 6, 14 + f, 'rgba(255,120,0,.55)'); circle(c, 38, 7, 8, '#ff9800'); circle(c, 36, 7, 4, '#fff59d');
    }
    fill(body, () => { c.moveTo(-14, -5); c.quadraticCurveTo(-6, -21, 11, -14); c.quadraticCurveTo(22, -11, 30, -8); c.quadraticCurveTo(40, -3, 36, 4); c.quadraticCurveTo(20, 9, -8, 8); });
    c.fillStyle = '#fff'; for (const k of [9, 18, 27]) { c.beginPath(); c.moveTo(k, 5); c.lineTo(k + 2.5, 11); c.lineTo(k + 5, 4.5); c.fill(); }
    if (!attack && time % 3100 < 130) { c.beginPath(); c.moveTo(-1, -6); c.lineTo(11, -6); c.stroke(); }
    else {
      if (attack || hell) circle(c, 5, -6, 10, 'rgba(255,60,60,.35)');
      circle(c, 5, -6, 6, attack || hell ? '#ff1744' : '#ffe135'); c.fillStyle = INKC; c.beginPath(); c.ellipse(7, -6, 1.7, 4.6, 0, 0, 7); c.fill();
    }
    c.beginPath(); c.moveTo(-6, -17); c.lineTo(13, -10); c.stroke();
    circle(c, 31, -3, 1.8, INKC);
    for (let i = 0; i < 3; i++) { const u = (time / 900 + i / 3) % 1; circle(c, 36 + u * 22, -6 - u * 20, 2 + u * 5, `rgba(200,200,215,${.45 * (1 - u)})`); }   // дым из ноздрей
    c.rotate(-look * .8); c.translate(-hx, -hy);
    wing(2, wingNear, d.flap);
    c.restore();
  }

  return { background, platform, monster, crate, shadow, panel, bar, dragon };
})();
