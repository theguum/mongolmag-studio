#!/bin/bash
# brand/master/render.sh <frame name without .js> <out.png> [--tall] [--n 32]   (run from the repo root)
# Renders one sample frame of the master look: kit9.js + frames/<name>.js through engine/still9.js (the v8 frame 0-v8-before goes through engine/still.js).
f=$1; o=$2; shift 2; t=$(mktemp --suffix=.js); cat brand/master/kit9.js "brand/master/frames/$f.js" > "$t"
if [ "$f" = 0-v8-before ]; then node engine/still.js episodes/L044-tsag "$t" "$o" --scale 1 "$@"; else node engine/still9.js episodes/L044-tsag "$t" "$o" --scale 1 "$@"; fi; rm -f "$t"
