'use strict';
/* Звуки: синтезируются в браузере (без файлов), мягкие и без щелчков */
let sfxOut = null, sfxNoise = null;
const sfxLast = {};
function sfxCtx() {
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === 'suspended') AC.resume();
  if (!sfxOut) {
    const comp = AC.createDynamicsCompressor();          // чтобы много выстрелов не «хрипело»
    comp.threshold.value = -18; comp.ratio.value = 6;
    sfxOut = AC.createGain(); sfxOut.gain.value = .8;
    sfxOut.connect(comp); comp.connect(AC.destination);
    sfxNoise = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
    const d = sfxNoise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return AC;
}
// огибающая: плавное начало и затухание
function envelope(g, t, vol, attack, dur) {
  g.gain.setValueAtTime(.0001, t);
  g.gain.linearRampToValueAtTime(Math.max(.0002, vol), t + attack);
  g.gain.exponentialRampToValueAtTime(.0001, t + dur);
}
function tone(f0, f1, dur, vol, type, delay) {
  const t = AC.currentTime + (delay || 0), o = AC.createOscillator(), g = AC.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  envelope(g, t, vol, .006, dur);
  o.connect(g); g.connect(sfxOut); o.start(t); o.stop(t + dur + .02);
}
// шум через фильтр: выстрелы, взрывы, свист
function noise(f0, f1, dur, vol, kind, delay, attack) {
  const t = AC.currentTime + (delay || 0), s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = sfxNoise; f.type = kind || 'lowpass';
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
  envelope(g, t, vol, attack || .002, dur);
  s.connect(f); f.connect(g); g.connect(sfxOut); s.start(t, Math.random()); s.stop(t + dur + .02);
}
// eslint: список звуков
const SFX = {
  pistol: v => { noise(5000, 500, .13, .5 * v); tone(260, 60, .09, .35 * v, 'triangle'); },
  rifle: v => { noise(4200, 600, .09, .45 * v); tone(190, 55, .07, .35 * v, 'triangle'); },
  shotgun: v => { noise(3000, 200, .28, .8 * v); tone(140, 40, .2, .5 * v, 'triangle'); noise(1800, 900, .06, .25 * v, 'bandpass', .32); },
  sniper: v => { noise(7000, 300, .4, .8 * v); tone(220, 35, .3, .55 * v, 'triangle'); noise(900, 200, .5, .15 * v, 'lowpass', .12); },
  laser: v => { tone(1800, 220, .16, .22 * v, 'sawtooth'); tone(2400, 500, .12, .12 * v, 'sine'); },
  zap: v => { noise(6000, 2500, .18, .35 * v, 'bandpass'); tone(900, 80, .2, .18 * v, 'sawtooth'); },
  rocket: v => { noise(400, 2600, .45, .5 * v, 'bandpass', 0, .05); tone(120, 60, .3, .3 * v, 'triangle'); },
  throw: v => { noise(500, 1800, .18, .22 * v, 'bandpass', 0, .04); },
  swing: v => { noise(700, 2600, .14, .3 * v, 'bandpass', 0, .05); },
  splash: v => { noise(2400, 900, .1, .22 * v, 'bandpass'); },
  flame: v => { noise(900, 500, .16, .22 * v, 'lowpass', 0, .04); },
  boom: v => { noise(1400, 50, .8, 1 * v); tone(110, 28, .6, .8 * v, 'sine'); noise(5000, 800, .08, .4 * v, 'highpass'); },
  nuke: v => { noise(900, 30, 2.8, 1.1 * v, 'lowpass', 0, .02); tone(80, 20, 2.4, 1 * v, 'sine'); noise(6000, 300, .5, .6 * v); },
  siren: v => { for (let i = 0; i < 3; i++) { tone(380, 760, .45, .22 * v, 'triangle', i * .9); tone(760, 380, .45, .22 * v, 'triangle', i * .9 + .45); } },
  plane: v => { noise(300, 900, 1.8, .45 * v, 'bandpass', 0, .7); tone(95, 140, 1.8, .2 * v, 'sawtooth'); },
  whistle: v => { tone(1900, 500, .9, .14 * v, 'sine'); tone(1600, 420, .9, .1 * v, 'sine', .25); },
  jump: v => { tone(260, 520, .13, .22 * v, 'sine'); },
  double: v => { tone(420, 880, .14, .22 * v, 'sine'); noise(1500, 3500, .1, .1 * v, 'bandpass'); },
  land: v => { noise(600, 120, .09, .3 * v); },
  tramp: v => { tone(150, 620, .3, .35 * v, 'sine'); tone(300, 1240, .25, .12 * v, 'triangle'); },
  pickup: v => { tone(660, 660, .09, .22 * v, 'triangle'); tone(990, 990, .14, .22 * v, 'triangle', .07); },
  reload: v => { noise(3500, 2500, .04, .4 * v, 'bandpass'); noise(2200, 1500, .06, .5 * v, 'bandpass', .11); },
  armor: v => { tone(520, 520, .12, .25 * v, 'triangle'); tone(780, 780, .12, .25 * v, 'triangle', .08); tone(1040, 1040, .22, .25 * v, 'triangle', .16); },
  clang: v => { tone(1250, 1180, .22, .28 * v, 'triangle'); tone(1870, 1790, .16, .14 * v, 'sine'); noise(4000, 3000, .04, .25 * v, 'bandpass'); },
  hit: v => { noise(1600, 200, .08, .4 * v); },
  hurt: v => { tone(300, 110, .22, .35 * v, 'triangle'); noise(900, 200, .1, .25 * v); },
  save: v => { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .2, .22 * v, 'triangle', i * .09)); },
  empty: v => { noise(2500, 2000, .03, .3 * v, 'bandpass'); },
  thunder: v => { noise(2500, 200, .25, .55 * v); noise(500, 40, 2.2, .8 * v, 'lowpass', .15, .08); tone(70, 28, 1.8, .45 * v, 'sine', .2); }
};
// непрерывный фон погоды: настоящие капли дождя и мягкий ветер вместо шипения
let amb = null;
const loops = {};
function rainLoop() {                       // тысячи отдельных капель и очень тихая подложка
  if (loops.rain) return loops.rain;
  const rate = AC.sampleRate, n = rate * 6, buf = AC.createBuffer(2, n, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let low = 0, low2 = 0;
    for (let i = 0; i < n; i++) { low += (Math.random() * 2 - 1 - low) * .22; low2 += (low - low2) * .3; d[i] = low2 * .09; }
    for (let k = 0; k < 2600; k++) {
      const start = Math.random() * n | 0, freq = 700 + Math.random() * Math.random() * 3600;
      const len = rate * (.003 + Math.random() * .012) | 0, amp = .015 + Math.pow(Math.random(), 5) * .22;
      for (let i = 0; i < len; i++) {
        const t = i / rate;
        d[(start + i) % n] += Math.sin(2 * Math.PI * freq * t * (1 + i / len * .35)) * Math.exp(-i / len * 5) * amp * Math.min(1, i / 24);
      }
    }
  }
  return loops.rain = buf;
}
function windLoop() {                       // низкий «коричневый» шум с плавными порывами
  if (loops.wind) return loops.wind;
  const rate = AC.sampleRate, n = rate * 8, fade = rate, buf = AC.createBuffer(2, n, rate);
  for (let ch = 0; ch < 2; ch++) {
    const raw = new Float32Array(n + fade), d = buf.getChannelData(ch);
    let v = 0, peak = .001;
    for (let i = 0; i < raw.length; i++) { v = (v + (Math.random() * 2 - 1) * .02) * .996; raw[i] = v; peak = Math.max(peak, Math.abs(v)); }
    for (let i = 0; i < n; i++) {
      const x = i < fade ? raw[i] * (i / fade) + raw[n + i] * (1 - i / fade) : raw[i];   // без щелчка на стыке
      const swell = .65 + .25 * Math.sin(2 * Math.PI * i / n * 2 + ch) + .1 * Math.sin(2 * Math.PI * i / n * 5);
      d[i] = x / peak * swell * .8;
    }
  }
  return loops.wind = buf;
}
function stopAmbient() {
  if (!amb) return;
  const old = amb; amb = null;
  old.out.gain.setTargetAtTime(0, AC.currentTime, .12);
  setTimeout(() => old.sources.forEach(s => { try { s.stop(); } catch { } }), 600);
}
function ambient(kind, level) {
  try {
    if (muted || !kind) { stopAmbient(); return; }
    sfxCtx();
    if (!amb || amb.kind !== kind) {
      stopAmbient();
      const out = AC.createGain(); out.gain.value = 0; out.connect(sfxOut);
      const layer = (buffer, type, freq, q, gain) => {
        const src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
        src.buffer = buffer; src.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = gain;
        src.connect(f); f.connect(g); g.connect(out); src.start(0, Math.random() * buffer.duration);
        return { src, f, g };
      };
      const layers = kind === 'rain'
        ? [layer(rainLoop(), 'lowpass', 5200, .4, 1)]
        : [layer(windLoop(), 'lowpass', kind === 'snow' ? 320 : 420, .6, 1), layer(windLoop(), 'bandpass', 650, 9, kind === 'snow' ? .5 : 1.1)];   // гул и свист
      amb = { kind, out, layers, sources: layers.map(l => l.src) };
    }
    const now = AC.currentTime;
    if (kind === 'rain') amb.out.gain.setTargetAtTime(.45, now, .3);
    else {
      amb.out.gain.setTargetAtTime((kind === 'snow' ? .16 : .22) + level * .2, now, .35);
      amb.layers[0].f.frequency.setTargetAtTime((kind === 'snow' ? 240 : 300) + level * 420, now, .4);
      amb.layers[1].f.frequency.setTargetAtTime(520 + level * 420, now, .6);
    }
  } catch { }
}
function sfx(name, vol) {
  if (muted || !SFX[name]) return;
  try {
    sfxCtx();
    const now = AC.currentTime;
    if (now - (sfxLast[name] || -1) < .045) return;       // не накладывать одинаковые слишком часто
    sfxLast[name] = now;
    SFX[name](vol === undefined ? 1 : vol);
  } catch { }
}
// какой звук у какого оружия
function shotSound(w) {
  if (w.melee) return 'swing';
  if (['laser', 'disc'].includes(w.id)) return 'laser';
  if (['lightning', 'plasma', 'rainbow', 'sonic'].includes(w.id)) return 'zap';
  if (['bazooka', 'megazooka', 'fireworks'].includes(w.id)) return 'rocket';
  if (['shotgun', 'cannon', 'pumpkin'].includes(w.id)) return 'shotgun';
  if (w.id === 'sniper') return 'sniper';
  if (['smg', 'rifle', 'minigun', 'twin', 'nail'].includes(w.id)) return 'rifle';
  if (['pistol', 'revolver'].includes(w.id)) return 'pistol';
  if (['water', 'bubble', 'egg', 'tomato', 'fish', 'icecream'].includes(w.id)) return 'splash';
  if (w.id === 'flame') return 'flame';
  return 'throw';
}
// остальные игры: тот же простой писк, но мягкий и без щелчков
beep = function (f, d, type, v) {
  if (muted) return;
  try {
    sfxCtx();
    f = f || 600; d = d || .06; v = v === undefined ? .04 : v;
    const buzz = type === 'sawtooth';
    tone(f, buzz ? f * .7 : f, d + .05, v * (buzz ? 2.6 : 3.2), buzz ? 'triangle' : 'sine');
  } catch { }
};
