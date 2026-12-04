let questions = [
    {
        question: "Which language is used to style websites?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "CSS"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!--", "**"],
        answer: "//"
    },
    {
        question: "What is the brain of a computer?",
        options: ["Monitor", "Keyboard", "CPU", "Mouse"],
        answer: "CPU"
    }
];

let currentQuestion = 0;
let score = 0;
let selected = false;

function loadQuestion() {

    selected = false;

    let q = questions[currentQuestion];

    document.getElementById("question").innerText =
        q.question;

    document.getElementById("options").innerHTML = "";

    document.getElementById("feedback").innerText = "";

    document.getElementById("nextBtn").disabled = true;

    q.options.forEach(option => {

        let btn = document.createElement("div");

        btn.innerText = option;
        btn.className = "option";

        btn.onclick = function() {
            checkAnswer(option, btn);
        };

        document.getElementById("options").appendChild(btn);

    });

    document.getElementById("progressBar").style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";
}

function checkAnswer(option, btn) {

    if (selected) return;

    selected = true;

    let correct = questions[currentQuestion].answer;

    let allOptions = document.querySelectorAll(".option");

    allOptions.forEach(item => {
        item.onclick = null;

        if (item.innerText === correct) {
            item.classList.add("correct");
        }
    });

    if (option === correct) {

        score++;

        document.getElementById("feedback").innerText =
            "Correct Answer! 🎉";

    } else {

        btn.classList.add("wrong");

        document.getElementById("feedback").innerText =
            "Oops! Correct answer: " + correct;

    }

    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {

    if (!selected) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }
}

function showResult() {

    document.getElementById("quiz").style.display = "none";

    document.getElementById("result").style.display = "block";

    document.getElementById("score").innerText =
        score + " / " + questions.length;

    let message = "";

    if (score === 5) {
        message = "Amazing! You are a Quiz Champion! 🏆";
    } else if (score >= 3) {
        message = "Great job! Keep learning! 🌟";
    } else {
        message = "Good try! Practice makes perfect! 💪";
    }

    document.getElementById("message").innerText = message;
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").style.display = "block";

    document.getElementById("result").style.display = "none";

    loadQuestion();
}

loadQuestion();
