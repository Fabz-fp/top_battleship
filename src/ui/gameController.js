import Player from '../logic/player.js';
import { createLayout, renderBoard, setStatus} from './dom.js';

let human;
let computer;

let gameStarted = false;
let gameOver = false;

let direction = 'horizontal';

const fleet = [5, 4, 3, 2, 1];
let currentShipIndex = 0;

function randomPlaceComputer() {
    fleet.forEach((length) => {
        let placed = false;

        while (!placed) {
            const direction = Math.random() < 0.5 ? 'horizontal' : 'vertical';
            const x = Math.floor(Math.random() * 10);
            const y = Math.floor(Math.random() * 10);

            try {
                computer.gameboard.placeShip(length, [x, y], direction);
                placed = true;
            } catch {}
        }
    });
}

function render() {
    const playerBoard = document.getElementById('player-board');
    const enemyBoard = document.getElementById('enemy-board');

    renderBoard(playerBoard, human.gameboard, false);
    renderBoard(enemyBoard, computer.gameboard, true);

    if (!gameStarted) {
        attachPlacementListeners();
    } else {
        attachAttackListeners();
    }
}

function attachPlacementListeners() {
    const cells = document.querySelectorAll('#player-board .cell');

    cells.forEach((cell) => {
        cell.addEventListener('click', handlePlacement);
    });
}

function handlePlacement(e) {
    const x = Number(e.target.dataset.x);
    const y = Number(e.target.dataset.y);

    const length = fleet[currentShipIndex];
    
    try {
        human.gameboard.placeShip(length, [x, y], direction);

        currentShipIndex++;

        if (currentShipIndex >= fleet.length) {
            gameStarted = true;
            setStatus('Battle started! Your turn.');
        } else {
            setStatus(`Place ship length ${fleet[currentShipIndex]}`);
        }

        render();
    } catch {
        setStatus('Invalid placement.');
    }
}

function attachAttackListeners() {
    const cells = document.querySelectorAll('#enemy-board .cell');

    cells.forEach((cell) => {
        cell.addEventListener('click', handleAttack);
    });
}

function handleAttack(e) {
    if (gameOver) return;

    const x = Number(e.target.dataset.x);
    const y = Number(e.target.dataset.y);

    const key = `${x},${y}`;

    if (computer.gameboard.attacked.includes(key)) return;

    computer.gameboard.receiveAttack([x, y]);

    if (computer.gameboard.allShipsSunk()) {
        render();
        setStatus('You win!');
        gameOver = true;
        return;
    }

    computer.randomAttack(human.gameboard);

    if (human.gameboard.allShipsSunk()) {
        render();
        setStatus('Computer wins!');
        gameOver = true;
        return;
    }

    render();
}

export default function startGame() {
    human = new Player('human');
    computer = new Player('computer');

    createLayout();

    randomPlaceComputer();

    const rotateBtn = document.getElementById('rotate-btn');

    rotateBtn.addEventListener('click', () => {
        direction = 
            direction === 'horizontal'
            ? 'vertical'
            : 'horizontal';

        updateRotateBtn();
    });

    function updateRotateBtn() {
        const nextDirection =
            direction === 'horizontal'
            ? 'vertical'
            : 'horizontal';

        rotateBtn.textContent = `Rotate ${nextDirection[0].toUpperCase() + nextDirection.slice(1)}`;
    }

    setStatus(`Place ship length ${fleet[0]}`);
    updateRotateBtn();
    render();
}