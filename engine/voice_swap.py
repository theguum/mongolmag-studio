"""Swap a phrase in a finished narration for the same kind of phrase spoken by the same voice in another episode (no new TTS credits).
usage: python3 engine/voice_swap.py <episodeDir> <jobs.json>
jobs = [{"cut":[a0,a1], "src":"episodes/L042-rom", "take":[b0,b1], "pre":0, "post":0.04, "words":["өнгөрсөн","жил"]}, ...]
  cut   seconds of the episode that go away (cut in silence, or at the end of a nasal/vowel: 22 ms fade)
  take  seconds of the source narration that come in (start and end in silence), loudness matched to the speech around the cut
  pre/post  extra silence before/after the phrase;  words  the words that disappear (checked against timing.json)
Updates voice.mp3 (old one kept as voice.orig.mp3, ignored by git) and timing.json (words, scenes, chapters, duration)."""
import json, sys, os, subprocess, numpy as np
R = 44100
def dec(f): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(R), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
def act(x):
    n = int(.03 * R); m = len(x) // n; e = np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1)); e = e[e > 10 ** (-34 / 20)]; return 20 * np.log10(np.sqrt((e ** 2).mean()))
ep, jobs = sys.argv[1].rstrip("/"), json.load(open(sys.argv[2])); T = json.load(open(f"{ep}/timing.json"))
orig = f"{ep}/voice.orig.mp3"
if not os.path.exists(orig): os.rename(f"{ep}/voice.mp3", orig)
x = dec(orig); out, pos, shift, W = [], 0.0, 0.0, [dict(w) for w in T["words"]]; maps = []
for j in sorted(jobs, key=lambda j: j["cut"][0]):
    a0, a1 = j["cut"]; b0, b1 = j["take"]; y = dec(f"{j['src']}/voice.mp3"); p = y[int(b0 * R):int(b1 * R)].copy()
    near = np.concatenate([x[int(max(0, a0 - 2.2) * R):int(a0 * R)], x[int(a1 * R):int((a1 + 2.2) * R)]]); g = max(-5, min(2, act(near) - act(p))); p *= 10 ** (g / 20)
    h = x[int(pos * R):int(a0 * R)].copy(); n = int(.022 * R); h[-n:] *= np.linspace(1, 0, n) ** 1.5; m = int(.004 * R); p[:m] *= np.linspace(0, 1, m); p[-m:] *= np.linspace(1, 0, m)
    out += [h, np.zeros(int(j.get("pre", 0) * R)), p, np.zeros(int(j.get("post", 0) * R))]; pos = a1
    st = a0 + shift + j.get("pre", 0); d = j.get("pre", 0) + (b1 - b0) + j.get("post", 0) - (a1 - a0)
    gone = [w for w in W if a0 - .05 <= w["s"] and w["e"] <= a1 + .05]; assert [w["w"].lower() for w in gone] == [w.lower() for w in j["words"]], ("words at the cut", gone)
    src = [w for w in json.load(open(f"{j['src']}/timing.json"))["words"] if b0 - .02 <= w["s"] and w["e"] <= b1 + .03]
    cap = gone[0]["w"][0].isupper(); new = [{**w, "s": w["s"] - b0 + st - shift, "e": w["e"] - b0 + st - shift, "_n": shift} for w in src]
    if not cap: new[0]["w"] = new[0]["w"][0].lower() + new[0]["w"][1:]
    maps.append((a1, d)); W = [w for w in W if w not in gone] + new; shift += d; print(f"{ep}: {[w['w'] for w in gone]} -> {[w['w'] for w in new]}  gain {g:+.1f} dB, {d:+.3f} s")
out.append(x[int(pos * R):]); z = np.concatenate(out)
mv = lambda t, e=.03: t + sum(d for a, d in maps if t >= a - e)
W = [({"w": w["w"], "s": round(w["s"] + w["_n"], 3), "e": round(w["e"] + w["_n"], 3), **{k: v for k, v in w.items() if k not in ("w", "s", "e", "_n")}} if "_n" in w else {**w, "s": round(mv(w["s"]), 3), "e": round(mv(w["e"]), 3)}) for w in W]
T["words"] = sorted(W, key=lambda w: w["s"]); T["duration"] = round(mv(T["duration"]), 3)
for k in ("scenes", "chapters"):
    for c in T.get(k) or []:
        for q in ("start", "s", "t"):
            if isinstance(c, dict) and q in c: c[q] = round(mv(c[q]), 3)
json.dump(T, open(f"{ep}/timing.json", "w"), ensure_ascii=False, indent=1)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(R), "-ac", "1", "-i", "-", "-b:a", "192k", f"{ep}/voice.mp3"], input=z.astype(np.float32).tobytes(), check=True)
print("duration", T["duration"], "audio", round(len(z) / R, 3))
