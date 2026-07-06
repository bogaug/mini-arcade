# Mini Arcade

Mini Arcade is a small web application built with Flask that brings ten classic browser games into a single, clean interface. Every game runs entirely in the browser using plain JavaScript and the HTML canvas or the DOM, while Flask serves the pages and keeps a central registry of the games. No database, no build step, no framework on the frontend. Clone it, install one dependency, and play.

## The games

1. Pong 2D. The classic paddle duel against the computer.
2. Snake. Eat the food, grow longer, avoid your own tail.
3. Tic Tac Toe. Three in a row against a computer that tries to win and to block you.
4. Memory Match. Sixteen cards, eight pairs, find them all in as few moves as possible.
5. Breakout. Bounce the ball and destroy every brick with three lives.
6. 2048. Slide and merge tiles until you build the 2048 tile.
7. Minesweeper. A nine by nine field with ten mines and a safe first click.
8. Rock Paper Scissors. The timeless duel of hands.
9. Whack a Mole. Thirty seconds of pure reflexes.
10. Simon Says. Watch the sequence of colors and repeat it.

## Quick start

1. Make sure Python 3.9 or newer is installed.
2. Clone the repository and enter the folder.
3. Install the only dependency: `pip install flask`
4. Run the application: `python app.py`
5. Open `http://127.0.0.1:5000` in your browser.

## Project structure

```
mini-arcade/
    app.py                  Flask application and game registry
    requirements.txt        Python dependencies
    templates/
        layout.html         Shared page skeleton with navbar and footer
        index.html          Home page with one card per game
        game.html           Generic page that hosts any game
    static/
        css/
            style.css       Shared arcade theme
        js/
            pong.js         One file per game, same name as the slug
            snake.js
            tictactoe.js
            memory.js
            breakout.js
            game2048.js
            minesweeper.js
            rps.js
            whackamole.js
            simon.js
```

## How it works

The core idea is a single registry in `app.py` called `GAMES`. Each entry holds a slug, a display name, a short description and the control instructions. The home page iterates over the registry to build the game cards, and the generic game page uses the slug to load the matching JavaScript file. This means the Flask side never needs to know anything about how a specific game works.

### Architecture overview

```mermaid
flowchart LR
    subgraph Browser
        UI[Rendered page]
        JS[Game script]
    end
    subgraph Flask
        R1[Route /]
        R2[Route /game/slug]
        REG[(GAMES registry)]
    end
    subgraph Templates
        T1[layout.html]
        T2[index.html]
        T3[game.html]
    end
    R1 --> REG
    R2 --> REG
    R1 --> T2
    R2 --> T3
    T2 --> T1
    T3 --> T1
    T3 --> JS
    T1 --> UI
    JS --> UI
```

### Request flow for playing a game

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant F as Flask
    U->>B: Click a game card
    B->>F: GET /game/snake
    F->>F: Look up "snake" in the GAMES registry
    F-->>B: game.html rendered with name and controls
    B->>F: GET /static/js/snake.js
    F-->>B: Game script
    B->>B: Script builds the game inside #gameRoot
    U->>B: Plays with keyboard or mouse
```

### Anatomy of a game script

Every game follows the same contract, which keeps the codebase predictable and makes it easy to add game number eleven.

```mermaid
flowchart TD
    A[Script loads] --> B[Inject HUD, board and buttons into #gameRoot]
    B --> C[Initialize game state]
    C --> D{Game type}
    D -->|Canvas games| E[requestAnimationFrame loop: update then draw]
    D -->|DOM games| F[Event driven: click and key handlers update state]
    E --> G[Read input, detect collisions, update score]
    F --> G
    G --> H{Game over?}
    H -->|No| C
    H -->|Yes| I[Show result, wait for restart]
    I --> C
```

## Adding a new game

1. Create `static/js/yourgame.js`. The script must render everything it needs inside the `div` with id `gameRoot`.
2. Add one dictionary entry to the `GAMES` list in `app.py` with the slug `yourgame`, a name, a description and the controls.
3. That is all. The home page card and the game route are generated automatically from the registry.

## Design notes

The visual theme lives entirely in `static/css/style.css`. It uses a dark radial background, an indigo accent color and a small set of utility classes shared by all games: `hud` for the score bar, `grid-board` for grid based boards, and a styled canvas rule for the canvas based games. Bootstrap 5 is loaded from a CDN and provides the layout grid, the cards and the buttons.

## Technology

1. Python 3 with Flask for routing and templating.
2. Jinja2 templates with a shared layout.
3. Plain JavaScript, no frontend framework and no build step.
4. Bootstrap 5 from a CDN for layout and components.
5. HTML canvas for the action games, DOM elements for the board games.

## License

This project is released under the MIT license. Use it, learn from it, fork it.
