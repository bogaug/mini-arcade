/* Snake. Classic grid based snake controlled with the arrow keys. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>Score: <b id="score">0</b></span><span>Best: <b id="best">0</b></span></div>
    <canvas id="cv" width="400" height="400"></canvas>
    <div class="mt-2"><button id="restart" class="btn btn-primary btn-sm">Restart</button></div>`;

const cv = document.getElementById("cv");
const ctx = cv.getContext("2d");
const CELL = 20, COLS = cv.width / CELL, ROWS = cv.height / CELL;

let snake, dir, nextDir, food, score = 0, best = 0, dead, timer;

function reset() {
    snake = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
    dir = { x: 1, y: 0 };
    nextDir = dir;
    score = 0;
    dead = false;
    placeFood();
    sync();
    clearInterval(timer);
    timer = setInterval(tick, 110);
}

function placeFood() {
    // Keep picking random cells until one is not occupied by the snake.
    do {
        food = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    } while (snake.some(s => s.x === food.x && s.y === food.y));
}

function tick() {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    // Collision with walls or with the snake body ends the game.
    if (head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS ||
        snake.some(s => s.x === head.x && s.y === head.y)) {
        dead = true;
        clearInterval(timer);
        draw();
        return;
    }

    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
        score++;
        best = Math.max(best, score);
        sync();
        placeFood();
    } else {
        snake.pop();
    }
    draw();
}

function sync() {
    document.getElementById("score").textContent = score;
    document.getElementById("best").textContent = best;
}

function draw() {
    ctx.fillStyle = "#10142a";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#ff6b81";
    ctx.fillRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);
    snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? "#ffffff" : "#7f8cff";
        ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
    });
    if (dead) {
        ctx.fillStyle = "rgba(0,0,0,.6)";
        ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 24px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Game over", cv.width / 2, cv.height / 2);
    }
}

document.addEventListener("keydown", e => {
    const map = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
    };
    const d = map[e.key];
    if (!d) return;
    e.preventDefault();
    // Forbid a direct reversal into the snake's own neck.
    if (d.x !== -dir.x || d.y !== -dir.y) nextDir = d;
});

document.getElementById("restart").onclick = reset;
reset();
