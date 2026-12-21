import { directions, nextMove, position, start, trace } from './engine.mjs';
import { icon, focusControl } from './ui.mjs';

const names = { move: 'Move', left: 'Turn left', right: 'Turn right', repeat: 'Repeat 2 × Move' };
const robot = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <g stroke="#14293d" stroke-width="4" stroke-linejoin="round">
    <path d="M9 29h62v16H9zM9 52h62v16H9z" fill="#455368"/>
    <rect x="17" y="19" width="46" height="54" rx="12" fill="#ffbd1b"/>
    <path d="M40 2L23 20h34z" fill="#ff643c"/>
    <rect x="24" y="28" width="32" height="23" rx="9" fill="#243650"/>
    <path d="M34 37v5m12-5v5" stroke="#91fffa" stroke-linecap="round"/>
    <path d="M33 56h14v10H33l-6-6" fill="#5fe0d9" stroke-width="2"/>
  </g></svg>`;
const bed = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <rect x="3" y="4" width="74" height="72" rx="12" fill="#dd975b" stroke="#7c462c" stroke-width="3"/>
  <rect x="9" y="10" width="62" height="60" rx="9" fill="#845039"/>
  ${[21, 55].map(x => [24,54].map(y => `<g transform="translate(${x} ${y})" stroke="#245c42" stroke-width="2">
  <path d="M0 9q-17-5-12-17Q2-8 0 9Q-2-12 13-12 17 4 0 9" fill="#88d862"/><circle cy="7" r="5" fill="#fc8b32"/></g>`).join('')).join('')}
</svg>`;
const goal = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M13 69h53M23 66V9" stroke="#284236" stroke-width="5" stroke-linecap="round"/>
  <path d="M23 9h47L57 25l13 16H23z" fill="#ff6c3d" stroke="#632525" stroke-width="3"/>
  <path d="M32 26l6 6 12-15" fill="none" stroke="white" stroke-width="5"/>
  <path d="M47 68q-13-1-12-17 14 0 12 17-1-21 18-22 0 19-18 22" fill="#3baf64" stroke="#245c42" stroke-width="3"/>
