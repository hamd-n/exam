document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const startButton = document.getElementById('start-btn');
    const questionText = document.getElementById('question-text');
    const answersContainer = document.getElementById('answers-container');
    const currentQuestionSpan = document.getElementById('current-question');
    const totalQuestionsSpan = document.getElementById('total-questions');
    const scoreSpan = document.getElementById('score');
    const finalScoreSpan = document.getElementById('final-score');
    const maxScoreSpan = document.getElementById('max-score');
    const resultMessage = document.getElementById('result-message');
    const restartButton = document.getElementById('restart-btn');
    const progressBar = document.getElementById('progress');

    if (!startScreen || !quizScreen || !resultScreen || !startButton || !questionText || !answersContainer || !currentQuestionSpan || !totalQuestionsSpan || !scoreSpan || !finalScoreSpan || !maxScoreSpan || !resultMessage || !restartButton || !progressBar) {
        console.error('Missing required DOM elements, check your index.html IDs');
        return;
    }

    const quizQuestions = [
        {
            question: "What is the capital of France?",
            answers: [
                { text: "London", correct: false },
                { text: "Berlin", correct: false },
                { text: "Paris", correct: true },
                { text: "Madrid", correct: false }
            ]
        },
        {
            question: "Which planet is known as the Red Planet?",
            answers: [
                { text: "Venus", correct: false },
                { text: "Mars", correct: true },
                { text: "Jupiter", correct: false },
                { text: "Saturn", correct: false }
            ]
        },
        {
            question: "What is the largest ocean on Earth?",
            answers: [
                { text: "Atlantic Ocean", correct: false },
                { text: "Indian Ocean", correct: false },
                { text: "Arctic Ocean", correct: false },
                { text: "Pacific Ocean", correct: true }
            ]
        },
        {
            question: "Who wrote 'Romeo and Juliet'?",
            answers: [
                { text: "William Shakespeare", correct: true },
                { text: "Jane Austen", correct: false },
                { text: "Mark Twain", correct: false },
                { text: "Charles Dickens", correct: false }
            ]
        },
        {
            question: "What is the chemical symbol for water?",
            answers: [
                { text: "H2O", correct: true },
                { text: "O2", correct: false },
                { text: "CO2", correct: false },
                { text: "NaCl", correct: false }
            ]
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let answerDisabled = false;

    totalQuestionsSpan.textContent = quizQuestions.length;
    maxScoreSpan.textContent = quizQuestions.length;

    startButton.addEventListener('click', startQuiz);
    restartButton.addEventListener('click', restartQuiz);

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        answerDisabled = false;

        scoreSpan.textContent = score;
        startScreen.classList.remove('active');
        quizScreen.classList.add('active');
        resultScreen.classList.remove('active');
        showQuestion();
    }

    function showQuestion() {
        answerDisabled = false;
        const currentQuestion = quizQuestions[currentQuestionIndex];

        currentQuestionSpan.textContent = currentQuestionIndex + 1;
        questionText.textContent = currentQuestion.question;

        const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
        progressBar.style.width = `${progressPercent}%`;

        answersContainer.innerHTML = '';

        currentQuestion.answers.forEach((answer) => {
            const button = document.createElement('button');
            button.textContent = answer.text;
            button.classList.add('answer-btn');
            button.dataset.correct = answer.correct;
            button.addEventListener('click', selectAnswer);
            answersContainer.appendChild(button);
        });
    }

    function selectAnswer(event) {
        if (answerDisabled) return;
        answerDisabled = true;

        const selectedButton = event.target;
        const isCorrect = selectedButton.dataset.correct === 'true';

        Array.from(answersContainer.children).forEach((button) => {
            if (button.dataset.correct === 'true') {
                button.classList.add('correct');
            } else if (button === selectedButton) {
                button.classList.add('incorrect');
            }
        });

        if (isCorrect) {
            score++;
            scoreSpan.textContent = score;
        }

        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizQuestions.length) {
                showQuestion();
            } else {
                showResult();
            }
        }, 1000);
    }

    function showResult() {
        quizScreen.classList.remove('active');
        resultScreen.classList.add('active');
        finalScoreSpan.textContent = score;

        const percentage = (score / quizQuestions.length) * 100;
        if (percentage >= 80) {
            resultMessage.textContent = "Excellent work!";
        } else if (percentage >= 50) {
            resultMessage.textContent = "Good job!";
        } else {
            resultMessage.textContent = "Better luck next time!";
        }
    }

    function restartQuiz() {
        startQuiz();
    }
});
