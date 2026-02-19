// Quiz Questions Data by Category
const quizDataByCategory = {
    programming: [
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
            correct: 0
        },
        {
            question: "Which CSS property is used to change the text color?",
            options: ["text-color", "font-color", "color", "text-style"],
            correct: 2
        },
        {
            question: "What is the correct syntax for referring to an external JavaScript file?",
            options: ["<script href='app.js'>", "<script name='app.js'>", "<script src='app.js'>", "<script file='app.js'>"],
            correct: 2
        },
        {
            question: "Which company developed JavaScript?",
            options: ["Microsoft", "Netscape", "Oracle", "Google"],
            correct: 1
        },
        {
            question: "What does API stand for?",
            options: ["Application Programming Interface", "Advanced Programming Interface", "Application Process Integration", "Automated Programming Interface"],
            correct: 0
        }
    ],
    verbal: [
        {
            question: "Choose the synonym of 'Eloquent':",
            options: ["Silent", "Fluent", "Awkward", "Hesitant"],
            correct: 1
        },
        {
            question: "Choose the antonym of 'Abundant':",
            options: ["Plentiful", "Scarce", "Ample", "Sufficient"],
            correct: 1
        },
        {
            question: "Complete the idiom: 'A blessing in ___'",
            options: ["disguise", "heaven", "time", "need"],
            correct: 0
        },
        {
            question: "Which word is spelled correctly?",
            options: ["Occassion", "Occasion", "Ocassion", "Ocasion"],
            correct: 1
        },
        {
            question: "Choose the correct sentence:",
            options: ["She don't like coffee", "She doesn't likes coffee", "She doesn't like coffee", "She not like coffee"],
            correct: 2
        }
    ],
    gk: [
        {
            question: "What is the capital of France?",
            options: ["London", "Berlin", "Paris", "Madrid"],
            correct: 2
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
            correct: 1
        },
        {
            question: "What is the largest planet in our solar system?",
            options: ["Earth", "Mars", "Jupiter", "Saturn"],
            correct: 2
        },
        {
            question: "In which year did World War II end?",
            options: ["1943", "1944", "1945", "1946"],
            correct: 2
        },
        {
            question: "What is the smallest country in the world?",
            options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
            correct: 1
        }
    ]
};

// Combine all questions
let quizData = [];
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let timer = null;
let timeLeft = 120; // 2 minutes
let quizEnded = false;

// DOM Elements
const quizCard = document.getElementById('quizCard');
const resultCard = document.getElementById('resultCard');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const questionCounter = document.getElementById('questionCounter');
const timerEl = document.getElementById('timer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const restartBtn = document.getElementById('restartBtn');
const themeToggle = document.getElementById('themeToggle');
const scoreText = document.getElementById('scoreText');
const correctCount = document.getElementById('correctCount');
const incorrectCount = document.getElementById('incorrectCount');
const percentage = document.getElementById('percentage');
const timeUpMessage = document.getElementById('timeUpMessage');
const sectionBadge = document.getElementById('sectionBadge');
const programmingNav = document.getElementById('programmingNav');
const verbalNav = document.getElementById('verbalNav');
const gkNav = document.getElementById('gkNav');
const showAnswersBtn = document.getElementById('showAnswersBtn');
const answersCard = document.getElementById('answersCard');
const answersList = document.getElementById('answersList');
const backToResultsBtn = document.getElementById('backToResultsBtn');
const showLeaderboardBtn = document.getElementById('showLeaderboardBtn');
const leaderboardCard = document.getElementById('leaderboardCard');
const leaderboardList = document.getElementById('leaderboardList');
const backFromLeaderboardBtn = document.getElementById('backFromLeaderboardBtn');

// Initialize Quiz
function initQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    timeLeft = 120;
    quizEnded = false;
    
    // Combine all questions with category info
    quizData = [
        ...quizDataByCategory.programming.map((q, i) => ({...q, category: 'programming', categoryIndex: i})),
        ...quizDataByCategory.verbal.map((q, i) => ({...q, category: 'verbal', categoryIndex: i})),
        ...quizDataByCategory.gk.map((q, i) => ({...q, category: 'gk', categoryIndex: i}))
    ];
    
    userAnswers = new Array(quizData.length).fill(null);
    
    quizCard.classList.remove('hidden');
    resultCard.classList.add('hidden');
    timeUpMessage.classList.add('hidden');
    
    createNavigationBoxes();
    startTimer();
    loadQuestion();
}

