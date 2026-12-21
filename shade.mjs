import { materials, shapes } from './lessons.mjs';
import { testDesign } from './engine.mjs';
import { icon, focusControl } from './ui.mjs';

const cups = count => `${count} ${count === 1 ? 'cup' : 'cups'}`;

function scene(design, tested, senior) {
  const slope = design?.shape === 1;
  const start = slope ? 124 : 48;
  const right = slope ? 172 : 126;
  const shaded = tested ? design.shade : 0;
  const water = tested && senior ? design.water : 0;
  return `<svg class="scene" viewBox="0 0 600 410" role="img" aria-label="Reading corner with ${shaded} of 5 mats in shadow${senior ? ` and ${cups(water)} of rainwater in the tank` : ''}">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#86d9f9"/><stop offset="1" stop-color="#e5f8ea"/></linearGradient>
      <pattern id="fence" width="42" height="105" patternUnits="userSpaceOnUse" y="164">
        <path d="M0 107V13L17 0l17 13v94" fill="#ffdf9c" stroke="#ae7541" stroke-width="3"/>
      </pattern>
      <pattern id="mesh" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 6h12M6 0v12" stroke="#fff" opacity=".65" stroke-width="2"/>
      </pattern>
    </defs>
    <path fill="url(#sky)" d="M0 0h600v262H0z"/>
    <g fill="white"><path d="M140 72q11-27 38-23 32-50 76-6 38-2 47 29Z"/><path d="M392 48q22-28 43-18 34-38 62 2 31-6 45 16Z"/></g>
    <g fill="#ffce39" stroke="#e79721" stroke-width="4" stroke-linecap="round">
      <circle cx="70" cy="63" r="32"/><path d="M70 9v11m0 86v13M17 63h10m86 0h12M32 25l8 8m60 60 9 9m0-76-9 9M32 102l8-9"/>
    </g>
    <path fill="#69bc69" d="M0 146q88-52 149 35 52-48 121 2 189-52 330 25v78H0z"/>
    <path fill="#955334" d="M523 248l6-136 22-37 13 173z"/>
    <path fill="#459b5b" d="M600 156q-55 25-78-16-80 18-56-49 6-23 40-24 32-68 94-30z"/>
    <path d="M0 208h600v23H0" fill="#cd9555"/>
    <path fill="url(#fence)" d="M0 164h600v100H0z"/>
    <path fill="#a6d963" d="M0 255q320-20 600 0v155H0z"/>
    <path stroke="#729f40" stroke-width="4" fill="none" d="M4 290l8 9 5-12m160-18 9 8 4-11m320 100 8 10 7-13M35 381l6 9 8-10m226 3 6 9 8-10"/>
    <g stroke="#343240" stroke-width="4" stroke-linejoin="round">
      ${Array.from({ length: 5 }, (_, i) => `<g transform="translate(${50 + i * 88} 300)">
        <rect width="75" height="56" rx="11" fill="${i % 2 ? '#ffaa60' : '#fff0ac'}"/>
        <path fill="white" stroke-width="3" d="M14 15q12-5 23 2 12-7 24-2v26q-12-6-24 2-11-8-23-2zM37 17v25"/>
      </g>`).join('')}
      ${tested ? `<path d="M${480 - shaded * 88} 280H468l22 90H${480 - shaded * 88}Z" fill="#243567" fill-opacity=".58" stroke-dasharray="8 6"/>` : ''}
      ${design ? `<path fill="#f3b363" d="M${start} 115h13v181h-13zM460 125h13v171h-13z"/>
        <path d="M${start} 100L466 ${right - 24}l34 38L${start - 24} 143Z" fill="${materials[design.material].colour}"/>
        <path d="M${start} 100L466 ${right - 24}l34 38L${start - 24} 143Z" fill="${design.material === 0 ? 'url(#mesh)' : 'none'}"/>
        <path d="M${start - 24} 143L500 ${right + 14}v14L${start - 24} 157Z" fill="#fff4d4"/>` : ''}
      ${senior ? `<path d="M512 223h69v121h-69z" fill="#eefaf5"/>
        <path d="M515 341h63v-${water * 28}h-63Z" stroke="none" fill="#238ddd"/>
        <path d="M512 313h17m-17-28h17m-17-28h17" stroke-width="3"/>
        ${design ? `<path d="M498 ${right + 15}h48v50" fill="none" stroke-width="9" stroke="#425f73"/>` : ''}
        ${water ? `<path d="M548 207q-15 12 0 15 13-4 0-15" fill="#238ddd" stroke-width="2"/>` : ''}` : ''}
    </g>
    ${tested && senior ? `<path d="M320 32l-9 20m35 9-9 20m44-44-9 20m62 5-9 20m-22 4-9 20m69-19-9 20" stroke="#1983c7" stroke-width="5" stroke-linecap="round"/>` : ''}
  </svg>`;
}

