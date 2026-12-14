'use strict';
/* Режим «Башня»: платформер вверх с оружием, HP, точками сохранения, погодой и примерами за энергию */

Object.assign(T.ru, {
  tower_n: 'Башня', tower_d: 'Прыгай вверх по платформам! Реши пример — получи энергию. Оружие, погода, сохранения.', cat_arcade: 'Приключения',
  twHeight: 'Высота башни (метры)', twWeather: 'Погода', twPvp: 'Можно стрелять по игрокам', twOn: 'Да', twOff: 'Нет, только по монстрам',
  wMix: '🔀 Меняется каждые 250 м', wClear: '☀️ Жара: энергия тает быстрее', twHot: '☀️ Жара! Энергия тратится быстрее', wWind: '🌪️ Ураганный ветер', wSnow: '❄️ Метель и гололёд', wRain: '⛈️ Ливень с грозой',
  twPlace: 'Локация', twDiff: 'Сложность башни', twEasy: '🟢 Лёгкая: широкие платформы, мало монстров', twMed: '🟡 Средняя', twHard: '🔴 Сложная: узкие платформы, много монстров и ловушек',
  p_mix: '🗺️ Меняется каждые 250 м', p_castle: '🏰 Замок', p_forest: '🌳 Лес', p_desert: '🏜️ Пустыня', p_ice: '🏔️ Ледяные горы', p_city: '🌃 Ночной город', p_volcano: '🌋 Вулкан', p_space: '🚀 Космос (слабая гравитация)',
  p_ocean: '🌊 Подводный мир (плавные прыжки)', p_candy: '🍭 Страна сладостей', p_jungle: '🦜 Джунгли', p_factory: '🏭 Завод', p_sakura: '🌸 Сакура', p_night: '🌌 Ночь', twBots: '🤖 Боты: сколько', twBotStart: '🧠 Ум ботов в начале', twBotGain: '📈 Прибавка ума каждые 10 м', p_pirate: '🏴‍☠️ Пиратская бухта', p_pyramid: '🏺 Египет', p_dino: '🦖 Парк динозавров', p_haunted: '🎃 Замок с привидениями', p_toys: '🧸 Мир игрушек', p_neon: '🕹️ Неоновый город', p_mushroom: '🍄 Грибная поляна',
  twMap: 'Ширина карты', twMapS: 'Обычная (1 экран)', twMapW: 'Широкая (2,5 экрана)', twMapH: 'Огромная (4 экрана)', twStartE: 'Энергия у игроков в начале', twGain: 'Энергия за верный пример', twRotate: 'Смена оружия случайно', twNever: 'Не менять', twEvery: 'Каждые {n} секунд',
  twNewW: '🔄 Новое оружие', twAmmo: '📦 +20 патронов', twNoAmmo: 'Патроны кончились!', twArmor: '🛡️ Броня на 3 попадания',
  twShopSkins: 'Костюмы персонажей', twAllFree: 'Все бесплатные', twForCoins: 'Покупаются за монеты', twTeamsOn: 'Командная башня (красные против синих)', twBossOn: 'Босс на вершине', twYes: 'Да', twNo: 'Нет', twBoss: '🐲 ДРАКОН', twBossDead: '🐲 Дракон повержен! +30 монет участникам', twRed: '🔴 Красные', twBlue: '🔵 Синие', twRecord: '👻 Твой рекорд', twBeaten: '👻 Ты побил свой рекорд!', twCoins: 'Монеты', twNeed: 'Не хватает монет', twGod: '👑 Режим учителя: VIP-броня · всё оружие · тройной прыжок · 1-5 силы стихии', pw_lightning: '⚡ Молния', pw_tornado: '🌪️ Торнадо', pw_thunder: '⛈️ Гроза', pw_ice: '🧊 Лёд', pw_storm: '💨 Шторм', pwCalls: 'призывает', twFly: '🕊️ Летать', twFlyOn: '🕊️ Полёт: W вверх · S вниз · V приземлиться', twGive: '🎁 Подарить', twHere: '📍 Положить здесь (G)', twEnergyGift: '⚡ Энергия +500', twMedGift: '❤️ Аптечка', twAll: 'Всем ученикам', twArmorGift: '🛡️ Броня', twAmmoGift: '📦 Патроны', twGift: '🎁 Подарок от учителя', twGiven: 'Отдано', twArt: '💥 Артиллерия', twAir: '✈️ Авиация', twNuke: '☢️ Ядерная бомба', twArtCall: 'вызывает артиллерию!', twAirCall: 'вызывает авиацию!', twNukeCall: '☢️ ЯДЕРНАЯ БОМБА! Укройся!', twNukeGot: '☢️ Ты лидер: ядерная бомба твоя! (клавиша N)', twNukeHit: '☢️ Тебя отбросило на {n} м вниз', twNukeOn: '☢️ Супероружие: ядерная бомба', twNukeYes: 'Включено', twNukeNo: 'Выключено', twNukeAt: 'Даётся лидеру, когда он поднялся на (% высоты)', twNukeR: 'Радиус действия вверх и вниз (м)', twNukeDrop: 'На сколько метров сбрасывает', twNukeN: 'Сколько раз можно вызвать', twGotStrike: '🎖️ Поддержка доступна: Z артиллерия, X авиация',
  dmgS: 'Урон', rateS: 'Скорострельность', ammoS: 'Патроны',
  twH: 'Высота', twEnergy: 'Энергия', twAsk: '🧮 Решить примеры (R)', twShop: '🛒 Оружие', twAva: '🙂 Аватар', twClose: '▶ Играть дальше', twRight: 'Верно! +', twWrong: 'Неверно, попробуй ещё', twLock: '❌ Неверно, энергии нет.', twAnswer: 'Правильно:', twWait: 'Подожди {n} с',
  twNoE: 'Нет энергии! Реши примеры 🧮', twSaved: '💾 Сохранено', twDied: '💥 Ты вернулся на сохранение', twFell: '⬇️ Упал! Возврат на сохранение', twTop: '🏁 ВЕРШИНА!', twKillBoss: '🐲 Победи дракона, чтобы закончить игру!', twAllW: 'Всё оружие (B)',
  q_monsters: 'Победи монстров', q_meds: 'Найди аптечки', q_weapons: 'Найди оружие', q_sums: 'Реши примеры верно', q_height: 'Поднимись выше на {n} м', q_kills: 'Победи игроков', q_done: '✅ Задание выполнено!', q_reward: 'Награда', q_title: 'Задания',
  qr_energy: '+300 ⚡', qr_armor: '🛡️ броня', qr_heal: '❤ полное здоровье', twFrom10: '🔒 Оружие можно брать с 10 м', twNoW: 'Найди оружие или купи в магазине', twUnlocked: '🔓 10 м! Теперь можно брать оружие', twDragonLv: '🐲 Сила дракона', twDr_easy: 'Лёгкий', twDr_medium: 'Средний', twDr_hard: 'Жёсткий', twDr_hell: 'Очень жёсткий 🔥', twBuy: 'Купить', twBought: 'Взял', twGot: 'Найдено', twHeal: '❤️ Аптечка', twKilled: 'победил', twHint: 'A D бег · W W двойной прыжок · стена: прыгай от неё · мышь огонь · Q E оружие · R примеры'
});
Object.assign(T.en, {
  tower_n: 'Tower', tower_d: 'Jump up the platforms! Solve a sum to get energy. Weapons, weather, checkpoints.', cat_arcade: 'Adventures',
  twHeight: 'Tower height (metres)', twWeather: 'Weather', twPvp: 'Players can shoot each other', twOn: 'Yes', twOff: 'No, only monsters',
  wMix: '🔀 Changes every 250 m', wClear: '☀️ Heat: energy drains faster', twHot: '☀️ Heat! Energy drains faster', wWind: '🌪️ Gale', wSnow: '❄️ Blizzard and black ice', wRain: '⛈️ Thunderstorm',
  twPlace: 'Location', twDiff: 'Tower difficulty', twEasy: '🟢 Easy: wide platforms, few monsters', twMed: '🟡 Medium', twHard: '🔴 Hard: narrow platforms, many monsters and traps',
  p_mix: '🗺️ Changes every 250 m', p_castle: '🏰 Castle', p_forest: '🌳 Forest', p_desert: '🏜️ Desert', p_ice: '🏔️ Ice mountains', p_city: '🌃 Night city', p_volcano: '🌋 Volcano', p_space: '🚀 Space (low gravity)',
  p_ocean: '🌊 Underwater (floaty jumps)', p_candy: '🍭 Candy land', p_jungle: '🦜 Jungle', p_factory: '🏭 Factory', p_sakura: '🌸 Sakura', p_night: '🌌 Night', twBots: '🤖 Number of bots', twBotStart: '🧠 Bot smartness at start', twBotGain: '📈 Smartness gain every 10 m', p_pirate: '🏴‍☠️ Pirate bay', p_pyramid: '🏺 Egypt', p_dino: '🦖 Dino park', p_haunted: '🎃 Haunted castle', p_toys: '🧸 Toy world', p_neon: '🕹️ Neon city', p_mushroom: '🍄 Mushroom meadow',
  twMap: 'Map width', twMapS: 'Normal (1 screen)', twMapW: 'Wide (2.5 screens)', twMapH: 'Huge (4 screens)', twStartE: "Players' starting energy", twGain: 'Energy per correct sum', twRotate: 'Random weapon change', twNever: 'Never', twEvery: 'Every {n} seconds',
  twNewW: '🔄 New weapon', twAmmo: '📦 +20 ammo', twNoAmmo: 'Out of ammo!', twArmor: '🛡️ Armor for 3 hits',
  twShopSkins: 'Character costumes', twAllFree: 'All free', twForCoins: 'Bought with coins', twTeamsOn: 'Team tower (red vs blue)', twBossOn: 'Boss at the top', twYes: 'Yes', twNo: 'No', twBoss: '🐲 DRAGON', twBossDead: '🐲 The dragon is beaten! +30 coins for fighters', twRed: '🔴 Red', twBlue: '🔵 Blue', twRecord: '👻 Your record', twBeaten: '👻 You beat your record!', twCoins: 'Coins', twNeed: 'Not enough coins', twGod: '👑 Teacher mode: VIP armor · all weapons · triple jump · 1-5 powers', pw_lightning: '⚡ Lightning', pw_tornado: '🌪️ Tornado', pw_thunder: '⛈️ Thunderstorm', pw_ice: '🧊 Ice', pw_storm: '💨 Storm', pwCalls: 'summons', twFly: '🕊️ Fly', twFlyOn: '🕊️ Flying: W up · S down · V to land', twGive: '🎁 Give', twHere: '📍 Drop it here (G)', twEnergyGift: '⚡ Energy +500', twMedGift: '❤️ Medkit', twAll: 'All students', twArmorGift: '🛡️ Armor', twAmmoGift: '📦 Ammo', twGift: '🎁 A gift from the teacher', twGiven: 'Given', twArt: '💥 Artillery', twAir: '✈️ Air strike', twNuke: '☢️ Nuke', twArtCall: 'calls artillery!', twAirCall: 'calls an air strike!', twNukeCall: '☢️ NUCLEAR BOMB! Take cover!', twNukeGot: '☢️ You lead: the nuke is yours! (key N)', twNukeHit: '☢️ Blown {n} m down', twNukeOn: '☢️ Super weapon: nuclear bomb', twNukeYes: 'On', twNukeNo: 'Off', twNukeAt: 'Given to the leader on reaching (% of height)', twNukeR: 'Radius up and down (m)', twNukeDrop: 'How many metres it throws down', twNukeN: 'How many times it can be called', twGotStrike: '🎖️ Support ready: Z artillery, X air strike',
  dmgS: 'Damage', rateS: 'Fire rate', ammoS: 'Ammo',
  twH: 'Height', twEnergy: 'Energy', twAsk: '🧮 Solve sums (R)', twShop: '🛒 Weapons', twAva: '🙂 Avatar', twClose: '▶ Keep playing', twRight: 'Correct! +', twWrong: 'Wrong, try again', twLock: '❌ Wrong, no energy.', twAnswer: 'The answer was:', twWait: 'Wait {n} s',
  twNoE: 'No energy! Solve sums 🧮', twSaved: '💾 Saved', twDied: '💥 Back to the checkpoint', twFell: '⬇️ You fell! Back to checkpoint', twTop: '🏁 THE TOP!', twKillBoss: '🐲 Beat the dragon to finish the game!', twAllW: 'All weapons (B)',
  q_monsters: 'Defeat monsters', q_meds: 'Find medkits', q_weapons: 'Find weapons', q_sums: 'Solve sums correctly', q_height: 'Climb {n} m higher', q_kills: 'Defeat players', q_done: '✅ Quest complete!', q_reward: 'Reward', q_title: 'Quests',
  qr_energy: '+300 ⚡', qr_armor: '🛡️ armor', qr_heal: '❤ full health', twFrom10: '🔒 Weapons unlock at 10 m', twNoW: 'Find a weapon or buy one in the shop', twUnlocked: '🔓 10 m! You can take weapons now', twDragonLv: '🐲 Dragon strength', twDr_easy: 'Easy', twDr_medium: 'Medium', twDr_hard: 'Hard', twDr_hell: 'Very hard 🔥', twBuy: 'Buy', twBought: 'Got', twGot: 'Found', twHeal: '❤️ Medkit', twKilled: 'beat', twHint: 'A D run · W W double jump · jump off walls · mouse fire · Q E weapon · R sums'
});
Object.assign(T.uz, {
  tower_n: 'Minora', tower_d: "Platformalardan tepaga sakra! Misol yech — energiya ol. Qurollar, ob-havo, saqlash.", cat_arcade: 'Sarguzashtlar',
  twHeight: 'Minora balandligi (metr)', twWeather: 'Ob-havo', twPvp: "O'yinchilarga o'q uzish mumkin", twOn: 'Ha', twOff: "Yo'q, faqat maxluqlarga",
  wMix: '🔀 Har 250 m da almashadi', wClear: '☀️ Jazirama: energiya tez tugaydi', twHot: '☀️ Jazirama! Energiya tez sarflanadi', wWind: "🌪️ Kuchli bo'ron", wSnow: "❄️ Qor bo'roni va yaxmalak", wRain: "⛈️ Jala va momaqaldiroq",
  twPlace: 'Joy', twDiff: 'Minora qiyinligi', twEasy: "🟢 Oson: keng platformalar, kam maxluq", twMed: "🟡 O'rtacha", twHard: "🔴 Qiyin: tor platformalar, ko'p maxluq va tuzoq",
  p_mix: '🗺️ Har 250 m da almashadi', p_castle: "🏰 Qal'a", p_forest: "🌳 O'rmon", p_desert: "🏜️ Cho'l", p_ice: "🏔️ Muz tog'lari", p_city: '🌃 Tungi shahar', p_volcano: '🌋 Vulqon', p_space: '🚀 Koinot (kuchsiz tortishish)',
  p_ocean: "🌊 Suv osti (sekin sakrash)", p_candy: '🍭 Shirinliklar yurti', p_jungle: "🦜 Changalzor", p_factory: '🏭 Zavod', p_sakura: '🌸 Sakura', p_night: '🌌 Tun', twBots: '🤖 Botlar soni', twBotStart: "🧠 Botlarning boshlang'ich aqli", twBotGain: "📈 Har 10 m da aql o'sishi", p_pirate: "🏴‍☠️ Qaroqchilar qo'ltig'i", p_pyramid: '🏺 Misr', p_dino: '🦖 Dinozavrlar bog\'i', p_haunted: '🎃 Arvohlar qasri', p_toys: "🧸 O'yinchoqlar olami", p_neon: '🕹️ Neon shahar', p_mushroom: "🍄 Qo'ziqorinli o'tloq",
  twMap: 'Xarita kengligi', twMapS: "Oddiy (1 ekran)", twMapW: 'Keng (2,5 ekran)', twMapH: 'Ulkan (4 ekran)', twStartE: "O'yinchilarning boshlang'ich energiyasi", twGain: "To'g'ri misol uchun energiya", twRotate: 'Qurol tasodifiy almashishi', twNever: "Almashmasin", twEvery: 'Har {n} soniyada',
  twNewW: '🔄 Yangi qurol', twAmmo: "📦 +20 o'q", twNoAmmo: "O'q tugadi!", twArmor: "🛡️ 3 ta zarbaga zirh",
  twShopSkins: 'Qahramon kostyumlari', twAllFree: 'Hammasi bepul', twForCoins: 'Tangaga sotib olinadi', twTeamsOn: "Jamoaviy minora (qizillar va ko'klar)", twBossOn: "Cho'qqida boss", twYes: 'Ha', twNo: "Yo'q", twBoss: '🐲 AJDAR', twBossDead: "🐲 Ajdar yengildi! Qatnashchilarga +30 tanga", twRed: '🔴 Qizillar', twBlue: "🔵 Ko'klar", twRecord: '👻 Sening rekording', twBeaten: "👻 Rekordingni yangilading!", twCoins: 'Tangalar', twNeed: 'Tanga yetmaydi', twGod: "👑 O'qituvchi rejimi: VIP zirh · barcha qurollar · uch marta sakrash · 1-5 tabiat kuchlari", pw_lightning: '⚡ Chaqmoq', pw_tornado: '🌪️ Tornado', pw_thunder: '⛈️ Momaqaldiroq', pw_ice: '🧊 Muz', pw_storm: "💨 Bo'ron", pwCalls: 'chaqirdi:', twFly: '🕊️ Uchish', twFlyOn: '🕊️ Uchish: W tepaga · S pastga · V qo\'nish', twGive: '🎁 Berish', twHere: "📍 Shu yerga qo'yish (G)", twEnergyGift: '⚡ Energiya +500', twMedGift: '❤️ Dori qutisi', twAll: "Barcha o'quvchilarga", twArmorGift: '🛡️ Zirh', twAmmoGift: "📦 O'qlar", twGift: "🎁 O'qituvchidan sovg'a", twGiven: 'Berildi', twArt: '💥 Artilleriya', twAir: '✈️ Aviatsiya', twNuke: '☢️ Yadro bombasi', twArtCall: 'artilleriya chaqirdi!', twAirCall: 'aviatsiya chaqirdi!', twNukeCall: "☢️ YADRO BOMBASI! Yashirin!", twNukeGot: "☢️ Sen yetakchisan: yadro bombasi seniki! (N tugmasi)", twNukeHit: "☢️ {n} m pastga uloqtirildi", twNukeOn: "☢️ Super qurol: yadro bombasi", twNukeYes: "Yoqilgan", twNukeNo: "O'chirilgan", twNukeAt: "Yetakchiga beriladi (balandlikning %)", twNukeR: "Ta'sir radiusi yuqoriga va pastga (m)", twNukeDrop: "Necha metr pastga uloqtiradi", twNukeN: "Necha marta chaqirish mumkin", twGotStrike: "🎖️ Yordam tayyor: Z artilleriya, X aviatsiya",
  dmgS: 'Zarba', rateS: 'Tezlik', ammoS: "O'qlar",
  twH: 'Balandlik', twEnergy: 'Energiya', twAsk: '🧮 Misol yechish (R)', twShop: '🛒 Qurollar', twAva: '🙂 Avatar', twClose: "▶ Davom etish", twRight: "To'g'ri! +", twWrong: "Noto'g'ri, yana urin", twLock: "❌ Noto'g'ri, energiya yo'q.", twAnswer: "To'g'ri javob:", twWait: '{n} s kuting',
  twNoE: "Energiya yo'q! Misol yech 🧮", twSaved: '💾 Saqlandi', twDied: '💥 Saqlash nuqtasiga qaytding', twFell: "⬇️ Yiqilding! Saqlash nuqtasiga", twTop: "🏁 CHO'QQI!", twKillBoss: "🐲 O'yinni tugatish uchun ajdarni yeng!", twAllW: 'Barcha qurollar (B)',
  q_monsters: 'Maxluqlarni yeng', q_meds: 'Dori qutilarini toping', q_weapons: 'Qurol toping', q_sums: "Misollarni to'g'ri yeching", q_height: "{n} m balandroqqa chiqing", q_kills: "O'yinchilarni yeng", q_done: '✅ Topshiriq bajarildi!', q_reward: 'Mukofot', q_title: 'Topshiriqlar',
  qr_energy: '+300 ⚡', qr_armor: '🛡️ zirh', qr_heal: "❤ to'liq sog'liq", twFrom10: '🔒 Qurol 10 m dan olinadi', twNoW: "Qurol toping yoki do'kondan oling", twUnlocked: '🔓 10 m! Endi qurol olsa bo\'ladi', twDragonLv: '🐲 Ajdar kuchi', twDr_easy: 'Oson', twDr_medium: "O'rtacha", twDr_hard: 'Qattiq', twDr_hell: 'Juda qattiq 🔥', twBuy: 'Olish', twBought: 'Olindi', twGot: 'Topildi', twHeal: '❤️ Dori qutisi', twKilled: "yengdi", twHint: "A D yugurish · W W qo'sh sakrash · devordan sakra · sichqoncha o'q · Q E qurol · R misol"
});
MODE_ICO.tower = '🗼';
MODE_KEYS.push('tower');
MODE_CATS.unshift({ id: 'arcade', modes: ['tower'] });
CLICK_MODES.push('tower');

