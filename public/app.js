'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IS_ADMIN = location.pathname.startsWith('/admin');

/* ======================= ПЕРЕВОДЫ / TRANSLATIONS ======================= */
const T = {
  ru: {
    zombie_n: 'Зомби', zombie_d: 'Зомби идут к твоей базе! Печатай слова, пока они не дошли. 5 жизней.',
    ufo_n: 'НЛО', ufo_d: 'Пришельцы спускаются зигзагом. Сбей их словами! 5 жизней.',
    bomb_n: 'Бомбы', bomb_d: 'У каждой бомбы горит фитиль. Набери слово — обезвредь её! 5 жизней.',
    mole_n: 'Кроты', mole_d: 'Кроты вылезают из нор. Набери слово, пока крот не спрятался!',
    hangman_n: 'Виселица', hangman_d: 'Угадай слово по буквам. Восемь ошибок — и слово проиграно.',
    ninja_n: 'Ниндзя', ninja_d: 'Слова-фрукты взлетают и падают. Руби их, пока не упали! 5 жизней.',
    fish_n: 'Рыбки', fish_d: 'Рыбки плывут справа налево. Поймай слово, пока рыбка не уплыла! 5 жизней.',
    ghost_n: 'Привидения', ghost_d: 'Слова-призраки мерцают и исчезают. Успей набрать! 5 жизней.',
    chain_n: 'Цепочка слов', chain_d: 'Напечатай любое слово на последнюю букву предыдущего слова.', chainHint: 'Любое слово на букву', chainN: 'ЗВЕНЬЯ',
    perfect_n: 'Без ошибок', perfect_d: 'Каждое слово без опечаток: серия растёт, а ошибка сбрасывает только серию.',
    aim_n: 'Прицел', aim_d: 'Без клавиатуры! Нажимай мышкой или пальцем на мишени, пока они не исчезли.', hits: 'ПОПАДАНИЯ',
    stars_n: 'Ловец звёзд', stars_d: 'Лови звёзды ⭐ и 🌟 касанием, а бомбы 💣 не трогай! 5 жизней.',
    pairs_n: 'Найди пару', pairs_d: 'Запомни картинки и находи одинаковые пары. Нажимай на карточки.',
    reaction_n: 'Реакция', reaction_d: 'Жди, пока поле станет зелёным, и нажми как можно быстрее. Рано нажал — промах!',
    colors_n: 'Цвета', colors_d: 'Прочитай слово и нажми кнопку этого цвета. Цвет букв может обмануть!',
    count_n: 'Сколько?', count_d: 'Посчитай картинки и выбери правильное число.',
    mathclick_n: 'Примеры', mathclick_d: 'Реши пример в уме и нажми правильный ответ.',
    odd_n: 'Найди лишнее', odd_d: 'Одна картинка отличается от остальных. Найди её и нажми!',
    simon_n: 'Повтори узор', simon_d: 'Запомни, в каком порядке загораются цвета, и повтори.',
    order_n: 'По порядку', order_d: 'Нажимай на числа по возрастанию, начиная с 1, как можно быстрее.',
    cat_type: 'Скоростная печать', cat_keys: 'Буквы и клавиши', cat_words: 'Слова и грамотность', cat_action: 'Экшн со словами', cat_mem: 'Память и внимание', cat_math: 'Математика и счёт', cat_mouse: 'Мышь и реакция',
    r_wait: 'Жди…', r_go: 'ЖМИ!', r_early: 'Слишком рано!', ms: 'мс', simonWatch: 'Смотри…', simonGo: 'Твой ход!', simonOops: 'Ой! Смотри ещё раз',
    col0: 'Красный', col1: 'Синий', col2: 'Зелёный', col3: 'Жёлтый', col4: 'Розовый', col5: 'Оранжевый',
    lbTitle: '🏆 Общий рейтинг', lbHint: 'Для каждого ученика берётся лучший балл в каждой игре, и все лучшие баллы суммируются.', lbName: 'Ученик', lbTotal: 'Сумма', lbGames: 'Лучшие баллы по играм',
    lbRefresh: '🔄 Обновить', lbCsv: '⬇ Скачать таблицу (CSV)', lbReset: '🗑 Сбросить рейтинг', lbResetConfirm: 'Удалить весь рейтинг всех учеников? Это нельзя отменить.', lbEmpty: 'Пока никто не сыграл. Рейтинг появится после первого раунда.',
    recordNew: '🎉 Новый рекорд в этой игре!', yourBest: 'Лучший балл в этой игре', yourSum: 'Твоя сумма баллов', lbTop: 'Рейтинг класса', lbRounds: 'раундов',
    race_n: 'Гонка', race_d: 'Печатай текст — твоя машинка едет вперёд. Кто первый к финишу?',
    rain_n: 'Падающие слова', rain_d: 'Слова падают сверху. Успей набрать их! 5 жизней.',
    sprint_n: 'Спринт', sprint_d: 'Слова одно за другим. Больше слов за время и комбо — больше очков.',
    boss_n: 'Босс', boss_d: 'Весь класс против босса! Каждое слово бьёт его.',
    balloon_n: 'Шарики', balloon_d: 'Шарики с буквами летят вверх. Нажми букву, чтобы лопнуть! 5 жизней.',
    anagram_n: 'Анаграмма', anagram_d: 'Буквы перемешаны. Угадай слово и напечатай его!',
    memory_n: 'Память', memory_d: 'Слово показывается на миг и исчезает. Напечатай по памяти!',
    math_n: 'Математика', math_d: 'Реши пример и напечатай ответ цифрами.',
    letters_n: 'Буквы', letters_d: 'Появляется буква — найди её на клавиатуре и нажми. Учит клавиши!',
    missing_n: 'Пропущенная буква', missing_d: 'В слове пропущены буквы. Впиши только недостающие!',
    reverse_n: 'Наоборот', reverse_d: 'Напечатай слово задом наперёд!',
    numbers_n: 'Цифры', numbers_d: 'Печатай ряды цифр — тренируй верхний ряд клавиатуры.',
    finish_n: 'Закончи слово', finish_d: 'Показана половина слова — допиши остальное!',
    runaway_n: 'Побег', runaway_d: 'За тобой гонится монстр! Каждое слово даёт отрыв. Догонит — игра окончена.',
    team_n: 'Командная гонка', team_d: 'Класс делится на команды. Буквы всех игроков двигают машинку команды!',
    teamsCount: 'Количество команд', team0: 'Красные', team1: 'Синие', team2: 'Зелёные', team3: 'Жёлтые', yourTeam: 'Твоя команда',
    teamWonMine: 'Твоя команда победила!', teamPlaceN: 'Твоя команда на {n} месте', teamHint: 'Печатай текст! Он повторяется, а твои буквы двигают всю команду.', chars: 'симв.',
    anaHint: 'Буквы перемешаны — собери слово. Esc — пропустить', memHint: 'Запомни слово! Забыл? Esc — подглянуть (сбросит комбо)', mathHint: 'Печатай ответ цифрами', solved: 'РЕШЕНО',
    subtitle: 'Учись печатать и побеждай!', roomCode: 'Код комнаты (скажет учитель)', yourName: 'Твоё имя', namePh: 'Например, Али', play: 'Играть! 🚀',
    exit: 'Выйти', room: 'Комната', closedByTeacher: 'Учитель закрыл комнату',
    waiting: 'Ждём, пока учитель начнёт игру…', layoutHint: 'Положи пальцы на клавиатуру и проверь раскладку',
    lay_ru: 'русская', lay_en: 'английская', lay_uz: 'узбекская латиница',
    youWon: 'Ты победил!', placeN: 'Отлично! {n} место!', yourPlace: 'Твоё место: {n}', bossWon: 'Класс победил босса!', bossHeld: 'Босс выстоял… Попробуйте ещё!',
    speed: 'Скорость', wpmUnit: 'слов/мин', accuracy: 'Точность', points: 'Очки', waitNext: 'Ждём следующий раунд от учителя…',
    player: 'Игрок', result: 'Результат', wpm: 'WPM', acc: 'Точность', gain: '+Очки', total: 'Всего', sec: 'c', pts: 'очк.', dmg: 'урона',
    ready: 'Готовься!', go: 'СТАРТ!', time: 'ВРЕМЯ', wpmH: 'СЛОВ/МИН', accH: 'ТОЧНОСТЬ', lives: 'ЖИЗНИ', score: 'ОЧКИ', combo: 'КОМБО', myDmg: 'МОЙ УРОН',
    raceHint: 'Нажимай правильную букву — и машинка поедет. Не смотри на клавиши! 👀', finish: '🏁 Финиш! Ждём остальных…',
    gameOver: '💥 Игра окончена', watchOthers: 'Смотри, как играют другие',
    adminTitle: 'Учитель', adminPanel: 'Панель учителя', pin: 'PIN-код', login: 'Войти', wrongPin: 'Неверный PIN', pinHint: 'Сначала 1234. После входа смените PIN кнопкой «Сменить PIN»',
    settings: '⚙️ Настройки игры', chooseGame: 'Выбери игру', lang: 'Язык слов', diff: 'Сложность', easy: 'Лёгкая (короткие слова)', medium: 'Средняя', hard: 'Сложная (длинные слова)',
    duration: 'Длительность (секунды)', bossHp: 'Здоровье босса на 1 игрока', custom: 'Свой текст / слова (необязательно)',
    customPh: 'Вставьте свой текст из учебника. Для гонки — это текст, для остальных игр — набор слов.', create: 'Создать комнату',
    rooms: 'Комнаты', roomsHint: 'Настрой игру слева и нажми «Создать комнату». Ученики введут код комнаты и своё имя.', noRooms: 'Пока нет созданных комнат.', open: 'Открыть', pl: 'игр.',
    roomCodeBig: 'КОД КОМНАТЫ', studentsGo: 'УЧЕНИКИ ЗАХОДЯТ НА', sameWifi: '(в одной Wi-Fi сети с твоим компьютером)', code: 'Код',
    st_lobby: 'Ожидание игроков', st_playing: 'Игра идёт', st_finished: 'Раунд завершён',
    start: '▶ Старт!', stop: '⏹ Остановить', again: '🔁 Ещё раз', toLobby: '🏠 В лобби (сменить игру)', apply: '💾 Применить настройки', zero: '0️⃣ Обнулить очки', closeRoom: '🗑 Закрыть комнату',
    closeConfirm: 'Закрыть комнату? Все ученики будут отключены.', waitStudents: 'Ждём учеников… Пусть введут код комнаты.', progress: 'Прогресс', startIn: 'Старт через', bossLbl: 'Босс',
    e1: 'Комната не найдена', e2: 'Комната с таким кодом не найдена', e3: 'Напиши своё имя', e4: 'Игра уже идёт. Подожди следующий раунд!', e5: 'Такое имя уже есть, добавь букву или цифру',
    e6: 'Комната заполнена', e7: 'Неверный PIN-код', e8: 'Нельзя менять во время игры', e9: 'Игра уже идёт', e10: 'Пока нет игроков', err: 'Ошибка'
  },
  en: {
    zombie_n: 'Zombies', zombie_d: 'Zombies walk to your base! Type the words before they arrive. 5 lives.',
    ufo_n: 'UFO', ufo_d: 'Aliens descend in a zigzag. Shoot them down with words! 5 lives.',
    bomb_n: 'Bombs', bomb_d: 'Every bomb has a burning fuse. Type the word to defuse it! 5 lives.',
    mole_n: 'Moles', mole_d: 'Moles pop out of holes. Type the word before the mole hides!',
    hangman_n: 'Hangman', hangman_d: 'Guess the word letter by letter. Eight mistakes and the word is lost.',
    ninja_n: 'Ninja', ninja_d: 'Fruit-words fly up and fall. Slice them before they drop! 5 lives.',
    fish_n: 'Fish', fish_d: 'Fish swim from right to left. Catch the word before the fish swims away! 5 lives.',
    ghost_n: 'Ghosts', ghost_d: 'Ghost words flicker and vanish. Type them in time! 5 lives.',
    chain_n: 'Word Chain', chain_d: 'Type any word that starts with the last letter of the previous word.', chainHint: 'Any word starting with', chainN: 'LINKS',
    perfect_n: 'Flawless', perfect_d: 'Type every word without typos: the streak grows, a mistake resets only the streak.',
    aim_n: 'Aim', aim_d: 'No keyboard! Click or tap the targets before they vanish.', hits: 'HITS',
    stars_n: 'Star Catcher', stars_d: 'Tap the stars ⭐ and 🌟, but do not touch the bombs 💣! 5 lives.',
    pairs_n: 'Find the Pair', pairs_d: 'Remember the pictures and find matching pairs. Click the cards.',
    reaction_n: 'Reaction', reaction_d: 'Wait until the field turns green, then click as fast as you can. Too early is a miss!',
    colors_n: 'Colors', colors_d: 'Read the word and press the button of that color. The ink color can fool you!',
    count_n: 'How Many?', count_d: 'Count the pictures and pick the right number.',
    mathclick_n: 'Sums', mathclick_d: 'Solve the sum in your head and press the right answer.',
    odd_n: 'Odd One Out', odd_d: 'One picture is different from the rest. Find it and click it!',
    simon_n: 'Repeat the Pattern', simon_d: 'Remember the order the colors light up and repeat it.',
    order_n: 'In Order', order_d: 'Click the numbers in order starting from 1 as fast as you can.',
    cat_type: 'Speed typing', cat_keys: 'Letters & keys', cat_words: 'Words & spelling', cat_action: 'Word action', cat_mem: 'Memory & attention', cat_math: 'Math & counting', cat_mouse: 'Mouse & reaction',
    r_wait: 'Wait…', r_go: 'CLICK!', r_early: 'Too early!', ms: 'ms', simonWatch: 'Watch…', simonGo: 'Your turn!', simonOops: 'Oops! Watch again',
    col0: 'Red', col1: 'Blue', col2: 'Green', col3: 'Yellow', col4: 'Pink', col5: 'Orange',
    lbTitle: '🏆 Overall ranking', lbHint: 'Each student\'s best score in every game is taken, and all the best scores are added up.', lbName: 'Student', lbTotal: 'Total', lbGames: 'Best scores by game',
    lbRefresh: '🔄 Refresh', lbCsv: '⬇ Download table (CSV)', lbReset: '🗑 Reset ranking', lbResetConfirm: 'Delete the whole ranking for all students? This cannot be undone.', lbEmpty: 'Nobody has played yet. The ranking appears after the first round.',
    recordNew: '🎉 New record in this game!', yourBest: 'Best score in this game', yourSum: 'Your total score', lbTop: 'Class ranking', lbRounds: 'rounds',
    race_n: 'Race', race_d: 'Type the text and your car moves forward. Who gets to the finish first?',
    rain_n: 'Falling Words', rain_d: 'Words fall from the top. Type them before they land! 5 lives.',
    sprint_n: 'Sprint', sprint_d: 'Words one after another. More words in time and combos give more points.',
    boss_n: 'Boss', boss_d: 'The whole class against the boss! Every word hits it.',
    balloon_n: 'Balloons', balloon_d: 'Balloons with letters float up. Press the letter to pop it! 5 lives.',
    anagram_n: 'Anagram', anagram_d: 'The letters are mixed up. Guess the word and type it!',
    memory_n: 'Memory', memory_d: 'The word flashes and disappears. Type it from memory!',
    math_n: 'Math', math_d: 'Solve the problem and type the answer with digits.',
    letters_n: 'Letters', letters_d: 'A letter appears — find it on the keyboard and press it. Learn the keys!',
    missing_n: 'Missing Letter', missing_d: 'Letters are missing in the word. Type only the missing ones!',
    reverse_n: 'Backwards', reverse_d: 'Type the word backwards!',
    numbers_n: 'Numbers', numbers_d: 'Type rows of digits to train the top row of the keyboard.',
    finish_n: 'Finish the Word', finish_d: 'Half of the word is shown — type the rest!',
    runaway_n: 'Escape', runaway_d: 'A monster is chasing you! Each word gives you a lead. If it catches you, game over.',
    team_n: 'Team Race', team_d: "The class splits into teams. Every player's letters move the team car!",
    teamsCount: 'Number of teams', team0: 'Red', team1: 'Blue', team2: 'Green', team3: 'Yellow', yourTeam: 'Your team',
    teamWonMine: 'Your team won!', teamPlaceN: 'Your team is in place {n}', teamHint: 'Type the text! It repeats, and your letters move the whole team.', chars: 'chars',
    anaHint: 'The letters are mixed up — make the word. Esc to skip', memHint: 'Remember the word! Forgot? Esc to peek (resets combo)', mathHint: 'Type the answer with digits', solved: 'SOLVED',
    subtitle: 'Learn to type and win!', roomCode: 'Room code (ask your teacher)', yourName: 'Your name', namePh: 'For example, Ali', play: 'Play! 🚀',
    exit: 'Exit', room: 'Room', closedByTeacher: 'The teacher closed the room',
    waiting: 'Waiting for the teacher to start the game…', layoutHint: 'Put your fingers on the keyboard and check the layout',
    lay_ru: 'Russian', lay_en: 'English', lay_uz: 'Uzbek Latin',
    youWon: 'You won!', placeN: 'Great! Place {n}!', yourPlace: 'Your place: {n}', bossWon: 'The class beat the boss!', bossHeld: 'The boss survived… Try again!',
    speed: 'Speed', wpmUnit: 'words/min', accuracy: 'Accuracy', points: 'Points', waitNext: 'Waiting for the next round from the teacher…',
    player: 'Player', result: 'Result', wpm: 'WPM', acc: 'Accuracy', gain: '+Points', total: 'Total', sec: 's', pts: 'pts', dmg: 'damage',
    ready: 'Get ready!', go: 'GO!', time: 'TIME', wpmH: 'WORDS/MIN', accH: 'ACCURACY', lives: 'LIVES', score: 'SCORE', combo: 'COMBO', myDmg: 'MY DAMAGE',
    raceHint: 'Press the right key and your car moves. Don\'t look at the keys! 👀', finish: '🏁 Finish! Waiting for the others…',
    gameOver: '💥 Game over', watchOthers: 'Watch how the others play',
    adminTitle: 'Teacher', adminPanel: 'Teacher panel', pin: 'PIN code', login: 'Log in', wrongPin: 'Wrong PIN', pinHint: 'It starts as 1234. After signing in, change it with “Change PIN”',
    settings: '⚙️ Game settings', chooseGame: 'Choose a game', lang: 'Words language', diff: 'Difficulty', easy: 'Easy (short words)', medium: 'Medium', hard: 'Hard (long words)',
    duration: 'Duration (seconds)', bossHp: 'Boss health per player', custom: 'Custom text / words (optional)',
    customPh: 'Paste your own text from the textbook. For Race it is the text, for other games it is a set of words.', create: 'Create room',
    rooms: 'Rooms', roomsHint: 'Set up the game on the left and press "Create room". Students enter the room code and their name.', noRooms: 'No rooms yet.', open: 'Open', pl: 'pl.',
    roomCodeBig: 'ROOM CODE', studentsGo: 'STUDENTS JOIN AT', sameWifi: '(on the same Wi-Fi network as your computer)', code: 'Code',
    st_lobby: 'Waiting for players', st_playing: 'Game in progress', st_finished: 'Round finished',
    start: '▶ Start!', stop: '⏹ Stop', again: '🔁 Play again', toLobby: '🏠 Lobby (change game)', apply: '💾 Apply settings', zero: '0️⃣ Reset points', closeRoom: '🗑 Close room',
    closeConfirm: 'Close the room? All students will be disconnected.', waitStudents: 'Waiting for students… Ask them to enter the room code.', progress: 'Progress', startIn: 'Starts in', bossLbl: 'Boss',
    e1: 'Room not found', e2: 'No room with this code', e3: 'Write your name', e4: 'The game has already started. Wait for the next round!', e5: 'This name is taken, add a letter or a number',
    e6: 'The room is full', e7: 'Wrong PIN', e8: 'Cannot change during the game', e9: 'The game is already running', e10: 'No players yet', err: 'Error'
  },
  uz: {
    zombie_n: 'Zombilar', zombie_d: "Zombilar bazangga kelmoqda! Yetib kelmasidan so'zlarni yoz. 5 ta jon.",
    ufo_n: 'NLO', ufo_d: "O'zga sayyoraliklar zigzag bilan tushadi. So'z bilan urib tushir! 5 ta jon.",
    bomb_n: 'Bombalar', bomb_d: "Har bir bombaning piligi yonmoqda. So'zni yozib zararsizlantir! 5 ta jon.",
    mole_n: 'Kalamushlar', mole_d: "Kalamushlar inidan chiqadi. Yashirinmasdan so'zni yoz!",
    hangman_n: 'Dor', hangman_d: "So'zni harflab top. Sakkiz xato — so'z yutqazildi.",
    ninja_n: 'Ninja', ninja_d: "Meva-so'zlar uchib chiqib tushadi. Tushmasidan chop! 5 ta jon.",
    fish_n: 'Baliqlar', fish_d: "Baliqlar o'ngdan chapga suzadi. Baliq suzib ketmasidan so'zni yoz! 5 ta jon.",
    ghost_n: 'Arvohlar', ghost_d: "Arvoh-so'zlar miltillab yo'qoladi. Ulgurib yoz! 5 ta jon.",
    chain_n: "So'zlar zanjiri", chain_d: "Oldingi so'zning oxirgi harfidan boshlanadigan istalgan so'zni yoz.", chainHint: "Quyidagi harfdan boshlanadigan so'z", chainN: 'HALQALAR',
    perfect_n: 'Xatosiz', perfect_d: "Har bir so'zni xatosiz yoz: seriya o'sadi, xato faqat seriyani nollaydi.",
    aim_n: 'Nishon', aim_d: "Klaviaturasiz! Nishonlar yo'qolmasidan sichqoncha yoki barmoq bilan bos.", hits: 'TEGDI',
    stars_n: 'Yulduz ovchisi', stars_d: "Yulduzlarni ⭐ 🌟 bos, bombalarga 💣 tegma! 5 ta jon.",
    pairs_n: 'Juftini top', pairs_d: "Rasmlarni eslab qol va bir xil juftlarni top. Kartalarni bos.",
    reaction_n: 'Reaksiya', reaction_d: "Maydon yashil bo'lishini kut va imkon qadar tez bos. Erta bossang — xato!",
    colors_n: 'Ranglar', colors_d: "So'zni o'qi va shu rang tugmasini bos. Harflar rangi aldashi mumkin!",
    count_n: 'Nechta?', count_d: "Rasmlarni sanab, to'g'ri sonni tanla.",
    mathclick_n: 'Misollar', mathclick_d: "Misolni yech va to'g'ri javobni bos.",
    odd_n: "Ortiqchasini top", odd_d: "Bitta rasm boshqalardan farq qiladi. Uni top va bos!",
    simon_n: 'Naqshni takrorla', simon_d: "Ranglar qaysi tartibda yonishini eslab qol va takrorla.",
    order_n: 'Tartib bilan', order_d: "1 dan boshlab raqamlarni imkon qadar tez bos.",
    cat_type: 'Tez yozish', cat_keys: 'Harflar va klavishlar', cat_words: "So'zlar va savodxonlik", cat_action: "So'zlar bilan ekshn", cat_mem: 'Xotira va diqqat', cat_math: 'Matematika va sanash', cat_mouse: 'Sichqoncha va reaksiya',
    r_wait: 'Kut…', r_go: 'BOS!', r_early: 'Juda erta!', ms: 'ms', simonWatch: 'Qara…', simonGo: 'Navbat sening!', simonOops: 'Voy! Yana qara',
    col0: 'Qizil', col1: "Ko'k", col2: 'Yashil', col3: 'Sariq', col4: 'Pushti', col5: "To'q sariq",
    lbTitle: '🏆 Umumiy reyting', lbHint: "Har bir o'quvchining har bir o'yindagi eng yaxshi balli olinadi va barcha eng yaxshi ballar qo'shiladi.", lbName: "O'quvchi", lbTotal: 'Jami', lbGames: "O'yinlar bo'yicha eng yaxshi ballar",
    lbRefresh: '🔄 Yangilash', lbCsv: '⬇ Jadvalni yuklab olish (CSV)', lbReset: '🗑 Reytingni tozalash', lbResetConfirm: "Barcha o'quvchilarning butun reytingi o'chirilsinmi? Buni bekor qilib bo'lmaydi.", lbEmpty: "Hozircha hech kim o'ynamagan. Reyting birinchi raunddan keyin paydo bo'ladi.",
    recordNew: "🎉 Bu o'yinda yangi rekord!", yourBest: "Bu o'yindagi eng yaxshi ball", yourSum: 'Sening umumiy balling', lbTop: 'Sinf reytingi', lbRounds: 'raund',
    race_n: "Poyga", race_d: "Matnni yoz — mashinang oldinga yuradi. Marraga kim birinchi yetadi?",
    rain_n: "Tushayotgan so'zlar", rain_d: "So'zlar tepadan tushadi. Yerga tushmasidan yoz! 5 ta jon.",
    sprint_n: 'Sprint', sprint_d: "So'zlar ketma-ket keladi. Vaqt ichida ko'proq so'z va kombo — ko'proq ochko.",
    boss_n: 'Boss', boss_d: "Butun sinf bossga qarshi! Har bir so'z bossni uradi.",
    balloon_n: 'Sharlar', balloon_d: "Harfli sharlar tepaga uchadi. Harfni bosib yorib yubor! 5 ta jon.",
    anagram_n: 'Anagramma', anagram_d: "Harflar aralashgan. So'zni top va yoz!",
    memory_n: 'Xotira', memory_d: "So'z bir zumda ko'rinib yo'qoladi. Xotiradan yoz!",
    math_n: 'Matematika', math_d: "Misolni yech va javobni raqamlar bilan yoz.",
    letters_n: 'Harflar', letters_d: "Ekranda harf chiqadi — uni klaviaturadan top va bos. Klavishlarni o'rgan!",
    missing_n: "Yo'qolgan harf", missing_d: "So'zda harflar yetishmayapti. Faqat yetishmaganini yoz!",
    reverse_n: 'Teskari', reverse_d: "So'zni teskari yoz!",
    numbers_n: 'Raqamlar', numbers_d: "Raqamlar qatorini yoz — klaviaturaning yuqori qatorini mashq qil.",
    finish_n: "So'zni tugat", finish_d: "So'zning yarmi ko'rsatilgan — qolganini yoz!",
    runaway_n: 'Qochish', runaway_d: "Ortingdan yirtqich quvmoqda! Har bir so'z masofa beradi. Yetib olsa — o'yin tugaydi.",
    team_n: 'Jamoaviy poyga', team_d: "Sinf jamoalarga bo'linadi. Barcha o'yinchilarning harflari jamoa mashinasini yurgizadi!",
    teamsCount: 'Jamoalar soni', team0: 'Qizillar', team1: "Ko'klar", team2: 'Yashillar', team3: 'Sariqlar', yourTeam: 'Sening jamoang',
    teamWonMine: "Sening jamoang g'alaba qozondi!", teamPlaceN: "Sening jamoang {n}-o'rinda", teamHint: "Matnni yoz! U takrorlanadi, harflaring butun jamoani yurgizadi.", chars: 'belgi',
    anaHint: "Harflar aralashgan — so'zni tuz. Esc — o'tkazib yuborish", memHint: "So'zni eslab qol! Unutdingmi? Esc — qaytadan ko'rish (kombo tushadi)", mathHint: 'Javobni raqamlar bilan yoz', solved: 'YECHILDI',
    subtitle: "Tez yozishni o'rgan va g'alaba qozon!", roomCode: "Xona kodi (o'qituvchi aytadi)", yourName: 'Ismingiz', namePh: 'Masalan, Ali', play: "O'ynash! 🚀",
    exit: 'Chiqish', room: 'Xona', closedByTeacher: "O'qituvchi xonani yopdi",
    waiting: "O'qituvchi o'yinni boshlashini kutamiz…", layoutHint: "Barmoqlaringni klaviaturaga qo'y va tilni tekshir",
    lay_ru: 'rus', lay_en: 'ingliz', lay_uz: "o'zbek lotin",
    youWon: "Sen g'alaba qozonding!", placeN: "Ajoyib! {n}-o'rin!", yourPlace: "Sening o'ring: {n}", bossWon: "Sinf bossni yengdi!", bossHeld: "Boss chidadi… Yana urinib ko'ring!",
    speed: 'Tezlik', wpmUnit: "so'z/daq", accuracy: 'Aniqlik', points: 'Ochko', waitNext: "O'qituvchidan keyingi raundni kutamiz…",
    player: "O'yinchi", result: 'Natija', wpm: 'WPM', acc: 'Aniqlik', gain: '+Ochko', total: 'Jami', sec: 's', pts: 'ochko', dmg: 'zarba',
    ready: 'Tayyorlan!', go: 'BOSHLA!', time: 'VAQT', wpmH: "SO'Z/DAQ", accH: 'ANIQLIK', lives: 'JONLAR', score: 'OCHKO', combo: 'KOMBO', myDmg: 'MENING ZARBAM',
    raceHint: "To'g'ri harfni bos — mashina yuradi. Klavishlarga qarama! 👀", finish: "🏁 Marra! Boshqalarni kutamiz…",
    gameOver: "💥 O'yin tugadi", watchOthers: "Boshqalar qanday o'ynayotganini ko'r",
    adminTitle: "O'qituvchi", adminPanel: "O'qituvchi paneli", pin: 'PIN-kod', login: 'Kirish', wrongPin: "PIN noto'g'ri", pinHint: "Avval 1234. Kirgach, «PIN ni o'zgartirish» tugmasi bilan o'zgartiring",
    settings: "⚙️ O'yin sozlamalari", chooseGame: "O'yinni tanlang", lang: "So'zlar tili", diff: 'Qiyinlik', easy: "Oson (qisqa so'zlar)", medium: "O'rtacha", hard: "Qiyin (uzun so'zlar)",
    duration: 'Davomiyligi (soniya)', bossHp: "Har bir o'yinchiga boss sog'ligi", custom: "O'z matningiz / so'zlar (ixtiyoriy)",
    customPh: "Darslikdan o'z matningizni joylang. Poyga uchun bu matn, boshqa o'yinlar uchun so'zlar to'plami.", create: 'Xona yaratish',
    rooms: 'Xonalar', roomsHint: "Chapda o'yinni sozlang va «Xona yaratish» tugmasini bosing. O'quvchilar xona kodi va ismini kiritadi.", noRooms: "Hozircha xonalar yo'q.", open: 'Ochish', pl: "o'yinchi",
    roomCodeBig: 'XONA KODI', studentsGo: "O'QUVCHILAR KIRADI", sameWifi: "(kompyuteringiz bilan bir Wi-Fi tarmog'ida)", code: 'Kod',
    st_lobby: "O'yinchilarni kutish", st_playing: "O'yin ketmoqda", st_finished: 'Raund tugadi',
    start: '▶ Boshlash!', stop: "⏹ To'xtatish", again: '🔁 Yana bir marta', toLobby: "🏠 Lobbi (o'yinni almashtirish)", apply: '💾 Sozlamalarni qo\'llash', zero: '0️⃣ Ochkolarni nollash', closeRoom: '🗑 Xonani yopish',
    closeConfirm: "Xonani yopasizmi? Barcha o'quvchilar uziladi.", waitStudents: "O'quvchilarni kutamiz… Xona kodini kiritsin.", progress: 'Natija', startIn: 'Boshlanishiga', bossLbl: 'Boss',
    e1: 'Xona topilmadi', e2: 'Bunday kodli xona topilmadi', e3: 'Ismingizni yozing', e4: "O'yin allaqachon boshlangan. Keyingi raundni kuting!", e5: "Bunday ism bor, harf yoki raqam qo'shing",
    e6: "Xona to'lgan", e7: "PIN noto'g'ri", e8: "O'yin vaqtida o'zgartirib bo'lmaydi", e9: "O'yin allaqachon ketmoqda", e10: "Hozircha o'yinchilar yo'q", err: 'Xato'
  }
};
const SERVER_ERR = {
  'Комната не найдена': 'e1', 'Комната с таким кодом не найдена': 'e2', 'Напиши своё имя': 'e3', 'Игра уже идёт. Подожди следующий раунд!': 'e4',
  'Такое имя уже есть, добавь букву или цифру': 'e5', 'Комната заполнена': 'e6', 'Неверный PIN-код': 'e7', 'Нельзя менять во время игры': 'e8', 'Игра уже идёт': 'e9', 'Пока нет игроков': 'e10', 'Выбери своё имя из списка класса': 'e11'
};
let LANG = 'ru';
try { LANG = localStorage.getItem('ui') || 'ru'; } catch { }
if (!T[LANG]) LANG = 'ru';
const t = (k, v) => { let s = (T[LANG][k] != null ? T[LANG][k] : T.ru[k]) || k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
const MODE_KEYS = ['race', 'rain', 'sprint', 'boss', 'balloon', 'anagram', 'memory', 'math', 'team', 'letters', 'missing', 'reverse', 'numbers', 'finish', 'runaway', 'zombie', 'ufo', 'bomb', 'mole', 'hangman', 'ninja', 'fish', 'ghost', 'chain', 'perfect', 'aim', 'stars', 'pairs', 'reaction', 'colors', 'count', 'mathclick', 'odd', 'simon', 'order'];
const MODE_ICO = { race: '🏎️', rain: '☄️', sprint: '⚡', boss: '👾', balloon: '🎈', anagram: '🔀', memory: '🧠', math: '➕', team: '🏁', letters: '🔤', missing: '🕳️', reverse: '🔁', numbers: '🔢', finish: '🎯', runaway: '🏃', zombie: '🧟', ufo: '👽', bomb: '💣', mole: '🐹', hangman: '😵', ninja: '🍉', fish: '🐟', ghost: '👻', chain: '🔗', perfect: '💎', aim: '🎯', stars: '⭐', pairs: '🃏', reaction: '⚡', colors: '🎨', count: '🔢', mathclick: '🧮', odd: '🔍', simon: '🎵', order: '🔟' };
const MODE_CATS = [
  { id: 'type', modes: ['race', 'team', 'sprint', 'boss', 'perfect'] },
  { id: 'keys', modes: ['letters', 'numbers', 'balloon'] },
  { id: 'words', modes: ['anagram', 'missing', 'reverse', 'finish', 'hangman', 'chain'] },
  { id: 'action', modes: ['rain', 'zombie', 'ufo', 'bomb', 'mole', 'ninja', 'fish', 'ghost', 'runaway'] },
  { id: 'mem', modes: ['memory', 'pairs', 'simon', 'odd', 'colors'] },
  { id: 'math', modes: ['math', 'count', 'mathclick'] },
  { id: 'mouse', modes: ['aim', 'stars', 'reaction', 'order'] }
];
const modePicker = () => MODE_CATS.map(c => `<div class="cat">${t('cat_' + c.id)}</div>` + c.modes.map(k => `<div class="mode" data-m="${k}"><b>${MODE_ICO[k]}</b><span>${t(k + '_n')}</span><small>${t(k + '_d')}</small></div>`).join('')).join('');
const TEAM_EMO = ['🔴', '🔵', '🟢', '🟡'];
const teamName = i => TEAM_EMO[i] + ' ' + t('team' + i);
const isBoss = () => S.settings.mode === 'boss';
const teamDot = p => (S.settings.mode === 'team' || (S.settings.mode === 'plants' && S.settings.plantTeams && S.settings.plantTeams !== 'off')) ? TEAM_EMO[p.team || 0] + ' ' : '';
function teamLanes() { return (S.teams || []).map(x => ({ id: 't' + x.id, name: teamName(x.id), emoji: '🏎️', progress: Math.min(100, x.frac * 100) })); }
function teamSummary() {
  const ts = [...(S.teams || [])].sort((a, b) => (a.place || 99) - (b.place || 99));
  return '<div class="chips">' + ts.map(x => `<div class="chip">${x.place === 1 ? '🥇' : x.place === 2 ? '🥈' : x.place === 3 ? '🥉' : x.place || ''} ${teamName(x.id)} · ${Math.round(Math.min(1, x.frac) * 100)}%${x.finishAt ? ' · ' + (x.finishAt / 1000).toFixed(1) + ' ' + t('sec') : ''}</div>`).join('') + '</div>';
}
const MODES = new Proxy({}, { get: (_, k) => MODE_ICO[k] ? { ico: MODE_ICO[k], name: t(k + '_n'), desc: t(k + '_d') } : undefined });

const langSel = $('#langSel');
langSel.value = LANG;
langSel.onchange = () => {
  LANG = langSel.value; try { localStorage.setItem('ui', LANG); } catch { }
  document.documentElement.lang = LANG; uiRerender();
};
document.documentElement.lang = LANG;

let muted = false, AC;
$('#mute').onclick = () => { muted = !muted; $('#mute').textContent = muted ? '🔇' : '🔊'; };
function beep(f = 600, d = .06, type = 'square', v = .04) {
  if (muted) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch { }
}
async function api(path, body, pin) {
  let r;
  try { r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-pin': pin || '' }, body: JSON.stringify(body || {}) }); }
  catch { throw new Error(t('noServer')); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ? (SERVER_ERR[j.error] ? t(SERVER_ERR[j.error]) : j.error) : t('err'));
  return j;
}
let S = null, offset = 0;
const nowS = () => Date.now() + offset;
function offline(on) {
  let el = document.getElementById('offline');
  if (!on) { if (el) { el.remove(); const err = $('#aErr'); if (err && err.textContent === t('noServer')) err.textContent = ''; } return; }
  if (!el) { el = document.createElement('div'); el.id = 'offline'; el.style.cssText = 'position:fixed;left:50%;bottom:60px;transform:translateX(-50%);z-index:95;background:#c4283a;color:#fff;font-weight:800;padding:12px 20px;border-radius:14px;text-align:center;max-width:92vw'; document.body.appendChild(el); }
  el.textContent = t('noServer');
}
Object.assign(T.ru, { noServer: 'Нет связи с сервером. Проверьте, что чёрное окно игры на компьютере учителя открыто.' });
Object.assign(T.en, { noServer: "No connection to the server. Check that the black game window on the teacher's computer is open." });
Object.assign(T.uz, { noServer: "Server bilan aloqa yo'q. O'qituvchi kompyuterida o'yinning qora oynasi ochiqligini tekshiring." });
function connect(code, onSnap, onClose) {
  const es = new EventSource('/api/events?code=' + code);
  es.addEventListener('error', () => {
    if (es.readyState === 2) { offline(false); onClose(); }   // сервер отвечает, но комнаты уже нет
    else offline(true);                                        // сервер недоступен, браузер переподключится сам
  });
  es.onmessage = e => {
    offline(false);
    const d = JSON.parse(e.data);
    if (d.closed) { es.close(); onClose(); return; }
    offset = d.serverTime - Date.now(); S = d; onSnap();
  };
  return es;
}
function renderLanes(el, players, len, meId) {
  const ids = players.map(p => p.id).join();
  if (el._ids !== ids) {
    el._ids = ids;
    el.innerHTML = players.map(p => `<div class="lane" data-id="${p.id}"><div class="lname">${esc(p.name)}</div><div class="road"><div class="car">${p.emoji}</div><div class="flag">🏁</div></div><div class="lpct"></div></div>`).join('');
  }
  for (const p of players) {
    const row = el.querySelector(`[data-id="${p.id}"]`); if (!row) continue;
    const f = len ? Math.min(1, p.progress / len) : 0;
    row.querySelector('.car').style.left = `calc((100% - 40px) * ${f})`;
    row.querySelector('.lpct').textContent = Math.round(f * 100) + '%';
    row.classList.toggle('me', p.id === meId);
  }
}
function liveBoard(el, meId, unit) {
  const ps = [...S.players].sort((a, b) => b.score - a.score);
  const max = Math.max(1, ...ps.map(p => p.score));
  let shown = ps.slice(0, 8);
  const mine = ps.find(p => p.id === meId);
  if (mine && !shown.includes(mine)) shown.push(mine);
  el.innerHTML = shown.map(p => `<div class="srow ${p.id === meId ? 'me' : ''}"><span>${p.emoji}</span><span class="nm">${esc(p.name)}</span><div class="b"><i style="width:${p.score / max * 100}%"></i></div><span class="v">${p.score}${unit || ''}</span></div>`).join('');
}
function fmtTime(ms) { ms = Math.max(0, ms); const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function resultCell(p) {
  const m = S.settings.mode;
  if (m === 'race') return p.finished ? (p.finishAt / 1000).toFixed(1) + ' ' + t('sec') : Math.round(p.progress / (S.content ? S.content.text.length : 1) * 100) + '%';
  if (m === 'boss') return p.score + ' ' + t('dmg');
  if (m === 'team') return p.progress + ' ' + t('chars');
  return p.score + ' ' + t('pts');
}
function resultTable(meId, withKick) {
  const ps = [...S.players].sort((a, b) => (a.place || 999) - (b.place || 999) || b.total - a.total);
  return `<table><tr><th>#</th><th>${t('player')}</th><th>${t('result')}</th><th>${t('wpm')}</th><th>${t('acc')}</th><th>${t('gain')}</th><th>${t('total')}</th>${withKick ? '<th></th>' : ''}</tr>` +
    ps.map(p => `<tr class="${p.id === meId ? 'me' : ''}"><td>${p.place === 1 ? '🥇' : p.place === 2 ? '🥈' : p.place === 3 ? '🥉' : (p.place || '-')}</td><td class="n">${teamDot(p)}${p.emoji} ${esc(p.name)}</td><td>${resultCell(p)}</td><td>${p.wpm}</td><td>${p.acc}%</td><td>+${p.gain}</td><td><b>${p.total}</b></td>${withKick ? `<td><button class="sm gray" onclick="kick('${p.id}')">✖</button></td>` : ''}</tr>`).join('') + '</table>';
}

/* ======================= ИГРОК ======================= */
let me = null, engine = null, view = '', pend = null, es = null, last = 0;
const Engines = {};

/* Адаптивная сложность: чем быстрее и точнее печатает ученик, тем быстрее «давят» соперники
   (падающие слова, призраки, монстры, голод змейки, дракон...). Тот, кто отстаёт, получает чуть больше времени. */
const ADAPT_MODES = ['rain', 'runaway', 'balloon', 'zombie', 'ufo', 'bomb', 'mole', 'ninja', 'fish', 'ghost', 'stars', 'snake', 'maze', 'knight'];
const adapt = { k: 1, wpm: 0, acc: 100 };
const adaptOn = () => !!S && ADAPT_MODES.includes(S.settings.mode) && S.settings.adapt !== 'off';
function adaptStep(dt, el) {
  if (!adaptOn() || el < 8000) { adapt.k += (1 - adapt.k) * Math.min(1, dt / 1500); return adapt.k; }   // первые секунды — обычный темп
  const base = { easy: 12, medium: 22, hard: 32 }[S.settings.diff] || 22;            // ожидаемая скорость (слов в минуту) для уровня
  const ratio = (adapt.wpm * Math.max(.3, adapt.acc / 100)) / base;                  // скорость с поправкой на точность
  const target = Math.max(.8, Math.min(1.6, .8 + .2 * Math.min(ratio, 1) + .5 * Math.max(0, ratio - 1)));
  adapt.k += (target - adapt.k) * Math.min(1, dt / 2500);                            // плавно, без рывков
  return adapt.k;
}
function push(d) { if (d.wpm != null) adapt.wpm = d.wpm; if (d.acc != null) adapt.acc = d.acc; pend = Object.assign(pend || {}, d, { err: errCount }); }
function flush() { if (!pend || !me) return; const b = Object.assign({ code: me.code, id: me.id }, pend); pend = null; api('/api/update', b).catch(() => { }); }
setInterval(flush, 200);
// во сколько раз дольше показывать то, что надо запомнить (выбирает учитель)
const memK = () => (S && S.settings.memTime) || 2;
// тот же выбор темпа замедляет всё, что падает, летит или исчезает (кроме «Башни»)
const slow = () => S && S.settings.mode !== 'tower' ? .5 + .5 * memK() : 1;
let errCount = 0;           // ошибки в этом раунде: уходят на сервер вместе с очками
const calc = (correct, err, el) => ({ n: (errCount = err), wpm: el > 2000 ? Math.round(correct / 5 / (el / 60000)) : 0, acc: correct + err ? Math.round(100 * correct / (correct + err)) : 100 });

function joinScreen(msg) {
  stopEngine(); view = 'join';
  const saved = JSON.parse(sessionStorage.getItem('me') || 'null') || {};
  $('#root').innerHTML = `<div class="center"><h1 class="logo"><span class="ke">⌨️</span> TYPING ARENA</h1><div class="sub">${t('subtitle')}</div>
  <div class="card"><label>${t('roomCode')}</label><input id="jc" class="codeInput" inputmode="numeric" maxlength="4" placeholder="0000" value="${esc(saved.code || '')}">
  <label>${t('yourName')}</label><input id="jn" maxlength="16" placeholder="${t('namePh')}" value="${esc(saved.name || '')}">
  <div style="margin-top:18px"><button class="pink" id="jb" style="width:100%;font-size:22px">${t('play')}</button></div><div class="err" id="je">${esc(msg || '')}</div></div></div>`;
  const go = async () => {
    try {
      const code = $('#jc').value.trim(), name = $('#jn').value.trim();
      const r = await api('/api/join', { code, name, id: saved.id && saved.code === code ? saved.id : undefined });
      me = { id: r.id, code, name: r.name, emoji: r.emoji };
      sessionStorage.setItem('me', JSON.stringify(me));
      enterRoom();
    } catch (e) { $('#je').textContent = e.message; }
  };
  $('#jb').onclick = go;
  $('#jn').onkeydown = $('#jc').onkeydown = e => { if (e.key === 'Enter') go(); };
}
function enterRoom() {
  if (es) es.close();
  es = connect(me.code, onSnap, () => { sessionStorage.removeItem('me'); me = null; joinScreen(t('closedByTeacher')); });
}
function leave() { if (es) es.close(); sessionStorage.removeItem('me'); me = null; joinScreen(); }

function onSnap() {
  if (!me) return;
  const gc = S.gmap && S.gmap[me.id];                      // учитель разделил класс на группы: переходим в комнату своей группы
  if (gc && gc !== me.code) { me.code = gc; sessionStorage.setItem('me', JSON.stringify(me)); enterRoom(); return; }
  if (!S.players.find(p => p.id === me.id)) { leave(); return; }
  const st = S.state;
  if (st === 'lobby') { if (view !== 'lobby') { stopEngine(); view = 'lobby'; } renderLobby(); }
  else if (st === 'playing') {
    if (!engine || engine.round !== S.round) { stopEngine(); view = 'game'; startEngine(); }
    else if (engine.onSnap) engine.onSnap();
  } else if (st === 'finished') { if (view !== 'results') { flush(); } stopEngine(); view = 'results'; renderResults(); }
}
function header() {
  return `<div class="top"><div class="logo"><span class="ke">⌨️</span> TYPING ARENA</div><div class="row"><span class="pill">${me.emoji} ${esc(me.name)}</span><span class="pill">${t('room')} ${me.code}</span>${S && S.groupNo ? `<span class="pill y">👥 ${S.groupNo}</span>` : ''}<button class="sm gray" onclick="leave()">${t('exit')}</button></div></div>`;
}
function renderLobby() {
  const m = MODES[S.settings.mode];
  $('#root').innerHTML = header() + `<div class="card" style="text-align:center"><div class="big" style="font-size:90px">${m.ico}</div><h2>${m.name}</h2><p class="muted">${m.desc}</p>
  <div class="pill y">${t('waiting')}</div>
  <div class="chips">${S.players.map(p => `<div class="chip"><i>${p.emoji}</i>${esc(p.name)}</div>`).join('')}</div>
  ${CLICK_MODES.includes(S.settings.mode) ? '' : `<p class="muted">${t('layoutHint')} (${t('lay_' + S.settings.lang)})!</p>`}</div>`;
}
function renderResults() {
  const mine = S.players.find(p => p.id === me.id);
  let title;
  if (S.settings.mode === 'team') title = mine.place === 1 ? '🏆 ' + t('teamWonMine') : t('teamPlaceN', { n: mine.place });
  else if (isBoss() && S.result) title = (S.result.bossWin ? '🎉 ' + t('bossWon') : '💀 ' + t('bossHeld'));
  else title = mine.place === 1 ? '🏆 ' + t('youWon') : mine.place <= 3 ? t('placeN', { n: mine.place }) : t('yourPlace', { n: mine.place });
  $('#root').innerHTML = header() + `<div class="card"><div class="place pop">${isBoss() ? '' : mine.place === 1 ? '🥇' : mine.place === 2 ? '🥈' : mine.place === 3 ? '🥉' : '🎯'}</div><h2 style="text-align:center">${title}</h2>
  <p style="text-align:center" class="muted">${t('speed')}: <b style="color:var(--lime)">${mine.wpm} ${t('wpmUnit')}</b> · ${t('accuracy')}: <b style="color:var(--lime)">${mine.acc}%</b> · ${t('points')}: +${mine.gain}</p>${S.settings.mode === 'team' ? teamSummary() : ''}<div style="overflow:auto;margin-top:12px">${resultTable(me.id)}</div>
  ${mine.record ? `<p style="text-align:center;font-size:24px;color:var(--yel);font-weight:800">${t('recordNew')}</p>` : ''}<p style="text-align:center" class="muted">${t('yourBest')}: <b style="color:var(--lime)">${mine.best}</b> · ${t('yourSum')}: <b style="color:var(--lime)">${mine.sum}</b></p><div id="lbBox"></div>
  <p class="hint">${t('waitNext')}</p></div>`;
  fillStudentLb();
  if (mine.place === 1) beep(900, .25, 'triangle', .08);
}

function startEngine() {
  errCount = 0; adapt.k = 1; adapt.wpm = 0; adapt.acc = 100;
  const E = Engines[S.settings.mode]();
  E.round = S.round; E.started = false; E.over = false; engine = E;
  $('#root').innerHTML = header() + `<div class="stage"><div id="cd"></div>${E.html}</div>`;
  E.mount();
}
function stopEngine() { if (engine && engine.stop) engine.stop(); engine = null; }
function loop(ts) {
  requestAnimationFrame(loop);
  const dt = Math.min(100, ts - (last || ts)); last = ts;
  const E = engine; if (!E) return;
  const tt = S.startAt - nowS(), cd = $('#cd');
  if (S.paused) { cd.style.display = 'flex'; if (cd.textContent !== '⏸') cd.textContent = '⏸'; if (typeof ambient === 'function') ambient(null); return; }
  if (tt > 0) { cd.style.display = 'flex'; const n = Math.ceil(tt / 1000); cd.textContent = tt > 3000 ? t('ready') : n; return; }
  const el = nowS() - S.startAt;
  if (el < 700) { cd.style.display = 'flex'; cd.textContent = t('go'); } else cd.style.display = 'none';
  if (!E.started) { E.started = true; E.begin(); beep(880, .2, 'triangle', .08); }
  if (el >= S.settings.duration * 1000) E.over = true;
  E.frame(dt / slow() * adaptStep(dt, el), el);
}
requestAnimationFrame(loop);
document.addEventListener('keydown', e => {
  const E = engine; if (!E || !E.started || IS_ADMIN || S.paused) return;
  if (e.target && e.target.id === 'langSel') return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Escape') e.preventDefault();
  const want = E.hint && e.key.length === 1 && e.key !== ' ' ? String(E.hint() || '') : '';
  if (!E.over) E.key(e);
  if (want) trackHint(E, e.key.toLowerCase() === want.toLowerCase());
});
// подсказка: после трёх ошибок подряд игра показывает следующую букву (учитель может выключить)
let wrongRun = 0;
function trackHint(E, ok) {
  const chip = $('#hintChip');
  wrongRun = ok ? 0 : wrongRun + 1;
  if (!S || S.settings.hints === 'off' || wrongRun < 3) { if (chip && ok) chip.remove(); return; }
  const next = String(E.hint() || '');
  let c = chip;
  if (!c) { c = document.createElement('div'); c.id = 'hintChip'; document.body.appendChild(c); }
  c.innerHTML = `💡 ${t('hintNext')}: <b>${next === ' ' ? '␣' : esc(next.toUpperCase())}</b>`;
}
setInterval(() => { if (!engine || engine.over) { const c = $('#hintChip'); if (c) c.remove(); wrongRun = 0; } }, 1000);

/* ---------- Гонка ---------- */
Engines.race = () => {
  const text = S.content.text; let pos = 0, err = 0, done = false, spans = [], box, lanes, el = 0;
  const players = () => S.players.map(p => p.id === me.id ? Object.assign({}, p, { progress: pos }) : p);
  return {
    html: `<div class="hud"><div><small>${t('time')}</small><span id="hT">0:00</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('accH')}</small><span id="hA">100%</span></div></div>
    <div class="lanes" id="lanes"></div><div class="textbox" id="txt"></div><div class="hint">${t('raceHint')}</div>`,
    mount() {
      box = $('#txt'); lanes = $('#lanes');
      box.innerHTML = [...text].map(c => `<span>${esc(c)}</span>`).join('');
      spans = [...box.children]; spans[0].classList.add('cur');
      renderLanes(lanes, players(), text.length, me.id);
    },
    hint: () => text[pos],
    begin() { }, onSnap() { renderLanes(lanes, players(), text.length, me.id); },
    frame() {
      el = nowS() - S.startAt;
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(pos, err, el); $('#hW').textContent = c.wpm; $('#hA').textContent = c.acc + '%';
      if (!done) push({ progress: pos, wpm: c.wpm, acc: c.acc });
    },
    key(e) {
      if (done || e.key.length !== 1) return;
      if (e.key.toLowerCase() === text[pos]) {
        spans[pos].classList.remove('cur'); spans[pos].classList.add('ok'); pos++;
        beep(500 + (pos % 5) * 40, .03, 'square', .02);
        if (pos >= text.length) {
          done = true; const c = calc(pos, err, nowS() - S.startAt);
          push({ progress: pos, finished: true, wpm: c.wpm, acc: c.acc }); flush();
          box.innerHTML = `<div style="text-align:center;font-size:44px;padding-top:50px">${t('finish')}</div>`; beep(1000, .3, 'triangle', .08);
        } else {
          spans[pos].classList.add('cur');
          const st = spans[pos].offsetTop; box.scrollTop = Math.max(0, st - 90);
        }
        renderLanes(lanes, players(), text.length, me.id);
      } else {
        err++; box.classList.add('bad'); setTimeout(() => box.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04);
      }
    }
  };
};

/* ---------- Падающие слова ---------- */
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
Engines.rain = () => {
  const words = S.content.words, rng = mulberry(S.content.seed), diff = S.settings.diff;
  const base = { easy: 22, medium: 38, hard: 52 }[diff], iv0 = { easy: 3800, medium: 2500, hard: 1900 }[diff];
  let active = [], si = 0, nextSp = 0, lives = 5, score = 0, combo = 0, buf = '', err = 0, correct = 0, dead = false, field, board;
  const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
  function target() { return active.filter(w => w.word.startsWith(buf)).sort((a, b) => b.y - a.y)[0]; }
  function mark() {
    const tg = buf ? target() : null;
    for (const w of active) {
      const on = w === tg;
      w.el.classList.toggle('t', on);
      w.el.innerHTML = on ? `<span class="m">${esc(w.word.slice(0, buf.length))}</span>${esc(w.word.slice(buf.length))}` : esc(w.word);
    }
    $('#buf').textContent = buf;
  }
  function spawn() {
    const word = words[si], d = document.createElement('div'); d.className = 'fw'; d.textContent = word;
    const x = rng() * Math.max(10, field.clientWidth - word.length * 17 - 40);
    field.appendChild(d);
    const w = { word, el: d, x, y: -40, sp: base + Math.min(25, si * .3) };
    active.push(w); si++;
  }
  function kill(w) { w.el.remove(); active = active.filter(a => a !== w); }
  return {
    html: `<div class="hud"><div><small>${t('lives')}</small><span id="hL"></span></div><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="rain" id="field"></div><div class="buf" id="buf"></div><div class="side" id="side"></div>`,
    mount() { field = $('#field'); board = $('#side'); hud(); liveBoard(board, me.id); },
    begin() { }, onSnap() { liveBoard(board, me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      if (dead) return;
      while (el >= nextSp && si < words.length) { spawn(); nextSp += Math.max(750, iv0 - si * 15) * slow(); }
      const H = field.clientHeight;
      for (const w of [...active]) {
        w.y += w.sp * dt / 1000;
        w.el.style.transform = `translate(${w.x}px,${w.y}px)`;
        if (w.y >= H - 38) {
          kill(w); lives--; combo = 0; beep(120, .25, 'sawtooth', .07);
          field.style.animation = 'shk .2s'; setTimeout(() => field.style.animation = '', 220);
          if (buf && !target()) buf = '';
          mark(); hud();
          const c = calc(correct, err, el); push({ lives, score, wpm: c.wpm, acc: c.acc });
          if (lives <= 0) {
            dead = true; push({ dead: true }); flush();
            field.insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
          }
        }
      }
    },
    key(e) {
      if (dead) return;
      const k = e.key;
      if (k === 'Backspace') { buf = buf.slice(0, -1); mark(); return; }
      if (k === 'Escape') { buf = ''; mark(); return; }
      if (k.length !== 1 || k === ' ') return;
      const c = buf + k.toLowerCase();
      if (!active.some(w => w.word.startsWith(c))) { err++; combo = 0; beep(160, .08, 'sawtooth', .04); hud(); return; }
      buf = c; beep(600, .03, 'square', .02);
      const hit = active.filter(w => w.word === buf).sort((a, b) => b.y - a.y)[0];
      if (hit) {
        kill(hit); correct += hit.word.length; combo++; score += hit.word.length * 10 + Math.min(combo, 10) * 5; buf = '';
        beep(900, .1, 'triangle', .06);
        const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc });
      }
      mark(); hud();
    }
  };
};

/* ---------- Спринт и Босс ---------- */
function wordGame(boss, perfect) {
  const words = S.content.words, L = words.length;
  const mineP = S.players.find(p => p.id === me.id) || {};
  let idx = (mineP.idx || 0) * 23 % L, pos = 0, score = 0, combo = 0, err = 0, correct = 0, wc, nx, board, face, hpEl, lastHp = null;
  const drawWord = () => {
    const w = words[idx % L];
    wc.innerHTML = [...w].map((c, i) => `<span class="${i < pos ? 'ok' : ''}">${esc(c)}</span>`).join('');
    nx.innerHTML = [1, 2, 3].map(i => `<span>${esc(words[(idx + i) % L])}</span>`).join('');
  };
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
  const bossUi = () => {
    if (!boss || !S.boss) return;
    const f = S.boss.hp / S.boss.max;
    hpEl.style.width = f * 100 + '%'; $('#hpT').textContent = `${S.boss.hp} / ${S.boss.max}`;
    face.textContent = f > .66 ? '👾' : f > .33 ? '😠' : f > 0 ? '🥵' : '💀';
    if (lastHp !== null && S.boss.hp < lastHp) { face.classList.add('hit'); setTimeout(() => face.classList.remove('hit'), 100); }
    lastHp = S.boss.hp;
  };
  return {
    html: (boss ? `<div class="boss"><div class="face" id="face">👾</div><div class="hp"><i id="hp" style="width:100%"></i></div><div class="muted" id="hpT"></div></div>` : '') +
      `<div class="hud"><div><small>${boss ? t('myDmg') : t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
      <div class="word" id="wc"></div><div class="next" id="nx"></div><div class="side" id="side"></div>`,
    hint: () => words[idx % L][pos],
    mount() { wc = $('#wc'); nx = $('#nx'); board = $('#side'); face = $('#face'); hpEl = $('#hp'); drawWord(); liveBoard(board, me.id); bossUi(); },
    begin() { }, onSnap() { liveBoard(board, me.id); bossUi(); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(correct, err, el); $('#hW').textContent = c.wpm;
      push({ score, wpm: c.wpm, acc: c.acc, progress: correct });
    },
    key(e) {
      if (e.key.length !== 1 || e.key === ' ') return;
      const w = words[idx % L];
      if (e.key.toLowerCase() === w[pos]) {
        pos++; correct++; beep(520 + pos * 30, .03, 'square', .02);
        if (pos >= w.length) {
          combo++; score += boss ? w.length + Math.floor(combo / 5) : perfect ? w.length * 5 * (1 + Math.min(combo - 1, 19)) : w.length * 10 + Math.min(combo, 10) * 5;
          idx++; pos = 0; beep(900, .08, 'triangle', .06); hud();
          const c = calc(correct, err, nowS() - S.startAt); push({ score, wpm: c.wpm, acc: c.acc, progress: correct }); flush();
        }
        drawWord();
      } else {
        err++; combo = 0; hud(); wc.classList.add('bad'); setTimeout(() => wc.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04);
      }
    }
  };
}
Engines.sprint = () => wordGame(false);
Engines.boss = () => wordGame(true);
Engines.perfect = () => wordGame(false, true);

/* ---------- Командная гонка ---------- */
Engines.team = () => {
  const text = S.content.text, len = text.length; let pos = 0, total = 0, err = 0, spans = [], box, lanes, fin = false;
  const mine = () => S.players.find(p => p.id === me.id) || {};
  const myTeam = mine().team || 0;
  const data = () => (S.teams || []).map(x => {
    let f = x.frac; if (x.id === myTeam) f += (total - (mine().progress || 0)) / ((x.members || 1) * len);
    return { id: 't' + x.id, name: teamName(x.id), emoji: '🏎️', progress: Math.min(100, Math.max(0, f * 100)) };
  });
  const draw = () => renderLanes(lanes, data(), 100, 't' + myTeam);
  const E = {
    html: `<div style="text-align:center;margin-bottom:10px"><span class="pill">${t('yourTeam')}: ${teamName(myTeam)}</span></div>
    <div class="hud"><div><small>${t('time')}</small><span id="hT">0:00</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('accH')}</small><span id="hA">100%</span></div></div>
    <div class="lanes" id="lanes"></div><div class="textbox" id="txt"></div><div class="hint">${t('teamHint')}</div>`,
    mount() {
      box = $('#txt'); lanes = $('#lanes');
      box.innerHTML = [...text].map(c => `<span>${esc(c)}</span>`).join('');
      spans = [...box.children]; spans[0].classList.add('cur'); draw();
    },
    begin() { }, onSnap() {
      draw();
      const tm = (S.teams || []).find(x => x.id === myTeam);
      if (tm && tm.finishAt && !fin) { fin = true; E.over = true; box.innerHTML = `<div style="text-align:center;font-size:40px;padding-top:50px">${t('finish')}</div>`; beep(1000, .3, 'triangle', .08); }
    },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(total, err, el); $('#hW').textContent = c.wpm; $('#hA').textContent = c.acc + '%';
      push({ progress: total, wpm: c.wpm, acc: c.acc });
    },
    key(e) {
      if (fin || e.key.length !== 1) return;
      if (e.key.toLowerCase() === text[pos]) {
        spans[pos].classList.remove('cur'); spans[pos].classList.add('ok'); pos++; total++;
        beep(500 + (pos % 5) * 40, .03, 'square', .02);
        if (pos >= len) { pos = 0; spans.forEach(x => x.className = ''); box.scrollTop = 0; beep(900, .1, 'triangle', .06); }
        spans[pos].classList.add('cur'); box.scrollTop = Math.max(0, spans[pos].offsetTop - 90);
        draw();
      } else { err++; box.classList.add('bad'); setTimeout(() => box.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04); }
    }
  };
  return E;
};

/* ---------- Мини-игры «задание → ответ» ---------- */
function quizGame(kind) {
  const words = S.content.words, L = words.length, diff = S.settings.diff;
  const mineP = S.players.find(p => p.id === me.id) || {}, off = (mineP.idx || 0) * 23 % L;
  const alpha = [...new Set(words.join('').toLowerCase().replace(/[^\p{L}]/gu, ''))];
  let n = 0, pos = 0, score = 0, combo = 0, err = 0, correct = 0, show = '', ans = '', wc, board;
  function gen(i) {
    const r = mulberry(S.content.seed + (mineP.idx || 0) * 7919 + i * 104729);
    let k = 0, w = words[(off + i) % L];
    if (kind === 'missing' || kind === 'finish') while (w.length < 4 && k < 20) w = words[(off + i + (++k) * 3) % L];
    if (kind === 'letters') { const ch = alpha[(r() * alpha.length) | 0]; return { show: ch.toUpperCase(), ans: ch }; }
    if (kind === 'numbers') { const len = { easy: 3, medium: 5, hard: 7 }[diff]; let d = ''; for (let j = 0; j < len; j++) d += (r() * 10) | 0; return { show: d, ans: d }; }
    if (kind === 'reverse') return { show: w, ans: [...w].reverse().join('') };
    if (kind === 'finish') { const c = Math.ceil(w.length / 2); return { show: w.slice(0, c) + '…', ans: w.slice(c) }; }
    const nh = w.length >= 7 ? 2 : 1, st = 1 + ((r() * (w.length - nh)) | 0);
    return { show: w.slice(0, st) + '_'.repeat(nh) + w.slice(st + nh), ans: w.slice(st, st + nh) };
  }
  const draw = () => {
    wc.innerHTML = `<div style="font-size:${kind === 'letters' ? 110 : 64}px;line-height:1.1">${esc(show)}</div><div style="font-size:38px;margin-top:8px">${[...ans].map((c, i) => i < pos ? `<span class="ok">${esc(c)}</span>` : '<span>•</span>').join(' ')}</div>`;
  };
  const next = () => { ({ show, ans } = gen(n)); pos = 0; draw(); };
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
  return {
    html: `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="word" id="wc" style="padding:22px 10px"></div><div class="hint">${t(kind + '_d')} · Esc ⏭</div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); board = $('#side'); next(); liveBoard(board, me.id); },
    begin() { }, onSnap() { liveBoard(board, me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(correct, err, el); $('#hW').textContent = c.wpm;
      push({ score, wpm: c.wpm, acc: c.acc, progress: correct });
    },
    key(e) {
      if (e.key === 'Escape') { combo = 0; n++; hud(); next(); return; }
      if (e.key.length !== 1 || e.key === ' ') return;
      if (e.key.toLowerCase() === ans[pos]) {
        pos++; correct++; beep(520 + pos * 30, .03, 'square', .02);
        if (pos >= ans.length) {
          combo++; score += 10 + ans.length * 8 + Math.min(combo, 10) * 5; n++; beep(900, .08, 'triangle', .06); hud();
          const c = calc(correct, err, nowS() - S.startAt); push({ score, wpm: c.wpm, acc: c.acc, progress: correct }); flush(); next();
        } else draw();
      } else { err++; combo = 0; hud(); wc.classList.add('bad'); setTimeout(() => wc.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04); }
    }
  };
}
['letters', 'missing', 'reverse', 'numbers', 'finish'].forEach(k => { Engines[k] = () => quizGame(k); });

/* ---------- Побег от монстра ---------- */
Engines.runaway = () => {
  const words = S.content.words, L = words.length, diff = S.settings.diff;
  const mineP = S.players.find(p => p.id === me.id) || {};
  const speed = { easy: 1.8, medium: 4, hard: 6 }[diff];
  let idx = (mineP.idx || 0) * 23 % L, pos = 0, score = 0, combo = 0, err = 0, correct = 0, gap = 60, dead = false, wc, nx, run, board;
  const drawWord = () => {
    const w = words[idx % L];
    wc.innerHTML = [...w].map((c, i) => `<span class="${i < pos ? 'ok' : ''}">${esc(c)}</span>`).join('');
    nx.innerHTML = [1, 2, 3].map(i => `<span>${esc(words[(idx + i) % L])}</span>`).join('');
  };
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
  const place = () => { run.style.left = `calc((100% - 40px) * ${Math.max(0, Math.min(100, gap)) / 100})`; };
  return {
    html: `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="road" style="height:46px;margin-bottom:14px"><div class="car" style="left:0;transform:none;font-size:34px">👹</div><div class="car" id="run" style="transform:none;font-size:34px">🏃</div></div>
    <div class="word" id="wc"></div><div class="next" id="nx"></div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); nx = $('#nx'); run = $('#run'); board = $('#side'); drawWord(); place(); liveBoard(board, me.id); },
    begin() { }, onSnap() { liveBoard(board, me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(correct, err, el); $('#hW').textContent = c.wpm;
      if (dead) return;
      gap -= (speed + el / 1000 * 0.06) * (1 + Math.max(0, gap - 50) / 100) * dt / 1000; place();   // чем дальше ученик оторвался, тем быстрее монстр
      push({ score, wpm: c.wpm, acc: c.acc, progress: correct });
      if (gap <= 0) {
        dead = true; run.textContent = '💀'; push({ dead: true, score }); flush(); beep(120, .4, 'sawtooth', .08);
        document.querySelector('.stage').insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
      }
    },
    key(e) {
      if (dead || e.key.length !== 1 || e.key === ' ') return;
      const w = words[idx % L];
      if (e.key.toLowerCase() === w[pos]) {
        pos++; correct++; beep(520 + pos * 30, .03, 'square', .02);
        if (pos >= w.length) {
          combo++; score += w.length * 10 + Math.min(combo, 10) * 5; gap = Math.min(100, gap + 8 + w.length * 1.5);
          idx++; pos = 0; beep(900, .08, 'triangle', .06); hud(); place();
          const c = calc(correct, err, nowS() - S.startAt); push({ score, wpm: c.wpm, acc: c.acc, progress: correct }); flush();
        }
        drawWord();
      } else { err++; combo = 0; gap -= 3; hud(); wc.classList.add('bad'); setTimeout(() => wc.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04); }
    }
  };
};

