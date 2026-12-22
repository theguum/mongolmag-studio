"""img/credits.json -> the IMG block in scenes.js (between // @IMG-BEGIN and // @IMG-END).
Key = file name without extension and size suffix (erdene-zuu.jpg -> erdene_zuu).  Scenes fall back to other keys when one is missing.
Usage: python3 -I episodes/L031-shine-jil/img_manifest.py [--desc]
--desc writes img/credits-desc.txt: one «· subject — author, licence» line per CC BY / CC BY-SA file."""
import json, os, re, sys
from PIL import Image
EP = os.path.dirname(os.path.abspath(__file__)); IMG = os.path.join(EP, "img"); SCN = os.path.join(EP, "scenes.js")
POS = {"bogd_photo2": "50% 25%", "erdenet_2023": "50% 62%", "table": "50% 55%", "ulboov": "50% 50%", "gregory": "50% 20%", "caesar": "50% 28%", "soviet_tree": "50% 34%", "dedmoroz_pair": "50% 24%", "snegurochka_1899": "50% 28%", "unions_1952": "50% 40%", "glade_jul": "60% 40%", "natsagdorj_1926": "50% 30%"}
rows = json.load(open(os.path.join(IMG, "credits.json")))
out = []
for e in rows:
    f = re.sub(r"^img/", "", e["file"]); p = os.path.join(IMG, f)
    if not os.path.exists(p): continue
    k = re.sub(r"\.[a-z]+$", "", f).replace("-", "_")
    if f.endswith(".svg"):
        m = re.search(r'viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"', open(p).read()); w, h = (float(m.group(1)), float(m.group(2))) if m else (344, 300)
    else:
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
