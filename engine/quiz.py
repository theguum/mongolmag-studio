"""Timing and sound track of a quiz reel (engine/quizreel.js). Nothing is sent to a voice service: the only spoken words are the free ending clip.
usage: python3 engine/quiz.py episodes/<ep>
script.json: {"engine":"v8","quiz":{"hook":2.4,"rounds":[4.9,4.9,4.9,5.2],"score":2.4}}  (seconds)
or, for any other reel without a narrator: {"engine":"v8","quiz":{"scenes":[["hook",3],["s1",5.2],["s2",4.8]]}}
Writes timing.json {duration, scenes: hook, q1…, score, cta; words of the ending} and voice.mp3 (silence + the ending at the loudness of a narrator)."""
import json, os, re, subprocess, sys
ep = sys.argv[1].rstrip("/"); R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); Q = json.load(open(f"{ep}/script.json"))["quiz"]
sc, t = [], 0
for k, d in Q.get("scenes") or [["hook", Q["hook"]], *[[f"q{i+1}", d] for i, d in enumerate(Q["rounds"])], ["score", Q["score"]]]: sc.append({"k": k, "start": round(t, 3)}); t += d
sc.append({"k": "cta", "start": round(t, 3)})
c = json.load(open(f"{R}/brand/sound/cta-follow.json")); src = f"{R}/brand/sound/cta-follow.mp3"; D = t + c["duration"]
json.dump({"duration": round(D, 3), "scenes": sc, "words": [{"w": w["w"], "s": round(w["s"] + t, 3), "e": round(w["e"] + t, 3)} for w in c["words"]]}, open(f"{ep}/timing.json", "w"), ensure_ascii=False, indent=1)
a, b = c["words"][0]["s"], c["words"][-1]["e"]
o = subprocess.run(["ffmpeg", "-hide_banner", "-ss", str(a), "-t", str(b - a), "-i", src, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
g = -18.5 - float(re.search(r"mean_volume: (-?[\d.]+) dB", o).group(1))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"volume={g:.2f}dB,alimiter=limit=0.8:level=false,adelay={round(t*1000)}:all=1,apad=whole_dur={D:.3f}", "-t", f"{D:.3f}", "-ar", "44100", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "128k", f"{ep}/voice.mp3"], check=True)
print(f"{ep}: {D:.1f} s", [(x["k"], round(x["start"], 1)) for x in sc], f"ending lifted by {g:+.1f} dB")
