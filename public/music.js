'use strict';
/* Фоновая музыка: играется синтезатором в браузере, файлов нет. Включается кнопкой 🎵 (по умолчанию выключена),
   у каждой игры своё настроение. Звук игры (кнопка 🔊) выключает и музыку. */
(() => {
  const KEY = 'music';
  let on = false;
  try { on = localStorage.getItem(KEY) === '1'; } catch { }
  const MOODS = {
    tower: { bpm: 112, root: 57, scale: [0, 3, 5, 7, 10], chords: [[0, 7], [-4, 3], [-2, 5], [-7, 0]], wave: 'triangle', arp: 2 },       // приключение, минор
    plants: { bpm: 100, root: 60, scale: [0, 2, 4, 7, 9], chords: [[0, 7], [-3, 4], [-5, 2], [-7, 0]], wave: 'sine', arp: 2 },             // весёлая
    calm: { bpm: 84, root: 60, scale: [0, 2, 4, 7, 9], chords: [[0, 7], [-5, 4], [-3, 4], [-7, 0]], wave: 'sine', arp: 1 }                // спокойная
  };
  const mood = () => { const m = typeof S !== 'undefined' && S && S.settings ? S.settings.mode : ''; return m === 'tower' ? MOODS.tower : m === 'plants' ? MOODS.plants : MOODS.calm; };
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  let bus = null, timer = 0, nextT = 0, step = 0, current = null;
  function ensureBus() {
    if (bus) return bus;
    sfxCtx();
    bus = AC.createGain(); bus.gain.value = .07;                  // тихо: музыка не должна заглушать игру
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
    bus.connect(lp); lp.connect(sfxOut || AC.destination);
    return bus;
  }
  function note(n, t0, len, wave, vol) {
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = wave; o.frequency.value = hz(n);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + len);
    o.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + len + .05);
  }
  function tick() {
    if (!on || (typeof muted !== 'undefined' && muted)) return;
    const m = mood(); if (m !== current) { current = m; step = 0; }
    const beat = 60 / m.bpm / 2;                                   // восьмая
    while (nextT < AC.currentTime + .25) {
      const bar = Math.floor(step / 8) % m.chords.length, pos = step % 8, chord = m.chords[bar];
      if (pos === 0) { note(m.root + chord[0] - 12, nextT, beat * 7, m.wave, .9); note(m.root + chord[1] - 12, nextT, beat * 7, 'sine', .5); }     // бас и квинта
      const degrees = m.scale, pickD = degrees[(step * 3 + bar * 2) % degrees.length];
      if (pos % m.arp === 0 || pos === 5) note(m.root + chord[0] + pickD + (pos % 4 === 3 ? 12 : 0), nextT, beat * 1.6, m.wave, .55);
      step++; nextT += beat;
    }
  }
  function start() { if (timer) return; ensureBus(); nextT = AC.currentTime + .1; step = 0; timer = setInterval(tick, 60); }
  function stop() { clearInterval(timer); timer = 0; }
  function apply() { if (on && !(typeof muted !== 'undefined' && muted)) start(); else stop(); btn && btn.classList.toggle('on', on); }
  const TITLE = { ru: 'Музыка', en: 'Music', uz: 'Musiqa' };
  const btn = document.createElement('button');
  btn.id = 'musicBtn'; btn.type = 'button'; btn.className = 'sm gray'; btn.textContent = '🎵';
  btn.onclick = () => { on = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { } apply(); btn.blur(); };
  btn.onmouseenter = () => { btn.title = TITLE[typeof LANG === 'string' ? LANG : 'ru'] || 'Music'; };
  // кнопка стоит рядом с другими значками панели
  const put = () => { const tools = document.getElementById('tools'); if (tools && btn.parentElement !== tools) tools.insertBefore(btn, tools.firstChild); };
  new MutationObserver(put).observe(document.body, { childList: true, subtree: true });
  setInterval(() => { put(); if (on && !timer && !(typeof muted !== 'undefined' && muted) && typeof AC !== 'undefined' && AC && AC.state === 'running') apply(); if (timer && typeof muted !== 'undefined' && muted) apply(); }, 1000);
  // браузер разрешает звук только после первого нажатия
  document.addEventListener('pointerdown', () => { if (on && !timer) apply(); }, { once: false });
  document.addEventListener('keydown', () => { if (on && !timer) apply(); }, { once: false });
  put(); apply();
})();