/* ---------- Шарики ---------- */
Engines.balloon = () => {
  const rng = mulberry(S.content.seed), diff = S.settings.diff;
  const alpha = [...new Set(S.content.words.join('').toLowerCase().replace(/[^\p{L}]/gu, ''))];
  const base = { easy: 26, medium: 44, hard: 62 }[diff], iv0 = { easy: 2400, medium: 1500, hard: 1050 }[diff];
  const COL = ['#ff4fa3', '#27e1ff', '#b6ff3b', '#ffd23f', '#ff8a3d', '#a77bff'];
  let active = [], si = 0, nextSp = 0, lives = 5, score = 0, combo = 0, err = 0, correct = 0, dead = false, field, board;
  const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
  const kill = w => { w.el.remove(); active = active.filter(a => a !== w); };
  return {
    html: `<div class="hud"><div><small>${t('lives')}</small><span id="hL"></span></div><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="sky" id="field"></div><div class="side" id="side"></div>`,
    mount() { field = $('#field'); board = $('#side'); hud(); liveBoard(board, me.id); },
    begin() { }, onSnap() { liveBoard(board, me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      if (dead) return;
      const H = field.clientHeight;
      if (el - nextSp > 3000) nextSp = el;
      while (el >= nextSp) {
        const ch = alpha[(rng() * alpha.length) | 0], d = document.createElement('div');
        d.className = 'bl'; d.textContent = ch.toUpperCase(); d.style.background = COL[(rng() * COL.length) | 0];
        field.appendChild(d);
        active.push({ ch, el: d, x: rng() * Math.max(10, field.clientWidth - 70), y: H, sp: base + Math.min(25, si * .3) });
        si++; nextSp += Math.max(550, iv0 - si * 25) * slow();
      }
      for (const w of [...active]) {
        w.y -= w.sp * dt / 1000;
        w.el.style.transform = `translate(${w.x}px,${w.y}px)`;
        if (w.y <= -66) {
          kill(w); lives--; combo = 0; beep(120, .25, 'sawtooth', .07); hud();
          const c = calc(correct, err, el); push({ lives, score, wpm: c.wpm, acc: c.acc });
          if (lives <= 0) {
            dead = true; push({ dead: true }); flush();
            field.insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
          }
        }
      }
    },
    key(e) {
      if (dead || e.key.length !== 1 || e.key === ' ') return;
      const k = e.key.toLowerCase();
      const hit = active.filter(w => w.ch === k).sort((a, b) => a.y - b.y)[0];
      if (hit) {
        kill(hit); correct++; combo++; score += 10 + Math.min(combo, 10) * 3; beep(700 + Math.min(combo, 10) * 40, .08, 'triangle', .06);
        const c = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: c.wpm, acc: c.acc });
      } else { err++; combo = 0; beep(160, .08, 'sawtooth', .04); }
      hud();
    }
  };
};

