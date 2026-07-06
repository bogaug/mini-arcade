/* Simon Says. The board flashes a growing sequence of colored pads and
   the player has to repeat it in the same order. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>Round: <b id="round">0</b></span><span id="status">Press Start</span></div>
    <div id="board" class="grid-board" style="grid-template-columns: repeat(2, 120px);"></div>
    <div class="mt-3"><button id="start" class="btn btn-primary btn-sm">Start</button></div>`;

const PADS = [
    { base: "#a12a3a", lit: "#ff6b81" },
    { base: "#1f5c2e", lit: "#69db7c" },
    { base: "#8a6d1a", lit: "#ffd43b" },
    { base: "#2f3a8a", lit: "#7f8cff" },
];

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
let sequence = [], inputIndex = 0, accepting = false;

const sleep = ms => new Promise(r => setTimeout(r, ms));

function buildBoard() {
    boardEl.innerHTML = "";
    PADS.forEach((p, i) => {
        const b = document.createElement("button");
        b.style.width = "120px";
        b.style.height = "120px";
        b.style.background = p.base;
        b.onclick = () => press(i);
        boardEl.appendChild(b);
    });
}

async function flash(i, ms = 420) {
    const b = boardEl.children[i];
    b.style.background = PADS[i].lit;
    await sleep(ms);
    b.style.background = PADS[i].base;
    await sleep(140);
}

async function nextRound() {
    accepting = false;
    sequence.push(Math.floor(Math.random() * 4));
    document.getElementById("round").textContent = sequence.length;
    statusEl.textContent = "Watch";
    await sleep(500);
    for (const i of sequence) await flash(i);
    statusEl.textContent = "Your turn";
    inputIndex = 0;
    accepting = true;
}

async function press(i) {
    if (!accepting) return;
    await flash(i, 180);
    if (i !== sequence[inputIndex]) {
        accepting = false;
        statusEl.textContent = "Wrong. You reached round " + sequence.length;
        sequence = [];
        return;
    }
    inputIndex++;
    if (inputIndex === sequence.length) nextRound();
}

document.getElementById("start").onclick = () => {
    sequence = [];
    nextRound();
};

buildBoard();
