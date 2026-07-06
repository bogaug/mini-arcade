/* Breakout. Bounce the ball with the paddle and clear every brick.
   Three lives, mouse controlled paddle. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>Score: <b id="score">0</b></span><span>Lives: <b id="lives">3</b></span></div>
    <canvas id="cv" width="560" height="400"></canvas>
    <div class="mt-2"><button id="restart" class="btn btn-primary btn-sm">Restart</button></div>`;

const cv = document.getElementById("cv");
const ctx = cv.getContext("2d");
const W = cv.width, H = cv.height;
const ROWS = 5, COLS = 8, BW = 62, BH = 18, TOP = 50, GAP = 6;
const COLORS = ["#ff6b81", "#ffa94d", "#ffd43b", "#69db7c", "#7f8cff"];

let paddle, ball, bricks, score, lives, running;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function reset() {
    paddle = { w: 90, h: 12, x: W / 2 - 45 };
    ball = { x: W / 2, y: H - 60, vx: 4, vy: -4, r: 7 };
    bricks = [];
    for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++)
            bricks.push({ x: 8 + c * (BW + GAP), y: TOP + r * (BH + GAP), alive: true, color: COLORS[r] });
    score = 0;
    lives = 3;
    running = true;
    sync();
}

function sync() {
    document.getElementById("score").textContent = score;
    document.getElementById("lives").textContent = lives;
}

function update() {
    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.x < ball.r || ball.x > W - ball.r) ball.vx *= -1;
    if (ball.y < ball.r) ball.vy *= -1;

    // Paddle bounce, the hit position bends the trajectory.
    if (ball.vy > 0 && ball.y + ball.r >= H - 24 && ball.y + ball.r <= H - 24 + paddle.h &&
        ball.x > paddle.x && ball.x < paddle.x + paddle.w) {
        ball.vy = -Math.abs(ball.vy);
        ball.vx = ((ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2)) * 5;
    }

    // Brick collisions, one brick per frame is enough here.
    for (const b of bricks) {
        if (!b.alive) continue;
        if (ball.x > b.x && ball.x < b.x + BW && ball.y - ball.r < b.y + BH && ball.y + ball.r > b.y) {
            b.alive = false;
            ball.vy *= -1;
            score += 10;
            sync();
            break;
        }
    }

    if (bricks.every(b => !b.alive)) running = false;

    if (ball.y > H + ball.r) {
        lives--;
        sync();
        if (lives <= 0) {
            running = false;
        } else {
            ball = { x: W / 2, y: H - 60, vx: 4, vy: -4, r: 7 };
        }
    }
}

function draw() {
    ctx.fillStyle = "#10142a";
    ctx.fillRect(0, 0, W, H);
    bricks.forEach(b => {
        if (!b.alive) return;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, BW, BH);
    });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(paddle.x, H - 24, paddle.w, paddle.h);
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();
    if (!running) {
        ctx.fillStyle = "rgba(0,0,0,.6)";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 24px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(lives <= 0 ? "Game over" : "You cleared the board", W / 2, H / 2);
    }
}

function loop() {
    if (running) update();
    draw();
    requestAnimationFrame(loop);
}

cv.addEventListener("mousemove", e => {
    const r = cv.getBoundingClientRect();
    paddle.x = clamp((e.clientX - r.left) * (W / r.width) - paddle.w / 2, 0, W - paddle.w);
});
document.getElementById("restart").onclick = reset;

reset();
loop();
