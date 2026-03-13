let questionIndex = 0;
let score = 0;
let selectedAnswer = null;
let quizData = [];
let questionDeck = [];
let quizDataMaster = level1Questions;
let currentLevel = 1;

const startButton = document.getElementById("start-button");
const nextButton = document.getElementById("next-button");
const quizContainer = document.getElementById("quiz-container");
const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");

const scoreContainer = document.getElementById("score-container");
const scoreDisplay = document.getElementById("displayScore");

const nextRoundButton = document.getElementById("next-round-button");
const levelSelect = document.getElementById("level-select");

nextButton.classList.add("hidden");

function shuffleDeck() {
  questionDeck = [...quizDataMaster].sort(() => Math.random() - 0.5);
}

shuffleDeck(); // runs once when the script loads

function buildQuizRound() {
  if (questionDeck.length === 0) {
    shuffleDeck();
  }

  quizData = questionDeck.splice(0, 5);
}

function loadQuestion() {
  questionContainer.innerHTML = "";
  optionsContainer.innerHTML = "";
  levelSelect.classList.add("hidden");
  startButton.classList.add("hidden");
  nextButton.classList.remove("hidden");
  const currentQuestion = quizData[questionIndex];

  questionContainer.textContent = currentQuestion.question;
  for (let i = 0; i < currentQuestion.options.length; i++) {
    const optionButton = document.createElement("button");
    optionButton.classList.add("unselected");
    optionButton.textContent = currentQuestion.options[i];
    optionButton.addEventListener("click", function () {
      selectOption(i);
    });
    optionsContainer.appendChild(optionButton);
  }
  selectedAnswer = null;
}

function selectOption(index) {
  selectedAnswer = index;
  const currentQuestion = quizData[questionIndex];
  const optionButtons = optionsContainer.children;

  for (let i = 0; i < optionButtons.length; i++) {
    optionButtons[i].disabled = true;

    if (i === currentQuestion.answer) {
      optionButtons[i].classList.add("correct");
    }

    if (i === index && index !== currentQuestion.answer) {
      optionButtons[i].classList.add("incorrect");
    }
  }
}

nextButton.addEventListener("click", handleNextButtonClick);

function handleNextButtonClick() {
  const currentQuestion = quizData[questionIndex];
  if (selectedAnswer === null) {
    alert("Please select an answer first!");
    return;
  }
  if (selectedAnswer === currentQuestion.answer) {
    score++;
  }
  questionIndex++;
  if (questionIndex < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function fireworks() {
  const duration = 2500;
  const animationEnd = Date.now() + duration;

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      clearInterval(interval);
      return;
    }

    const particleCount = 60 * (timeLeft / duration);

    // left side launch
    confetti({
      particleCount: particleCount,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
      colors: ["#FFD700", "#FFC300", "#FFDF00", "#FFF4B5"],
    });

    // right side launch
    confetti({
      particleCount: particleCount,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
      colors: ["#FFD700", "#FFC300", "#FFDF00", "#FFF4B5"],
    });
  }, 200);
}

function celebrateSilver() {
  const duration = 2000;
  const end = Date.now() + duration;

  const interval = setInterval(function () {
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { x: Math.random(), y: Math.random() - 0.2 },
      colors: ["#C0C0C0", "#D9D9D9", "#A8A8A8", "#E8E8E8", "#BFC1C2"],
    });

    if (Date.now() > end) {
      clearInterval(interval);
    }
  }, 100);
}

function celebrate() {
  const duration = 1200;
  const end = Date.now() + duration;

  const interval = setInterval(function () {
    confetti({
      particleCount: 70,
      spread: 120,
      origin: { x: Math.random(), y: Math.random() - 0.2 },
    });

    if (Date.now() > end) {
      clearInterval(interval);
    }
  }, 100);
}

function showResults() {
  quizContainer.classList.add("hidden");
  questionContainer.classList.add("hidden");
  optionsContainer.classList.add("hidden");
  nextButton.classList.add("hidden");
  scoreContainer.classList.remove("hidden");
  levelSelect.classList.remove("hidden");
  startButton.classList.remove("hidden");
  scoreDisplay.textContent = "Your score: " + score + " / " + quizData.length;

  const percent = score / quizData.length;

  if (percent >= 0.999) {
    setTimeout(fireworks, 900); // firework type confetti
    setTimeout(celebrateSilver, 1200); // extra silver confetti
  } else if (0.8 <= percent && percent < 0.999) {
    setTimeout(celebrate, 400); // normal confetti
  }

  nextRoundButton.textContent = `Level ${currentLevel} :  Next Round`;

  levelSelect.value = "level" + currentLevel;
}

startButton.addEventListener("click", () => {
  scoreContainer.classList.add("hidden");

  questionContainer.classList.remove("hidden");
  optionsContainer.classList.remove("hidden");

  buildQuizRound();

  questionIndex = 0;
  score = 0;
  selectedAnswer = null;

  loadQuestion();
});

function restartQuiz() {
  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  questionContainer.classList.remove("hidden");
  optionsContainer.classList.remove("hidden");
  nextButton.classList.remove("hidden");

  buildQuizRound();

  questionIndex = 0;
  score = 0;
  selectedAnswer = null;

  loadQuestion();
}

levelSelect.addEventListener("change", function () {
  const selectedLevel = levelSelect.value;

  if (selectedLevel === "level1") {
    quizDataMaster = level1Questions;
    currentLevel = 1;
  }

  if (selectedLevel === "level2") {
    quizDataMaster = level2Questions;
    currentLevel = 2;
  }

  if (selectedLevel === "level3") {
    quizDataMaster = level3Questions;
    currentLevel = 3;
  }

  questionDeck = [];
  shuffleDeck();

  startNextRound();
});

nextRoundButton.addEventListener("click", startNextRound);

function startNextRound() {
  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  questionContainer.classList.remove("hidden");
  optionsContainer.classList.remove("hidden");

  buildQuizRound();

  questionIndex = 0;
  score = 0;
  selectedAnswer = null;

  loadQuestion();
}
