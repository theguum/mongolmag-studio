"""img/credits.json -> the IMG block in scenes.js (between // @IMG-BEGIN and // @IMG-END).
Key = file name without extension, '-' -> '_' (square-2008.jpg -> square_2008).
Usage: python3 -I episodes/N003-gang/img_manifest.py [--desc]
--desc writes img/credits-desc.txt: one «· subject — author, licence» line per CC BY / CC BY-SA file."""
import json, os, re, sys
from PIL import Image
EP = os.path.dirname(os.path.abspath(__file__)); IMG = os.path.join(EP, "img"); SCN = os.path.join(EP, "scenes.js")
POS = {"square_evening_2025": "50% 55%", "microphone_stage": "50% 35%", "square_2008": "50% 60%", "hurd_studio_2009": "50% 45%",
       "hurd_live_2009": "50% 45%", "playtime_2007": "50% 60%", "delkhii_playtime_2015": "50% 40%"}
rows = json.load(open(os.path.join(IMG, "credits.json")))
out = []
for e in rows:
    f = re.sub(r"^img/", "", e["file"]); p = os.path.join(IMG, f)
    if not os.path.exists(p): continue
    k = re.sub(r"\.[a-z]+$", "", f).replace("-", "_")
    w, h = Image.open(p).size
    d = {"f": f, "w": round(w), "h": round(h), "c": e["credit_line"], "cap": e["subject"], "pos": POS.get(k, "50% 50%")}
    out.append(f" {k}:{json.dumps(d, ensure_ascii=False)},")
s = open(SCN, encoding="utf-8").read()
s = re.sub(r"(// @IMG-BEGIN[^\n]*\n).*?(// @IMG-END)", lambda m: m.group(1) + "const IMG={\n" + "\n".join(out) + "\n};\n" + m.group(2), s, flags=re.S)
open(SCN, "w", encoding="utf-8").write(s)
print("IMG", len(out))
if "--desc" in sys.argv:
    L = [f"· {e['subject']} — {e['author']}, {re.sub(r' \(.*', '', e['license'])}" for e in rows
         if re.search(r"CC BY", e["license"]) and os.path.exists(os.path.join(IMG, re.sub(r'^img/', '', e['file'])))]
    open(os.path.join(IMG, "credits-desc.txt"), "w").write("\n".join(L) + "\n"); print("desc", len(L))
