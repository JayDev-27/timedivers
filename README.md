<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo.svg">
    <img src="docs/assets/logo-dark.svg" width="96" height="96" alt="Timedivers logo">
  </picture>
</p>

<h1 align="center">TIMEDIVERS</h1>

<p align="center">
  <strong>Three photographs. Three chances to enter the past. Only the last moment can change what happened.</strong><br>
  An explorable browser mystery set in Egret Ward — a Link&nbsp;Click fan game.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/JayDev-27/timedivers?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/JayDev-27/timedivers/actions/workflows/test.yml"><img src="https://github.com/JayDev-27/timedivers/actions/workflows/test.yml/badge.svg" alt="CI tests"></a>
  <img src="https://img.shields.io/badge/Three.js-r188-black?style=flat-square" alt="Three.js r188">
  <img src="https://img.shields.io/badge/WebGL-2-ff9e63?style=flat-square" alt="WebGL 2">
</p>

<p align="center">
  <img src="docs/assets/banner.jpg" alt="Egret Ward at dusk, outside Yuguang Studio" width="100%">
</p>

Six original cases unfold across a living district of streets, shops, a harbor, and quiet interiors. Photograph the evidence, step into each print at exactly the right time, gather what the people inside remember — then, on the third dive, change the one moment that matters.

