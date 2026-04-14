const unlockDate = new Date("2026-05-06T01:00:00+08:00");

// screens
const countdownScreen = document.getElementById("countdown-screen");
const envelopeScreen = document.getElementById("envelope-screen");
const messageScreen = document.getElementById("message-screen");
const quizScreen = document.getElementById("quiz-screen");
const letterScreen = document.getElementById("letter-screen");

// quiz
const quiz = [
  { q: "My birthday?", a: "november01" },
  { q: "My zodiac sign?", a: "gemini" },
  { q: "My favorite color?", a: "purple" },
  { q: "My favorite food?", a: "pastil" },
  { q: "My middle name?", a: "aljas" },
  { q: "My dream job?", a: "architect" },
  { q: "My favorite drink?", a: "chuckie" },
  { q: "My favorite number?", a: "8" },
  { q: "My hometown?", a: "liangan" },
  { q: "Month we started talking?", a: "november" },
  { q: "Month we became us?", a: "december" },
  { q: "Where we first met?", a: "school" },
  { q: "Where we usually talk most?", a: "dorm" },
  { q: "My nickname for you?", a: "rence" },
  { q: "Your nickname for me?", a: "bambam" },
  { q: "Our anniversary date?", a: "12092024" },
  { q: "First gift you gave me?", a: "bracelet" }
];

let index = 0;

/* 🔐 STRICT ACCESS CONTROL */
function checkAccess() {
  const now = new Date();

  // ❌ BEFORE TIME → ONLY COUNTDOWN
  if (now < unlockDate) {
    countdownScreen.classList.remove("hidden");

    envelopeScreen.classList.add("hidden");
    messageScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    letterScreen.classList.add("hidden");

    updateCountdown();
    setInterval(updateCountdown, 1000);

  } 
  // 💖 AFTER TIME → START EXPERIENCE
  else {
    countdownScreen.classList.add("hidden");
    envelopeScreen.classList.remove("hidden");
  }
}

checkAccess();

/* ⏳ COUNTDOWN */
function updateCountdown() {
  const now = new Date();
  const diff = unlockDate - now;

  const timer = document.getElementById("timer");

  if (diff <= 0) {
    checkAccess();
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  timer.innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

/* 💌 FLOW */
function openEnvelope() {
  envelopeScreen.classList.add("hidden");
  messageScreen.classList.remove("hidden");
}

function startQuiz() {
  messageScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  document.getElementById("question").innerText = quiz[index].q;
  document.getElementById("answer").value = "";
  document.getElementById("feedback").innerText = "";
}

function checkAnswer() {
  let user = document.getElementById("answer").value
    .toLowerCase()
    .replace(/\s/g, "");

  let correct = quiz[index].a;

  if (user === correct) {
    index++;

    if (index < quiz.length) {
      document.getElementById("feedback").innerText = "Correct 💖";
      setTimeout(loadQuestion, 600);
    } else {
      quizScreen.classList.add("hidden");
      letterScreen.classList.remove("hidden");
    }

  } else {
    document.getElementById("feedback").innerText = "Wrong 😭 try again bam 💕";
  }
}