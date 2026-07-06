/* Pong 2D. The player controls the left paddle with mouse or W/S keys,
   the computer controls the right paddle. First implementation of the
   arcade, kept simple on purpose. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>You: <b id="pScore">0</b></span><span>CPU: <b id="cScore">0</b></span></div>
    <canvas id="cv" width="640" height="400"></canvas>
    <div class="mt-2">
        <button id="start" class="btn btn-primary btn-sm">Start / Pause</button>
        <button id="reset" class="btn btn-outline-light btn-sm">Reset</button>
    </div>`;

const cv = document.getElementById("cv");
const ctx = cv.getContext("2d");
const W = cv.width, H = cv.height;
const PW = 12, PH = 78, R = 8;

let running = false;
const keys = {};
const player = { x: 18, y: H / 2 - PH / 2, score: 0 };
const cpu = { x: W - 18 - PW, y: H / 2 - PH / 2, score: 0 };
const ball = { x: W / 2, y: H / 2, vx: 5, vy: 3 };

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function resetBall(dir) {
    ball.x = W / 2;
    ball.y = H / 2;
    ball.vx = 5 * dir;
    ball.vy = (Math.random() * 4 - 2) || 2;
}

function update() {
    if (keys["w"]) player.y -= 7;
    if (keys["s"]) player.y += 7;
    player.y = clamp(player.y, 0, H - PH);

    // The CPU follows the ball with a capped speed so it can be beaten.
    const c = cpu.y + PH / 2;
    if (c < ball.y - 12) cpu.y += 4.3;
    else if (c > ball.y + 12) cpu.y -= 4.3;
    cpu.y = clamp(cpu.y, 0, H - PH);

    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.y - R < 0 || ball.y + R > H) {
        ball.vy *= -1;
        ball.y = clamp(ball.y, R, H - R);
    }

    // Paddle collisions change the bounce angle depending on hit point.
    if (ball.vx < 0 && ball.x - R < player.x + PW && ball.x - R > player.x &&
        ball.y > player.y && ball.y < player.y + PH) {
        ball.vx = Math.abs(ball.vx) * 1.05;
        ball.vy = ((ball.y - (player.y + PH / 2)) / (PH / 2)) * 6;
    }
    if (ball.vx > 0 && ball.x + R > cpu.x && ball.x + R < cpu.x + PW &&
        ball.y > cpu.y && ball.y < cpu.y + PH) {
        ball.vx = -Math.abs(ball.vx) * 1.05;
        ball.vy = ((ball.y - (cpu.y + PH / 2)) / (PH / 2)) * 6;
    }
    ball.vx = clamp(ball.vx, -14, 14);

    if (ball.x < -R) { cpu.score++; sync(); resetBall(1); }
    if (ball.x > W + R) { player.score++; sync(); resetBall(-1); }
}

function sync() {
    document.getElementById("pScore").textContent = player.score;
    document.getElementById("cScore").textContent = cpu.score;
}

function draw() {
    ctx.fillStyle = "#10142a";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(255,255,255,.25)";
    ctx.setLineDash([8, 10]);
    ctx.beginPath();
    ctx.moveTo(W / 2, 0);
    ctx.lineTo(W / 2, H);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#7f8cff";
    ctx.fillRect(player.x, player.y, PW, PH);
    ctx.fillStyle = "#ff6b81";
    ctx.fillRect(cpu.x, cpu.y, PW, PH);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, R, 0, Math.PI * 2);
    ctx.fill();
    if (!running) {
        ctx.font = "bold 20px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Press Start to play", W / 2, H / 2 - 30);
    }
}

function loop() {
    if (running) update();
    draw();
    requestAnimationFrame(loop);
}

cv.addEventListener("mousemove", e => {
    const r = cv.getBoundingClientRect();
    player.y = clamp((e.clientY - r.top) * (H / r.height) - PH / 2, 0, H - PH);
});
document.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
document.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);
document.getElementById("start").onclick = () => running = !running;
document.getElementById("reset").onclick = () => {
    player.score = 0;
    cpu.score = 0;
    sync();
    resetBall(1);
    running = false;
};

resetBall(1);
loop();
