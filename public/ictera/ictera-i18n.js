/* ictera-i18n.js — перевод игр, у которых текст написан только по-русски.
   Словарь window.ICTERA_DICT = { en: {русская фраза: перевод}, uz: {...} }.
   Язык: ?lang=ru|en|uz или сохранённый mrkhan_lang (как в остальных играх Mr Khan Edu). */
(function () {
  const LANGS = ['ru', 'uz', 'en'];
  const qp = new URLSearchParams(location.search);
  let lang = qp.get('lang');
  if (!lang) { try { lang = JSON.parse(localStorage.getItem('mrkhan_lang')); } catch (e) { lang = null; } }
  if (LANGS.indexOf(lang) < 0) lang = 'ru';
  const CYR = /[А-Яа-яЁё]/;
  const dict = (window.ICTERA_DICT || {})[lang];
  const ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];

  function setLang(v) {
    try { localStorage.setItem('mrkhan_lang', JSON.stringify(v)); } catch (e) { }
    const u = new URL(location.href); u.searchParams.set('lang', v); location.href = u.toString();
  }
  function addSwitcher() {
    const head = document.querySelector('header') || document.body;
    const s = document.createElement('select');
    s.id = 'icLang'; s.setAttribute('aria-label', 'Language');
    s.style.cssText = 'margin-left:8px;padding:4px 8px;border-radius:8px;background:#14161d;color:#fff;border:1px solid #444;font:inherit;font-size:13px;cursor:pointer';
    s.innerHTML = '<option value="ru">RU</option><option value="uz">UZ</option><option value="en">EN</option>';
    s.value = lang; s.onchange = () => setLang(s.value);
    head.appendChild(s);
  }

  let re = null, map = null;
  if (dict) {
    const keys = Object.keys(dict).sort((a, b) => b.length - a.length);
    map = dict;
    re = new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  }
  const tx = s => (re && CYR.test(s)) ? s.replace(re, m => map[m]) : s;

  function node(n) {
    if (n.nodeType === 3) { const v = tx(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
    if (n.nodeType !== 1) return;
    if (n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    for (const a of ATTRS) { if (n.hasAttribute(a)) { const o = n.getAttribute(a), v = tx(o); if (v !== o) n.setAttribute(a, v); } }
    for (let c = n.firstChild; c; c = c.nextSibling) node(c);
  }
  function start() {
    document.documentElement.lang = lang;
    if (!document.getElementById('icLang')) addSwitcher();
    if (!re) return;
    document.title = tx(document.title);
    node(document.body);
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'characterData') node(m.target);
        else if (m.type === 'attributes') { const o = m.target.getAttribute(m.attributeName); if (o != null) { const v = tx(o); if (v !== o) m.target.setAttribute(m.attributeName, v); } }
        else m.addedNodes.forEach(node);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
