(function () {
  "use strict";

  // ----- State -----
  let deck = [];        // cards in current round
  let index = 0;        // current card index
  let flipped = false;
  let correctCount = 0;
  let wrongCount = 0;
  let wrongCards = [];  // cards graded "falsch" this round

  // ----- Elements -----
  const setupScreen = document.getElementById("setup-screen");
  const studyScreen = document.getElementById("study-screen");
  const summaryScreen = document.getElementById("summary-screen");

  const chapterListEl = document.getElementById("chapter-list");
  const shuffleToggle = document.getElementById("shuffle-toggle");
  const startBtn = document.getElementById("start-btn");

  const progressBar = document.getElementById("progress-bar");
  const progressLabel = document.getElementById("progress-label");
  const correctCountEl = document.getElementById("correct-count");
  const wrongCountEl = document.getElementById("wrong-count");

  const cardEl = document.getElementById("card");
  const cardChapterEl = document.getElementById("card-chapter");
  const cardQuestionEl = document.getElementById("card-question");
  const cardShortEl = document.getElementById("card-short");
  const cardPreciseEl = document.getElementById("card-precise");

  const flipBtn = document.getElementById("flip-btn");
  const gradeButtons = document.getElementById("grade-buttons");
  const wrongBtn = document.getElementById("wrong-btn");
  const correctBtn = document.getElementById("correct-btn");
  const quitBtn = document.getElementById("quit-btn");

  const summaryText = document.getElementById("summary-text");
  const repeatWrongBtn = document.getElementById("repeat-wrong-btn");
  const restartAllBtn = document.getElementById("restart-all-btn");
  const backToSetupBtn = document.getElementById("back-to-setup-btn");

  // ----- Setup: build chapter checkboxes -----
  const chapters = [...new Set(FLASHCARDS.map((c) => c.chapter))];

  function buildChapterList() {
    chapterListEl.innerHTML = "";
    chapters.forEach((chapter, i) => {
      const count = FLASHCARDS.filter((c) => c.chapter === chapter).length;
      const item = document.createElement("div");
      item.className = "chapter-item";
      item.innerHTML = `
        <label>
          <input type="checkbox" class="chapter-checkbox" value="${i}" checked>
          ${chapter}
          <span class="chapter-count">(${count})</span>
        </label>
      `;
      chapterListEl.appendChild(item);
    });
  }
  buildChapterList();

  function getSelectedChapters() {
    const checked = [...document.querySelectorAll(".chapter-checkbox:checked")];
    return checked.map((cb) => chapters[Number(cb.value)]);
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ----- Screen switching -----
  function showScreen(screen) {
    [setupScreen, studyScreen, summaryScreen].forEach((s) => s.classList.add("hidden"));
    screen.classList.remove("hidden");
  }

  // ----- Start a round -----
  function startRound(cards) {
    deck = shuffleToggle.checked ? shuffleArray(cards) : cards.slice();
    index = 0;
    correctCount = 0;
    wrongCount = 0;
    wrongCards = [];
    showScreen(studyScreen);
    renderCard();
  }

  startBtn.addEventListener("click", () => {
    const selectedChapters = getSelectedChapters();
    const pool = FLASHCARDS.filter((c) => selectedChapters.includes(c.chapter));
    if (pool.length === 0) {
      alert("Bitte mindestens ein Thema auswählen.");
      return;
    }
    startRound(pool);
  });

  // ----- Render current card -----
  function renderCard() {
    flipped = false;
    cardEl.classList.remove("flipped");
    gradeButtons.classList.add("hidden");
    flipBtn.classList.remove("hidden");

    const card = deck[index];
    cardChapterEl.textContent = card.chapter;
    cardQuestionEl.textContent = card.question;
    cardShortEl.textContent = card.short;
    cardPreciseEl.textContent = card.precise;

    progressLabel.textContent = `Karte ${index + 1} / ${deck.length}`;
    progressBar.style.width = `${(index / deck.length) * 100}%`;
    correctCountEl.textContent = correctCount;
    wrongCountEl.textContent = wrongCount;
  }

  function flipCard() {
    flipped = !flipped;
    cardEl.classList.toggle("flipped", flipped);
    if (flipped) {
      gradeButtons.classList.remove("hidden");
      flipBtn.classList.add("hidden");
    } else {
      gradeButtons.classList.add("hidden");
      flipBtn.classList.remove("hidden");
    }
  }

  cardEl.addEventListener("click", flipCard);
  flipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    flipCard();
  });

  function nextCard() {
    if (index + 1 < deck.length) {
      index += 1;
      renderCard();
    } else {
      finishRound();
    }
  }

  correctBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    correctCount += 1;
    nextCard();
  });

  wrongBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    wrongCount += 1;
    wrongCards.push(deck[index]);
    nextCard();
  });

  quitBtn.addEventListener("click", () => showScreen(setupScreen));

  // ----- Summary -----
  function finishRound() {
    progressBar.style.width = "100%";
    const total = deck.length;
    summaryText.innerHTML = `Du hast <strong>${correctCount} von ${total}</strong> Karten richtig beantwortet.` +
      (wrongCount > 0 ? `<br>${wrongCount} Karte(n) zum Wiederholen markiert.` : `<br>Alles richtig – sehr gut!`);

    if (wrongCards.length > 0) {
      repeatWrongBtn.classList.remove("hidden");
    } else {
      repeatWrongBtn.classList.add("hidden");
    }

    showScreen(summaryScreen);
  }

  repeatWrongBtn.addEventListener("click", () => {
    startRound(wrongCards);
  });

  restartAllBtn.addEventListener("click", () => {
    const selectedChapters = getSelectedChapters();
    const pool = FLASHCARDS.filter((c) => selectedChapters.includes(c.chapter));
    startRound(pool.length > 0 ? pool : FLASHCARDS);
  });

  backToSetupBtn.addEventListener("click", () => showScreen(setupScreen));

  // ----- Keyboard shortcuts -----
  document.addEventListener("keydown", (e) => {
    if (studyScreen.classList.contains("hidden")) return;
    if (e.code === "Space") {
      e.preventDefault();
      flipCard();
    } else if (flipped && (e.key === "ArrowRight" || e.key === "1")) {
      correctBtn.click();
    } else if (flipped && (e.key === "ArrowLeft" || e.key === "2")) {
      wrongBtn.click();
    }
  });

  showScreen(setupScreen);
})();
