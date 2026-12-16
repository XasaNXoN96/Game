/* ictera-games.js — игры Mr Khan Edu (информатика) как режимы комнаты.
   Каждая игра открывается внутри комнаты в рамке, очки идут в рейтинг учителя. */
(function () {
  const G = [
    { id: 'ic_buildpc', f: 'buildpc', ico: '🖥️', ru: ['Сборка ПК', 'Собери компьютер из деталей'], en: ['Build a PC', 'Assemble a computer from parts'], uz: ['Kompyuter yigʻish', 'Kompyuterni qismlardan yigʻ'] },
    { id: 'ic_installos', f: 'installos', ico: '💿', ru: ['Установка ОС', 'Установи систему по шагам'], en: ['Install an OS', 'Install the system step by step'], uz: ['OT oʻrnatish', 'Tizimni bosqichma-bosqich oʻrnat'] },
    { id: 'ic_bios', f: 'bios', ico: '⚙️', ru: ['BIOS и Windows', 'Настрой BIOS и установи Windows'], en: ['BIOS & Windows', 'Set up BIOS and install Windows'], uz: ['BIOS va Windows', 'BIOSni sozla, Windows oʻrnat'] },
    { id: 'ic_mouse', f: 'mouse', ico: '🖱️', ru: ['Мастер мыши', 'Учимся владеть мышью'], en: ['Mouse Master', 'Learn to use the mouse'], uz: ['Sichqoncha ustasi', 'Sichqonchani oʻrgan'] },
    { id: 'ic_bincode', f: 'bincode', ico: '💻', ru: ['Двоичный и HEX', 'Двоичная и шестнадцатеричная системы'], en: ['Binary & Hex', 'Binary and hexadecimal numbers'], uz: ['Ikkilik va HEX', 'Ikkilik va oltilik sanoq'] },
    { id: 'ic_subnet', f: 'subnet', ico: '🌐', ru: ['IP и подсети', 'Адреса, маски и подсети'], en: ['IP & Subnets', 'Addresses, masks and subnets'], uz: ['IP va tarmoqlar', 'Manzil, niqob, tarmoq'] },
    { id: 'ic_phish', f: 'phish', ico: '🎣', ru: ['Охотник за фишингом', 'Найди фишинговое письмо'], en: ['Phishing Hunter', 'Spot the phishing message'], uz: ['Fishing ovchisi', 'Fishing xatni top'] },
    { id: 'ic_duel', f: 'duel', ico: '⚡', ru: ['Дуэль знаний', 'Быстрая викторина по информатике'], en: ['Speed Quiz Duel', 'Fast informatics quiz'], uz: ['Bilimlar duyeli', 'Informatikadan tezkor viktorina'] }
  ];
  const CAT = { ru: '🎓 Информатика (Mr Khan Edu)', en: '🎓 Informatics (Mr Khan Edu)', uz: '🎓 Informatika (Mr Khan Edu)' };
  for (const l of ['ru', 'en', 'uz']) {
    T[l].cat_ic = CAT[l]; T[l].icBtn = { ru: '🎓 Мини-игры по информатике', en: '🎓 Informatics mini-games', uz: '🎓 Informatika mini-oʻyinlari' }[l];
    for (const g of G) { T[l][g.id + '_n'] = g[l][0]; T[l][g.id + '_d'] = g[l][1]; }
  }
  const HINT = {"ic_buildpc": ["Перетащи деталь на её место в корпусе (или нажми деталь, потом место). Ошибки снижают очки.", "Drag each part to its place in the case (or tap the part, then the spot). Mistakes cost points.", "Detalni korpusdagi oʻrniga sudrab qoʻy (yoki detalni, keyin joyni bos). Xatolar ballni kamaytiradi."], "ic_installos": ["Выбери систему, вставь флешку и нажми «Включить ПК». Потом выполняй шаги установки по порядку.", "Pick a system, insert the USB drive and press Power on. Then follow the install steps in order.", "Tizimni tanla, fleshkani qoʻy va «Yoqish»ni bos. Soʻng oʻrnatish qadamlarini ketma-ket bajar."], "ic_bios": ["Нажми «Начать». Запоминай горячие клавиши входа в BIOS и Boot Menu, жми клавишу или кнопку на экране.", "Press Start. Remember the BIOS and Boot Menu hotkeys, then press the key or the on-screen button.", "«Boshlash»ni bos. BIOS va Boot Menu tezkor tugmalarini esla, tugmani yoki ekrandagi tugmani bos."], "ic_mouse": ["Нажми «Начать» и кликай левой кнопкой мыши по появляющимся мишеням. Промах и опоздание — ошибки.", "Press Start and left-click the targets as they appear. A miss or being late is a mistake.", "«Boshlash»ni bos va chiqayotgan nishonlarga sichqonchaning chap tugmasi bilan bos. Xato va kechikish — xato."], "ic_bincode": ["Выбери режим и переведи число (например, десятичное в двоичное). Подсказка: сложи веса включённых битов.", "Pick a mode and convert the number (for example decimal to binary). Tip: add up the weights of the bits that are on.", "Rejimni tanla va sonni oʻgir (masalan, oʻnlikdan ikkilikka). Maslahat: yoqilgan bitlar ogʻirligini qoʻsh."], "ic_subnet": ["Выбери режим и отвечай про IP-адреса, маски и подсети. Шпаргалка есть на экране.", "Pick a mode and answer questions about IP addresses, masks and subnets. A cheat sheet is on screen.", "Rejimni tanla va IP, niqob, tarmoqlar boʻyicha javob ber. Ekranda yordamchi jadval bor."], "ic_phish": ["Нажми «Начать». Прочитай сообщение и реши: безопасно или фишинг. Смотри на адрес, ссылку, срочность.", "Press Start. Read the message and decide: safe or phishing. Check the sender, the link and the urgency.", "«Boshlash»ni bos. Xabarni oʻqi: xavfsizmi yoki fishing. Manzil, havola va shoshilinchlikka qara."], "ic_duel": ["Отвечай быстрее бота: нажми ответ или клавиши 1–4. Верный ответ даёт очки и бонус за скорость.", "Answer faster than the bot: tap an answer or press keys 1–4. A correct answer gives points plus a speed bonus.", "Botdan tez javob ber: javobni bos yoki 1–4 tugmalarini bos. Toʻgʻri javob ball va tezlik bonusini beradi."]};
  const START = { ru: 'Начни с уровня 1. Очки идут в общий рейтинг класса.', en: 'Start with level 1. Points count for the class ranking.', uz: 'Birinchi darajadan boshla. Ballar sinf reytingiga qoʻshiladi.' };
  for (const l of ['ru', 'en', 'uz']) for (const g of G) T[l][g.id + '_h'] = HINT[g.id][['ru', 'en', 'uz'].indexOf(l)] + ' ' + START[l];
  Object.assign(MODE_ICO, Object.fromEntries(G.map(g => [g.id, g.ico])));
  MODE_KEYS.push(...G.map(g => g.id));
  MODE_CATS.push({ id: 'ic', modes: G.map(g => g.id) });

  for (const g of G) {
    Engines[g.id] = () => {
      let frame, board, onMsg;
      const best = {};          // лучший результат по каждому уровню/раунду: очки не уменьшаются, повтор не накручивает
      const total = () => {
        let pts = 0, done = 0, err = 0;
        for (const k in best) { pts += best[k].pts; done += best[k].done; err += best[k].err; }
        return { pts, done, err };
      };
      return {
        html: `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
          <div class="hint" id="icHint" style="margin:0 0 10px">💡 ${t(g.id + '_h')}</div>
          <iframe id="icf" src="/ictera/${g.f}.html?lang=${LANG}" allow="autoplay" style="width:100%;height:calc(100vh - 260px);min-height:520px;border:0;border-radius:18px;background:#0b0820;display:block"></iframe>
          <div class="side" id="side"></div>`,
        mount() {
          frame = $('#icf'); board = $('#side');
          onMsg = ev => {
            const d = ev.data;
            if (!d || d.source !== 'mrkhanedu-game' || !frame || ev.source !== frame.contentWindow || (engine && engine.over)) return;
            const done = Math.max(0, +d.installed || 0), err = Math.max(0, +d.errors || 0), stars = d.completed ? Math.max(0, +d.stars || 0) : 0;
            const base = d.score != null ? Math.max(0, +d.score || 0) : done * 10;
            const key = [d.mode || '', d.level || 0, d.round || 0, d.title || ''].join('|');
            const pts = Math.max(0, Math.round(base + stars * 50 + (d.completed ? 30 : 0) - err * 2));
            if (!best[key] || pts >= best[key].pts) best[key] = { pts, done, err };
            const tt = total();
            errCount = tt.err;
            const acc = tt.done + tt.err ? Math.round(100 * tt.done / (tt.done + tt.err)) : 100;
            push({ score: tt.pts, progress: tt.pts, acc, wpm: 0 });
            const s = $('#hS'); if (s) s.textContent = tt.pts;
          };
          window.addEventListener('message', onMsg);
          liveBoard(board, me.id);
        },
        begin() { }, onSnap() { if (board) liveBoard(board, me.id); },
        frame(dt, el) { const h = $('#hT'); if (h) h.textContent = fmtTime(S.settings.duration * 1000 - el); },
        key() { },
        stop() { if (onMsg) window.removeEventListener('message', onMsg); }
      };
    };
  }
})();
