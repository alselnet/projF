const progress = document.getElementById("progress");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const resultEl = document.getElementById("result");

const chosen = [];
let lastClick = 0;

QUESTIONS.forEach(() => progress.append(document.createElement("span")));

function updateProgress() {
  [...progress.children].forEach((bar, i) => bar.classList.toggle("done", i < chosen.length));
  progress.setAttribute("aria-label", `${chosen.length} of ${QUESTIONS.length} questions answered`);
}

function showQuestion() {
  const { question, answers } = QUESTIONS[chosen.length];
  questionEl.textContent = question;
  answersEl.replaceChildren(...answers.map(({ text }, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = text;
    button.addEventListener("click", () => choose(index));
    return button;
  }));
}

function showResult() {
  quizScreen.hidden = true;
  endScreen.hidden = false;
  const game = getResult(chosen);
  showCover(game);
  resultEl.textContent = `Félicitations, tu gagnes une clé pour le jeu ${game.title} ! Joyeux noël !`;
  resultEl.focus();
}

// Tries your own file first (covers/<app id>.jpg), then Steam's images.
function showCover({ id, title }) {
  const cover = document.getElementById("cover");
  const steam = `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}`;
  const sources = [`covers/${id}.jpg`, `${steam}/library_600x900.jpg`, `${steam}/header.jpg`];
  cover.onerror = () => {
    if (sources.length) cover.src = sources.shift();
    else cover.hidden = true;
  };
  cover.alt = `${title} cover`;
  cover.src = sources.shift();
}

function choose(index) {
  // Ignore accidental double taps, which would answer the next question too.
  if (Date.now() - lastClick < 300) return;
  lastClick = Date.now();

  chosen.push(index);
  updateProgress();

  if (chosen.length < QUESTIONS.length) {
    showQuestion();
    questionEl.focus();
  } else {
    showResult();
  }
}

updateProgress();
showQuestion();
