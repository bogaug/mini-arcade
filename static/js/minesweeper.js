/* Minesweeper. A nine by nine board with ten mines. Left click reveals
   a cell, right click toggles a flag. Empty regions flood open. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>Mines: <b>10</b></span><span id="status">Good luck</span></div>
    <div id="board" class="grid-board" style="grid-template-columns: repeat(9, 40px);"></div>
    <div class="mt-3"><button id="restart" class="btn btn-primary btn-sm">Restart</button></div>`;

const SIZE = 9, MINES = 10;
const NUM_COLORS = ["", "#7f8cff", "#69db7c", "#ff6b81", "#ffa94d", "#ffd43b", "#e599f7", "#fff", "#aaa"];

let cells, over, firstClick;
const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

function reset() {
    cells = Array.from({ length: SIZE * SIZE }, () => ({
        mine: false, open: false, flag: false, count: 0,
    }));
    over = false;
    firstClick = true;
    statusEl.textContent = "Good luck";
    render();
}

function neighbors(i) {
    const r = Math.floor(i / SIZE), c = i % SIZE, out = [];
    for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push(nr * SIZE + nc);
        }
    return out;
}

function placeMines(safe) {
    // Mines are placed after the first click so it is never a mine.
    let placed = 0;
    while (placed < MINES) {
        const i = Math.floor(Math.random() * cells.length);
        if (i === safe || cells[i].mine) continue;
        cells[i].mine = true;
        placed++;
    }
    cells.forEach((cell, i) => {
        cell.count = neighbors(i).filter(n => cells[n].mine).length;
    });
}

function reveal(i) {
    const cell = cells[i];
    if (cell.open || cell.flag) return;
    cell.open = true;
    if (cell.mine) {
        over = true;
        statusEl.textContent = "Boom, you hit a mine";
        cells.forEach(c => { if (c.mine) c.open = true; });
        return;
    }
    // Flood fill for cells with no adjacent mines.
    if (cell.count === 0) neighbors(i).forEach(reveal);
}

function checkWin() {
    if (cells.every(c => c.mine || c.open)) {
        over = true;
        statusEl.textContent = "You cleared the field";
    }
}

function render() {
    boardEl.innerHTML = "";
    cells.forEach((cell, i) => {
        const b = document.createElement("button");
        b.style.width = "40px";
        b.style.height = "40px";
        if (cell.open) {
            b.style.background = cell.mine ? "#a12a3a" : "#2a3158";
            b.textContent = cell.mine ? "M" : (cell.count || "");
            b.style.color = NUM_COLORS[cell.count] || "#fff";
        } else if (cell.flag) {
            b.textContent = "F";
            b.style.color = "#ff6b81";
        }
        b.onclick = () => {
            if (over) return;
            if (firstClick) { placeMines(i); firstClick = false; }
            reveal(i);
            checkWin();
            render();
        };
        b.oncontextmenu = e => {
            e.preventDefault();
            if (over || cell.open) return;
            cell.flag = !cell.flag;
            render();
        };
        boardEl.appendChild(b);
    });
}

document.getElementById("restart").onclick = reset;
reset();