> **Unofficial fan project.** *Timedivers* is an independent work inspired by *Link Click* (时光代理人). It is not affiliated with or endorsed by the rights holders. See [Credits](#credits-and-license) and [`CREDITS.md`](CREDITS.md).

---

## Demo walkthrough

<p align="center">
  <img src="docs/assets/walk.gif" alt="Walking through Egret Ward in first person" width="720">
</p>

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/assets/screenshots/street.jpg" alt="Copper Spoon noodle house on a sunny afternoon"><br><sub>Copper Spoon, afternoon</sub></td>
    <td width="50%"><img src="docs/assets/screenshots/harbor.jpg" alt="Sea Wall at dusk overlooking the harbor"><br><sub>Sea Wall, dusk</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/assets/screenshots/night-rain.jpg" alt="Salt Arcade at night in the rain"><br><sub>Salt Arcade, night rain</sub></td>
    <td width="50%"><img src="docs/assets/screenshots/camera.jpg" alt="Camera viewfinder framing a shopfront"><br><sub>Camera mode</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/assets/screenshots/in-the-print.jpg" alt="Inside a photograph, examining evidence at a noodle counter"><br><sub>Inside the print</sub></td>
    <td width="50%"><img src="docs/assets/screenshots/holding-the-print.jpg" alt="Holding a developed photograph during a dive"><br><sub>The print holds the past</sub></td>
  </tr>
</table>

## Features

| | |
| --- | --- |
| **Six cases, eighteen prints** | Each case has three photographic frames. Capture them in any order, choosing between two subjects at every stop. |
| **Dive in sequence** | Enter prints in order. Find the exact time, compare three clues, and reconstruct what really happened. The first two dives are for observation — the third lets you intervene. |
| **A living district** | Streets, interiors, lifts, shops, a cinema, a hospital and a harbor, with citizens going about their day. Free-roam mode lets you explore without a case. |
| **Daylight and weather** | Five times of day (dawn to night) and shifting rain (`T` / `Y`). The district — and some evidence — changes with the light. |
| **Two playable partners** | Switch between Cheng Xiaoshi and Lu Guang in the present. During a dive, Lu reads the photo at home and can guide Cheng to a trace. |
| **Sound and dialogue** | Sampled footsteps respond to terrain, speed and rain. The local edition includes English dialogue for all three leads. Adjust footsteps, dialogue and ambience separately in Settings. |
| **Getting around** | Walk or run, ride a bicycle or scooter (`B`), catch bus 07, or board a harbor launch. First- and third-person views (`V`). |
| **The camera is the mechanic** | Focus (`F`), shoot (`Space`), keep a photo album (`P`), save free-roam prints as JPEGs, and even mail a postcard from your own photograph. |
| **Your progress, your browser** | Each case saves separately in your browser profile — no account, no server saves. |

## Field guide

Open [the field guide](plan/index.html) locally in a browser. It works from disk and includes the [district map](plan/maps/Egret-Ward.svg), 30 detailed locations, 39 floor surveys, six walking routes, story choices, the production plan and a first-play worksheet. The study viewer in [plan/atlas](plan/atlas/index.html) also works with just the location captures. An optional local archive adds comparison views and source records. Story pages hide solutions behind disclosure controls.

## How to play

1. Choose **Start story**, **Case files**, or **Free roam** on the title screen.
2. Press `J` to open the case file and see where the evidence is.
3. Follow the goal needle or open the map with `M`. Select a place to preview the route, inspect its floors or travel. Press `/` to search. Zoom with the wheel and drag to pan.
4. Press `C` to raise the camera, `F` to focus, and `Space` to take the photograph.
5. Study the print in the file. Choose a time to return to Yuguang Studio. When both hands are raised, press `Space` or click **Clap hands**. Skipping stops at this moment. Press `Esc` before the strike to keep the print and try later.
6. Examine traces inside the print (`E`). Press `K` to switch to Lu, click a marker on your photo or select a trace with the arrows. Use `Z` to enlarge it, then press `E` to guide Cheng to it. The last trace opens after the first two. Use `K` to return without moving.
7. Compare your evidence. The third print is your chance to change the outcome.

A missed focus costs no film. Try the camera on the console in the studio lounge for a group portrait. Press `E`, choose a pose with `1–3` and press `Space`. The portrait and the long-lens view at Basin Steps go into your personal album and preserve your case exposures. Full controls are also in `Esc → Controls` in-game.

<details>
<summary><strong>All controls</strong></summary>

| Action | Keys |
| --- | --- |
| Walk / steer | `W A S D` (or arrow keys) |
| Run / pedal faster | `Shift` |
| Capture pointer · Toggle capture · Look without capture | Click the 3D scene · `Tab` · drag |
| Switch Cheng / Lu · More actions | `K` · `Q` |
| At home with a case print | `Space` to skip to the clap, then `Space` or `E` to clap · `Esc` to cancel |
| Lu’s view inside a print | Click a marker, `1–3` or arrows to select · `Z` to enlarge · `Space` to look up · `L` to listen · `E` to guide Cheng · `K` to return |
| Use, talk, board, stand up | `E` |
| First / third person | `V` |
| Bicycle / scooter | `B` |
| Return to the studio | `R` |
| Open case file | `J` |
| Camera up/down · Shutter · Focus | `C` · `Space` · `F` |
| Zoom · Aperture · Exposure | Wheel or `1 2` · `[ ]` · `− +` |
| Manual focus · Focus lock · Cycle display · Reset lens | `, .` · `X` · `H` · `0` |
| Evidence guide · Repeat Lu Guang’s latest clue | `G` · `L` |
| Inspect a clue · Move an object · Next clue | `E` · `Space` · `F` |
| Photo album · Enlarge · Pan | `P` · `Z` · drag |
| District map · Cycle small map · More actions | `M` · `N` · `Q` |
| Change time of day · Rain | `T` · `Y` |
| Pause / settings | `Esc` |
| On wheels: steer · pedal/reverse · brake · bell/horn | `A D` · `W S` · `Space` · `H` |
| Bus stop 1–7 · Pier 1–3 | `1–7` · `1–3` |

</details>

## Tech stack

| Layer | Choice |
| --- | --- |
| Rendering | [Three.js](https://threejs.org) r188 (vendored in `vendor/`), WebGL 2 |
| Code | Vanilla JavaScript ES modules — **no build step**, no framework |
| UI | Hand-written HTML/CSS, Barlow Condensed / Manrope / Playfair Display |
| Data | JSON case/evidence data in `plan/data/` |
| Server | Python 3 standard library (`tools/serve.py`, port 5173) |
| Tests | Node 18+ unit tests (`tools/case-tests.mjs`), Python design checks (`plan/tests/check_plan.py`), Playwright end-to-end playback (`tools/browser.cjs`) |
| Assets | Poly Haven skies, materials and models, recorded foley, rendered ambience and Web Audio effects. Full register in [`CREDITS.md`](CREDITS.md) |

## Installation & quick start

On a Mac with Python 3, double-click **Play Timedivers.command** in the project folder. It starts or reuses the local preview and opens the game. For other systems, run `python3 tools/serve.py` in the project folder.

**Requirements:** a desktop browser with JavaScript and WebGL 2, and Python 3 to serve the game. Node.js 18+ is only needed for the test suite.

```bash
git clone https://github.com/JayDev-27/timedivers.git
cd timedivers
npm start           # serves the game with Python 3
```

Then open **http://127.0.0.1:5173/** and pick **Start story** — or press `J` in free roam to browse the case files.

**Local and portable editions**

The local server picks up optional recordings and art from `references/`. The three leads use synthetic voices for 314 original lines in this workspace. Other characters use captions. Play with `?portable&title` to check the game without the private library. The built-in rigs support both leads in first and third person. Local views of the district fill the frames, projector and album in the portable edition.

The recording sheet comes from `node tools/voice-sheet.mjs output/dialogue.json`. The private master is `references/13_performances/dialogue.json`. Speech plays locally. There is no cloud key or microphone access in the game. Run `node tools/release.mjs --full` from the complete workspace for the voiced Cloudflare build. This publishes the rendered dialogue, player model and selected in-game images. Keep source samples and credentials private. Omit `--full` for the portable build.

<details>
<summary><strong>Running the tests</strong></summary>

```bash
npm install                  # Playwright, for the browser test only
npm test                     # case rules, route pairs, harbor, floors, drawings
npm run test:guide           # offline guide, atlas and responsive layouts
npm run test:map             # movement, floor UI, scope and group portraits
npm run test:controls        # pointer, audio, partners, clap, reader and hand contact
npm run test:browser         # end-to-end playback in headless Chrome
```

The browser test expects the game server on port 5173 (`npm start` in another terminal) and a Chrome/Chromium install; in CI it runs with `BROWSER=bundled`. Set `CAPTURE=1` to save stills of every case step into `output/checks/`.

On Node 24 the same scripts also run with `node --run test`, `node --run test:guide` and `node --run test:map`. Use `node tools/check-atlas.cjs --decode` to check every optional study in Chrome. The six guided files have three ending routes. Use `ALT=1 ROUTE=partial` and `ROUTE=unchanged` with the browser script to test the alternatives. A measured first play requires a fresh player. [Record timings here](plan/tests/session.csv).

After moving a building, collision volume, seat or field action, start the server, run `node tools/survey.cjs`, then `npm run guide`. The latter regenerates the diagrams, offline data and optional private archive index. Edit the JSON and scene scripts directly. The guide data is generated. The local print export also uses captures in `output/playtest/` via `node tools/print-book.cjs`.

</details>

## Project structure

```text
timedivers/
├── index.html            # title screen, HUD, menus
├── src/                  # game code (vanilla ES modules)
│   ├── main.js           # boot, input, camera, transport
│   ├── engine.js         # renderer, materials, texture/model loading
│   ├── journal.js        # case files, photography and dives
│   ├── investigation.js  # case rules (exposure, clues, deductions)
│   ├── actor.js          # player, gait and first/third person
│   ├── pause.js          # settings + controls reference
│   └── …                 # district builders: harbor, shops, interiors, citizens…
├── plan/
│   ├── index.html        # field guide and production plan
│   ├── atlas/            # offline study viewer and comparison
│   ├── maps/             # district, case routes and floor drawings
│   ├── data/             # cases, evidence, reconstructions, street graph (JSON)
│   └── tests/            # design/data validation
├── tools/                # dev server, tests, capture and asset tools
├── assets/               # runtime art (CC0 models/materials/skies, UI)
├── vendor/               # Three.js r188 + add-ons (MIT)
├── docs/assets/          # README banner, logo and screenshots
└── CREDITS.md            # complete asset/license register
```

## Contributing

Contributions are welcome — see [`CONTRIBUTING.md`](CONTRIBUTING.md) for setup, testing, and the asset policy (cleared licenses only; never commit `references/`). Please also read the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

- **Help & questions:** [`SUPPORT.md`](SUPPORT.md)
- **Bugs & security:** [`SECURITY.md`](SECURITY.md) — please report vulnerabilities privately, not in public issues.

## Credits and license

- **Code & original data:** MIT License — see [`LICENSE`](LICENSE).
- **Third-party assets** keep their own licenses (CC0, MIT, CC-BY, SIL OFL); every source is registered in [`CREDITS.md`](CREDITS.md). Three.js is © the Three.js authors, MIT (`vendor/THREE-LICENSE`).
- **Disclaimer:** an unofficial fan project inspired by *Link Click*. No affiliation or endorsement by the series' creators or rights holders; underlying series rights are not cleared for public redistribution, which is why those materials ship separately from this repository.

<p align="center"><sub>Timedivers · Egret Ward — three photographs, one chance to change the past.</sub></p>
