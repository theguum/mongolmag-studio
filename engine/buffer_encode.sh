#!/bin/bash
# Make copies of finished long videos that fit Buffer's 100 MB upload limit (2-pass H.264, picture size and frames unchanged).
#   bash engine/buffer_encode.sh <out dir> <code>[=<source mp4>] ...      e.g.  bash engine/buffer_encode.sh /tmp/x L019 A002
# One video at a time, at low priority, so a running render is not starved. Prints one line per video.
set -u
cd "$(dirname "$0")/.." || exit 1
OUT=$1; shift; mkdir -p "$OUT"
for item in "$@"; do
  code=${item%%=*}; src=out/$code/youtube-final.mp4; [ "$item" != "$code" ] && src=${item#*=}
  dst=$OUT/$code.mp4; log=$OUT/$code.pass
  [ -f "$src" ] || { echo "$code MISSING $src"; continue; }
  [ -f "$dst" ] && { echo "$code exists $(stat -c %s "$dst")"; continue; }
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")
  # 98.5 MB in total, 128 kbit/s of it for the sound, 1 % for the container; never more than the source needs
  vb=$(python3 -c "print(int(min(6000, (98.5e6*8/$dur*0.99-128000)/1000)))")
  opts=(-c:v libx264 -preset slow -b:v "${vb}k" -maxrate "$((vb*2))k" -bufsize "$((vb*4))k" -pix_fmt yuv420p -g 60 -passlogfile "$log")
  nice -n 10 ffmpeg -v error -y -i "$src" "${opts[@]}" -pass 1 -an -f null /dev/null &&
  nice -n 10 ffmpeg -v error -y -i "$src" "${opts[@]}" -pass 2 -c:a aac -b:a 128k -movflags +faststart "$dst.part.mp4" &&
  mv "$dst.part.mp4" "$dst"; rm -f "$log"*
  size=$(stat -c %s "$dst" 2>/dev/null || echo 0)
  a=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames,width,height -of csv=p=0 "$src"); b=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames,width,height -of csv=p=0 "$dst" 2>/dev/null)
  ok=OK; { [ "$a" = "$b" ] && [ "$size" -gt 1000000 ] && [ "$size" -le 104857600 ]; } || ok=BAD
  echo "$code $ok ${vb}k $size $b"
done
