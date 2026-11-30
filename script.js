// ===== Data: array of question objects =====
const questions = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Machine Language", "Home Tool Markup Language"], answer: 0 },
  { question: "Which language is used to style web pages?", options: ["HTML", "CSS", "Python", "SQL"], answer: 1 },
  { question: "Which keyword declares a constant in JavaScript?", options: ["var", "let", "const", "static"], answer: 2 },
  { question: "Which symbol is used for strict equality in JavaScript?", options: ["=", "==", "===", "!="], answer: 2 },
  { question: "Which method adds an item to the end of an array?", options: ["push()", "pop()", "shift()", "slice()"], answer: 0 },
  { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: 1 },
  { question: "Which event fires when a button is clicked?", options: ["onhover", "onchange", "onclick", "onload"], answer: 2 },
  { question: "Which AWS service can host a static website?", options: ["Amazon EC2", "Amazon S3", "Amazon RDS", "AWS Lambda"], answer: 1 },
  { question: "What is the output of typeof []?", options: ["array", "object", "list", "undefined"], answer: 1 },
  { question: "Which HTML tag links a JavaScript file?", options: ["<link>", "<js>", "<script>", "<code>"], answer: 2 }
];

// ===== Variables =====
let currentIndex = 0;
let userAnswers = new Array(questions.length).fill(null);

// ===== DOM elements =====
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const progressEl = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const scoreText = document.getElementById("score-text");
const scoreMessage = document.getElementById("score-message");
const restartBtn = document.getElementById("restart-btn");

// ===== Functions =====
function showQuestion() {
  const q = questions[currentIndex];
  questionEl.textContent = q.question;
  progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";

  q.options.forEach((text, i) => {
    const li = document.createElement("li");
    li.className = "option";
    li.textContent = text;
    li.addEventListener("click", () => selectAnswer(i));
    optionsEl.appendChild(li);
  });

  if (userAnswers[currentIndex] !== null) showFeedback();

  prevBtn.disabled = currentIndex === 0;
  nextBtn.textContent = currentIndex === questions.length - 1 ? "Finish" : "Next";
}

function selectAnswer(index) {
  if (userAnswers[currentIndex] !== null) return; // already answered
  userAnswers[currentIndex] = index;
  showFeedback();
}

function showFeedback() {
  const q = questions[currentIndex];
  const selected = userAnswers[currentIndex];
  const items = optionsEl.querySelectorAll(".option");
  items.forEach((li, i) => {
    li.classList.add("locked");
    if (i === q.answer) li.classList.add("correct");
    else if (i === selected) li.classList.add("incorrect");
  });
  if (selected === q.answer) {
    feedbackEl.textContent = "✅ Correct!";
    feedbackEl.classList.add("correct");
  } else {
    feedbackEl.textContent = `❌ Incorrect. Correct answer: ${q.options[q.answer]}`;
    feedbackEl.classList.add("incorrect");
  }
}

function calculateScore() {
  let score = 0;
  for (let i = 0; i < questions.length; i++) {
    if (userAnswers[i] === questions[i].answer) score++;
  }
  return score;
}

function showResult() {
  const score = calculateScore();
  const percent = Math.round((score / questions.length) * 100);
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  scoreText.textContent = `${score} / ${questions.length}`;
  if (percent >= 80) scoreMessage.textContent = `Excellent work! You scored ${percent}%.`;
  else if (percent >= 50) scoreMessage.textContent = `Good job! You scored ${percent}%. Keep practicing.`;
  else scoreMessage.textContent = `You scored ${percent}%. Review the topics and try again!`;
}

function restartQuiz() {
  currentIndex = 0;
  userAnswers = new Array(questions.length).fill(null);
  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  showQuestion();
}

// ===== Event handling =====
nextBtn.addEventListener("click", () => {
  if (userAnswers[currentIndex] === null) {
    feedbackEl.textContent = "⚠️ Please select an answer first.";
    feedbackEl.className = "feedback incorrect";
    return;
  }
  if (currentIndex < questions.length - 1) { currentIndex++; showQuestion(); }
  else showResult();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) { currentIndex--; showQuestion(); }
});

restartBtn.addEventListener("click", restartQuiz);

showQuestion();