// Create Navigation Boxes
function createNavigationBoxes() {
    programmingNav.innerHTML = '';
    verbalNav.innerHTML = '';
    gkNav.innerHTML = '';
    
    quizData.forEach((q, index) => {
        const box = document.createElement('div');
        box.className = 'nav-box';
        box.textContent = index + 1;
        box.onclick = () => jumpToQuestion(index);
        
        if (q.category === 'programming') programmingNav.appendChild(box);
        else if (q.category === 'verbal') verbalNav.appendChild(box);
        else if (q.category === 'gk') gkNav.appendChild(box);
    });
}

// Update Navigation Boxes
function updateNavigationBoxes() {
    const boxes = document.querySelectorAll('.nav-box');
    boxes.forEach((box, index) => {
        box.classList.remove('answered', 'current');
        if (userAnswers[index] !== null) {
            box.classList.add('answered');
        }
        if (index === currentQuestion) {
            box.classList.add('current');
        }
    });
}

// Jump to Question
function jumpToQuestion(index) {
    if (quizEnded) return;
    currentQuestion = index;
    loadQuestion();
}

// Load Question
function loadQuestion() {
    if (quizEnded) return;
    
    timeUpMessage.classList.add('hidden');
    
    // Update question counter and section badge
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    const currentQuizData = quizData[currentQuestion];
    sectionBadge.textContent = currentQuizData.category.charAt(0).toUpperCase() + currentQuizData.category.slice(1);
    sectionBadge.className = `section-badge ${currentQuizData.category}`;
    
    // Load question text
    questionEl.textContent = currentQuizData.question;
    
    // Load options
    optionsEl.innerHTML = '';
    currentQuizData.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.classList.add('option');
        optionEl.textContent = option;
        if (userAnswers[currentQuestion] === index) {
            optionEl.classList.add('selected');
        }
        optionEl.addEventListener('click', () => selectOption(index));
        optionsEl.appendChild(optionEl);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.textContent = currentQuestion === quizData.length - 1 ? 'Finish' : 'Next';
    submitBtn.style.display = currentQuestion === quizData.length - 1 ? 'block' : 'none';
    nextBtn.style.display = currentQuestion === quizData.length - 1 ? 'none' : 'block';
    
    updateNavigationBoxes();
}

// Select Option
function selectOption(index) {
    if (quizEnded) return;
    
    userAnswers[currentQuestion] = index;
    
    // Update UI
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        option.classList.remove('selected');
        if (i === index) {
            option.classList.add('selected');
        }
    });
    
    updateNavigationBoxes();
}

