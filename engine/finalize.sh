#!/bin/bash
# Render + sound design + music for the given episodes. usage: engine/finalize.sh <ep>...
set -e; cd "$(dirname "$0")/.."; LOOP=brand/sound/loop-C.mp3
for e in "$@"; do
  E=episodes/$e
  if [[ $e == L* ]]; then
    (cd engine/long && node render_long.js ../../$E --workers 4 --tail 20)
    node engine/events.js $E --long --tail 20
    python3 engine/sfx.py $E
    python3 engine/music.py $E/youtube.mp4 $LOOP -21 $E/youtube-final.mp4 $E/sfx.wav
    # Facebook cut from the final mix so music+sfx carry over
    (cd engine/long && SRC=youtube-final.mp4 python3 fbcut.py ../../$E 0,2,4,7)
  else
    (cd engine && node render.js ../$E --workers 3)
    node engine/events.js $E
    python3 engine/sfx.py $E
    python3 engine/music.py $E/short.mp4 $LOOP -20 $E/short-final.mp4 $E/sfx.wav
  fi
  echo "FINAL $e"
done
