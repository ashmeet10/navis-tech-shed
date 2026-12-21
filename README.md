# Navi’s Tech Shed

Navi’s Tech Shed is for Australian students in Years 3 to 6. Pick a year band and tap the rover, the shelter or the computer. Each mission has three challenges for each band.

Start in the [workshop](https://ashmeet10.github.io/navis-tech-shed/), visit [eSafety HQ](https://ashmeet10.github.io/navis-tech-shed/#safety) or choose a challenge in the [Game Arcade](https://ashmeet10.github.io/navis-tech-shed/#arcade).

## Run locally

From the repository root with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> in a browser. The JavaScript modules need HTTP, so opening `index.html` directly won’t work. There’s nothing to install or build. To run the tests, use `node --test` with Node.js 22 or newer.

GitHub Pages deploys this repository from `main` at `/ (root)`. Check the Pages deployment finishes before sharing changes. Assets are relative, routes use hashes and `.nojekyll` keeps the site static.

## Play and privacy

**Rover Rescue** asks children to plan a route and predict where the rover will stop. The orange nose points forwards. If the rover bumps into something, children can change a tile, move it or take it out. Years 5 and 6 can use Repeat to move twice.

**Shade Makers** lets children build a canopy and count the mats in its shadow. Years 3 and 4 compare fabrics on the same roof. Years 5 and 6 also collect rainwater and work within a budget. The numbers are for classroom experiments. They can’t predict how a real shelter will perform.

**Ask Navi** gives clues, explanations and jokes using rules in the browser. The site has no accounts, analytics or chat logs. It doesn’t save answers or send them to an AI service. Changing the mission or year band clears the attempt. The host receives normal page requests. External resources open only when someone follows a link.

Tap the controls or use Tab, Enter and Space. Escape closes a dialogue. Use **Pause motion** under Navi’s greeting to stop the workshop animations. The workshop stays still if your device has reduced motion turned on. The rover still highlights each instruction during play.

## eSafety HQ

All photos, inboxes and conversations are fictional. Students never upload images, enter details, contact another player or submit a report. Incorrect choices explain the consequence and allow a retry without losing earlier decisions. **I need help** opens local guidance, not a reporting service. It points to a trusted adult, [eSafety](https://www.esafety.gov.au/kids/how-esafety-can-help), [Kids Helpline](https://www.kidshelpline.com.au/) (1800 55 1800) and 000 for immediate danger in Australia.

| Mission and eSafety Commissioner source | Years 3 and 4 | Years 5 and 6 |
| --- | --- | --- |
| [Privacy Detective](https://www.esafety.gov.au/kids/I-want-help-with/personal-information-online) | Cover identifying details and check who can help before sharing. | Consider the audience, consent and copies remaining after deletion. |
| [Scam Spotter](https://www.esafety.gov.au/kids/i-want-help-with/how-do-i-know-if-something-fake) | Flag a suspicious request or offer and pause for adult help. | Find two warning signs and check the claim independently. |
| [Kindness Hero](https://www.esafety.gov.au/kids/I-want-help-with/someone-is-being-mean-to-me-online) | Support a friend privately and involve an adult. | Also decide how to show a teacher hurtful text without spreading it. |

For a classroom discussion, use the fictional scenario rather than asking children to disclose personal experiences. Try “What could someone learn from this picture?” or “How could we help without giving the message a bigger audience?”

## Curriculum references

Each mission practises one part of Australian Curriculum v9.0 Technologies. Playing a game doesn’t show that a child has met a whole achievement standard. Open **For families and teachers** in a mission to see what to look for. The links below go to the Australian Curriculum, Assessment and Reporting Authority (ACARA).

| Mission | Band | ACARA source | Focus and limits |
| --- | --- | --- | --- |
| Rover Rescue (Digital Technologies) | Years 3 and 4 | [AC9TDI4P02: Line of sight (Word)](https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/digital-technologies-in-focus/resources/planning/Yr%203%20and%20Yr%204%20Digital%20Technologies%20Line%20of%20Sight%20v9.0.docx) | Follow a sequence and describe what happened. |
| Rover Rescue (Digital Technologies) | Years 5 and 6 | [AC9TDI6P02: Line of sight (Word)](https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/digital-technologies-in-focus/resources/planning/Yr%205%20and%20Yr%206%20Digital%20Technologies%20Line%20of%20Sight%20v9.0.docx) | Write a route that uses a loop. |
| Shade Makers (Design and Technologies) | Years 3 and 4 | [AC9TDE4P04: ACARA work sample](https://www.australiancurriculum.edu.au/resources/work-samples/technologies/digital-technologies/years-3-and-4/ws01-digital-project-rescuing-rapunzel/) | Compare designs against a shade target. Discuss how reusing fabric reduces waste. |
| Shade Makers (Design and Technologies) | Years 5 and 6 | [AC9TDE6P04: Line of sight (Word)](https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/digital-technologies-in-focus/resources/planning/v9%20Year%205%20And%20Year%206%20Design%20and%20Technologies%20Line%20of%20Sight.docx) | Compare shade, water reuse and cost. Discuss which targets the class would set. |

The Queensland Curriculum and Assessment Authority also lists the codes for [Digital Technologies in Years 5 and 6](https://www.qcaa.qld.edu.au/downloads/aciqv9/technologies/curriculum/ac9_tech_digital_yr5-6_as_cd_alignment.pdf) and [Design and Technologies in Years 3 and 4](https://www.qcaa.qld.edu.au/downloads/aciqv9/technologies/curriculum/ac9_tech_design_yr3-4_as_cd_alignment.pdf).

The eSafety missions draw on the Digital Technologies achievement standards in the two ACARA documents linked above. Privacy Detective covers personal data and digital footprints. Scam Spotter helps children recognise risky requests. Kindness Hero gives children a chance to practise agreed ways of working together online. The eSafety Commissioner provides the practical safety advice.

## Artwork and fonts

The workshop, Navi, rover, shelter, gardens, symbols and logo are original SVG illustrations created for this project. No external art is loaded. Bundled [Baloo 2](https://github.com/google/fonts/tree/main/ofl/baloo2) by the Baloo 2 Project Authors and [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) by the Nunito Project Authors are distributed under the SIL Open Font License 1.1; see [Baloo 2 licence](baloo-OFL.txt) and [Nunito licence](nunito-OFL.txt).

## How to add a mission

1. Add a unique key to `lessons.mjs` with a name, subject, intro, image and `next` label. Add `curriculum` and `challenges` entries for both bands. Check each reference on ACARA’s site and give an example of what a child might do. Give both bands the same number of challenges so children can switch bands. For eSafety HQ, use `safety-lessons.mjs` with a `guidance` source.
2. Put testable game rules in a separate module. Add tests under `test/` for failed attempts, retries and the solvability of each challenge.
3. Export a renderer `(root, challenge, band, index)` or reuse `safety` for a photo, message or story. Use `band` 0 for Years 3 and 4 and 1 for Years 5 and 6. Return `clue()` and `why()` functions, plus `stop()` if timers need cleanup. Use `data-help` to open Navi.
4. Register the renderer in `games` in `app.mjs`. The workshop arranges the mission pictures automatically. Set a background with `--scene` on the new `.object` in `style.css`. Safety missions appear in HQ instead. Check the new scene with touch, a keyboard and reduced motion.
