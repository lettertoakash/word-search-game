
/* ========================================
   1. GAME CONFIGURATION
======================================== */

let words = [];

const ROWS = 9;
const COLS = 9;

const wordList = document.getElementById("wordList");
const startButton = document.getElementById("startGame");
const gameGrid = document.getElementById("gameGrid");
const categorySelect = document.getElementById("category");
const wordCountSelect = document.getElementById("wordCount");
const wordHeading = document.getElementById("wordHeading");

const progressText = document.getElementById("progressText");

// Background music
const backgroundMusic = new Audio("audio/relaxing-piano.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.25;

let isSelecting = false;
let startCell = null;
let selectedCells = [];

let foundCells = new Set();
let foundWords = new Set();


/* ========================================
   2. EIGHT POSSIBLE DIRECTIONS
======================================== */

const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
];


/* ========================================
   3. RANDOM NUMBER
======================================== */

function randomNumber(max) {
    return Math.floor(Math.random() * max);
}


/* ========================================
   4. SHUFFLE ARRAY
======================================== */

function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = randomNumber(i + 1);

        [result[i], result[j]] =
            [result[j], result[i]];
    }

    return result;
}

/* ========================================
   4A. CATEGORY FALLBACK WORDS
======================================== */

const fallbackWords = {

    animals: [
        "TIGER", "LION", "HORSE", "ZEBRA",
        "SNAKE", "PANDA", "CAMEL", "MONKEY",
        "RABBIT", "SHEEP", "GOAT", "WHALE"
    ],

    fruits: [
        "APPLE", "MANGO", "GRAPE", "PEACH",
        "LEMON", "BANANA", "ORANGE", "CHERRY",
        "PAPAYA", "GUAVA", "PLUM", "MELON"
    ],

    vegetables: [
        "CARROT", "POTATO", "ONION", "TOMATO",
        "RADISH", "SPINACH", "PEPPER", "BEET",
        "PEAS", "CABBAGE", "PUMPKIN"
    ],

    technology: [
        "ROBOT", "LAPTOP", "MOBILE", "SCREEN",
        "SERVER", "MOUSE", "TABLET", "CHIP",
        "CODING"
    ],

    nature: [
        "RIVER", "OCEAN", "FOREST", "MOUNTAIN",
        "FLOWER", "PLANET", "CLOUD", "RAIN",
        "SUN", "TREE"
    ],

    sports: [
        "CRICKET", "HOCKEY", "TENNIS", "SOCCER",
        "BOXING", "GOLF", "RUGBY", "CHESS",
        "KABADDI", "BADMINTON"
    ]
};

/* ========================================
   4B. SELECT WORDS BY CATEGORY
======================================== */

function getWords(category, count) {

    let availableWords;

    if (category === "random") {
        availableWords = Object.values(fallbackWords).flat();
    } else {
        availableWords = fallbackWords[category];
    }

    return shuffle(availableWords).slice(0, count);
}


// Update word progress
function updateWordProgress() {
    progressText.textContent =
        `Words Found: ${foundWords.size} / ${words.length}`;
}

/* ========================================
   5. CHECK WORD PLACEMENT
======================================== */

function canPlaceWord(grid, word, row, col, direction) {

    const [rowStep, colStep] = direction;

    for (let i = 0; i < word.length; i++) {

        const newRow = row + i * rowStep;
        const newCol = col + i * colStep;

        if (
            newRow < 0 || newRow >= ROWS ||
            newCol < 0 || newCol >= COLS
        ) {
            return false;
        }

        const existingLetter = grid[newRow][newCol];

        if (
            existingLetter !== null &&
            existingLetter !== word[i]
        ) {
            return false;
        }
    }

    return true;
}


/* ========================================
   6. PLACE WORD IN GRID
======================================== */

