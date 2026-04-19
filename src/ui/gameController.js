import Player from '../logic/player.js';
import { createLayout, renderBoard, setStatus} from './dom.js';

let human;
let computer;
let gameOver = false;

function placeShips(player, random = false) {
    const fleet = [5, 4, 3, 2, 1];

    if (!random) { 
        player.gameboard.placeShip(5, [0, 0], 'horizontal');
        player.gameboard.placeShip(4, [2, 2], 'vertical');
        player.gameboard.placeShip(3, [6, 1], 'vertical');
        player.gameboard.placeShip(3, [4, 7], 'horizontal');
        player.gameboard.placeShip(2, [8, 5], 'vertical');
        return;
    }
    
    fleet.forEach((length) => {
        let placed = false;

        while (!placed) {
            const direction = Math.random() < 5 ? 'horizontal' : 'vertical';

            const x = Math.floor(Math.random() * 10);
            const y = Math.floor(Math.random() * 10);

            try {
                player.gameboard.placeShip(length, [x, y], direction);
                placed = true;
            } catch (error) {

            }
        }
    })
}

function render() {
    const playerBoard = document.getElementById('player-board');
    const enemyBoard = document.getElementById('enemy-board');

    renderBoard(playerBoard, human.gameboard, false);
    renderBoard(enemyBoard, computer.gameboard, true);

    attachEnemyListeners();
}

function attachEnemyListeners() {
    const cells = document.querySelectorAll('#enemy-board .cell');

    cells.forEach((cell) => {
        cell.addEventListener('click', handlePlayerAttacks);
    });
}

function handlePlayerAttacks(e) {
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

    computerTurn();

    render();
}

function computerTurn() {
    computer.randomAttack(human.gameboard);

    if (human.gameboard.allShipsSunk()) {
        setStatus('Computer wins!');
        gameOver = true;
        return;
    }

    setStatus('Your turn');
}

export default function startGame() {
    human = new Player('human');
    computer = new Player('computer');

    placeShips(human, false);
    placeShips(computer, true);

    createLayout();
    render();

    setStatus('Your turn');
}