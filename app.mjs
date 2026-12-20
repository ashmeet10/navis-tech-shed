import { lessons, bands, jokes } from './lessons.mjs';
import { icon } from './ui.mjs';
import { rover } from './rover.mjs';
import { shade } from './shade.mjs';

const games = { rover, shade };
const app = document.querySelector('#app');
const dialog = document.querySelector('body > dialog');
const year = document.querySelector('#bands');
const lastPlayed = {};
let band = 0;
let game;
let joke = 0;

function home() {
  return `<section class="workshop" aria-label="Workshop">
    <div class="greeting"><h1>G’day, I’m Navi!</h1><p>Pick a mission to get tinkering!</p></div>
    <button class="buddy object" data-help>
      <img src="navi.svg" alt="Navi waving in a blue patka">
      <span class="sign">${icon('chat')} Ask Navi</span>
    </button>
    ${Object.entries(lessons).map(([id, lesson]) => `
      <a href="#${id}" class="object ${id}">
        <img src="${lesson.image}" alt="">
        <span class="sign">${icon(id === 'rover' ? 'code' : 'tools')} ${lesson.name} ${icon('arrow')}</span>
      </a>`).join('')}
  </section>`;
}

function arcade() {
  return `<div class="page">
    <a href="#home" class="back">${icon('back')} Workshop</a>
    <section class="arcade-page">
      <h1>Game Arcade</h1><p>Pick a fresh challenge for ${bands[band]}.</p>
      <div class="games">${Object.entries(lessons).map(([id, lesson]) => {
        const challenges = lesson.challenges[band];
        const next = ((lastPlayed[id + band] ?? 0) + 1) % challenges.length;
        return `<article class="panel ${id}"><img src="${lesson.image}" alt=""><h2>${lesson.name}</h2>
          <p>${lesson.intro}</p>
          ${challenges.map((_, offset) => {
            const index = (next + offset) % challenges.length;
            return `<a class="button" href="#${id}/${index}">${challenges[index].name} ${icon('arrow')}</a>`;
          }).join('')}</article>`;
      }).join('')}</div>
    </section></div>`;
}

function play(id, index) {
  const lesson = lessons[id];
  const reference = lesson.curriculum[band];
  const challenges = lesson.challenges[band];
  const current = challenges[index];
  lastPlayed[id + band] = index;
  app.innerHTML = `<div class="page ${id}">
    <nav><a class="back" href="#home">${icon('back')} Workshop</a>
      <button data-help class="ask"><img src="navi.svg" alt="">Ask Navi ${icon('chat')}</button></nav>
    <div class="heading"><h1>${lesson.name}</h1><span>${current.name}</span></div>
    <p class="intro">${lesson.intro}</p>
    <div id="game"></div>
    <div class="after">
      <details><summary>For grown-ups</summary>
        <strong>${bands[band]} · ${lesson.subject}</strong>
        <p>Australian Curriculum v9.0 · <a href="${reference.link}" target="_blank" rel="noopener noreferrer">${reference.code} — ACARA ${reference.link.endsWith('.docx') ? '(Word)' : '(work sample)'}</a></p>
        <p>Partial focus: ${reference.focus}</p><p><strong>Look for:</strong> ${reference.evidence}</p>
      </details>
      <a class="back" href="#${id}/${(index + 1) % challenges.length}">New ${id === 'rover' ? 'map' : 'brief'} ${icon('arrow')}</a>
    </div></div>`;
  game = games[id](document.querySelector('#game'), current, band);
}

function render() {
  dialog.close();
  game?.stop?.();
  game = undefined;
  const [id, index = '0'] = location.hash.slice(1).split('/');
  const active = Object.hasOwn(games, id) && /^\d+$/.test(index) && lessons[id].challenges[band][Number(index)];
  document.body.dataset.page = active ? id : id === 'arcade' ? id : 'home';
  document.title = `${active ? lessons[id].name + ' · ' : id === 'arcade' ? 'Game Arcade · ' : ''}Navi’s Tech Shed`;
  if (active) play(id, Number(index));
  else app.innerHTML = id === 'arcade' ? arcade() : home();
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

year.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || Number(button.dataset.band) === band) return;
  band = Number(button.dataset.band);
  for (const option of year.children) option.setAttribute('aria-pressed', option === button);
  render();
  button.focus();
});

app.addEventListener('click', event => {
  const trigger = event.target.closest('[data-help]');
  if (!trigger) return;
  dialog.innerHTML = `<button class="close" aria-label="Close Navi" data-action="close">${icon('close')}</button>
    <img src="navi.svg" alt=""><h2 id="buddy-title">Ask Navi</h2>
    <div class="speech" aria-live="polite">Let’s figure it out together!</div>
    <button data-action="clue">${icon('bulb')} Give me a clue</button>
    <button data-action="why">${icon('why')} Why did that happen?</button>
    <button data-action="joke">${icon('grin')} Tell me a tech joke</button>`;
  dialog.showModal();
  if (trigger.dataset.help === 'clue') dialog.querySelector('.speech').textContent = game.clue();
});

dialog.addEventListener('click', event => {
  const action = event.target.closest('button')?.dataset.action;
  if (!action) return;
  const speech = dialog.querySelector('.speech');
  if (action === 'close') dialog.close();
  else if (action === 'joke') {
    speech.innerHTML = `${jokes[joke][0]}<button data-action="reveal">Reveal punchline</button>`;
    speech.querySelector('button').focus();
  } else if (action === 'reveal') {
    speech.textContent = jokes[joke].join(' ');
    joke = (joke + 1) % jokes.length;
    dialog.querySelector('[data-action="joke"]').focus();
  } else if (game) speech.textContent = game[action]();
  else speech.textContent = action === 'clue'
    ? `Try tapping the yellow rover to code a path, or the striped shelter to make shade. You’ve picked ${bands[band]}.`
    : 'The year buttons change the challenge. Years 5–6 adds repeat tiles for the rover and a budget for the shelter.';
});

window.addEventListener('hashchange', render);
render();
