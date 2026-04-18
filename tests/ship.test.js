import Ship from '../src/logic/ship';

test('creates ship with length', () => {
    const ship = new Ship(3);
    expect(ship.length).toBe(3);
});

test('ship starts with 0 hits', () => {
    const ship = new Ship(2);
    expect(ship.hits).toBe(0);
});

test('hit increases number of hits', () => {
    const ship = new Ship(2);
    ship.hit();
    expect(ship.hits).toBe(1);
});

test('isSunk returns false initially', () => {
    const ship = new Ship(2);
    expect(ship.isSunk()).toBe(false);
});

test('isSunk returns true when hits equal length', () => {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});