// Game State
class HangmanGame {
    constructor() {
        this.wordTree = null;
        this.wordGraph = {};
        this.guessStack = [];
        this.currentWord = "";
        this.wrongGuesses = 0;
        this.attemptsLeft = 6;
        this.score = 0;
        this.clueShown = false;
        this.leaderboard = [];
        
        this.words = [
            { word: "apple", clue: "snowwhite fell in sweet lumber\n" },
            { word: "wizard", clue: "Casts spells\nLong beard, robe, and staff\nThink Gandalf or Dumbledore" },
            { word: "mango", clue: "Mirza Ghalib ko kia marghub tha\n" },
            { word: "zebra", clue: "donkey painted" },
            { word: "sherlock", clue: "Solves mysteries\nLives on Baker Street\nBrilliant detective skills" },
            { word: "batman", clue: "Fights crime at night\nWears a mask\nGotham city" },
            { word: "firewall", clue: "Security barrier\nBlocks threats\nNetwork protection" },
            { word: "portal", clue: "Dimensional gate\nMagic door\nTime travel" },
            { word: "hourglass", clue: "Timekeeper\nSand trickle\nAncient clock" },
            { word: "pinkpanthar", clue: "Cool and pink\nSneaky and clever cat\nSilent comedy star" },
            { word: "lemon", clue: "sour" },
            { word: "dragonfruit", clue: "Exotic pink fruit\nLooks like fire\nFrom cactus family" },
            { word: "kiwi", clue: "Fuzzy brown outside\nGreen inside\nShares name with a bird" },
            { word: "pomegranate", clue: "Many ruby seeds\nSymbol of prosperity\nDifficult to eat" },
            { word: "blockchain", clue: "Digital ledger\nDecentralized\nBitcoin technology" },
            { word: "algorithm", clue: "Step-by-step procedure\nUsed in computing\nLike a recipe for computers" },
            { word: "metaverse", clue: "Virtual reality world\nFuture internet\nFacebook's new name" },
            { word: "phoenix", clue: "Reborn from ashes\nFire bird\nMythical creature" },
            { word: "minotaur", clue: "Half man half bull\nLabyrinth dweller\nGreek mythology" },
            { word: "valkyrie", clue: "Chooses who dies in battle\nNorse mythology\nRides winged horses" },
            { word: "narwhal", clue: "Arctic whale\nUnicorn horn\nReal life sea unicorn" },
            { word: "axolotl", clue: "Mexican walking fish\nCan regenerate\nPink aquatic salamander" },
            { word: "quokka", clue: "World's happiest animal\nAustralian marsupial\nAlways smiling" },
            { word: "quantum", clue: "Smallest discrete unit\nPhysics theory\nSchrödinger's cat" },
            { word: "neutrino", clue: "Ghost particle\nAlmost massless\nPasses through matter" },
            { word: "photosynthesis", clue: "Plant energy process\nUses sunlight\nProduces oxygen" }
        ];

        this.currentWordData = null;
        this.gameEndedByWin = false;
        this.initializeGame();
    }

    initializeGame() {
        // Build word graph (relationships between words)
        const relationships = [
            ["mango", "apple"],
            ["mango", "dragonfruit"],
            ["mango", "lemon"],
            ["apple", "pomegranate"],
            ["apple", "lemon"],
            ["wizard", "portal"],
            ["wizard", "hourglass"],
            ["batman", "sherlock"],
            ["batman", "firewall"],
            ["sherlock", "wizard"],
            ["pinkpanthar", "batman"],
            ["wizard", "quantum"],
            ["portal", "metaverse"],
            ["sherlock", "algorithm"],
            ["blockchain", "phoenix"],
            ["minotaur", "zebra"],
            ["quokka", "narwhal"]
        ];

        // Initialize graph
        this.words.forEach(w => {
            this.wordGraph[w.word] = [];
        });

        // Add edges
        relationships.forEach(([u, v]) => {
            this.wordGraph[u].push(v);
            this.wordGraph[v].push(u);
        });

        this.loadLeaderboard();
    }

    selectRandomWord() {
        const randomIndex = Math.floor(Math.random() * this.words.length);
        this.currentWordData = this.words[randomIndex];
        this.currentWord = this.currentWordData.word.toLowerCase();
        this.clueShown = false;
        this.resetGameState();
    }

