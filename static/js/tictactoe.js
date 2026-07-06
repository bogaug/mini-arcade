/* Tic Tac Toe against a simple computer opponent. The computer first
   tries to win, then tries to block the player, otherwise it picks a
   random free cell. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span id="status">Your turn, you are X</span></div>
    <div id="board" class="grid-board" style="grid-template-columns: repeat(3, 90px);"></div>
    <div class="mt-3"><button id="restart" class="btn btn-primary btn-sm">Restart</button></div>`;

const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];

let cells, over;
const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

function reset() {
    cells = Array(9).fill(null);
    over = false;
    statusEl.textContent = "Your turn, you are X";
    render();
}

function render() {
    boardEl.innerHTML = "";
    cells.forEach((v, i) => {
        const b = document.createElement("button");
        b.style.width = "90px";
        b.style.height = "90px";
        b.style.fontSize = "2rem";
        b.textContent = v || "";
        b.onclick = () => playerMove(i);
        boardEl.appendChild(b);
    });
}

function winner(mark) {
    return LINES.some(l => l.every(i => cells[i] === mark));
}

function freeCells() {
    return cells.map((v, i) => v ? null : i).filter(i => i !== null);
}

function playerMove(i) {
    if (over || cells[i]) return;
    cells[i] = "X";
    render();
    if (checkEnd("X", "You win")) return;
    cpuMove();
}

function cpuMove() {
    // Try to complete a line for O, then to block X, else random.
    const pick = tryLine("O") ?? tryLine("X") ?? freeCells()[Math.floor(Math.random() * freeCells().length)];
    cells[pick] = "O";
    render();
    checkEnd("O", "The computer wins");
}

function tryLine(mark) {
    for (const l of LINES) {
        const vals = l.map(i => cells[i]);
        if (vals.filter(v => v === mark).length === 2 && vals.includes(null)) {
            return l[vals.indexOf(null)];
        }
    }
    return null;
}

function checkEnd(mark, message) {
    if (winner(mark)) {
        statusEl.textContent = message;
        over = true;
        return true;
    }
    if (freeCells().length === 0) {
        statusEl.textContent = "Draw";
        over = true;
        return true;
    }
    return false;
}

document.getElementById("restart").onclick = reset;
reset();
