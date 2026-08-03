import {
  htmlQuiz,
  cssQuiz,
  jsQuiz,
  headerSlogans,
  footerSlogans,
} from "./data.js";

let headerSlogan = document.getElementById("header-slogan");
let footerSlogan = document.getElementById("footer-slogan");

let qNum = document.getElementById("q-num");
let userScore = document.getElementById("score");
let slider = document.getElementById("slider");

let currentQuestionNum = 1;

let score = 0;

let isScrolling = false;

let currentData = [...shuffleArray(htmlQuiz)];

window.onload = () => {
  showSlogans();
  changeData("htmlQuiz");
};

function changeData(data) {
  switch (data) {
    case "cssQuiz":
      currentData = [...shuffleArray(cssQuiz)];
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });
      break;

    case "jsQuiz":
      currentData = [...shuffleArray(jsQuiz)];
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });
      break;

    default:
      currentData = [...shuffleArray(htmlQuiz)];
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });
  }

  slider.innerHTML = currentData
    .map((question, index) => {
      let [a, b, c, d] = shuffleArray(question.answers);
      return `
                <div class="question">
                    <h3><span>${index + 1}</span> ${question.question}</h3>
                    <div class="options">
                        <label><input type="radio" name="answer_${index}" value="${a}" /> ${a.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</label>
                        <label><input type="radio" name="answer_${index}" value="${b}" /> ${b.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</label>
                        <label><input type="radio" name="answer_${index}" value="${c}" /> ${c.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</label>
                        <label><input type="radio" name="answer_${index}" value="${d}" /> ${d.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</label>
                    </div>
                </div>
            `;
    })
    .join("");
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function showSlogans() {
  let i = 0;
  if (headerSlogans.length > 0) {
    headerSlogan.innerText = headerSlogans[0];
    footerSlogan.innerText = footerSlogans[0];
  }

  setInterval(() => {
    i = (i + 1) % headerSlogans.length;
    headerSlogan.innerText = headerSlogans[i];
    footerSlogan.innerText = footerSlogans[i];
  }, 3000);
}

function nextQuestion() {
  if (isScrolling) return;

  isScrolling = true;
  const scrollAmount = slider.clientWidth + 16;

  slider.scrollBy({
    left: scrollAmount,
    behavior: "smooth",
  });

  qNum.innerText = currentQuestionNum < 10 ? currentQuestionNum + 1 : 10;

  if (currentQuestionNum >= 10) {
    alert("This is the last Question!");
  } else {
    currentQuestionNum++;
  }

  setTimeout(() => {
    isScrolling = false;
  }, 400);
}

function checkAnswer() {
  let userAnswer = document.querySelectorAll(
    `input[name="answer_${currentQuestionNum - 1}"]:checked`,
  );

  if (userAnswer.length == 0) alert("Please choose an answer!");
  else {
    if (
      userAnswer[0].value == currentData[currentQuestionNum - 1].correctAnswer
    ) {
      score++;
      userScore.innerHTML = score;
      alert("Congratulations!");
      nextQuestion();
    } else {
      alert("Hard luck!");
    }
  }
}

window.changeData = changeData;
window.checkAnswer = checkAnswer;
window.nextQuestion = nextQuestion;
