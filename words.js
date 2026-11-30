'use strict';
// Слова и тексты (ru, uz, en). Можно свободно добавлять свои.
const words = {
  ru: {
    easy: 'дом кот сон лес мир нос рот сад мяч лук мак час год день стол река рыба мама папа окно небо море снег дождь ветер лето зима весна осень книга ручка школа друг цвет парта доска мел урок класс игра мышь слон волк лиса заяц утка рука нога глаз стул лампа чай суп хлеб сыр мед торт яблоко груша слива'.split(' '),
    medium: 'учитель ученик тетрадь портфель каникулы дорога машина самолет медведь воробей улыбка праздник подарок компьютер телефон мороженое корабль планета ракета футбол баскетбол картина музыка песня танцы цветы деревья облако радуга молния ромашка обезьяна крокодил кенгуру пингвин зеркало шоколад конфеты'.split(' '),
    hard: 'клавиатура путешествие одноклассник достопримечательность программирование математика библиотека приключение динозавр географическая замечательный внимательный трудолюбивый удивительный фантастический воображение любознательный энциклопедия лаборатория космонавт парашютист строительство архитектура электричество'.split(' ')
  },
  uz: {
    easy: "uy it mol non suv olma tosh qalam kitob maktab ona ota bola qush baliq gul daraxt quyosh oy yulduz kun tun yil qor yomgir shamol bahor yoz kuz qish non osh choy sut qand tuz qo'l oyoq ko'z quloq burun".split(' '),
    medium: "o'qituvchi o'quvchi daftar sumka darslik sinf do'st oila oshxona deraza stol stul kompyuter telefon mashina samolyot daryo tog' bog' shahar qishloq mevalar sabzavot bayram sovg'a musiqa rasm futbol".split(' '),
    hard: "klaviatura sayohat sinfdosh dasturlash matematika kutubxona sarguzasht dinozavr geografiya ajoyib e'tiborli mehnatkash hayratlanarli tasavvur qiziquvchan ensiklopediya laboratoriya kosmonavt qurilish me'morchilik elektr".split(' ')
  },
  en: {
    easy: 'cat dog sun map red blue book fish bird tree milk jump play ball door moon star rain snow hand foot nose cake bear frog duck pen cup bag hat egg ice box car bus run sit eat'.split(' '),
    medium: 'school teacher friend garden window yellow orange purple monkey rabbit pencil bottle summer winter family kitchen button silver rocket planet dragon pirate castle forest island'.split(' '),
    hard: 'keyboard adventure beautiful elephant chocolate dinosaur celebrate wonderful mountain butterfly computer homework telescope fantastic university imagination champion experiment dictionary'.split(' ')
  }
};

const sentences = {
  ru: [
    'Мы любим учиться и узнавать новое каждый день.',
    'Быстрые пальцы помогают быстро писать на клавиатуре.',
    'Зимой на улице холодно, а дома тепло и уютно.',
    'Маленький котенок играет с клубком красной шерсти.',
    'Весной все деревья покрываются зеленой листвой.',
    'Друзья вместе пошли в парк и катались на велосипедах.',
    'Чтобы печатать быстро, нужно тренироваться каждый день.',
    'Солнце светит ярко, и птицы поют веселые песни.',
    'На уроке информатики мы учимся работать на компьютере.',
    'Хорошая книга всегда становится лучшим другом.',
    'Ракета полетела высоко в небо и скрылась за облаками.',
    'Не смотри на клавиши, смотри на экран и печатай всеми пальцами.',
    'Тот, кто не боится ошибок, быстрее всех учится новому.',
    'Большой слон медленно шел по дороге к реке.'
  ],
  uz: [
    "Biz har kuni yangi narsalarni o'rganishni yaxshi ko'ramiz.",
    'Tez barmoqlar klaviaturada tez yozishga yordam beradi.',
    'Qishda tashqarida sovuq, uyda esa issiq va qulay.',
    "Kichkina mushuk qizil ip bilan o'ynayapti.",
    'Bahorda barcha daraxtlar yam-yashil barglar bilan qoplanadi.',
    "Do'stlar birga bog'ga borib, velosipedda uchishdi.",
    'Tez yozish uchun har kuni mashq qilish kerak.',
    "Quyosh yorqin porlaydi va qushlar quvnoq qo'shiq kuylaydi.",
    "Informatika darsida biz kompyuterda ishlashni o'rganamiz.",
    "Yaxshi kitob doim eng yaxshi do'st bo'ladi.",
    "Raketa osmonga baland uchib, bulutlar ortida ko'rinmay qoldi.",
    'Klavishlarga emas, ekranga qara va barcha barmoqlar bilan yoz.'
  ],
  en: [
    'We love to learn something new every day.',
    'Fast fingers help you type quickly on the keyboard.',
    'The little cat is playing with a ball of red wool.',
    'In spring all the trees are covered with green leaves.',
    'Friends went to the park together and rode their bikes.',
    'To type fast you need to practice every single day.',
    'The sun is shining and the birds are singing happy songs.',
    'In computer class we learn how to work with a computer.',
    'A good book can always become your best friend.',
    'The rocket flew high into the sky and disappeared in the clouds.',
    'Do not look at the keys, look at the screen and use all your fingers.',
    'A big elephant slowly walked along the road to the river.'
  ]
};

module.exports = { words, sentences };
