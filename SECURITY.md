# Security policy

## Supported versions

Only the latest release is supported with security fixes.

| Version | Supported |
| --- | --- |
| 0.3.x | ✅ |
| < 0.3.0 | ❌ |

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

Use GitHub's private vulnerability reporting:

<https://github.com/JayDev-27/timedivers/security/advisories/new>

Alternatively, contact the maintainer (**@JayDev-27**) privately on GitHub.

Please include:

- A description of the issue and its impact
- Steps to reproduce (URL parameters, case id, browser and WebGL details)
- Any proof-of-concept you are comfortable sharing

We will acknowledge reports on a best-effort basis, investigate, and coordinate
a fix and disclosure timeline with you. Please give us reasonable time to
resolve the issue before disclosing it publicly.

## Notes for players

Timedivers runs entirely locally: no accounts, no game-data uploads. Progress
and photographs are stored only in your browser's `localStorage` for the
origin you played on. Be aware that switching the port or address (for
example, 5173 vs. a preview port) intentionally presents a different set of
saves, as explained in `SUPPORT.md`.