// Timer Functions
function startTimer() {
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            stopTimer();
            endQuiz();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerEl.textContent = `⏱️ ${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    if (timeLeft <= 30) {
        timerEl.style.color = '#f43f5e';
    } else {
        timerEl.style.color = 'var(--text-primary)';
    }
}

function endQuiz() {
    quizEnded = true;
    timeUpMessage.classList.remove('hidden');
    
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.add('disabled'));
    
    setTimeout(() => showResults(), 2000);
}

// Navigation Functions
nextBtn.addEventListener('click', () => {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

submitBtn.addEventListener('click', () => {
    showResults();
});

// Show Results
function showResults() {
    stopTimer();
    quizCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
    
    // Calculate overall score
    score = 0;
    quizData.forEach((q, index) => {
        if (userAnswers[index] === q.correct) {
            score++;
        }
    });
    
    const incorrect = quizData.length - score;
    const percentageScore = Math.round((score / quizData.length) * 100);
    
    // Update overall display
    scoreText.textContent = `${score}/${quizData.length}`;
    correctCount.textContent = score;
    incorrectCount.textContent = incorrect;
    percentage.textContent = `${percentageScore}%`;
    
    // Calculate section-wise scores
    const sections = {
        programming: { correct: 0, wrong: 0, total: 5 },
        verbal: { correct: 0, wrong: 0, total: 5 },
        gk: { correct: 0, wrong: 0, total: 5 }
    };
    
    quizData.forEach((q, index) => {
        const category = q.category;
        if (userAnswers[index] === q.correct) {
            sections[category].correct++;
        } else {
            sections[category].wrong++;
        }
    });
    
    // Update section-wise display
    document.getElementById('progCorrect').textContent = sections.programming.correct;
    document.getElementById('progWrong').textContent = sections.programming.wrong;
    document.getElementById('progScore').textContent = Math.round((sections.programming.correct / sections.programming.total) * 100) + '%';
    
    document.getElementById('verbalCorrect').textContent = sections.verbal.correct;
    document.getElementById('verbalWrong').textContent = sections.verbal.wrong;
    document.getElementById('verbalScore').textContent = Math.round((sections.verbal.correct / sections.verbal.total) * 100) + '%';
    
    document.getElementById('gkCorrect').textContent = sections.gk.correct;
    document.getElementById('gkWrong').textContent = sections.gk.wrong;
    document.getElementById('gkScore').textContent = Math.round((sections.gk.correct / sections.gk.total) * 100) + '%';
    
    // Save to leaderboard
    saveToLeaderboard(score, percentageScore);
}

// Restart Quiz
restartBtn.addEventListener('click', () => {
    initQuiz();
});

// Show Answers
showAnswersBtn.addEventListener('click', () => {
    resultCard.classList.add('hidden');
    answersCard.classList.remove('hidden');
    displayAnswers();
});

// Back to Results
backToResultsBtn.addEventListener('click', () => {
    answersCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
});

// Display All Answers
function displayAnswers() {
    answersList.innerHTML = '';
    
    quizData.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === q.correct;
        
        const answerItem = document.createElement('div');
        answerItem.className = `answer-item ${isCorrect ? 'correct-answer' : 'wrong-answer'}`;
        
        answerItem.innerHTML = `
            <div class="answer-header">
                <span class="answer-number">Q${index + 1}</span>
                <span class="answer-badge ${q.category}">${q.category}</span>
                <span class="answer-status ${isCorrect ? 'correct' : 'wrong'}">
                    ${isCorrect ? '✓ Correct' : '✗ Wrong'}
                </span>
            </div>
            <div class="answer-question">${q.question}</div>
            <div class="answer-options">
                ${q.options.map((opt, i) => {
                    let className = 'answer-option';
                    if (i === q.correct) className += ' correct-opt';
                    if (i === userAnswer && userAnswer !== q.correct) className += ' wrong-opt';
                    if (i === userAnswer) className += ' user-selected';
                    
                    return `<div class="${className}">
                        ${i === q.correct ? '✓ ' : ''}${opt}
                        ${i === q.correct ? ' <span class="correct-label">(Correct Answer)</span>' : ''}
                        ${i === userAnswer && userAnswer !== q.correct ? ' <span class="wrong-label">(Your Answer)</span>' : ''}
                    </div>`;
                }).join('')}
            </div>
        `;
        
        answersList.appendChild(answerItem);
    });
}

// Leaderboard Functions
function saveToLeaderboard(score, percentage) {
    const name = prompt('Enter your name for the leaderboard:') || 'Anonymous';
    const entry = {
        name: name,
        score: score,
        total: quizData.length,
        percentage: percentage,
        date: new Date().toLocaleDateString()
    };
    
    let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    leaderboard.push(entry);
    leaderboard.sort((a, b) => b.percentage - a.percentage);
    leaderboard = leaderboard.slice(0, 10); // Keep top 10
    
    localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));
}

function displayLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    
    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<div class="no-scores">No scores yet. Be the first to complete the quiz!</div>';
        return;
    }
    
    leaderboardList.innerHTML = leaderboard.map((entry, index) => `
        <div class="leaderboard-item ${index < 3 ? 'top-' + (index + 1) : ''}">
            <div class="rank">
                ${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
            </div>
            <div class="player-info">
                <div class="player-name">${entry.name}</div>
                <div class="player-date">${entry.date}</div>
            </div>
            <div class="player-score">
                <div class="score-value">${entry.score}/${entry.total}</div>
                <div class="score-percentage">${entry.percentage}%</div>
            </div>
        </div>
    `).join('');
}

showLeaderboardBtn.addEventListener('click', () => {
    resultCard.classList.add('hidden');
    leaderboardCard.classList.remove('hidden');
    displayLeaderboard();
});

backFromLeaderboardBtn.addEventListener('click', () => {
    leaderboardCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
});

// Dark Mode Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Save preference to localStorage
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
});

// Load dark mode preference
function loadThemePreference() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

// Initialize app
loadThemePreference();
initQuiz();
