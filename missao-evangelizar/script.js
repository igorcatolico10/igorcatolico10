// Missão Evangelizar - Game Logic
// Pure client-side with localStorage persistence

// DOM Elements
const screens = {
    mainMenu: document.getElementById('main-menu'),
    game: document.getElementById('game-screen'),
    profile: document.getElementById('profile-screen'),
    chat: document.getElementById('chat-screen'),
    ranking: document.getElementById('ranking-screen')
};

const elements = {
    playBtn: document.getElementById('play-btn'),
    profileBtn: document.getElementById('profile-btn'),
    chatBtn: document.getElementById('chat-btn'),
    rankingBtn: document.getElementById('ranking-btn'),
    backBtns: document.querySelectorAll('.btn-back'),
    nextQuestion: document.getElementById('next-question'),
    answersContainer: document.getElementById('answers-container'),
    questionText: document.getElementById('question-text'),
    missionTitle: document.getElementById('mission-title'),
    points: document.getElementById('points'),
    level: document.getElementById('level'),
    profileName: document.getElementById('profile-name'),
    totalPoints: document.getElementById('total-points'),
    profileLevel: document.getElementById('profile-level'),
    levelTitle: document.getElementById('level-title'),
    missionsCompleted: document.getElementById('missions-completed'),
    chatMessages: document.getElementById('chat-messages'),
    chatInput: document.getElementById('chat-input'),
    sendMessage: document.getElementById('send-message'),
    rankingList: document.getElementById('ranking-list'),
    bgMusic: document.getElementById('bg-music'),
    correctSound: document.getElementById('correct-sound'),
    wrongSound: document.getElementById('wrong-sound')
};

// Game State
let currentUser = null;
let currentMission = null;
let currentQuestionIndex = 0;
let missions = [];
let saintsResponses = {
    'São Pedro': ['A fé move montanhas! Continue evangelizando.', 'Jesus é o caminho, a verdade e a vida.'],
    'São Paulo': ['Pregue o Evangelho a todos os povos!', 'A graça de Deus é suficiente.'],
    'Santa Teresa': ['Tudo por amor! Que Deus te abençoe.'],
    'Visitante': ['Olá! Vamos conversar sobre a fé.']
};

// Level titles
const levelTitles = {
    1: 'Catequista',
    5: 'Missionário',
    10: 'Evangelizador',
    20: 'Apóstolo'
};

// Initialize app
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    initLocalStorage();
    loadCurrentUser();
    setupEventListeners();
    showScreen('mainMenu');
    updateUI();
    loadMissions();
}

function initLocalStorage() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([
            { id: 1, name: 'Visitante', points: 0, level: 1, missionsCompleted: 0, createdAt: new Date().toISOString() }
        ]));
    }
    if (!localStorage.getItem('missions')) {
        localStorage.setItem('missions', JSON.stringify([]));
    }
    if (!localStorage.getItem('chatMessages')) {
        localStorage.setItem('chatMessages', JSON.stringify([]));
    }
    if (!localStorage.getItem('ranking')) {
        updateRanking();
    }
}

function loadCurrentUser() {
    const userId = localStorage.getItem('currentUserId');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    currentUser = users.find(u => u.id == userId) || users[0];
    if (currentUser) {
        localStorage.setItem('currentUserId', currentUser.id);
    }
}

function setupEventListeners() {
    elements.playBtn.addEventListener('click', () => showGame());
    elements.profileBtn.addEventListener('click', () => showScreen('profile'));
    elements.chatBtn.addEventListener('click', () => showScreen('chat'));
    elements.rankingBtn.addEventListener('click', () => showScreen('ranking'));
    
    elements.backBtns.forEach(btn => btn.addEventListener('click', () => showScreen('mainMenu')));
    
    elements.nextQuestion.addEventListener('click', nextQuestion);
    elements.sendMessage.addEventListener('click', sendChatMessage);
    elements.chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });
}

function showScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function showGame() {
    currentMission = missions[0] || { title: 'Catequista', questions: [] };
    currentQuestionIndex = 0;
    elements.missionTitle.textContent = `Missão: ${currentMission.title}`;
    showScreen('game');
    showQuestion();
}

