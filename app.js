const scene = document.getElementById('scene');
const bowBtn = document.getElementById('bowBtn');

const bouquetScene = document.getElementById('bouquetScene');
const hearts = document.getElementById('hearts');

const noteTag = document.getElementById('noteTag');
const letterOverlay = document.getElementById('letterOverlay');
const letterClose = document.getElementById('letterClose');

let opened = false;

/* ====== corazones flotando ====== */
function spawnHearts(count = 26){
  const heartEmojis = ["💗","💖","💘","💝","💕","💜","❤️"];
  hearts.innerHTML = "";

  for (let i = 0; i < count; i++){
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    const left = Math.random() * 100;      // vw
    const size = 14 + Math.random() * 24;  // px
    const dur = 8 + Math.random() * 10;    // s
    const delay = Math.random() * 6;       // s
    const drift = (Math.random() * 160 - 80).toFixed(0) + "px";

    h.style.left = left + "vw";
    h.style.fontSize = size + "px";
    h.style.setProperty("--dur", dur + "s");
    h.style.animationDelay = delay + "s";
    h.style.setProperty("--drift", drift);

    hearts.appendChild(h);
  }
}

/* ====== abrir regalo ====== */
bowBtn.addEventListener('click', () => {
  if (opened) return;
  opened = true;

  scene.classList.add('is-opening');

  setTimeout(() => {
    scene.classList.add('is-revealed');
    bouquetScene.setAttribute('aria-hidden', 'false');
    spawnHearts(28);
  }, 1650);
});

/* ====== carta grande ====== */
function openLetter(){
  letterOverlay.classList.add('is-open');
  letterOverlay.setAttribute('aria-hidden', 'false');
}

function closeLetter(){
  letterOverlay.classList.remove('is-open');
  letterOverlay.setAttribute('aria-hidden', 'true');
}

noteTag.addEventListener('click', openLetter);
noteTag.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openLetter();
});

letterClose.addEventListener('click', closeLetter);
letterOverlay.addEventListener('click', (e) => {
  if (e.target === letterOverlay) closeLetter();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLetter();
});
