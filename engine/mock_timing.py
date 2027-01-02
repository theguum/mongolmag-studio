"""Practice timing for a story reel BEFORE its voice is bought: lets poster.js be built and previewed (render.js --preview) for free.
usage: python3 engine/mock_timing.py episodes/<ep>
Writes timing.json with "mock": true (engine/finalize.sh refuses to render it); engine/story_voice.py replaces it with the real one.
Word lengths follow the channel voice (fitted on reels 057-066: about 15 characters a second, pauses after full stops and commas)."""
import json, os, sys
ep = sys.argv[1].rstrip("/"); ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
if os.path.exists(f"{ep}/voice-body.json"): sys.exit(f"{ep}: the real voice exists, nothing written")
S = json.load(open(f"{ep}/script.json")); A, B, GAP, STOP, COMMA = .0525, .0102, .08, .42, .262
words, scenes, t = [], [], 0.0
for x in S["scenes"]:
    if x["k"] == "cta": break
    scenes.append({"k": x["k"], "start": round(t, 3)})
    for w in x["text"].split():
        d = A * len(w.strip(".,?!«»:;–")) + B + (STOP if w[-1] in ".?!" else COMMA if w[-1] in ",:;–" else 0)
        words.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d + GAP
body = t - GAP; dur = body
if S["scenes"][-1]["k"] == "cta":
    c = json.load(open(f"{ROOT}/brand/sound/{'cta-youtube' if S.get('cta') == 'youtube' else 'cta-follow'}.json")); t0 = body + .44
    scenes.append({"k": "cta", "start": round(t0, 3)}); dur = t0 + c["duration"]
    words += [{"w": w["w"], "s": round(w["s"] + t0, 3), "e": round(w["e"] + t0, 3)} for w in c["words"]]
json.dump({"mock": True, "duration": round(dur, 3), "scenes": scenes, "words": words}, open(f"{ep}/timing.json", "w"), ensure_ascii=False, indent=1)
print(f"{ep}: practice timing {dur:.1f}s", [(x["k"], round(x["start"], 1)) for x in scenes])
