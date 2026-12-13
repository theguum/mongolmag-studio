"""Use a hand-made voice file: python3 align.py <episodeDir> <audio.mp3>
Copies audio to voice.mp3 and builds timing.json via ElevenLabs speech-to-text word timestamps."""
import json, sys, os, shutil, subprocess
ep, audio = sys.argv[1], sys.argv[2]
s = json.load(open(os.path.join(ep, "script.json")))
text, bounds = "", []
for sc in s["scenes"]:
    if text: text += " "
    bounds.append(len(text)); text += sc["text"]
dst = os.path.join(ep, "voice.mp3")
if os.path.abspath(audio) != os.path.abspath(dst): shutil.copy(audio, dst)
out = subprocess.run(["curl", "-s", "-X", "POST", "https://api.elevenlabs.io/v1/speech-to-text",
    "-H", "xi-api-key: proxy-injected", "-F", "model_id=scribe_v1", "-F", "language_code=mon",
    "-F", "timestamps_granularity=word", "-F", f"file=@{dst}"], capture_output=True, text=True).stdout
r = json.loads(out)
if "words" not in r: sys.exit(out[:500])
heard = [w for w in r["words"] if w.get("type", "word") == "word"]
# script words with char index
words, i = [], 0
for tok in text.split(" "):
    words.append({"w": tok, "i": i}); i += len(tok) + 1
import difflib, re
norm = lambda x: re.sub(r"[^\w]", "", x.lower())
sm = difflib.SequenceMatcher(None, [norm(w["w"]) for w in words], [norm(h["text"]) for h in heard], autojunk=False)
for tag, a1, a2, b1, b2 in sm.get_opcodes():
    if tag == "equal" or (tag == "replace" and a2 - a1 == b2 - b1):
        for k in range(a2 - a1):
            words[a1+k]["s"] = heard[b1+k]["start"]; words[a1+k]["e"] = heard[b1+k]["end"]
    elif tag == "replace" and b2 > b1:  # spread unequal spans evenly
        t0, t1 = heard[b1]["start"], heard[b2-1]["end"]
        for k in range(a2 - a1):
            words[a1+k]["s"] = t0 + (t1-t0)*k/(a2-a1); words[a1+k]["e"] = t0 + (t1-t0)*(k+1)/(a2-a1)
# fill gaps by interpolation
for k, w in enumerate(words):
    if "s" not in w:
        prev = next((words[j]["e"] for j in range(k-1, -1, -1) if "e" in words[j]), 0.0)
        nxt = next((words[j]["s"] for j in range(k+1, len(words)) if "s" in words[j]), prev + 0.3)
        w["s"], w["e"] = prev, nxt
matched = sum(1 for t in sm.get_opcodes() if t[0] == "equal" for _ in range(t[2]-t[1]))
r["loss"] = f"{matched}/{len(words)} words exact"
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst], capture_output=True, text=True).stdout)
scenes = [{"k": s["scenes"][n]["k"], "start": 0.0 if n == 0 else next(w["s"] for w in words if w["i"] >= b) - 0.05} for n, b in enumerate(bounds)]
json.dump({"duration": dur, "scenes": scenes, "words": words}, open(os.path.join(ep, "timing.json"), "w"), ensure_ascii=False, indent=1)
print("duration", round(dur, 2), [round(x["start"], 2) for x in scenes], "loss", r.get("loss"))
