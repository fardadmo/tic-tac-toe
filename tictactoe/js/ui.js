import { createState, resetRound, applyMove } from './game.js';
import { getBestMove } from './ai.js';

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const modeBtnEl = document.getElementById('mode-btn');
const scoreEls = {
  X: document.getElementById('sx'),
  O: document.getElementById('so'),
  D: document.getElementById('sd'),
};

const state = createState();

function render() {
  cells.forEach((cell, i) => {
    cell.textContent = state.board[i] ?? '';
    cell.className = 'cell' + (state.board[i] ? ` ${state.board[i].toLowerCase()} taken` : '');
  });
  statusEl.textContent = state.gameOver ? statusEl.textContent : `${state.current}'s turn`;
  scoreEls.X.textContent = state.scores.X;
  scoreEls.O.textContent = state.scores.O;
  scoreEls.D.textContent = state.scores.D;
}

function handleResult(result) {
  if (!result) return;
  if (result.winner) {
    result.line.forEach(i => cells[i].classList.add('win'));
    statusEl.textContent = `${result.winner} wins!`;
  } else {
    statusEl.textContent = "It's a draw!";
  }
  scoreEls.X.textContent = state.scores.X;
  scoreEls.O.textContent = state.scores.O;
  scoreEls.D.textContent = state.scores.D;
}

function playerMove(index) {
  if (state.gameOver || state.board[index] || (state.vsAI && state.current === 'O')) return;
  const result = applyMove(state, index);
  render();
  handleResult(result);
  if (!state.gameOver && state.vsAI && state.current === 'O') {
    setTimeout(cpuMove, 320);
  }
}

function cpuMove() {
  const move = getBestMove(state.board);
  if (move === -1) return;
  const result = applyMove(state, move);
  render();
  handleResult(result);
}

function restartRound() {
  resetRound(state);
  render();
  statusEl.textContent = "X's turn";
}

cells.forEach(cell => {
  cell.addEventListener('click', () => playerMove(+cell.dataset.i));
});

document.getElementById('restart').addEventListener('click', restartRound);

modeBtnEl.addEventListener('click', () => {
  state.vsAI = !state.vsAI;
  modeBtnEl.textContent = state.vsAI ? 'vs Human' : 'vs CPU';
  restartRound();
});

render();
