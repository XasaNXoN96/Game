'use strict';
/* Планшеты и телефоны: в играх на печать появляется кнопка ⌨, которая вызывает экранную клавиатуру.
   Нажатия с неё передаются игре как обычные клавиши. */
(() => {
  const touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches;
  if (!touch) return;
  const SENT = '​​';                                  // две «невидимые» буквы: по ним видно, что нажали стирание
  const input = document.createElement('input');
  input.id = 'mobKeys'; input.type = 'text'; input.value = SENT;
  input.setAttribute('autocomplete', 'off'); input.setAttribute('autocorrect', 'off'); input.setAttribute('autocapitalize', 'off'); input.setAttribute('spellcheck', 'false'); input.setAttribute('enterkeyhint', 'done');
  document.body.appendChild(input);
  const press = key => document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  const reset = () => { input.value = SENT; try { input.setSelectionRange(2, 2); } catch { } };
  input.addEventListener('input', () => {
    const v = input.value;
    if (v.length < SENT.length) press('Backspace');
    else for (const ch of [...v.slice(SENT.length)]) if (ch !== '​') press(ch === '\n' ? 'Enter' : ch);
    reset();
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); press('Enter'); } });
  const TITLE = { ru: 'Клавиатура', en: 'Keyboard', uz: 'Klaviatura' };
  const btn = document.createElement('button');
  btn.id = 'mobKbd'; btn.type = 'button'; btn.className = 'lime'; btn.textContent = '⌨';
  btn.onclick = () => { reset(); input.focus(); };
  document.body.appendChild(btn);
  // кнопка нужна только там, где печатают: не в «Башне» и не в играх с кликами
  const need = () => {
    if (typeof engine === 'undefined' || !engine || typeof IS_ADMIN !== 'undefined' && IS_ADMIN || !S) return false;
    const m = S.settings.mode;
    return m !== 'tower' && !(typeof CLICK_MODES !== 'undefined' && CLICK_MODES.includes(m)) && !['aim', 'stars', 'reaction', 'order', 'pairs', 'colors', 'odd', 'simon', 'count', 'mathclick'].includes(m);
  };
  setInterval(() => {
    const show = need();
    if (btn.style.display !== (show ? 'flex' : 'none')) btn.style.display = show ? 'flex' : 'none';
    btn.title = TITLE[typeof LANG === 'string' ? LANG : 'ru'] || 'Keyboard';
    if (show && document.activeElement !== input && !input._tried) { input._tried = true; }   // клавиатуру открывает только нажатие: так требует браузер
    if (!show) { input._tried = false; if (document.activeElement === input) input.blur(); }
  }, 500);
})();
