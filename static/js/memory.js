/* Memory Match. Sixteen cards, eight pairs of letters. Flip two cards
   per turn and find every pair in as few moves as possible. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>Moves: <b id="moves">0</b></span><span>Pairs: <b id="pairs">0</b> / 8</span></div>
    <div id="board" class="grid-board" style="grid-template-columns: repeat(4, 80px);"></div>
    <div class="mt-3"><button id="restart" class="btn btn-primary btn-sm">Restart</button></div>`;

const SYMBOLS = ["A", "B", "C", "D", "E", "F", "G", "H"];
let deck, flipped, matched, moves, lock;

const boardEl = document.getElementById("board");

function reset() {
    // Duplicate the symbols and shuffle them with Fisher Yates.
    deck = [...SYMBOLS, ...SYMBOLS];
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    flipped = [];
    matched = new Set();
    moves = 0;
    lock = false;
    sync();
    render();
}

function sync() {
    document.getElementById("moves").textContent = moves;
    document.getElementById("pairs").textContent = matched.size / 2;
}

function render() {
    boardEl.innerHTML = "";
    deck.forEach((sym, i) => {
        const b = document.createElement("button");
        b.style.width = "80px";
        b.style.height = "80px";
        b.style.fontSize = "1.6rem";
        const isUp = flipped.includes(i) || matched.has(i);
        b.textContent = isUp ? sym : "?";
        b.style.background = matched.has(i) ? "#2e7d32" : (isUp ? "#4f5dff" : "#191f3d");
        b.onclick = () => flip(i);
        boardEl.appendChild(b);
    });
}

function flip(i) {
    if (lock || flipped.includes(i) || matched.has(i)) return;
    flipped.push(i);
    render();
    if (flipped.length < 2) return;

    moves++;
    const [a, b] = flipped;
    if (deck[a] === deck[b]) {
        matched.add(a);
        matched.add(b);
        flipped = [];
        sync();
        render();
        if (matched.size === deck.length) {
            setTimeout(() => alert("You found every pair in " + moves + " moves"), 100);
        }
    } else {
        // Show the mismatch briefly before flipping back.
        lock = true;
        sync();
        setTimeout(() => {
            flipped = [];
            lock = false;
            render();
        }, 700);
    }
}

document.getElementById("restart").onclick = reset;
reset();
