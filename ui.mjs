const paths = {
  shield: 'M12 2 3 5v6q0 7 9 11 9-4 9-11V5zM8 12l3 3 5-6',
  flag: 'M5 22V3h14l-4 5 4 5H5',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  back: 'M19 12H5m6-6-6 6 6 6',
  chat: 'M12 3c-12 0-13 12-6 15l-1 4 6-3c14 1 14-16 1-16ZM8 11h.1m3.9 0h.1m3.9 0h.1',
  bulb: 'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 21h4',
  why: 'M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  grin: 'M8 14q4 6 8 0M8 9h.1M16 9h.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  close: 'M6 6l12 12M6 18 18 6',
  move: 'M12 21V3M5 10l7-7 7 7',
  left: 'M20 20v-5q0-7-7-7H3m5-5L3 8l5 5',
  right: 'M4 20v-5q0-7 7-7h10m-5-5 5 5-5 5',
  repeat: 'M4 11V9q0-4 4-4h12l-4-4m4 4-4 4m4 4v2q0 4-4 4H4l4 4m-4-4 4-4',
  run: 'M6 3l14 9-14 9z',
  up: 'M5 15l7-7 7 7',
  down: 'M5 9l7 7 7-7',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v1m0 18v1M2 12h1m18 0h1M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  tools: 'M3 5l3-3 4 2 4 4-4 4-3-3zM11 11l-9 9 2 2 9-9m1-5 3 1 4-4-3-3-4 4m-1 9 7 7 2-2-7-7',
  code: 'M6 7l-5 5 5 5m12-10 5 5-5 5m-4-14-4 18'
};

export function icon(name) {
  return `<svg aria-hidden="true" class="icon icon-${name}" viewBox="0 0 24 24" fill="${name === 'run' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

export function focusControl(container, previous) {
  const target = [...container.querySelectorAll('button')].find(el => el.dataset.key === previous);
  if (target && !target.disabled) target.focus({ preventScroll: true });
}
