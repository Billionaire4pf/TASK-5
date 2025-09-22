//  Quiz questions array
const questions = [
  {
    question: "What is the capital of Nigeria?",
    options: ["Paris", "London", "Abuja", "Madrid"],
    answer: "Abuja",
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "22"],
    answer: "4",
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "jQuery", "CSS", "XML"],
    answer: "CSS",
  },
];

// HTML elements
const questionEl = document.querySelector(".question");
const answerBtns = document.querySelectorAll(".answer");

let currentQuestion = 0;
let score = 0;

// show current question
function showQuestion() {
  let q = questions[currentQuestion];
  questionEl.textContent = q.question;
  for (let i = 0; i < answerBtns.length; i++) {
    answerBtns[i].textContent = q.options[i];
    answerBtns[i].onclick = function () {
      checkAnswer(q.options[i]);
    };
  }
}

// checking answer
function checkAnswer(selected) {
  let correct = questions[currentQuestion].answer;

  if (selected === correct) {
    alert("✅ Correct!");
    score++;
  } else {
    alert("❌ Wrong! Correct answer is " + correct);
  }

  currentQuestion++;

  // checking for more questions
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

//  End the quiz and show score
function endQuiz() {
  questionEl.textContent = "Quiz Completed!";
  document.querySelector(".two").innerHTML =
    "<p>Your Score: " + score + " / " + questions.length + "</p>";
}

// Start the quiz
showQuestion();
