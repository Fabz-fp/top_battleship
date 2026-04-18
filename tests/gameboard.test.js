import Gameboard from '../src/logic/gameboard';

test('places ship on board', () => {
    const board = new Gameboard();

    board.placeShip(2, [0, 0], 'horizontal');

    expect(board.ships.length).toBe(1);
});

test('cannot place ship outside horizontal bounds', () => {
    const board = new Gameboard();

    expect(() => {
        board.placeShip(3, [8, 0], 'horizontal');
    }).toThrow();
});

test('cannot place ship outside vertical bounds', () => {
    const board = new Gameboard();

    expect(() => {
        board.placeShip(4, [0, 7], 'vertical');
    }).toThrow();
});

test('cannot overlap another ship', () => {
    const board = new Gameboard();

    board.placeShip(3, [0, 0], 'horizontal');

    expect(() => {
        board.placeShip(2, [1, 0], 'vertical');
    }).toThrow();
});

test('receiveAttack hits ship', () => {
    const board = new Gameboard();

    board.placeShip(2, [0, 0], 'horizontal');

    board.receiveAttack([0, 0]);

    expect(board.ships[0].hits).toBe(1);
});

test('receiveAttack stores missed shots', () => {
    const board = new Gameboard();

    board.receiveAttack([5, 5]);

    expect(board.missedAttacks).toContainEqual([5, 5]);
});

test('cannot attack outside board', () => {
    const board = new Gameboard();

    expect(() => {
        board.receiveAttack([10, 2]);
    }).toThrow();
});

test('allShipsSunk false initially', () => {
    const board= new Gameboard();

    board.placeShip(1, [0, 0], 'horizontal');

    expect(board.allShipsSunk()).toBe(false);
});

test('allShipsSunk true when sunk', () => {
    const board = new Gameboard();

    board.placeShip(1, [0, 0], 'horizontal');

    board.receiveAttack([0, 0]);

    expect(board.allShipsSunk()).toBe(true);
});