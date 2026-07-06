"""Mini Arcade, a Flask web application that serves a collection of
ten browser games. Each game is implemented in plain JavaScript and
rendered inside a shared page template.

Routes:
    GET /              Home page listing every available game.
    GET /game/<slug>   Page for a single game, loads its script.
"""

from flask import Flask, render_template, abort

app = Flask(__name__)

# Central registry of every game in the arcade.
# Adding a new game only requires a new entry here plus one
# JavaScript file in static/js with the same slug.
GAMES = [
    {
        "slug": "pong",
        "name": "Pong 2D",
        "description": "The classic paddle duel against the computer.",
        "controls": "Move the mouse or press W and S to move your paddle.",
    },
    {
        "slug": "snake",
        "name": "Snake",
        "description": "Eat the food, grow longer, avoid your own tail.",
        "controls": "Use the arrow keys to steer the snake.",
    },
    {
        "slug": "tictactoe",
        "name": "Tic Tac Toe",
        "description": "Three in a row wins. You play against the computer.",
        "controls": "Click an empty cell to place your mark.",
    },
    {
        "slug": "memory",
        "name": "Memory Match",
        "description": "Flip cards and find all the matching pairs.",
        "controls": "Click two cards to flip them over.",
    },
    {
        "slug": "breakout",
        "name": "Breakout",
        "description": "Bounce the ball and destroy every brick.",
        "controls": "Move the mouse to control the paddle.",
    },
    {
        "slug": "game2048",
        "name": "2048",
        "description": "Merge tiles with equal numbers and reach 2048.",
        "controls": "Use the arrow keys to slide the tiles.",
    },
    {
        "slug": "minesweeper",
        "name": "Minesweeper",
        "description": "Reveal the board without stepping on a mine.",
        "controls": "Left click reveals a cell, right click places a flag.",
    },
    {
        "slug": "rps",
        "name": "Rock Paper Scissors",
        "description": "The timeless duel of hands against the computer.",
        "controls": "Click one of the three buttons to make your choice.",
    },
    {
        "slug": "whackamole",
        "name": "Whack a Mole",
        "description": "Hit the moles before they disappear. Thirty seconds.",
        "controls": "Click the mole as soon as it pops up.",
    },
    {
        "slug": "simon",
        "name": "Simon Says",
        "description": "Watch the sequence of colors and repeat it.",
        "controls": "Click the colored pads in the same order.",
    },
]


def find_game(slug):
    """Return the game dictionary for a slug, or None if unknown."""
    for game in GAMES:
        if game["slug"] == slug:
            return game
    return None


@app.route("/")
def index():
    """Home page with a card for every game in the registry."""
    return render_template("index.html", games=GAMES)


@app.route("/game/<slug>")
def game(slug):
    """Generic game page. The template loads static/js/<slug>.js."""
    selected = find_game(slug)
    if selected is None:
        abort(404)
    return render_template("game.html", game=selected)


if __name__ == "__main__":
    app.run(debug=True)
