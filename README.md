# Tic Tac Toe

A browser-based Tic Tac Toe game built with vanilla HTML, CSS, and JavaScript. Play against a friend locally or go head-to-head against a CPU opponent powered by the Minimax algorithm — it won't go easy on you.

## Features

- Two-player local mode
- Single-player mode vs an unbeatable AI (Minimax)
- Score tracking across rounds
- Clean, minimal UI

## Getting Started

### Clone the repo

```bash
git clone https://github.com/fardadmo/tic-tac-toe.git
cd tic-tac-toe
```

### Run it

No build step or dependencies needed. Just open `index.html` in your browser:

```bash
open index.html
```

Or serve it locally if your browser blocks ES modules from the filesystem:

```bash
python3 -m http.server 8080
```

Then go to `http://localhost:8080`.

## How to Play

- Click any cell to place your mark
- Toggle between **2-player** and **vs CPU** modes using the button below the board
- Hit **Restart** to reset the current round (scores are kept)

## Tech

- Vanilla JS with ES modules
- No frameworks, no dependencies
- Minimax algorithm for the AI
