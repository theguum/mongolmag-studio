#!/bin/bash
# brand/master/render.sh <frame name without .js> <out.png> [--tall] [--n 32]   (run from the repo root)
# Renders one sample frame of the master look through engine/still9.js (engine/poster9.html loads kit9.js itself).
# The v8 frame 0-v8-before goes through engine/still.js (the v8 page), with kit9.js in front of it for the caption and chip mock-ups.
f=$1; o=$2; shift 2
if [ "$f" = 0-v8-before ]; then t=$(mktemp --suffix=.js); cat brand/master/kit9.js "brand/master/frames/$f.js" > "$t"; node engine/still.js episodes/L044-tsag "$t" "$o" --scale 1 "$@"; rm -f "$t"
else node engine/still9.js episodes/L044-tsag "brand/master/frames/$f.js" "$o" --scale 1 "$@"; fi
