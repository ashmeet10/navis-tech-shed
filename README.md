# Navi’s Tech Shed

A static, touch-friendly workshop for Australian students in Years 3–6. Choose a band and tap the rover or shelter. Game Arcade offers three named challenges per mission per band. The band choices are not separate standards for individual years.

## Run locally

From the repository root with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> in a modern browser. Use HTTP, not `file://`, for JavaScript modules. No build, install, API keys or backend required. Run `node --test` with Node.js 22 or newer for the game logic and challenge checks.

To publish from a local clone with a GitHub CLI login authorised to create repositories and manage Pages, run these **once**, only if the repository does not already exist:

```sh
gh repo create ashmeet10/navis-tech-shed --public --source=. --remote=origin --push
gh api -X POST repos/ashmeet10/navis-tech-shed/pages -f 'source[branch]=main' -f 'source[path]=/'
```

Alternatively create an empty public `navis-tech-shed` repository, push `main`, then choose **Settings → Pages → Deploy from a branch → main → / (root) → Save**. Check the Pages deployment finishes before sharing the URL. Assets are relative, routes use hashes and `.nojekyll` keeps the site static.

## Play and privacy

- **Rover Rescue:** add instructions, predict the final square and run. The orange nose marks the front. A turn rotates in place. Change a numbered tile, move it up or down, or remove it. A bump ends that run, not the program. Years 5–6 can repeat a move twice.
- **Shade Makers:** build and test a canopy, count the shaded mats and compare results. Years 3–4 compare fabrics on one roof before changing shape. Years 5–6 balance shade, a budget and rainwater collection. The fixed sun, additive shade and water scores, and costs are invented classroom rules, not engineering or safety advice. Reflection is a spoken or silent prompt, not a submission.
- **Navi:** clues, explanations and jokes are local rules. There are no accounts, analytics, chat logs, saved answers, external AI calls or third-party embeds. State is in memory; changing mission or band resets the attempt. The hosting provider handles normal page requests. Only following a curriculum link takes the browser to ACARA.
- Use touch or Tab and Enter/Space. Escape closes a dialogue. Reduced motion removes decorative movement and keeps discrete instruction highlights.

## Curriculum references

These are **partial practice opportunities**, not assessment of entire content descriptions, achievement standards or the whole Australian Curriculum v9.0 Technologies learning area. The grown-ups panel gives an observable example for each band. References link to the Australian Curriculum, Assessment and Reporting Authority (ACARA); the three Word documents download from the official site.

| Mission | Band | ACARA source | Focus and limits |
| --- | --- | --- | --- |
| Rover Rescue · Digital Technologies | Years 3–4 | [AC9TDI4P02 · Line of sight (Word)](https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/digital-technologies-in-focus/resources/planning/Yr%203%20and%20Yr%204%20Digital%20Technologies%20Line%20of%20Sight%20v9.0.docx) | Follow and describe a sequence. Branching and iteration are beyond this version. |
| Rover Rescue · Digital Technologies | Years 5–6 | [AC9TDI6P02 · Line of sight (Word)](https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/digital-technologies-in-focus/resources/planning/Yr%205%20and%20Yr%206%20Digital%20Technologies%20Line%20of%20Sight%20v9.0.docx) | Design and revise an algorithm using iteration, not multiple branches. |
| Shade Makers · Design and Technologies | Years 3–4 | [AC9TDE4P04 · ACARA integrated work sample](https://www.australiancurriculum.edu.au/resources/work-samples/technologies/digital-technologies/years-3-and-4/ws01-digital-project-rescuing-rapunzel/) | Evaluate ideas against given criteria. Extend by discussing how reusing fabric reduces waste. |
| Shade Makers · Design and Technologies | Years 5–6 | [AC9TDE6P04 · Line of sight (Word)](https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/digital-technologies-in-focus/resources/planning/v9%20Year%205%20And%20Year%206%20Design%20and%20Technologies%20Line%20of%20Sight.docx) | Evaluate against criteria including water reuse. Negotiating targets is a discussion extension. |

The [Queensland Curriculum and Assessment Authority’s Years 5–6 Digital Technologies mapping](https://www.qcaa.qld.edu.au/downloads/aciqv9/technologies/curriculum/ac9_tech_digital_yr5-6_as_cd_alignment.pdf) and [Years 3–4 Design and Technologies mapping](https://www.qcaa.qld.edu.au/downloads/aciqv9/technologies/curriculum/ac9_tech_design_yr3-4_as_cd_alignment.pdf) corroborate the codes for those two descriptions.

## Artwork and fonts

The workshop, Navi, rover, shelter, gardens, symbols and logo are original SVG illustrations created for this project. No external art is loaded. Bundled [Baloo 2](https://github.com/google/fonts/tree/main/ofl/baloo2) by the Baloo 2 Project Authors and [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) by the Nunito Project Authors are distributed under the SIL Open Font License 1.1; see [Baloo 2 licence](baloo-OFL.txt) and [Nunito licence](nunito-OFL.txt).

## How to add a mission

1. Add a unique key to `lessons.mjs` with a name, subject, intro, image, and two band-indexed lists: `curriculum` and `challenges`. Verify both references on ACARA’s site and include observable evidence. Give each band the same number of named challenges for band switching.
2. Put testable game rules in a separate module. Add tests under `test/` for failed attempts, retries and the solvability of each challenge.
3. Export a renderer `(root, challenge, band)` from a new module. Use `band` 0 for Years 3–4 and 1 for Years 5–6. Return `clue()` and `why()` functions, plus `stop()` if timers need cleanup. Use `data-help` to open Navi.
4. Register the renderer in `games` in `app.mjs`, choose a workshop icon and next-challenge label, then position its `.object` in `style.css` at both sizes. The arcade, band selection and curriculum panel use the catalogue automatically. Check the new scene with touch, a keyboard and reduced motion.
