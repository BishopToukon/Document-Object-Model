//Quiz Data

let quizData = [
  {
    question: "Who created Bitcoin?",
    options: [
      "Elon Musk",
      "Satoshi Nakamoto",
      "Vitalik Buterin",
      "Charlie Lee",
    ],
    answer: "Satoshi Nakamoto",
  },
  {
    question: "What is the maximum supply of Bitcoin?",
    options: ["21 million", "18 million", "25 million", "30 million"],
    answer: "21 million",
  },
  {
    question: "What is the primary purpose of Bitcoin?",
    options: [
      "To create a decentralized currency",
      "To replace gold",
      "To provide privacy",
      "To enable smart contracts",
    ],
    answer: "To create a decentralized currency",
  },
  {
    question: "What is the smallest unit of Bitcoin called?",
    options: ["Satoshi", "Bit", "MicroBitcoin", "NanoBitcoin"],
    answer: "Satoshi",
  },
  {
    question: "What is the process of verifying Bitcoin transactions called?",
    options: ["Mining", "Staking", "Farming", "Trading"],
    answer: "Mining",
  },
];

let questionContainer = document.getElementById("question-container");
let optionsContainer = document.getElementById("options-container");
let nextButton = document.getElementById("next-button");
let restartButton = document.getElementById("restart-button");
restartButton.style.display = "none";
let feedback = document.getElementById("feedback");

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  let q = quizData[currentQuestion];
  questionContainer.textContent = q.question;
  optionsContainer.innerHTML = "";
  feedback.textContent = "";

  q.options.forEach((optionText, idx) => {
    let div = document.createElement("div");
    div.classList.add("option");

    let radio = document.createElement("input");
    radio.type = "radio";
    radio.value = optionText;
    radio.id = `option-${idx}`;
    radio.name = "quiz-option";

    
    radio.addEventListener("change", () => {
      let allRadios = optionsContainer.querySelectorAll("input[type=radio]");
      allRadios.forEach((r) => (r.disabled = true)); // lock all options

      if (radio.value === q.answer) {
        feedback.textContent = "Correct!";
        feedback.style.color = "green";
        score++;
      } else {
        feedback.textContent = `Wrong! The correct answer is ${q.answer}.`;
        feedback.style.color = "red";
      }

      nextButton.style.display = "inline-block"; // show Next
    });

    let label = document.createElement("label");
    label.textContent = optionText;
    label.setAttribute("for", radio.id);

    div.appendChild(radio);
    div.appendChild(label);
    optionsContainer.appendChild(div);
  });

  nextButton.style.display = "none"; // hide Next until answered
}

nextButton.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    questionContainer.textContent = "Quiz Completed!";
    optionsContainer.innerHTML = "";
    nextButton.style.display = "none";
    feedback.textContent = "";
    restartButton.style.display = "inline-block";

    let gradeContainer = document.getElementById("grade-container");
    let gradeText = document.getElementById("grade");

    gradeContainer.classList.remove("hidden");
    gradeText.textContent = `${score} / ${quizData.length} correct (${Math.round((score / quizData.length) * 100)}%)`;
  }
});

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  restartButton.style.display = "none";
  document.getElementById("grade").textContent = "";
  document.getElementById("grade-container").classList.add("hidden");
  nextButton.style.display = "inline-block";
  showQuestion();
});

// Add this line to show the first question when the page loads
showQuestion();
