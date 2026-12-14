const roseButton = document.getElementById('roseButton');
const buttonNote = document.getElementById('buttonNote');
const petalLayer = document.getElementById('petalLayer');

function releasePetals() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const amount = window.innerWidth < 600 ? 18 : 30;
  for (let i = 0; i < amount; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'floating-petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--fall-time', `${3.2 + Math.random() * 2.8}s`);
    petal.style.setProperty('--drift', `${Math.round(Math.random() * 160 - 80)}px`);
    petal.style.animationDelay = `${Math.random() * 1.1}s`;
    petal.style.transform = `rotate(${Math.round(Math.random() * 180)}deg)`;
    petalLayer.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove(), { once: true });
  }
}

roseButton.addEventListener('click', () => {
  buttonNote.textContent = 'A rose, a hug, and a thousand kisses — all for you. ♥';
  roseButton.querySelector('.button-label').textContent = 'A rose, just for you';
  releasePetals();
});
