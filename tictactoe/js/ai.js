import { WINS } from './game.js';

function checkWinnerForBoard(board) {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

function minimax(board, isMax) {
  const winner = checkWinnerForBoard(board);
  if (winner === 'O') return 10;
  if (winner === 'X') return -10;
  if (board.every(Boolean)) return 0;

  if (isMax) {
    let best = -Infinity;
    board.forEach((v, i) => {
      if (!v) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, false));
        board[i] = null;
      }
    });
    return best;
  } else {
    let best = Infinity;
    board.forEach((v, i) => {
      if (!v) {
        board[i] = 'X';
        best = Math.min(best, minimax(board, true));
        board[i] = null;
      }
    });
    return best;
  }
}

export function getBestMove(board) {
  let best = -Infinity, move = -1;
  board.forEach((v, i) => {
    if (!v) {
      board[i] = 'O';
      const score = minimax(board, false);
      board[i] = null;
      if (score > best) { best = score; move = i; }
    }
  });
  return move;
}
