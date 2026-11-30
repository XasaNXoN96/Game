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
  let b = null;
  if (enter) {
    b = document.createElement('button');
    b.id = 'fsBtn'; b.type = 'button'; b.className = 'sm'; b.innerHTML = OFF;
    const title = () => { b.title = TITLE[typeof LANG === 'string' ? LANG : 'ru'] || TITLE.ru; b.setAttribute('aria-label', b.title); };
    title();
    b.onmouseenter = title;
    b.onclick = () => {
      try {
        const r = current() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : enter.call(el);
        if (r && r.catch) r.catch(() => { });
      } catch { }
      b.blur();                                          // чтобы пробел и Enter не нажимали кнопку во время игры
    };
    tools.appendChild(b);
  }
  // где сейчас стоять: в верхней панели; на весь экран в «Башне» — в ряду кнопок под игрой; на входе — в углу
  function place() {
    const mute = document.querySelector('body > .mute');
    if (mute) tools.appendChild(mute);
    const row = current() && [...document.querySelectorAll('.tw > .tw-btns')].pop();
    const exit = document.querySelector('#root .top button:not(#fsBtn):not(.mute)');
    const host = row || (exit && exit.parentElement) || document.body;
    const before = !row && exit ? exit : null;
    tools.className = host === document.body ? 'corner' : '';
    if (tools.parentElement !== host || (before && tools.nextElementSibling !== before)) host.insertBefore(tools, before);
  }
  const changed = () => { if (b) b.innerHTML = current() ? ON : OFF; el.classList.toggle('fs', !!current()); place(); window.scrollTo(0, 0); };
  document.addEventListener('fullscreenchange', changed);
  document.addEventListener('webkitfullscreenchange', changed);
  let waiting = false;
  new MutationObserver(() => { if (waiting) return; waiting = true; setTimeout(() => { waiting = false; place(); }, 150); }).observe(document.body, { childList: true, subtree: true });
  place();
})();
