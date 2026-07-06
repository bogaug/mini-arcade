/* 2048. Slide the tiles with the arrow keys, equal tiles merge and the
   goal is to build the 2048 tile. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>Score: <b id="score">0</b></span></div>
    <div id="board" class="grid-board" style="grid-template-columns: repeat(4, 84px);"></div>
    <div class="mt-3"><button id="restart" class="btn btn-primary btn-sm">Restart</button></div>`;

const COLORS = {
    2: "#3b4470", 4: "#47548c", 8: "#5a68b3", 16: "#7f8cff",
    32: "#ffa94d", 64: "#ff922b", 128: "#ffd43b", 256: "#fcc419",
    512: "#69db7c", 1024: "#40c057", 2048: "#ff6b81",
};

let grid, score;
const boardEl = document.getElementById("board");

function reset() {
    grid = Array.from({ length: 4 }, () => Array(4).fill(0));
    score = 0;
    addTile();
    addTile();
    render();
}

function addTile() {
    const empty = [];
    grid.forEach((row, r) => row.forEach((v, c) => { if (!v) empty.push([r, c]); }));
    if (!empty.length) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    grid[r][c] = Math.random() < 0.9 ? 2 : 4;
}

/* Compress and merge a single row towards the left.
   Returns the new row and whether anything changed. */
function slideRow(row) {
    const vals = row.filter(v => v);
    for (let i = 0; i < vals.length - 1; i++) {
        if (vals[i] === vals[i + 1]) {
            vals[i] *= 2;
            score += vals[i];
            vals.splice(i + 1, 1);
        }
    }
    while (vals.length < 4) vals.push(0);
    return vals;
}

function move(dir) {
    // Every direction is reduced to a left slide via rotations.
    const before = JSON.stringify(grid);
    for (let n = 0; n < dir; n++) grid = rotate(grid);
    grid = grid.map(slideRow);
    for (let n = 0; n < (4 - dir) % 4; n++) grid = rotate(grid);
    if (JSON.stringify(grid) !== before) {
        addTile();
        render();
    }
}

function rotate(g) {
    // Rotate the grid ninety degrees counterclockwise.
    return g[0].map((_, c) => g.map(row => row[3 - c]));
}

function render() {
    document.getElementById("score").textContent = score;
    boardEl.innerHTML = "";
    grid.flat().forEach(v => {
        const d = document.createElement("div");
        d.className = "cell";
        d.style.width = "84px";
        d.style.height = "84px";
        d.style.fontSize = v >= 1024 ? "1.2rem" : "1.6rem";
        d.style.background = v ? (COLORS[v] || "#ff6b81") : "#191f3d";
        d.textContent = v || "";
        boardEl.appendChild(d);
    });
}

document.addEventListener("keydown", e => {
    const map = { ArrowLeft: 0, ArrowUp: 1, ArrowRight: 2, ArrowDown: 3 };
    if (!(e.key in map)) return;
    e.preventDefault();
    move(map[e.key]);
});

document.getElementById("restart").onclick = reset;
reset();
