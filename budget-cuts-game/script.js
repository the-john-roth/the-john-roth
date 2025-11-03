document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const studentPacman = document.getElementById('student-pacman');
    const scoreDisplay = document.getElementById('score');
    const gameMessage = document.getElementById('game-message');
    const startButton = document.getElementById('start-button');

    let score = 0;
    let gameRunning = false;
    let studentPosition = { x: 10, y: 10 }; // Grid coordinates
    const gridSize = 20; // Number of cells in width/height
    const cellSize = gameBoard.offsetWidth / gridSize; // Size of each cell in pixels

    // Define initial ghost positions (grid coordinates)
    const ghosts = [
        { element: document.getElementById('admin-ghost-1'), x: 5, y: 5 },
        { element: document.getElementById('admin-ghost-2'), x: 15, y: 15 }
        // Add more ghosts here
    ];

    // --- Helper Functions ---
    function updateCharacterPosition(characterElement, x, y) {
        characterElement.style.left = `${x * cellSize}px`;
        characterElement.style.top = `${y * cellSize}px`;
    }

    function initializeGame() {
        score = 0;
        scoreDisplay.textContent = score;
        gameMessage.classList.add('hidden');
        startButton.textContent = 'Restart Game';
        gameRunning = true;

        // Reset student position
        studentPosition = { x: 10, y: 10 };
        updateCharacterPosition(studentPacman, studentPosition.x, studentPosition.y);

        // Reset ghost positions (you'd have more complex logic for this in a real game)
        ghosts[0].x = 5; ghosts[0].y = 5;
        ghosts[1].x = 15; ghosts[1].y = 15;
        updateCharacterPosition(ghosts[0].element, ghosts[0].x, ghosts[0].y);
        updateCharacterPosition(ghosts[1].element, ghosts[1].x, ghosts[1].y);

        // TODO: Dynamically generate maze, pellets, power-ups here
        // For a Pac-Man game, you'd typically have a 2D array representing the maze
        // e.g., const maze = [ [1,1,1,0,1], [1,0,1,1,1], ... ]; (1=wall, 0=path, etc.)
    }

    function endGame() {
        gameRunning = false;
        gameMessage.textContent = 'Game Over! You were caught by the administration!';
        gameMessage.classList.remove('hidden');
        // Optionally, show final score or a specific news message
    }

    // --- Game Loop (simplified) ---
    function gameLoop() {
        if (!gameRunning) return;

        // TODO: Move Ghosts (this is where AI for ghosts would go)
        // For now, let's make them randomly wander for demonstration
        ghosts.forEach(ghost => {
            const directions = [{dx: 0, dy: -1}, {dx: 0, dy: 1}, {dx: -1, dy: 0}, {dx: 1, dy: 0}];
            const randomDir = directions[Math.floor(Math.random() * directions.length)];
            let newX = ghost.x + randomDir.dx;
            let newY = ghost.y + randomDir.dy;

            // Basic boundary check (you'd check against maze walls here)
            if (newX >= 0 && newX < gridSize && newY >= 0 && newY < gridSize) {
                ghost.x = newX;
                ghost.y = newY;
                updateCharacterPosition(ghost.element, ghost.x, ghost.y);
            }
        });


        // TODO: Check for pellet consumption
        // TODO: Check for collision with ghosts
        ghosts.forEach(ghost => {
            if (studentPosition.x === ghost.x && studentPosition.y === ghost.y) {
                endGame();
            }
        });

        // This would run every X milliseconds for smooth animation and logic updates
        // requestAnimationFrame is better for animation, but setTimeout/setInterval for fixed logic updates
        setTimeout(gameLoop, 300); // Update every 300ms for ghosts
    }


    // --- Event Listeners ---
    startButton.addEventListener('click', () => {
        initializeGame();
        gameLoop(); // Start the game loop
    });

    document.addEventListener('keydown', (e) => {
        if (!gameRunning) return;

        let newX = studentPosition.x;
        let newY = studentPosition.y;

        switch (e.key) {
            case 'ArrowUp':
                newY--;
                break;
            case 'ArrowDown':
                newY++;
                break;
            case 'ArrowLeft':
                newX--;
                break;
            case 'ArrowRight':
                newX++;
                break;
        }

        // Basic boundary check (you would also check for maze walls here)
        if (newX >= 0 && newX < gridSize && newY >= 0 && newY < gridSize) {
            // TODO: Check if new position is a wall
            // If not a wall:
            studentPosition.x = newX;
            studentPosition.y = newY;
            updateCharacterPosition(studentPacman, studentPosition.x, studentPosition.y);

            // TODO: Check for pellet consumption at new position
            // if (isPellet(newX, newY)) {
            //     score++;
            //     scoreDisplay.textContent = score;
            //     removePellet(newX, newY);
            //     if (allPelletsEaten()) {
            //         // Win condition
            //     }
            // }
        }
    });

    // Initial positioning of characters
    updateCharacterPosition(studentPacman, studentPosition.x, studentPosition.y);
    ghosts.forEach(ghost => updateCharacterPosition(ghost.element, ghost.x, ghost.y));

    // Initial message on load
    gameMessage.textContent = 'Help the student navigate "Budget Cuts"!';
    gameMessage.classList.remove('hidden');
});