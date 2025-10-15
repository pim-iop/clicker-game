let count = 0;
let multiplier = 1;
const countDisplay = document.getElementById('count');
const button = document.getElementById('clickButton');
const shopItems = document.getElementById('shopItems');

const items = [
  { name: "🍪 Cookie Upgrade", cost: 10, bonus: 1 },
  { name: "⚡ Power Boost", cost: 50, bonus: 5 },
  { name: "💥 Mega Tap", cost: 200, bonus: 20 },
  { name: "🌈 Rainbow Click", cost: 1000, bonus: 100 },
  { name: "🔥 Chaos Mode", cost: 5000, bonus: 500 },
  { name: "🎵 Music Boost", cost: 10000, bonus: 1000 },
  { name: "👑 King Click", cost: 50000, bonus: 5000 },
  { name: "🚀 Hyper Boost", cost: 100000, bonus: 10000 },
  { name: "💎 Gem Fingers", cost: 250000, bonus: 25000 },
  { name: "🌟 Star Hands", cost: 1000000, bonus: 100000 },
  { name: "💫 Infinity Click", cost: 10000000, bonus: 500000 },
  { name: "🎁 Mystery Power", cost: 99999999, bonus: 999999 }
];

function updateShop() {
  shopItems.innerHTML = '';
  items.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `${item.name} - <b>${item.cost}</b>`;
    div.onclick = () => buyItem(i);
    shopItems.appendChild(div);
  });
}

function buyItem(i) {
  const item = items[i];
  if (count >= item.cost) {
    count -= item.cost;
    multiplier += item.bonus;
    countDisplay.textContent = count;
    playSound('buy');
    alert(`You bought ${item.name}! Click power is now x${multiplier}`);
  } else {
    playSound('error');
    alert("Not enough clicks!");
  }
}

function playSound(type) {
  const audio = new Audio();
  if (type === 'click') audio.src = 'https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg';
  if (type === 'buy') audio.src = 'https://actions.google.com/sounds/v1/cartoon/pop.ogg';
  if (type === 'error') audio.src = 'https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg';
  audio.play();
}

function spawnEmoji() {
  const emojis = ['😂','💥','🌈','🔥','⭐','💎','🍪','⚡'];
  const e = document.createElement('div');
  e.className = 'emoji';
  e.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  e.style.left = (Math.random() * window.innerWidth) + 'px';
  e.style.top = (Math.random() * window.innerHeight) + 'px';
  document.body.appendChild(e);
  setTimeout(() => e.remove(), 1000);
}

button.addEventListener('click', () => {
  count += multiplier;
  countDisplay.textContent = count;
  playSound('click');
  spawnEmoji();
});

updateShop();
