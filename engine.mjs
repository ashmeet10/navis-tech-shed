import { materials, shapes } from './lessons.mjs';

export const directions = ['up', 'right', 'down', 'left'];
const vectors = [[0, -1], [1, 0], [0, 1], [-1, 0]];

export function start(map) {
  const y = map.rows.findIndex(row => row.includes('S'));
  return { x: map.rows[y].indexOf('S'), y, facing: map.facing };
}

export function position({ x, y }) {
  return String.fromCharCode(65 + x) + (y + 1);
}

function advance(map, state, command) {
  if (command === 'left' || command === 'right') {
    return { ...state, facing: (state.facing + (command === 'left' ? 3 : 1)) % 4 };
  }
  const [dx, dy] = vectors[state.facing];
  const x = state.x + dx;
  const y = state.y + dy;
  const cell = map.rows[y]?.[x];
  if (!cell || cell === '#') return { ...state, bump: cell ? 'a garden bed' : 'the fence' };
  return { x, y, facing: state.facing };
}

export function trace(map, route, state = start(map)) {
  const frames = [];
  for (const [index, command] of route.entries()) {
    const count = command === 'repeat' ? 2 : 1;
    for (let step = 1; step <= count; step++) {
      const before = state;
      state = advance(map, before, command);
      frames.push({ before, state, index, step });
      if (state.bump) return frames;
    }
  }
  return frames;
}

// Find just the next useful instruction, even after a detour or a wrong turn.
export function nextMove(map, { x, y, facing }) {
  const queue = [{ state: { x, y, facing } }];
  const seen = new Set();
  for (const { state, first } of queue) {
    const key = position(state) + state.facing;
    if (seen.has(key)) continue;
    seen.add(key);
    if (map.rows[state.y][state.x] === 'G') return first;
    for (const command of ['move', 'left', 'right']) {
      const next = advance(map, state, command);
      if (!next.bump) queue.push({ state: next, first: first ?? command });
    }
  }
}

export function testDesign(brief, material, shape) {
  const fabric = materials[material];
  const roof = shapes[shape];
  const shade = fabric.shade + roof.shade;
  const water = fabric.water + roof.water;
  const cost = fabric.cost + roof.cost;
  const success = shade >= brief.shade &&
    (!brief.budget || (cost <= brief.budget && water >= brief.water));
  return { material, shape, shade, water, cost, success };
}
