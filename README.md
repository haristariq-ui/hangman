# The Gallows - Hangman Game Frontend

A web-based frontend for the Hangman game that mirrors the functionality of the C backend (`dsaharis.c`).

## Features

### Core Game Features (Aligned with Backend)

1. **Word Selection & BST Mirroring**
   - Backend: Uses Binary Search Tree (BST) to store words with clues
   - Frontend: JavaScript array simulating BST structure
   - Same 26 words with identical clues

2. **Hangman Drawing**
   - Backend: 6-stage ASCII hangman display
   - Frontend: SVG-based hangman with 6 progressive stages

3. **Guess Stack (Last-In-First-Out)**
   - Backend: Stack data structure for tracking guessed letters
   - Frontend: JavaScript array (guessStack) acting as a stack
   - Tracks letter history and prevents duplicate guesses

4. **Word Graph (Relationships)**
   - Backend: Graph structure showing word relationships
   - Frontend: JavaScript object maintaining adjacency list
   - 17 word relationships preserved from backend
   - Related words accessible after winning

5. **Score System**
   - Backend: +2 for correct guess, -1 for wrong guess
   - Frontend: Identical scoring logic
   - Starting score: 0
   - Bonus: +5 for playing related word

6. **Attempts Tracking**
   - Backend: 6 attempts total
   - Frontend: Same 6-attempt limit
   - Decrements on wrong guesses

7. **Clue System**
   - Backend: Displays clue on user request
   - Frontend: Same clue display functionality
   - Clues shown only once per game

8. **Leaderboard & Persistence**
   - Backend: Saves to `leaderboard.txt` file using linked list
   - Frontend: Saves to browser's localStorage as JSON
   - Scores sorted in descending order
   - Player names validated (letters only)

## File Structure

```
hangman/
├── index.html          # Main HTML structure
├── styles.css          # Styling and layout
├── game.js            # Game logic and state management
├── dsaharis.c         # Original C backend
└── README.md          # This file
```

## Backend to Frontend Mapping

### Data Structures

| Backend (C) | Frontend (JavaScript) | Purpose |
|---|---|---|
| struct wordnode (BST) | words array | Store words and clues |
| struct nodeforgraph (Graph) | wordGraph object | Word relationships |
| struct GuessStack (Stack) | guessStack array | Track guessed letters |
| struct node (Linked List) | leaderboard array | Store scores |
| File I/O | localStorage | Persistence |

### Game States

| Backend State | Frontend State | Implementation |
|---|---|---|
| Menu screen | mainMenu div | Display options |
| Game screen | gameScreen div | Active gameplay |
| Leaderboard | leaderboardScreen div | Display scores |
| End game | endGameScreen div | Game over/win state |

### Functions Alignment

| Backend Function | Frontend Equivalent | Behavior |
|---|---|---|
| `loadgame()` | `selectRandomWord()` | Initialize game |
| `displayGame()` | `updateGameDisplay()` | Render game state |
| `drawHangman(int wrong)` | `updateHangman(wrongCount)` | Display hangman |
| `addGuess()` / `wasGuessed()` | Stack operations in HangmanGame | Manage guesses |
| `display_clue()` | `showClue()` | Show word clue |
| `saveScore()` | `saveScore(name, score)` | Persist score |
| `display_leaderboardvianode()` | `renderLeaderboard()` | Show leaderboard |
| `getrelatedword()` | `getRelatedWord()` | Get related word |
| `validate_name()` | `validateName()` | Validate player name |

## Game Flow

```
Start Game
    ↓
Select Random Word
    ↓
Display Game Screen
    ↓
Player Input (Guess Letter)
    ↓
Validate & Update Score
    ↓
Check Win/Loss
    ↓
    ├─ Win → Offer Related Word → Yes/No
    │             ├─ Yes → New Game
    │             └─ No → Save Score
    │
    └─ Loss → Save Score
    ↓
Display Leaderboard
    ↓
Return to Menu
```

## How to Use

### Running the Frontend

1. Open `index.html` in a modern web browser
2. Click "START GAME" to begin playing
3. Enter letters to guess the word
4. Use "Get Clue" button for hints
5. Win by guessing all letters
6. After winning, choose to play a related word or submit score

### Key Differences from C Backend

1. **Graphics**: SVG hangman instead of ASCII art
2. **Persistence**: Browser localStorage instead of file system
3. **Input**: Web form instead of command-line input
4. **Responsiveness**: Mobile-friendly responsive design
5. **Real-time Feedback**: Instant visual feedback vs. console output

## Technical Details

### Browser Storage
- Uses localStorage to persist leaderboard data
- Data stored as JSON string
- Survives browser sessions until cleared

### Validation
- Letter input validated as a-z only
- Name input validated for alphabetic characters only
- Prevents duplicate guesses
- Prevents invalid game states

### Word Selection Algorithm
- Random selection from 26-word pool
- Same word pool as C backend
- Related words determined by graph structure

## Installation & Setup

No installation required. Simply:
1. Place `index.html`, `styles.css`, and `game.js` in the same directory
2. Open `index.html` in any modern web browser
3. Play!

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- The frontend uses localStorage for persistence (browser-based)
- The C backend uses file I/O for leaderboard persistence
- Both maintain the same game logic and scoring system
- Both support the same 26-word pool with identical clues
- Both implement graph-based word relationships identically

## Future Enhancements

- Backend API integration for cloud-based leaderboard
- Multiplayer support
- Difficulty levels
- Custom word lists
- Sound effects and animations
- Theme switching
