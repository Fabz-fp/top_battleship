import Player from '../logic/player.js';
import { createLayout, renderBoard, setStatus} from './dom.js';

let human;
let computer;
let gameOver = false;

function placeShips(player) {
    player.gameboard.placeShip(5, [0, 0], 'horizontal');
    player.gameboard.placeShip(4, [2, 2], 'vertical');
    player.gameboard.placeShip(3, [6, 1], 'vertical');
    player.gameboard.placeShip(3, [4, 7], 'horizontal');
    player.gameboard.placeShip(2, [8, 5], 'vertical');
}

function render() {
    const playerBoard = document.getElementById('player-board');
    const enemyBoard = document.getElementById('enemy-board');

    renderBoard(playerBoard, human.gameboard, false);
    renderBoard(enemyBoard, computer.gameboard, false);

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

    placeShips(human);
    placeShips(computer);

    createLayout();
    render();

    setStatus('Your turn');
}