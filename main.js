let cells = document.querySelectorAll('.cell');
let statusCheck = document.getElementById('status_check');
let resetBtn = document.getElementById('reset_btn');

const winConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let options = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let running = false;

initializeGame();
function initializeGame() {
  cells.forEach((cell) => {
    cell.addEventListener('click', cellClicked);
  });
  resetBtn.addEventListener('click', resetGame);
  statusCheck.textContent = `${currentPlayer}'s turn`;
  running = true;
}
function cellClicked() {
  const cellIndex = this.getAttribute('cellIndex');
  if (options[cellIndex] != '' || !running) return;
  updateCell(this, cellIndex);
  winConditionCheck();
}
function updateCell(cell, index) {
  options[index] = currentPlayer;
  cell.textContent = currentPlayer;
}
function playerChange() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusCheck.textContent = `${currentPlayer}'s turn`;
}
function winConditionCheck() {
  let roundWon = false;

  for (let i = 0; i < winConditions.length; i++) {
    const condition = winConditions[i];
    const a = options[condition[0]];
    const b = options[condition[1]];
    const c = options[condition[2]];

    if (a == '' || b == '' || c == '') continue;
    if (a == b && b == c) {
      roundWon = true;
      break;
    }
  }
  if (roundWon) {
    statusCheck.textContent = `${currentPlayer} Wins 🏆!`;
    running = false;
  } else if (!options.includes('')) {
    statusCheck.textContent = `Match Draw `;
    running = false;
  } else {
    playerChange();
  }
}
function resetGame() {
  currentPlayer = 'X';
  options = ['', '', '', '', '', '', '', '', ''];
  statusCheck.textContent = `${currentPlayer}'s turn`;
  cells.forEach((cell) => (cell.textContent = ''));
  running = true;
}
