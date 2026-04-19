export function createLayout() {
    const app = document.getElementById('app');

    app.innerHTML = `
        <h1>Battleship</h1>

        <div class="controls">
            <button id="rotate-btn">Rotate: Horizontal</button>
        </div>

        <div class="status" id="status"></div>

        <div class="boards">

            <div>
                <h2>Your board</h2>
                <div id="player-board" class="board"></div>
            </div>

            <div>
                <h2>Enemy board</h2>
                <div id="enemy-board" class="board"></div>
            </div>

        </div>
    `;
}

export function renderBoard(boardElement, gameboard, hideShips = false) {
    boardElement.innerHTML = '';

    for (let y = 0; y < 10; y++) {
        for (let x = 0; x < 10; x++) {
            const cell = document.createElement('button');
            cell.classList.add('cell');

            cell.dataset.x = x;
            cell.dataset.y = y;

            const key = `${x},${y}`;

            const hasShip = gameboard.board[key];
            const attacked = gameboard.attacked.includes(key);
            const missed = gameboard.missedAttacks.some(
                ([mx, my]) => mx === x && my === y
            );

            if (hasShip && !hideShips && !attacked) {
                cell.classList.add('ship');
            }

            if (attacked && hasShip) {
                cell.classList.add('hit');
            }

            if (missed) {
                cell.classList.add('miss');
            }

            boardElement.appendChild(cell);
        }
    }
}

export function setStatus(msg) {
    document.getElementById('status').textContent = msg;
}