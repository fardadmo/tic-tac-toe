export const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function createState() {
  return {
    board: Array(9).fill(null),
    current: 'X',
    gameOver: false,
    scores: { X: 0, O: 0, D: 0 },
    vsAI: false,
  };
}

export function resetRound(state) {
  state.board = Array(9).fill(null);
  state.current = 'X';
  state.gameOver = false;
}

export function checkResult(board) {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(Boolean)) return { winner: null, line: [] };
  return null;
}

export function applyMove(state, index) {
  if (state.gameOver || state.board[index]) return null;

  state.board[index] = state.current;
  const result = checkResult(state.board);

  if (result !== null) {
    state.gameOver = true;
    if (result.winner) {
      state.scores[result.winner]++;
    } else {
      state.scores.D++;
    }
    return result;
  }

  state.current = state.current === 'X' ? 'O' : 'X';
  return null;
}
