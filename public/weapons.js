'use strict';
// Оружие режима «Башня». Файл общий для браузера и сервера (сервер сам считает урон).
// dmg урон, cd пауза мс, speed скорость, grav гравитация, spread разброс, n пуль за выстрел,
// ammo патроны (0 = бесконечно), cost цена в энергии, boom радиус взрыва, eff эффект, kb отдача, life секунды полёта
(function (root) {
  const W = (id, ico, ru, en, uz, o) => Object.assign({ id, ico, ru, en, uz, ammo: 0, cost: 0, col: '#ffd23f' }, o);
  const WEAPONS = [
    W('pistol', '🔫', 'Пистолет', 'Pistol', "To'pponcha", { dmg: 12, cd: 330, speed: 700 }),
    W('sword', '🗡️', 'Меч', 'Sword', 'Qilich', { dmg: 22, cd: 380, speed: 420, life: .13, kb: 260, melee: true, size: 12, col: '#fff' }),
    W('revolver', '🤠', 'Револьвер', 'Revolver', 'Revolver', { dmg: 26, cd: 600, speed: 850, ammo: 24, cost: 200, col: '#ffb347' }),
    W('smg', '🔧', 'Пистолет-пулемёт', 'SMG', 'Avtomatcha', { dmg: 7, cd: 90, speed: 800, spread: .09, ammo: 120, cost: 300 }),
    W('rifle', '🪖', 'Автомат', 'Assault rifle', 'Avtomat', { dmg: 11, cd: 120, speed: 950, spread: .04, ammo: 90, cost: 450 }),
    W('minigun', '⚙️', 'Пулемёт', 'Minigun', 'Pulemyot', { dmg: 6, cd: 55, speed: 850, spread: .15, ammo: 220, cost: 800 }),
    W('shotgun', '💥', 'Дробовик', 'Shotgun', 'Miltiq', { dmg: 9, n: 6, cd: 800, speed: 750, spread: .3, life: .32, ammo: 24, cost: 400, kb: 90, col: '#ff9f43' }),
    W('sniper', '🔭', 'Снайперка', 'Sniper', 'Snayper', { dmg: 60, cd: 1200, speed: 1700, ammo: 10, cost: 600, kb: 200, col: '#fff' }),
    W('laser', '🔦', 'Лазер', 'Laser', 'Lazer', { dmg: 16, cd: 200, speed: 1900, ammo: 45, cost: 550, col: '#ff3b6b' }),
    W('plasma', '🟣', 'Плазма', 'Plasma', 'Plazma', { dmg: 30, cd: 500, speed: 480, ammo: 20, cost: 600, size: 10, col: '#b66bff' }),
    W('bazooka', '🚀', 'Базука', 'Bazooka', 'Bazuka', { dmg: 55, cd: 1100, speed: 520, boom: 110, ammo: 8, cost: 900, kb: 420, size: 9, col: '#ff6b3b' }),
    W('grenade', '💣', 'Граната', 'Grenade', 'Granata', { dmg: 50, cd: 800, speed: 460, grav: 900, boom: 105, life: 1.5, bounce: true, ammo: 8, cost: 350, kb: 380, size: 8, col: '#3d5c3d' }),
    W('icenade', '🧊', 'Ледяная граната', 'Ice grenade', 'Muz granata', { dmg: 20, cd: 900, speed: 460, grav: 900, boom: 115, life: 1.3, bounce: true, eff: 'ice', ammo: 6, cost: 400, size: 8, col: '#9fe8ff' }),
    W('molotov', '🔥', 'Огненная граната', 'Fire grenade', 'Olovli granata', { dmg: 30, cd: 900, speed: 440, grav: 900, boom: 95, eff: 'fire', ammo: 6, cost: 450, size: 8, col: '#ff5a1f' }),
    W('mine', '🕳️', 'Мина', 'Mine', 'Mina', { dmg: 45, cd: 900, speed: 40, grav: 1200, boom: 80, life: 20, mine: true, ammo: 5, cost: 350, kb: 450, size: 8, col: '#222' }),
    W('flame', '🧯', 'Огнемёт', 'Flamethrower', "O't purkagich", { dmg: 4, cd: 60, speed: 380, spread: .22, life: .35, eff: 'fire', ammo: 200, cost: 650, size: 8, col: '#ff8a1f' }),
    W('water', '💦', 'Водяной пистолет', 'Water gun', "Suv to'pponchasi", { dmg: 2, cd: 70, speed: 560, grav: 450, spread: .06, kb: 120, ammo: 250, cost: 200, col: '#2f8bff' }),
    W('snowball', '⛄', 'Снежки', 'Snowballs', "Qor to'pi", { dmg: 8, cd: 380, speed: 540, grav: 600, eff: 'ice', ammo: 40, cost: 150, size: 7, col: '#fff' }),
    W('bow', '🏹', 'Лук', 'Bow', 'Kamon', { dmg: 28, cd: 650, speed: 780, grav: 450, ammo: 24, cost: 250, col: '#8a5a2b' }),
    W('boomerang', '🪃', 'Бумеранг', 'Boomerang', 'Bumerang', { dmg: 20, cd: 800, speed: 620, boomer: true, life: 1.2, ammo: 20, cost: 250, size: 9, col: '#c98a3a' }),
    W('hammer', '🔨', 'Молот', 'Hammer', "Bolg'a", { dmg: 35, cd: 750, speed: 380, life: .15, cost: 500, kb: 620, melee: true, size: 14, col: '#ddd' }),
    W('twin', '✌️', 'Два пистолета', 'Twin pistols', "Qo'sh to'pponcha", { dmg: 10, n: 2, cd: 260, speed: 750, spread: .06, ammo: 80, cost: 300 }),
    W('nail', '📌', 'Гвоздомёт', 'Nail gun', 'Mix otar', { dmg: 8, cd: 100, speed: 700, grav: 200, ammo: 120, cost: 350, col: '#cfd8dc' }),
    W('rainbow', '🌈', 'Радужный бластер', 'Rainbow blaster', 'Kamalak blaster', { dmg: 14, n: 3, cd: 380, speed: 700, spread: .22, ammo: 45, cost: 500, col: '#ff4fd8' }),
    W('lightning', '⚡', 'Молния', 'Lightning', 'Chaqmoq', { dmg: 34, cd: 700, speed: 2200, ammo: 15, cost: 700, col: '#7df9ff', pierce: true }),
    W('tomato', '🍅', 'Помидоры', 'Tomatoes', 'Pomidorlar', { dmg: 14, cd: 300, speed: 560, grav: 700, ammo: 40, cost: 200, size: 8, col: '#e53935' }),
    W('banana', '🍌', 'Банан-бумеранг', 'Banana boomerang', 'Banan bumerang', { dmg: 26, cd: 700, speed: 640, boomer: true, life: 1.3, ammo: 20, cost: 300, size: 9, col: '#ffe135' }),
    W('pumpkin', '🎃', 'Тыквомёт', 'Pumpkin launcher', 'Qovoq otar', { dmg: 45, cd: 1000, speed: 480, grav: 700, boom: 100, life: 2, ammo: 8, cost: 600, kb: 300, size: 11, col: '#ff7518' }),
    W('cluster', '🧨', 'Петарды', 'Firecrackers', 'Petardalar', { dmg: 22, n: 3, cd: 1100, speed: 420, grav: 900, spread: .4, boom: 70, life: 1.2, bounce: true, ammo: 15, cost: 600, col: '#ff1744' }),
    W('megazooka', '☄️', 'Мега-базука', 'Mega bazooka', 'Mega bazuka', { dmg: 80, cd: 1800, speed: 460, boom: 170, ammo: 3, cost: 1600, kb: 600, size: 14, col: '#ff3d00' }),
    W('spear', '🔱', 'Копьё', 'Spear', 'Nayza', { dmg: 38, cd: 900, speed: 820, grav: 350, ammo: 12, cost: 350, kb: 250, col: '#ffd700' }),
    W('dart', '🎯', 'Дротики', 'Darts', 'Dartlar', { dmg: 15, cd: 260, speed: 750, grav: 150, cost: 200, col: '#ff5252' }),
    W('crossbow', '➵', 'Арбалет', 'Crossbow', 'Arbalet', { dmg: 36, cd: 800, speed: 1000, grav: 220, cost: 400, col: '#8d6e63' }),
    W('bubble', '🫧', 'Пузыри', 'Bubble gun', "Pufakcha otar", { dmg: 9, cd: 180, speed: 320, grav: -120, spread: .15, life: 1.8, cost: 250, size: 11, kb: 150, col: '#b3e5fc' }),
    W('egg', '🥚', 'Яйцемёт', 'Egg launcher', 'Tuxum otar', { dmg: 18, cd: 350, speed: 560, grav: 650, cost: 200, size: 7, col: '#fff8e1' }),
    W('carrot', '🥕', 'Морковкомёт', 'Carrot gun', 'Sabzi otar', { dmg: 17, cd: 240, speed: 800, grav: 120, cost: 300, col: '#ff8f00' }),
    W('fish', '🐟', 'Рыбомёт', 'Fish launcher', 'Baliq otar', { dmg: 24, cd: 500, speed: 520, grav: 500, cost: 300, size: 10, kb: 300, col: '#4fc3f7' }),
    W('star', '✴️', 'Сюрикены', 'Throwing stars', 'Syurikenlar', { dmg: 13, n: 3, cd: 450, speed: 850, spread: .25, cost: 350, col: '#cfd8dc' }),
    W('icecream', '🍦', 'Мороженое', 'Ice-cream gun', 'Muzqaymoq otar', { dmg: 12, cd: 330, speed: 600, grav: 400, eff: 'ice', cost: 300, size: 9, col: '#f8bbd0' }),
    W('cannon', '💂', 'Пушка', 'Cannon', "To'p", { dmg: 70, cd: 1400, speed: 600, grav: 600, boom: 120, life: 2.2, kb: 520, cost: 1100, size: 13, col: '#263238' }),
    W('disc', '💿', 'Дискомёт', 'Disc gun', 'Disk otar', { dmg: 22, cd: 380, speed: 900, pierce: true, cost: 450, size: 8, col: '#e1f5fe' }),
    W('sonic', '📢', 'Звуковая волна', 'Sonic blaster', "Tovush to'lqini", { dmg: 10, cd: 600, speed: 700, life: .5, kb: 700, cost: 500, size: 20, pierce: true, col: 'rgba(180,140,255,.7)' }),
    W('fireworks', '🎆', 'Фейерверк', 'Fireworks', 'Mushakbozlik', { dmg: 34, n: 2, cd: 900, speed: 500, grav: 250, spread: .3, boom: 90, life: 1.1, cost: 650, size: 8, col: '#ff4081' })
  ];
  if (typeof module !== 'undefined') module.exports = WEAPONS; else root.WEAPONS = WEAPONS;
})(typeof window !== 'undefined' ? window : this);