export function shade(root, brief, senior) {
  const fabrics = materials.slice(0, senior ? 3 : 2);
  let material = 0;
  let shape = 0;
  let built = false;
  let tested = false;
  let last;
  let previous;
  let compared = false;
  const design = () => testDesign(brief, material, shape);
  const label = model => `${shapes[model.shape].name} roof with ${materials[model.material].name.toLowerCase()}`;
  const measures = model => `${model.shade} of 5 mats shaded${senior ? `, ${cups(model.water)} collected, $${model.cost} spent` : ''}`;
  const target = `Shade at least ${brief.shade} mats${senior ? ` and collect at least ${cups(brief.water)} of rain for the garden. You have $${brief.budget} to spend` : '. Try both fabrics on the same roof'}.`;

  function clue() {
    const model = design();
    if (!senior && last && !compared && last.material === material) return `Keep the ${shapes[shape].name.toLowerCase()} roof. Try ${materials[1 - material].name} so we can compare it with ${materials[material].name}.`;
    if (senior && model.cost > brief.budget) return `That’s $${model.cost - brief.budget} over budget. A sloping roof costs $1 less than a wide one.`;
    if (model.shade < brief.shade) return `You need ${brief.shade - model.shade} more shaded ${brief.shade - model.shade === 1 ? 'mat' : 'mats'}. ${material === 0 ? 'Which fabric blocks more sun than mesh?' : 'A wide roof covers one extra mat.'}`;
    if (senior && model.water < brief.water) return `We need ${cups(brief.water - model.water)} more. A slope sends two extra cups into the tank.`;
    if (tested) return 'We’ve got enough shade. Could another roof work too?';
    return built ? 'Test the model and count the dark mats.' : 'Build the roof first. How many mats do you think it’ll shade?';
  }

  function why() {
    const model = design();
    const fabric = materials[material];
    return `In our model, ${fabric.name.toLowerCase()} shades ${fabric.shade} mats. ${shape === 0 ? 'The wide roof covers one extra mat.' : 'The slope adds no extra shade.'}${senior ? ` The fabric catches ${cups(fabric.water)} and the roof adds ${cups(shapes[shape].water)}.` : ''}`;
  }

  function response(model) {
    if (!built) return 'Navi: See those five sunny reading mats? Pick a fabric and roof, then build your model.';
    if (!tested) return `Navi: The ${label(model).toLowerCase()} is up! Tap Test to see where the shadow lands.`;
    if (!senior && !compared) return `Navi: ${model.shade} mats are in the shade. ${clue()}`;
    if (!model.success) return `Navi: ${clue()}`;
    return `Navi: Your ${materials[material].name.toLowerCase()} canopy shaded ${model.shade} mats! ${senior ? `You collected ${cups(model.water)} for the garden and stayed within budget.` : 'Which fabric gave us more shade?'}`;
  }

  root.innerHTML = `<section class="panel field">
      <h2>The reading corner</h2><p>${target}</p>
      <div class="model"></div>
      <div class="feedback" role="status"></div>
      <p class="reflection" hidden>What would you change, and why? Tell a friend or think it through.</p>
    </section>
    <section class="panel controls">
      <div class="options"></div>
      <div class="actions"><button class="primary" data-build>${icon('tools')} Build</button>
        <button class="primary" data-test>${icon('sun')} Test</button>
        <button data-help="clue">${icon('bulb')} Clue</button></div>
      <div class="comparison"></div>
      <p class="note"><strong>How the model works:</strong> Add the fabric and roof numbers. ${senior ? 'The sun and rain stay the same each time. We count the water in the tank in cups.' : 'The sun stays still. Dark mats are shaded.'} A real shelter might work differently.</p>
    </section>`;
  const find = selector => root.querySelector(selector);
  function choices(items, type, selected) {
    return items.map((item, i) => {
      const locked = !senior && last && (type === 'shape'
        ? (!compared || material !== last.material)
        : shape !== last.shape);
      return `<button data-key="${type}${i}" data-${type}="${i}" aria-pressed="${i === selected}" ${locked && i !== selected ? 'disabled' : ''}>
        <strong>${i === selected ? '✓ ' : ''}${item.name}${senior ? ` ($${item.cost})` : ''}</strong>
        <span>${type === 'shape' ? '+' : ''}${item.shade} ${item.shade === 1 ? 'mat' : 'mats'}${senior ? `, ${cups(item.water)}` : ''}</span>
      </button>`;
    }).join('');
  }
  function draw() {
    const key = document.activeElement?.dataset.key;
    const model = design();
    find('.model').innerHTML = scene(built ? model : null, tested, senior)
      + (tested ? `<strong>${measures(model)}</strong>` : '');
    find('.feedback').textContent = response(model);
    find('.feedback').classList.toggle('success', tested && model.success && (senior || compared));
    find('.reflection').hidden = !tested;
    find('.options').innerHTML = `<h2>Canopy material</h2><div>${choices(fabrics, 'material', material)}</div>
      <h2>Roof shape</h2><div>${choices(shapes, 'shape', shape)}</div>
      <p>${senior ? `Cost: $${model.cost} of $${brief.budget}.${model.cost > brief.budget ? ' That’s over budget.' : ''}` : last && !compared ? 'Keep the roof. Swap fabrics to compare.' : 'Change one feature at a time.'}</p>`;
    if (key) focusControl(find('.options'), key);
    find('[data-test]').disabled = !built || tested;
    find('[data-build]').disabled = built;
    const comparison = tested ? previous : last;
    find('.comparison').innerHTML = comparison ? `<b>Previous test:</b> ${label(comparison)}. ${measures(comparison)}.` : '';
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.hasAttribute('data-help')) return;
    const action = button.dataset;
    if ('build' in action) built = true;
    else if ('test' in action) {
      previous = last;
      last = design();
      if (previous && previous.material !== material && previous.shape === shape) compared = true;
      tested = true;
    } else {
      if (button.getAttribute('aria-pressed') === 'true') return;
      if ('material' in action) material = Number(action.material);
      if ('shape' in action) shape = Number(action.shape);
      built = tested = false;
    }
    draw();
    if ('build' in action) find('[data-test]').focus({ preventScroll: true });
    if ('test' in action) find('.field').scrollIntoView({ block: 'nearest' });
  });
  draw();
  return { clue, why };
}
