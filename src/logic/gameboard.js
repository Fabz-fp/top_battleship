import Ship from './ship.js';

export default class Gameboard {
    constructor() {
        this.size = 10;
        this.ships = [];
        this.board = {};
        this.missedAttacks = [];
        this.attacked = [];
    }

    isValidCoordinate(x, y) {
        return x >= 0 && x < this.size &&
            y >= 0 && y < this.size;
    }

    placeShip(length, [x, y], direction) {
        const position = [];

        for (let i = 0; i < length; i++) {
            const newX = direction === 'horizontal' ? x + i : x;
            const newY = direction === 'vertical' ? y + i : y;

            if (!this.isValidCoordinate(newX, newY)) {
                throw new Error('Ship is out of bounds');
            }

            const key = `${newX},${newY}`;

            if (this.board[key]) {
                throw new Error('Ship overlap');
            }

            position.push(key);
        }

        const ship = new Ship(length);

        position.forEach((key) => {
            this.board[key] = ship;
        });

        this-this.ships.push(ship);
    }

    receiveAttack([x, y]) {
        if (!this.isValidCoordinate(x, y)) {
            throw new Error('Attack out of bounds');
        }

        const key = `${x},${y}`;

        if (this.attacked.includes(key)) return;

        this.attacked.push(key);

        if (this.board[key]) {
            this.board[key].hit();
        } else {
            this.missedAttacks.push([x, y]);
        }
    }

    allShipsSunk() {
        return this.ships.every((ship) => ship.isSunk());
    }
}