// --- Get HTML Elements ---
const playButton = document.getElementById('play-button');
const scoreDisplay = document.getElementById('score-display');
const timingBarContainer = document.getElementById('timing-bar-container');
const timingBarMarker = document.getElementById('timing-bar-marker');
const ball = document.getElementById('ball');
const keeper = document.getElementById('keeper');

// --- Game State Variables ---
let playerScore = 0;
let keeperScore = 0;
let shotsTaken = 0;
const totalShots = 5;
let isGameOver = true;
let canShoot = false;

// --- Event Listener ---
playButton.addEventListener('click', handleButtonClick);

function handleButtonClick() {
    if (isGameOver) {
        startShootout();
    } else if (canShoot) {
        takeShot();
    }
}

function startShootout() {
    // Reset game state
    playerScore = 0;
    keeperScore = 0;
    shotsTaken = 0;
    isGameOver = false;
    updateScoreDisplay();
    playButton.textContent = "WAIT...";
    playButton.disabled = true;
    
    // Prepare for the first shot
    setTimeout(prepareShot, 1500);
}

function prepareShot() {
    if (shotsTaken >= totalShots) {
        endShootout();
        return;
    }
    
    // Reset ball position visually
    ball.style.transition = 'all 0s';
    ball.style.left = '50%';
    ball.style.transform = 'translateX(-50%) scale(1)';
    ball.style.bottom = '10px';
    
    // Activate the timing bar
    timingBarContainer.style.display = 'block';
    timingBarMarker.classList.add('timing-active');
    
    canShoot = true;
    playButton.disabled = false;
    playButton.textContent = "SHOOT!";
}

function takeShot() {
    canShoot = false;
    playButton.disabled = true;
    timingBarMarker.classList.remove('timing-active');
    
    // Get timing accuracy (center of the bar is 50%)
    const markerPosition = timingBarMarker.offsetLeft;
    const containerWidth = timingBarContainer.offsetWidth;
    const timingPercent = (markerPosition / containerWidth) * 100;
    
    // Keeper makes a random dive
    const keeperDive = ['left', 'middle', 'right'][Math.floor(Math.random() * 3)];
    
    // Determine shot direction based on timing
    let shotDirection;
    if (timingPercent < 35) {
        shotDirection = 'left';
    } else if (timingPercent > 65) {
        shotDirection = 'right';
    } else {
        shotDirection = 'middle';
    }

    // --- Animate the shot and save ---
    // Move keeper
    if (keeperDive === 'left') keeper.style.left = '20%';
    if (keeperDive === 'right') keeper.style.left = '80%';
    
    // Move ball
    ball.style.transition = 'all 0.3s cubic-bezier(0.5, -0.5, 1, 1)';
    if (shotDirection === 'left') ball.style.left = '15%';
    if (shotDirection === 'right') ball.style.left = '85%';
    ball.style.bottom = '180px'; // Move towards goal
    ball.style.transform += ' scale(0.5)'; // Get smaller as it flies

    shotsTaken++;

    // --- Check for GOAL or SAVE ---
    if (shotDirection === keeperDive) {
        // SAVED!
        keeperScore++;
        playButton.textContent = "SAVED!";
        ball.style.boxShadow = '0 0 25px red';
    } else {
        // GOAL!
        playerScore++;
        playButton.textContent = "GOAL!";
        ball.style.boxShadow = '0 0 25px lime';
    }
    
    updateScoreDisplay();

    // Reset for the next shot or end the game
    setTimeout(() => {
        keeper.style.left = '50%'; // Reset keeper position
        ball.style.boxShadow = '0 0 15px #00ffcc, 0 0 20px white';
        prepareShot();
    }, 2000);
}

function endShootout() {
    isGameOver = true;
    timingBarContainer.style.display = 'none';
    
    if (playerScore > keeperScore) {
        playButton.textContent = "YOU WIN!";
    } else if (keeperScore > playerScore) {
        playButton.textContent = "YOU LOSE!";
    } else {
        playButton.textContent = "IT'S A DRAW!";
    }
}

function updateScoreDisplay() {
    scoreDisplay.textContent = `SCORE: ${playerScore} - ${keeperScore}`;
}