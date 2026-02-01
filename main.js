const quiz = [
  // 1
  {
    q: "HTML stands for?",
    o: [
      "Hyper Text Markup Language","High Text Markup","Hyperlinks Text","Home Tool Markup"
    ],
    a: 0
  },
  // 2
  {
    q: "JS is used for?",
    o: [
      "Styling","Structure","Logic","Database"
    ],
    a: 2
  },
  // // 3
  // {
  //   q: "Which method is used to add an element at the end of an array?",
  //   o: ["push()", "pop()", "shift()", "unshift()"],
  //   a: 0
  // },
  // // 4
  // {
  //   q: "Which keyword is used to declare a variable in JS?",
  //   o: ["var", "let", "const", "All of these"],
  //   a: 3
  // },
  // // 5
  // {
  //   q: "Which operator is used for strict equality in JS?",
  //   o: ["==", "=", "===", "!="],
  //   a: 2
  // },
  // // 6
  // {
  //   q: "Which event occurs when a user clicks on an element?",
  //   o: ["onclick", "onhover", "onchange", "onload"],
  //   a: 0
  // },
  // // 7
  // {
  //   q: "Which operator checks strict equality?",
  //   o: ["==", "=", "===", "!="],
  //   a: 2
  // },
  // // 8
  // {
  //   q: "Which event occurs when a user clicks on an element?",
  //   o: ["onclick", "onhover", "onchange", "onload"],
  //   a: 0
  // },
  // // 9
  // {
  //   q: "Which method removes the last element from an array?",
  //   o: ["push()", "pop()", "shift()", "unshift()"],
  //   a: 1
  // },
  // // 10
  // {
  //   q: "What will be the output of: console.log(typeof null)?",
  //   o: ["null", "object", "undefined", "number"],
  //   a: 1
  // },
  // // 11
  // {
  //   q: "Which method is used to change HTML content?",
  //   o: ["innerHTML", "textStyle", "changeText", "setHTML"],
  //   a: 0
  // },
  // // 12
  // {
  //   q: "What does NaN mean in JavaScript?",
  //   o: ["Not a Name", "No a Number", "Not a Number", "New a Number"],
  //   a: 2
  // },
  // // 13
  // {
  //   q: "Which keyword is used to handle errors?",
  //   o: ["try-catch", "error", "debug", "handle"],
  //   a: 0
  // },
  // // 14
  // {
  //   q: "Which function is used to delay execution?",
  //   o: ["setTimeout()", "setInterval()", "delay()", "wait()"],
  //   a: 0
  // },
  // // 15
  // {
  //   q: "Which method stops an interval?",
  //   o: ["clearInterval()", "stopInterval()", "removeInterval()", "endInterval()"],
  //   a: 0
  // },
  // // 16
  // {
  //   q: "What is the result of: 5 + '5' ?",
  //   o: ["10", "55", "Error", "undefined"],
  //   a: 1
  // },
  // // 17
  // {
  //   q: "Which keyword creates an object constructor?",
  //   o: ["new", "create", "make", "build"],
  //   a: 0
  // },
  // // 18
  // {
  //   q: "Which method checks if value is array?",
  //   o: ["Array.isArray()", "isArray()", "checkArray()", "typeofArray()"],
  //   a: 0
  // },
  // // 19
  // {
  //   q: "Which storage saves data permanently in browser?",
  //   o: ["localStorage", "sessionStorage", "cookies", "cache"],
  //   a: 0
  // },
  // // 20
  // {
  //   q: "Which event works when input value changes?",
  //   o: ["change", "click", "submit", "focus"],
  //   a: 0
  // }
]

let index = 0;
let score = 0;
let selected = null;

function startQuiz() {
  window.location.href = "quiz.html";
}

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

if (questionEl) {
  loadQuestion();
}

function loadQuestion() {
  selected = null;
  optionsEl.innerHTML = "";
  questionEl.innerText = quiz[index].q;

  quiz[index].o.forEach((opt, i) => {
  const btn = document.createElement("button");
    btn.innerText = opt;
    btn.classList.add("option-btn");

    btn.onclick = () => {
      selected = i;

      document.querySelectorAll(".option-btn").forEach(b => {
        b.classList.remove("selected");
      });

      btn.classList.add("selected");
    };

    optionsEl.appendChild(btn);
  });
}

// ================= next =================
if (nextBtn) {
  nextBtn.onclick = () => {
    if (selected === null) return; 

    if (selected === quiz[index].a) {
      score++;
    }

    index++;

    if (index < quiz.length) {
      loadQuestion();
    } else {
      localStorage.setItem("score", score);
      localStorage.setItem("total", quiz.length);
      window.location.href = "result.html";
    }
  };
}

// ================= result =================
const scoreText = document.getElementById("scoreText");

if (scoreText) {
  const s = localStorage.getItem("score");
  const t = localStorage.getItem("total");
  scoreText.innerText = `Your Score: ${s} / ${t}`;
}

// ================= restart=================
function restartQuiz() {
  localStorage.clear();
  window.location.href = "index.html";
};
