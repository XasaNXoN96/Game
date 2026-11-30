'use strict';
// Свои рисунки всего оружия «Башни». Каждое нарисовано в квадрате 64×64, центр в (0,0), смотрит вправо.
const WART = (() => {
  const K = '#1b1b2e', STEEL = '#aeb9c6', DARK = '#47536b', WOOD = '#a8682f', GOLD = '#ffc928', RED = '#ee3b4d', GREEN = '#4caf50', BLUE = '#2f8bff', WHITE = '#fff';
  let c;
  const paint = col => { c.fillStyle = col; c.fill(); c.strokeStyle = K; c.lineWidth = 2.2; c.lineJoin = 'round'; c.stroke(); };
  function box(x, y, w, h, col, r = 2) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); paint(col);
  }
  const poly = (pts, col) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); paint(col); };
  const circle = (x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, 7); paint(col); };
  const oval = (x, y, rx, ry, col, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, 7); paint(col); };
  const dot = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  // линия с тёмной обводкой
  function line(pts, col, w) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [s, lw] of [[K, w + 3.5], [col, w]]) { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
  }
  function stroke(col, w, draw) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); draw(); c.stroke(); }
  const grip = (x, y, col = WOOD) => poly([[x, y], [x + 10, y], [x + 6, y + 18], [x - 5, y + 18]], col);
  const flame = (x, y, s) => { c.beginPath(); c.moveTo(x, y - 12 * s); c.quadraticCurveTo(x + 10 * s, y - 1 * s, x, y + 6 * s); c.quadraticCurveTo(x - 10 * s, y - 1 * s, x, y - 12 * s); paint('#ff6d00'); dot(x, y + s, 3 * s, '#ffe135'); };
  const star = (x, y, R, r, n, col) => { const pts = []; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, d = i % 2 ? r : R; pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); } poly(pts, col); };
  const ball = (x, y, r, col) => { circle(x, y, r, col); dot(x - r * .35, y - r * .35, r * .22, 'rgba(255,255,255,.75)'); };
  const fuse = (x, y) => { stroke(WOOD, 2.5, () => { c.moveTo(x, y); c.quadraticCurveTo(x + 2, y - 10, x + 10, y - 9); }); star(x + 11, y - 9, 6, 2.5, 5, GOLD); };
  // большая труба на плече
  function tube(col, big) {
    const h = big ? 22 : 16;
    box(-27, -h / 2 - 4, 46, h, col, 5); box(-31, -h / 2 - 6, 8, h + 4, DARK); box(14, -h / 2 - 6, 9, h + 4, DARK);
    grip(-8, h / 2 - 4, DARK); box(-12, -h / 2 - 10, 10, 6, DARK);
  }

  const DRAW = {
    pistol() { grip(-14, 0, DARK); box(-18, -12, 40, 13, STEEL, 3); box(18, -9, 8, 7, DARK); box(-14, -16, 4, 5, DARK); stroke(K, 2, () => c.arc(-1, 2, 6, 0, Math.PI)); dot(-9, -6, 1.8, K); },
    sword() { c.rotate(-Math.PI / 4); poly([[-8, -5], [22, -5], [31, 0], [22, 5], [-8, 5]], '#e8f1fa'); stroke(STEEL, 2, () => { c.moveTo(-6, 0); c.lineTo(22, 0); }); box(-13, -12, 6, 24, GOLD); box(-26, -4, 13, 8, WOOD); circle(-28, 0, 4.5, GOLD); },
    revolver() { c.beginPath(); c.moveTo(-14, -2); c.quadraticCurveTo(-12, 12, -22, 20); c.lineTo(-10, 22); c.quadraticCurveTo(-2, 12, -2, 2); c.closePath(); paint(WOOD); box(-16, -12, 22, 15, DARK, 4); box(4, -11, 25, 7, STEEL); box(4, -4, 18, 4, DARK); oval(-6, -5, 8, 8, STEEL); dot(-9, -8, 1.8, K); dot(-3, -8, 1.8, K); dot(-6, -2, 1.8, K); box(-18, -17, 6, 6, DARK); box(25, -15, 3, 5, DARK); },
    smg() { grip(-6, 0, DARK); box(4, 0, 8, 20, K); box(-20, -11, 36, 13, DARK, 3); box(16, -8, 12, 6, STEEL); line([[-20, -8], [-28, -8], [-28, 6]], STEEL, 3); box(-10, -16, 14, 5, STEEL); },
    rifle() { poly([[-31, -6], [-17, -8], [-17, 3], [-31, 11]], WOOD); box(-18, -9, 28, 11, DARK); box(9, -8, 13, 8, WOOD); box(21, -6, 11, 4, STEEL); c.beginPath(); c.moveTo(-1, 2); c.lineTo(8, 2); c.quadraticCurveTo(10, 14, 17, 18); c.lineTo(8, 22); c.quadraticCurveTo(0, 14, -1, 2); paint('#c8641e'); grip(-14, 2, DARK); box(25, -12, 3, 6, DARK); box(-12, -13, 8, 4, DARK); },
    minigun() { for (const y of [-11, -4, 3]) box(-2, y, 32, 5, STEEL); box(25, -13, 5, 23, DARK); box(8, -13, 4, 23, DARK); box(-26, -14, 26, 25, DARK, 6); line([[-22, -14], [-18, -22], [-4, -22], [-2, -14]], STEEL, 3); box(-22, 11, 16, 11, '#7a8a3a', 3); for (let i = 0; i < 3; i++) box(-19 + i * 5, 8, 3, 6, GOLD, 1); dot(-13, -1, 3.5, RED); },
    shotgun() { poly([[-31, -3], [-14, -8], [-14, 4], [-29, 15]], WOOD); box(-15, -10, 14, 14, DARK, 3); box(-2, -10, 33, 5, STEEL); box(-2, -4, 33, 5, STEEL); box(3, 1, 16, 8, '#c8641e', 3); for (const x of [7, 11, 15]) stroke(K, 1.2, () => { c.moveTo(x, 2); c.lineTo(x, 8); }); stroke(K, 2, () => c.arc(-8, 5, 5, 0, Math.PI)); },
    sniper() { poly([[-32, -2], [-15, -5], [-15, 5], [-30, 13]], '#5d6b3a'); box(-16, -4, 28, 9, '#5d6b3a'); box(12, -2, 21, 4, STEEL); box(29, -4, 4, 8, DARK); box(-13, -17, 24, 8, DARK, 3); box(-16, -18, 5, 10, DARK); box(10, -18, 5, 10, DARK); dot(13, -13, 2.5, '#7df9ff'); box(-6, -9, 4, 6, STEEL); grip(-12, 5, DARK); line([[6, 5], [2, 20]], STEEL, 2); line([[8, 5], [14, 20]], STEEL, 2); },
    laser() { grip(-14, 1, '#e8f1fa'); c.beginPath(); c.moveTo(-22, -10); c.quadraticCurveTo(0, -20, 16, -8); c.lineTo(16, 1); c.lineTo(-22, 3); c.closePath(); paint('#e8f1fa'); for (const x of [-12, -4, 4]) box(x, -12, 4, 12, RED); box(16, -7, 7, 7, DARK); circle(26, -3.5, 4.5, '#ff3b6b'); stroke('#ff3b6b', 2.5, () => { c.moveTo(29, -10); c.lineTo(32, -14); c.moveTo(29, 3); c.lineTo(32, 7); }); },
    plasma() { grip(-14, 2, DARK); box(-22, -10, 28, 14, '#7e57c2', 6); line([[4, -8], [18, -14]], STEEL, 4); line([[4, 3], [18, 9]], STEEL, 4); const g = c.createRadialGradient(18, -3, 2, 18, -3, 13); g.addColorStop(0, '#fff'); g.addColorStop(.5, '#c58bff'); g.addColorStop(1, '#7b2fd6'); circle(18, -3, 11, g); circle(-10, -3, 4, '#7df9ff'); },
    bazooka() { c.rotate(-.2); tube('#5d7a3a'); poly([[22, -13], [28, -12], [33, -4], [28, 4], [22, 5]], RED); stroke(GOLD, 2, () => { c.moveTo(0, -11); c.lineTo(0, 3); }); },
    grenade() { oval(-2, 6, 17, 20, '#4c7a34'); stroke('#2f5320', 2, () => { c.moveTo(-17, 1); c.lineTo(13, 1); c.moveTo(-17, 13); c.lineTo(13, 13); c.moveTo(-8, -11); c.lineTo(-8, 23); c.moveTo(4, -11); c.lineTo(4, 23); }); box(-10, -21, 15, 9, STEEL); line([[3, -18], [17, -15], [18, 0]], STEEL, 4); stroke(GOLD, 3, () => c.arc(-14, -19, 6, 0, 7)); dot(-9, -3, 3, 'rgba(255,255,255,.4)'); },
    icenade() { ball(-2, 5, 18, '#8fe4ff'); box(-10, -21, 15, 9, STEEL); line([[3, -18], [17, -13], [18, -2]], STEEL, 4); stroke(WHITE, 2.5, () => { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; c.moveTo(-2 - Math.cos(a) * 12, 5 - Math.sin(a) * 12); c.lineTo(-2 + Math.cos(a) * 12, 5 + Math.sin(a) * 12); } }); },
    molotov() { box(-13, -4, 24, 30, '#3f9b5a', 6); box(-6, -17, 10, 15, '#3f9b5a'); box(-12, 5, 22, 11, '#ffe7b0'); poly([[-6, -17], [4, -17], [8, -11], [2, -12], [-1, -9]], '#e8e0d0'); flame(1, -22, 1.1); stroke('rgba(255,255,255,.55)', 3, () => { c.moveTo(-8, 1); c.lineTo(-8, 22); }); },
    mine() { oval(0, 12, 28, 10, DARK); c.beginPath(); c.ellipse(0, 9, 22, 17, 0, Math.PI, 0); c.closePath(); paint('#5a6478'); box(-5, -13, 10, 8, STEEL); ball(0, -15, 6, RED); for (const x of [-15, 0, 15]) dot(x, 13, 2.2, GOLD); line([[-18, 0], [-24, -8]], STEEL, 3); line([[18, 0], [24, -8]], STEEL, 3); },
    flame() { box(-27, -12, 16, 30, RED, 8); box(-23, -18, 8, 7, STEEL); line([[-19, 18], [-12, 24], [-2, 14], [-2, 3]], K, 2); box(-8, -6, 20, 9, DARK); grip(-3, 2, DARK); box(11, -8, 7, 13, STEEL); flame(27, -2, 1.1); c.save(); c.translate(21, -2); c.rotate(Math.PI / 2); flame(0, -2, .8); c.restore(); },
    water() { grip(-14, 2, '#ff9f1c'); box(-20, -8, 34, 12, '#2fd65a', 5); box(13, -6, 12, 8, '#ff9f1c'); ball(-6, -16, 11, '#5ac8ff'); box(-10, -30, 8, 6, '#ff9f1c'); for (const [x, y, r] of [[29, -4, 3], [31, 6, 2.2], [24, 10, 1.8]]) circle(x, y, r, BLUE); },
    snowball() { ball(-9, 8, 15, '#f4fbff'); ball(12, 9, 13, '#e3f4ff'); ball(2, -9, 14, WHITE); stroke('#9fd8ff', 2, () => { c.moveTo(-28, -14); c.lineTo(-18, -12); c.moveTo(-29, -4); c.lineTo(-21, -3); }); },
    bow() { c.rotate(-Math.PI / 4); stroke(K, 8.5, () => c.arc(-8, 0, 28, -1.25, 1.25)); stroke(WOOD, 5, () => c.arc(-8, 0, 28, -1.25, 1.25)); stroke(K, 1.5, () => { c.moveTo(1, -27); c.lineTo(-14, 0); c.lineTo(1, 27); }); line([[-14, 0], [27, 0]], '#d7ccc8', 2.5); poly([[32, 0], [22, -6], [22, 6]], STEEL); poly([[-14, 0], [-22, -7], [-18, 0], [-22, 7]], RED); },
    boomerang() { c.beginPath(); c.moveTo(-22, -22); c.quadraticCurveTo(2, -20, 12, -4); c.quadraticCurveTo(22, 10, 24, 24); c.lineTo(11, 25); c.quadraticCurveTo(6, 8, -3, -2); c.quadraticCurveTo(-12, -11, -25, -9); c.closePath(); paint('#d6953f'); line([[-17, -20], [-18, -11]], WHITE, 2.5); line([[13, 17], [22, 16]], WHITE, 2.5); line([[-3, -11], [4, -5]], RED, 3); },
    hammer() { c.rotate(-Math.PI / 5); box(-26, -4, 40, 8, WOOD, 3); box(-28, -5, 12, 10, RED); box(8, -19, 22, 38, STEEL, 4); box(8, -19, 22, 8, DARK, 4); box(8, 11, 22, 8, DARK, 4); },
    twin() { for (const [dx, dy, col] of [[3, -10, GOLD], [-5, 9, STEEL]]) { c.save(); c.translate(dx, dy); grip(-15, -1, WOOD); box(-18, -10, 36, 11, col, 3); box(17, -8, 7, 6, DARK); box(-14, -14, 4, 5, DARK); c.restore(); } },
    nail() { grip(-14, 2, DARK); box(-22, -12, 32, 16, '#ffb300', 5); box(9, -8, 9, 9, DARK); box(-6, 3, 9, 17, STEEL); line([[19, -4], [29, -4]], STEEL, 2.5); box(28, -9, 4, 10, STEEL, 1); poly([[-14, -9], [-4, -9], [-9, 0]], K); },
    rainbow() { grip(-14, 2, '#7e57c2'); box(-20, -9, 28, 13, WHITE, 5); poly([[8, -10], [18, -14], [18, 8], [8, 4]], '#7e57c2'); ['#ff3b5c', '#ff9f1c', '#ffe135', '#2fd65a', '#2f8bff', '#a855f7'].forEach((col, i) => { c.fillStyle = col; c.fillRect(19, -15 + i * 4, 13, 4); }); for (let i = 0; i < 3; i++) dot(-13 + i * 8, -3, 2.8, ['#ff3b5c', '#2fd65a', '#2f8bff'][i]); },
    lightning() { poly([[2, -30], [-18, 4], [-4, 4], [-10, 30], [20, -8], [5, -8], [16, -30]], '#ffe135'); stroke(WHITE, 2.5, () => { c.moveTo(4, -25); c.lineTo(-10, 0); }); stroke('#4fd8ff', 3, () => { c.moveTo(-26, -14); c.lineTo(-18, -10); c.moveTo(22, 12); c.lineTo(30, 18); c.moveTo(18, 20); c.lineTo(20, 28); }); },
    tomato() { ball(0, 4, 22, '#ee3b30'); star(0, -17, 13, 4, 5, GREEN); line([[0, -19], [3, -28]], GREEN, 3); stroke('#b71c1c', 2, () => { c.moveTo(-3, -12); c.quadraticCurveTo(-14, 0, -10, 18); }); },
    banana() { c.beginPath(); c.moveTo(-26, -8); c.quadraticCurveTo(-8, 22, 25, -16); c.quadraticCurveTo(28, 16, 2, 22); c.quadraticCurveTo(-22, 22, -26, -8); paint('#ffe135'); box(23, -23, 6, 9, WOOD); dot(-24, -6, 3, WOOD); stroke('#e0a800', 2, () => { c.moveTo(-18, 5); c.quadraticCurveTo(0, 22, 19, 1); }); },
    pumpkin() { for (const [x, rx] of [[-13, 13], [13, 13], [0, 15]]) oval(x, 5, rx, 20, '#ff7a18'); box(-4, -22, 8, 10, GREEN); poly([[-12, -2], [-6, -9], [-2, -1]], '#ffe135'); poly([[2, -1], [8, -9], [13, -2]], '#ffe135'); poly([[-13, 9], [-7, 12], [-2, 9], [3, 13], [8, 9], [14, 9], [7, 18], [-5, 18]], '#ffe135'); },
    cluster() { c.rotate(.2); for (const x of [-18, -6, 6]) { box(x, -12, 12, 34, RED, 3); box(x, -4, 12, 6, GOLD, 1); } box(-20, 11, 40, 6, DARK); fuse(-1, -12); },
    megazooka() { c.rotate(-.2); tube('#37474f', true); poly([[22, -17], [28, -16], [35, -4], [28, 8], [22, 9]], '#ff3d00'); for (const x of [-18, -9]) poly([[x, -15], [x + 6, -15], [x - 2, 7], [x - 8, 7]], GOLD); star(5, -4, 8, 3.5, 5, RED); },
    spear() { c.rotate(-Math.PI / 4); box(-33, -3, 52, 6, WOOD, 2); poly([[14, -3], [18, -12], [36, 0], [18, 12], [14, 3]], GOLD); box(10, -6, 6, 12, RED); line([[-28, -4], [-34, -12]], RED, 2.5); line([[-28, 4], [-34, 12]], RED, 2.5); },
    dart() { circle(-4, 4, 23, RED); circle(-4, 4, 16, WHITE); circle(-4, 4, 9, RED); circle(-4, 4, 3, WHITE); line([[-4, 4], [18, -18]], STEEL, 3); poly([[16, -16], [18, -30], [24, -22]], BLUE); poly([[16, -16], [30, -18], [22, -23]], BLUE); },
    crossbow() { poly([[-31, 1], [-16, -4], [-16, 6], [-29, 14]], WOOD); box(-18, -4, 40, 9, WOOD); line([[10, -25], [20, -14], [23, 0], [20, 14], [10, 25]], DARK, 5); stroke(K, 1.6, () => { c.moveTo(10, -25); c.lineTo(-8, 0); c.lineTo(10, 25); }); line([[-8, 0], [28, 0]], '#d7ccc8', 2); poly([[33, 0], [25, -5], [25, 5]], STEEL); stroke(K, 2, () => c.arc(-9, 7, 5, 0, Math.PI)); },
    bubble() { grip(-20, 6, '#ff4fa3'); box(-27, -2, 24, 12, '#4fc3f7', 5); stroke(K, 7, () => c.arc(4, 4, 8, 0, 7)); stroke('#ff4fa3', 4, () => c.arc(4, 4, 8, 0, 7)); for (const [x, y, r] of [[18, -9, 11], [6, -20, 7], [26, 10, 6], [26, -25, 4]]) { circle(x, y, r, 'rgba(180,230,255,.7)'); dot(x - r * .35, y - r * .35, r * .25, WHITE); } },
    egg() { for (const [x, y, k] of [[-10, 4, 1], [13, 9, .75]]) { c.save(); c.translate(x, y); c.scale(k, k); c.beginPath(); c.moveTo(0, -24); c.bezierCurveTo(14, -24, 20, 20, 0, 20); c.bezierCurveTo(-20, 20, -14, -24, 0, -24); paint('#fff3d6'); dot(-5, -10, 3.5, WHITE); c.restore(); } stroke(K, 2, () => { c.moveTo(-23, 3); c.lineTo(-17, -2); c.lineTo(-11, 4); c.lineTo(-5, -2); c.lineTo(2, 3); }); },
    carrot() { c.rotate(-.5); poly([[-14, -13], [32, 0], [-14, 13]], '#ff8f00'); oval(-14, 0, 6, 13, '#ff8f00'); stroke('#c25e00', 2, () => { c.moveTo(-6, -9); c.lineTo(-3, -2); c.moveTo(6, 6); c.lineTo(8, 0); c.moveTo(16, -4); c.lineTo(18, 0); }); for (const a of [-.6, 0, .6]) oval(-25 - Math.cos(a) * 3, Math.sin(a) * 12, 10, 4, GREEN, -a); },
    fish() { poly([[-16, 0], [-31, -15], [-27, 0], [-31, 15]], '#2f9fd8'); poly([[-4, -13], [8, -24], [10, -12]], '#2f9fd8'); oval(3, 0, 23, 15, '#4fc3f7'); circle(15, -4, 5, WHITE); dot(16.5, -4, 2.4, K); stroke(K, 2, () => { c.moveTo(26, 4); c.quadraticCurveTo(21, 6, 18, 3); }); stroke('#1f78a8', 2, () => { c.arc(2, 0, 9, -1, 1); c.moveTo(-2, -7); c.arc(-7, 0, 8, -1, 1); }); },
    star() { star(-5, 3, 24, 8, 4, STEEL); circle(-5, 3, 5, DARK); c.save(); c.translate(18, -17); c.rotate(.7); star(0, 0, 13, 4.5, 4, '#e8f1fa'); dot(0, 0, 2.5, K); c.restore(); },
    icecream() { poly([[-14, 2], [14, 2], [0, 30]], '#e0a458'); stroke('#a86f2a', 1.5, () => { c.moveTo(-9, 6); c.lineTo(6, 18); c.moveTo(9, 6); c.lineTo(-6, 18); c.moveTo(-2, 5); c.lineTo(8, 12); c.moveTo(2, 5); c.lineTo(-8, 12); }); ball(-8, -4, 11, '#f48fb1'); ball(9, -4, 11, '#a5d6a7'); ball(0, -15, 11, '#fff3d6'); ball(3, -27, 4.5, RED); },
    cannon() { c.save(); c.translate(0, -3); c.rotate(-.35); box(-20, -11, 44, 22, '#37474f', 10); box(21, -13, 8, 26, K); box(-6, -12, 5, 24, DARK); circle(-23, 0, 5, DARK); c.restore(); circle(-8, 14, 15, WOOD); circle(-8, 14, 4, GOLD); stroke(K, 2, () => { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.moveTo(-8 + Math.cos(a) * 4, 14 + Math.sin(a) * 4); c.lineTo(-8 + Math.cos(a) * 14, 14 + Math.sin(a) * 14); } }); },
    disc() { circle(0, 0, 26, '#cfe8f7'); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 25, -1.2, -.4); c.closePath(); c.fillStyle = 'rgba(255,120,200,.55)'; c.fill(); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 25, 1.9, 2.7); c.closePath(); c.fillStyle = 'rgba(80,220,150,.55)'; c.fill(); circle(0, 0, 9, '#e8f1fa'); circle(0, 0, 4, DARK); },
    sonic() { grip(-20, 4, DARK); box(-27, -8, 14, 16, DARK, 4); poly([[-14, -7], [6, -22], [6, 22], [-14, 7]], RED); oval(6, 0, 5, 22, WHITE); for (const r of [9, 16, 23]) stroke('#a855f7', 3.5, () => c.arc(8, 0, r, -.7, .7)); },
    fireworks() { c.rotate(.5); line([[0, 8], [0, 31]], WOOD, 3); box(-9, -14, 18, 28, BLUE, 3); poly([[-11, -14], [0, -30], [11, -14]], RED); box(-9, -5, 18, 7, GOLD, 1); c.rotate(-.5); for (const [x, y, r, col] of [[-21, -17, 8, GOLD], [20, 8, 7, '#ff4081'], [-20, 13, 5, '#7df9ff']]) star(x, y, r, r * .35, 6, col); }
  };

  const cache = {}, urls = {};
  function sprite(id) {
    if (cache[id]) return cache[id];
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    c = cv.getContext('2d'); c.translate(64, 64); c.scale(1.85, 1.85);
    (DRAW[id] || DRAW.pistol)();
    return (cache[id] = cv);
  }
  const url = id => urls[id] || (urls[id] = sprite(id).toDataURL());
  return {
    ids: Object.keys(DRAW), sprite,
    // для кнопок и карточек
    img: id => `<img class="wimg" alt="" src="${url(id)}">`,
    // на игровом поле: size — сторона квадрата
    draw: (ctx, id, x, y, size) => ctx.drawImage(sprite(id), x - size / 2, y - size / 2, size, size)
  };
})();