function loadMissions() {
    fetch('data/questions.json')
        .then(response => response.json())
        .then(data => {
            missions = data.missions;
            localStorage.setItem('missions', JSON.stringify(missions));
        })
        .catch(() => {
            // Fallback missions
            missions = [
                {
                    title: 'Catequista',
                    questions: [
                        {
                            question: 'Quem é Jesus Cristo?',
                            answers: [
                                { text: 'Filho de Deus', correct: true },
                                { text: 'Um profeta', correct: false },
                                { text: 'Um rei', correct: false },
                                { text: 'Um anjo', correct: false }
                            ]
                        }
                    ]
                }
            ];
        });
}

function showQuestion() {
    if (!currentMission || currentQuestionIndex >= currentMission.questions.length) {
        elements.nextQuestion.style.display = 'none';
        elements.questionText.textContent = 'Missão concluída! Parabéns!';
        return;
    }

    const question = currentMission.questions[currentQuestionIndex];
    elements.questionText.textContent = question.question;
    elements.answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer.text;
        btn.addEventListener('click', () => selectAnswer(answer.correct, btn));
        elements.answersContainer.appendChild(btn);
    });
    
    elements.nextQuestion.style.display = 'none';
}

function selectAnswer(isCorrect, btn) {
    const answerBtns = elements.answersContainer.querySelectorAll('.answer-btn');
    answerBtns.forEach(b => b.disabled = true);
    
    if (isCorrect) {
        btn.classList.add('correct');
        playSound(elements.correctSound);
        currentUser.points += 10;
        if (currentQuestionIndex === currentMission.questions.length - 1) {
            currentUser.missionsCompleted++;
        }
    } else {
        btn.classList.add('wrong');
        playSound(elements.wrongSound);
        // Show correct answer
        answerBtns.forEach((b, i) => {
            if (currentMission.questions[currentQuestionIndex].answers[i].correct) {
                b.classList.add('correct');
            }
        });
    }
    
    elements.nextQuestion.style.display = 'block';
    saveUser();
    updateUI();
}

function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
    updateUI();
}

function updateUI() {
    if (currentUser) {
        elements.points.textContent = currentUser.points;
        elements.level.textContent = currentUser.level;
        elements.profileName.textContent = currentUser.name;
        elements.totalPoints.textContent = currentUser.points;
        elements.profileLevel.textContent = currentUser.level;
        elements.levelTitle.textContent = getLevelTitle(currentUser.level);
        elements.missionsCompleted.textContent = currentUser.missionsCompleted;
    }
    
    // Update level based on points
    updateUserLevel();
    saveUser();
    updateRanking();
}

function getLevelTitle(level) {
    return levelTitles[Math.min(level, 20)] || 'Apóstolo';
}

function updateUserLevel() {
    const newLevel = Math.floor(currentUser.points / 100) + 1;
    if (newLevel > currentUser.level) {
        currentUser.level = newLevel;
    }
}

function saveUser() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...currentUser };
        localStorage.setItem('users', JSON.stringify(users));
    }
}

function updateRanking() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const sorted = users.sort((a, b) => b.points - a.points).slice(0, 10);
    localStorage.setItem('ranking', JSON.stringify(sorted));
    
    elements.rankingList.innerHTML = '';
    sorted.forEach((user, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${index + 1}. ${user.name}</span>
            <span>${user.points} pts - ${getLevelTitle(user.level)}</span>
        `;
        elements.rankingList.appendChild(li);
    });
}

function sendChatMessage() {
    const message = elements.chatInput.value.trim();
    if (!message) return;
    
    addChatMessage('user', message);
    elements.chatInput.value = '';
    
    // Simulated saint response
    setTimeout(() => {
        const saint = Object.keys(saintsResponses)[Math.floor(Math.random() * Object.keys(saintsResponses).length)];
        const response = saintsResponses[saint][Math.floor(Math.random() * saintsResponses[saint].length)];
        addChatMessage('saint', `${saint}: ${response}`);
    }, 1000);
}

function addChatMessage(sender, text) {
    const div = document.createElement('div');
    div.className = `chat-message ${sender}`;
    div.textContent = text;
    elements.chatMessages.appendChild(div);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
    
    const messages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
    messages.push({ sender, text, timestamp: new Date().toISOString() });
    localStorage.setItem('chatMessages', JSON.stringify(messages.slice(-50))); // Keep last 50
}

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(e => console.log('Audio play failed:', e));
}

// Auto-play background music (with user interaction required)
document.addEventListener('click', () => {
    if (!elements.bgMusic.paused) return;
    playSound(elements.bgMusic);
}, { once: true });