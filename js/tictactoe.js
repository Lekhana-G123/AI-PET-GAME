const XO_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

let board = Array(9).fill("");
let gameOver = false;
let onGameEnd = null;

function initTicTacToe(endCallback) {
  onGameEnd = endCallback;
  board = Array(9).fill("");
  gameOver = false;
  renderBoard();
  setXoStatus("You are X. Ellie is O. Your turn!");
}

function setXoStatus(text) {
  document.getElementById("xo-status").textContent = text;
}

function renderBoard() {
  const container = document.getElementById("xo-board");
  container.innerHTML = "";

  board.forEach((cell, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "xo-cell";
    btn.textContent = cell;
    btn.disabled = gameOver || cell !== "";
    btn.addEventListener("click", () => playerMove(index));
    container.appendChild(btn);
  });
}

function checkWinner(cells) {
  for (const [a, b, c] of XO_LINES) {
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return { winner: cells[a], line: [a, b, c] };
    }
  }
  if (cells.every(Boolean)) return { winner: "draw" };
  return null;
}

function playerMove(index) {
  if (gameOver || board[index]) return;

  board[index] = "X";
  const result = checkWinner(board);
  if (result) return finishGame(result);

  setXoStatus("Ellie is thinking...");
  setTimeout(() => elephantMove(), 400);
}

function elephantMove() {
  const move = pickElephantMove();
  if (move === -1) return;

  board[move] = "O";
  const result = checkWinner(board);
  if (result) return finishGame(result);

  setXoStatus("Your turn!");
  renderBoard();
}

function pickElephantMove() {
  const empty = board.map((v, i) => (v ? null : i)).filter((v) => v !== null);
  if (!empty.length) return -1;

  // Win if possible
  for (const i of empty) {
    const test = [...board];
    test[i] = "O";
    if (checkWinner(test)?.winner === "O") return i;
  }

  // Block player win
  for (const i of empty) {
    const test = [...board];
    test[i] = "X";
    if (checkWinner(test)?.winner === "X") return i;
  }

  // Center, corners, sides
  const priority = [4, 0, 2, 6, 8, 1, 3, 5, 7];
  for (const i of priority) {
    if (!board[i]) return i;
  }

  return empty[0];
}

function finishGame(result) {
  gameOver = true;
  renderBoard();

  if (result.winner === "draw") {
    setXoStatus("Draw!");
    highlightWin([]);
    onGameEnd?.("draw");
    return;
  }

  highlightWin(result.line);

  if (result.winner === "X") {
    setXoStatus("You win!");
    onGameEnd?.("player");
  } else {
    setXoStatus("Ellie wins!");
    onGameEnd?.("elephant");
  }
}

function highlightWin(cells) {
  const buttons = document.querySelectorAll(".xo-cell");
  cells.forEach((i) => buttons[i]?.classList.add("win"));
}
