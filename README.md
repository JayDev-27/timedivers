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
  <a href="https://github.com/JayDev-27/timedivers/releases/tag/v0.3.0"><img src="https://img.shields.io/github/v/tag/JayDev-27/timedivers?label=version&style=flat-square" alt="Version"></a>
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
| **Getting around** | Walk or run, ride a bicycle or scooter (`B`), catch bus 07, or board a harbor launch. First- and third-person views (`V`). |
| **The camera is the mechanic** | Focus (`F`), shoot (`Space`), keep a photo album (`P`), save free-roam prints as JPEGs, and even mail a postcard from your own photograph. |
| **Your progress, your browser** | Each case saves separately in your browser profile — no account, no server saves. |

## How to play

1. Choose **Start story**, **Case files**, or **Free roam** on the title screen.
2. Press `J` to open the case file and see where the evidence is.
3. Travel to a stop (follow the goal needle, or open the district map with `M`).
4. Press `C` to raise the camera, `F` to focus, and `Space` to take the photograph.
5. Reopen the case file (`J`), study the print, pick the correct time, and dive in.
6. Examine clues inside the print (`E`), compare them (`J`), and — on the third dive — change the outcome.

A missed focus costs no film, so experiment freely. Full controls are also in `Esc → Controls` in-game.

<details>
<summary><strong>All controls</strong></summary>

| Action | Keys |
| --- | --- |
| Walk / steer | `W A S D` (or arrow keys) |
| Run / pedal faster | `Shift` |
| Mouse look (lock/free pointer) | `Tab` — or drag to look |
| Use, talk, board, stand up | `E` |
| First / third person | `V` |
| Bicycle / scooter | `B` |
| Return to the studio | `R` |
| Open case file | `J` |
| Camera up/down · Shutter · Focus | `C` · `Space` · `F` |
| Evidence guide | `G` |
| Photo album | `P` |
| District map · Cycle guide | `M` · `N` |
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
| Assets | CC0 Poly Haven skies/materials/models, synthesized sound effects — full register in [`CREDITS.md`](CREDITS.md) |

## Installation & quick start

**Requirements:** a desktop browser with JavaScript and WebGL 2, and Python 3 to serve the game. Node.js 18+ is only needed for the test suite.

```bash
git clone https://github.com/JayDev-27/timedivers.git
cd timedivers
npm start           # serves the game with Python 3
```

Then open **http://127.0.0.1:5173/** and pick **Start story** — or press `J` in free roam to browse the case files.

> **About the public build:** third-person mode and the in-world series prints come from local reference studies whose underlying rights are not cleared for redistribution, so `references/` is not included in this repository. The public build plays in first person and those frames simply stay blank. If you are working from your own local copy of those studies, place them in `references/` (see `references/INDEX.json` in a full local checkout) and everything lights up again. Everything else — all six cases, the district, vehicles, weather, camera — is fully playable as cloned.

<details>
<summary><strong>Running the tests</strong></summary>

```bash
npm install                  # Playwright, for the browser test only
npm test                     # case-logic tests + design/data checks
npm run test:browser         # end-to-end playback in headless Chrome
```

The browser test expects the game server on port 5173 (`npm start` in another terminal) and a Chrome/Chromium install; in CI it runs with `BROWSER=bundled`. Set `CAPTURE=1` to save stills of every case step into `output/checks/`.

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
│   ├── data/             # cases, evidence, reconstructions, street graph (JSON)
│   └── tests/            # design/data validation
├── tools/                # dev server, tests, capture and asset tools
├── assets/               # runtime art (CC0 models/materials/skies, UI)
├── vendor/               # Three.js r188 + add-ons (MIT)
├── docs/assets/          # README banner, logo and screenshots
└── CREDITS.md            # complete asset/license register
```

## Roadmap

- [ ] Replace the optional local reference studies with original, cleared art — restoring third-person mode and in-world prints in the public build
- [ ] Hosted playable demo (GitHub Pages)
- [ ] Prune unused runtime assets and slim the clone (currently ~215 MB of CC0 art)
- [ ] Localization pass (full English/中文 UI parity)
- [ ] More cases in Egret Ward

## Contributing

Contributions are welcome — see [`CONTRIBUTING.md`](CONTRIBUTING.md) for setup, testing, and the asset policy (cleared licenses only; never commit `references/`). Please also read the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

- **Help & questions:** [`SUPPORT.md`](SUPPORT.md)
- **Bugs & security:** [`SECURITY.md`](SECURITY.md) — please report vulnerabilities privately, not in public issues.

## Credits and license

- **Code & original data:** MIT License — see [`LICENSE`](LICENSE).
- **Third-party assets** keep their own licenses (CC0, MIT, CC-BY, SIL OFL); every source is registered in [`CREDITS.md`](CREDITS.md). Three.js is © the Three.js authors, MIT (`vendor/THREE-LICENSE`).
- **Disclaimer:** an unofficial fan project inspired by *Link Click*. No affiliation or endorsement by the series' creators or rights holders; underlying series rights are not cleared for public redistribution, which is why those materials ship separately from this repository.

<p align="center"><sub>Timedivers · Egret Ward — three photographs, three chances to change the past.</sub></p>
