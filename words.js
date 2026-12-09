'use strict';
// Слова и тексты (ru, uz, en). Можно свободно добавлять свои.
const words = {
  ru: {
    easy: 'дом кот сон лес мир нос рот сад мяч лук мак час год день стол река рыба мама папа окно небо море снег дождь ветер лето зима весна осень книга ручка школа друг цвет парта доска мел урок класс игра мышь слон волк лиса заяц утка рука нога глаз стул лампа чай суп хлеб сыр мед торт яблоко груша слива ананас арбуз банан вишня лимон ягода гриб белка жук пчела оса муха гусь сова грач тигр лев зебра конь корова овца коза свинья курица петух дверь пол стена крыша ранец шкаф диван кровать ложка вилка нож чашка тарелка чайник каша масло молоко сахар соль туча радуга солнце луна звезда гром май июнь июль песня танец сказка мультик подарок шар кубик робот ракета поезд лодка шапка шарф варежки носки платье куртка ботинки сапоги карман пуговица очки зонт часы ключ замок мост город улица парк горка качели сетка гол ворота лыжи санки коньки шайба клюшка'.split(' '),
    medium: 'учитель ученик тетрадь портфель каникулы дорога машина самолет медведь воробей улыбка праздник подарок компьютер телефон мороженое корабль планета ракета футбол баскетбол картина музыка песня танцы цветы деревья облако радуга молния ромашка обезьяна крокодил кенгуру пингвин зеркало шоколад конфеты ласточка синица кролик хомяк попугай бабочка стрекоза кузнечик комар паук улитка черепаха жираф верблюд олень лошадь собака кошка котенок щенок телевизор холодильник стиральная кухня комната коридор балкон подъезд магазин аптека больница библиотека площадь остановка автобус троллейбус трамвай велосипед самокат вертолет пароход цветок василек тюльпан подснежник береза сосна ель дуб клен тополь малина клубника смородина морковь картошка капуста помидор огурец редис свекла горох фасоль конфета печенье пирожок пельмени лапша сосиска котлета выходные рисунок краски кисточка карандаш линейка ластик пенал дневник'.split(' '),
    hard: 'клавиатура путешествие одноклассник достопримечательность программирование математика библиотека приключение динозавр географическая замечательный внимательный трудолюбивый удивительный фантастический воображение любознательный энциклопедия лаборатория космонавт парашютист строительство архитектура электричество библиотекарь пластилин экскурсия фотография география литература информатика физкультура олимпиада чемпионат соревнование тренировка выступление изобретатель исследователь путешественник астроном велосипедист фантазия любознательность старательность внимательность ответственность дружелюбный находчивый наблюдательный изумительный великолепный разноцветный многоэтажный круглогодичный'.split(' ')
  },
  uz: {
    easy: "uy it mol non suv olma tosh qalam kitob maktab ona ota bola qush baliq gul daraxt quyosh oy yulduz kun tun yil qor yomgir shamol bahor yoz kuz qish non osh choy sut qand tuz oyoq quloq burun sher ari tog daryo dengiz osmon bulut chaqmoq kamalak toshbaqa qurbaqa chumoli pashsha kapalak tulki bori ayiq fil zebra maymun echki qoy sigir ot tuya mushuk quyon sichqon tovuq horoz nok anor uzum shaftoli gilos limon banan tarvuz qovun sabzi piyoz kartoshka pomidor bodring qalampir kabob salat gilam parda eshik deraza devor tom pol stol stul karavot shkaf soat kalit qulf koptok uchar raqs ertak rasm quti sumka shapka shim paypoq poyabzal ordak goz yog shorva sovga koylak qoshiq oyin romol qolqop".split(' '),
    medium: "daftar sumka darslik sinf oila oshxona deraza stol stul kompyuter telefon mashina samolyot daryo shahar qishloq mevalar sabzavot bayram musiqa rasm futbol maktab qalam yulduz baliqchi oqituvchi oquvchi dostlik bogcha kutubxona tadbir dam olish mashq dars uyga vazifa imtihon baho kitobxon rassom musiqachi shifokor haydovchi dehqon uchuvchi dengizchi novvoy oshpaz quruvchi yongin signal politsiyachi fil jiraf maymun pingvin delfin kapalak chigirtka tipratikan olmaxon kenguru timsoh kamalak quyoshli qorboron momaqaldiroq velosiped samokat vertolyot raketa bekat bozor teatr muzey stadion suzish yugurish sakrash oqish yozish sanash".split(' '),
    hard: "klaviatura sayohat sinfdosh dasturlash matematika kutubxona sarguzasht dinozavr geografiya ajoyib mehnatkash hayratlanarli tasavvur qiziquvchan ensiklopediya laboratoriya kosmonavt qurilish elektr informatika mashqlar adabiyot kimyo biologiya astronomiya arxitektura fotosurat bayramona musobaqa turnir tajriba kashfiyot ixtirochi tadqiqotchi basketbol voleybol gimnastika dostlik mehribonlik ijodkorlik qiziquvchanlik masuliyat chiroyli fantastik turlicha muhim xavfli qulay sarguzashtli sirli ulkan mazali".split(' ')
  },
  en: {
    easy: 'cat dog sun map red blue book fish bird tree milk jump play ball door moon star rain snow hand foot nose cake bear frog duck pen cup bag hat egg ice box car bus run sit eat cow pig hen bee ant bug fox lion wolf deer goat sheep horse mouse rabbit snake tiger zebra panda koala apple pear plum lemon grape melon peach mango bread rice soup candy honey sugar salt water juice tea plate spoon fork knife desk chair window wall roof floor lamp bed sofa table clock key lock kite doll toy game song dance story movie gift card cap shoe sock coat dress shirt pants scarf glove wind cloud rainbow storm thunder fire day night week year spring summer autumn winter green yellow pink black white brown orange purple home park road bridge city town farm river lake sea beach hill mountain'.split(' '),
    medium: 'school teacher friend garden window yellow orange purple monkey rabbit pencil bottle summer winter family kitchen button silver rocket planet dragon pirate castle forest island student lesson homework notebook backpack library playground classroom brother sister grandma grandpa neighbor birthday holiday vacation weekend morning evening breakfast dinner bedroom bathroom balcony picture painting drawing music guitar piano violin drum singer dancer doctor driver farmer pilot sailor baker cook painter builder fireman policeman elephant giraffe penguin dolphin octopus butterfly dragonfly grasshopper hedgehog squirrel kangaroo crocodile rainbow sunshine snowman snowflake thunderstorm bicycle scooter airplane helicopter submarine station village market theatre museum stadium swimming running jumping climbing reading writing counting singing dancing painting'.split(' '),
    hard: 'keyboard adventure beautiful elephant chocolate dinosaur celebrate wonderful mountain butterfly computer homework telescope fantastic university imagination champion experiment dictionary encyclopedia mathematics geography literature chemistry biology astronomy electricity architecture photography celebration competition tournament discovery invention scientist inventor explorer astronaut basketball volleyball gymnastics skateboard snowboarding independence friendship kindness creativity curiosity responsibility marvelous incredible different important dangerous comfortable adventurous mysterious enormous delicious'.split(' ')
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
    'Biz har kuni yangi narsalar bilan tanishamiz.',
    'Tez barmoqlar klaviaturada tez yozishga yordam beradi.',
    'Qishda tashqarida sovuq, uyda esa issiq va qulay.',
    'Kichkina mushuk derazada yotibdi.',
    'Bahorda barcha daraxtlar yam-yashil barglar bilan qoplanadi.',
    'Bolalar birga parkka borib, velosipedda uchishdi.',
    'Tez yozish uchun har kuni mashq qilish kerak.',
    'Quyosh yorqin porlaydi va qushlar quvnoq kuylaydi.',
    'Informatika darsida biz kompyuterda ishlaymiz.',
    'Yaxshi kitob bizga doim yordam beradi.',
    'Raketa osmonga baland uchib, bulutlar ortiga kirib ketdi.',
    'Klavishlarga emas, ekranga qarab barcha barmoqlar bilan yozing.'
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
