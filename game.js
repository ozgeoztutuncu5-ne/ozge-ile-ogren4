// ===== Oyun Durumu =====
const gameState = {
    currentScreen: 'start',
    gameMode: null,
    selectedTables: [],
    currentQuestion: null,
    correctAnswers: 0,
    incorrectAnswers: 0,
    timeRemaining: 60,
    timerInterval: null,
    isAnswering: false,
};

// ===== DOM Elementleri =====
const app = document.getElementById('app');
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const timerContainer = document.getElementById('timerContainer');
const timer = document.getElementById('timer');
const answersGrid = document.getElementById('answersGrid');
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');

// ===== Event Listeners =====
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    showScreen('start');
});

function initializeEventListeners() {
    // Oyun modu butonları
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', selectGameMode);
    });

    // Çarpım tablosu butonları
    document.querySelectorAll('.table-btn').forEach(btn => {
        btn.addEventListener('click', toggleTable);
    });

    // Başlat butonu
    startBtn.addEventListener('click', startGame);

    // Yeniden başlat butonu
    restartBtn.addEventListener('click', restartGame);
}

// ===== Oyun Modu Seçimi =====
function selectGameMode(e) {
    const mode = e.target.dataset.mode;
    
    // Önceki seçimi kaldır
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', 'false');
    });
    
    // Yeni seçimi işaretle
    e.target.setAttribute('aria-pressed', 'true');
    gameState.gameMode = mode;
    
    updateStartButtonState();
}

// ===== Çarpım Tablosu Seçimi =====
function toggleTable(e) {
    const table = parseInt(e.target.dataset.table);
    const isSelected = gameState.selectedTables.includes(table);
    
    if (isSelected) {
        gameState.selectedTables = gameState.selectedTables.filter(t => t !== table);
        e.target.setAttribute('aria-pressed', 'false');
    } else {
        gameState.selectedTables.push(table);
        e.target.setAttribute('aria-pressed', 'true');
    }
    
    updateStartButtonState();
}

// ===== Başlat Butonu Durumunu Güncelle =====
function updateStartButtonState() {
    const isValid = gameState.gameMode && gameState.selectedTables.length > 0;
    startBtn.disabled = !isValid;
}

// ===== Oyunu Başlat =====
function startGame() {
    gameState.currentScreen = 'game';
    gameState.correctAnswers = 0;
    gameState.incorrectAnswers = 0;
    gameState.timeRemaining = gameState.gameMode === 'timed' ? 60 : Infinity;
    gameState.isAnswering = false;
    
    // Zamanlayıcıyı göster/gizle
    if (gameState.gameMode === 'timed') {
        timerContainer.style.display = 'flex';
        startTimer();
    } else {
        timerContainer.style.display = 'none';
    }
    
    generateNewQuestion();
    renderAnswers();
    updateScore();
    showScreen('game');
}

// ===== Soru Üret =====
function generateNewQuestion() {
    const table = gameState.selectedTables[
        Math.floor(Math.random() * gameState.selectedTables.length)
    ];
    const multiplier = Math.floor(Math.random() * 10) + 1;
    const correctAnswer = table * multiplier;
    
    // Yanlış cevapları üret
    const wrongAnswers = new Set();
    while (wrongAnswers.size < 8) {
        const wrongAnswer = Math.floor(Math.random() * 100) + 1;
        if (wrongAnswer !== correctAnswer) {
            wrongAnswers.add(wrongAnswer);
        }
    }
    
    // Tüm cevapları karıştır
    const allAnswers = [correctAnswer, ...Array.from(wrongAnswers)].sort(
        () => Math.random() - 0.5
    );
    
    gameState.currentQuestion = {
        table,
        multiplier,
        correctAnswer,
        allAnswers,
    };
    
    // Soruyu güncelle
    num1.textContent = table;
    num2.textContent = multiplier;
}

// ===== Cevap Butonlarını Oluştur =====
function renderAnswers() {
    answersGrid.innerHTML = '';
    
    gameState.currentQuestion.allAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.addEventListener('click', () => checkAnswer(answer));
        answersGrid.appendChild(button);
    });
}

