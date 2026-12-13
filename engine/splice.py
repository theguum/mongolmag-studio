"""Re-voice the tail of an episode from a given word onward, keeping the earlier take.
usage: python3 splice.py <episodeDir> <oldWordPrefix>
script.json must already hold the new text; the tail starts at the word in the last
scene that replaced <oldWordPrefix> (same word position)."""
import json, sys, os, base64, subprocess, urllib.request
ep, old = sys.argv[1], sys.argv[2].lower()
s = json.load(open(f"{ep}/script.json")); t = json.load(open(f"{ep}/timing.json"))
last = t["scenes"][-1]["start"]
ws = t["words"]; k = next(i for i, w in enumerate(ws) if w["s"] >= last - 1e-6 and w["w"].lower().startswith(old))
nth = k - next(i for i, w in enumerate(ws) if w["s"] >= last - 1e-6)
new_words = s["scenes"][-1]["text"].split()
tail = " ".join(new_words[nth:]); head = " ".join(new_words[:nth])
cut = ws[k-1]["e"] + 0.08 if k else ws[k]["s"]; PAD = 0.25
body = json.dumps({"text": tail, "model_id": s["model_id"], "previous_text": head,
                   "voice_settings": s.get("voice_settings", {"similarity_boost": 0.75})}).encode()
req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{s['voice_id']}/with-timestamps?output_format=mp3_44100_128",
    data=body, headers={"xi-api-key": "proxy-injected", "Content-Type": "application/json"})
r = json.load(urllib.request.urlopen(req))
open("/tmp/_tail.mp3", "wb").write(base64.b64decode(r["audio_base64"]))
if not os.path.exists(f"{ep}/voice.orig.mp3"): os.rename(f"{ep}/voice.mp3", f"{ep}/voice.orig.mp3")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{ep}/voice.orig.mp3", "-i", "/tmp/_tail.mp3", "-filter_complex",
    f"[0:a]atrim=0:{cut},asetpts=N/SR/TB,afade=t=out:st={cut-0.04}:d=0.04[a];[1:a]aresample=44100,adelay={int(PAD*1000)}:all=1[b];[a][b]concat=n=2:v=0:a=1",
    "-b:a", "128k", f"{ep}/voice.mp3"], check=True)
al = r["alignment"]; ch, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
nw, cur, s0 = [], "", 0
for i, c in enumerate(ch + [" "]):
    if c.isspace():
        if cur: nw.append({"w": cur, "s": round(cut + PAD + s0, 3), "e": round(cut + PAD + en[i-1], 3), "i": 0}); cur = ""
    else:
        if not cur: s0 = st[i]
        cur += c
t["words"] = ws[:k] + nw; t["duration"] = nw[-1]["e"]
json.dump(t, open(f"{ep}/timing.json", "w"), ensure_ascii=False, indent=1)
print(ep, "cut", round(cut, 2), "new duration", t["duration"], [w["w"] for w in nw])
