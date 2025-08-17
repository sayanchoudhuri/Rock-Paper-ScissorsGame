/* ===========================================
   ROCK PAPER SCISSORS GAME - JAVASCRIPT
   =========================================== */

// Game state variables
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

// Choice mappings - emoji representations
const choices = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

// Game rules - what beats what
const winConditions = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
};

// DOM elements - cache for better performance
const choiceButtons = document.querySelectorAll('.choice-btn');
const battleArea = document.getElementById('battleArea');
const playerChoiceIcon = document.getElementById('playerChoiceIcon');
const computerChoiceIcon = document.getElementById('computerChoiceIcon');
const resultDisplay = document.getElementById('resultDisplay');
const playerScoreElement = document.getElementById('playerScore');
const computerScoreElement = document.getElementById('computerScore');
const drawScoreElement = document.getElementById('drawScore');

/* ===========================================
   EVENT LISTENERS
   =========================================== */

// Add event listeners to choice buttons
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const playerChoice = button.dataset.choice;
        playRound(playerChoice);
    });
});

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Rock Paper Scissors Game Loaded!');
    enableButtons();
});

// Keyboard support for accessibility
document.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
        const rockBtn = document.querySelector('[data-choice="rock"]');
        if (!rockBtn.disabled) rockBtn.click();
    } else if (event.key === 'p' || event.key === 'P') {
        const paperBtn = document.querySelector('[data-choice="paper"]');
        if (!paperBtn.disabled) paperBtn.click();
    } else if (event.key === 's' || event.key === 'S') {
        const scissorsBtn = document.querySelector('[data-choice="scissors"]');
        if (!scissorsBtn.disabled) scissorsBtn.click();
    } else if (event.key === 'Escape') {
        resetGame();
    }
});

/* ===========================================
   MAIN GAME FUNCTIONS
   =========================================== */

/**
 * Main game function - plays a round
 * @param {string} playerChoice - Player's choice (rock, paper, or scissors)
 */
function playRound(playerChoice) {
    // Disable buttons temporarily to prevent spam clicking
    disableButtons();

    // Generate computer choice
    const computerChoice = getComputerChoice();

    // Show the battle area with animation
    showBattle(playerChoice, computerChoice);

    // Determine and display the result after a short delay for drama
    setTimeout(() => {
        const result = determineWinner(playerChoice, computerChoice);
        displayResult(result);
        updateScore(result);
        
        // Re-enable buttons after result is shown
        setTimeout(() => {
            enableButtons();
        }, 1000);
    }, 800);
}

/**
 * Generate a random choice for the computer
 * @returns {string} Computer's choice
 */
function getComputerChoice() {
    const choicesArray = Object.keys(choices);
    const randomIndex = Math.floor(Math.random() * choicesArray.length);
    return choicesArray[randomIndex];
}

/**
 * Display the battle between player and computer choices
 * @param {string} playerChoice - Player's choice
 * @param {string} computerChoice - Computer's choice
 */
function showBattle(playerChoice, computerChoice) {
    // Show battle area
    battleArea.classList.add('show');
    
    // Clear previous result
    resultDisplay.classList.remove('show', 'result-win', 'result-lose', 'result-draw');
    
    // Set choice icons with animation delay
    setTimeout(() => {
        playerChoiceIcon.textContent = choices[playerChoice];
        playerChoiceIcon.style.animation = 'bounce 0.6s ease';
    }, 200);
    
    setTimeout(() => {
        computerChoiceIcon.textContent = choices[computerChoice];
        computerChoiceIcon.style.animation = 'bounce 0.6s ease';
    }, 400);
}

/**
 * Determine the winner of the round
 * @param {string} playerChoice - Player's choice
 * @param {string} computerChoice - Computer's choice
 * @returns {string} Result: 'win', 'lose', or 'draw'
 */
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'draw';
    } else if (winConditions[playerChoice] === computerChoice) {
        return 'win';
    } else {
        return 'lose';
    }
}

/**
 * Display the round result with appropriate styling
 * @param {string} result - Round result
 */
function displayResult(result) {
    let message = '';
    let className = '';

    switch (result) {
        case 'win':
            message = '🎉 You Win!';
            className = 'result-win';
            break;
        case 'lose':
            message = '💻 Computer Wins!';
            className = 'result-lose';
            break;
        case 'draw':
            message = '🤝 It\'s a Draw!';
            className = 'result-draw';
            break;
    }

    resultDisplay.textContent = message;
    resultDisplay.classList.add('show', className);
}

/* ===========================================
   SCORE MANAGEMENT
   =========================================== */

/**
 * Update the game scores
 * @param {string} result - Round result
 */
function updateScore(result) {
    switch (result) {
        case 'win':
            playerScore++;
            playerScoreElement.textContent = playerScore;
            animateScoreUpdate(playerScoreElement);
            break;
        case 'lose':
            computerScore++;
            computerScoreElement.textContent = computerScore;
            animateScoreUpdate(computerScoreElement);
            break;
        case 'draw':
            drawScore++;
            drawScoreElement.textContent = drawScore;
            animateScoreUpdate(drawScoreElement);
            break;
    }
}

/**
 * Animate score update with a pulse effect
 * @param {HTMLElement} element - Score element to animate
 */
function animateScoreUpdate(element) {
    element.style.animation = 'pulse 0.6s ease';
    setTimeout(() => {
        element.style.animation = '';
    }, 600);
}

/**
 * Reset the entire game state
 */
function resetGame() {
    // Reset scores
    playerScore = 0;
    computerScore = 0;
    drawScore = 0;

    // Update score display
    playerScoreElement.textContent = '0';
    computerScoreElement.textContent = '0';
    drawScoreElement.textContent = '0';

    // Hide battle area
    battleArea.classList.remove('show');

    // Clear battle icons
    playerChoiceIcon.textContent = '';
    computerChoiceIcon.textContent = '';

    // Clear result display
    resultDisplay.classList.remove('show', 'result-win', 'result-lose', 'result-draw');
    resultDisplay.textContent = '';

    // Ensure buttons are enabled
    enableButtons();

    // Add a little feedback animation to the reset button
    const resetBtn = document.querySelector('.reset-btn');
    resetBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        resetBtn.style.transform = '';
    }, 150);
}

/* ===========================================
   UTILITY FUNCTIONS
   =========================================== */

/**
 * Disable all choice buttons
 */
function disableButtons() {
    choiceButtons.forEach(button => {
        button.disabled = true;
        button.style.opacity = '0.6';
        button.style.cursor = 'not-allowed';
    });
}

/**
 * Enable all choice buttons
 */
function enableButtons() {
    choiceButtons.forEach(button => {
        button.disabled = false;
        button.style.opacity = '1';
        button.style.cursor = 'pointer';
    });
}

/* ===========================================
   GAME INSTRUCTIONS & FEATURES
   =========================================== 
   
   HOW TO PLAY:
   1. Click on Rock 🪨, Paper 📄, or Scissors ✂️ to make your choice
   2. The computer will randomly select its choice
   3. Watch the animated battle and see the result
   4. Scores are tracked automatically
   5. Use the Reset button to start over
   
   KEYBOARD SHORTCUTS:
   - R: Select Rock
   - P: Select Paper  
   - S: Select Scissors
   - Escape: Reset Game
   
   GAME RULES:
   - Rock beats Scissors
   - Paper beats Rock
   - Scissors beats Paper
   - Same choice = Draw
   
   =========================================== */