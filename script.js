const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const hint = document.getElementById("hint");
const modal = document.getElementById("modal");
const restartBtn = document.getElementById("restartBtn");
const confettiWrap = document.getElementById("confetti");

let noScale = 1;
let yesScale = 1;

let noClicks = 0;

const NO_MIN_SCALE = 0.06; // when it reaches this, we remove it
const NO_SHRINK_STEP = 0.16;
const YES_GROW_STEP = 0.14;

const pleas = [
  "Are you sure? 🥺",
  "Think again… my heart is fragile 💗",
  "No? That button is looking nervous 😶‍🌫️",
  "Okay but… we’d be iconic together ✨",
  "Last chance before the universe intervenes 😌",
  "At this point, the 'No' is basically whispering..."
];

function applyScales() {
  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.transform = `scale(${noScale})`;
  yesBtn.style.zIndex = 2;
  noBtn.style.zIndex = 1;
}

function updateHint() {
  const msg = pleas[Math.min(noClicks, pleas.length - 1)];
  hint.textContent = msg;
}

function hideNoIfTiny() {
  if (noScale <= NO_MIN_SCALE) {
    noBtn.style.opacity = "0";
    noBtn.style.pointerEvents = "none";
    noBtn.style.transform = "scale(0)";
    hint.textContent = "The 'No' has left the chat. 💅💘";
  }
}

function popConfetti() {
  confettiWrap.innerHTML = "";
  const pieces = 140;

  for (let i = 0; i < pieces; i++) {
    const p = document.createElement("i");

    // Random positions + animation duration
    const left = Math.random() * 100;
    const delay = Math.random() * 0.35;
    const dur = 1.6 + Math.random() * 1.6;

    // Cute palette (no need to match theme perfectly, just romantic)
    const palette = ["#ff2f7d", "#ff68b4", "#ffd1e8", "#ffffff", "#ff4da6"];
    const color = palette[Math.floor(Math.random() * palette.length)];

    p.style.left = `${left}vw`;
    p.style.animationDuration = `${dur}s`;
    p.style.animationDelay = `${delay}s`;
    p.style.background = color;

    // Size variety
    const w = 6 + Math.random() * 10;
    const h = 8 + Math.random() * 16;
    p.style.width = `${w}px`;
    p.style.height = `${h}px`;

    confettiWrap.appendChild(p);
  }

  // Clean up after animation
  setTimeout(() => {
    confettiWrap.innerHTML = "";
  }, 3500);
}

function showModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function hideModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

noBtn.addEventListener("click", () => {
  noClicks++;

  // Shrink No and grow Yes
  noScale = Math.max(0, noScale - NO_SHRINK_STEP);
  yesScale = yesScale + YES_GROW_STEP;

  applyScales();
  updateHint();
  hideNoIfTiny();
});

yesBtn.addEventListener("click", () => {
  popConfetti();
  showModal();
});

restartBtn.addEventListener("click", () => {
  // Reset everything
  noScale = 1;
  yesScale = 1;
  noClicks = 0;

  noBtn.style.opacity = "1";
  noBtn.style.pointerEvents = "auto";

  applyScales();
  hint.textContent = "Choose wisely… the universe is watching 👀✨";
  hideModal();
});

// Initial render
applyScales();