</svg>`;

export function rover(root, map, senior) {
  const route = [];
  let prediction;
  let frame;
  let result;
  let previous;
  let running = false;
  let timer;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const commands = senior ? Object.keys(names) : ['move', 'left', 'right'];
  const initial = start(map);
  const goalRow = map.rows.findIndex(row => row.includes('G'));
  const flag = position({ x: map.rows[goalRow].indexOf('G'), y: goalRow });

  root.innerHTML = `<section class="panel field">
      <h2>Predict the finish</h2><p>Code a route, then tap a path square to guess. Aim for the flag at ${flag}.</p>
      <div class="board" style="--columns:${map.rows[0].length}"></div>
      <div class="readout" aria-live="polite"></div>
      <div class="strip" aria-label="Route preview"></div>
      <div class="feedback" role="status"></div>
    </section>
    <section class="panel controls">
      <h2>Code your route</h2><p>Move one square or turn on the spot.${senior ? ' Repeat moves two squares.' : ''} Tap a numbered tile to change it.</p>
      <div class="palette">${commands.map(cmd => `<button data-add="${cmd}">${icon(cmd)}${names[cmd]}</button>`).join('')}</div>
      <div class="actions"><button class="primary" data-run>${icon('run')} Run</button>
        <button data-clear>Clear</button><button data-help="clue">${icon('bulb')} Clue</button></div>
      <button class="predict" hidden>Pick a square on the map ${icon('move')}</button>
      <div class="route"></div>
      <dialog class="replace" aria-labelledby="replace-title"><h2 id="replace-title"></h2>
        ${commands.map(cmd => `<button data-replace="${cmd}">${icon(cmd)}${names[cmd]}</button>`).join('')}
        <button data-cancel>Cancel</button>
      </dialog>
    </section>`;
  const find = selector => root.querySelector(selector);
  const feedback = find('.feedback');
  const board = find('.board');
  const strip = find('.strip');
  const list = find('.route');
  const run = find('[data-run]');

  function draw() {
    const state = frame?.state ?? initial;
    const key = document.activeElement?.dataset.key;
    board.innerHTML = map.rows.map((row, y) => [...row].map((cell, x) => {
      const coord = position({ x, y });
      if (cell === '#') return `<span class="bed" role="img" aria-label="${coord} garden bed">${bed}</span>`;
      const here = state.x === x && state.y === y;
      const label = `${coord}${cell === 'G' ? ', veggie patch' : ''}${here ? ', rover facing ' + directions[state.facing] : ''}`;
      return `<button data-key="${coord}" data-cell="${coord}" aria-label="${label}" aria-pressed="${prediction === coord}" ${running ? 'disabled' : ''}>
        ${here ? `<span class="robot" style="transform:rotate(${state.facing * 90}deg)">${robot}</span>` : cell === 'G' ? goal : ''}
        <small>${coord}</small>${prediction === coord ? '<b>?</b>' : ''}</button>`;
    }).join('')).join('');
    if (key) focusControl(board, key);
    find('.readout').textContent = `The rover is at ${position(state)}, facing ${directions[state.facing]}. ${prediction ? `You picked ${prediction}.` : 'Pick a square.'}`;
    const tiles = strip.children;
    for (const [i, tile] of [...tiles].entries()) {
      tile.classList.toggle('active', i === frame?.index);
      list.children[i].classList.toggle('active', i === frame?.index);
    }
    if (frame) {
      const active = tiles[frame.index];
      strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
    }
    run.disabled = running || !prediction || !route.length;
    find('.predict').hidden = !route.length || !!prediction;
  }

  function edit() {
    result = frame = prediction = undefined;
    const key = document.activeElement?.dataset.key;
    strip.innerHTML = route.map((cmd, i) => `<span>${i + 1}${icon(cmd)}</span>`).join('');
    list.innerHTML = route.map((cmd, i) => `<div class="tile">
      <button class="change" data-key="change${i}" data-index="${i}" data-edit="change" aria-label="Change tile ${i + 1}: ${names[cmd]}">${i + 1}. ${icon(cmd)}${names[cmd]}</button>
      ${['up', 'down', 'close'].map((action, n) => `<button data-key="${action}${i}" data-index="${i}" data-edit="${action}"
        aria-label="${['Move up', 'Move down', 'Remove'][n]} tile ${i + 1}"
        ${(!n && !i) || (n === 1 && i === route.length - 1) ? 'disabled' : ''}>${icon(action)}</button>`).join('')}
      </div>`).join('') || '<p class="empty">Tap a tile above to start.</p>';
    if (key) focusControl(list, key);
    find('[data-clear]').disabled = !route.length;
    feedback.textContent = route.length ? 'Where will this route finish? Tap your guess on the map.' : 'The orange nose points ' + directions[initial.facing] + '. Add a move to begin!';
    draw();
  }

  function explain() {
    if (!frame) return route.length ? `Tile 1 says ${names[route[0]]}. The rover starts at ${position(initial)} facing ${directions[initial.facing]}. When it turns, it stays on the same square.` : 'The rover drives the way its orange nose points. Each turn spins it a quarter of the way round.';
    const { before, state, index, step } = frame;
    const tile = `Tile ${index + 1}${route[index] === 'repeat' ? ` (move ${step} of 2)` : ''}`;
    if (state.bump) return `${tile} tried to move ${directions[before.facing]} from ${position(before)} into ${state.bump}. The rover stopped before hitting it.`;
    return `${tile} started at ${position(before)} facing ${directions[before.facing]} and ${before.facing === state.facing ? `moved to ${position(state)}` : `turned to face ${directions[state.facing]} without moving`}.`;
  }

  function clue() {
    const frames = trace(map, route);
    const preview = frames.at(-1);
    const state = frame?.state ?? preview?.state ?? initial;
    const next = nextMove(map, state);
    if (!next) return state.bump ? `You reached ${flag} before the bump. Remove the extra moves after the flag.` :
      `You’ve lined up the flag at ${flag}! ${result ? 'Try a new map with the same idea.' : 'Choose your prediction, then run to check.'}`;
    const failed = frame ?? preview;
    if (state.bump && failed.index > 0 && ['left','right'].includes(route[failed.index - 1])) {
      const before = frames.find(f => f.index === failed.index - 1).before;
      const correction = nextMove(map, before);
      if (correction && correction !== route[failed.index - 1]) {
        return `Before tile ${failed.index}, the nose pointed ${directions[before.facing]} at ${position(before)}. Try changing that tile to ${names[correction]}.`;
      }
    }
    const obstacle = state.bump ? `Check tile ${failed.index + 1}. ` : '';
    const clearPair = senior && next === 'move' && !trace(map, ['repeat'], state).at(-1).state.bump;
    const hint = clearPair ? 'Could Repeat take you two clear squares?' : `Try ${names[next]} next.`;
    return `${obstacle}At ${position(state)}, the nose points ${directions[state.facing]}. ${hint}`;
  }

  function animate() {
    const frames = trace(map, route);
    let cursor = 0;
    running = true;
    const frozen = root.querySelectorAll('.controls button:enabled:not([data-help])');
    for (const button of frozen) button.disabled = true;
    find('.field').scrollIntoView({ block: 'nearest' });
    function tick() {
      if (cursor < frames.length) {
        frame = frames[cursor++];
        draw();
        feedback.textContent = `Tile ${frame.index + 1}: ${names[route[frame.index]]}${route[frame.index] === 'repeat' ? ` (${frame.step}/2)` : ''}`;
        timer = setTimeout(tick, reduced.matches ? 280 : 670);
        return;
      }
      running = false;
      const { state } = frame;
      const finish = position(state);
      const success = !state.bump && finish === flag;
      const guess = prediction === finish ? 'You picked the right square!' : `You picked ${prediction}. It stopped at ${finish}.`;
      const changed = previous?.length === route.length && route.filter((cmd, i) => cmd !== previous[i]).length === 1;
      const method = changed ? 'You changed one tile' : route.includes('repeat') ? 'You used Repeat' : `You coded ${route.length} tiles`;
      result = success ? `${method} and got the watering can to ${flag}!` :
        state.bump ? `Bump! ${explain()}` : `The flag is at ${flag}. Which tile would get us closer?`;
      previous = route.slice();
      feedback.textContent = `Navi: ${result} ${guess}`;
      feedback.classList.toggle('success', success);
      for (const button of frozen) button.disabled = false;
      draw();
    }
    tick();
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || running || button.hasAttribute('data-help')) return;
    const { cell, add, edit: action, index, replace } = button.dataset;
    const picker = find('.replace');
    if (button.matches('.predict')) {
      find('.field').scrollIntoView({ block: 'start' });
      board.querySelector('button').focus({ preventScroll: true });
      return;
    }
    if ('cancel' in button.dataset) return picker.close();
    if (action === 'change') {
      picker.dataset.index = index;
      find('#replace-title').textContent = `Change tile ${Number(index) + 1}`;
      picker.showModal();
      return;
    }
    if (cell) {
      if (!route.length) {
        feedback.textContent = 'Add a tile first. Then come back to the map to predict your finish.';
        find('[data-add="move"]').focus();
        return;
      }
      prediction = cell;
      feedback.classList.remove('success');
      feedback.textContent = `You picked ${cell}. Press Run to test your route.`;
      draw();
      return;
    }
    feedback.classList.remove('success');
    if (button === run) return animate();
    if (replace) {
      route[Number(picker.dataset.index)] = replace;
      picker.close();
    } else if (add) route.push(add);
    else if (action) {
      const i = Number(index);
      if (action === 'close') route.splice(i, 1);
      else {
        const target = action === 'up' ? i - 1 : i + 1;
        [route[i], route[target]] = [route[target], route[i]];
      }
    } else route.length = 0;
    edit();
  });
  edit();
  return { clue, why: explain, stop: () => clearTimeout(timer) };
}
