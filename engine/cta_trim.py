"""Remove the "watch the full video on YouTube" line from a short's ending, keeping "Биднийг дагаарай".
usage: python3 engine/cta_trim.py episodes/<ep>   (rewrites voice.mp3 + timing.json in place; 0 ElevenLabs chars)"""
import json, subprocess, sys, tempfile
E = sys.argv[1]; T = json.load(open(f"{E}/timing.json")); LEAD = 1.0
c0 = [s for s in T["scenes"] if s["k"] == "cta"][-1]["start"]
cw = [w for w in T["words"] if w["s"] >= c0 - 0.01]
b = next((w for w in cw if w["w"].lower().startswith("биднийг")), None)
if b is None: raise SystemExit(f"{E}: no 'Биднийг' in ending")
if cw[0] is b: print(f"{E}: already trimmed"); sys.exit()
cut0, cut1 = c0, b["s"] - 0.04           # drop [cut0, cut1), put LEAD s of silence there
tmp = tempfile.mkdtemp(); src = f"{E}/voice.mp3"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-f", "lavfi", "-t", str(LEAD), "-i", "anullsrc=r=44100:cl=mono",
  "-filter_complex", f"[0:a]aresample=44100,aformat=channel_layouts=mono,asplit[x][y];[x]atrim=0:{cut0},asetpts=N/SR/TB[a];"
  f"[y]atrim=start={cut1},asetpts=N/SR/TB,afade=t=in:d=0.03[c];[a][1:a][c]concat=n=3:v=0:a=1",
  "-c:a", "libmp3lame", "-b:a", "128k", f"{tmp}/v.mp3"], check=True)
sh = LEAD - (cut1 - cut0)
T["words"] = [w for w in T["words"] if w["s"] < cut0 - 0.01] + [dict(w, s=round(w["s"] + sh, 3), e=round(w["e"] + sh, 3)) for w in T["words"] if w["s"] >= cut1]
T["duration"] = round(T["duration"] + sh, 3)
subprocess.run(["cp", f"{tmp}/v.mp3", src], check=True)
json.dump(T, open(f"{E}/timing.json", "w"), ensure_ascii=False, indent=1)
print(f"{E}: ending trimmed by {-sh:.2f}s -> {T['duration']}s")