// ===== Cevabı Kontrol Et =====
function checkAnswer(selectedAnswer) {
    if (gameState.isAnswering || !gameState.currentQuestion) return;
    
    gameState.isAnswering = true;
    const isCorrect = selectedAnswer === gameState.currentQuestion.correctAnswer;
    
    if (isCorrect) {
        gameState.correctAnswers++;
        playSound('correct');
        highlightCorrectAnswer();
    } else {
        gameState.incorrectAnswers++;
        playSound('incorrect');
        highlightIncorrectAnswer(selectedAnswer);
    }
    
    updateScore();
    
    setTimeout(() => {
        gameState.isAnswering = false;
        
        if (gameState.gameMode === 'timed' && gameState.timeRemaining <= 0) {
            endGame();
        } else {
            generateNewQuestion();
            renderAnswers();
        }
    }, 600);
}

// ===== Doğru Cevabı Vurgula =====
function highlightCorrectAnswer() {
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => {
        if (parseInt(btn.textContent) === gameState.currentQuestion.correctAnswer) {
            btn.classList.add('correct');
        } else {
            btn.disabled = true;
        }
    });
}

// ===== Yanlış Cevabı Vurgula =====
function highlightIncorrectAnswer(selectedAnswer) {
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => {
        if (parseInt(btn.textContent) === selectedAnswer) {
            btn.classList.add('incorrect');
        } else if (parseInt(btn.textContent) === gameState.currentQuestion.correctAnswer) {
            btn.classList.add('correct');
        }
        btn.disabled = true;
    });
}

// ===== Skor Güncelle =====
function updateScore() {
    document.querySelector('.correct-count').textContent = gameState.correctAnswers;
    document.querySelector('.incorrect-count').textContent = gameState.incorrectAnswers;
}

// ===== Zamanlayıcı Başlat =====
function startTimer() {
    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimer();
        
        if (gameState.timeRemaining <= 0) {
            clearInterval(gameState.timerInterval);
            endGame();
        }
    }, 1000);
}

// ===== Zamanlayıcıyı Güncelle =====
function updateTimer() {
    timer.textContent = gameState.timeRemaining + 's';
    
    if (gameState.timeRemaining <= 10) {
        timer.classList.add('warning');
    } else {
        timer.classList.remove('warning');
    }
}

// ===== Oyunu Bitir =====
function endGame() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    gameState.currentScreen = 'gameOver';
    renderGameOverScreen();
    showScreen('gameOver');
}

// ===== Oyun Sonu Ekranını Oluştur =====
function renderGameOverScreen() {
    const total = gameState.correctAnswers + gameState.incorrectAnswers;
    const accuracy = total > 0 ? Math.round((gameState.correctAnswers / total) * 100) : 0;
    
    document.querySelector('.correct-final').textContent = gameState.correctAnswers;
    document.querySelector('.incorrect-final').textContent = gameState.incorrectAnswers;
    document.querySelector('.total-final').textContent = total;
    document.getElementById('accuracy').textContent = `Başarı Oranı: %${accuracy}`;
}

// ===== Oyunu Yeniden Başlat =====
function restartGame() {
    gameState.currentScreen = 'start';
    gameState.gameMode = null;
    gameState.selectedTables = [];
    gameState.correctAnswers = 0;
    gameState.incorrectAnswers = 0;
    
    // Tüm butonları sıfırla
    document.querySelectorAll('.mode-btn, .table-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', 'false');
    });
    
    updateStartButtonState();
    showScreen('start');
}

// ===== Ekran Göster/Gizle =====
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    switch(screenName) {
        case 'start':
            startScreen.classList.add('active');
            break;
        case 'game':
            gameScreen.classList.add('active');
            break;
        case 'gameOver':
            gameOverScreen.classList.add('active');
            break;
    }
}

// ===== Ses Efektleri =====
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'correct') {
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
        } else if (type === 'incorrect') {
            oscillator.frequency.value = 300;
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        }
    } catch (e) {
        // Ses oluşturulamadı, devam et
        console.log('Ses oynatılamadı:', e.message);
    }
}