/* ---------- Анаграмма и Память ---------- */
function puzzleGame(kind) {
  const words = S.content.words, L = words.length, diff = S.settings.diff;
  const mineP = S.players.find(p => p.id === me.id) || {};
  const idx0 = (mineP.idx || 0) * 23 % L;
  let n = 0, pos = 0, score = 0, combo = 0, err = 0, correct = 0, w = '', scr = '', shownUntil = 0, peek = true, wc, tl, board;
  const showMs = { easy: 6500, medium: 4500, hard: 3000 }[diff];
  const cur = () => words[(idx0 + n) % L];
  function newWord() {
    w = cur(); pos = 0;
    if (kind === 'anagram') {
      const r = mulberry(S.content.seed + (idx0 + n) * 7919); let a = [...w];
      for (let tries = 0; tries < 8; tries++) {
        for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0;[a[i], a[j]] = [a[j], a[i]]; }
        if (a.join('') !== w || w.length < 2) break;
      }
      scr = a.join('');
    } else { shownUntil = performance.now() + (showMs + w.length * 120) * memK(); peek = true; }
    draw();
  }
  function draw() {
    const typed = [...w].map((c, i) => `<span class="${i < pos ? 'ok' : ''}">${i < pos ? esc(c) : '_'}</span>`).join('');
    if (kind === 'anagram') { tl.innerHTML = [...scr].map(c => `<b>${esc(c.toUpperCase())}</b>`).join(''); wc.innerHTML = typed; }
    else {
      wc.innerHTML = peek ? [...w].map((c, i) => `<span class="${i < pos ? 'ok' : ''}">${esc(c)}</span>`).join('') : [...w].map((c, i) => `<span class="${i < pos ? 'ok' : ''}">${i < pos ? esc(c) : '•'}</span>`).join('');
    }
  }
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
  return {
    html: `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('wpmH')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    ${kind === 'anagram' ? '<div class="tiles" id="tl"></div>' : '<div class="mbar"><i id="tl" style="width:100%"></i></div>'}<div class="word" id="wc"></div><div class="hint">${t(kind === 'anagram' ? 'anaHint' : 'memHint')}</div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); tl = $('#tl'); board = $('#side'); newWord(); liveBoard(board, me.id); },
    begin() { if (kind === 'memory') { shownUntil = performance.now() + (showMs + w.length * 120) * memK(); } },
    onSnap() { liveBoard(board, me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(correct, err, el); $('#hW').textContent = c.wpm;
      push({ score, wpm: c.wpm, acc: c.acc, progress: correct });
      if (kind === 'memory') {
        const left = shownUntil - performance.now(), total = (showMs + w.length * 120) * memK();
        tl.style.width = Math.max(0, Math.min(100, left / total * 100)) + '%';
        if (peek && left <= 0) { peek = false; draw(); }
      }
    },
    key(e) {
      if (e.key === 'Escape') {
        combo = 0; hud();
        if (kind === 'anagram') { n++; newWord(); } else { peek = true; shownUntil = performance.now() + 1100 * memK(); draw(); }
        return;
      }
      if (e.key.length !== 1 || e.key === ' ') return;
      if (e.key.toLowerCase() === w[pos]) {
        pos++; correct++; beep(520 + pos * 30, .03, 'square', .02);
        if (kind === 'memory' && peek) { peek = false; shownUntil = 0; }
        if (pos >= w.length) {
          combo++; score += w.length * (kind === 'memory' ? 15 : 12) + Math.min(combo, 10) * 5;
          n++; beep(900, .08, 'triangle', .06); hud();
          const c = calc(correct, err, nowS() - S.startAt); push({ score, wpm: c.wpm, acc: c.acc, progress: correct }); flush();
          newWord();
        } else draw();
      } else { err++; combo = 0; hud(); wc.classList.add('bad'); setTimeout(() => wc.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04); }
    }
  };
}
Engines.anagram = () => puzzleGame('anagram');
Engines.memory = () => puzzleGame('memory');

/* ---------- Математика ---------- */
Engines.math = () => {
  const diff = S.settings.diff, mineP = S.players.find(p => p.id === me.id) || {}, base = S.content.seed + (mineP.idx || 0) * 7919;
  let n = 0, score = 0, combo = 0, err = 0, correct = 0, solved = 0, buf = '', q, ans, wc;
  function gen(i) {
    const r = mulberry(base + i * 104729), ri = (a, b) => a + Math.floor(r() * (b - a + 1));
    let a, b, op;
    if (diff === 'easy') { op = r() < .5 ? '+' : '-'; a = ri(1, 10); b = ri(1, 10); if (op === '-' && b > a) [a, b] = [b, a]; }
    else if (diff === 'medium') {
      const k = r(); if (k < .35) { op = '+'; a = ri(10, 60); b = ri(10, 60); } else if (k < .7) { op = '-'; a = ri(20, 99); b = ri(10, a); } else { op = '×'; a = ri(2, 9); b = ri(2, 9); }
    } else {
      const k = r(); if (k < .25) { op = '+'; a = ri(50, 500); b = ri(50, 500); } else if (k < .5) { op = '-'; a = ri(100, 900); b = ri(50, a); } else if (k < .78) { op = '×'; a = ri(6, 12); b = ri(6, 15); } else { op = '÷'; b = ri(2, 12); a = b * ri(2, 12); }
    }
    const res = op === '+' ? a + b : op === '-' ? a - b : op === '×' ? a * b : a / b;
    return { q: `${a} ${op} ${b} = `, a: String(res) };
  }
  function next() { ({ q, a: ans } = gen(n)); buf = ''; draw(); }
  const draw = () => { wc.innerHTML = `${esc(q)}<span class="ok" style="color:var(--lime)">${buf || '?'}</span>`; };
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; $('#hW').textContent = solved; };
  return {
    html: `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('solved')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="word" id="wc" style="font-size:64px"></div><div class="hint">${t('mathHint')}</div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); next(); liveBoard($('#side'), me.id); },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(correct, err, el); push({ score, wpm: c.wpm, acc: c.acc, progress: correct });
    },
    key(e) {
      if (e.key === 'Backspace') { buf = buf.slice(0, -1); draw(); return; }
      if (!/^[0-9]$/.test(e.key)) return;
      buf += e.key; beep(520, .03, 'square', .02);
      if (buf === ans) {
        combo++; solved++; correct += ans.length; score += 15 + Math.min(combo, 10) * 5; n++; beep(900, .08, 'triangle', .06); hud();
        const c = calc(correct, err, nowS() - S.startAt); push({ score, wpm: c.wpm, acc: c.acc, progress: correct }); flush(); next();
      } else if (buf.length >= ans.length) {
        err++; combo = 0; hud(); wc.classList.add('bad'); setTimeout(() => wc.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04); buf = ''; draw();
      } else draw();
    }
  };
};

