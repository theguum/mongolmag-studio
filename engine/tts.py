"""Generate narration with character timestamps for an episode via ElevenLabs."""
import json, sys, base64, urllib.request, os
ep = sys.argv[1]
s = json.load(open(os.path.join(ep, "script.json")))
text, bounds = "", []
for sc in s["scenes"]:
    if text: text += " "
    bounds.append(len(text)); text += sc["text"]
body = json.dumps({"text": text, "model_id": s["model_id"],
                   "voice_settings": s.get("voice_settings", {"similarity_boost": 0.75})}).encode()
import sys as _s; _s.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import el_usage; el_usage.charge(len(text), ep)
req = urllib.request.Request(
    f"https://api.elevenlabs.io/v1/text-to-speech/{s['voice_id']}/with-timestamps?output_format=mp3_44100_128",
    data=body, headers={"xi-api-key": os.environ.get("ELEVEN_API_KEY", "proxy-injected"), "Content-Type": "application/json"})
r = json.load(urllib.request.urlopen(req))
open(os.path.join(ep, "voice.mp3"), "wb").write(base64.b64decode(r["audio_base64"]))
al = r["alignment"]
starts, ends, chars = al["character_start_times_seconds"], al["character_end_times_seconds"], al["characters"]
# words
words, cur, ws = [], "", None
for i, c in enumerate(chars):
    if c.isspace():
        if cur: words.append({"w": cur, "s": ws, "e": ends[i-1], "i": i-len(cur)}); cur = ""
    else:
        if not cur: ws = starts[i]
        cur += c
if cur: words.append({"w": cur, "s": ws, "e": ends[-1], "i": len(chars)-len(cur)})
scenes = []
for n, b in enumerate(bounds):
    scenes.append({"k": s["scenes"][n]["k"], "start": starts[b]})
json.dump({"duration": ends[-1], "scenes": scenes, "words": words}, open(os.path.join(ep, "timing.json"), "w"), ensure_ascii=False, indent=1)
print("duration", ends[-1], [round(x["start"],2) for x in scenes])
