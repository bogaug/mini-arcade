/* Rock Paper Scissors against a random computer opponent. */

const root = document.getElementById("gameRoot");
root.innerHTML = `
    <div class="hud"><span>You: <b id="pScore">0</b></span><span>CPU: <b id="cScore">0</b></span></div>
    <div class="d-flex gap-2 justify-content-center my-3">
        <button class="btn btn-lg btn-primary" data-move="rock">Rock</button>
        <button class="btn btn-lg btn-primary" data-move="paper">Paper</button>
        <button class="btn btn-lg btn-primary" data-move="scissors">Scissors</button>
    </div>
    <p id="result" class="fs-5 mt-3">Make your choice</p>`;

const MOVES = ["rock", "paper", "scissors"];
// Each key beats the move it maps to.
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };

let pScore = 0, cScore = 0;

document.querySelectorAll("[data-move]").forEach(btn => {
    btn.onclick = () => {
        const player = btn.dataset.move;
        const cpu = MOVES[Math.floor(Math.random() * 3)];
        let text;
        if (player === cpu) {
            text = "Draw, both picked " + player;
        } else if (BEATS[player] === cpu) {
            pScore++;
            text = "You win, " + player + " beats " + cpu;
        } else {
            cScore++;
            text = "You lose, " + cpu + " beats " + player;
        }
        document.getElementById("pScore").textContent = pScore;
        document.getElementById("cScore").textContent = cScore;
        document.getElementById("result").textContent = text;
    };
});