/* ---------- аватары ---------- */
const TW_SKINS = [
  ['#d9d6ff', ''], ['#ff8fb1', 'bow'], ['#8be36b', 'cap'], ['#ffd23f', 'crown'], ['#ff9f43', 'cat'], ['#6bc7ff', 'antenna'],
  ['#555a78', 'ninja'], ['#ff5d5d', 'horns'], ['#b98bff', 'wizard'], ['#ffffff', 'bunny'], ['#4fd1b5', 'helmet'], ['#c98a5a', 'bear'],
  ['#2fbf5b', 'frog'], ['#ffb3de', 'flower'], ['#9aa7b8', 'robot'], ['#ffe9a8', 'halo'], ['#3d3d52', 'tophat'], ['#7bdcff', 'headphones'],
  ['#b9bec9', 'hare'], ['#8d93a6', 'wolf'], ['#ff4d4d', 'car'], ['#ffd2a6', 'plumber'], ['#ffe13b', 'duck'], ['#ff8c2b', 'fox'],
  ['#ffffff', 'panda'], ['#58c957', 'dino'], ['#2d3047', 'penguin'], ['#ffa6c1', 'pig'], ['#7d9bb5', 'shark'], ['#9dff7a', 'alien'],
  ['#f4f6ff', 'ghost'], ['#2f6bff', 'hero'], ['#ffcc4d', 'lion'], ['#a56b3f', 'monkey'], ['#2bd4c4', 'car'], ['#ffd23f', 'car'],
  ['#2458d6', 'super']            // только для учителя: супергерой с красным плащом
];
const SUPER = TW_SKINS.length - 1;
// картинка персонажа для списков, лобби и таблиц
const avatarCache = {};
function avatarImg(i) {
  i = Math.max(0, Math.min(SUPER, i | 0));
  if (!avatarCache[i]) {
    const cv = document.createElement('canvas'); cv.width = 168; cv.height = 192;
    const x = cv.getContext('2d'); x.scale(2.6, 2.6); drawAvatar(x, 32, 68, i, 1, 0);
    avatarCache[i] = cv.toDataURL();
  }
  return `<img class="avaimg" alt="" src="${avatarCache[i]}">`;
}
const INK = '#1b1b2e';
function limb(c, ax, ay, kx, ky, bx, by, col, w) {          // нога или рука из двух частей (колено/локоть)
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(kx, ky); c.lineTo(bx, by);
  c.strokeStyle = INK; c.lineWidth = w + 3; c.stroke();
  c.strokeStyle = col; c.lineWidth = w; c.stroke();
  c.lineWidth = 2.5; c.strokeStyle = INK;
}
function drawLeg(c, hipX, phase, col, face, run, air, vy) {
  let fx, fy, bend;
  if (air) { fx = hipX + face * (vy > 0 ? 3 : -2) + (hipX < 0 ? -3 : 3); fy = vy > 0 ? -8 : -1; bend = vy > 0 ? 7 : 3; }
  else { fx = hipX + face * Math.sin(phase) * 10 * run; const lift = Math.max(0, Math.cos(phase)) * run; fy = -2 - lift * 8; bend = 2 + lift * 6; }
  limb(c, hipX, -15, (hipX + fx) / 2 + face * bend, (-15 + fy) / 2, fx, fy, col, 4.5);
  c.fillStyle = col; c.beginPath(); c.ellipse(fx + face * 3, fy, 6.5, 3.8, 0, 0, 7); c.fill(); c.stroke();
}
function drawArm(c, side, swing, col, face, air) {
  const sx = side * 14, hx = air ? side * 26 : side * 17 + face * swing * 9, hy = air ? -34 : -15 - Math.abs(swing) * 3;
  limb(c, sx, -26, (sx + hx) / 2 + side * 4, (-26 + hy) / 2 + 2, hx, hy, col, 4);
  c.fillStyle = col; c.beginPath(); c.arc(hx, hy, 3.6, 0, 7); c.fill(); c.stroke();
}
function drawAvatar(c, x, y, skin, face, walk, a) {
  a = a || {};
  const run = Math.min(1, a.run || 0), air = !!a.air;
  const [col, hat] = TW_SKINS[skin % TW_SKINS.length];
  c.save(); c.translate(x, y);
  c.lineWidth = 2.5; c.strokeStyle = '#1b1b2e';
  const shape = (fn, fill) => { c.beginPath(); fn(); c.closePath(); c.fillStyle = fill; c.fill(); c.stroke(); };
  if (hat === 'car') {                       // персонаж-машина
    if (face < 0) c.scale(-1, 1);
    shape(() => { c.moveTo(-14, -20); c.lineTo(-8, -33); c.lineTo(9, -33); c.lineTo(15, -20); }, '#bfefff');
    shape(() => c.rect(-23, -22, 46, 15), col);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(1, -27, 3.5, 0, 7); c.arc(9, -27, 3.5, 0, 7); c.fill();
    c.fillStyle = '#1b1b2e'; c.beginPath(); c.arc(2, -27, 1.8, 0, 7); c.arc(10, -27, 1.8, 0, 7); c.fill();
    for (const wx of [-13, 13]) {            // колёса крутятся
      shape(() => c.arc(wx, -6, 7, 0, 7), '#2b2b3a');
      c.strokeStyle = '#ddd'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(wx - Math.cos(walk) * 5, -6 - Math.sin(walk) * 5); c.lineTo(wx + Math.cos(walk) * 5, -6 + Math.sin(walk) * 5); c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.5;
    }
    c.fillStyle = '#ffe135'; c.fillRect(19, -19, 5, 5);
    c.restore(); return;
  }
  // тело покачивается при шаге, наклоняется при беге и пружинит при приземлении
  if (a.squash) c.scale(1 + a.squash * .18, 1 - a.squash * .2);
  c.rotate(a.lean || 0);
  const swing = Math.sin(walk) * run;
  const bob = air ? 0 : Math.abs(Math.sin(walk)) * 3 * run + (run < .05 ? Math.sin(performance.now() / 480) * .8 : 0);
  drawLeg(c, -5 * face, walk + Math.PI, col, face, run, air, a.vy);
  drawLeg(c, 5 * face, walk, col, face, run, air, a.vy);
  c.translate(0, -6 - bob);
  drawArm(c, -face, -swing, col, face, air);
  if (hat === 'super') {                      // развевающийся плащ
    const wave = Math.sin(performance.now() / 120) * 4, back = -face;
    shape(() => { c.moveTo(-11, -31); c.quadraticCurveTo(back * 26, -22 + wave, back * (air || run > .3 ? 40 : 24), air ? -18 + wave : 2 + wave); c.quadraticCurveTo(back * 10, -2, 11, -16); }, '#e5233d');
  }
  if (hat === 'hare') { shape(() => c.ellipse(-8, -46, 5, 14, -.15, 0, 7), col); shape(() => c.ellipse(8, -46, 5, 14, .15, 0, 7), col); }
  if (hat === 'wolf' || hat === 'fox') { shape(() => { c.moveTo(-17, -27); c.lineTo(-16, -48); c.lineTo(-3, -35); }, col); shape(() => { c.moveTo(17, -27); c.lineTo(16, -48); c.lineTo(3, -35); }, col); }
  if (hat === 'panda' || hat === 'monkey') { shape(() => c.arc(-14, -33, 7, 0, 7), hat === 'panda' ? '#222' : col); shape(() => c.arc(14, -33, 7, 0, 7), hat === 'panda' ? '#222' : col); }
  if (hat === 'pig') { shape(() => { c.moveTo(-15, -30); c.lineTo(-12, -42); c.lineTo(-4, -35); }, col); shape(() => { c.moveTo(15, -30); c.lineTo(12, -42); c.lineTo(4, -35); }, col); }
  if (hat === 'dino') for (let i = -1; i <= 1; i++) shape(() => { c.moveTo(i * 9 - 6, -34); c.lineTo(i * 9, -46); c.lineTo(i * 9 + 6, -34); }, '#ffb300');
  if (hat === 'shark') shape(() => { c.moveTo(-6, -35); c.lineTo(face * -4, -52); c.lineTo(9, -35); }, col);
  if (hat === 'lion') shape(() => c.arc(0, -22, 22, 0, 7), '#c8641e');
  if (hat === 'hero') shape(() => { c.moveTo(-10, -28); c.lineTo(-face * 28, -2); c.lineTo(10, -14); }, '#e5233d');
  if (hat === 'cat') { shape(() => { c.moveTo(-16, -28); c.lineTo(-13, -45); c.lineTo(-3, -35); }, col); shape(() => { c.moveTo(16, -28); c.lineTo(13, -45); c.lineTo(3, -35); }, col); }
  if (hat === 'bear' || hat === 'frog') { shape(() => c.arc(-11, -35, 6, 0, 7), col); shape(() => c.arc(11, -35, 6, 0, 7), col); }
  if (hat === 'bunny') { shape(() => c.ellipse(-8, -45, 4, 12, -.2, 0, 7), col); shape(() => c.ellipse(8, -45, 4, 12, .2, 0, 7), col); }
  shape(() => c.ellipse(0, -21, 18, 16, 0, 0, 7), col);
  c.fillStyle = '#1b1b2e';
  if (hat === 'ninja') { c.fillRect(-18, -29, 36, 10); c.fillStyle = '#fff'; }
  if (hat === 'robot') c.fillStyle = '#ff3b3b';
  c.beginPath(); c.ellipse(face * 3 - 5, -24, 2.4, 4.2, 0, 0, 7); c.ellipse(face * 3 + 5, -24, 2.4, 4.2, 0, 0, 7); c.fill();
  if (hat === 'hare') { c.fillStyle = '#ff7aa8'; c.beginPath(); c.arc(face * 3, -17, 3, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(face * 3 - 4, -13, 8, 6); }
  if (hat === 'wolf' || hat === 'fox') { shape(() => c.ellipse(face * 4, -14, 10, 7, 0, 0, 7), '#fff'); c.fillStyle = '#1b1b2e'; c.beginPath(); c.arc(face * 6, -17, 3, 0, 7); c.fill(); }
  if (hat === 'duck') { shape(() => c.ellipse(face * 12, -16, 11, 5, 0, 0, 7), '#ff8c1a'); shape(() => { c.moveTo(-3, -36); c.lineTo(0, -46); c.lineTo(5, -36); }, col); }
  if (hat === 'panda') { c.fillStyle = '#222'; c.beginPath(); c.ellipse(face * 3 - 6, -24, 6, 7, .4, 0, 7); c.ellipse(face * 3 + 6, -24, 6, 7, -.4, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(face * 3 - 5, -24, 2, 0, 7); c.arc(face * 3 + 5, -24, 2, 0, 7); c.fill(); }
  if (hat === 'plumber') {                   // усатый герой в красной кепке и комбинезоне
    shape(() => c.rect(-13, -14, 26, 10), '#2458d6');
    shape(() => c.arc(0, -29, 15, Math.PI, 0), '#e52521'); c.fillStyle = '#e52521'; c.fillRect(face > 0 ? 4 : -20, -32, 16, 5);
    c.fillStyle = '#4a2a12'; c.beginPath(); c.ellipse(face * 3 - 5, -16, 7, 3, .25, 0, 7); c.ellipse(face * 3 + 5, -16, 7, 3, -.25, 0, 7); c.fill();
  }
  if (hat === 'penguin') { shape(() => c.ellipse(face * 2, -18, 11, 12, 0, 0, 7), '#fff'); c.fillStyle = '#1b1b2e'; c.beginPath(); c.arc(face * 3 - 4, -24, 2, 0, 7); c.arc(face * 3 + 4, -24, 2, 0, 7); c.fill(); shape(() => { c.moveTo(face * 1 - 4, -19); c.lineTo(face * 12, -16); c.lineTo(face * 1 - 4, -13); }, '#ffa000'); }
  if (hat === 'pig') { shape(() => c.ellipse(face * 5, -15, 8, 6, 0, 0, 7), '#ff7a9f'); c.fillStyle = '#7a2038'; c.beginPath(); c.arc(face * 5 - 3, -15, 1.8, 0, 7); c.arc(face * 5 + 3, -15, 1.8, 0, 7); c.fill(); }
  if (hat === 'shark') { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-10, -15); for (let i = 0; i < 5; i++) { c.lineTo(-8 + i * 4, -9); c.lineTo(-6 + i * 4, -15); } c.fill(); }
  if (hat === 'alien') { c.fillStyle = '#111'; c.beginPath(); c.ellipse(face * 3 - 7, -25, 5, 8, .5, 0, 7); c.ellipse(face * 3 + 7, -25, 5, 8, -.5, 0, 7); c.fill(); c.beginPath(); c.moveTo(0, -37); c.lineTo(0, -47); c.stroke(); shape(() => c.arc(0, -49, 4, 0, 7), '#7affd1'); }
  if (hat === 'ghost') { c.fillStyle = '#1b1b2e'; c.beginPath(); c.ellipse(face * 3, -14, 4, 5, 0, 0, 7); c.fill(); }
  if (hat === 'hero') { c.fillStyle = '#111'; c.fillRect(-15, -29, 30, 8); c.fillStyle = '#fff'; c.beginPath(); c.arc(face * 3 - 5, -25, 2.5, 0, 7); c.arc(face * 3 + 5, -25, 2.5, 0, 7); c.fill(); }
  if (hat === 'monkey') { shape(() => c.ellipse(face * 3, -15, 11, 7, 0, 0, 7), '#f1c79a'); }
  if (hat === 'lion') { c.fillStyle = '#1b1b2e'; c.beginPath(); c.arc(face * 3, -17, 3, 0, 7); c.fill(); }
  if (hat === 'super') {
    shape(() => c.ellipse(face, -27, 14, 11, 0, 0, 7), '#ffd2a6');
    c.fillStyle = INK; c.beginPath(); c.ellipse(face * 3 - 4, -28, 2.2, 3.4, 0, 0, 7); c.ellipse(face * 3 + 6, -28, 2.2, 3.4, 0, 0, 7); c.fill();
    c.beginPath(); c.arc(face * 3 + 1, -23, 4, .2, 2.9); c.stroke();
    shape(() => { c.moveTo(-14, -30); c.quadraticCurveTo(-12, -45, 3, -42); c.quadraticCurveTo(16, -42, 15, -29); c.quadraticCurveTo(4, -36, face * 2, -31); c.quadraticCurveTo(-5, -36, -14, -30); }, '#16161f');
    shape(() => { c.moveTo(-8, -15); c.lineTo(8, -15); c.lineTo(0, -6); }, '#ffd000');
    c.fillStyle = '#e5233d'; c.font = 'bold 8px Segoe UI'; c.textAlign = 'center'; c.fillText('★', 0, -9);
  }
  if (hat === 'cap') { shape(() => c.arc(0, -32, 12, Math.PI, 0), '#2f6bff'); c.fillStyle = '#2f6bff'; c.fillRect(face > 0 ? 6 : -20, -35, 14, 4); }
  if (hat === 'crown') shape(() => { c.moveTo(-11, -35); c.lineTo(-12, -48); c.lineTo(-5, -41); c.lineTo(0, -50); c.lineTo(5, -41); c.lineTo(12, -48); c.lineTo(11, -35); }, '#ffd000');
  if (hat === 'antenna' || hat === 'robot') { c.beginPath(); c.moveTo(0, -37); c.lineTo(0, -47); c.stroke(); shape(() => c.arc(0, -49, 4, 0, 7), '#ff4fa3'); }
  if (hat === 'horns') { shape(() => { c.moveTo(-14, -31); c.lineTo(-17, -45); c.lineTo(-6, -36); }, '#fff'); shape(() => { c.moveTo(14, -31); c.lineTo(17, -45); c.lineTo(6, -36); }, '#fff'); }
  if (hat === 'wizard') shape(() => { c.moveTo(-17, -33); c.lineTo(0, -58); c.lineTo(17, -33); }, '#5b3fd6');
  if (hat === 'helmet') shape(() => c.arc(0, -27, 19, Math.PI, 0), '#4a5568');
  if (hat === 'bow') { shape(() => { c.moveTo(0, -37); c.lineTo(-11, -43); c.lineTo(-11, -32); }, '#e11d74'); shape(() => { c.moveTo(0, -37); c.lineTo(11, -43); c.lineTo(11, -32); }, '#e11d74'); }
  if (hat === 'flower') { for (let i = 0; i < 5; i++) shape(() => c.arc(9 + Math.cos(i * 1.26) * 5, -36 + Math.sin(i * 1.26) * 5, 3.5, 0, 7), '#fff'); shape(() => c.arc(9, -36, 3, 0, 7), '#ffd000'); }
  if (hat === 'halo') { c.strokeStyle = '#ffb800'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -44, 12, 4, 0, 0, 7); c.stroke(); }
  if (hat === 'tophat') { c.fillStyle = '#111'; c.fillRect(-14, -38, 28, 4); c.fillRect(-9, -53, 18, 16); }
  if (hat === 'headphones') { c.lineWidth = 4; c.beginPath(); c.arc(0, -23, 19, Math.PI, 0); c.stroke(); c.lineWidth = 2.5; shape(() => c.ellipse(-18, -21, 5, 8, 0, 0, 7), '#ff4fa3'); shape(() => c.ellipse(18, -21, 5, 8, 0, 0, 7), '#ff4fa3'); }
  drawArm(c, face, swing, col, face, air);
  c.restore();
}
const skinPrice = i => i < 8 ? 0 : i < 18 ? 40 : i < 28 ? 80 : 150;
const TEAM_COL = ['#ff5d6c', '#4aa8ff'];
const mySkin = () => { try { return +localStorage.getItem('twskin') || 0; } catch { return 0; } };

/* ---------- построение башни (одинаковое у всех) ---------- */
const PXM = 12;          // пикселей в одном метре
const WIDTH = 960, HEIGHT = 540;
const PLACES = {
  castle: { sky: '#63d6ff', brick: '#5f6d8c', ground: '#2c3550', deco: ['☁️', '☁️', '🏰'] },
  forest: { sky: '#a8e6a1', brick: '#8a6236', ground: '#3f5f2a', deco: ['🌳', '🌲', '🦋'] },
  desert: { sky: '#ffd89a', brick: '#d1a05a', ground: '#9c7234', deco: ['🌵', '☀️', '🐪'] },
  ice: { sky: '#cfeaff', brick: '#7fc4ea', ground: '#4f86a8', deco: ['🏔️', '❄️', '⛄'] },
  city: { sky: '#232a52', brick: '#4b4f63', ground: '#1a1c2b', deco: ['🏙️', '🌙', '✨'] },
  volcano: { sky: '#5a1f1f', brick: '#4a3a3a', ground: '#c2410c', deco: ['🌋', '🔥', '💨'] },
  space: { sky: '#0b0b2a', brick: '#6d5fd0', ground: '#2a2360', deco: ['🪐', '⭐', '🛸'], gravity: .78 },
  ocean: { sky: '#0e6ba8', brick: '#2a9d8f', ground: '#c2a56b', deco: ['🐠', '🫧', '🐙'], gravity: .72 },
  candy: { sky: '#ffd1e8', brick: '#ff6fae', ground: '#a85579', deco: ['🍭', '🍩', '🧁'] },
  jungle: { sky: '#7bd88f', brick: '#6b4f2a', ground: '#2f5d33', deco: ['🌴', '🦜', '🐒'] },
  factory: { sky: '#9aa5b1', brick: '#6c757d', ground: '#343a40', deco: ['🏭', '⚙️', '🔩'] },
  sakura: { sky: '#ffe3ee', brick: '#b5838d', ground: '#6d6875', deco: ['🌸', '🏮', '⛩️'] },
  night: { sky: '#101642', brick: '#3a4a8c', ground: '#0b1030', deco: ['🌙', '🦉', '✨'] },
  pirate: { sky: '#7fd3e6', brick: '#7a4e2d', ground: '#1d6f8f', deco: ['⛵', '🦜', '⚓'] },
  pyramid: { sky: '#ffcf70', brick: '#c9a227', ground: '#8f6b1e', deco: ['🏺', '🐫', '👁️'] },
  dino: { sky: '#d6f2a6', brick: '#7d6a4f', ground: '#4d6b2f', deco: ['🦖', '🌿', '🦕'] },
  haunted: { sky: '#2d1b47', brick: '#52436b', ground: '#1a1028', deco: ['🎃', '🦇', '👻'] },
  toys: { sky: '#bfe3ff', brick: '#ff8a3d', ground: '#4d7cff', deco: ['🧸', '🎈', '🪁'] },
  neon: { sky: '#0a0118', brick: '#b5179e', ground: '#240046', deco: ['🕹️', '💎', '⚡'] },
  mushroom: { sky: '#c9f0ff', brick: '#c0563f', ground: '#5a7d3a', deco: ['🍄', '🐌', '🌼'] }
};
function placePlan(seed, height, choice) {
  const n = Math.ceil(height / 250) + 1;
  if (PLACES[choice]) return Array(n).fill(choice);
  const r = mulberry(seed + 13), keys = Object.keys(PLACES), out = ['castle'];
  while (out.length < n) { const x = keys[r() * keys.length | 0]; if (x !== out[out.length - 1]) out.push(x); }
  return out;
}
const LEVELS = {
  easy: { haz: .2, width: 1.3, dxMin: 15, dxRand: 55, monster: 15, hp: .7, hit: 8, car: 11, crumble: 23 },
  medium: { haz: .36, width: 1, dxMin: 20, dxRand: 95, monster: 9, hp: 1, hit: 12, car: 7, crumble: 11 },
  hard: { haz: .52, width: .74, dxMin: 40, dxRand: 80, monster: 5, hp: 1.5, hit: 18, car: 5, crumble: 6 }
};
function buildTower(seed, height, diff, world) {
  const WORLD = world || WIDTH;
  const L = LEVELS[diff] || LEVELS.medium;
  const r = mulberry(seed), top = height * PXM, cps = 250 * PXM;
  const plats = [{ x: 0, y: 0, w: WORLD, cp: 0 }], crates = [], monsters = [];
  let y = 0, left = WORLD / 2 - 100, width = 200, nextCp = cps, i = 0, heading = r() < .5 ? -1 : 1;
  while (nextCp <= top) {
    if (nextCp - y <= 100) {
      const isTop = nextCp >= top, w = 380, cx = Math.max(w / 2, Math.min(WORLD - w / 2, left + width / 2));
      y = nextCp; left = cx - w / 2; width = w;
      plats.push({ x: left, y, w, cp: nextCp / PXM, top: isTop });
      nextCp += cps;
      continue;
    }
    const gap = Math.min(60 + r() * 28, nextCp - y - 55);
    y += Math.max(50, gap); i++;
    const w = (Math.max(80, 175 - y / 340) + r() * 40) * L.width, dx = L.dxMin + r() * L.dxRand;
    // на широкой карте путь долго идёт в одну сторону, чтобы пройти её всю
    if (r() < (WORLD > WIDTH ? .16 : .5)) heading = -heading;
    if (heading > 0 && left + width + dx + w > WORLD - 10) heading = -1;
    if (heading < 0 && left - dx - w < 10) heading = 1;
    left = Math.max(10, Math.min(WORLD - w - 10, heading > 0 ? left + width + dx : left - dx - w));
    width = w;
    const p = { x: left, y, w };
    plats.push(p);
    if (i % 4 === 2) crates.push({ x: left + w / 2, y, kind: r() < .28 ? 'med' : WEAPONS[2 + (r() * (WEAPONS.length - 2) | 0)].id, back: 0 });
    const mhp = Math.round((30 + Math.min(70, y / 300)) * L.hp);
    if (i % L.monster === L.monster - 3 && w > 75) monsters.push({ px: left, pw: w, x: left + w / 2, y, hp: mhp, max: mhp, v: 40 + r() * 40, back: 0 });
  }
  // батут примерно каждые 100 м
  for (let m = 100; m < height; m += 100) {
    let best = null;
    for (const q of plats) if (q.y > 0 && !q.top && (!best || Math.abs(q.y - m * PXM) < Math.abs(best.y - m * PXM))) best = q;
    if (best) best.tramp = best.cp ? 60 : best.w - 30;      // у края, чтобы на платформе можно было стоять
  }
  // машины, исчезающие платформы, ракеты и стены
  const walls = [];
  plats.forEach((q, k) => {
    if (k < 3 || q.cp || q.tramp) return;
    if (k % L.car === L.car - 2) { q.car = { amp: 42, per: 700 + r() * 500, ph: r() * 6.28 }; q.w = Math.max(q.w, 110 * L.width); q.x = Math.max(45, Math.min(WORLD - 45 - q.w, q.x)); }
    else if (k % L.crumble === L.crumble - 3) q.crumble = true;
    else if (k % 17 === 9) q.rocket = q.w / 2;
    if (k % 6 === 3 && !q.car) walls.push({ x: q.x + q.w / 2 < WORLD / 2 ? Math.min(WORLD - 20, q.x + q.w + 34) : Math.max(2, q.x - 52), y: q.y - 10, w: 18, h: 175 });
  });
  // ящики с патронами каждые 20 м
  for (let m = 20; m <= height; m += 20) {
    let best = null;
    for (const q of plats) if (q.y > 0 && !q.car && !q.crumble && (!best || Math.abs(q.y - m * PXM) < Math.abs(best.y - m * PXM))) best = q;
    if (best) crates.push({ x: best.x + 18, y: best.y, kind: 'ammo', back: 0 });
  }
  // броня каждые 100 м
  for (let m = 100; m <= height; m += 100) {
    let best = null;
    for (const q of plats) if (q.y > 0 && !q.car && !q.crumble && (!best || Math.abs(q.y - m * PXM) < Math.abs(best.y - m * PXM))) best = q;
    if (best) crates.push({ x: best.x + Math.min(48, best.w / 2), y: best.y, kind: 'armor', back: 0 });
  }
  // боковые платформы заполняют широкую карту (там припасы и монстры)
  const extras = [];
  const per = (WORLD - WIDTH) / 1300;
  for (const q of plats) {
    if (q.y === 0 || q.cp) continue;
    for (let n = per; n > 0; n--) {
      if (n < 1 && r() > n) break;
      const w = 90 + r() * 90, x = r() * (WORLD - w), y = q.y + (r() - .5) * 50;
      if (x < q.x + q.w + 90 && x + w > q.x - 90) continue;
      const e = { x, y, w };
      extras.push(e);
      const k = r();
      if (k < .22) crates.push({ x: x + w / 2, y, kind: k < .06 ? 'med' : k < .13 ? 'ammo' : WEAPONS[2 + (r() * (WEAPONS.length - 2) | 0)].id, back: 0 });
      else if (k < .32) monsters.push({ px: x, pw: w, x: x + w / 2, y, hp: 50 * L.hp, max: 50 * L.hp, v: 40 + r() * 40, back: 0 });
    }
  }
  // препятствия на платформах: каждый вид выпадает с равным шансом
  const spikes = [], saws = [], fans = [], lasers = [], rocks = [], fires = [], hammers = [], bees = [], gloves = [], holes = [];
  const KINDS = ['spikes', 'saws', 'conveyor', 'ice', 'slime', 'fan', 'laser', 'rock', 'fire', 'hammer', 'blink', 'bees', 'glove', 'hole'];
  const side = (q, d) => Math.max(8, Math.min(WORLD - 8, r() < .5 ? q.x - d : q.x + q.w + d));
  plats.forEach((q, k) => {
    if (k < 4 || q.cp || q.tramp || q.rocket || q.car || q.crumble) return;
    if (r() >= Math.min(.7, L.haz * 1.15)) return;
    const kind = KINDS[r() * KINDS.length | 0];
    if (kind === 'spikes') { if (q.w >= 100) spikes.push({ q, off: q.w - 28 }); }
    else if (kind === 'saws') { if (q.w >= 120) saws.push({ q, per: 500 + r() * 400, ph: r() * 6 }); }
    else if (kind === 'conveyor') q.conveyor = (r() < .5 ? -1 : 1) * 85;
    else if (kind === 'ice') q.ice = true;
    else if (kind === 'slime') q.slime = true;
    else if (kind === 'fan') fans.push({ x: Math.max(0, Math.min(WORLD - 60, r() < .5 ? q.x - 75 : q.x + q.w + 15)), y: q.y - 40, w: 60, h: 230 });
    else if (kind === 'laser') lasers.push({ x: side(q, 28), y: q.y - 20, h: 110, ph: r() * 3000 });
    else if (kind === 'rock') rocks.push({ x: q.x + q.w * (.2 + r() * .6), top: q.y + 330, bottom: q.y - 40, per: 2600 + r() * 1800, ph: r() * 4000 });
    else if (kind === 'fire') { if (q.w >= 100) fires.push({ q, off: q.w * (.55 + r() * .25), ph: r() * 3000 }); }
    else if (kind === 'hammer') { if (q.w >= 100) hammers.push({ q, len: 105, per: 600 + r() * 300, ph: r() * 6 }); }
    // две пропадающие платформы подряд не ставим, и под монстром платформа не пропадает
    else if (kind === 'blink') { if (!plats[k - 1].blink && !monsters.some(m => m.y === q.y && m.px === q.x)) q.blink = { ph: r() * 3800 }; }
    else if (kind === 'bees') bees.push({ x: q.x + q.w / 2, y: q.y + 52, rx: Math.min(70, q.w / 2), per: 420 + r() * 300, ph: r() * 6 });
    else if (kind === 'glove') { const dir = q.x + q.w / 2 < WORLD / 2 ? -1 : 1; gloves.push({ x: Math.max(14, Math.min(WORLD - 14, dir > 0 ? q.x - 34 : q.x + q.w + 34)), y: q.y + 18, dir, ph: r() * 2600 }); }
    else holes.push({ x: side(q, 55), y: q.y + 55 });
  });
  return { plats, extras, all: plats.concat(extras), crates, monsters, walls, spikes, saws, fans, lasers, rocks, fires, hammers, bees, gloves, holes, top, world: WORLD };
}
// где сейчас платформа (машины ездят, время у всех общее)
const twX = q => q.car ? q.x + Math.sin(nowS() / q.car.per + q.car.ph) * q.car.amp : q.x;
function weatherPlan(seed, height, choice) {
  const r = mulberry(seed + 7), n = Math.ceil(height / 250) + 1;
  if (choice !== 'mix') return Array(n).fill(choice);
  const order = ['clear'];
  const all = ['wind', 'snow', 'rain', 'clear'];
  while (order.length < n) { const x = all[r() * 4 | 0]; if (x !== order[order.length - 1]) order.push(x); }
  return order;
}
const WNAME = { clear: 'wClear', wind: 'wWind', snow: 'wSnow', rain: 'wRain' };
const SKY = { clear: '#63d6ff', wind: '#9fd0e6', snow: '#c4d6ee', rain: '#5d7289' };

