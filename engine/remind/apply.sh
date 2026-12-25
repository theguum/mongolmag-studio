#!/bin/bash
# Finished long video -> light upload copy (<100 MB) with the silent Like / Share / Subscribe reminder in the top right corner, sound included.
#   bash engine/remind/apply.sh <out dir> <code> ...      needs <ep>/youtube.mp4, sfx_events.json; picks the moment itself when <ep>/remind.json is missing
set -eu; cd "$(dirname "$0")/../.."; OUT=$1; shift; mkdir -p "$OUT"
for c in "$@"; do
  E=$(ls -d episodes/$c-*/ | head -1); E=${E%/}; W=$OUT/$c
  [ -f "$OUT/$c.mp4" ] && { echo "$c exists"; continue; }
  [ -f $E/remind.json ] || python3 engine/remind/find.py $E
  T=$(python3 -c "import json;print(json.load(open('$E/remind.json'))['t'])")
  python3 engine/sfx.py $E $W.wav >/dev/null; python3 engine/music.py $E/youtube.mp4 brand/sound/loop-C.mp3 -21 $W.snd.mp4 $W.wav >/dev/null
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $W.snd.mp4)
  vb=$(python3 -c "print(int(min(6000,(98.5e6*8/$dur*0.99-128000)/1000)))")
  X=(-c:v libx264 -preset medium -b:v ${vb}k -maxrate $((vb*2))k -bufsize $((vb*4))k -pix_fmt yuv420p -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -passlogfile $W.pass)
  F="[1:v]setpts=PTS+$T/TB[r];[0:v][r]overlay=x=1400:y=14:eof_action=pass:format=auto,format=yuv420p[v]"
  nice -n 10 ffmpeg -v error -y -i $W.snd.mp4 -i engine/remind/remind.mov -filter_complex "$F" -map "[v]" "${X[@]}" -pass 1 -an -f null /dev/null
  nice -n 10 ffmpeg -v error -y -i $W.snd.mp4 -i engine/remind/remind.mov -filter_complex "$F" -map "[v]" -map 0:a "${X[@]}" -pass 2 -c:a aac -b:a 160k -movflags +faststart $W.part.mp4
  mv $W.part.mp4 $OUT/$c.mp4; rm -f $W.wav $W.snd.mp4 $W.pass*
  echo "$c OK t=$T $(stat -c %s $OUT/$c.mp4) $(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 $OUT/$c.mp4)/$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 $E/youtube.mp4)"
done
