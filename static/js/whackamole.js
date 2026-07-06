/* Whack a Mole. A mole pops up in a random hole, click it before it
   hides again. The round lasts thirty seconds. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>Score: <b id="score">0</b></span><span>Time: <b id="time">30</b>s</span></div>
    <div id="board" class="grid-board" style="grid-template-columns: repeat(3, 100px);"></div>
    <div class="mt-3"><button id="start" class="btn btn-primary btn-sm">Start</button></div>`;

const boardEl = document.getElementById("board");
let score, time, moleIndex, moleTimer, clockTimer, playing = false;

function buildBoard() {
    boardEl.innerHTML = "";
    for (let i = 0; i < 9; i++) {
        const b = document.createElement("button");
        b.style.width = "100px";
        b.style.height = "100px";
        b.style.fontSize = "2rem";
        b.onclick = () => {
            if (playing && i === moleIndex) {
                score++;
                document.getElementById("score").textContent = score;
                nextMole();
            }
        };
        boardEl.appendChild(b);
    }
}

function nextMole() {
    // Pick a new hole different from the current one.
    let next;
    do { next = Math.floor(Math.random() * 9); } while (next === moleIndex);
    moleIndex = next;
    [...boardEl.children].forEach((b, i) => {
        b.textContent = i === moleIndex ? "MOLE" : "";
        b.style.background = i === moleIndex ? "#69db7c" : "#191f3d";
        b.style.color = "#10142a";
        b.style.fontSize = "0.9rem";
        b.style.fontWeight = "800";
    });
    clearTimeout(moleTimer);
    moleTimer = setTimeout(nextMole, 800);
}

function start() {
    score = 0;
    time = 30;
    playing = true;
    moleIndex = -1;
    document.getElementById("score").textContent = 0;
    document.getElementById("time").textContent = time;
    nextMole();
    clearInterval(clockTimer);
    clockTimer = setInterval(() => {
        time--;
        document.getElementById("time").textContent = time;
        if (time <= 0) stop();
    }, 1000);
}

function stop() {
    playing = false;
    clearInterval(clockTimer);
    clearTimeout(moleTimer);
    [...boardEl.children].forEach(b => { b.textContent = ""; b.style.background = "#191f3d"; });
    alert("Time is up. Final score: " + score);
}

document.getElementById("start").onclick = start;
buildBoard();
