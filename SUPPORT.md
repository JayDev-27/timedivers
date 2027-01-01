# Support

Timedivers is a small open-source fan project. Here is how to get help.

## Before asking

1. **Read the quick-start** in the [README](README.md) and the "How to play"
   section — most questions are answered there.
2. In-game, press `Esc → Controls` for the full key list, and `J` for your
   current case file. `M` opens the district map and the goal needle points
   to your next subject.
3. Check the existing
   [issues](https://github.com/JayDev-27/timedivers/issues) and
   [discussions](https://github.com/JayDev-27/timedivers/discussions).

## Common issues

### The page is blank / “Enable JavaScript … WebGL 2”
Timedivers needs a desktop browser with WebGL 2 and JavaScript enabled, served
over HTTP — opening `index.html` directly from disk (`file://`) will not work.
Start the local server instead:

```bash
npm start
# then open http://127.0.0.1:5173/
```

### “The district could not load”
Usually a WebGL context problem or a server on the wrong port. Reload in a
WebGL-2-capable browser, and make sure nothing else is using port 5173
(`python3 tools/serve.py` prints the address it binds to).

### My progress disappeared
Saves live in your browser profile, **per case**, for the exact origin
(address + port) you played on. Playing on `127.0.0.1:5173` and
`localhost:5173`, or after clearing site data, starts fresh. This is by
design; there is no cloud save.

### Third-person mode / some framed pictures are missing
Expected in the public build. The player model and in-world series prints come
from optional local studies under `references/`, which are not redistributed
with this repository (their underlying rights are uncleared). The game falls
back to first person and blank frames automatically. Everything else —
cases, district, camera, vehicles, weather — is complete.

### Mouse look does nothing
Press `Tab` to lock/release the pointer (see the `Capture`/`Mouse look`
button in the HUD's **More** menu). Without pointer lock you can drag to look
or use the arrow keys.

## Asking for help

- **Questions & discussion:** use
  [GitHub Discussions](https://github.com/JayDev-27/timedivers/discussions).
- **Bugs:** open an issue with the bug-report template. Include your browser,
  steps to reproduce, and any console errors (`F12` → Console).
- **Security problems:** do **not** open a public issue — follow
  [SECURITY.md](SECURITY.md).

There is no paid support and no guaranteed response time; the maintainer
reviews reports as time allows. Clear, reproducible reports get fixed fastest.
