"""Narration for a story reel (engine/storyreel.js): the body is spoken by ElevenLabs in ONE take, the ending is the free pre-recorded clip.
usage: python3 engine/story_voice.py episodes/<ep> [--dry]
script.json: voice_id, model_id, voice_settings, scenes [{k,text}]; the last scene k=="cta" is NOT sent to ElevenLabs:
brand/sound/cta-follow.mp3 is appended ("cta":"youtube" → cta-youtube.mp3, only when the long video is public).
The paid take is kept as voice-body.mp3 + voice-body.json; the same text is never paid for twice.
Writes voice.mp3 and timing.json {duration, scenes:[{k,start}], words:[{w,s,e}]}."""
import json, sys, os, base64, hashlib, subprocess, tempfile, urllib.request, re
ep = sys.argv[1].rstrip("/"); DRY = "--dry" in sys.argv
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
S = json.load(open(f"{ep}/script.json")); sc = S["scenes"]
body = [x for x in sc if x["k"] != "cta"]; has_cta = sc[-1]["k"] == "cta"
text, bounds = "", []
for x in body:
    if text: text += " "
    bounds.append(len(text)); text += x["text"]
if re.search(r"\d", text): print("WARNING: digits in the text; write numbers out in words")
key = hashlib.sha1((text + S["voice_id"] + S["model_id"] + json.dumps(S.get("voice_settings", {}), sort_keys=True)).encode()).hexdigest()
print(f"{ep}: {len(text)} chars to speak" + (" (dry run, nothing sent)" if DRY else ""))
if DRY: sys.exit()
bj = f"{ep}/voice-body.json"
if os.path.exists(bj) and json.load(open(bj)).get("key") == key and os.path.exists(f"{ep}/voice-body.mp3"):
    al = json.load(open(bj))["alignment"]; print("same text as the kept take: nothing sent, nothing charged")
else:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import el_usage; el_usage.charge(len(text), ep)
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{S['voice_id']}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps({"text": text, "model_id": S["model_id"], "voice_settings": S.get("voice_settings", {"similarity_boost": 0.75})}).encode(),
        headers={"xi-api-key": os.environ.get("ELEVEN_API_KEY", "proxy-injected"), "Content-Type": "application/json"})
    r = json.load(urllib.request.urlopen(req)); al = r["alignment"]
    open(f"{ep}/voice-body.mp3", "wb").write(base64.b64decode(r["audio_base64"]))
    json.dump({"key": key, "text": text, "alignment": al}, open(bj, "w"), ensure_ascii=False)
st, en, ch = al["character_start_times_seconds"], al["character_end_times_seconds"], al["characters"]
words, cur, ws = [], "", None
for i, c in enumerate(ch):
    if c.isspace():
        if cur: words.append({"w": cur, "s": round(ws, 3), "e": round(en[i - 1], 3)}); cur = ""
    else:
        if not cur: ws = st[i]
        cur += c
if cur: words.append({"w": cur, "s": round(ws, 3), "e": round(en[-1], 3)})
scenes = [{"k": body[n]["k"], "start": round(st[b], 3)} for n, b in enumerate(bounds)]
end = en[-1]; tmp = tempfile.mkdtemp(); GAP = 0.32
def vol(f):  # mean loudness of the speech, dB
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.search(r"mean_volume: (-?[\d.]+) dB", o).group(1))
b = f"{tmp}/b.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{ep}/voice-body.mp3", "-t", str(end + 0.12), "-af", "areverse,afade=t=in:d=0.05,areverse" + (",apad=pad_dur=%s" % GAP if has_cta else ""), "-ar", "44100", "-ac", "1", b], check=True)
parts, dur = [b], end
if has_cta:
    nm = "cta-youtube" if S.get("cta") == "youtube" else "cta-follow"
    c = json.load(open(f"{ROOT}/brand/sound/{nm}.json")); src = f"{ROOT}/brand/sound/{nm}.mp3"
    g = max(-4, min(4, vol(f"{ep}/voice-body.mp3") - vol(src)))  # the ending as loud as the body
    f = f"{tmp}/c.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"volume={g:.2f}dB", "-ar", "44100", "-ac", "1", f], check=True)
    t0 = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", b]))
    scenes.append({"k": "cta", "start": round(t0, 3)})
    words += [{"w": w["w"], "s": round(w["s"] + t0, 3), "e": round(w["e"] + t0, 3)} for w in c["words"]]
    parts.append(f); dur = t0 + c["duration"]; print(f"ending: {nm} (free), gain {g:+.1f} dB")
lst = f"{tmp}/l.txt"; open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "libmp3lame", "-b:a", "128k", f"{ep}/voice.mp3"], check=True)
json.dump({"duration": round(dur, 3), "scenes": scenes, "words": words}, open(f"{ep}/timing.json", "w"), ensure_ascii=False, indent=1)
print(f"duration {dur:.1f}s", [(x["k"], round(x["start"], 1)) for x in scenes], f"· {len(text) / end:.1f} chars/s")
