import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lessons, materials, shapes } from '../lessons.mjs';
import { nextMove, position, start, testDesign, trace } from '../engine.mjs';

test('a bump stops the route without losing tiles; replacing one turn delivers the can', () => {
  const map = lessons.rover.challenges[0][0];
  const route = ['move', 'move', 'right', 'move', 'move', 'right', 'move'];
  const bump = trace(map, route).at(-1);
  assert.equal(bump.index, 3);
  assert.equal(position(bump.state), 'C3');
  assert.equal(bump.state.bump, 'the fence');
  assert.equal(nextMove(map, bump.state), 'left');
  route[2] = 'left';
  const finish = trace(map, route).at(-1).state;
  assert.equal(position(finish), 'D1');
  assert.equal(finish.bump, undefined);
});

test('a repeat checks both moves for obstacles and highlights the same tile', () => {
  const map = lessons.rover.challenges[1][0];
  const frames = trace(map, ['repeat', 'right']);
  assert.deepEqual(frames.map(f => [f.index, f.step, position(f.state)]), [[0, 1, 'A3'], [0, 2, 'A3']]);
  assert.equal(frames[1].state.bump, 'a garden bed');
  assert.equal(nextMove(map, frames[1].state), 'right');
});

test('following clues solves every map, with a repeat possible on each older map', () => {
  for (const [band, maps] of lessons.rover.challenges.entries()) {
    for (const map of maps) {
      let state = start(map);
      const route = [];
      while (map.rows[state.y][state.x] !== 'G') {
        const command = nextMove(map, state);
        assert.ok(command && route.length < 40, map.name);
        route.push(command);
        state = trace(map, route).at(-1).state;
        assert.ok(!state.bump);
      }
      if (band) {
        const pair = route.findIndex((cmd, i) => cmd === 'move' && route[i + 1] === cmd);
        assert.notEqual(pair, -1);
        route.splice(pair, 2, 'repeat');
        assert.deepEqual(trace(map, route).at(-1).state, state);
      }
    }
  }
});

test('briefs have failing designs and solutions, including multiple affordable senior designs', () => {
  for (const [band, briefs] of lessons.shade.challenges.entries()) {
    for (const brief of briefs) {
      const designs = materials.slice(0, band ? 3 : 2).flatMap((_, i) =>
        shapes.map((_, j) => testDesign(brief, i, j)));
      assert.ok(designs.some(model => !model.success));
      assert.ok(designs.filter(model => model.success).length >= (band ? 2 : 1), brief.name);
    }
  }
});

test('an over-budget shelter fails even with enough shade and water', () => {
  const brief = lessons.shade.challenges[1][2];
  assert.equal(testDesign(brief, 1, 0).success, false);
  assert.equal(testDesign(brief, 1, 1).success, true);
});