    resetGameState() {
        this.guessStack = [];
        this.wrongGuesses = 0;
        this.attemptsLeft = 6;
        this.score = 0;
        this.gameEndedByWin = false;
    }

    wasGuessed(letter) {
        return this.guessStack.some(g => g.toLowerCase() === letter.toLowerCase());
    }

    addGuess(letter) {
        if (!this.wasGuessed(letter)) {
            this.guessStack.push(letter.toUpperCase());
        }
    }

    makeGuess(letter) {
        letter = letter.toLowerCase();

        if (!this.isValidLetter(letter)) {
            return { success: false, message: "Invalid input! Please enter a letter (a-z)." };
        }

        if (this.wasGuessed(letter)) {
            return { success: false, message: "You already guessed that letter." };
        }

        this.addGuess(letter);

        if (!this.currentWord.includes(letter)) {
            this.wrongGuesses++;
            this.attemptsLeft--;
            this.score -= 1;
        } else {
            this.score += 2;
        }

        return { success: true, message: "Good guess!" };
    }

    isValidLetter(letter) {
        return /^[a-z]$/.test(letter);
    }

    isWordComplete() {
        for (let char of this.currentWord) {
            if (!this.wasGuessed(char)) {
                return false;
            }
        }
        return true;
    }

    getDisplayWord() {
        let display = "";
        for (let char of this.currentWord) {
            if (this.wasGuessed(char)) {
                display += char.toUpperCase() + " ";
            } else {
                display += "_ ";
            }
        }
        return display.trim();
    }

    getWrongGuesses() {
        let wrong = "";
        for (let guess of this.guessStack) {
            if (!this.currentWord.includes(guess.toLowerCase())) {
                wrong += guess + " ";
            }
        }
        return wrong.trim();
    }

    getClue() {
        return this.currentWordData.clue;
    }

    getRelatedWord() {
        const related = this.wordGraph[this.currentWord];
        if (!related || related.length === 0) {
            return null;
        }
        const randomIndex = Math.floor(Math.random() * related.length);
        const relatedWordName = related[randomIndex];
        return this.words.find(w => w.word === relatedWordName) || null;
    }

    playRelatedWord(relatedWordData) {
        this.currentWordData = relatedWordData;
        this.currentWord = relatedWordData.word.toLowerCase();
        this.guessStack = [];
        this.wrongGuesses = 0;
        this.attemptsLeft = 6;
        this.score += 5;
        this.clueShown = false;
    }

    isGameOver() {
        return this.attemptsLeft <= 0;
    }

    saveScore(playerName, score) {
        const scores = JSON.parse(localStorage.getItem("hangmanScores") || "[]");
        scores.push({ name: playerName, score: score });
        scores.sort((a, b) => b.score - a.score);
        localStorage.setItem("hangmanScores", JSON.stringify(scores));
        this.loadLeaderboard();
    }

    loadLeaderboard() {
        this.leaderboard = JSON.parse(localStorage.getItem("hangmanScores") || "[]");
        this.leaderboard.sort((a, b) => b.score - a.score);
    }

    getLeaderboard() {
        return this.leaderboard;
    }

    validateName(name) {
        return /^[a-zA-Z]+$/.test(name);
    }
}

// Global game instance
let game = new HangmanGame();

// UI Functions
function startGame() {
    game.selectRandomWord();
    hideAllScreens();
    document.getElementById("gameScreen").style.display = "block";
    updateGameDisplay();
}

function showLeaderboard() {
    game.loadLeaderboard();
    hideAllScreens();
    document.getElementById("leaderboardScreen").style.display = "block";
    renderLeaderboard();
}

function hideAllScreens() {
    document.getElementById("mainMenu").style.display = "none";
    document.getElementById("gameScreen").style.display = "none";
    document.getElementById("leaderboardScreen").style.display = "none";
    document.getElementById("endGameScreen").style.display = "none";
}

function backToMenu() {
    hideAllScreens();
    document.getElementById("mainMenu").style.display = "block";
}

function exitGame() {
    alert("Thanks for playing The Gallows!");
    // In a real application, you might close the window or navigate away
}

