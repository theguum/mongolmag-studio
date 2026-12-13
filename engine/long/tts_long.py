"""Per-chapter ElevenLabs TTS for long videos -> voice.mp3 + timing.json (beats as scenes)."""
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), "..")); import el_usage
import json, sys, os, base64, subprocess, urllib.request, tempfile
ep = sys.argv[1]; s = json.load(open(f"{ep}/script.json"))
GAP, STING = 0.7, 3.5
tmp = tempfile.mkdtemp(); parts = []; t0 = 0.0
words, scenes, chapters = [], [], []
def silence(d):
    f = f"{tmp}/sil{len(parts)}.wav"
    subprocess.run(["ffmpeg","-v","error","-y","-f","lavfi","-i","anullsrc=r=44100:cl=mono","-t",str(d),f], check=True)
    parts.append(f); return d
def dur(f): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
prev = ""
for ci, c in enumerate(s["chapters"]):
    chapters.append({"title": c["title"], "start": t0, "fb": c["fb"]})
    run = []  # consecutive beats with speech
    def flush():
        global t0, prev
        if not run: return
        text, bounds = "", []
        for b in run:
            if text: text += " "
            bounds.append(len(text)); text += b["tts"]
        cache = f"{ep}/.tts/{ci}_{run[0]['k']}.json"
        if os.path.exists(cache) and json.load(open(cache)).get("text") == text: r = json.load(open(cache))
        else:
            el_usage.charge(len(text), ep)
            body = json.dumps({"text": text, "model_id": s["model_id"], "voice_settings": s["voice_settings"], "previous_text": prev[-400:]}).encode()
            req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{s['voice_id']}/with-timestamps?output_format=mp3_44100_128",
                data=body, headers={"xi-api-key": "proxy-injected", "Content-Type": "application/json"})
            r = json.load(urllib.request.urlopen(req, timeout=300)); r["text"] = text
            os.makedirs(f"{ep}/.tts", exist_ok=True); json.dump(r, open(cache, "w"))
        mp = f"{tmp}/p{len(parts)}.mp3"; open(mp, "wb").write(base64.b64decode(r["audio_base64"]))
        wav = mp[:-4] + ".wav"; subprocess.run(["ffmpeg","-v","error","-y","-i",mp,"-ar","44100","-ac","1",wav], check=True)
        parts.append(wav)
        al = r["alignment"]; ch, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
        for n, b in enumerate(run): scenes.append({"k": b["k"], "start": round(t0 + st[min(bounds[n], len(st)-1)] - (0.15 if n else 0), 3)})
        cur, s0 = "", 0
        for i, cc in enumerate(ch + [" "]):
            if cc.isspace():
                if cur: words.append({"w": cur, "s": round(t0+s0,3), "e": round(t0+en[i-1],3)}); cur = ""
            else:
                if not cur: s0 = st[i]
                cur += cc
        t0 += dur(wav); prev = text; run.clear()
    for b in c["beats"]:
        if b["tts"].strip(): run.append(b)
        else:
            flush(); scenes.append({"k": b["k"], "start": round(t0, 3)}); t0 += silence(STING)
    flush()
    if ci < len(s["chapters"]) - 1: t0 += silence(GAP)
    print(ci, c["title"], round(t0, 1), flush=True)
lst = f"{tmp}/l.txt"; open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i",lst,"-c:a","libmp3lame","-b:a","160k",f"{ep}/voice.mp3"], check=True)
scenes[0]["start"] = 0.0
json.dump({"duration": round(t0, 3), "chapters": chapters, "scenes": scenes, "words": words}, open(f"{ep}/timing.json", "w"), ensure_ascii=False, indent=1)
print("duration", round(t0, 1), "words", len(words))