function placeWord(grid, word) {

    const positions = [];

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            for (const direction of directions) {

                positions.push({
                    row,
                    col,
                    direction
                });
            }
        }
    }

    const shuffledPositions = shuffle(positions);

    for (const position of shuffledPositions) {

        const { row, col, direction } = position;

        if (canPlaceWord(grid, word, row, col, direction)) {

            const [rowStep, colStep] = direction;

            for (let i = 0; i < word.length; i++) {

                const newRow = row + i * rowStep;
                const newCol = col + i * colStep;

                grid[newRow][newCol] = word[i];
            }

            console.log(
                word + " placed at row " + row +
                ", column " + col
            );

            return true;
        }
    }

    return false;
}


/* ========================================
   7. VERIFY WORD IN GRID
======================================== */

function findWordInGrid(grid, word) {

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            for (const direction of directions) {

                const [rowStep, colStep] = direction;

                let found = true;

                for (let i = 0; i < word.length; i++) {

                    const newRow = row + i * rowStep;
                    const newCol = col + i * colStep;

                    if (
                        newRow < 0 || newRow >= ROWS ||
                        newCol < 0 || newCol >= COLS ||
                        grid[newRow][newCol] !== word[i]
                    ) {
                        found = false;
                        break;
                    }
                }

                if (found) {
                    return true;
                }
            }
        }
    }

    return false;
}


/* ========================================
   8. CLEAR TEMPORARY SELECTION
======================================== */

function clearSelection() {

    selectedCells.forEach(cell => {

        // Never remove permanent found highlighting
        if (!foundCells.has(cell)) {
            cell.classList.remove("selected");
        }

    });

    selectedCells = [];
}


/* ========================================
   9. GET CELLS IN A STRAIGHT LINE
======================================== */

function getCellsInLine(firstCell, lastCell) {

    const startRow = Number(firstCell.dataset.row);
    const startCol = Number(firstCell.dataset.col);

    const endRow = Number(lastCell.dataset.row);
    const endCol = Number(lastCell.dataset.col);

    const rowDiff = endRow - startRow;
    const colDiff = endCol - startCol;

    const rowStep = Math.sign(rowDiff);
    const colStep = Math.sign(colDiff);

    // Only horizontal, vertical and diagonal lines
    const isStraightLine =
        rowDiff === 0 ||
        colDiff === 0 ||
        Math.abs(rowDiff) === Math.abs(colDiff);

    if (!isStraightLine) {
        return [];
    }

    const length = Math.max(
        Math.abs(rowDiff),
        Math.abs(colDiff)
    ) + 1;

    const cells = [];

    for (let i = 0; i < length; i++) {

        const row = startRow + i * rowStep;
        const col = startCol + i * colStep;

        const cell = gameGrid.querySelector(
            `.cell[data-row="${row}"][data-col="${col}"]`
        );

        if (!cell) {
            return [];
        }

        cells.push(cell);
    }

    return cells;
}


/* ========================================
   10. UPDATE SELECTION PREVIEW
======================================== */

function updateSelection(lastCell) {

    if (!startCell || !lastCell) {
        return;
    }

    const newSelection = getCellsInLine(
        startCell,
        lastCell
    );

    // Remove previous temporary highlighting
    clearSelection();

    if (newSelection.length === 0) {
        return;
    }

    selectedCells = newSelection;

    selectedCells.forEach(cell => {
        if (!foundCells.has(cell)) {
            cell.classList.add("selected");
        }
    });
}


/* ========================================
   11. VALIDATE SELECTED WORD
======================================== */

