import Gameboard from './gameboard.js';

export default class Player {
    constructor(type) {
        this.type = type;
        this.gameboard = new Gameboard();

        this.targetQueue = [];
    }

    randomAttack(enemyBoard) {
        let move;

        if (this.targetQueue.length > 0) {
            move = this.targetQueue.shift();
        } else {
            move = this.getRandomMove(enemyBoard);
        }

        const [x, y] = move;
        const key = `${x},${y}`;

        const wasShip = !!enemyBoard.board[key];

        enemyBoard.receiveAttack([x, y]);

        if (wasShip) {
            this.addAdjacentTargets(x, y, enemyBoard);
        }
    }

    getRandomMove(enemyBoard) {
        let x;
        let y;
        let key;

        do {
            x = Math.floor(Math.random() * 10);
            y = Math.floor(Math.random() * 10);
            key = `${x},${y}`;
        } while (enemyBoard.attacked.includes(key));

        return [x, y];
    }

    addAdjacentTargets(x, y, enemyBoard) {
        const directions = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0]
        ];

        directions.forEach(([dx, dy]) => {
            const nx = x + dx;
            const ny = y + dy;

            const key = `${nx},${ny}`;

            const valid = 
                nx >= 0 &&
                nx < 10 &&
                ny >= 0 &&
                ny < 10 &&
                !enemyBoard.attacked.includes(key);

            const alreadyQueued = this.targetQueue.some(
                ([qx, qy]) => qx === nx && qy === ny
            );

            if (valid && !alreadyQueued) {
                this.targetQueue.push([nx, ny]);
            }
        });
    }    
}