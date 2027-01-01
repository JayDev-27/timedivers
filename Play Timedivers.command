#!/bin/zsh
# Keep the same origin on every launch so local case saves stay available.
cd -- "${0:A:h}" || exit 1
exec python3 tools/serve.py --open
