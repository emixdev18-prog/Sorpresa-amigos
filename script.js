const snowContainer = document.querySelector('.snow');
const letter = document.getElementById('letterSection');
const openGift = document.getElementById('openGift');
const closeLetter = document.getElementById('closeLetter');

function makeSnowflake() {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = Math.random() > 0.5 ? '❄' : '✦';
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = (8 + Math.random() * 13) + 'px';
  flake.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
  flake.style.animationDuration = (7 + Math.random() * 8) + 's';
  document.body.appendChild(flake);
  setTimeout(() => flake.remove(), 16000);
}
for (let i = 0; i < 24; i++) setTimeout(makeSnowflake, i * 180);
setInterval(makeSnowflake, 430);

openGift.addEventListener('click', () => {
  letter.classList.add('show');
  letter.setAttribute('aria-hidden', 'false');
  closeLetter.focus();
});
closeLetter.addEventListener('click', () => {
  letter.classList.remove('show');
  letter.setAttribute('aria-hidden', 'true');
  openGift.focus();
});
letter.addEventListener('click', (event) => {
  if (event.target === letter) {
    letter.classList.remove('show');
    letter.setAttribute('aria-hidden', 'true');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && letter.classList.contains('show')) {
    letter.classList.remove('show');
    letter.setAttribute('aria-hidden', 'true');
  }
});
