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
  // на весь экран — только по кнопке; в «Башне» поле при этом растягивается
  let wantBig = true;                     // «Башня» и «Растения» сами занимают всё окно; кнопка ⛶ возвращает обычный вид
  const inGame = () => !!document.querySelector('.tw, .pz');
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
    if (inGame()) wantBig = !on;
    if (on) leaveFull(); else goFull();
    b.blur();                                           // чтобы пробел и Enter не нажимали кнопку во время игры
    place();
  };
  if (enter || document.querySelector) tools.appendChild(b);
  // поле берёт всю высоту, кроме кнопок под ним: ничего не закрыто
  function fitHud() {
    const hud = document.querySelector('.tw-hud, .pz-bar');
    if (!hud || !el.classList.contains('big')) return;
    const h = Math.ceil(hud.getBoundingClientRect().height) + 'px';
    if (el.style.getPropertyValue('--hud') !== h) el.style.setProperty('--hud', h);
  }
  window.addEventListener('resize', () => setTimeout(fitHud, 100));
  function place() {
    const mute = document.querySelector('body > .mute');
    if (mute) tools.appendChild(mute);
    const game = inGame(), big = game && wantBig;
    if (!game) wantBig = true;                                // в следующей игре опять на всё окно
    if (el.classList.contains('big') !== big) { el.classList.toggle('big', big); window.scrollTo(0, 0); }
    const icon = isOn() ? ON : OFF;
    if (b._icon !== icon) { b._icon = icon; b.innerHTML = icon; }
    const row = big && [...document.querySelectorAll('.tw-hud > .tw-btns, .pz-bar')].pop();
    const exit = document.querySelector('#root .top button:not(#fsBtn):not(.mute):not(#musicBtn)');
    const host = row || (exit && exit.parentElement) || document.body;
    const before = !row && exit ? exit : null;
    tools.className = host === document.body ? 'corner' : '';
    if (tools.parentElement !== host || (before && tools.nextElementSibling !== before)) host.insertBefore(tools, before);
    fitHud();
  }
  document.addEventListener('fullscreenchange', place);
  document.addEventListener('webkitfullscreenchange', place);
  let waiting = false;
  new MutationObserver(() => { if (waiting) return; waiting = true; setTimeout(() => { waiting = false; place(); }, 150); }).observe(document.body, { childList: true, subtree: true });
  place();
})();