/* ---------- как выглядят выстрелы ---------- */
const BEAMS = { laser: 'laser', lightning: 'zap', sniper: 'rail' };
const BULLETS = ['pistol', 'revolver', 'smg', 'rifle', 'minigun', 'shotgun', 'twin', 'nail'];
const ROCKETS = ['bazooka', 'megazooka'];
const STICKS = ['bow', 'crossbow', 'spear', 'dart'];
const EMOJI_SHOT = { tomato: '🍅', banana: '🍌', boomerang: '🪃', egg: '🥚', carrot: '🥕', fish: '🐟', icecream: '🍦', pumpkin: '🎃', cluster: '🧨', grenade: '💣', icenade: '🧊', molotov: '🔥', disc: '💿', fireworks: '🎇', mine: '💣' };
function drawShot(c, b, x, y, time) {
  const w = b.w, a = Math.atan2(-b.vy, b.vx), r = w.size || 4;
  c.save(); c.translate(x, y);
  if (BULLETS.includes(w.id)) {                       // пуля с трассирующим следом
    c.rotate(a);
    const g = c.createLinearGradient(-34, 0, 4, 0); g.addColorStop(0, 'rgba(255,160,0,0)'); g.addColorStop(1, 'rgba(255,230,120,.95)');
    c.fillStyle = g; c.fillRect(-34, -1.6, 34, 3.2);
    c.fillStyle = w.id === 'nail' ? '#cfd8dc' : '#c9962c'; c.strokeStyle = '#1b1b2e'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-3, -3); c.lineTo(4, -3); c.quadraticCurveTo(10, 0, 4, 3); c.lineTo(-3, 3); c.closePath(); c.fill(); c.stroke();
  } else if (ROCKETS.includes(w.id)) {                // ракета с огнём
    c.rotate(a); const k = w.id === 'megazooka' ? 1.5 : 1; c.scale(k, k);
    c.fillStyle = Math.random() < .5 ? '#ffd23f' : '#ff6b1f'; c.beginPath(); c.moveTo(-10, -4); c.lineTo(-22 - Math.random() * 8, 0); c.lineTo(-10, 4); c.fill();
    c.strokeStyle = '#1b1b2e'; c.lineWidth = 1.5;
    c.fillStyle = '#78909c'; c.beginPath(); c.rect(-10, -4, 18, 8); c.fill(); c.stroke();
    c.fillStyle = '#e53935'; c.beginPath(); c.moveTo(8, -4); c.lineTo(17, 0); c.lineTo(8, 4); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-10, -4); c.lineTo(-14, -9); c.lineTo(-5, -4); c.moveTo(-10, 4); c.lineTo(-14, 9); c.lineTo(-5, 4); c.fill(); c.stroke();
  } else if (STICKS.includes(w.id)) {                 // стрела, копьё, дротик
    c.rotate(a); const len = w.id === 'spear' ? 34 : w.id === 'dart' ? 14 : 24;
    c.strokeStyle = '#6d4c41'; c.lineWidth = w.id === 'spear' ? 3.5 : 2; c.beginPath(); c.moveTo(-len, 0); c.lineTo(2, 0); c.stroke();
    c.fillStyle = '#b0bec5'; c.beginPath(); c.moveTo(0, -4); c.lineTo(10, 0); c.lineTo(0, 4); c.closePath(); c.fill();
    c.fillStyle = w.col; c.beginPath(); c.moveTo(-len, 0); c.lineTo(-len - 6, -5); c.lineTo(-len + 4, 0); c.lineTo(-len - 6, 5); c.fill();
  } else if (EMOJI_SHOT[w.id]) {                      // летящие предметы крутятся
    if (w.id === 'carrot') c.rotate(a + .5);
    else if (w.id === 'fish') { c.rotate(a); if (b.vx < 0) c.scale(1, -1); }
    else if (!w.mine) c.rotate(b.age * 9);
    WART.draw(c, w.id, 0, 0, (w.size || 6) * 2 + 12);
  } else if (w.id === 'flame') {                      // языки пламени
    const k = Math.min(1, b.age / (w.life || .35));
    c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,${200 - k * 150 | 0},30,${.8 - k * .6})`;
    c.beginPath(); c.arc(0, 0, 5 + k * 14, 0, 7); c.fill();
  } else if (w.id === 'water') {
    c.rotate(a); c.fillStyle = 'rgba(40,140,255,.85)'; c.beginPath(); c.ellipse(0, 0, 7, 3.2, 0, 0, 7); c.fill();
  } else if (w.id === 'bubble') {
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 1.5; c.fillStyle = 'rgba(180,225,255,.35)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-r * .35, -r * .35, r * .22, 0, 7); c.fill();
  } else if (w.id === 'plasma' || w.id === 'rainbow') {   // светящийся шар
    const col = w.id === 'rainbow' ? `hsl(${(time / 3 + b.x) % 360},100%,60%)` : '#b66bff';
    c.globalAlpha = .35; c.fillStyle = col; c.beginPath(); c.arc(0, 0, r * 2.1, 0, 7); c.fill();
    c.globalAlpha = 1; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, r * .45, 0, 7); c.fill();
  } else if (w.id === 'sonic') {
    c.rotate(a); c.strokeStyle = 'rgba(190,150,255,.85)'; c.lineWidth = 3;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-i * 9, 0, 18 - i * 3, -.9, .9); c.stroke(); }
  } else if (w.id === 'star') {
    c.rotate(b.age * 20); c.fillStyle = '#cfd8dc'; c.strokeStyle = '#1b1b2e'; c.lineWidth = 1; c.beginPath();
    for (let i = 0; i < 8; i++) { const rr = i % 2 ? 2.5 : 8; c.lineTo(Math.cos(i * Math.PI / 4) * rr, Math.sin(i * Math.PI / 4) * rr); }
    c.closePath(); c.fill(); c.stroke();
  } else if (w.melee) {                               // взмах мечом или молотом
    c.rotate(a); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = w.id === 'hammer' ? 8 : 4; c.beginPath(); c.arc(-14, 0, r + 12, -1.1, 1.1); c.stroke();
  } else if (w.id === 'cannon') {
    c.fillStyle = '#263238'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#90a4ae'; c.beginPath(); c.arc(-r * .3, -r * .3, r * .28, 0, 7); c.fill();
  } else {
    c.fillStyle = w.col; c.strokeStyle = '#1b1b2e'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
  }
  c.restore();
}
function drawBeam(c, f, sy) {
  const k = 1 - f.age / f.life, x1 = f.x, y1 = sy(f.y), x2 = f.tx, y2 = sy(f.ty);
  c.save(); c.lineCap = 'round'; c.globalCompositeOperation = 'lighter';
  const path = jag => { c.beginPath(); c.moveTo(x1, y1); if (jag) for (let i = 1; i < 12; i++) c.lineTo(x1 + (x2 - x1) * i / 12 + (Math.random() - .5) * 18, y1 + (y2 - y1) * i / 12 + (Math.random() - .5) * 18); c.lineTo(x2, y2); };
  const col = f.kind === 'laser' ? '255,40,80' : f.kind === 'zap' ? '90,220,255' : '255,240,200';
  for (const [width, alpha] of f.kind === 'rail' ? [[7, .15], [3, .5], [1.2, 1]] : [[16, .18], [7, .5], [2.4, 1]]) {
    c.strokeStyle = width < 3 ? `rgba(255,255,255,${k})` : `rgba(${col},${alpha * k})`; c.lineWidth = width * (f.kind === 'zap' ? .7 : 1); path(f.kind === 'zap'); c.stroke();
  }
  c.fillStyle = `rgba(${col},${k})`; c.beginPath(); c.arc(x2, y2, 10 * k + 3, 0, 7); c.fill();
  c.restore();
}

// эмодзи рисуются медленно, поэтому каждый значок один раз сохраняется картинкой
const emojiCache = new Map();
function fastEmoji(ctx) {
  const plain = ctx.fillText.bind(ctx);
  ctx.fillText = (text, x, y, max) => {
    if (max !== undefined || ctx.textAlign !== 'center' || ctx.textBaseline !== 'alphabetic' || text.length > 4 || !/\p{Extended_Pictographic}/u.test(text)) return max === undefined ? plain(text, x, y) : plain(text, x, y, max);
    const size = parseInt(ctx.font, 10) || 16, key = text + size;
    let img = emojiCache.get(key);
    if (!img) {
      img = document.createElement('canvas'); img.width = img.height = size * 4;
      const g = img.getContext('2d'); g.scale(2, 2); g.textAlign = 'center'; g.font = size + 'px Segoe UI Emoji'; g.fillStyle = '#000'; g.fillText(text, size, size * 1.4);
      if (emojiCache.size > 200) emojiCache.clear();
      emojiCache.set(key, img);
    }
    ctx.drawImage(img, x - size, y - size * 1.4, size * 2, size * 2);
  };
  return ctx;
}

/* ---------- игра ---------- */
Engines.tower = () => {
  const cfg = S.settings, H = cfg.height, WORLD = cfg.mapw || 2400, AMMO = 20, lv = buildTower(S.content.seed, H, cfg.diff, WORLD), plan = weatherPlan(S.content.seed, H, cfg.weather);
  const places = placePlan(S.content.seed, H, cfg.place), level = LEVELS[cfg.diff] || LEVELS.medium;
  const placeAt = y => PLACES[places[Math.min(places.length - 1, Math.max(0, y / PXM / 250 | 0))]];
  const BY = Object.fromEntries(WEAPONS.map(w => [w.id, w]));
  const wname = w => w[LANG] || w.ru;
  const mineRow = S.players.find(p => p.id === me.id) || {};
  const p = { x: WORLD / 2 - 100 + (mineRow.idx || 0) * 37 % 200, y: 0, vx: 0, vy: 0, face: 1, ground: true, jumps: 0, slow: 0, walk: 0, squash: 0, inv: 0 };
  const inv = {};                                       // в начале оружия нет: его берут с 10 м
  BY.none = { id: 'none', ico: '', ru: 'Без оружия', en: 'No weapon', uz: "Qurolsiz", melee: true, cd: 1e9, cost: 0, col: '#fff' };
  const ARM_AT = 10;
  let taken = new Set(), claim = null, armed = false, lockSaid = 0;
  const canArm = () => god || best >= ARM_AT;
  function locked() { if (time - lockSaid > 2500) { lockSaid = time; say(t('twFrom10'), 2000); } }
  let camX = Math.max(0, Math.min(WORLD - WIDTH, p.x - WIDTH / 2)), rotIdx = 0, rotId = '';
  const E = {};
  // команды: свои не мишени
  const teamsOn = cfg.towerTeams === 'on', myTeam = mineRow.team || 0;
  const foes = () => Object.entries(others).filter(([, o]) => !teamsOn || (o.team || 0) !== myTeam);
  // босс на вершине
  const bossOn = cfg.towerBoss !== 'off', topPlat = lv.plats.find(q => q.top) || lv.plats[lv.plats.length - 1];
  let boss = null, fireballs = [], bossShotAt = 0, bossSaid = false;
  const bossAlive = () => bossOn && !(boss && boss.hp <= 0);
  // дракон летит по большой восьмёрке, разгоняется и тормозит как живой; при пикировании бросается вниз
  const patrol = () => { const t0 = nowS() / 1000; return { x: topPlat.x + topPlat.w / 2 + Math.sin(t0 * .62) * 330, y: topPlat.y + 155 + Math.sin(t0 * 1.24) * 70 }; };
  const drg = Object.assign(patrol(), { vx: 0, vy: 0, face: 1, side: 1, tilt: 0, flap: 0, look: 0, dive: null });
  const bossPos = () => ({ x: drg.x, y: drg.y });
  function flyDragon(dt) {
    let goal = patrol(), pull = 5, drag = 2.8, top = 330;
    const d = drg.dive;
    if (d) {
      d.t += dt;
      if (d.t < d.warn) { goal = { x: d.x - d.dir * 230, y: d.y + 210 }; pull = 9; drag = 5; }          // замах: набирает высоту
      else if (d.t < d.warn + .9) { goal = { x: d.x + d.dir * 160, y: d.y - 10 }; pull = 16; drag = 3; top = 800; }
      else drg.dive = null;
    }
    drg.vx += ((goal.x - drg.x) * pull - drg.vx * drag) * dt;
    drg.vy += ((goal.y - drg.y) * pull - drg.vy * drag) * dt;
    const v = Math.hypot(drg.vx, drg.vy);
    if (v > top) { drg.vx *= top / v; drg.vy *= top / v; }
    drg.x += drg.vx * dt; drg.y += drg.vy * dt;
    // поворачивается плавно, смотрит по направлению полёта, а перед атакой — на цель
    const tx = atk ? atk.x : p.x, ty = atk ? atk.y : p.y;
    const want = atk ? Math.sign(tx - drg.x) || 1 : Math.abs(drg.vx) > 40 ? Math.sign(drg.vx) : drg.side;
    drg.side = want;
    drg.face += (want - drg.face) * Math.min(1, dt * 5);
    drg.tilt += (Math.max(-.5, Math.min(.5, -drg.vy / 600)) - drg.tilt) * Math.min(1, dt * 6);
    drg.flap += dt * (drg.dive && drg.dive.t > drg.dive.warn ? 2.5 : drg.vy > 25 ? 11 : drg.vy < -70 ? 3.5 : 7);   // вверх — машет чаще, вниз — планирует
    const aim = Math.max(-.8, Math.min(.8, Math.atan2(drg.y - ty - 20, Math.abs(tx - drg.x) + 40)));
    drg.look += (aim - drg.look) * Math.min(1, dt * 4);
  }
  const bossNear = (x, y, r) => { if (!bossAlive()) return false; const q = bossPos(); return Math.hypot(q.x - x, q.y - y) < r + 55; };
  // призрак: прошлый рекорд этого ученика
  const record = Math.min(H, mineRow.best || 0);
  let beaten = false;
  // учитель: всё оружие без счёта патронов, бесконечная энергия, три высоких прыжка, погода не мешает
  const god = !!mineRow.god, MAXJ = god ? 3 : 2, BOOST = god ? 1.3 : 1;
  if (god) for (const w of WEAPONS) inv[w.id] = Infinity;
  const skinNow = () => god ? SUPER : mySkin();
  let cur = god ? 'pistol' : 'none', energy = cfg.energy != null ? cfg.energy : 600, hp = 100, deaths = null, cp = { x: p.x, y: 0, m: 0 }, best = 0, kills = 0;
  let armor = 0, armorNew = false, armorAt = -999;
  let frameDt = 1 / 60, others = {}, bullets = [], booms = [], outShots = [], outHits = [], selfDmg = 0, heal = 0;
  let beams = [], flashes = [], support = [], request = null, strikes = 0, nuke = false, shakeUntil = 0, whiteUntil = 0, recoilAt = -999;
  let cv, c, camY = -60, time = 0, lastShot = 0, firing = false, mouse = null, keys = {}, net = 0, busy = false, overlay = null;
  let msg = '', msgUntil = 0, feed = [], parts = [], reachedTop = false, finishSent = false, finishNow = false;
  const say = (text, ms) => { msg = text; msgUntil = time + (ms || 2200); };
  let flying = false, gift = null, drops = [];
  // задания: три сразу, после выполнения приходит новое; награда — энергия, броня или здоровье
  const QDEF = [['monsters', 3], ['meds', 2], ['weapons', 2], ['sums', 4], ['height', 40], ['kills', 1]];
  const qr = mulberry((S.content.seed | 0) + (mineRow.idx || 0) * 131);
  let quests = [], qDone = 0, qFlash = 0;
  const newQuest = () => {
    const have = new Set(quests.map(q => q.k)), pool = QDEF.filter(d => !have.has(d[0]) && (d[0] !== 'kills' || cfg.pvp !== 'off'));
    const d = pool[(qr() * pool.length) | 0]; if (!d) return;
    const n = d[0] === 'height' ? Math.min(60, d[1] + qDone * 5) : d[1] + (d[0] === 'kills' ? 0 : Math.floor(qDone / 3));
    quests.push({ k: d[0], n, have: 0, base: d[0] === 'height' ? best : 0, rw: ['energy', 'armor', 'heal'][(qr() * 3) | 0] });
  };
  function quest(kind, add) {
    if (god) return;
    for (const q of quests) {
      if (q.k !== kind) continue;
      q.have = kind === 'height' ? Math.max(0, add - q.base) : q.have + add;
      if (q.have >= q.n) {
        quests = quests.filter(x => x !== q); qDone++; qFlash = time + 2500;
        if (q.rw === 'energy') energy += 300; else if (q.rw === 'armor') { armor = 3; armorNew = true; } else { hp = 100; heal += 100; }
        say(`${t('q_done')} ${t('qr_' + q.rw)}`, 2600); sfx('save'); newQuest();
      }
    }
  }
  const qText = q => q.k === 'height' ? t('q_height', { n: q.n }) : t('q_' + q.k);
  for (let i = 0; i < 3; i++) newQuest();
  let forced = null, tornado = null, bolts = [], power = null;      // то, что вызвал учитель
  const zone = () => (forced && forced.until > time) ? forced.weather : plan[Math.min(plan.length - 1, Math.max(0, p.y / PXM / 250 | 0))];
  const physZone = () => (typeof god !== 'undefined' && god ? 'calm' : zone());     // для движения; картинка погоды остаётся

  /* --- оружие --- */
  function shoot(angle) {
    const w = BY[cur];
    if (overlay) return;
    if (cur === 'none') { if (!canArm()) locked(); else if (time - lockSaid > 2500) { lockSaid = time; say(t('twNoW'), 2000); } return; }
    if (time - lastShot < w.cd) return;
    if (!(inv[cur] > 0)) { sfx('empty'); nextWeapon(); return; }
    const cost = w.melee ? 2 : 4;
    if (energy < cost) { say(t('twNoE')); return; }
    lastShot = time; energy -= cost;
    if (inv[cur] !== Infinity) { inv[cur]--; if (inv[cur] <= 0) { say(t('twNoAmmo'), 900); nextWeapon(); } else drawBar(); }
    const x = p.x + Math.cos(angle) * 20, y = p.y + 20 + Math.sin(angle) * 8;
    spawnShot(w, x, y, angle, true);
    outShots.push({ w: w.id, x, y, a: angle });
    p.face = Math.cos(angle) >= 0 ? 1 : -1;
    sfx(shotSound(w), .8);
  }
  function nextWeapon() {
    const have = WEAPONS.find(w => w.id !== cur && !w.melee && inv[w.id] > 0) || WEAPONS.find(w => w.id !== cur && inv[w.id] > 0);
    cur = have ? have.id : 'none'; drawBar();
  }
  function loseHp(amount) {                 // сервер считает то же самое, здесь — для мгновенного отклика
    if (god) return;
    selfDmg += amount;
    if (armor > 0) { armor--; armorAt = time; sfx('clang'); } else { hp -= amount; sfx('hurt'); }
  }
  // урон от препятствий (не чаще раза в секунду)
  function hurt(amount, vx, vy) {
    if (god || time < p.inv) return;
    p.inv = time + 1000; loseHp(amount); p.vx = vx; p.vy = vy; p.ground = false; p.on = null;
    burst(p.x, p.y + 16, '#ff3b3b', 8);
  }
  function hazards(dt) {
    for (const k of lv.spikes) {
      const x = twX(k.q) + k.off;
      if (Math.abs(p.x - (x + 13)) < 20 && p.y >= k.q.y - 2 && p.y < k.q.y + 12) hurt(level.hit, p.x < x + 13 ? -260 : 260, 380);
    }
    for (const k of lv.saws) {
      const x = sawX(k);
      if (Math.hypot(p.x - x, p.y + 14 - (k.q.y + 8)) < 28) hurt(level.hit, p.x < x ? -300 : 300, 340);
    }
    for (const k of lv.lasers) if (laserOn(k) && Math.abs(p.x - k.x) < 16 && p.y + 34 > k.y && p.y < k.y + k.h) hurt(level.hit, p.x < k.x ? -300 : 300, 200);
    for (const k of lv.rocks) if (Math.hypot(p.x - k.x, p.y + 18 - rockY(k)) < 28) hurt(level.hit, 0, -80);
    for (const k of lv.fans) if (p.x > k.x && p.x < k.x + k.w && p.y > k.y && p.y < k.y + k.h) { p.vy = Math.min(430, p.vy + 3200 * dt); p.jumps = 0; p.ground = false; }
    for (const k of lv.fires) { const x = twX(k.q) + k.off; if (fireOn(k) && Math.abs(p.x - x) < 18 && p.y >= k.q.y - 4 && p.y < k.q.y + 55) hurt(level.hit, p.x < x ? -260 : 260, 360); }
    for (const k of lv.hammers) { const h = hammerPos(k); if (Math.hypot(p.x - h.x, p.y + 18 - h.y) < 30) hurt(level.hit, p.x < h.x ? -420 : 420, 300); }
    for (const k of lv.bees) { const b = beePos(k); if (Math.hypot(p.x - b.x, p.y + 18 - b.y) < 24) hurt(Math.round(level.hit * .6), p.x < b.x ? -220 : 220, 220); }
    for (const k of lv.gloves) { const x = k.x + k.dir * gloveExt(k); if (gloveExt(k) > 20 && Math.hypot(p.x - x, p.y + 18 - k.y) < 28) hurt(Math.round(level.hit * .5), k.dir * 520, 260); }
    // чёрная дыра затягивает издалека; в самой середине больно и выплёвывает
    if (!god && time > (p.holeCd || 0)) for (const k of lv.holes) {
      const dx = k.x - p.x, dy = k.y - (p.y + 18), d = Math.hypot(dx, dy);
      if (d > HOLE.r) continue;
      if (d < 26) { p.holeCd = time + 1600; hurt(Math.round(level.hit * 1.5), dx > 0 ? -430 : 430, 520); burst(k.x, k.y, '#b455ff', 18); sfx('boom', .6); break; }
      const near = 1 - d / HOLE.r, pull = HOLE.pull * (.35 + .65 * near) * dt;
      p.x = Math.max(16, Math.min(WORLD - 16, p.x + dx / d * pull)); p.y = Math.max(0, p.y + dy / d * pull * .8);
      if (dy > 0) { p.vy += 1650 * (.55 + near) * (dy / d) * dt; if (near > .3) { p.ground = false; p.on = null; } }      // поднимает над платформой
      if (Math.random() < .3) parts.push({ x: p.x + (Math.random() - .5) * 20, y: p.y + 20, vx: dx / d * 220, vy: dy / d * 220, age: .2, col: '#c58bff' });
    }
  }
  // огонь: 0,9 с горит, перед этим искры
  const fireT = k => (time + k.ph) % 3000, fireOn = k => fireT(k) < 900;
  const hammerPos = k => { const a = Math.sin(time / k.per + k.ph), px = twX(k.q) + k.q.w / 2, py = k.q.y + 135; return { px, py, x: px + Math.sin(a) * k.len, y: py - Math.cos(a) * k.len }; };
  const beePos = k => ({ x: k.x + Math.cos(time / k.per + k.ph) * k.rx, y: k.y + Math.sin(time / k.per * 2 + k.ph) * 20 });
  // перчатка: быстро выстреливает на 80 пикселей и медленно возвращается
  const gloveExt = k => { const t0 = (time + k.ph) % 2600; return t0 < 150 ? t0 / 150 * 80 : t0 < 500 ? 80 : t0 < 900 ? (900 - t0) / 400 * 80 : 0; };
  // пропадающая платформа: 2,8 с есть (в конце мигает), 1 с нет
  const blinkT = q => (time + q.blink.ph) % 3800, blinkOff = q => !!q.blink && blinkT(q) > 2800;
  const HOLE = { easy: { r: 160, pull: 230 }, medium: { r: 195, pull: 300 }, hard: { r: 220, pull: 360 } }[cfg.diff] || { r: 195, pull: 300 };
  const sawX = k => twX(k.q) + k.q.w / 2 + Math.sin(time / k.per + k.ph) * (k.q.w / 2 - 14);
  const laserOn = k => (time + k.ph) % 3200 < 1100;
  const rockY = k => k.top - ((time + k.ph) % k.per) / k.per * (k.top - k.bottom);
  function spawnShot(w, x, y, angle, mine, from) {
    if (!w.melee) flashes.push({ x: x + Math.cos(angle) * 14, y: y + Math.sin(angle) * 14, a: angle, age: 0, big: !!w.boom || w.id === 'shotgun' });
    if (BULLETS.includes(w.id)) parts.push({ x, y: y + 4, vx: -Math.cos(angle) * 60 + (Math.random() - .5) * 50, vy: 160, age: 0, col: '#d4a52c' });   // гильза
    if (mine) { recoilAt = time; if (w.boom || w.id === 'sniper' || w.id === 'shotgun') shakeUntil = time + 120; }
    if (BEAMS[w.id]) {
      const dx = Math.cos(angle), dy = Math.sin(angle);
      let d = 24, end = 760, hitDone = false;
      const probe = { w, x, y, hit: new Set(), mine };
      for (; d < 760 && !hitDone; d += 10) {
        probe.x = x + dx * d; probe.y = y + dy * d;
        const onMonster = lv.monsters.some(m => !m.back && Math.hypot(m.x - probe.x, m.y + 14 - probe.y) < 18);
        const onPlayer = (cfg.pvp !== 'off' && foes().some(([, o]) => Math.hypot(o.dx - probe.x, o.dy + 20 - probe.y) < 20)) || bossNear(probe.x, probe.y, 0);
        if (onMonster || onPlayer) { if (mine) hitThings(probe, 12, Math.sign(dx)); end = d; hitDone = true; }
      }
      beams.push({ x, y, tx: x + dx * end, ty: y + dy * end, age: 0, life: w.id === 'sniper' ? .35 : .16, kind: BEAMS[w.id] });
      burst(x + dx * end, y + dy * end, w.col, 4);
      return;
    }
    for (let i = 0; i < (w.n || 1); i++) {
      const a = angle + (Math.random() - .5) * (w.spread || 0) * 2;
      bullets.push({ w, x, y, vx: Math.cos(a) * w.speed, vy: Math.sin(a) * w.speed, age: 0, life: w.life || 1.4, mine, from, hit: new Set() });
    }
    if (bullets.length > 400) bullets.splice(0, bullets.length - 400);
  }
  const autoAngle = () => {
    let bestD = 500, a = p.face > 0 ? 0 : Math.PI;
    const targets = lv.monsters.filter(m => !m.back).map(m => ({ x: m.x, y: m.y + 14 }));
    if (cfg.pvp !== 'off') for (const [, o] of foes()) targets.push({ x: o.dx, y: o.dy + 20 });
    if (bossAlive()) targets.push(bossPos());
    for (const q of targets) { const d = Math.hypot(q.x - p.x, q.y - p.y - 20); if (d < bestD) { bestD = d; a = Math.atan2(q.y - p.y - 20, q.x - p.x); } }
    return a;
  };
  function hurtMonster(m, dmg) {
    m.hp -= dmg;
    if (m.hp <= 0 && !m.back) { m.back = time + 20000; energy += 80; quest('monsters', 1); say('👾 +80 ' + t('twEnergy'), 1200); burst(m.x, m.y + 12, '#b66bff', 14); }
  }
  function hitThings(b, radius, dir) {
    for (const m of lv.monsters) if (!m.back && !b.hit.has(m) && Math.hypot(m.x - b.x, m.y + 14 - b.y) < radius + 14) { b.hit.add(m); hurtMonster(m, b.w.dmg); }
    if (!b.hit.has('BOSS') && bossNear(b.x, b.y, radius)) { b.hit.add('BOSS'); outHits.push({ to: 'BOSS', w: b.w.id, vx: 0 }); burst(b.x, b.y, '#ffb300', 8); }
    if (cfg.pvp !== 'off') for (const [id, o] of foes()) {
      if (!b.hit.has(id) && !o.safe && Math.hypot(o.dx - b.x, o.dy + 20 - b.y) < radius + 16) { b.hit.add(id); outHits.push({ to: id, w: b.w.id, vx: dir || (o.dx >= b.x ? 1 : -1) }); burst(o.dx, o.dy + 20, '#ff3b3b', 6); }
    }
    return b.hit.size > 0;
  }
  function explode(b) {
    booms.push({ x: b.x, y: b.y, r: b.w.boom, age: 0, col: b.w.eff === 'ice' ? '#9fe8ff' : '#ff9f2e' });
    sfx('boom', Math.max(.25, 1 - Math.hypot(b.x - p.x, b.y - p.y) / 1400)); burst(b.x, b.y, '#ffd23f', 18);
    if (b.mine) { b.hit = new Set(); hitThings(b, b.w.boom); }
  }
  function burst(x, y, col, n) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - .5) * 300, vy: (Math.random() - .3) * 300, age: 0, col }); if (parts.length > 200) parts.splice(0, parts.length - 200); }

  /* --- движение --- */
  // сила и направление порыва от -1.4 до 1.4: основная волна плюс резкие рывки
  const gust = () => Math.sin(time / 1700) + .4 * Math.sin(time / 410) * Math.abs(Math.sin(time / 1300));
  function jump() {
    if (overlay || p.fly || flying || S.paused) return;
    const wz = physZone(), power = (wz === 'rain' ? .93 : 1) * (!god && p.ground && p.on && p.on.slime ? .8 : 1) * BOOST;
    const wall = !p.ground ? wallAt() : null;
    if (!p.ground && p.jumps === 1 && time - (p.leftAt || -999) < 120) p.jumps = 0;       // только что сошёл с края
    if (!p.ground && !wall && p.jumps >= MAXJ) { p.wantJump = time; return; }
    const cost = Math.round((p.ground ? 12 : 18) * (wz === 'clear' ? 1.6 : 1));
    if (energy < cost) { say(t('twNoE')); return; }
    energy -= cost;
    if (p.ground) p.jumps = 0;
    if (wall) { p.vx = (p.x < wall.x + wall.w / 2 ? -1 : 1) * 240; p.jumps = 0; burst(p.x, p.y + 10, '#ffffff', 8); }
    else if (p.jumps === 1) burst(p.x, p.y, '#ffffff', 12);
    p.vy = (p.jumps === 0 ? 610 : 540) * power;
    p.jumps++; p.ground = false; p.on = null;
    sfx(p.jumps > 1 ? 'double' : 'jump', .8);
  }
  const wallAt = () => lv.walls.find(w => p.x + 15 > w.x && p.x - 15 < w.x + w.w && p.y + 30 > w.y && p.y < w.y + w.h);
  function respawn(text) {
    p.on = null; p.fly = null;
    p.x = cp.x; p.y = cp.y + 4; p.vx = p.vy = 0; hp = 100; armor = 0; p.inv = time + 1500; camX = Math.max(0, Math.min(WORLD - WIDTH, p.x - WIDTH / 2)); camY = p.y - 200; say(text);
    sfx('hurt');
  }
  function physics(dt) {
    const wz = physZone();
    if (god) energy = Math.max(energy, 9999);
    let dir = overlay ? 0 : (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const tired = energy <= 0;
    let max = tired ? 90 : 265, accel = 3400, friction = 3800;
    const slip = { easy: 360, medium: 220, hard: 140 }[cfg.diff] || 220;
    if (wz === 'snow') { accel = 700; friction = slip; }   // гололёд: долго разгоняешься и долго катишься
    if (wz === 'rain') { max *= .82; accel = 1700; friction = 3000; }    // грязь: вязко
    if (!p.ground) { accel *= .75; friction = wz === 'snow' ? 180 : 700; }
    if (p.slow > time) max *= .45;
    if (!god && p.ground && p.on) { if (p.on.ice) { accel = 420; friction = Math.min(friction, slip * .8); } if (p.on.slime) { max *= .45; accel = 1300; } }
    if (dir) {
      p.face = dir;
      if (p.vx * dir < max) p.vx += dir * accel * dt;
      if (p.vx * dir > max) p.vx -= dir * friction * dt;
      energy = Math.max(0, energy - (wz === 'clear' ? 14 : 5) * dt);
    } else p.vx -= Math.sign(p.vx) * Math.min(Math.abs(p.vx), friction * dt);
    if (wz === 'clear' && !overlay) energy = Math.max(0, energy - 4 * dt);   // жара: энергия тратится даже стоя
    p.vy = Math.max(-900, p.vy - 1650 * (placeAt(p.y).gravity || 1) * dt);
    if (p.fly) {                                    // ракета довозит ровно до платформы выше
      const tx = twX(p.fly) + p.fly.w / 2;
      p.vy = 640; p.vx = 0; p.jumps = 0; p.x += (tx - p.x) * Math.min(1, dt * 4);
      if (Math.random() < .5) burst(p.x, p.y, '#ff9f2e', 2);
      if (p.y > p.fly.y + 45) { p.x = tx; p.vy = 150; p.fly = null; }
    }
    else if (!p.ground && p.vy < -90 && wallAt()) p.vy = -90;          // скольжение по стене
    if (p.on && p.on.car) { const nx = twX(p.on); p.x += nx - p.onX; p.onX = nx; }   // машина везёт
    if (p.on && p.on.conveyor) p.x += p.on.conveyor * dt;                              // лента везёт
    if (flying) {                                   // учитель летает: без тяжести и сквозь платформы
      const up = (keys.up ? 1 : 0) - (keys.down ? 1 : 0);
      p.vy += (up * 430 - p.vy) * Math.min(1, dt * 9);
      p.vx += (dir * 430 - p.vx) * Math.min(1, dt * 9);
      p.x = Math.max(16, Math.min(WORLD - 16, p.x + p.vx * dt)); p.y = Math.max(0, p.y + p.vy * dt);
      p.ground = false; p.on = null; p.jumps = 1;
      if (Math.random() < .35) parts.push({ x: p.x + (Math.random() - .5) * 24, y: p.y + 6, vx: 0, vy: -60, age: .2, col: '#ffe9a8' });
      return;
    }
    const oy = p.y;
    const wind = wz === 'wind' ? gust() * (p.ground ? 120 : 250) : wz === 'snow' ? gust() * (p.ground ? 25 : 60) : 0;   // порывы сносят в сторону
    p.x += (p.vx + wind) * dt; p.y += p.vy * dt;
    if (p.x < 16) { p.x = 16; p.vx = 0; }
    if (p.x > WORLD - 16) { p.x = WORLD - 16; p.vx = 0; }
    const was = p.ground; p.ground = false;
    const fall = p.vy;
    if (p.vy <= 0) for (const q of lv.all) {
      const qx = twX(q);
      if (q.gone > time || blinkOff(q)) continue;
      if (q.y <= oy + .5 && q.y >= p.y && p.x + 12 > qx && p.x - 12 < qx + q.w) {
        p.y = q.y; p.vy = 0; p.ground = true; p.jumps = 0; p.on = q; p.onX = qx;
        if (q.crumble) { if (!q.t0) q.t0 = time; else if (time - q.t0 > 800) { q.gone = time + 3000; q.t0 = 0; p.ground = false; p.on = null; sfx('land'); } }
        if (q.tramp && Math.abs(p.x - (qx + q.tramp)) < 26) {       // батут: +10 м, потом можно ещё двойной прыжок
          p.vy = Math.sqrt(2 * 1650 * 10 * PXM); p.ground = false; p.on = null; q.boing = time + 250;
          burst(p.x, p.y, '#27e1ff', 14); sfx('tramp');
        }
        if (q.rocket && !(q.rocketBack > time) && Math.abs(p.x - (qx + q.rocket)) < 26) {
          let to = Math.min(lv.plats.length - 1, lv.plats.indexOf(q) + 6);
          for (let k = lv.plats.indexOf(q) + 1; k < to; k++) if (lv.plats[k].cp) { to = k; break; }
          while (lv.plats[to].blink) to--;
          q.rocketBack = time + 15000; p.fly = lv.plats[to]; if (p.fly.crumble) p.fly.gone = 0; p.ground = false; p.on = null; sfx('rocket');
        }
        break;
      }
    }
    if (!p.ground) p.on = null;
    if (p.ground && !was && fall < -380) { p.squash = Math.min(1, -fall / 800); burst(p.x, p.y + 2, 'rgba(255,255,255,.8)', 6); sfx('land', p.squash); }   // приземление
    p.squash = Math.max(0, p.squash - dt * 5);
    hazards(dt);
    // точка сохранения засчитывается, когда поднялся выше неё (даже если пролетел батутом или ракетой)
    for (const q of lv.plats) if (q.cp && q.cp > cp.m && p.y >= q.y) {
      cp = { x: q.x + q.w / 2, y: q.y, m: q.cp }; hp = 100; heal = 100; energy += 100; say(t('twSaved') + ' ' + q.cp + ' м', 2500);
      sfx('save');
    }
    if (was && !p.ground && p.jumps === 0 && p.vy <= 0) { p.jumps = 1; p.leftAt = time; }
    if (!was && p.ground && time - (p.wantJump || -999) < 130) { p.wantJump = -999; jump(); }   // нажал чуть раньше
    if (p.ground && Math.abs(p.vx) > 20) {
      const before = p.walk; p.walk += Math.abs(p.vx) * dt / 11;                     // шаг зависит от пройденного пути
      if (Math.floor(p.walk / Math.PI) !== Math.floor(before / Math.PI) && Math.abs(p.vx) > 150) parts.push({ x: p.x - p.face * 8, y: p.y + 3, vx: -p.face * 40, vy: 50, age: .25, col: 'rgba(255,255,255,.7)' });
    }
    // упал ниже последнего сохранения
    if (!god && cp.m && p.y < cp.y - 360) respawn(t('twFell'));
    const m = Math.min(H, Math.floor(p.y / PXM + .01));
    if (p.ground && m > best) { best = m; quest('height', best); }
    if (record > 20 && best > record && !beaten) { beaten = true; say(t('twBeaten'), 3500); sfx('save'); }
    if (best >= H && !reachedTop) { reachedTop = true; say(bossAlive() ? t('twKillBoss') : t('twTop'), 6000); confetti(); }
    if (god && !bossOn && !flying && p.ground && p.on && p.on.top && !finishSent) { finishSent = true; finishNow = true; say(t('twTop'), 6000); confetti(); }   // учитель дошёл до флага
  }

  /* --- мир --- */
  // дракон нападает по очереди: огнём, молнией и бомбой; сила — как выбрал учитель
  // per: пауза между атаками, warn: предупреждение, balls: огненных шаров, n: молний и бомб
  const DRAGON = {
    easy: { per: 3.8, warn: 1, dmg: 8, balls: 1, speed: 240, n: 1, range: 600 },
    medium: { per: 2.6, warn: .8, dmg: 16, balls: 3, speed: 300, n: 1, range: 700 },
    hard: { per: 1.8, warn: .65, dmg: 28, balls: 5, speed: 370, n: 3, range: 850 },
    hell: { per: 1.3, warn: .5, dmg: 40, balls: 7, speed: 440, n: 5, range: 950 }
  }[cfg.dragonLv] || { per: 2.6, warn: .8, dmg: 16, balls: 3, speed: 300, n: 1, range: 700 };
  const spots = x => Array.from({ length: DRAGON.n }, (_, i) => x + (i - (DRAGON.n - 1) / 2) * 135);
  let atk = null, atkIndex = -1;
  function bossStep(dt) {
    if (!bossOn) return;
    flyDragon(dt);
    const q = bossPos(), now = nowS() / 1000;
    const idx = Math.floor(now / DRAGON.per);
    if (bossAlive() && idx !== atkIndex) {
      atkIndex = idx;
      // учитель неуязвим, поэтому дракон охотится на учеников, если они рядом
      const prey = god ? Object.values(others).filter(o => !o.god && Math.hypot(q.x - o.x, q.y - o.y) < DRAGON.range)[0] : null;
      const tx = prey ? prey.x : p.x, ty = prey ? prey.y : p.y;
      if (Math.hypot(q.x - tx, q.y - ty) < DRAGON.range) {
        atk = { kind: ['fire', 'bolt', 'bomb', 'dive'][idx % 4], t: 0, x: tx, y: ty, done: false };
        if (atk.kind === 'dive') drg.dive = { t: 0, warn: DRAGON.warn, x: tx, y: ty, dir: tx >= drg.x ? 1 : -1, hit: false };
        sfx(atk.kind === 'bomb' ? 'whistle' : 'plane', .35);
      }
    }
    if (atk) {
      atk.t += dt;
      if (!atk.done && atk.t > DRAGON.warn) {         // предупреждение кончилось — атака
        atk.done = true;
        if (!bossAlive()) atk = null;
        else if (atk.kind === 'dive') sfx('plane', .8);
        else if (atk.kind === 'fire') {
          const a = Math.atan2(atk.y + 20 - q.y, atk.x - q.x);
          for (let i = 0; i < DRAGON.balls; i++) {
            const d = (i - (DRAGON.balls - 1) / 2) * .2;
            fireballs.push({ x: q.x + Math.cos(a) * 55, y: q.y + Math.sin(a) * 55, vx: Math.cos(a + d) * DRAGON.speed, vy: Math.sin(a + d) * DRAGON.speed, age: 0 });
          }
          sfx('flame', 1);
        } else if (atk.kind === 'bolt') {
          for (const x of spots(atk.x)) {
            bolts.push({ x, y: atk.y, age: 0 });
            if (Math.abs(p.x - x) < 55 && Math.abs(p.y - atk.y) < 90) hurt(DRAGON.dmg, p.x < x ? -250 : 250, 320);
          }
          sfx('thunder', .9);
        } else for (const x of spots(atk.x)) fireballs.push({ bomb: true, x: q.x, y: q.y - 30, vx: (x - q.x) / .8, vy: (atk.y + 20 - q.y + 30) / .8 + 260, age: 0, tx: x, ty: atk.y });
      }
      if (atk && atk.t > DRAGON.warn + .5) atk = null;
    }
    const dv = drg.dive;
    if (bossAlive() && dv && !dv.hit && dv.t > dv.warn && Math.hypot(drg.x - p.x, drg.y - p.y - 20) < 70) { dv.hit = true; hurt(DRAGON.dmg, drg.vx > 0 ? 430 : -430, 420); sfx('boom', .8); }
    for (const f of fireballs) {
      f.age += dt;
      if (f.bomb) f.vy -= 650 * dt;
      f.x += f.vx * dt; f.y += f.vy * dt;
      if (f.bomb) {
        if (f.age >= .8) {
          f.age = 9; booms.push({ x: f.tx, y: f.ty + 10, r: 90, age: 0, col: '#ff7a1a' }); burst(f.tx, f.ty + 10, '#ffd23f', 16); sfx('boom', .9);
          if (Math.hypot(p.x - f.tx, p.y - f.ty) < 95) hurt(DRAGON.dmg, p.x < f.tx ? -340 : 340, 400);
        }
      } else if (Math.hypot(f.x - p.x, f.y - p.y - 20) < 26) { f.age = 9; hurt(DRAGON.dmg, Math.sign(f.vx) * 280, 260); }
    }
    fireballs = fireballs.filter(f => f.age < 2.6);
  }
  function world(dt) {
    for (const q of god ? [] : lv.crates) {          // у учителя всё есть, находки не переключают оружие
      if (q.back && q.back > time) continue;
      q.back = 0;
      if (Math.abs(q.x - p.x) < 28 && Math.abs(q.y - p.y) < 30) {
        if (BY[q.kind]) {                        // оружие: просим у сервера — достанется только первому
          const n = lv.crates.indexOf(q);
          if (taken.has(n)) continue;
          if (!canArm()) { locked(); continue; }
          claim = n; q.back = time + 600; continue;
        }
        const gun = BY[cur].melee ? (WEAPONS.find(w => !w.melee && inv[w.id] !== undefined) || {}).id : cur;
        if (q.kind === 'ammo' && !gun) continue;
        q.back = time + 30000; sfx('pickup');
        if (q.kind === 'med') { hp = Math.min(100, hp + 50); heal += 50; say(t('twHeal')); quest('meds', 1); }
        else if (q.kind === 'armor') { q.back = time + 25000; armor = 3; armorNew = true; say(t('twArmor'), 1600); sfx('armor'); }
        else if (q.kind === 'ammo') { q.back = time + 15000; inv[gun] = (inv[gun] || 0) + AMMO; if (BY[cur].melee) cur = gun; drawBar(); say(t('twAmmo') + ' ' + wname(BY[gun]), 1400); sfx('reload'); }
      }
    }
    for (const m of lv.monsters) {
      if (m.back) { if (m.back < time) { m.back = 0; m.hp = m.max; } continue; }
      m.x += m.v * dt;
      if (m.x < m.px + 16 || m.x > m.px + m.pw - 16) { m.v = -m.v; m.x = Math.max(m.px + 16, Math.min(m.px + m.pw - 16, m.x)); }
      if (!god && Math.abs(m.x - p.x) < 26 && Math.abs(m.y - p.y) < 28 && (!m.hit || time - m.hit > 900)) {
        m.hit = time; loseHp(level.hit); p.vx = (p.x < m.x ? -1 : 1) * 320; p.vy = 260;
      }
    }
    for (const b of [...bullets]) {
      const w = b.w;
      b.age += dt;
      if (w.boomer && b.age > w.life / 2) { b.vx += (p.x - b.x) * 6 * dt; b.vy += (p.y + 20 - b.y) * 6 * dt; }
      if (w.grav) b.vy -= w.grav * dt;
      const oy = b.y;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (w.bounce || w.mine) for (const q of lv.all) if (b.vy < 0 && oy >= q.y && b.y < q.y && b.x > q.x && b.x < q.x + q.w) {
        b.y = q.y; if (w.mine) { b.vx = b.vy = 0; } else { b.vy = -b.vy * .45; b.vx *= .7; }
      }
      let done = b.age > b.life || b.x < -30 || b.x > WORLD + 30 || b.y < -80;
      if (w.boom) {
        const near = (!w.mine || b.age > .8) && (lv.monsters.some(m => !m.back && Math.hypot(m.x - b.x, m.y + 14 - b.y) < 28) || (b.mine && bossNear(b.x, b.y, 0)) || (cfg.pvp !== 'off' && (b.mine ? foes() : Object.entries(others)).some(([id, o]) => id !== b.from && Math.hypot(o.dx - b.x, o.dy + 20 - b.y) < 28)) || (!b.mine && Math.hypot(p.x - b.x, p.y + 20 - b.y) < 28));
        const wall = !w.bounce && !w.mine && lv.all.some(q => b.vy < 0 && oy >= q.y && b.y < q.y && b.x > q.x && b.x < q.x + q.w);
        if (near || wall) done = true;
        if (done) { b.hit = new Set(); if (b.mine) hitThings(b, w.boom); explode(Object.assign({}, b, { mine: false })); }
      } else if (w.melee) {
        if (b.mine) hitThings(b, w.size || 5, Math.sign(b.vx));
      } else {
        // коснулась противника или монстра — наносит урон и сразу исчезает (чужие пули тоже)
        const r = (w.size || 4) + 15;
        const monster = lv.monsters.find(m => !m.back && Math.hypot(m.x - b.x, m.y + 14 - b.y) < r);
        const foe = (b.mine ? foes() : Object.entries(others)).find(([id, o]) => id !== b.from && Math.hypot(o.dx - b.x, o.dy + 20 - b.y) < r + 3);
        if (b.mine && bossNear(b.x, b.y, w.size || 4)) { outHits.push({ to: 'BOSS', w: w.id, vx: 0 }); burst(b.x, b.y, '#ffb300', 7); sfx('hit'); bullets.splice(bullets.indexOf(b), 1); continue; }
        const meHit = !god && !b.mine && Math.hypot(p.x - b.x, p.y + 20 - b.y) < r + 3;
        if (monster || foe || meHit) {
          done = true;
          if (b.mine) {
            if (monster) hurtMonster(monster, w.dmg);
            else if (cfg.pvp !== 'off' && !foe[1].safe) outHits.push({ to: foe[0], w: w.id, vx: Math.sign(b.vx) || 1 });
          }
          burst(b.x, b.y, meHit && armor > 0 || foe && foe[1].armor > 0 ? '#ffe9a8' : '#ff3b3b', 7); sfx('hit', b.mine ? 1 : .6);
        }
      }
      if (done) bullets.splice(bullets.indexOf(b), 1);
    }
    booms = booms.filter(x => (x.age += dt) < .45);
    beams = beams.filter(f => (f.age += dt) < f.life);
    flashes = flashes.filter(f => (f.age += dt) < .07);
    for (const b of bullets) if (ROCKETS.includes(b.w.id) && Math.random() < .6) parts.push({ x: b.x, y: b.y, vx: (Math.random() - .5) * 30, vy: 70 + Math.random() * 30, age: .15, col: 'rgba(120,120,130,.7)' });
    runSupport(dt);
    bossStep(dt);
    powersStep(dt);
    for (const q of parts) { q.age += dt; q.vy -= 600 * dt; q.x += q.vx * dt; q.y += q.vy * dt; }
    parts = parts.filter(q => q.age < .6);
  }
  function give(w) {
    inv[w.id] = w.melee ? Infinity : (inv[w.id] || 0) + AMMO;
    cur = w.id; drawBar();
  }

  // каждые N секунд всем выдаётся новое случайное оружие
  function rotation() {
    if (!god && !armed && canArm()) { armed = true; say(t('twUnlocked'), 3500); sfx('save'); drawBar(); }
    if (god || !cfg.rotate || E.over || !canArm()) return;
    const idx = Math.floor(Math.max(0, nowS() - S.startAt) / (cfg.rotate * 1000));
    if (idx === rotIdx) return;
    rotIdx = idx;
    if (rotId) delete inv[rotId];
    const pool = WEAPONS.filter(w => !['pistol', 'sword'].includes(w.id) && w.id !== cur);
    const w = pool[Math.random() * pool.length | 0];
    rotId = inv[w.id] ? '' : w.id;
    inv[w.id] = w.melee ? Infinity : Math.max(AMMO, inv[w.id] || 0);
    cur = w.id; drawBar(); say(`${t('twNewW')}: ${wname(w)}`, 1800); beep(740, .12, 'triangle', .06);
  }

  /* --- артиллерия, авиация, ядерная бомба --- */
  function callStrike(kind) {
    if (overlay || E.over || request) return;
    if (kind === 'nuke' ? !nuke : strikes <= 0) { beep(160, .1, 'sawtooth', .04); return; }
    // цель: самый высокий соперник, а если стрелять по игрокам нельзя или их нет — вокруг себя
    const rival = god || cfg.pvp !== 'off' ? foes().map(([, o]) => o).sort((a, b) => b.y - a.y)[0] : null;
    request = { kind, x: Math.round(rival ? rival.x : p.x + p.face * 200), y: Math.round(rival ? rival.y : p.y) };
    if (kind === 'nuke') nuke = false; else if (!god) strikes--;
    drawSupportButtons();
  }
  function toggleFly() {
    if (!god || overlay || E.over) return;
    flying = !flying; keys.up = keys.down = false;
    if (flying) { p.vy = 200; say(t('twFlyOn'), 3500); sfx('plane', .4); }
  }
  function sendGift() {
    const to = $('#giftTo'), item = $('#giftItem');
    if (!god || !to || E.over) return;
    gift = { to: to.value, item: item.value };
    if (to.value === 'drop') {                 // из воздуха подарок падает на платформу под учителем
      let y = 0;
      for (const q of lv.all) { const qx = twX(q); if (!q.car && !q.crumble && !q.blink && q.y <= p.y + 4 && q.y > y && p.x > qx && p.x < qx + q.w) y = q.y; }
      gift.x = Math.round(p.x); gift.y = Math.round(y);
    }
    say(to.value === 'drop' ? `${item.options[item.selectedIndex].text} 📍` : `${t('twGiven')}: ${item.options[item.selectedIndex].text} → ${to.options[to.selectedIndex].text}`, 2000); sfx('pickup');
  }
  function receiveGift(item) {
    if (item === 'armor') { armor = 3; sfx('armor'); say(`${t('twGift')}: ${t('twArmorGift')}`, 2500); }
    else if (item === 'energy') { energy += 500; sfx('pickup'); say(`${t('twGift')}: ${t('twEnergyGift')}`, 2500); }
    else if (item === 'med') { hp = 100; sfx('pickup'); say(`${t('twGift')}: ${t('twMedGift')}`, 2500); }
    else if (item === 'ammo') { const id = BY[cur].melee ? 'pistol' : cur; inv[id] = (inv[id] || 0) + AMMO; if (cur === 'none') cur = id; drawBar(); sfx('reload'); say(`${t('twGift')}: ${t('twAmmoGift')}`, 2500); }
    else if (BY[item]) { give(BY[item]); sfx('pickup'); say(`${t('twGift')}: ${wname(BY[item])}`, 2500); }
  }
  // список получателей в панели учителя обновляется, когда входят новые ученики
  function giftList() {
    const sel = $('#giftTo'); if (!sel) return;
    const kids = S.players.filter(q => !q.god), key = kids.map(q => q.id).join();
    if (sel._k === key) return;
    sel._k = key; const keep = sel.value;
    sel.innerHTML = `<option value="drop">${t('twHere')}</option>` + kids.map(q => `<option value="${q.id}">${esc(q.name)}</option>`).join('');
    if ([...sel.options].some(o => o.value === keep)) sel.value = keep;
  }
  function callPower(kind) {
    if (!god || overlay || E.over || S.paused) return;
    power = kind;
  }
  function addPower(e) {
    const kind = e.kind.slice(3);
    say(`${t('pw_' + kind)}!` + (god ? '' : ` (${e.name})`), 2500);
    if (kind === 'lightning') {
      const targets = Object.values(others).filter(o => !o.god).map(o => ({ x: o.x, y: o.y }));
      if (!god) targets.push({ x: p.x, y: p.y });
      for (const q of targets) bolts.push({ x: q.x, y: q.y, age: 0 });
      for (let i = 0; i < 3; i++) bolts.push({ x: p.x + (i - 1) * 260 + (Math.random() - .5) * 90, y: p.y - 30, age: 0 });   // видно всегда
      sfx('thunder', 1);
      if (!god) shakeUntil = time + 350;
    } else if (kind === 'tornado') {
      tornado = { x: p.x - 520, until: time + e.dur * 1000 }; sfx('plane');
    } else {
      forced = { weather: { thunder: 'rain', ice: 'snow', storm: 'wind' }[kind], kind, until: time + e.dur * 1000, next: time + 800 };
      if (kind === 'thunder') sfx('thunder', 1);
    }
  }
  function powersStep(dt) {
    bolts = bolts.filter(b => (b.age += dt) < .6);
    if (tornado) {
      tornado.x += 150 * dt;
      if (tornado.x > p.x + 520) tornado.x = p.x - 520;                 // возвращается, пока не закончится время
      if (!god && !p.fly && Math.abs(p.x - tornado.x) < 75) {          // подхватывает и крутит
        p.vy = Math.min(380, p.vy + 3000 * dt); p.vx = (tornado.x - p.x) * 5 + Math.sin(time / 90) * 320; p.ground = false; p.on = null; p.jumps = 1;
      }
      if (time > tornado.until) tornado = null;
    }
    if (forced && forced.until > time && forced.kind === 'thunder' && time > forced.next) {   // удары молний во время грозы
      forced.next = time + 1500;
      const hitMe = !god && Math.random() < .3, x = hitMe ? p.x : p.x + (Math.random() - .5) * 700;
      bolts.push({ x, y: p.y, age: 0 }); sfx('thunder', .5);
      if (hitMe) hurt(10, (Math.random() - .5) * 300, 240);
    }
  }
  function drawPowers() {                                               // в координатах мира
    for (const b of bolts) {
      const k = 1 - b.age / .6, y = sy(b.y);
      c.strokeStyle = `rgba(255,255,255,${k})`; c.lineWidth = 5; c.beginPath(); let x = b.x - 20; c.moveTo(x, y - 520);
      for (let i = 1; i < 12; i++) { x += ((i * 53 + b.x | 0) % 50) - 25; c.lineTo(x, y - 520 + i * 44); }
      c.lineTo(b.x, y - 20); c.stroke();
      c.strokeStyle = `rgba(120,200,255,${k * .6})`; c.lineWidth = 14; c.stroke();
      c.fillStyle = `rgba(255,255,200,${k})`; c.beginPath(); c.arc(b.x, y - 14, 34 * k + 6, 0, 7); c.fill();
    }
    if (tornado) {
      const base = sy(p.y - 40);
      for (let i = 0; i < 16; i++) {
        const w = 18 + i * 9, y = base - i * 26, off = Math.sin(time / 110 + i * .7) * (6 + i);
        c.strokeStyle = `rgba(90,100,125,${.85 - i * .025})`; c.lineWidth = 9; c.beginPath(); c.ellipse(tornado.x + off, y, w, 9, 0, time / 70 + i, time / 70 + i + 5); c.stroke();
      }
      c.font = '18px Segoe UI Emoji'; c.textAlign = 'center'; c.fillStyle = '#000';
      for (let i = 0; i < 9; i++) c.fillText(i % 2 ? '🍂' : '🪵', tornado.x + Math.cos(time / 130 + i * 2) * (30 + i * 12), base - i * 42);
    }
  }
  function addSupport(e) {
    if (e.kind.startsWith('pw_')) { addPower(e); return; }
    support.push({ kind: e.kind, r: e.r || 200, x: e.x, y: e.y, mine: e.by === me.id, t: -e.wait / 1000, n: 0 });
    if (e.kind === 'nuke') sfx('siren');
    else sfx(e.kind === 'air' ? 'plane' : 'whistle');
    if (e.kind !== 'nuke') say(`${e.name} ${t(e.kind === 'art' ? 'twArtCall' : 'twAirCall')}`, 2000);
  }
  function blast(x, y, r, mine, dmg) {
    booms.push({ x, y, r, age: 0, col: '#ff7a1a' }); burst(x, y, '#ffd23f', 12); sfx('boom', .7);
    if (Math.hypot(x - p.x, y - p.y) < 500) shakeUntil = time + 250;
    if (mine) for (const m of lv.monsters) if (!m.back && Math.hypot(m.x - x, m.y + 14 - y) < r + 14) hurtMonster(m, dmg);
  }
  function runSupport(dt) {
    for (const e of support) {
      e.t += dt;
      if (e.t < 0) continue;
      if (e.kind === 'art') {                                   // 10 снарядов за 1,5 секунды
        while (e.n < 10 && e.t > e.n * .15) { blast(e.x + (Math.random() - .5) * 280, e.y + 10 + (Math.random() - .5) * 90, 55, e.mine, 40); e.n++; }
        e.done = e.t > 1.7;
      } else if (e.kind === 'air') {                            // бомбы вдоль пролёта самолёта
        while (e.n < 11 && e.t > e.n * .09) { blast(e.x - 400 + e.n * 80, e.y + 10 + (Math.random() - .5) * 30, 62, e.mine, 40); e.n++; }
        e.done = e.t > 1.5;
      } else {                                                  // ядерный взрыв
        if (!e.n) {
          e.n = 1; whiteUntil = time + 1400; shakeUntil = time + 1600; sfx('nuke');
          for (const m of lv.monsters) if (!m.back && Math.abs(m.y - e.y) <= e.r * PXM) { m.back = time + 60000; }
        }
        e.done = e.t > 3;
      }
    }
    support = support.filter(e => !e.done);
  }
  function drawSupport() {                                      // рисуется в координатах мира
    c.textAlign = 'center';
    for (const e of support) {
      const y = sy(e.y);
      if (e.kind !== 'nuke' && e.t < 0) {
        c.strokeStyle = '#ff1744'; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.ellipse(e.x, y, e.kind === 'art' ? 160 : 420, e.kind === 'art' ? 70 : 45, 0, 0, 7); c.stroke(); c.setLineDash([]);
      }
      if (e.kind === 'art' && e.t > -.8 && e.t < 1.5) for (let i = 0; i < 4; i++) {   // падающие снаряды
        const k = ((e.t + .8) * 3 + i * .27) % 1, x = e.x - 130 + i * 85;
        c.strokeStyle = 'rgba(255,220,120,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 40 * (1 - k), y - 320 * (1 - k) - 34); c.lineTo(x, y - 320 * (1 - k)); c.stroke();
        c.fillStyle = '#263238'; c.beginPath(); c.ellipse(x, y - 320 * (1 - k), 5, 10, .12, 0, 7); c.fill();
      }
      if (e.kind === 'air') {                                   // самолёт
        const px = e.x - 400 + e.t * 888, py2 = y - 190;
        c.save(); c.translate(px, py2); c.fillStyle = '#546e7a'; c.strokeStyle = '#1b1b2e'; c.lineWidth = 2;
        const shape = pts => { c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); c.stroke(); };
        shape([[-60, -4], [40, -11], [66, 0], [40, 10], [-60, 6]]); shape([[-58, -4], [-76, -30], [-60, -30], [-38, -6]]); c.fillStyle = '#37474f'; shape([[-4, 4], [-30, 36], [-8, 36], [26, 4]]);
        c.fillStyle = '#bfefff'; c.beginPath(); c.ellipse(36, -5, 13, 5, 0, 0, 7); c.fill();
        c.restore();
      }
      if (e.kind === 'nuke') {
        if (e.t < 0) { const k = Math.min(1, (3 + e.t) / 3); c.font = '56px Segoe UI Emoji'; c.fillStyle = '#000'; c.fillText('💣', e.x, y - 420 * (1 - k) - 10); }
        else {                                                  // грибовидное облако
          const k = Math.min(1, e.t / 1.2), a = Math.max(0, 1 - Math.max(0, e.t - 1.8) / 1.2);
          c.globalAlpha = a;
          const ball = (x, yy, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, yy, r, 0, 7); c.fill(); };
          c.fillStyle = '#8d5a3b'; c.fillRect(e.x - 30 * k, y - 230 * k, 60 * k, 230 * k);
          for (const [dx, dy, r] of [[-110, -250, 70], [110, -250, 70], [0, -300, 105], [-60, -280, 85], [60, -280, 85]]) ball(e.x + dx * k, y + dy * k, r * k, '#c96a2b');
          ball(e.x, y - 285 * k, 75 * k, '#ffb02e'); ball(e.x, y - 290 * k, 42 * k, '#fff2a8'); ball(e.x, y, 90 * k, '#ff7a1a');
          c.strokeStyle = '#fff'; c.lineWidth = 8 * (1 - k) + 1; c.beginPath(); c.ellipse(e.x, y, 900 * k, 220 * k, 0, 0, 7); c.stroke();
          c.globalAlpha = 1;
        }
      }
    }
  }
  function dropDown(meters) {                                    // отброс вниз после ядерного взрыва
    if (god) return;
    const target = Math.max(0, p.y - meters * PXM);
    let q = lv.plats[0];
    for (const x of lv.plats) if (!x.car && !x.crumble && !x.blink && x.y <= target + 1 && x.y > q.y) q = x;
    p.x = q.y ? twX(q) + q.w / 2 : p.x; p.y = q.y + 4; p.vx = p.vy = 0; p.on = null; p.fly = null; p.inv = time + 2000;
    if (cp.y > p.y) {                                            // сохранение выше нового места больше не действует
      let low = null; for (const x of lv.plats) if (x.cp && x.y <= p.y && (!low || x.y > low.y)) low = x;
      cp = low ? { x: low.x + low.w / 2, y: low.y, m: low.cp } : { x: WORLD / 2, y: 0, m: 0 };
    }
    camY = p.y - 200; camX = Math.max(0, Math.min(WORLD - WIDTH, p.x - WIDTH / 2)); say(t('twNukeHit', { n: meters }), 2500);
  }
  function drawSupportButtons() {
    const el = $('#twSup'); if (!el) return;
    const key = strikes + ':' + nuke;
    if (el._k === key) return;
    el._k = key;
    el.innerHTML = `<button class="tw-card-btn art" data-strike="art" ${strikes ? '' : 'disabled'}>${t('twArt')} <b>${god ? '∞' : strikes}</b> <small>Z</small></button><button class="tw-card-btn air" data-strike="air" ${strikes ? '' : 'disabled'}>${t('twAir')} <b>${god ? '∞' : strikes}</b> <small>X</small></button>${nuke ? `<button class="tw-card-btn nuke" data-strike="nuke">${t('twNuke')} <small>N</small></button>` : ''}`;
  }

  /* --- сеть --- */
  async function exchange() {
    if (busy || E.over) return;
    busy = true;
    const body = { code: me.code, id: me.id, x: Math.round(p.x), y: Math.round(p.y), face: p.face, skin: skinNow(), w: cur, best, shots: outShots.splice(0, 12), hits: outHits.splice(0, 12), selfDmg, heal, support: request, armor: armorNew, power, give: gift, err: god ? 0 : wrongSums, finish: finishNow, take: claim === null ? undefined : claim };
    claim = null;
    finishNow = false;
    selfDmg = 0; heal = 0; request = null; armorNew = false; power = null; gift = null;
    try {
      const r = await api('/api/tower', body);
      if (r.ok) {
        if (r.me.hp < hp) sfx('hurt'); else if (r.me.armor < armor && time - armorAt > 400) sfx('clang');
        hp = r.me.hp; if (r.me.kills > kills) quest('kills', r.me.kills - kills); kills = r.me.kills; if (!armorNew) armor = r.me.armor;
        if (deaths !== null && r.me.deaths > deaths) respawn(t('twDied'));
        deaths = r.me.deaths;
        if (!god && r.me.strikes > strikes) say(t('twGotStrike'), 3000);
        if (!god && r.me.nuke && !nuke) say(t('twNukeGot'), 4000);
        strikes = r.me.strikes; nuke = r.me.nuke; drawSupportButtons();
        boss = r.boss;
        if (boss && boss.hp <= 0 && !bossSaid) { bossSaid = true; say(t('twBossDead'), 5000); confetti(); sfx('save'); }
        for (const e of r.events || []) addSupport(e);
        drops = r.drops || [];
        taken = new Set(r.taken || []);
        for (const n of r.me.won || []) { const w = BY[(lv.crates[n] || {}).kind]; if (w) { quest('weapons', 1); give(w); sfx('pickup'); say(`${t('twGot')}: ${wname(w)}`); } }
        for (const g of r.me.gifts || []) receiveGift(g);
        for (const k of r.me.kb.filter(k => k.drop)) dropDown(k.drop);
        for (const k of r.me.kb.filter(k => !k.drop)) { p.vx += k.vx; p.vy = Math.max(p.vy, k.vy); p.ground = false; if (k.eff === 'ice') p.slow = time + 3000; burst(p.x, p.y + 20, k.eff === 'fire' ? '#ff6b1f' : '#ff3b3b', 6); }
        const next = {};
        const at = performance.now();
        for (const o of r.others) {
          const old = others[o.id], gap = old ? Math.max(.08, (at - old.at) / 1000) : 1;
          const far = !old || Math.abs(o.x - old.x) > 300 || Math.abs(o.y - old.y) > 300;     // возрождение или телепорт
          next[o.id] = Object.assign(o, { at, dx: far ? o.x : old.dx, dy: far ? o.y : old.dy, walk: old ? old.walk : 0,
            vx: far ? 0 : Math.max(-450, Math.min(450, (o.x - old.x) / gap)), vy: far ? 0 : Math.max(-700, Math.min(700, (o.y - old.y) / gap)) });
        }
        others = next;
        for (const s of r.shots) if (BY[s.w]) { spawnShot(BY[s.w], s.x, s.y, s.a, false, s.from); sfx(shotSound(BY[s.w]), Math.max(0, .6 - Math.hypot(s.x - p.x, s.y - p.y) / 1500)); }
        for (const f of r.feed) feed.push({ text: f.to === '🐲' ? `${f.by} ${t('twKilled')} 🐲` : f.by ? `${f.by} ${t('twKilled')} ${f.to}` : `💥 ${f.to}`, until: time + 4000 });
        feed = feed.slice(-4);
      }
    } catch { }
    busy = false;
  }

  /* --- рисование --- */
  const sy = y => HEIGHT - (y - camY);
  function brick(x, y, w, h, wz, col) {
    c.fillStyle = col || '#5f6d8c'; c.fillRect(x, y, w, h);
    c.strokeStyle = '#1b1b2e'; c.lineWidth = 2.5; c.strokeRect(x, y, w, h);
    c.lineWidth = 1.5; c.beginPath();
    for (let bx = x + 28; bx < x + w - 6; bx += 28) { c.moveTo(bx, y); c.lineTo(bx, y + h); }
    c.stroke();
    if (wz === 'snow') { c.fillStyle = '#eef8ff'; c.fillRect(x, y - 4, w, 7); c.fillStyle = '#9fdcff'; c.fillRect(x, y + 3, w, 3); }
    if (wz === 'rain') { c.fillStyle = '#6b4a2b'; c.fillRect(x, y - 3, w, 7); }
  }
  let sharp = 1;
  // качество картинки подстраивается под компьютер: если кадры идут медленно, поле рисуется с меньшим разрешением
  const LEVELS_Q = [.6, .75, 1, 1.25, 1.5];
  let quality = 4, slowFor = 0, fastFor = 0, avgMs = 16, cvWidth = 0, measured = -1e9;
  function tune(ms) {
    if (!(ms > 0) || ms > 250) return;                // вкладку сворачивали — не считаем
    avgMs += (ms - avgMs) * .08;
    slowFor = avgMs > 23 ? slowFor + ms : 0;
    fastFor = avgMs < 18 ? fastFor + ms : 0;
    if (slowFor > 1200 && quality > 0) { quality--; slowFor = 0; }
    if (fastFor > 15000 && quality < LEVELS_Q.length - 1) { quality++; fastFor = 0; }
  }
  function fit() {                                      // не крупнее настоящего экрана и не выше выбранного качества
    if (time - measured > 500 || !cvWidth) { measured = time; cvWidth = cv.getBoundingClientRect().width * (window.devicePixelRatio || 1); }
    const k = Math.min(LEVELS_Q[quality], Math.max(1, Math.round(cvWidth / WIDTH * 4) / 4 || 1));
    if (k !== sharp || cv.width !== Math.round(WIDTH * k)) { sharp = k; cv.width = Math.round(WIDTH * k); cv.height = Math.round(HEIGHT * k); }
  }
  function draw() {
    fit(); c.setTransform(sharp, 0, 0, sharp, 0, 0); c.imageSmoothingQuality = 'high';
    const wz = zone();
    const loc = placeAt(p.y);
    const locName = places[Math.min(places.length - 1, Math.max(0, p.y / PXM / 250 | 0))];
    ART.background(c, locName, loc, camX, camY, time);
    if (wz === 'rain' || wz === 'snow') { c.fillStyle = wz === 'rain' ? 'rgba(30,45,70,.32)' : 'rgba(215,230,248,.22)'; c.fillRect(0, 0, WIDTH, HEIGHT); }
    c.save(); c.translate(-camX + (shakeUntil > time ? (Math.random() - .5) * 10 : 0), shakeUntil > time ? (Math.random() - .5) * 10 : 0);   // всё в мире сдвигается вместе с камерой
    for (const q of lv.all) {
      const y = sy(q.y);
      if (y < -40 || y > HEIGHT + 60) continue;
      const zq = plan[Math.min(plan.length - 1, q.y / PXM / 250 | 0)];
      const look = placeAt(q.y), lookName = places[Math.min(places.length - 1, Math.max(0, q.y / PXM / 250 | 0))];
      if (q.y === 0 && q.w === WORLD) { c.fillStyle = look.ground; c.fillRect(0, y + 14, WORLD, HEIGHT); for (let gx = Math.floor(camX / 320) * 320; gx < camX + WIDTH + 10; gx += 320) ART.platform(c, lookName, look.brick, gx, y, Math.min(320, WORLD - gx), zq); continue; }
      if (q.x + q.w < camX - 80 || q.x > camX + WIDTH + 80) continue;          // за краем экрана не рисуем
      const qx = twX(q);
      if (q.blink) {                                 // пропадающая платформа
        const bt = blinkT(q);
        if (blinkOff(q)) { c.strokeStyle = 'rgba(190,90,255,.8)'; c.lineWidth = 2; c.setLineDash([6, 6]); c.strokeRect(qx, y, q.w, 16); c.setLineDash([]); continue; }
        c.globalAlpha = bt > 2000 && Math.floor(time / 120) % 2 ? .35 : 1;
        c.fillStyle = '#b455ff'; c.fillRect(qx, y, q.w, 16); c.fillStyle = '#e8c8ff'; c.fillRect(qx, y, q.w, 5); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(qx, y, q.w, 16);
        c.globalAlpha = 1; continue;
      }
      if (q.car) {                                   // платформа-машина
        c.fillStyle = ['#ff5d5d', '#2f9bff', '#3ddc5a', '#ffb300'][(q.y | 0) % 4]; c.strokeStyle = '#1b1b2e'; c.lineWidth = 2.5;
        c.fillRect(qx, y, q.w, 20); c.strokeRect(qx, y, q.w, 20);
        c.fillStyle = '#bfefff'; c.fillRect(qx + 12, y + 4, 22, 8); c.fillRect(qx + q.w - 34, y + 4, 22, 8);
        c.fillStyle = '#222'; for (const wx of [qx + 18, qx + q.w - 18]) { c.beginPath(); c.arc(wx, y + 22, 9, 0, 7); c.fill(); }
      } else if (q.crumble) {
        if (q.gone > time) c.globalAlpha = .18;
        const shake = q.t0 ? Math.sin(time / 25) * 2 : 0;
        c.fillStyle = '#b07a45'; c.fillRect(qx + shake, y, q.w, 15); c.strokeStyle = '#4a2a12'; c.lineWidth = 2; c.setLineDash([9, 5]); c.strokeRect(qx + shake, y, q.w, 15); c.setLineDash([]);
        c.globalAlpha = 1;
      } else {
        ART.platform(c, lookName, look.brick, qx, y, q.w, zq);
      }
      if (q.ice) { c.fillStyle = 'rgba(210,245,255,.95)'; c.fillRect(qx, y - 2, q.w, 7); }
      if (q.slime) { c.fillStyle = '#6ee02a'; c.fillRect(qx, y - 3, q.w, 7); for (let k = 8; k < q.w; k += 22) { c.beginPath(); c.arc(qx + k, y + 4, 3.5, 0, 7); c.fill(); } }
      if (q.conveyor) {
        c.fillStyle = '#2b2b3a'; c.fillRect(qx, y - 3, q.w, 8); c.fillStyle = '#ffd23f'; c.font = 'bold 11px Segoe UI'; c.textAlign = 'center';
        const shift = ((time * q.conveyor / 1000) % 20 + 20) % 20;
        for (let k = shift; k < q.w - 6; k += 20) c.fillText(q.conveyor > 0 ? '›' : '‹', qx + k + 3, y + 4);
      }
      if (q.tramp) {
        const tx = qx + q.tramp, h = q.boing > time ? 4 : 11;
        c.fillStyle = '#1b1b2e'; c.fillRect(tx - 26, y - h, 5, h); c.fillRect(tx + 21, y - h, 5, h);
        c.fillStyle = '#ff2fa0'; c.fillRect(tx - 30, y - h - 5, 60, 7); c.fillStyle = '#27e1ff'; c.fillRect(tx - 20, y - h - 5, 40, 7);
      }
      if (q.rocket && !(q.rocketBack > time)) { c.font = '28px Segoe UI Emoji'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('🚀', qx + q.rocket, y - 5); }
      if (q.cp) {
        c.fillStyle = '#1b1b2e'; c.fillRect(q.x + 20, y - 46, 3, 46);
        c.fillStyle = q.cp <= cp.m ? '#3ddc5a' : '#ff4fa3'; c.beginPath(); c.moveTo(q.x + 23, y - 46); c.lineTo(q.x + 52, y - 37); c.lineTo(q.x + 23, y - 28); c.fill();
        c.font = 'bold 16px Segoe UI'; c.textAlign = 'center'; c.fillStyle = '#fff'; c.strokeStyle = '#1b1b2e'; c.lineWidth = 4;
        const label = (q.top ? '🏁 ' : '💾 ') + q.cp + ' м'; c.strokeText(label, q.x + q.w / 2, y - 12); c.fillText(label, q.x + q.w / 2, y - 12);
      }
    }
    // препятствия
    for (const k of lv.spikes) {
      const x = twX(k.q) + k.off, y = sy(k.q.y);
      if (y < -20 || y > HEIGHT + 20) continue;
      c.fillStyle = '#e8eef5'; c.strokeStyle = INK; c.lineWidth = 1.5;
      for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + i * 9, y); c.lineTo(x + i * 9 + 4.5, y - 13); c.lineTo(x + i * 9 + 9, y); c.closePath(); c.fill(); c.stroke(); }
    }
    for (const k of lv.saws) {
      const x = sawX(k), y = sy(k.q.y + 8);
      if (y < -30 || y > HEIGHT + 30) continue;
      c.save(); c.translate(x, y); c.rotate(time / 90); c.fillStyle = '#c9d1d9'; c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath();
      for (let i = 0; i < 16; i++) { const rr = i % 2 ? 10 : 16, an = i * Math.PI / 8; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
      c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#e5233d'; c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill(); c.restore();
    }
    for (const k of lv.lasers) {
      const top = sy(k.y + k.h), bot = sy(k.y);
      if (top > HEIGHT || bot < 0) continue;
      c.fillStyle = '#333'; c.fillRect(k.x - 7, top - 6, 14, 8); c.fillRect(k.x - 7, bot - 2, 14, 8);
      const on = laserOn(k), soon = !on && (time + k.ph) % 3200 > 2700;
      if (on || soon) { c.strokeStyle = on ? '#ff1744' : 'rgba(255,23,68,.35)'; c.lineWidth = on ? 6 : 2; c.beginPath(); c.moveTo(k.x, top); c.lineTo(k.x, bot); c.stroke(); }
    }
    for (const k of lv.fans) {
      const top = sy(k.y + k.h), bot = sy(k.y);
      if (top > HEIGHT || bot < 0) continue;
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.beginPath();
      for (let i = 0; i < 9; i++) { const yy = bot - ((time * .22 + i * 27) % k.h), xx = k.x + 8 + (i * 17) % (k.w - 16); c.moveTo(xx, yy); c.lineTo(xx, yy - 16); }
      c.stroke(); c.fillStyle = '#455a64'; c.fillRect(k.x, bot - 8, k.w, 10); c.font = '18px Segoe UI Emoji'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('🌀', k.x + k.w / 2, bot);
    }
    for (const k of lv.rocks) {
      const y = sy(rockY(k));
      if (y < -30 || y > HEIGHT + 30) continue;
      c.font = '30px Segoe UI Emoji'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('🪨', k.x, y + 10);
    }
    for (const k of lv.fires) {
      const x = twX(k.q) + k.off, y = sy(k.q.y);
      if (y < -20 || y > HEIGHT + 80) continue;
      c.fillStyle = '#37474f'; c.fillRect(x - 13, y - 7, 26, 8);
      if (fireOn(k)) {
        for (const [col, w, h] of [['#ff3d00', 15, 56], ['#ff9100', 10, 42], ['#ffea00', 5, 26]]) {
          const hh = h + Math.sin(time / 40 + w) * 6;
          c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y - 6); c.quadraticCurveTo(x - w, y - hh * .6, x + Math.sin(time / 60) * 4, y - hh); c.quadraticCurveTo(x + w, y - hh * .6, x + w, y - 6); c.fill();
        }
      } else if (fireT(k) > 2300) { c.fillStyle = '#ffab00'; for (let i = 0; i < 4; i++) c.fillRect(x - 10 + i * 6, y - 10 - (time / 8 + i * 9) % 18, 3, 3); }
    }
    for (const k of lv.hammers) {
      const h = hammerPos(k), py = sy(h.py), y = sy(h.y);
      if (py > HEIGHT + 40 || y < -40) continue;
      c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(h.px, py); c.lineTo(h.x, y); c.stroke();
      c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(h.px, py, 5, 0, 7); c.fill();
      c.save(); c.translate(h.x, y); c.rotate(-Math.sin(time / k.per + k.ph));
      c.fillStyle = '#78909c'; c.fillRect(-22, -14, 44, 28); c.lineWidth = 2.5; c.strokeRect(-22, -14, 44, 28); c.fillStyle = '#ff5252'; c.fillRect(-22, -14, 8, 28); c.fillRect(14, -14, 8, 28); c.restore();
    }
    c.textAlign = 'center';
    for (const k of lv.bees) {
      const b = beePos(k), y = sy(b.y);
      if (y < -30 || y > HEIGHT + 30) continue;
      c.font = '24px Segoe UI Emoji'; c.fillStyle = '#000'; c.fillText('🐝', b.x, y + 8);
      c.font = '14px Segoe UI Emoji'; c.fillText('🐝', b.x - 17, y - 4 + Math.sin(time / 90) * 4); c.fillText('🐝', b.x + 17, y + 2 - Math.sin(time / 110) * 4);
    }
    for (const k of lv.gloves) {
      const y = sy(k.y), x = k.x + k.dir * gloveExt(k);
      if (y < -30 || y > HEIGHT + 30) continue;
      c.fillStyle = '#455a64'; c.fillRect(k.x - k.dir * 14 - 7, y - 16, 14, 32);
      c.strokeStyle = '#cfd8dc'; c.lineWidth = 3; c.beginPath(); c.moveTo(k.x - k.dir * 8, y);
      for (let i = 1; i <= 6; i++) c.lineTo(k.x - k.dir * 8 + (x - k.x + k.dir * 8) * i / 7, y + (i % 2 ? -7 : 7));
      c.lineTo(x, y); c.stroke();
      c.fillStyle = '#e5233d'; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.arc(x - k.dir * 2, y - 11, 6, 0, 7); c.fill(); c.stroke();
    }
    for (const k of lv.holes) {
      const y = sy(k.y);
      if (y < -HOLE.r - 20 || y > HEIGHT + HOLE.r + 20) continue;
      c.fillStyle = 'rgba(120,40,210,.13)'; c.beginPath(); c.arc(k.x, y, HOLE.r, 0, 7); c.fill();    // докуда тянет
      c.strokeStyle = 'rgba(170,90,255,.55)'; c.lineWidth = 2;
      for (let i = 0; i < 3; i++) { const ring = HOLE.r * (1 - ((time / 900 + i / 3) % 1)) + 14; c.beginPath(); c.arc(k.x, y, ring, 0, 7); c.stroke(); }
      for (let i = 0; i < 10; i++) {                  // искры по спирали внутрь
        const u = (time / 1100 + i / 10) % 1, rr = HOLE.r * (1 - u), an = i * 2.4 + u * 7;
        c.fillStyle = `rgba(215,170,255,${.35 + u * .6})`; c.fillRect(k.x + Math.cos(an) * rr - 2, y + Math.sin(an) * rr - 2, 4, 4);
      }
      c.save(); c.translate(k.x, y); c.rotate(time / 200);
      c.strokeStyle = 'rgba(190,110,255,.9)'; c.lineWidth = 4;
      for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.arc(13, 0, 25, 0, 2.2); c.stroke(); }
      c.fillStyle = '#0b001c'; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.restore();
    }
    for (const w of lv.walls) {
      const top = sy(w.y + w.h);
      if (top > HEIGHT + 20 || sy(w.y) < -20) continue;
      c.fillStyle = '#8a5a44'; c.fillRect(w.x, top, w.w, w.h); c.strokeStyle = '#1b1b2e'; c.lineWidth = 2.5; c.strokeRect(w.x, top, w.w, w.h);
      c.beginPath(); for (let k = 20; k < w.h; k += 22) { c.moveTo(w.x, top + k); c.lineTo(w.x + w.w, top + k); } c.stroke();
      c.fillStyle = '#ffd23f'; c.font = 'bold 14px Segoe UI'; c.textAlign = 'center'; c.fillText('⇅', w.x + w.w / 2, top + 14);
    }
    c.textAlign = 'center';
    for (const q of lv.crates) {
      if (q.back > time || (BY[q.kind] && taken.has(lv.crates.indexOf(q)))) continue;
      const y = sy(q.y) - 16 + Math.sin(time / 300 + q.x) * 3;
      if (y < -30 || y > HEIGHT + 30) continue;
      ART.crate(c, q.x, y, q.kind, q.kind === 'med' ? '❤️' : q.kind === 'ammo' ? '📦' : q.kind === 'armor' ? '🛡️' : BY[q.kind].ico, time);
    }
    for (const d of drops) {                    // подарки учителя лежат на платформах
      const y = sy(d.y) - 18 + Math.sin(time / 260 + d.n) * 3;
      if (y > -30 && y < HEIGHT + 30) ART.crate(c, d.x, y, d.item, { armor: '🛡️', ammo: '📦', energy: '⚡', med: '❤️' }[d.item] || '🎁', time);
    }
    for (const m of lv.monsters) {
      if (m.back) continue;
      const y = sy(m.y);
      if (y < -30 || y > HEIGHT + 40) continue;
      ART.monster(c, m.x, y, m.v > 0 ? 1 : -1, time);
      bar(m.x, y - 46, m.hp / m.max, '#b66bff');
    }
    drawGhost();
    for (const o of Object.values(others)) {
      // чуть заглядываем вперёд, чтобы не было рывков между обновлениями по сети
      const ahead = Math.min(.12, (performance.now() - o.at) / 1000), ease = 1 - Math.exp(-frameDt * 14);
      const mx = (o.x + o.vx * ahead - o.dx) * ease, my = (o.y + o.vy * ahead * .5 - o.dy) * ease;
      o.dx += mx; o.dy += my; o.walk = (o.walk || 0) + Math.abs(mx) / 11;
      const y = sy(o.dy);
      if (y < -60 || y > HEIGHT + 60) continue;
      c.globalAlpha = o.safe ? .55 : 1;
      if (Math.abs(my) <= 1.2) ART.shadow(c, o.dx, y);
      drawAvatar(c, o.dx, y, o.skin, o.face, o.walk, { run: Math.min(1, Math.abs(mx) / 2), air: Math.abs(my) > 1.2, vy: my, lean: Math.max(-.14, Math.min(.14, mx * .04)) });
      if (BY[o.w]) { c.save(); c.translate(o.dx + o.face * 22, y - 16); c.scale(o.face || 1, 1); WART.draw(c, o.w, 0, 0, 30); c.restore(); }
      name((o.god ? '👑 ' : '') + o.name + (o.bot ? ' · ' + (o.iq || 0) + '%' : '') + (o.think ? ' 🤔' : ''), o.dx, y - 76, o.god ? '#ffd23f' : teamsOn ? TEAM_COL[o.team || 0] : ''); bar(o.dx, y - 72, o.hp / 100, '#ff4f5e');
      shield(o.dx, y, o.armor);
      if (o.god) vip(o.dx, y);
      c.globalAlpha = 1;
    }
    const py = sy(p.y);
    if (p.ground) ART.shadow(c, p.x, py);
    drawAvatar(c, p.x, py, skinNow(), p.face, p.walk, { run: p.ground ? Math.abs(p.vx) / 220 : 0, air: !p.ground, vy: p.vy, lean: Math.max(-.16, Math.min(.16, p.vx / 1700)), squash: p.squash });
    c.save(); c.translate(p.x, py - 22);
    const aim = mouse ? Math.atan2(sy(p.y + 20) - mouse.y, mouse.x + camX - p.x) : (p.face > 0 ? 0 : Math.PI);
    c.rotate(-aim); if (Math.cos(aim) < 0) c.scale(1, -1);
    if (cur !== 'none') WART.draw(c, cur, 25 - (time - recoilAt < 90 ? 6 : 0), 0, 36); c.restore();
    name((god ? '👑 ' : '') + me.name, p.x, py - 76, god ? '#ffd23f' : teamsOn ? TEAM_COL[myTeam] : ''); bar(p.x, py - 72, hp / 100, '#3ddc5a'); shield(p.x, py, armor); if (god) vip(p.x, py);
    if (p.slow > time) { c.fillText('🧊', p.x, py - 86); }
    if (p.fly) { c.font = '24px Segoe UI Emoji'; c.fillText('🚀', p.x - p.face * 20, py - 10); }
    for (let i = 0; i < MAXJ; i++) { c.fillStyle = i < MAXJ - Math.min(MAXJ, p.jumps) ? '#ffd23f' : 'rgba(27,27,46,.35)'; c.beginPath(); c.arc(p.x - (MAXJ - 1) * 6 + i * 12, py + 9, 4, 0, 7); c.fill(); }   // сколько прыжков осталось
    for (const b of bullets) drawShot(c, b, b.x, sy(b.y), time);
    for (const x of booms) {
      const k = x.age / .45, yy = sy(x.y);
      c.globalAlpha = 1 - k;
      c.fillStyle = 'rgba(80,70,70,.6)'; c.beginPath(); c.arc(x.x, yy - k * 20, x.r * (.5 + k * .6), 0, 7); c.fill();
      c.fillStyle = x.col; c.beginPath(); c.arc(x.x, yy, x.r * (.35 + k * .55) * (1 - k * .3), 0, 7); c.fill();
      c.fillStyle = '#fff6b0'; c.beginPath(); c.arc(x.x, yy, x.r * .3 * (1 - k), 0, 7); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 5 * (1 - k); c.beginPath(); c.arc(x.x, yy, x.r * (.3 + k), 0, 7); c.stroke();
      c.globalAlpha = 1;
    }
    for (const f of beams) drawBeam(c, f, sy);
    for (const f of flashes) {
      c.save(); c.translate(f.x, sy(f.y)); c.rotate(-f.a); const k = f.big ? 1.7 : 1;
      c.fillStyle = '#fff3a0'; c.beginPath(); c.moveTo(0, -5 * k); c.lineTo(18 * k, 0); c.lineTo(0, 5 * k); c.lineTo(4 * k, 0); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,150,0,.8)'; c.beginPath(); c.arc(2, 0, 6 * k, 0, 7); c.fill(); c.restore();
    }
    drawBoss();
    drawSupport();
    drawPowers();
    for (const q of parts) { c.fillStyle = q.col; c.fillRect(q.x - 3, sy(q.y) - 3, 6, 6); }
    c.restore();
    if (mouse && !overlay) {                               // прицел и линия стрельбы
      const sx = p.x - camX, sy2 = sy(p.y + 20), a = Math.atan2(mouse.y - sy2, mouse.x - sx), far = Math.min(150, Math.hypot(mouse.x - sx, mouse.y - sy2));
      c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 1.5; c.setLineDash([4, 6]);
      c.beginPath(); c.moveTo(sx + Math.cos(a) * 30, sy2 + Math.sin(a) * 30); c.lineTo(sx + Math.cos(a) * far, sy2 + Math.sin(a) * far); c.stroke(); c.setLineDash([]);
      for (const [col, w] of [[INK, 4], ['#fff', 2]]) {
        c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(mouse.x, mouse.y, 11, 0, 7);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(mouse.x + dx * 6, mouse.y + dy * 6); c.lineTo(mouse.x + dx * 17, mouse.y + dy * 17); }
        c.stroke();
      }
      c.fillStyle = '#ff3d5a'; c.beginPath(); c.arc(mouse.x, mouse.y, 2.5, 0, 7); c.fill();
    }
    if (whiteUntil > time) { c.fillStyle = `rgba(255,250,220,${Math.min(1, (whiteUntil - time) / 900)})`; c.fillRect(0, 0, WIDTH, HEIGHT); }
    teamPanel();
    if (god) { c.textAlign = 'center'; c.font = 'bold 14px Segoe UI'; c.lineWidth = 4; c.strokeStyle = INK; c.fillStyle = '#ffd23f'; c.strokeText(t('twGod'), WIDTH / 2, 82); c.fillText(t('twGod'), WIDTH / 2, 82); }
    const coming = support.find(e => e.kind === 'nuke' && e.t < 0);
    if (coming) { c.textAlign = 'center'; c.font = 'bold 30px Segoe UI'; c.lineWidth = 6; c.strokeStyle = '#000'; c.fillStyle = Math.floor(time / 200) % 2 ? '#ff1744' : '#ffd23f'; const s2 = t('twNukeCall') + ' ' + Math.ceil(-coming.t); c.strokeText(s2, WIDTH / 2, 160); c.fillText(s2, WIDTH / 2, 160); }
    // мини-карта по горизонтали
    if (WORLD > WIDTH) {
      const mw = 220, mx0 = WIDTH - mw - 30, my0 = HEIGHT - 24;
      panel(mx0, my0, mw, 14);
      c.strokeStyle = '#ffffff88'; c.lineWidth = 1; c.strokeRect(mx0 + camX / WORLD * mw, my0 + 1, WIDTH / WORLD * mw, 12);
      for (const o of Object.values(others)) { c.fillStyle = '#ffd23f'; c.fillRect(mx0 + o.x / WORLD * mw - 2, my0 + 4, 4, 6); }
      c.fillStyle = '#3ddc5a'; c.fillRect(mx0 + p.x / WORLD * mw - 3, my0 + 3, 6, 8);
    }
    // погода
    drawWeather(wz);
    // панель
    if (!god && quests.length) {                                    // задания под счётчиками
      const qh = 22 + quests.length * 20;
      panel(12, 82, 232, qh); c.textAlign = 'left'; c.font = 'bold 12px Segoe UI'; c.fillStyle = '#ffd23f'; c.fillText(`🎯 ${t('q_title')} · ${qDone}`, 22, 98);
      quests.forEach((q, i) => {
        const y = 118 + i * 20, f = Math.min(1, q.have / q.n);
        c.font = 'bold 12px Segoe UI'; c.fillStyle = '#fff'; c.fillText(qText(q), 22, y);
        c.textAlign = 'right'; c.fillStyle = '#9dffb0'; c.fillText(`${Math.min(q.have, q.n)}/${q.n}`, 236, y); c.textAlign = 'left';
        c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(22, y + 4, 208, 3); c.fillStyle = '#ffd23f'; c.fillRect(22, y + 4, 208 * f, 3);
      });
    }
    panel(12, 10, 190, 66);
    text(`${t('twH')}: ${Math.max(0, Math.floor(p.y / PXM))} / ${H} м`, 22, 32); text(`❤️ ${Math.max(0, Math.ceil(hp))}`, 22, 52); text(`🛡️ ${armor}`, 80, 52); text(`⚔️ ${kills}`, 138, 52); text(`💾 ${cp.m} м`, 22, 71);
    panel(WIDTH - 202, 10, 190, 58);
    text(`⚡ ${t('twEnergy')}: ${god ? '∞' : Math.floor(energy)}`, WIDTH - 192, 32);
    if (cur !== 'none') WART.draw(c, cur, WIDTH - 177, 51, 28); text(cur === 'none' ? '✋' : `        ${inv[cur] === Infinity ? '∞' : inv[cur] || 0}` + (cfg.rotate && !god ? `    🔄 ${Math.ceil(cfg.rotate - (Math.max(0, nowS() - S.startAt) / 1000) % cfg.rotate)} с` : ''), WIDTH - 192, 56);
    panel(WIDTH / 2 - 200, 10, 400, 28);
    c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = 'bold 14px Segoe UI';
    c.fillText(t('p_' + places[Math.min(places.length - 1, Math.max(0, p.y / PXM / 250 | 0))]).split(' (')[0] + ' · ' + t(WNAME[wz]).split(' ').slice(0, 2).join(' ').replace(':', '') + (wz === 'wind' ? (gust() > 0 ? ' →' : ' ←') : ''), WIDTH / 2, 29);
    panel(WIDTH - 20, 76, 8, 314);
    const hm = v => 388 - Math.min(1, v / H) * 316;
    if (record > 20) { c.font = '13px Segoe UI Emoji'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('👻', WIDTH - 31, hm(record) + 5); }
    for (const o of Object.values(others)) { c.fillStyle = '#ffd23f'; c.fillRect(WIDTH - 22, hm(o.y / PXM), 12, 3); }
    c.fillStyle = '#3ddc5a'; c.fillRect(WIDTH - 23, hm(p.y / PXM) - 1, 14, 5);
    c.textAlign = 'right'; c.font = 'bold 13px Segoe UI';
    feed = feed.filter(f => f.until > time);
    feed.forEach((f, i) => { c.fillStyle = '#1b1b2e'; c.fillText(f.text, WIDTH - 30, 86 + i * 18); });
    if (msgUntil > time) { c.textAlign = 'center'; c.font = 'bold 28px Segoe UI'; c.lineWidth = 6; c.strokeStyle = '#1b1b2e'; c.fillStyle = '#ffd23f'; c.strokeText(msg, WIDTH / 2, 120); c.fillText(msg, WIDTH / 2, 120); }
    if (time < 9000) { c.textAlign = 'center'; c.font = 'bold 16px Segoe UI'; c.lineWidth = 4; c.strokeStyle = '#1b1b2e'; c.fillStyle = '#fff'; c.strokeText(t('twHint'), WIDTH / 2, HEIGHT - 12); c.fillText(t('twHint'), WIDTH / 2, HEIGHT - 12); }
  }
  const vip = (x, y) => {
    c.strokeStyle = `rgba(255,205,40,${.7 + .3 * Math.sin(time / 200)})`; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y - 28, 31, 40, 0, 0, 7); c.stroke();
    c.font = 'bold 11px Segoe UI'; c.textAlign = 'center'; c.fillStyle = '#ffcd28'; c.strokeStyle = INK; c.lineWidth = 3; c.strokeText('VIP', x, y + 22); c.fillText('VIP', x, y + 22);
  };
  const shield = (x, y, n) => {
    if (!n) return;
    c.strokeStyle = `rgba(90,220,255,${.35 + n * .2})`; c.lineWidth = 2 + n; c.beginPath(); c.ellipse(x, y - 28, 27, 36, 0, 0, 7); c.stroke();
    for (let i = 0; i < 3; i++) { c.fillStyle = i < n ? '#27e1ff' : 'rgba(0,0,0,.4)'; c.fillRect(x - 20 + i * 14, y - 64, 12, 4); }
  };
  const wrapX = (v, w) => ((v % w) + w) % w;
  let boltAt = 0, boltX = 0, nextBolt = 3000;
  function drawWeather(wz) {
    if (wz === 'clear') {                                    // палящее солнце
      const sx = WIDTH - 95, sy0 = 135, pulse = 1 + Math.sin(time / 300) * .06;
      const glow = c.createRadialGradient(sx, sy0, 10, sx, sy0, 210 * pulse);
      glow.addColorStop(0, 'rgba(255,240,150,.85)'); glow.addColorStop(.25, 'rgba(255,190,60,.4)'); glow.addColorStop(1, 'rgba(255,150,30,0)');
      c.fillStyle = glow; c.fillRect(0, 0, WIDTH, HEIGHT);
      c.strokeStyle = 'rgba(255,220,80,.9)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + time / 2600; c.moveTo(sx + Math.cos(a) * 38, sy0 + Math.sin(a) * 38); c.lineTo(sx + Math.cos(a) * (52 + (i % 2) * 8) * pulse, sy0 + Math.sin(a) * (52 + (i % 2) * 8) * pulse); }
      c.stroke(); c.fillStyle = '#ffd62e'; c.beginPath(); c.arc(sx, sy0, 30, 0, 7); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2;   // горячий воздух поднимается
      for (let i = 0; i < 16; i++) { const x = (i * 67) % WIDTH, y = HEIGHT - ((time * .05 + i * 53) % 190); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 7, y - 9, x, y - 18); c.quadraticCurveTo(x - 7, y - 27, x, y - 36); c.stroke(); }
      c.fillStyle = '#7a2e00'; c.font = 'bold 15px Segoe UI'; c.textAlign = 'center'; c.fillText(t('twHot'), WIDTH / 2, 62);
      return;
    }
    const g = gust(), W2 = WIDTH + 80;
    if (wz === 'snow') {
      const drift = time * .12 + Math.sin(time / 1700) * -260;
      for (const [n, size, speed, alpha] of [[90, 2, .06, .55], [55, 3.5, .1, .75], [16, 5, .15, .85]]) {
        c.fillStyle = `rgba(255,255,255,${alpha})`; c.beginPath();
        for (let i = 0; i < n; i++) {
          const x = wrapX(i * 97.3 + drift * speed * 14 + Math.sin(time / 500 + i) * 18, W2) - 40, y = wrapX(i * 61.7 + time * speed * (1 + i % 3 * .25), HEIGHT);
          c.moveTo(x + size / 2, y); c.arc(x, y, size / 2, 0, 7);
        }
        c.fill();
      }
      const fog = c.createRadialGradient(WIDTH / 2, HEIGHT / 2, 170, WIDTH / 2, HEIGHT / 2, 560);   // метель сужает обзор
      fog.addColorStop(0, 'rgba(230,242,255,0)'); fog.addColorStop(1, `rgba(230,242,255,${.22 + .1 * Math.abs(g) / 1.4})`);
      c.fillStyle = fog; c.fillRect(0, 0, WIDTH, HEIGHT);
    }
    if (wz === 'rain') {
      const slant = 5 + g * 4;
      for (const [n, len, speed, width, alpha] of [[110, 14, .75, 1, .35], [55, 22, 1.05, 1.5, .55]]) {
        c.strokeStyle = `rgba(185,215,255,${alpha})`; c.lineWidth = width; c.beginPath();
        for (let i = 0; i < n; i++) {
          const y = wrapX(i * 47.9 + time * speed, HEIGHT + 40) - 20, x = wrapX(i * 83.1 - y * slant / len, W2) - 40;
          c.moveTo(x, y); c.lineTo(x - slant, y + len);
        }
        c.stroke();
      }
      c.strokeStyle = 'rgba(200,225,255,.8)'; c.lineWidth = 1;                 // брызги на платформе под игроком
      if (p.ground) for (let i = 0; i < 14; i++) { const k = wrapX(time / 260 + i * .31, 1), x = p.x - camX + ((i * 71) % 220) - 110, y = sy(p.y); c.beginPath(); c.arc(x, y, 2 + k * 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      if (time > nextBolt) { boltAt = time; boltX = 80 + Math.random() * (WIDTH - 160); nextBolt = time + 12000 + Math.random() * 12000; sfx('thunder', .4); }
      if (time - boltAt < 320 && boltAt) {                                       // молния и вспышка
        const k = 1 - (time - boltAt) / 320;
        c.fillStyle = `rgba(220,230,255,${k * .18})`; c.fillRect(0, 0, WIDTH, HEIGHT);
        c.strokeStyle = `rgba(255,255,255,${k})`; c.lineWidth = 3; c.beginPath(); let x = boltX; c.moveTo(x, 0);
        for (let y = 40; y < HEIGHT * .8; y += 40) { x += ((y * 37 + boltAt) % 60) - 30; c.lineTo(x, y); }
        c.stroke();
      }
    }
    if (wz === 'wind') {
      c.strokeStyle = `rgba(255,255,255,${.35 + .4 * Math.min(1, Math.abs(g))})`; c.lineWidth = 2; c.beginPath();
      for (let i = 0; i < 70; i++) {
        const x = wrapX(i * 151 + time * Math.sign(g || 1) * (.5 + i % 4 * .15), W2) - 40, y = (i * 89 + Math.sin(time / 300 + i) * 8) % HEIGHT, len = 20 + Math.abs(g) * 70;
        c.moveTo(x, y); c.quadraticCurveTo(x - Math.sign(g) * len / 2, y - 4, x - Math.sign(g) * len, y);
      }
      c.stroke();
      c.textAlign = 'center'; c.fillStyle = '#000';
      for (let i = 0; i < 22; i++) {                                            // летящие листья и мусор
        c.save(); c.translate(wrapX(i * 233 + time * Math.sign(g || 1) * (.28 + i % 5 * .07), W2) - 40, wrapX(i * 131 + Math.sin(time / 260 + i * 2) * 40, HEIGHT));
        c.rotate(time / 130 + i); c.font = (12 + i % 3 * 5) + 'px Segoe UI Emoji'; c.fillText(i % 4 ? '🍃' : '🍂', 0, 0); c.restore();
      }
    }
    c.fillStyle = '#fff'; c.font = 'bold 22px Segoe UI'; c.textAlign = 'center'; c.strokeStyle = '#1b1b2e'; c.lineWidth = 5;
    if (wz !== 'rain' && Math.abs(g) > .55) { const arrow = (g > 0 ? '➡ ' : '⬅ ').repeat(Math.abs(g) > 1 ? 3 : 2); c.strokeText(arrow, WIDTH / 2, 62); c.fillText(arrow, WIDTH / 2, 62); }
  }
  function drawGhost() {
    if (record < 20 || record >= H) return;
    const y = sy(record * PXM);
    if (y < -60 || y > HEIGHT + 60) return;
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(camX, y); c.lineTo(camX + WIDTH, y); c.stroke(); c.setLineDash([]);
    c.globalAlpha = .4; drawAvatar(c, camX + 60, y - 2 + Math.sin(time / 400) * 4, skinNow(), 1, 0); c.globalAlpha = 1;
    name(`${t('twRecord')}: ${record} м`, camX + 130, y - 8);
  }
  function drawBoss() {
    c.textAlign = 'center';
    for (const f of fireballs) {
      const y = sy(f.y);
      if (f.bomb) {
        c.fillStyle = INK; c.beginPath(); c.arc(f.x, y, 12, 0, 7); c.fill(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(f.x + 8, y - 11, 4 + Math.sin(time / 40) * 1.5, 0, 7); c.fill();
        continue;
      }
      c.fillStyle = 'rgba(255,90,0,.4)'; c.beginPath(); c.arc(f.x, y, 18, 0, 7); c.fill();
      c.fillStyle = '#ff7a1a'; c.beginPath(); c.arc(f.x, y, 11, 0, 7); c.fill();
      c.fillStyle = '#ffe66b'; c.beginPath(); c.arc(f.x, y, 6, 0, 7); c.fill();
    }
    if (!bossAlive()) return;
    if (atk && !atk.done && atk.kind !== 'fire') {                  // куда сейчас ударит
      const y = sy(atk.y), k = 1 - atk.t / DRAGON.warn;
      c.strokeStyle = atk.kind === 'bolt' ? '#7df9ff' : atk.kind === 'dive' ? '#ffd23f' : '#ff1744'; c.lineWidth = 3; c.setLineDash([8, 6]);
      for (const x of atk.kind === 'dive' ? [atk.x] : spots(atk.x)) { c.beginPath(); c.ellipse(x, y, (atk.kind === 'bolt' ? 55 : 90) * (1 + k * .5), 16 + k * 8, 0, 0, 7); c.stroke(); }
      c.setLineDash([]);
    }
    const q = bossPos(), y = sy(q.y);
    if (y < -120 || y > HEIGHT + 120) return;
    ART.dragon(c, q.x, y, drg, time, atk && atk.t < DRAGON.warn + .35 ? atk.kind : drg.dive ? 'dive' : '', cfg.dragonLv === 'hell');
    const hpf = boss ? boss.hp / boss.max : 1;
    c.fillStyle = INK; c.fillRect(q.x - 62, y - 86, 124, 12); c.fillStyle = '#ff3d5a'; c.fillRect(q.x - 60, y - 84, 120 * hpf, 8);
    name(t('twBoss'), q.x, y - 92);
  }
  function teamPanel() {
    if (!teamsOn) return;
    const sum = [0, 0];
    for (const q of S.players) if (!q.god) sum[q.team ? 1 : 0] += q.score;
    panel(12, 82, 190, 46);
    c.textAlign = 'left'; c.font = 'bold 14px Segoe UI';
    c.fillStyle = TEAM_COL[0]; c.fillText(`${t('twRed')} ${sum[0]}`, 20, 101);
    c.fillStyle = TEAM_COL[1]; c.fillText(`${t('twBlue')} ${sum[1]}`, 20, 120);
  }
  const panel = (x, y, w, h) => ART.panel(c, x, y, w, h);
  const text = (s, x, y) => { c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = 'bold 15px Segoe UI'; c.fillText(s, x, y); };
  const name = (s, x, y, col) => { c.textAlign = 'center'; c.font = 'bold 13px Segoe UI'; c.lineWidth = 3; c.strokeStyle = '#1b1b2e'; c.strokeText(s, x, y); c.fillStyle = col || '#fff'; c.fillText(s, x, y); };
  const bar = (x, y, f, col) => ART.bar(c, x, y, f, col);

  /* --- окна: примеры, магазин, аватар --- */
  const rarity = w => w.cost >= 800 ? 'r4' : w.cost >= 450 ? 'r3' : w.cost >= 250 ? 'r2' : 'r1';
  const stat = (label, v) => `<div class="tw-stat"><span>${label}</span><u><s style="width:${Math.max(8, Math.min(100, v))}%"></s></u></div>`;
  // на панели всё оружие сразу, маленькими карточками
  const myWeapons = () => WEAPONS.filter(w => inv[w.id] > 0);
  const count = w => inv[w.id] === Infinity ? '∞' : String(inv[w.id]);
  function drawBar() {
    const el = $('#twBar'); if (!el) return;
    const list = myWeapons(), key = list.map(w => w.id).join() + '/';
    if (el._k === key) {                              // набор тот же — меняем только числа и выделение
      list.forEach((w, i) => {
        const box = el.children[i], n = box.querySelector('small'), v = count(w);
        if (n.textContent !== v) n.textContent = v;
        box.classList.toggle('on', w.id === cur);
      });
    } else {
      el._k = key;
      el.innerHTML = list.map(w => `<div class="tw-w ${rarity(w)} ${w.id === cur ? 'on' : ''}" data-w="${w.id}" title="${esc(wname(w))}"><i>${WART.img(w.id)}</i><small>${count(w)}</small></div>`).join('') + '<div class="tw-curname"></div>';
    }
    const name = el.querySelector('.tw-curname'), text = cur !== 'none' ? wname(BY[cur]) : canArm() ? t('twNoW') : t('twFrom10');
    if (name && name.textContent !== text) name.textContent = text;
  }
  function invOpen() {
    open('inv', `<h3>🎒 ${t('twAllW')}</h3><div class="tw-inv">${myWeapons().map(w => `<button type="button" class="tw-w ${rarity(w)} ${w.id === cur ? 'on' : ''}" data-pick="${w.id}"><i>${WART.img(w.id)}</i><em>${esc(wname(w))}</em><small>${count(w)}</small></button>`).join('')}</div>`);
  }
  function close() { overlay = null; const o = $('#twOv'); if (o) o.remove(); }
  function open(kind, html) {
    close(); overlay = kind; keys = {}; firing = false;
    $('.tw').insertAdjacentHTML('beforeend', `<div class="tw-ov" id="twOv">${html}<div style="margin-top:12px"><button class="gray" data-close="1">${t('twClose')}</button></div></div>`);
  }
  // простые примеры вроде 2 + 2
  let answer = 0, wrongSums = 0, lockUntil = 0, wrongRow = 0, lockText = '', lockTimer = 0;
  // после ошибки кнопки выключены: наугад энергию не набрать
  function lockView() {
    clearTimeout(lockTimer);
    const hint = document.querySelector('#twOv .hint');
    if (overlay !== 'ask' || !hint) return;
    const left = Math.ceil((lockUntil - Date.now()) / 1000);
    if (left <= 0) { lockText = ''; ask(); return; }
    document.querySelectorAll('[data-a]').forEach(b => { b.disabled = true; b.style.opacity = .35; });
    hint.textContent = `${lockText} ${t('twWait', { n: left })}`;
    lockTimer = setTimeout(lockView, 250);
  }
  function ask(note) {
    const max = { easy: 5, medium: 10, hard: 20 }[cfg.diff];
    let a = rint(1, max), b = rint(1, max);
    const plus = Math.random() < .65;
    if (!plus && b > a) [a, b] = [b, a];
    answer = plus ? a + b : a - b;
    const set = new Set([answer]);
    while (set.size < 4) set.add(Math.max(0, answer + rint(-4, 4)));
    open('ask', `<h3>⚡ ${t('twEnergy')}: <span id="twE">${Math.floor(energy)}</span></h3><div class="tw-q">${a} ${plus ? '+' : '−'} ${b} = ?</div><div class="tw-ans">${shufA([...set]).map(v => `<button data-a="${v}">${v}</button>`).join('')}</div><div class="hint" style="font-size:20px">${note || '&nbsp;'}</div>`);
    if (Date.now() < lockUntil) lockView();
  }
  function reply(v) {
    if (Date.now() < lockUntil) return;
    if (v === answer) { const gain = cfg.gain || 150; energy += gain; quest('sums', 1); wrongRow = 0; beep(900, .1, 'triangle', .07); ask(t('twRight') + gain + ' ⚡'); }
    else {                                          // 3 с, при ошибках подряд 5 и 7 с
      beep(160, .15, 'sawtooth', .05); wrongSums++;
      lockUntil = Date.now() + Math.min(7, 3 + 2 * wrongRow++) * 1000;
      const q = document.querySelector('#twOv .tw-q');
      lockText = `${t('twLock')} ${t('twAnswer')} ${q ? q.textContent.replace('?', answer) : answer}.`;
      lockView();
    }
  }
  function shop() {
    open('shop', `<h3>${t('twShop')} · ⚡ ${Math.floor(energy)}</h3><div class="tw-cards">${WEAPONS.map(w => `<button class="tw-card ${rarity(w)} ${energy >= w.cost ? '' : 'no'}" data-buy="${w.id}"><i>${WART.img(w.id)}</i><b>${esc(wname(w))}</b>${stat(t('dmgS'), w.dmg * (w.n || 1) * 1.2)}${stat(t('rateS'), 100 - w.cd / 14)}<div class="tw-stat"><span>${t('ammoS')}</span><strong>${w.melee ? '∞' : AMMO}</strong></div><em>⚡ ${w.cost}</em></button>`).join('')}</div>`);
  }
  let wallet = { coins: mineRow.coins || 0, skins: mineRow.skins || [] };
  const owned = i => cfg.skinShop !== 'on' || !skinPrice(i) || wallet.skins.includes(i);
  function avatars(note) {
    open('ava', `<h3>${t('twAva')} · 🪙 ${wallet.coins}</h3><div>${TW_SKINS.slice(0, SUPER).map((s, i) => `<div class="tw-skinbox ${owned(i) ? '' : 'locked'}"><canvas class="tw-skin ${i === mySkin() ? 'on' : ''}" data-skin="${i}" width="128" height="164"></canvas><span>${owned(i) ? '✓' : '🪙 ' + skinPrice(i)}</span></div>`).join('')}</div><div class="hint" style="font-size:18px">${note || '&nbsp;'}</div>`);
    document.querySelectorAll('.tw-skin').forEach((el, i) => { const x = el.getContext('2d'); x.scale(2, 2); drawAvatar(x, 32, 78, i, 1, 0); });
  }
  async function pickSkin(i) {
    if (!owned(i)) {
      try {
        const r = await api('/api/buy', { code: me.code, id: me.id, skin: i });
        wallet = { coins: r.coins, skins: r.skins };
        if (!r.ok) { sfx('empty'); avatars(t('twNeed')); return; }
        sfx('pickup');
      } catch { return; }
    }
    try { localStorage.setItem('twskin', i); } catch { }
    api('/api/skin', { code: me.code, id: me.id, skin: i }).catch(() => { });
    close();
  }
  function onClick(ev) {
    const el = ev.target.closest('[data-a],[data-buy],[data-skin],[data-close],[data-w],[data-pick],[data-open],[data-strike],[data-power],[data-fly],[data-gift]');
    if (!el || E.over) return;
    if (el.tagName === 'BUTTON') el.blur();
    const d = el.dataset;
    if (d.close) close();
    else if (d.strike) callStrike(d.strike);
    else if (d.power) callPower(d.power);
    else if (d.fly) toggleFly();
    else if (d.gift) sendGift();
    else if (d.a !== undefined) reply(+d.a);
    else if (d.buy) {
      const w = BY[d.buy];
      if (!canArm()) { close(); locked(); return; }
      if (energy < w.cost) { beep(160, .1, 'sawtooth', .04); return; }
      energy -= w.cost; give(w); close(); say(`${t('twBought')}: ${wname(w)}`);
    } else if (d.skin !== undefined) pickSkin(+d.skin);
    else if (d.w) { cur = d.w; drawBar(); }
    else if (d.pick) { cur = d.pick; close(); drawBar(); }
    else if (d.open === 'inv') invOpen();
    else if (d.open === 'ask') ask(); else if (d.open === 'shop') shop(); else if (d.open === 'ava') avatars();
  }

  /* --- управление --- */
  const KEYMAP = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right' };
  function cycle(step) {
    const have = WEAPONS.filter(w => inv[w.id] > 0).map(w => w.id);
    if (!have.length) return;
    cur = have[(have.indexOf(cur) + step + have.length) % have.length]; drawBar();
  }
  function down(e) {
    if (e.target && e.target.tagName === 'SELECT') e.target.blur();
    if (S.paused || E.over || e.ctrlKey || e.metaKey || e.altKey) return;
    if (overlay) { if (e.code === 'Escape') close(); if (overlay === 'ask' && /^[0-9]$/.test(e.key)) { const b = [...document.querySelectorAll('[data-a]')].find(x => x.dataset.a === e.key); if (b) reply(+e.key); } return; }
    if (god && e.code === 'KeyG') { if (!e.repeat) sendGift(); }
    else if (god && e.code === 'KeyV') toggleFly();
    else if (flying && ['KeyW', 'ArrowUp', 'Space'].includes(e.code)) keys.up = true;
    else if (flying && ['KeyS', 'ArrowDown'].includes(e.code)) keys.down = true;
    else if (KEYMAP[e.code]) keys[KEYMAP[e.code]] = true;
    else if (['KeyW', 'ArrowUp', 'Space'].includes(e.code)) { if (!e.repeat) jump(); }
    else if (e.code === 'KeyF' || e.code === 'KeyJ') keys.fire = true;
    else if (e.code === 'KeyQ') cycle(-1);
    else if (e.code === 'KeyE') cycle(1);
    else if (e.code === 'KeyR') ask();
    else if (e.code === 'KeyB') invOpen();
    else if (e.code === 'KeyZ') callStrike('art');
    else if (e.code === 'KeyX') callStrike('air');
    else if (e.code === 'KeyN') callStrike('nuke');
    else if (god && /^Digit[1-5]$/.test(e.code)) callPower(['lightning', 'tornado', 'thunder', 'ice', 'storm'][+e.code.slice(5) - 1]);
    else if (/^Digit[1-9]$/.test(e.code)) { const w = myWeapons()[+e.code.slice(5) - 1]; if (w) { cur = w.id; drawBar(); } }
    else return;
    e.preventDefault();
  }
  function up(e) { if (['KeyW', 'ArrowUp', 'Space'].includes(e.code)) keys.up = false; if (['KeyS', 'ArrowDown'].includes(e.code)) keys.down = false; if (KEYMAP[e.code]) keys[KEYMAP[e.code]] = false; if (e.code === 'KeyF' || e.code === 'KeyJ') keys.fire = false; }
  const toCanvas = ev => { const r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) / r.width * WIDTH, y: (ev.clientY - r.top) / r.height * HEIGHT }; };
  const release = () => { firing = false; keys = {}; };

  Object.assign(E, {
    html: `<div class="tw"><canvas id="twc" width="${WIDTH}" height="${HEIGHT}"></canvas><div class="tw-hud"><div class="tw-bar ${god ? 'one' : ''}" id="twBar"></div><div class="tw-btns" id="twSup"></div>${god ? `<div class="tw-btns">${['lightning', 'tornado', 'thunder', 'ice', 'storm'].map((k, i) => `<button class="tw-card-btn nuke" data-power="${k}">${t('pw_' + k)} <small>${i + 1}</small></button>`).join('')}<button class="tw-card-btn air" data-fly="1">${t('twFly')} <small>V</small></button></div><div class="tw-btns"><select id="giftTo" style="width:auto"></select><select id="giftItem" style="width:auto"><option value="armor">${t('twArmorGift')}</option><option value="ammo">${t('twAmmoGift')}</option><option value="energy">${t('twEnergyGift')}</option><option value="med">${t('twMedGift')}</option>${WEAPONS.map(w => `<option value="${w.id}">${esc(wname(w))}</option>`).join('')}</select><button class="tw-card-btn art" data-gift="1">${t('twGive')}</button></div>` : ''}
      <div class="tw-btns"><button class="lime" data-open="ask">${t('twAsk')}</button><button data-open="shop">${t('twShop')}</button><button class="gray" data-open="ava">${t('twAva')}</button></div>
      <div class="tw-pad"><div><button class="gray" data-hold="left">◀</button><button class="gray" data-hold="right">▶</button></div><div><button class="pink" data-hold="fire">🔥</button><button class="lime" data-hold="jump">⬆</button>${god ? '<button class="gray" data-hold="down">⬇</button>' : ''}</div></div></div></div>`,
    mount() {
      cv = $('#twc'); c = fastEmoji(cv.getContext('2d')); drawBar(); drawSupportButtons(); giftList(); draw();
      $('.tw').addEventListener('click', onClick);
      cv.addEventListener('pointerdown', ev => { if (E.over || overlay || S.paused) return; mouse = toCanvas(ev); firing = true; });
      cv.addEventListener('pointermove', ev => { mouse = toCanvas(ev); });
      cv.addEventListener('pointerleave', () => { if (!firing) mouse = null; });
      cv.addEventListener('contextmenu', ev => ev.preventDefault());
      document.querySelectorAll('[data-hold]').forEach(b => {
        const k = b.dataset.hold;
        b.addEventListener('pointerdown', ev => { ev.preventDefault(); mouse = null; if (k === 'jump' && flying) keys.up = true; else if (k === 'jump') jump(); else keys[k] = true; });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, () => { keys[k] = false; if (k === 'jump') keys.up = false; }));
      });
      document.addEventListener('keydown', down); document.addEventListener('keyup', up);
      window.addEventListener('pointerup', stopFire); window.addEventListener('blur', release);
    },
    begin() { net = setInterval(exchange, 100); },
    stop() {
      ambient(null);
      clearInterval(net);
      document.removeEventListener('keydown', down); document.removeEventListener('keyup', up);
      window.removeEventListener('pointerup', stopFire); window.removeEventListener('blur', release);
    },
    onSnap() { giftList(); },
    frame(dt) {
      tune(dt); frameDt = Math.min(.1, dt / 1000);
      let left = frameDt;
      while (left > .0005) { const step = Math.min(1 / 60, left); time += step * 1000; physics(step); world(step); left -= step; }
      if (firing && mouse) shoot(Math.atan2(sy(p.y + 20) - mouse.y, mouse.x + camX - p.x));
      else if (keys.fire) shoot(autoAngle());
      camY += (Math.max(-60, p.y - 200) - camY) * Math.min(1, dt / 120);
      camX += (Math.max(0, Math.min(WORLD - WIDTH, p.x - WIDTH / 2 + p.face * 70)) - camX) * Math.min(1, dt / 180);
      rotation();
      draw();
      const wz = zone();
      ambient(E.over || wz === 'clear' ? null : wz, Math.min(1, Math.abs(gust()) / 1.2));
    },
    key() { },
    call: callStrike,
    power: callPower,
    state: () => ({ flying, weather: zone(), tornado: !!tornado, bolts: bolts.length, god, jumps: p.jumps, boss, record, vx: p.vx, armor, bullets: bullets.length, strikes, nuke, effects: support.length, beams: beams.length, x: p.x, y: p.y, hp, energy, best, cur, cp: cp.m, ground: p.ground, ammo: inv[cur], camX })
  });
  const stopFire = () => { firing = false; };
  return E;
};

/* ---------- настройки учителя и результаты ---------- */
function towerSettings() {
  const dur = $('#fDur'); if (!dur || $('#towerBox')) return;
  if (![...dur.options].some(o => o.value === '600')) dur.insertAdjacentHTML('beforeend', '<option>600</option><option>900</option><option>1800</option>');
  dur.insertAdjacentHTML('afterend', `<div id="towerBox" style="display:none">
    <label>${t('twHeight')}</label><select id="fHeight">${[250, 500, 750, 1000, 1250, 1500, 1750, 2000].map(v => `<option ${v === 500 ? 'selected' : ''}>${v}</option>`).join('')}</select>
    <label>${t('twDiff')}</label><select id="fTDiff"><option value="easy">${t('twEasy')}</option><option value="medium">${t('twMed')}</option><option value="hard">${t('twHard')}</option></select>
    <label>${t('twPlace')}</label><select id="fPlace">${['mix', ...Object.keys(PLACES)].map(v => `<option value="${v}">${t('p_' + v)}</option>`).join('')}</select>
    <label>${t('twWeather')}</label><select id="fWeather">${['mix', 'clear', 'wind', 'snow', 'rain'].map(v => `<option value="${v}">${t('w' + v[0].toUpperCase() + v.slice(1))}</option>`).join('')}</select>
    <label>${t('twMap')}</label><select id="fMapW"><option value="960">${t('twMapS')}</option><option value="2400" selected>${t('twMapW')}</option><option value="3840">${t('twMapH')}</option></select>
    <label>${t('twStartE')}</label><input id="fEnergy" type="number" min="0" max="100000" step="50" value="600">
    <label>${t('twGain')}</label><input id="fGain" type="number" min="10" max="5000" step="10" value="150">
    <label>${t('twRotate')}</label><select id="fRotate"><option value="0">${t('twNever')}</option>${[10, 20, 30, 60].map(n => `<option value="${n}" ${n === 20 ? 'selected' : ''}>${t('twEvery', { n })}</option>`).join('')}</select>
    <label>${t('twNukeOn')}</label><select id="fNuke"><option value="on">${t('twNukeYes')}</option><option value="off">${t('twNukeNo')}</option></select>
    <div id="nukeBox">
    <label>${t('twNukeAt')}</label><input id="fNukeAt" type="number" min="10" max="100" step="5" value="75">
    <label>${t('twNukeR')}</label><input id="fNukeR" type="number" min="20" max="2000" step="10" value="200">
    <label>${t('twNukeDrop')}</label><input id="fNukeDrop" type="number" min="10" max="1000" step="10" value="50">
    <label>${t('twNukeN')}</label><select id="fNukeN">${[1, 2, 3, 4, 5].map(n => `<option>${n}</option>`).join('')}</select></div>
    <label>${t('twBots')}</label><select id="fBots">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option>${n}</option>`).join('')}</select>
    <label>${t('twBotStart')}</label><select id="fBotStart">${[0, 10, 30, 50, 70, 100].map(n => `<option value="${n}" ${n === 10 ? 'selected' : ''}>${n}%</option>`).join('')}</select>
    <label>${t('twBotGain')}</label><select id="fBotGain">${[1, 2, 5, 10].map(n => `<option value="${n}" ${n === 5 ? 'selected' : ''}>+${n}%</option>`).join('')}</select>
    <label>${t('twShopSkins')}</label><select id="fSkinShop"><option value="off">${t('twAllFree')}</option><option value="on">${t('twForCoins')}</option></select>
    <label>${t('twTeamsOn')}</label><select id="fTeamsT"><option value="off">${t('twNo')}</option><option value="on">${t('twYes')}</option></select>
    <label>${t('twBossOn')}</label><select id="fBossT"><option value="on">${t('twYes')}</option><option value="off">${t('twNo')}</option></select>
    <label>${t('twDragonLv')}</label><select id="fDragon">${['easy', 'medium', 'hard', 'hell'].map(v => `<option value="${v}" ${v === 'medium' ? 'selected' : ''}>${t('twDr_' + v)}</option>`).join('')}</select>
    <label>${t('twPvp')}</label><select id="fPvp"><option value="on">${t('twOn')}</option><option value="off">${t('twOff')}</option></select></div>`);
  const isOn = () => !!document.querySelector('#modes .mode.on[data-m="tower"]');
  const toggle = () => { $('#towerBox').style.display = isOn() ? '' : 'none'; };
  document.querySelectorAll('#modes .mode').forEach(x => x.addEventListener('click', () => { toggle(); if (x.dataset.m === 'tower') dur.value = '600'; }));
  const get = window.getForm, set = window.setForm;
  $('#fTDiff').onchange = () => { $('#fDiff').value = $('#fTDiff').value; };
  $('#fDiff').addEventListener('change', () => { $('#fTDiff').value = $('#fDiff').value; });
  $('#fNuke').onchange = () => { $('#nukeBox').style.display = $('#fNuke').value === 'on' ? '' : 'none'; };
  window.getForm = () => Object.assign(get(), { dragonLv: $('#fDragon').value, bots: +$('#fBots').value, botStart: +$('#fBotStart').value, botGain: +$('#fBotGain').value, skinShop: $('#fSkinShop').value, towerTeams: $('#fTeamsT').value, towerBoss: $('#fBossT').value, nuke: $('#fNuke').value, nukeAt: +$('#fNukeAt').value, nukeR: +$('#fNukeR').value, nukeDrop: +$('#fNukeDrop').value, nukeN: +$('#fNukeN').value, mapw: +$('#fMapW').value, energy: +$('#fEnergy').value, gain: +$('#fGain').value, rotate: +$('#fRotate').value, place: $('#fPlace').value, height: +$('#fHeight').value, weather: $('#fWeather').value, pvp: $('#fPvp').value });
  window.setForm = s => { set(s); if ([...dur.options].some(o => +o.value === s.duration)) dur.value = s.duration; $('#fHeight').value = s.height || 500; $('#fPlace').value = s.place || 'mix'; $('#fTDiff').value = s.diff || 'easy'; $('#fWeather').value = s.weather || 'mix'; $('#fPvp').value = s.pvp || 'on'; $('#fMapW').value = s.mapw || 2400; $('#fEnergy').value = s.energy != null ? s.energy : 600; $('#fGain').value = s.gain || 150; $('#fRotate').value = (s.rotate != null ? s.rotate : 20); $('#fSkinShop').value = s.skinShop || 'off'; $('#fDragon').value = s.dragonLv || 'medium'; $('#fBots').value = s.bots || 0; $('#fBotStart').value = (s.botStart != null ? s.botStart : 10); $('#fBotGain').value = s.botGain || 5; $('#fTeamsT').value = s.towerTeams || 'off'; $('#fBossT').value = s.towerBoss || 'on'; $('#fNuke').value = s.nuke || 'on'; $('#fNukeAt').value = s.nukeAt || 75; $('#fNukeR').value = s.nukeR || 200; $('#fNukeDrop').value = s.nukeDrop || 50; $('#fNukeN').value = s.nukeN || 1; $('#fNuke').onchange(); toggle(); };
  toggle();
}
const twPanelBase = adminPanel;
adminPanel = async function () { await twPanelBase(); towerSettings(); };
const twSnapBase = adminSnap;
adminSnap = function () {
  twSnapBase();
  if (S.settings.mode !== 'tower' || !lanesEl || S.state === 'lobby') return;
  lanesEl.style.display = '';
  renderLanes(lanesEl, S.players.map(p => ({ id: p.id, name: p.name, emoji: p.emoji, progress: p.score })), S.settings.height, null);
};
const twCell = resultCell;
resultCell = function (p) { return S.settings.mode === 'tower' ? p.score + ' м · ⚔️ ' + (p.kills || 0) : twCell(p); };
