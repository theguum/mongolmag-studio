"""Build a 9:16 summary short's narration from the long video's own audio (zero ElevenLabs chars).
usage: python3 engine/clip_voice.py <long_ep> <short_ep>
short_ep/script.json scenes: each {"k","text"} where text is a CONTIGUOUS run of words from the long
narration (punctuation/case ignored); the last scene k=="cta" uses brand/sound/cta-follow.mp3
(script.json "cta":"youtube" → cta-youtube.mp3, "Бүтэн бичлэг нь YouTube дээр бий", when the long video is public).
Writes short_ep/voice.mp3 and timing.json {duration, scenes:[{k,start}], words}."""
import json, re, subprocess, sys, os, tempfile
L, S = sys.argv[1], sys.argv[2]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
lw = json.load(open(f"{L}/timing.json"))["words"]
norm = lambda w: re.sub(r"[^\w]", "", w.lower())
toks = []  # long words split so merged captions ("1 700") still match
for i, w in enumerate(lw):
    for p in w["w"].split(): toks.append((norm(p), i))
seq = [t for t, _ in toks]
def find(text):
    q = [norm(x) for x in text.split() if norm(x)]
    for a in range(len(seq) - len(q) + 1):
        if seq[a:a + len(q)] == q: return toks[a][1], toks[a + len(q) - 1][1]
    raise SystemExit(f"not found in long narration: {text!r}")
META = json.load(open(f"{S}/script.json")); sc = META["scenes"]
GAP = 0.25; tmp = tempfile.mkdtemp(); parts, words, scenes, t = [], [], [], 0.0
for n, s in enumerate(sc):
    if s["k"] == "cta":
        nm = "cta-youtube" if META.get("cta") == "youtube" else "cta-follow"
        c = json.load(open(f"{ROOT}/brand/sound/{nm}.json")); src, a0, a1 = f"{ROOT}/brand/sound/{nm}.mp3", 0, c["duration"]
        ws = [dict(w) for w in c["words"]]
    else:
        i0, i1 = find(s["text"]); a0, a1 = max(0, lw[i0]["s"] - 0.06), lw[i1]["e"] + 0.12
        src = f"{L}/voice.mp3"; ws = [{"w": w["w"], "s": w["s"] - a0, "e": w["e"] - a0} for w in lw[i0:i1 + 1]]
    f = f"{tmp}/{n}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a0), "-to", str(a1), "-i", src, "-af", "afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse,apad=pad_dur=%s" % GAP, "-ar", "44100", "-ac", "1", f], check=True)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
    scenes.append({"k": s["k"], "start": round(t, 3)})
    words += [{"w": w["w"], "s": round(w["s"] + t, 3), "e": round(w["e"] + t, 3)} for w in ws]
    parts.append(f); t += d
lst = f"{tmp}/l.txt"; open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "libmp3lame", "-b:a", "128k", f"{S}/voice.mp3"], check=True)
json.dump({"duration": round(t - GAP, 3), "scenes": scenes, "words": words}, open(f"{S}/timing.json", "w"), ensure_ascii=False, indent=1)
print(f"{S}: {t - GAP:.1f}s from {L} (0 ElevenLabs chars)")
