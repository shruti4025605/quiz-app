const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyperlinks and Text Markup Language",
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Markup Language"
    ],
    correct: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    correct: 1
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: ["<js>", "<scripting>", "<javascript>", "<script>"],
    correct: 3
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Microsoft", "Google", "Oracle"],
    correct: 0
  }
];

let currentQuiz = 0;
let score = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

function loadQuiz() {
  deselectOptions();
  selected = null;
  const current = quizData[currentQuiz];
  questionEl.textContent = current.question;

  optionsEl.innerHTML = "";
  current.options.forEach((option, i) => {
    const li = document.createElement("li");
    li.textContent = option;
    li.addEventListener("click", () => {
      deselectOptions();
      li.classList.add("selected");
      selected = i;
    });
    optionsEl.appendChild(li);
  });
}

function deselectOptions() {
  document.querySelectorAll("#options li").forEach(li => li.classList.remove("selected"));
}

nextBtn.addEventListener("click", () => {
  if (selected === null) return alert("Please select an answer!");

  if (selected === quizData[currentQuiz].correct) score++;

  currentQuiz++;
  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    document.getElementById("quiz").classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreEl.textContent = `${score} / ${quizData.length}`;
  }
});

restartBtn.addEventListener("click", () => {
  currentQuiz = 0;
  score = 0;
  document.getElementById("quiz").classList.remove("hidden");
  resultEl.classList.add("hidden");
  loadQuiz();
});

loadQuiz();