function validateSelection() {

    if (selectedCells.length < 2) {
        clearSelection();
        return;
    }

    const selectedWord = selectedCells
        .map(cell => cell.textContent)
        .join("");

    const reversedWord = selectedWord
        .split("")
        .reverse()
        .join("");

    const matchedWord = words.find(word =>
        word === selectedWord ||
        word === reversedWord
    );

    if (
        matchedWord &&
        !foundWords.has(matchedWord)
    ) {

        // Remember the completed word
        foundWords.add(matchedWord);
        
        updateWordProgress();
        // Permanently highlight every cell
        selectedCells.forEach(cell => {

            foundCells.add(cell);

            cell.classList.remove("selected");
            cell.classList.add("found");

        });

        // Update word list
        const wordItem = wordList.querySelector(
            `li[data-word="${matchedWord}"]`
        );

        if (wordItem) {
            wordItem.classList.add("completed");
        }

        console.log("Word found: " + matchedWord);

        // Check game completion
        if (foundWords.size === words.length) {

            // Stop background music when the game is complete
            backgroundMusic.pause();
            backgroundMusic.currentTime = 0;

            setTimeout(() => {
                alert("Congratulations! You found all the words!");
            }, 100);
        }

    } else {

        console.log("Incorrect selection: " + selectedWord);

        clearSelection();
    }

    selectedCells = [];
    startCell = null;
}


/* ========================================
   12. START GAME
======================================== */

startButton.addEventListener("click", function() {

    // Start background music after the player's click
    backgroundMusic.play().catch(error => {
        console.log("Music playback failed:", error);
    });

    const category = categorySelect.value;
    const count = Number(wordCountSelect.value);

    words = getWords(category, count);

    wordHeading.textContent =
        `Find these ${words.length} words:`;
        
    // Reset previous game
    isSelecting = false;
    startCell = null;

    selectedCells = [];

    foundCells.clear();
    foundWords.clear();
    updateWordProgress();

    // Create empty grid
    const grid = Array.from(
        { length: ROWS },
        () => Array(COLS).fill(null)
    );

    // Place all hidden words
    for (const word of shuffle(words)) {

        const placed = placeWord(grid, word);

        if (!placed) {

            alert("Could not place " + word + ". Try again.");

            return;
        }
    }

    // Verify all words
    console.log("Word Search Verification:");

    for (const word of words) {

        const result = findWordInGrid(grid, word);

        console.log(
            word + ": " + (result ? "FOUND" : "NOT FOUND")
        );

        if (!result) {
            alert("Word verification failed: " + word);
            return;
        }
    }

    // Fill empty cells
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            if (grid[row][col] === null) {

                grid[row][col] =
                    letters[randomNumber(letters.length)];
            }
        }
    }

    // Display word list
    wordList.innerHTML = "";

    for (const word of words) {

        const item = document.createElement("li");

        item.textContent = word;
        item.dataset.word = word;

        wordList.appendChild(item);
    }

    // Display grid
    gameGrid.innerHTML = "";

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            const cell = document.createElement("div");

            cell.classList.add("cell");

            cell.textContent = grid[row][col];

            cell.dataset.row = row;
            cell.dataset.col = col;

            gameGrid.appendChild(cell);
        }
    }

    console.log("Game generated successfully!");

});


/* ========================================
   13. MOUSE AND TOUCH INTERACTION
======================================== */

/* ========================================
   13. MOUSE AND TOUCH INTERACTION
======================================== */

// Start selection
gameGrid.addEventListener("pointerdown", function(event) {

    const cell = event.target.closest(".cell");

    if (!cell) return;

    event.preventDefault();

    clearSelection();

    isSelecting = true;
    startCell = cell;

    updateSelection(cell);

});


// Continue selection anywhere on the page
document.addEventListener("pointermove", function(event) {

    if (!isSelecting) return;

    event.preventDefault();

    const elementUnderPointer = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    const cell = elementUnderPointer
        ? elementUnderPointer.closest(".cell")
        : null;

    if (cell && gameGrid.contains(cell)) {
        updateSelection(cell);
    }

});


// Finish selection
document.addEventListener("pointerup", function() {

    if (!isSelecting) return;

    isSelecting = false;

    validateSelection();

});


// Handle interrupted touch or pointer interaction
document.addEventListener("pointercancel", function() {

    if (!isSelecting) return;

    isSelecting = false;
    clearSelection();
    startCell = null;

});