/* ---------- Зомби / НЛО / Бомбы / Кроты (несколько целей) ---------- */
function targetGame(kind) {
  const words = S.content.words, rng = mulberry(S.content.seed), diff = S.settings.diff;
  const sp0 = { easy: 20, medium: 38, hard: 52 }[diff], iv0 = { easy: 3600, medium: 2300, hard: 1700 }[diff];
  const bombLife = { easy: 11000, medium: 7000, hard: 5000 }[diff], moleLife = { easy: 6000, medium: 3800, hard: 2800 }[diff];
  const ghostLife = { easy: 13000, medium: 8500, hard: 6000 }[diff], G = { easy: 110, medium: 190, hard: 280 }[diff];
  const ICO = { zombie: '🧟', ufo: '👽', bomb: '💣', mole: '🐹', ninja: '🍉', fish: '🐟', ghost: '👻' }[kind], isMole = kind === 'mole';
  let active = [], si = 0, nextSp = 0, lives = 5, score = 0, combo = 0, buf = '', err = 0, correct = 0, dead = false, field, board;
  const hud = () => { $('#hL').textContent = isMole ? '∞' : ('❤'.repeat(lives) || '💀'); $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; };
  const target = () => active.filter(w => w.word.startsWith(buf)).sort((a, b) => b.pr - a.pr)[0];
  function mark() {
    const tg = buf ? target() : null;
    for (const w of active) {
      const on = w === tg; w.el.classList.toggle('t', on);
      w.el.innerHTML = ICO + ' ' + (on ? `<span class="m">${esc(w.word.slice(0, buf.length))}</span>${esc(w.word.slice(buf.length))}` : esc(w.word));
    }
    $('#buf').textContent = buf;
  }
  function spawn() {
    const W = field.clientWidth, H = field.clientHeight, word = words[si % words.length], ww = word.length * 15 + 70;
    const w = { word, pr: 0, x: 0, y: 0, sp: sp0 + Math.min(25, si * .3), life: 0 };
    if (kind === 'zombie') { w.x = 0; w.y = 10 + rng() * Math.max(10, H - 90); }
    else if (kind === 'ufo') { w.x0 = 30 + rng() * Math.max(10, W - ww - 90); w.x = w.x0; w.y = -40; w.ph = rng() * 6.28; }
    else if (kind === 'ninja') { w.x0 = 30 + rng() * Math.max(10, W - ww - 60); w.vx = (rng() - .5) * 70; w.y = H - 10; w.vy = -Math.sqrt(2 * G * H * (.65 + rng() * .3)); w.x = w.x0; }
    else if (kind === 'fish') { w.x = Math.max(0, W - ww); w.y = 10 + rng() * Math.max(10, H - 90); w.y0 = w.y; }
    else if (kind === 'bomb' || kind === 'ghost') { w.x = rng() * Math.max(10, W - ww); w.y = 10 + rng() * Math.max(10, H - 90); w.life = kind === 'bomb' ? bombLife : ghostLife; }
    else {
      const used = active.map(a => a.hole), free = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(h => !used.includes(h));
      if (!free.length) return false;
      w.hole = free[(rng() * free.length) | 0]; w.life = moleLife;
      w.x = (w.hole % 3 + .5) * W / 3 - ww / 2; w.y = ((w.hole / 3) | 0) * H / 3 + H / 6 - 20;
    }
    const d = document.createElement('div'); d.className = 'fw'; w.el = d; field.appendChild(d);
    d.style.transform = `translate(${w.x}px,${w.y}px)`;
    active.push(w); si++; mark(); return true;
  }
  const kill = w => { w.el.remove(); active = active.filter(a => a !== w); };
  return {
    html: `<div class="hud"><div><small>${t('lives')}</small><span id="hL"></span></div><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="rain" id="field"></div><div class="buf" id="buf"></div><div class="hint">${t(kind + '_d')}</div><div class="side" id="side"></div>`,
    mount() {
      field = $('#field'); board = $('#side'); hud(); liveBoard(board, me.id);
      if (isMole) for (let i = 0; i < 9; i++) field.insertAdjacentHTML('beforeend', `<div style="position:absolute;font-size:44px;left:${(i % 3 + .5) * 33.33}%;top:${((i / 3) | 0) * 33.33 + 16}%;transform:translateX(-50%);opacity:.6">🕳️</div>`);
    },
    begin() { }, onSnap() { liveBoard(board, me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      if (dead) return;
      const W = field.clientWidth, H = field.clientHeight;
      while (el >= nextSp) {
        if ((kind === 'bomb' && active.length >= 6) || (kind === 'ghost' && active.length >= 5)) { nextSp = el + 400; break; }
        if (!spawn()) { nextSp = el + 300; break; }
        nextSp = el + Math.max(isMole ? 650 : 700, (isMole ? iv0 * .55 : iv0) - si * (isMole ? 12 : 22)) * slow();
      }
      for (const w of [...active]) {
        let lost = false;
        if (kind === 'zombie') { w.x += w.sp * 1.1 * dt / 1000; w.pr = w.x; lost = w.x + w.el.offsetWidth >= W; }
        else if (kind === 'ufo') { w.y += w.sp * dt / 1000; w.x = w.x0 + Math.sin(w.y / 40 + w.ph) * 40; w.pr = w.y; lost = w.y >= H - 38; }
        else if (kind === 'ninja') { w.pr += dt; w.vy += G * dt / 1000; w.y += w.vy * dt / 1000; w.x = w.x0 + w.vx * w.pr / 1000; lost = w.vy > 0 && w.y >= H - 8; }
        else if (kind === 'fish') { w.pr += dt; w.x -= w.sp * 1.1 * dt / 1000; w.y = w.y0 + Math.sin(w.pr / 400) * 12; lost = w.x <= 0; }
        else {
          w.pr += dt; lost = w.pr >= w.life;
          if (kind === 'bomb') w.el.style.borderColor = w.pr / w.life > .66 ? '#ff4d5e' : '';
          if (kind === 'ghost') w.el.style.opacity = .25 + .75 * Math.abs(Math.sin(w.pr / 700));
        }
        w.el.style.transform = `translate(${w.x}px,${w.y}px)`;
        if (!lost) continue;
        kill(w); combo = 0; beep(120, .25, 'sawtooth', .07);
        field.style.animation = 'shk .2s'; setTimeout(() => field.style.animation = '', 220);
        if (buf && !target()) buf = '';
        if (!isMole) lives--;
        mark(); hud();
        const c = calc(correct, err, el); push({ lives, score, wpm: c.wpm, acc: c.acc });
        if (lives <= 0) {
          dead = true; push({ dead: true }); flush();
          field.insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
        }
      }
    },
    key(e) {
      if (dead) return;
      const k = e.key;
      if (k === 'Backspace') { buf = buf.slice(0, -1); mark(); return; }
      if (k === 'Escape') { buf = ''; mark(); return; }
      if (k.length !== 1 || k === ' ') return;
      const c = buf + k.toLowerCase();
      if (!active.some(w => w.word.startsWith(c))) { err++; combo = 0; beep(160, .08, 'sawtooth', .04); hud(); return; }
      buf = c; beep(600, .03, 'square', .02);
      const hit = active.filter(w => w.word === buf).sort((a, b) => b.pr - a.pr)[0];
      if (hit) {
        kill(hit); correct += hit.word.length; combo++; score += hit.word.length * 10 + Math.min(combo, 10) * 5; buf = '';
        beep(900, .1, 'triangle', .06);
        const cc = calc(correct, err, nowS() - S.startAt); push({ score, lives, wpm: cc.wpm, acc: cc.acc });
      }
      mark(); hud();
    }
  };
}
['zombie', 'ufo', 'bomb', 'mole', 'ninja', 'fish', 'ghost'].forEach(k => { Engines[k] = () => targetGame(k); });

/* ---------- Виселица ---------- */
Engines.hangman = () => {
  const words = S.content.words, L = words.length, mineP = S.players.find(p => p.id === me.id) || {};
  const off = (mineP.idx || 0) * 23 % L, MAXW = 8, FACE = ['😀', '😀', '🙂', '🙂', '😐', '😟', '😨', '😱', '💀'];
  let n = 0, score = 0, combo = 0, err = 0, correct = 0, solved = 0, w = '', got = new Set(), bad = [], lock = 0, wc;
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; $('#hW').textContent = solved; };
  const isL = c => /\p{L}/u.test(c);
  function next() { w = words[(off + n) % L]; got = new Set(); bad = []; lock = 0; draw(); }
  function draw() {
    const shown = [...w].map(c => (!isL(c) || got.has(c) || lock) ? esc(c) : '_').join(' ');
    wc.innerHTML = `<div style="font-size:70px">${FACE[bad.length]}</div><div style="font-size:60px;letter-spacing:6px;${lock ? 'color:var(--red)' : ''}">${shown}</div>
    <div style="font-size:26px;margin-top:8px;color:var(--red)">${bad.map(c => esc(c.toUpperCase())).join(' ') || '&nbsp;'}</div>`;
  }
  return {
    html: `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('solved')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="word" id="wc" style="padding:16px 10px"></div><div class="hint">${t('hangman_d')} · Esc ⏭</div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); next(); liveBoard($('#side'), me.id); },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(correct, err, el); push({ score, wpm: c.wpm, acc: c.acc, progress: correct });
      if (lock && performance.now() > lock) { n++; next(); }
    },
    key(e) {
      if (lock) return;
      if (e.key === 'Escape') { combo = 0; hud(); n++; next(); return; }
      const k = e.key.toLowerCase();
      if (e.key.length !== 1 || !isL(k) || got.has(k) || bad.includes(k)) return;
      if (w.includes(k)) {
        got.add(k); correct++; beep(600, .04, 'square', .03);
        if ([...w].every(c => !isL(c) || got.has(c))) {
          combo++; solved++; score += 20 + w.length * 8 + (MAXW - bad.length) * 5 + Math.min(combo, 10) * 5;
          beep(900, .1, 'triangle', .06); hud();
          const c = calc(correct, err, nowS() - S.startAt); push({ score, wpm: c.wpm, acc: c.acc, progress: correct }); flush(); n++; next(); return;
        }
      } else {
        err++; bad.push(k); beep(160, .08, 'sawtooth', .04); combo = 0; hud();
        if (bad.length >= MAXW) { lock = performance.now() + 1300 * memK(); beep(110, .3, 'sawtooth', .07); }
      }
      draw();
    }
  };
};

/* ---------- Цепочка слов ---------- */
Engines.chain = () => {
  const set = [...new Set(S.content.words)], mineP = S.players.find(p => p.id === me.id) || {};
  const last = w => [...w].filter(c => /\p{L}/u.test(c)).pop() || w.slice(-1);
  const cands = (cur, ch) => set.filter(x => x[0] === ch && x !== cur);
  let n = 0, score = 0, combo = 0, err = 0, correct = 0, linked = 0, cur = '', ch = '', buf = '', hist = [], wc;
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; $('#hW').textContent = linked; };
  function pick(seed) {
    for (let i = 0; i < set.length; i++) {
      const w = set[(seed + i * 7) % set.length];
      if (cands(w, last(w)).length) { cur = w; ch = last(w); return; }
    }
    cur = set[0]; ch = last(cur);
  }
  function draw() {
    const trail = hist.slice(-3).map(esc).join(' → ');
    wc.innerHTML = `<div style="font-size:26px;color:var(--mut);min-height:34px">${trail}</div>
    <div style="font-size:70px">${esc(cur.slice(0, -1))}<span style="color:var(--yel)">${esc(cur.slice(-1))}</span></div>
    <div style="font-size:26px;margin:6px 0">${t('chainHint')} <b style="color:var(--yel)">${esc(ch.toUpperCase())}</b></div>
    <div style="font-size:54px;min-height:70px;color:var(--lime)">${esc(buf) || '&nbsp;'}</div>`;
  }
  return {
    html: `<div class="hud"><div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('chainN')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>
    <div class="word" id="wc" style="padding:14px 10px;letter-spacing:2px"></div><div class="hint">${t('chain_d')} · Esc ⏭</div><div class="side" id="side"></div>`,
    mount() { wc = $('#wc'); pick((mineP.idx || 0) * 31 + 3); draw(); liveBoard($('#side'), me.id); },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      const c = calc(correct, err, el); push({ score, wpm: c.wpm, acc: c.acc, progress: correct });
    },
    key(e) {
      if (e.key === 'Escape') { combo = 0; buf = ''; n++; hist = []; pick((mineP.idx || 0) * 31 + 3 + n * 11); hud(); draw(); return; }
      if (e.key === 'Backspace') { buf = buf.slice(0, -1); draw(); return; }
      if (e.key.length !== 1 || e.key === ' ') return;
      const c = buf + e.key.toLowerCase(), list = cands(cur, ch);
      if (!list.some(x => x.startsWith(c))) { err++; combo = 0; hud(); wc.classList.add('bad'); setTimeout(() => wc.classList.remove('bad'), 150); beep(160, .08, 'sawtooth', .04); return; }
      buf = c; correct++; beep(520, .03, 'square', .02);
      if (list.includes(c)) {
        combo++; linked++; score += c.length * 10 + Math.min(combo, 10) * 5; hist.push(cur); n++;
        beep(900, .1, 'triangle', .06);
        const cc = calc(correct, err, nowS() - S.startAt); push({ score, wpm: cc.wpm, acc: cc.acc, progress: correct }); flush();
        buf = ''; cur = c; ch = last(c);
        if (!cands(cur, ch).length) { hist = []; pick((mineP.idx || 0) * 31 + 3 + n * 11); }
        hud();
      }
      draw();
    }
  };
};

/* ======================= ИГРЫ НА КЛИКИ (без печати) ======================= */
const CLICK_MODES = ['aim', 'stars', 'pairs', 'reaction', 'colors', 'count', 'mathclick', 'odd', 'simon', 'order'];
const clickHud = (lives) => `<div class="hud">${lives ? `<div><small>${t('lives')}</small><span id="hL"></span></div>` : ''}<div><small>${t('score')}</small><span id="hS">0</span></div><div><small>${t('combo')}</small><span id="hC">x0</span></div><div><small>${t('hits')}</small><span id="hW">0</span></div><div><small>${t('time')}</small><span id="hT"></span></div></div>`;
const accOf = (ok, bad) => { errCount = bad; return ok + bad ? Math.round(100 * ok / (ok + bad)) : 100; };

/* ---------- Прицел ---------- */
Engines.aim = () => {
  const diff = S.settings.diff;
  const size = { easy: 90, medium: 68, hard: 50 }[diff], life = { easy: 3400, medium: 2400, hard: 1800 }[diff];
  const iv = { easy: 1250, medium: 880, hard: 650 }[diff], cap = { easy: 3, medium: 4, hard: 5 }[diff];
  let active = [], nextSp = 0, score = 0, combo = 0, hits = 0, miss = 0, field;
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; $('#hW').textContent = hits; };
  const sync = () => push({ score, wpm: 0, acc: accOf(hits, miss), progress: hits });
  const E = {
    html: clickHud(false) + `<div class="arena" id="field"></div><div class="hint">${t('aim_d')}</div><div class="side" id="side"></div>`,
    mount() {
      field = $('#field'); hud(); liveBoard($('#side'), me.id);
      field.addEventListener('pointerdown', ev => {
        if (E.over || ev.target !== field) return;
        miss++; combo = 0; hud(); beep(160, .08, 'sawtooth', .04); sync();
      });
    },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); },
    stop() { active = []; },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      if (E.over) return;
      const W = field.clientWidth, H = field.clientHeight;
      if (el >= nextSp && active.length < cap) {
        const d = document.createElement('div'); d.className = 'tg'; d.textContent = '🎯';
        d.style.cssText = `width:${size}px;height:${size}px;font-size:${size * .8}px;line-height:${size}px;left:${Math.random() * Math.max(1, W - size)}px;top:${Math.random() * Math.max(1, H - size)}px`;
        const w = { el: d, age: 0 };
        d.addEventListener('pointerdown', ev => {
          ev.stopPropagation(); if (E.over || !active.includes(w)) return;
          const ratio = 1 - w.age / life;
          score += 10 + Math.round(15 * ratio) + Math.min(combo, 10) * 3; combo++; hits++;
          d.remove(); active = active.filter(a => a !== w);
          beep(700 + Math.min(combo, 10) * 50, .08, 'triangle', .06); hud(); sync(); flush();
        });
        field.appendChild(d); active.push(w); nextSp = el + iv * slow();
      }
      for (const w of [...active]) {
        w.age += dt;
        if (w.age >= life) { w.el.remove(); active = active.filter(a => a !== w); combo = 0; miss++; hud(); sync(); continue; }
        w.el.style.transform = `scale(${1 - .5 * w.age / life})`;
        w.el.style.opacity = w.age > life * .75 ? .55 : 1;
      }
    },
    key() { }
  };
  return E;
};

/* ---------- Ловец звёзд ---------- */
Engines.stars = () => {
  const diff = S.settings.diff;
  const sp0 = { easy: 85, medium: 135, hard: 190 }[diff], iv = { easy: 1000, medium: 720, hard: 540 }[diff], bombP = { easy: .14, medium: .2, hard: .26 }[diff];
  let active = [], nextSp = 0, lives = 5, score = 0, combo = 0, hits = 0, miss = 0, dead = false, field;
  const hud = () => { $('#hL').textContent = '❤'.repeat(lives) || '💀'; $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; $('#hW').textContent = hits; };
  const sync = () => push({ score, lives, wpm: 0, acc: accOf(hits, miss), progress: hits });
  const E = {
    html: clickHud(true) + `<div class="arena" id="field" style="cursor:crosshair"></div><div class="hint">${t('stars_d')}</div><div class="side" id="side"></div>`,
    mount() { field = $('#field'); hud(); liveBoard($('#side'), me.id); },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); },
    stop() { active = []; },
    frame(dt, el) {
      $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el);
      if (dead || E.over) return;
      const W = field.clientWidth, H = field.clientHeight;
      if (el >= nextSp) {
        const r = Math.random(), kind = r < bombP ? 'bomb' : r < bombP + .16 ? 'gold' : 'star';
        const d = document.createElement('div'); d.className = 'tg';
        d.textContent = { bomb: '💣', gold: '🌟', star: '⭐' }[kind];
        const sz = 62;
        d.style.cssText = `width:${sz}px;height:${sz}px;font-size:${sz * .75}px;line-height:${sz}px;left:0;top:0`;
        const w = { el: d, kind, x: Math.random() * Math.max(1, W - sz), y: -sz, sp: sp0 * (kind === 'gold' ? 1.5 : 1) * (.85 + Math.random() * .3) + Math.min(60, el / 1000) };
        d.addEventListener('pointerdown', ev => {
          ev.stopPropagation(); if (dead || E.over || !active.includes(w)) return;
          d.remove(); active = active.filter(a => a !== w);
          if (kind === 'bomb') {
            lives--; combo = 0; miss++; beep(110, .3, 'sawtooth', .08);
            field.style.animation = 'shk .2s'; setTimeout(() => field.style.animation = '', 220);
            if (lives <= 0) {
              dead = true; push({ dead: true });
              field.insertAdjacentHTML('beforeend', `<div class="over">${t('gameOver')}<div class="hint">${t('watchOthers')}</div></div>`);
            }
          } else {
            combo++; hits++; score += (kind === 'gold' ? 25 : 10) + Math.min(combo, 10) * 3; beep(kind === 'gold' ? 1100 : 760, .08, 'triangle', .06);
          }
          hud(); sync(); flush();
        });
        field.appendChild(d); active.push(w); nextSp = el + Math.max(300, iv - el / 120) * slow();
      }
      for (const w of [...active]) {
        w.y += w.sp * dt / 1000;
        if (w.y > H) { w.el.remove(); active = active.filter(a => a !== w); continue; }
        w.el.style.transform = `translate(${w.x}px,${w.y}px)`;
      }
    },
    key() { }
  };
  return E;
};

/* ---------- Найди пару ---------- */
Engines.pairs = () => {
  const diff = S.settings.diff, NP = { easy: 4, medium: 6, hard: 8 }[diff], PREVIEW = Math.max(3, +S.settings.pairsShow || 5) * 1000;
  const POOL = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦁', '🐵', '🐰', '🐯', '🐮', '🐷', '🐙', '🦄', '🐢', '🐞', '🍎', '🍌', '🍓', '⚽', '🚀'];
  let cards = [], open = [], lock = true, done = 0, score = 0, combo = 0, hits = 0, miss = 0, grid;
  const hud = () => { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; $('#hW').textContent = hits; };
  const sync = () => push({ score, wpm: 0, acc: accOf(hits, miss), progress: hits });
  const paint = c => { c.el.textContent = (c.up || c.ok) ? c.e : '❓'; c.el.classList.toggle('up', !!(c.up || c.ok)); c.el.classList.toggle('ok', c.ok); };
  function board() {
    const pick = [...POOL].sort(() => Math.random() - .5).slice(0, NP);
    const list = [...pick, ...pick].sort(() => Math.random() - .5);
    done = 0; open = []; lock = true;
    grid.innerHTML = '';
    cards = list.map((e, i) => {
      const el = document.createElement('div'); el.className = 'pc';
      const c = { e, el, up: true, ok: false };
      el.addEventListener('pointerdown', () => click(c));
      grid.appendChild(el); paint(c); return c;
    });
    setTimeout(() => { if (E.over) return; cards.forEach(c => { c.up = false; paint(c); }); lock = false; }, PREVIEW);
  }
  function click(c) {
    if (lock || E.over || c.ok || c.up) return;
    c.up = true; paint(c); open.push(c); beep(520, .04, 'square', .03);
    if (open.length < 2) return;
    const [a, b] = open; open = [];
    if (a.e === b.e) {
      a.ok = b.ok = true; paint(a); paint(b);
      combo++; hits++; done++; score += 20 + Math.min(combo, 10) * 5; beep(900, .1, 'triangle', .06);
      if (done >= NP) { score += 50; lock = true; beep(1100, .25, 'triangle', .08); setTimeout(() => { if (!E.over) board(); }, 900); }
      hud(); sync(); flush();
    } else {
      lock = true; combo = 0; miss++; beep(160, .1, 'sawtooth', .04); hud(); sync();
      setTimeout(() => { a.up = b.up = false; paint(a); paint(b); lock = false; }, 900);
    }
  }
  const E = {
    html: clickHud(false) + `<div class="pairs" id="grid"></div><div class="hint">${t('pairs_d')}</div><div class="side" id="side"></div>`,
    mount() { grid = $('#grid'); hud(); liveBoard($('#side'), me.id); },
    begin() { board(); }, onSnap() { liveBoard($('#side'), me.id); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); },
    key() { }
  };
  return E;
};

/* ======================= ЕЩЁ ИГРЫ БЕЗ ПЕЧАТИ ======================= */
const shufA = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function clickBits() {
  let score = 0, combo = 0, hits = 0, miss = 0;
  const o = {
    get score() { return score; }, get combo() { return combo; },
    hud() { $('#hS').textContent = score; $('#hC').textContent = 'x' + combo; $('#hW').textContent = hits; },
    sync() { push({ score, wpm: 0, acc: accOf(hits, miss), progress: hits }); },
    good(pts) { score += pts + Math.min(combo, 10) * 3; combo++; hits++; o.hud(); o.sync(); flush(); },
    bad() { miss++; combo = 0; o.hud(); o.sync(); beep(160, .1, 'sawtooth', .04); },
    bonus(pts) { score += pts; o.hud(); o.sync(); }
  };
  return o;
}

/* ---------- Реакция ---------- */
Engines.reaction = () => {
  const B = clickBits(); let phase = '', t0 = 0, timer = 0, box;
  const setBox = (cls, txt) => { box.className = 'react ' + cls; box.textContent = txt; };
  function round() {
    if (E.over) return; phase = 'wait'; setBox('wait', t('r_wait')); clearTimeout(timer);
    timer = setTimeout(() => { if (E.over) return; phase = 'go'; t0 = performance.now(); setBox('go', t('r_go')); beep(880, .12, 'triangle', .06); }, 1200 + Math.random() * 2600);
  }
  function press() {
    if (E.over) return;
    if (phase === 'wait') { phase = 'lock'; clearTimeout(timer); B.bad(); setBox('early', t('r_early')); timer = setTimeout(round, 1000); }
    else if (phase === 'go') {
      const ms = Math.round(performance.now() - t0); phase = 'lock';
      B.good(Math.max(10, Math.round(110 - ms / 8))); setBox('done', ms + ' ' + t('ms')); beep(900, .1, 'triangle', .06);
      timer = setTimeout(round, 1100);
    }
  }
  const E = {
    html: clickHud(false) + `<div class="react wait" id="rb"></div><div class="hint">${t('reaction_d')}</div><div class="side" id="side"></div>`,
    mount() { box = $('#rb'); B.hud(); liveBoard($('#side'), me.id); setBox('wait', t('r_wait')); box.addEventListener('pointerdown', press); },
    begin() { round(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { clearTimeout(timer); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ---------- Игры с выбором ответа: Цвета, Сколько, Примеры ---------- */
function choiceGame(kind) {
  const diff = S.settings.diff, B = clickBits();
  const COL = ['#ff4d5e', '#27e1ff', '#3ddc5a', '#ffd23f', '#ff4fa3', '#ff8a3d'];
  let cur, qEl, oEl;
  const distract = (k, spread, min) => { const s = new Set([k]); let g = 0; while (s.size < 4 && g++ < 60) { const v = k + rint(-spread, spread); if (v >= min) s.add(v); } let x = k + 1; while (s.size < 4) s.add(x++); return shufA([...s]); };
  function gen() {
    if (kind === 'count') {
      const em = ['🍎', '⭐', '🐟', '🚗', '🎈', '🐱', '🌸', '🍪'][rint(0, 7)], r = { easy: [2, 6], medium: [4, 10], hard: [7, 16] }[diff], k = rint(r[0], r[1]);
      const opts = distract(k, 3, 1).map(v => ({ label: String(v) }));
      return { q: `<div style="font-size:${k > 10 ? 34 : 46}px;line-height:1.35;letter-spacing:6px">${Array(k).fill(em).join(' ')}</div>`, opts, ok: opts.findIndex(o => o.label === String(k)) };
    }
    if (kind === 'mathclick') {
      let a, b, op;
      if (diff === 'easy') { op = Math.random() < .5 ? '+' : '-'; a = rint(1, 10); b = rint(1, 10); if (op === '-' && b > a) [a, b] = [b, a]; }
      else if (diff === 'medium') { const k = Math.random(); if (k < .4) { op = '+'; a = rint(5, 20); b = rint(5, 20); } else if (k < .75) { op = '-'; a = rint(10, 30); b = rint(1, a); } else { op = '×'; a = rint(2, 5); b = rint(2, 9); } }
      else { const k = Math.random(); if (k < .3) { op = '+'; a = rint(20, 60); b = rint(20, 60); } else if (k < .55) { op = '-'; a = rint(30, 99); b = rint(10, a); } else if (k < .85) { op = '×'; a = rint(3, 9); b = rint(3, 12); } else { op = '÷'; b = rint(2, 9); a = b * rint(2, 9); } }
      const res = op === '+' ? a + b : op === '-' ? a - b : op === '×' ? a * b : a / b;
      const opts = distract(res, 5, 0).map(v => ({ label: String(v) }));
      return { q: `<div style="font-size:72px">${a} ${op} ${b} = ?</div>`, opts, ok: opts.findIndex(o => o.label === String(res)) };
    }
    const n = diff === 'easy' ? 4 : 6, w = rint(0, 5);
    let ink = w; if (diff !== 'easy') while (ink === w) ink = rint(0, 5);
    const set = shufA([0, 1, 2, 3, 4, 5].filter(i => i !== w)).slice(0, n - 1).concat(w);
    shufA(set);
    return { q: `<span style="color:${COL[ink]};font-size:78px;font-weight:900;text-shadow:0 4px 0 #0006">${esc(t('col' + w)).toUpperCase()}</span>`, opts: set.map(i => ({ label: '', bg: COL[i] })), ok: set.indexOf(w) };
  }
  function next() {
    cur = gen(); qEl.innerHTML = cur.q;
    oEl.innerHTML = cur.opts.map((o, i) => `<button class="opt" data-i="${i}" ${o.bg ? `style="background:${o.bg};box-shadow:0 6px 0 #0007"` : ''}>${o.label || '&nbsp;'}</button>`).join('');
  }
  const E = {
    html: clickHud(false) + `<div class="word" id="cq" style="padding:18px 10px;min-height:150px;display:flex;align-items:center;justify-content:center;letter-spacing:2px"></div><div class="opts" id="co"></div><div class="hint">${t(kind + '_d')}</div><div class="side" id="side"></div>`,
    mount() {
      qEl = $('#cq'); oEl = $('#co'); B.hud(); next(); liveBoard($('#side'), me.id);
      oEl.addEventListener('pointerdown', ev => {
        const b = ev.target.closest('.opt'); if (!b || E.over) return;
        if (+b.dataset.i === cur.ok) { beep(900, .1, 'triangle', .06); B.good(kind === 'count' ? 12 : 15); next(); }
        else { B.bad(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 400); }
      });
    },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
}
['colors', 'count', 'mathclick'].forEach(k => { Engines[k] = () => choiceGame(k); });

/* ---------- Найди лишнее ---------- */
Engines.odd = () => {
  const diff = S.settings.diff, B = clickBits(), n0 = { easy: 3, medium: 4, hard: 5 }[diff];
  const SETS = {
    easy: [['🐶', '🐱'], ['🍎', '🍌'], ['⭐', '🌙'], ['🚗', '🚌'], ['🐸', '🐵']],
    medium: [['😀', '😃'], ['🍎', '🍅'], ['🔴', '🟠'], ['🐶', '🐺'], ['🍊', '🍑']],
    hard: [['😀', '😄'], ['🔵', '🟣'], ['🐻', '🐼'], ['🌕', '🌝'], ['😊', '☺️']]
  }[diff];
  let grid, rounds = 0;
  function board() {
    const n = Math.min(n0 + 3, n0 + Math.floor(rounds / 3)), pair = SETS[rint(0, SETS.length - 1)], sw = Math.random() < .5;
    const base = pair[sw ? 1 : 0], odd = pair[sw ? 0 : 1], oi = rint(0, n * n - 1);
    grid.style.gridTemplateColumns = `repeat(${n},1fr)`; grid.style.fontSize = Math.max(26, 66 - n * 6) + 'px';
    grid.innerHTML = Array.from({ length: n * n }, (_, i) => `<div class="oc" data-o="${i === oi ? 1 : 0}">${i === oi ? odd : base}</div>`).join('');
  }
  const E = {
    html: clickHud(false) + `<div class="oddgrid" id="og"></div><div class="hint">${t('odd_d')}</div><div class="side" id="side"></div>`,
    mount() {
      grid = $('#og'); B.hud(); board(); liveBoard($('#side'), me.id);
      grid.addEventListener('pointerdown', ev => {
        const c = ev.target.closest('.oc'); if (!c || E.over) return;
        if (c.dataset.o === '1') { rounds++; beep(900, .1, 'triangle', .06); B.good(15 + rounds); board(); }
        else { B.bad(); c.classList.add('wrong'); setTimeout(() => c.classList.remove('wrong'), 400); }
      });
    },
    begin() { }, onSnap() { liveBoard($('#side'), me.id); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ---------- Повтори узор ---------- */
Engines.simon = () => {
  const diff = S.settings.diff, B = clickBits(), COL = ['#ff4d5e', '#27e1ff', '#3ddc5a', '#ffd23f'], TONE = [330, 440, 550, 660];
  const flash = { easy: 760, medium: 520, hard: 360 }[diff] * (.4 + .6 * memK()), start = { easy: 2, medium: 3, hard: 3 }[diff];
  let seq = [], pos = 0, accept = false, timers = [], pads, status;
  const later = (fn, ms) => timers.push(setTimeout(() => { if (!E.over) fn(); }, ms));
  const lit = (i, ms) => { const p = pads[i]; p.classList.add('lit'); beep(TONE[i], ms / 1000, 'sine', .09); setTimeout(() => p.classList.remove('lit'), ms); };
  function play() {
    accept = false; status.textContent = t('simonWatch'); let i = 0;
    const step = () => { if (i >= seq.length) { accept = true; pos = 0; status.textContent = t('simonGo'); return; } lit(seq[i], flash * .7); i++; later(step, flash); };
    later(step, 700);
  }
  const add = () => { seq.push(rint(0, 3)); play(); };
  function press(i) {
    if (!accept || E.over) return; lit(i, 180);
    if (seq[pos] === i) {
      pos++;
      if (pos >= seq.length) { accept = false; B.good(seq.length * 10); beep(1000, .15, 'triangle', .07); later(add, 900); }
    } else { accept = false; B.bad(); status.textContent = t('simonOops'); later(play, 1100); }
  }
  const E = {
    html: clickHud(false) + `<div class="simon-s" id="ss"></div><div class="simon" id="sm">${COL.map((c, i) => `<div class="sp" data-i="${i}" style="background:${c}"></div>`).join('')}</div><div class="hint">${t('simon_d')}</div><div class="side" id="side"></div>`,
    mount() {
      pads = [...document.querySelectorAll('.sp')]; status = $('#ss'); B.hud(); liveBoard($('#side'), me.id);
      pads.forEach((p, i) => p.addEventListener('pointerdown', () => press(i)));
    },
    begin() { for (let i = 0; i < start - 1; i++) seq.push(rint(0, 3)); add(); },
    onSnap() { liveBoard($('#side'), me.id); }, stop() { timers.forEach(clearTimeout); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};

/* ---------- По порядку ---------- */
Engines.order = () => {
  const diff = S.settings.diff, B = clickBits(), N = { easy: 6, medium: 9, hard: 12 }[diff];
  let field, next = 1, timer = 0;
  function board() {
    next = 1; field.innerHTML = '';
    const cols = N <= 6 ? 3 : 4, rows = Math.ceil(N / cols), sz = 64;
    const cells = shufA(Array.from({ length: cols * rows }, (_, i) => i)).slice(0, N);
    cells.forEach((c, k) => {
      const d = document.createElement('div'); d.className = 'nb'; d.textContent = k + 1;
      const xp = ((c % cols) + .5 + (Math.random() - .5) * .45) / cols * 100, yp = (((c / cols) | 0) + .5 + (Math.random() - .5) * .45) / rows * 100;
      d.style.cssText = `left:${xp}%;top:${yp}%;margin:-${sz / 2}px 0 0 -${sz / 2}px;width:${sz}px;height:${sz}px;line-height:${sz - 6}px;background:${['#ff4fa3', '#27e1ff', '#b6ff3b', '#ffd23f', '#ff8a3d', '#a77bff'][(k) % 6]}`;
      d.addEventListener('pointerdown', ev => {
        ev.stopPropagation(); if (E.over || d.classList.contains('done')) return;
        if (+d.textContent === next) {
          d.classList.add('done'); next++; beep(500 + next * 40, .05, 'triangle', .05); B.good(3);
          if (next > N) { B.bonus(N * 3); beep(1000, .2, 'triangle', .08); timer = setTimeout(() => { if (!E.over) board(); }, 500); }
        } else { B.bad(); d.classList.add('wrong'); setTimeout(() => d.classList.remove('wrong'), 350); }
      });
      field.appendChild(d);
    });
  }
  const E = {
    html: clickHud(false) + `<div class="arena" id="field" style="cursor:default"></div><div class="hint">${t('order_d')}</div><div class="side" id="side"></div>`,
    mount() { field = $('#field'); B.hud(); liveBoard($('#side'), me.id); },
    begin() { board(); }, onSnap() { liveBoard($('#side'), me.id); }, stop() { clearTimeout(timer); },
    frame(dt, el) { $('#hT').textContent = fmtTime(S.settings.duration * 1000 - el); }, key() { }
  };
  return E;
};


/* ======================= ОБЩИЙ РЕЙТИНГ ======================= */
async function loadLeaderboard() { try { return await (await fetch('/api/leaderboard')).json(); } catch { return []; } }
function lbGames(g) { return Object.entries(g).sort((a, b) => b[1] - a[1]).map(([m, v]) => `<span class="lbg" title="${esc(t(m + '_n'))}">${MODE_ICO[m] || '🎮'} ${v}</span>`).join(' '); }
function lbTable(list, meName, withKick) {
  if (!list.length) return `<p class="muted">${t('lbEmpty')}</p>`;
  return `<table><tr><th>#</th><th>${t('lbName')}</th><th>${t('lbTotal')}</th><th>${t('lbGames')}</th>${withKick ? '<th></th>' : ''}</tr>` +
    list.map((e, i) => `<tr class="${meName && e.name.toLowerCase() === meName.toLowerCase() ? 'me' : ''}"><td>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td><td class="n">${esc(e.name)}</td><td><b>${e.total}</b></td><td class="lbgs">${lbGames(e.games)}</td>${withKick ? `<td><button class="sm gray" data-rm="${esc(e.name)}">✖</button></td>` : ''}</tr>`).join('') + '</table>';
}
async function fillStudentLb() {
  const el = $('#lbBox'); if (!el || !me) return;
  const list = await loadLeaderboard(); const box = $('#lbBox'); if (!box) return;
  box.innerHTML = `<h3 style="text-align:center;margin:14px 0 6px">${t('lbTop')}</h3>` + lbTable(list.slice(0, 10), me.name, false);
}
async function fillAdminLb() {
  const box = $('#lbList'); if (!box) return;
  const list = await loadLeaderboard(); const b2 = $('#lbList'); if (!b2) return;
  b2.innerHTML = lbTable(list, '', true);
  b2.querySelectorAll('[data-rm]').forEach(btn => btn.onclick = async () => { try { await api('/api/stats/remove', { name: btn.dataset.rm }, pin); fillAdminLb(); } catch { } });
}
async function lbCsv() {
  try { const r = await api('/api/stats/csv', {}, pin); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([r.csv], { type: 'text/csv;charset=utf-8' })); a.download = 'typing-arena-rating.csv'; a.click(); } catch { }
}
async function lbReset() { if (confirm(t('lbResetConfirm'))) { try { await api('/api/stats/reset', {}, pin); fillAdminLb(); } catch { } } }

