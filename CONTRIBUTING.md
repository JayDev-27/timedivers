# Contributing to Timedivers

Thanks for helping explore Egret Ward. This guide explains how to set up a
development copy, run the tests, and get changes merged.

## Setup

Requirements:

- Python 3.9+ (serves the game; no dependencies)
- Node.js 18+ (tests and browser automation only)
- A desktop browser with WebGL 2

```bash
git clone https://github.com/JayDev-27/timedivers.git
cd timedivers
npm install     # Playwright for the browser test; the game itself needs no install
npm start       # http://127.0.0.1:5173/
```

There is **no build step**: the browser loads ES modules straight from `src/`
and the vendored Three.js in `vendor/`. Refresh the page to see changes.

## Tests

Run these before opening a pull request:

```bash
npm test                  # case-logic suite + design/data validation
npm run test:browser      # end-to-end playback (server must be running)
```

- `tools/case-tests.mjs` exercises the investigation rules in
  `src/investigation.js` against `plan/data/` (all six cases, every exposure
  order, clue/deduction logic).
- `plan/tests/check_plan.py` validates the case design and street graph, and
  verifies local asset hashes when the optional `references/` folder exists.
- `tools/browser.cjs` plays every case in headless Chrome (guided mode) and
  fails on console errors, page errors, or failed requests. Use
  `BROWSER=bundled node tools/browser.cjs 01` to run just one case with
  Playwright's bundled Chromium, and `CAPTURE=1` to save stills to
  `output/checks/`.

If you change gameplay, case data, or anything visible, run the browser test.
Attach screenshots for UI changes.

## Code conventions

- Vanilla JavaScript ES modules; keep the no-build architecture. Do not add
  runtime dependencies lightly — discuss it in an issue first.
- Match the compact style of the surrounding file (the codebase intentionally
  uses short helper names and dense expressions in `src/`).
- New district content belongs in its own module under `src/` and is wired up
  in `src/main.js`, following the existing builder functions.
- Keep `plan/data/*.json` as the single source of truth for case content;
  derive counts/answers through the tests rather than hard-coding them.

## Asset policy (important)

- **Never commit `references/`** — it holds local study material that is not
  cleared for redistribution and is excluded by `.gitignore`. The public build
  must run (in first person) without it; keep fallbacks working.
- **Never commit `assets/models/`** source dumps — the game loads the
  optimized files in `assets/runtime/` instead.
- New assets must carry a redistribution-friendly license (CC0, MIT, CC-BY,
  SIL OFL). Register every asset in `CREDITS.md` with its author, source URL,
  and license before opening the PR.
- Prefer small, optimized files: the clone is already ~215 MB. Compress
  textures and run models through the existing gltfpack settings in
  `tools/cook_models.py` rather than committing raw sources.

## Pull requests

1. Fork, branch from `main`, keep the change focused.
2. Run `npm test` and, for anything visual or interactive,
   `npm run test:browser`.
3. Fill in the pull-request template (what changed, how you verified it,
   screenshots/GIFs for visual changes).
4. Describe save-data impact if you touch case state — saves live in
   `localStorage`, so avoid renaming storage keys unless migration is handled.

## Reporting bugs

Use the bug-report issue template and include: browser + WebGL support, exact
steps, whether you used `?case=`/URL parameters, and any console errors.
Security issues follow `SECURITY.md` instead — please do not open them publicly.
