import { lessons, bands, jokes } from './lessons.mjs';
import { icon } from './ui.mjs';
import { rover } from './rover.mjs';
import { shade } from './shade.mjs';
import { safety } from './safety.mjs';

const games = { rover, shade, privacy: safety, scam: safety, kindness: safety };
const app = document.querySelector('#app');
const dialog = document.querySelector('#buddy');
const support = document.querySelector('#support');
const year = document.querySelector('#bands');
const lastPlayed = {};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
let band = 0;
let game;
let joke = 0;

function home() {
  const choices = Object.entries(lessons).filter(([, lesson]) => !lesson.guidance);
  choices.push(['safety', { name: 'eSafety HQ', image: 'hq.svg', invitation: 'Can you spot a scam?' }]);
  app.innerHTML = `<section class="workshop" aria-label="Workshop">
    <div class="greeting">
      <button class="buddy" data-help aria-label="Ask Navi">
        <img data-art="navi.svg" alt="Navi waving in a blue patka">
        <span>${icon('chat')} Ask Navi</span>
      </button>
      <div>
        <h1>G’day, I’m Navi!</h1>
        <p>What shall we play?</p>
        <button class="motion"></button>
      </div>
    </div>
    <div class="missions">
      ${choices.map(([id, lesson]) => `
        <a href="#${id}" class="object ${id}">
          <img data-art="${lesson.image}" alt="">
          <span class="sign">${lesson.name} ${icon('arrow')}</span>
        </a>`).join('')}
    </div>
  </section>`;
  updateMotion();
  app.querySelector('.motion').addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  });
  const greeting = app.querySelector('.greeting p');
  const question = greeting.textContent;
  for (const [id, lesson] of choices) {
    const card = app.querySelector(`.object.${id}`);
    const invite = () => { greeting.textContent = lesson.invitation; };
    const reset = () => { greeting.textContent = question; };
    card.addEventListener('pointerenter', invite);
    card.addEventListener('pointerleave', reset);
    card.addEventListener('focus', invite);
    card.addEventListener('blur', reset);
  }
}

function updateMotion() {
  const workshop = app.querySelector('.workshop');
  if (!workshop) return;
  const moving = !paused && !reducedMotion.matches;
  workshop.classList.toggle('live', moving);
  // A separate cache key keeps the animated SVG fragment out of static mission art.
  for (const image of workshop.querySelectorAll('[data-art]')) {
    image.src = image.dataset.art + (moving ? '?home#live' : '');
  }
  workshop.querySelector('.motion').innerHTML = paused ? `${icon('run')} Resume motion` : `${icon('pause')} Pause motion`;
}

reducedMotion.addEventListener('change', updateMotion);

function safetyHQ() {
  return `<div class="page hq-page">
    <a href="#home" class="back">${icon('back')} Workshop</a>
    <section class="arcade-page">
      <h1>eSafety HQ</h1><p>Pick a case for ${bands[band]}.</p>
      <div class="games">${Object.entries(lessons).filter(([, lesson]) => lesson.guidance).map(([id, lesson]) => {
        const next = ((lastPlayed[id + band] ?? -1) + 1) % lesson.challenges[band].length;
        return `<a class="panel ${id}" href="#${id}/${next}">
          <img src="${lesson.image}" alt=""><h2>${lesson.name}</h2>
          <p>${lesson.intro}</p><span class="button primary">Play ${icon('arrow')}</span>
        </a>`;
      }).join('')}</div>
    </section></div>`;
}

function arcade() {
  return `<div class="page">
    <a href="#home" class="back">${icon('back')} Workshop</a>
    <section class="arcade-page">
      <h1>Game Arcade</h1><p>Choose a challenge for ${bands[band]}.</p>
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
    <nav><a class="back" href="${lesson.guidance ? '#safety' : '#home'}">${icon('back')} ${lesson.guidance ? 'eSafety HQ' : 'Workshop'}</a>
      <button data-help class="ask"><img src="navi.svg" alt="">Ask Navi ${icon('chat')}</button></nav>
    <div class="heading"><h1>${lesson.name}</h1><span>${current.name}</span></div>
    <p class="intro">${lesson.intro}</p>
    <div id="game"></div>
    <div class="after">
      <details><summary>For families and teachers</summary>
        <strong>${lesson.subject}, ${bands[band]}</strong>
        <p>Australian Curriculum v9.0: <a href="${reference.link}" target="_blank" rel="noopener noreferrer">${reference.code} (ACARA ${reference.link.endsWith('.docx') ? 'Word document' : 'work sample'})</a></p>
        <p>${reference.focus}</p><p><strong>What you might notice:</strong> ${reference.evidence}</p>
        ${lesson.guidance ? `<p><a href="${lesson.guidance}" target="_blank" rel="noopener noreferrer">eSafety Commissioner guidance</a></p>` : ''}
      </details>
      <a class="back" href="#${id}/${(index + 1) % challenges.length}">New ${lesson.next} ${icon('arrow')}</a>
    </div></div>`;
  game = games[id](document.querySelector('#game'), current, band, index);
}

function render() {
  dialog.close();
  support.close();
  game?.stop?.();
  game = undefined;
  const [id, index = '0'] = location.hash.slice(1).split('/');
  const active = Object.hasOwn(games, id) && /^\d+$/.test(index) && lessons[id].challenges[band][Number(index)];
  const page = active || id === 'arcade' || id === 'safety' ? id : 'home';
  document.body.dataset.page = page;
  const title = active ? lessons[id].name : { arcade: 'Game Arcade', safety: 'eSafety HQ' }[page];
  document.title = `${title ? title + ' | ' : ''}Navi’s Tech Shed`;
  if (active) play(id, Number(index));
  else if (id === 'safety') app.innerHTML = safetyHQ();
  else if (id === 'arcade') app.innerHTML = arcade();
  else home();
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

document.querySelector('.support').addEventListener('click', () => support.showModal());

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
    <div class="speech" aria-live="polite">What would you like to know?</div>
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
    ? `Tap the computer to practise online safety, the yellow rover to code a path or the striped shelter to make shade. You’ve picked ${bands[band]}.`
    : 'The year buttons change the games. In Years 5 and 6, you can repeat moves, plan a budget or check who sent a message.';
});

window.addEventListener('hashchange', render);
render();