/* ======================= УЧИТЕЛЬ ======================= */
let pin = sessionStorage.getItem('pin') || '', acode = sessionStorage.getItem('acode') || '', info = null, formInit = false, aes = null, lanesEl, pendingForm = null, adminIn = false;
const A = (p, b) => api(p, Object.assign({ code: acode }, b), pin);

function adminLogin(msg) {
  adminIn = false;
  $('#root').innerHTML = `<div class="center"><h1 class="logo"><span class="ke">⌨️</span> TYPING ARENA</h1><div class="sub">${t('adminPanel')}</div><div class="card"><label>${t('pin')}</label><input id="ap" type="password" class="codeInput" placeholder="••••">
  <div style="margin-top:16px"><button class="pink" id="ab" style="width:100%">${t('login')}</button></div><div class="err" id="ae">${esc(msg || '')}</div><div class="hint">${t('pinHint')}</div></div></div>`;
  const go = async () => { try { pin = $('#ap').value; await api('/api/login', {}, pin); sessionStorage.setItem('pin', pin); adminPanel(); } catch (e) { $('#ae').textContent = t('wrongPin'); } };
  $('#ab').onclick = go; $('#ap').onkeydown = e => { if (e.key === 'Enter') go(); };
}
async function adminPanel() {
  adminIn = true;
  try { info = await (await fetch('/api/info')).json(); } catch { info = { ips: [], port: location.port }; }
  $('#root').innerHTML = `<div class="top"><div class="logo"><span class="ke">⌨️</span> TYPING ARENA · ${t('adminTitle')}</div><button class="sm gray" onclick="adminExit()">${t('exit')}</button></div>
  <div class="grid2"><div class="card"><h3>${t('settings')}</h3>
    <label>${t('chooseGame')}</label><div class="modes" id="modes">${modePicker()}</div>
    <label>${t('lang')}</label><select id="fLang"><option value="ru">Русский</option><option value="en">English</option><option value="uz">Oʻzbekcha (lotin)</option></select>
    <label>${t('diff')}</label><select id="fDiff"><option value="easy">${t('easy')}</option><option value="medium">${t('medium')}</option><option value="hard">${t('hard')}</option></select>
    <label>${t('duration')}</label><select id="fDur"><option>30</option><option>45</option><option>60</option><option>90</option><option>120</option><option>180</option><option>300</option></select>
    <div id="teamBox" style="display:none"><label>${t('teamsCount')}</label><select id="fTeams"><option>2</option><option>3</option><option>4</option></select></div>
    <div id="bossBox" style="display:none"><label>${t('bossHp')}</label><input id="fBoss" type="number" min="20" max="1000" value="120"></div>
    <label>${t('custom')}</label><textarea id="fCustom" placeholder="${esc(t('customPh'))}"></textarea>
    <div class="row" style="margin-top:16px"><button class="lime" id="bCreate">${t('create')}</button></div><div class="err" id="fErr"></div>
  </div><div class="card" id="right"></div></div>
  <div class="card" id="lbCard" style="margin-top:20px"><div class="row" style="justify-content:space-between"><h3>${t('lbTitle')}</h3><div class="row"><button class="sm" onclick="fillAdminLb()">${t('lbRefresh')}</button><button class="sm lime" onclick="lbCsv()">${t('lbCsv')}</button><button class="sm pink" onclick="lbReset()">${t('lbReset')}</button></div></div><p class="muted">${t('lbHint')}</p><div id="lbList" style="overflow:auto"></div></div>`;
  fillAdminLb();
  let mode = 'race';
  const setMode = m => { mode = m; document.querySelectorAll('.mode').forEach(x => x.classList.toggle('on', x.dataset.m === m)); $('#bossBox').style.display = m === 'boss' ? '' : 'none'; $('#teamBox').style.display = m === 'team' ? '' : 'none'; $('#fDur').value = (m === 'race' || m === 'team') ? 120 : 60; };
  document.querySelectorAll('.mode').forEach(x => x.onclick = () => setMode(x.dataset.m));
  window.getForm = () => ({ mode, lang: $('#fLang').value, diff: $('#fDiff').value, duration: +$('#fDur').value, bossHp: +$('#fBoss').value, teams: +$('#fTeams').value, custom: $('#fCustom').value });
  window.setForm = s => { setMode(s.mode); $('#fLang').value = s.lang; $('#fDiff').value = s.diff; $('#fDur').value = s.duration; $('#fBoss').value = s.bossHp; $('#fTeams').value = s.teams || 2; $('#fCustom').value = s.custom; };
  setMode('race');
  if (pendingForm && !acode) { setForm(pendingForm); pendingForm = null; }
  $('#bCreate').onclick = async () => {
    try { const r = await api('/api/create', { settings: getForm(), owner: (typeof tname === 'function' ? tname() : '') }, pin); acode = r.code; sessionStorage.setItem('acode', acode); openRoom(); } catch (e) { $('#fErr').textContent = e.message; }
  };
  if (acode) openRoom(); else rightList();
}
async function rightList() {
  let list = []; try { list = await api('/api/rooms', {}, pin); } catch { }
  $('#right').innerHTML = `<h3>${t('rooms')}</h3><p class="muted">${t('roomsHint')}</p>` +
    (list.length ? list.map(r => `<div class="row" style="margin:8px 0"><span class="pill">${t('code')} ${r.code}</span><span>${MODE_ICO[r.mode]} ${t(r.mode + '_n')} · ${r.players} ${t('pl')}</span><button class="sm" onclick="acode='${r.code}';sessionStorage.setItem('acode',acode);openRoom()">${t('open')}</button></div>`).join('') : `<p class="muted">${t('noRooms')}</p>`);
}
function openRoom() {
  if (aes) aes.close(); formInit = false; lanesEl = null;
  $('#bCreate').style.display = 'none';
  $('#right').innerHTML = `<div class="row" style="justify-content:space-between"><div><div class="muted" style="font-size:13px">${t('roomCodeBig')}</div><div class="big" style="font-size:64px">${acode}</div></div>
    <div style="flex:1;min-width:200px" id="netBox">${typeof netBlock === 'function' ? netBlock() : ''}</div></div>
    <div class="row" style="margin:14px 0" id="aStat"></div><div class="row" id="aCtl"></div><div class="err" id="aErr"></div>
    <div class="lanes" id="aLanes" style="margin-top:14px"></div><div id="aTable" style="overflow:auto;margin-top:10px"></div>`;
  lanesEl = $('#aLanes');
  aes = connect(acode, adminSnap, () => { acode = ''; sessionStorage.removeItem('acode'); adminPanel(); });
  aes.onerror = () => { };
}
// меняем DOM только когда содержимое действительно изменилось (иначе таймер и кнопки мигают)
function setHTML(el, html) { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } }
function aTimeText() {
  if (S.paused) return '⏸ ' + fmtTime(S.endAt - S.pausedAt);
  if (S.state === 'playing') { const tt = S.startAt - nowS(); return tt > 0 ? t('startIn') + ' ' + Math.ceil(tt / 1000) : '⏱ ' + fmtTime(S.endAt - nowS()); }
  return '⏱ ' + fmtTime(S.settings.duration * 1000);
}
let lastAdminState = '';
function adminSnap() {
  if (S.state === 'finished' && lastAdminState !== 'finished') setTimeout(fillAdminLb, 400);
  lastAdminState = S.state;
  if (!formInit) { formInit = true; setForm(pendingForm || S.settings); pendingForm = null; }
  const m = MODES[S.settings.mode];
  const st = { lobby: ['y', t('st_lobby')], playing: ['g', t('st_playing')], finished: ['r', t('st_finished')] }[S.state];
  setHTML($('#aStat'), `<span class="pill ${st[0]}">${st[1]}</span><span class="pill">${m.ico} ${m.name}</span><span class="pill">👥 ${S.players.length}</span><span class="pill" id="aTime"></span>`);
  { const el = $('#aTime'), v = aTimeText(); if (el.textContent !== v) el.textContent = v; }
  const b = (txt, cls, fn) => `<button class="${cls}" onclick="${fn}">${txt}</button>`;
  const ctl = (S.state === 'playing' ? b(t('stop'), 'pink', "aDo('stop')") :
    S.state === 'lobby' ? b(t('start'), 'lime', 'aStart()') + b(t('apply'), 'gray', 'aApply()') + (S.parent || typeof openGroups !== 'function' ? '' : b(t('groups'), 'cyan', 'openGroups()')) :
      `<div class="finBar"><div class="finTitle">🏁 ${t('gameOver2')}</div><div class="finBtns">` +
      b(t('again'), 'lime big', 'aStart()') + b(t('otherGame'), 'pink big', 'pickAnother()') + b(t('gameSet'), 'cyan big', 'openModal(S.settings.mode)') + b(t('toGames'), 'gray big', 'adminExit()') + '</div></div>') +
    b(t('zero'), 'gray sm', "aDo('zero')") + b(t('closeRoom'), 'gray sm', 'aClose()');
  setHTML($('#aCtl'), ctl);
  const isTeam = S.settings.mode === 'team';
  const race = (S.settings.mode === 'race' || isTeam) && S.state !== 'lobby' && S.content;
  lanesEl.style.display = race ? '' : 'none';
  if (race) { if (isTeam) renderLanes(lanesEl, teamLanes(), 100, null); else renderLanes(lanesEl, S.players, S.content.text.length, null); }
  let body;
  if (S.state === 'lobby') {
    body = S.players.length ? `<div class="chips" style="justify-content:flex-start">${S.players.map(p => `<div class="chip"><i>${p.emoji}</i>${esc(p.name)} <span class="muted">· ${p.total}</span> <button class="sm gray" onclick="kick('${p.id}')">✖</button></div>`).join('')}</div>` : `<p class="muted">${t('waitStudents')}</p>`;
  } else if (S.state === 'playing') {
    const isRace = S.settings.mode === 'race';
    const ps = [...S.players].sort((a, b) => (isRace || isTeam) ? b.progress - a.progress : b.score - a.score);
    body = (S.boss ? `<div class="hp"><i style="width:${S.boss.hp / S.boss.max * 100}%"></i></div><p class="muted" style="text-align:center">👾 ${t('bossLbl')}: ${S.boss.hp} / ${S.boss.max}</p>` : '') +
      `<table><tr><th>${t('player')}</th><th>${t('wpm')}</th><th>${t('acc')}</th><th>${isRace || isTeam ? t('progress') : t('points')}</th></tr>` + ps.map(p => `<tr><td>${teamDot(p)}${p.emoji} ${esc(p.name)}${p.dead ? ' 💀' : ''}</td><td>${p.wpm}</td><td>${p.acc}%</td><td>${isRace ? Math.round(p.progress / S.content.text.length * 100) + '%' : isTeam ? p.progress + ' ' + t('chars') : p.score}</td></tr>`).join('') + '</table>';
  } else {
    body = (isTeam ? teamSummary() : '') + (isBoss() && S.result ? `<h3 style="text-align:center">${S.result.bossWin ? '🎉 ' + t('bossWon') : '💀 ' + t('bossHeld')}</h3>` : '') + resultTable(null, true);
  }
  setHTML($('#aTable'), (typeof groupsPanel === 'function' ? groupsPanel() : '') + body);
}
setInterval(() => { const el = $('#aTime'); if (el && S) { const v = aTimeText(); if (el.textContent !== v) el.textContent = v; } }, 250);
async function aDo(p, extra) { try { $('#aErr').textContent = ''; await A('/api/' + p, extra); } catch (e) { $('#aErr').textContent = e.message; } }
async function aApply() { await aDo('config', { settings: getForm() }); }
async function aStart() { try { await A('/api/config', { settings: getForm() }); await A('/api/start'); } catch (e) { $('#aErr').textContent = e.message; } }
async function aLobby() { await aDo('reset'); }
async function aClose() { if (confirm(t('closeConfirm'))) { await aDo('close'); } }
function kick(id) { if (IS_ADMIN) aDo('kick', { id }); }

/* ---------- смена языка интерфейса ---------- */
function uiRerender() {
  if (IS_ADMIN) {
    if (!adminIn) return adminLogin();
    pendingForm = window.getForm ? getForm() : null;
    return adminPanel();
  }
  if (view === 'join') { const c = $('#jc').value, n = $('#jn').value; joinScreen(); $('#jc').value = c; $('#jn').value = n; }
  else if (view === 'lobby') renderLobby();
  else if (view === 'results') renderResults();
}

/* ---------- старт ---------- */
if (IS_ADMIN) {
  (async () => { if (pin) { try { await api('/api/login', {}, pin); return adminPanel(); } catch { } } adminLogin(); })();
} else {
  me = JSON.parse(sessionStorage.getItem('me') || 'null');
  if (me) {
    api('/api/join', { code: me.code, id: me.id, name: me.name }).then(r => { me.id = r.id; sessionStorage.setItem('me', JSON.stringify(me)); enterRoom(); }).catch(() => { me = null; joinScreen(); });
  } else joinScreen();
}
