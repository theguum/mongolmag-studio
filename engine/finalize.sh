#!/bin/bash
# Render + sound design + music for the given episodes. usage: engine/finalize.sh <ep>...
set -e; cd "$(dirname "$0")/.."; LOOP=brand/sound/loop-C.mp3
# One render at a time across all forks (separate file from .render.lock, which some callers wrap around this script).
exec 8>.render.inner.lock; flock 8
node engine/emoji_sync.js   # make sure every emoji used in scenes has its 3D image
for e in "$@"; do
  E=episodes/$e
  if grep -q '"mock": true' $E/timing.json; then echo "$e: practice timing (no voice yet): run engine/story_voice.py first"; exit 1; fi
  if [[ $e =~ ^[LNA][0-9]+- ]]; then   # 16:9 long video: L = regular, N = «Намтар», A = «21 аймаг» series (L001s-* = 9:16 summary short)
    (cd engine/long && node render_long.js ../../$E --workers 4 --tail 20)
    node engine/events.js $E --long --tail 20
    python3 engine/sfx.py $E
    python3 engine/music.py $E/youtube.mp4 $LOOP -21 $E/youtube-final.mp4 $E/sfx.wav
  elif grep -q '"quiz"' $E/script.json; then     # a quiz without narration (engine/quizreel.js)
    python3 engine/quiz.py $E; (cd engine && node render.js ../$E --workers ${W:-3})
    node engine/events.js $E; python3 engine/sfx.py $E
    python3 engine/music.py $E/short.mp4 $LOOP -3 $E/short-final.mp4 $E/sfx.wav --alone
  else
    (cd engine && node render.js ../$E --workers ${W:-3})
    node engine/events.js $E
    python3 engine/sfx.py $E
    python3 engine/music.py $E/short.mp4 $LOOP -20 $E/short-final.mp4 $E/sfx.wav
  fi
  echo "FINAL $e"
done
