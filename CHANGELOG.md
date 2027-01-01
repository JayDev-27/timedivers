# Changelog

All notable changes to Timedivers are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
aims to follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- First-person fallback messaging in the README/SUPPORT FAQ for builds without
  the optional local `references/` studies.

### Fixed

- Texture and player-model loading now degrade gracefully when the optional
  `references/` folder is absent (public builds), instead of erroring.
- `plan/tests/check_plan.py --verify-files` skips the character/visual asset
  checks when `references/` is not present, so `npm test` passes on a fresh
  clone of the public repository.

## [0.3.0] — 2027-01-01

### Added

- Initial public release of **Timedivers** (formerly developed as *Third
  Print*), an unofficial Link Click fan game set in Egret Ward.
- Six original cases (18 photographic frames): photograph evidence in any
  order (two subjects per stop), deduce the correct time and clues, then dive
  in sequence — observe twice, intervene on the third dive.
- Explorable district: streets, shops and interiors, harbor and piers,
  hospital, cinema and studio; citizens with daily routines.
- Bicycles/scooters, bus 07, and harbor launches; district map and goal guide.
- Camera system with focus, viewfinder modes, free photography, photo album
  with JPEG export, and postcards.
- Day cycle (five periods), rain, synthesized sound effects.
- Settings: render quality, look sensitivity/inversion, reticle, subtitles,
  control hints, full screen.
- Per-case browser saves (`localStorage`).

[Unreleased]: https://github.com/JayDev-27/timedivers/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/JayDev-27/timedivers/releases/tag/v0.3.0