function renderLeaderboard() {
    const tbody = document.getElementById("leaderboardBody");
    tbody.innerHTML = "";

    if (game.leaderboard.length === 0) {
        tbody.innerHTML = "<tr><td colspan='3'>No players in leaderboard yet.</td></tr>";
        return;
    }

    game.leaderboard.forEach((entry, index) => {
        const row = `<tr>
            <td>${index + 1}</td>
            <td>${entry.name}</td>
            <td>${entry.score}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

function updateGameDisplay() {
    document.getElementById("wordDisplay").textContent = game.getDisplayWord();
    document.getElementById("wrongGuessesDisplay").textContent = game.getWrongGuesses() || "None";
    document.getElementById("scoreDisplay").textContent = game.score;
    document.getElementById("attemptsDisplay").textContent = game.attemptsLeft;
    document.getElementById("clueDisplay").textContent = "";
    document.getElementById("guessInput").value = "";
    
    // Update hangman drawing
    updateHangman(game.wrongGuesses);

    // Check for game over conditions
    if (game.isWordComplete()) {
        endGame(true);
    } else if (game.isGameOver()) {
        endGame(false);
    }
}

function updateHangman(wrongCount) {
    const parts = ["head", "body", "leftArm", "rightArm", "leftLeg", "rightLeg"];
    parts.forEach((part, index) => {
        if (index < wrongCount) {
            document.getElementById(part).style.display = "inline";
        } else {
            document.getElementById(part).style.display = "none";
        }
    });
}

function showClue() {
    if (!game.clueShown) {
        document.getElementById("clueDisplay").textContent = game.getClue();
        game.clueShown = true;
    }
}

function makeGuess() {
    const input = document.getElementById("guessInput");
    const letter = input.value.trim();

    if (!letter) {
        alert("Please enter a letter!");
        return;
    }

    const result = game.makeGuess(letter);
    if (!result.success) {
        alert(result.message);
    }

    updateGameDisplay();
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        makeGuess();
    }
}

function endGame(won) {
    hideAllScreens();
    document.getElementById("endGameScreen").style.display = "block";

    const endGameTitle = document.getElementById("endGameTitle");
    const endGameMessage = document.getElementById("endGameMessage");
    const finalWord = document.getElementById("finalWord");
    const finalScore = document.getElementById("finalScore");

    finalScore.textContent = game.score;
    finalWord.textContent = game.currentWord.toUpperCase();

    if (won) {
        endGameTitle.textContent = "🎉 Congratulations! 🎉";
        endGameMessage.textContent = `You guessed the word: ${game.currentWord.toUpperCase()}`;
        game.gameEndedByWin = true;

        // Show related word option
        const relatedWord = game.getRelatedWord();
        if (relatedWord) {
            document.getElementById("relatedWordSection").style.display = "block";
            document.getElementById("relatedWordMessage").textContent = "Do you want a related word of the guessed word?";
            document.getElementById("nameInput").style.display = "none";
        } else {
            document.getElementById("relatedWordSection").style.display = "none";
            document.getElementById("nameInput").style.display = "block";
        }
    } else {
        endGameTitle.textContent = "💀 Game Over! 💀";
        endGameMessage.textContent = `The correct word was: ${game.currentWord.toUpperCase()}`;
        document.getElementById("relatedWordSection").style.display = "none";
    }

    document.getElementById("playerNameInput").value = "";
    document.getElementById("playerNameInput").focus();
}

function submitScore() {
    const playerName = document.getElementById("playerNameInput").value.trim();

    if (!playerName) {
        alert("Please enter your name!");
        return;
    }

    if (!game.validateName(playerName)) {
        alert("Invalid name! It should only contain letters.");
        return;
    }

    game.saveScore(playerName, game.score);
    alert(`Score saved! ${playerName} scored ${game.score} points.`);
    goToMenu();
}

function playRelatedWord() {
    const relatedWord = game.getRelatedWord();
    if (relatedWord) {
        game.playRelatedWord(relatedWord);
        hideAllScreens();
        document.getElementById("gameScreen").style.display = "block";
        updateGameDisplay();
    } else {
        alert("No related word found!");
    }
}

function goToMenu() {
    hideAllScreens();
    document.getElementById("mainMenu").style.display = "block";
}

// Initialize on page load
window.addEventListener("load", function() {
    game = new HangmanGame();
});
