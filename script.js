const playButton = document.querySelector("#play-music");
const audio = document.querySelector("#bg-music");
const volume = document.querySelector("#volume");
const clock = document.querySelector("#live-clock");
const copyButton = document.querySelector("#copy-link");
const quoteButton = document.querySelector("#random-quote");
const quote = document.querySelector("#quote");
const themeToggle = document.querySelector("#theme-toggle");

const quotes = [
  "Hoje é dia de vibe boa.",
  "Brilha sempre, sem pausa.",
  "Som alto, mente calma.",
  "Liga as luzes, começa o show.",
];

const updateClock = () => {
  if (!clock) {
    return;
  }
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  clock.textContent = `${hours}:${minutes}`;
};

const playMusic = async () => {
  if (!audio) {
    return;
  }

  if (audio.paused) {
    try {
      await audio.play();
      playButton.textContent = "A tocar ✨";
    } catch (error) {
      playButton.textContent = "Autoplay bloqueado";
    }
  } else {
    audio.pause();
    playButton.textContent = "Tocar";
  }
};

const copyProfileLink = async () => {
  if (!navigator.clipboard) {
    return;
  }
  await navigator.clipboard.writeText(window.location.href);
  copyButton.textContent = "Link copiado";
  setTimeout(() => {
    copyButton.textContent = "Copiar link";
  }, 1800);
};

const rotateQuote = () => {
  const next = quotes[Math.floor(Math.random() * quotes.length)];
  if (quote) {
    quote.textContent = `"${next}"`;
  }
};

if (playButton) {
  playButton.addEventListener("click", playMusic);
}

if (volume && audio) {
  audio.volume = Number(volume.value);
  volume.addEventListener("input", (event) => {
    audio.volume = Number(event.target.value);
  });
}

if (copyButton) {
  copyButton.addEventListener("click", copyProfileLink);
}

if (quoteButton) {
  quoteButton.addEventListener("click", rotateQuote);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("aurora");
  });
}

updateClock();
setInterval(updateClock, 1000 * 30);
