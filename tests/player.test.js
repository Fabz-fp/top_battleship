import Player from '../src/logic/player';

test('real player has board', () => {
    const player = new Player('human');

    expect(player.gameboard).toBeDefined();
});

test('computer player has type', () => {
    const player = new Player('computer');

    expect(player.type).toBe('computer');
});