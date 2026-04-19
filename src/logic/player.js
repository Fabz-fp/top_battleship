import Gameboard from './gameboard.js';

export default class Player {
    constructor(type) {
        this.type = type;
        this.gameboard = new Gameboard();
    }

    randomAttack(enemyBoard) {
        let x;
        let y;
        let key;

        do {
            x = Math.floor(Math.random() * 10);
            y = Math.floor(Math.random() * 10);
            key = `${x},${y}`;
        } while (enemyBoard.attacked.includes(key));

        enemyBoard.receiveAttack([x, y]);
    }
}