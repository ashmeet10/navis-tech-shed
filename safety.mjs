import { icon } from './ui.mjs';
import { lessons } from './lessons.mjs';

export function safetyCase(challenge) {
  const { details, steps, project } = challenge;
  const selected = new Set();
  const history = [];
  let inspecting = Boolean(details);
  let feedback = '';
  let explanation = '';

  function missed() {
    return details.find((item, i) => Boolean(item.reason) !== selected.has(i));
  }

  function clue() {
    if (!inspecting) return steps[history.length]?.clue ?? history.at(-1);
    const item = missed();
    if (!item) return 'I can’t spot anything else. Tap Check my choices.';
    if (!item.reason) return `Look again at “${item.text}”. ${project ? 'Does it tell us who or where someone is?' : 'Is this part putting you under pressure or asking for something private?'}`;
    return `Look at “${item.text}”. ${item.reason}`;
  }

  function why() {
    if (explanation) return explanation;
    if (!inspecting) return history.at(-1) ?? `Talking in private gives ${challenge.person} a chance to tell you how they feel.`;
    return project ? 'I nearly missed what was in the background. Can you spot anything that tells people where we are?' :
      'Anyone can write a friendly greeting. What are they asking you to do?';
  }

  return {
    selected, history, clue, why,
    get inspecting() { return inspecting; },
    get feedback() { return feedback; },
    get step() { return steps[history.length]; },
    toggle(index) {
      const item = details[index];
      if (selected.has(index)) selected.delete(index);
      else selected.add(index);
      explanation = item.reason || `“${item.text}” ${project ? 'doesn’t identify anyone here.' : 'isn’t a warning sign on its own.'}`;
      feedback = '';
    },
    check() {
      const item = missed();
      if (item) {
        feedback = item.reason ? (project ? 'A private detail is still visible.' : 'There’s still a warning sign to find.') :
          `Take another look at “${item.text}”. Try undoing that choice.`;
        explanation = item.reason || feedback;
        return;
      }
      inspecting = false;
      feedback = '';
      explanation = details.filter(item => item.reason).map(item => item.reason).join(' ');
    },
    choose(index) {
      const [, outcome, safe] = this.step.choices[index];
      explanation = outcome;
      if (safe) {
        history.push(outcome);
        feedback = '';
      } else {
        feedback = `${outcome} Try another choice.`;
      }
    }
  };
}

function inspection(challenge, state) {
  const { project, sender, details } = challenge;
  const tiles = details.map((item, i) => {
    const marked = state.selected.has(i);
    const action = project ? (marked ? 'Uncover' : 'Cover') : (marked ? 'Unmark' : 'Flag');
    const label = project && marked ? `${icon('shield')} Hidden` :
      `${item.image ? `<img alt="" src="${item.image}">` : ''}${item.text}`;
    return `<button data-item="${i}" aria-label="${action}: ${item.text}" aria-pressed="${marked}">
      ${!project && marked ? icon('flag') : ''}${label}</button>`;
  }).join('');
  if (project) return `<div class="snapshot" role="group" aria-label="Pretend photo">
      <img src="${lessons[project].image}" alt="${lessons[project].name} model">
      ${tiles}
    </div>`;
  return `<div class="inbox" role="group" aria-label="Pretend message">
    <strong>${icon('chat')} From: ${sender}</strong>${tiles}</div>`;
}

export function safety(root, challenge, band, index) {
  const { project, details, person, situation } = challenge;
  let state = safetyCase(challenge);
  const picture = project ? 'Photo preview' : 'Practice inbox';
  const operation = project ? 'Cover' : 'Flag';
  root.innerHTML = `<section class="panel field">
      <h2>${person ? `A message from ${person}` : picture}</h2>
      <div class="case-scene"></div>
      <p class="practice">${icon('shield')} Nothing you do here gets sent or posted.</p>
    </section>
    <section class="panel controls">
      <div class="decision"></div>
      <div role="status" class="case-status"></div>
      <div class="case-tools">
        <button data-help="clue">${icon('bulb')} Clue</button>
        <button data-replay>${icon('repeat')} Start again</button>
      </div>
    </section>`;
  const scene = root.querySelector('.case-scene');
  const decision = root.querySelector('.decision');
  const status = root.querySelector('.case-status');

  function draw() {
    scene.innerHTML = person ? `<img class="story-art" src="kindness.svg" alt="">
      <p class="situation"><strong>${person}:</strong> “${situation}”</p>` : inspection(challenge, state);
    if (details && !state.inspecting) {
      for (const button of scene.querySelectorAll('button')) button.disabled = true;
      scene.insertAdjacentHTML('beforeend', `<p class="outcome">${details.filter(item => item.reason).map(item => item.reason).join(' ')}</p>`);
    }
    const log = state.history.map(outcome => `<p class="outcome">${outcome}</p>`).join('');
    if (state.inspecting) {
      const count = details.filter(item => item.reason).length;
      decision.innerHTML = `<h2>${operation} ${count} ${project ? 'private details' : count === 1 ? 'warning sign' : 'warning signs'}</h2>
        <p>Tap again to undo. ${project ? 'Look for names, places or people who haven’t agreed.' : 'Look for pressure, surprises or private requests.'}</p>
        <p class="count">${state.selected.size} ${project ? 'covered' : 'flagged'}</p>
        <button class="primary" data-check>Check my choices ${icon('arrow')}</button>`;
    } else if (state.step) {
      const step = state.step;
      const answers = step.choices.map(([text], i) =>
        `<button data-answer="${i}">${text}</button>`);
      const offset = (index + band + state.history.length) % answers.length;
      answers.push(...answers.splice(0, offset));
      decision.innerHTML = `${log}<h2 tabindex="-1">${step.prompt}</h2>
        <div class="answers">${answers.join('')}</div>`;
    } else {
      const summary = person ? `You stood by ${person} and got help.` :
        project ? `You covered ${state.selected.size} private details and chose who could help.` :
        `You spotted ${state.selected.size === 1 ? 'the warning sign' : 'both warning signs'} and stopped to check.`;
      decision.innerHTML = `<h2 tabindex="-1">Case solved!</h2>
        <div class="feedback success">Navi: ${summary}</div>${log}
        <a class="button primary" href="#safety">Back to eSafety HQ ${icon('arrow')}</a>`;
    }
    status.textContent = state.feedback ? `Navi: ${state.feedback}` : '';
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.hasAttribute('data-help')) return;
    const { item, answer } = button.dataset;
    if (item !== undefined) {
      state.toggle(Number(item));
      draw();
      scene.querySelector(`[data-item="${item}"]`).focus({ preventScroll: true });
      return;
    }
    if (button.hasAttribute('data-replay')) state = safetyCase(challenge);
    else if (button.hasAttribute('data-check')) state.check();
    else if (answer !== undefined) state.choose(Number(answer));
    if (state.feedback) {
      status.textContent = `Navi: ${state.feedback}`;
      status.scrollIntoView({ block: 'nearest' });
      return;
    }
    draw();
    const target = state.inspecting ? scene.querySelector('button') : decision.querySelector('h2');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
  });
  draw();
  return { clue: () => state.clue(), why: () => state.why() };
}
