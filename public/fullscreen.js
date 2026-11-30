'use strict';
// Кнопки «на весь экран» и «звук» стоят в верхней панели рядом с «Выйти», чтобы не закрывать кнопки игры.
(() => {
  const el = document.documentElement;
  const enter = el.requestFullscreen || el.webkitRequestFullscreen;   // на iPhone полноэкранного режима нет
  const current = () => document.fullscreenElement || document.webkitFullscreenElement;
  const TITLE = { ru: 'На весь экран', en: 'Full screen', uz: "To'liq ekran" };
  const OFF = '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
  const ON = '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>';
  const tools = document.createElement('span');
  tools.id = 'tools';
  // «Башня» сама открывается на всё окно; кнопка это выключает и включает обратно
  let wantBig = true, askBrowser = true;
  const inGame = () => !!document.querySelector('.tw');
  const goFull = () => { if (!enter || current()) return; try { const r = enter.call(el); if (r && r.catch) r.catch(() => { }); } catch { } };
  const leaveFull = () => { if (!current()) return; try { const r = (document.exitFullscreen || document.webkitExitFullscreen).call(document); if (r && r.catch) r.catch(() => { }); } catch { } };
  const b = document.createElement('button');
  b.id = 'fsBtn'; b.type = 'button'; b.className = 'sm'; b.innerHTML = OFF;
  const title = () => { b.title = TITLE[typeof LANG === 'string' ? LANG : 'ru'] || TITLE.ru; b.setAttribute('aria-label', b.title); };
  title();
  b.onmouseenter = title;
  const isOn = () => inGame() ? el.classList.contains('big') : !!current();
  b.onclick = () => {
    const on = isOn();
    if (inGame()) { wantBig = !on; askBrowser = false; }
    if (on) leaveFull(); else goFull();
    b.blur();                                           // чтобы пробел и Enter не нажимали кнопку во время игры
    place();
  };
  if (enter || document.querySelector) tools.appendChild(b);
  // браузер разрешает полный экран только после нажатия: берём первый щелчок или клавишу в игре
  const firstTouch = ev => {
    if (!askBrowser || !wantBig || !inGame() || ev.key === 'Escape' || (ev.target.closest && ev.target.closest('#fsBtn'))) return;
    askBrowser = false; goFull();
  };
  document.addEventListener('pointerdown', firstTouch, true);
  document.addEventListener('keydown', firstTouch, true);
  function place() {
    const mute = document.querySelector('body > .mute');
    if (mute) tools.appendChild(mute);
    const game = inGame(), big = game && wantBig;
    if (!game) askBrowser = true;
    if (el.classList.contains('big') !== big) { el.classList.toggle('big', big); window.scrollTo(0, 0); }
    const icon = isOn() ? ON : OFF;
    if (b._icon !== icon) { b._icon = icon; b.innerHTML = icon; }
    const row = big && [...document.querySelectorAll('.tw-hud > .tw-btns')].pop();
    const exit = document.querySelector('#root .top button:not(#fsBtn):not(.mute)');
    const host = row || (exit && exit.parentElement) || document.body;
    const before = !row && exit ? exit : null;
    tools.className = host === document.body ? 'corner' : '';
    if (tools.parentElement !== host || (before && tools.nextElementSibling !== before)) host.insertBefore(tools, before);
  }
  document.addEventListener('fullscreenchange', place);
  document.addEventListener('webkitfullscreenchange', place);
  let waiting = false;
  new MutationObserver(() => { if (waiting) return; waiting = true; setTimeout(() => { waiting = false; place(); }, 150); }).observe(document.body, { childList: true, subtree: true });
  place();
})();
