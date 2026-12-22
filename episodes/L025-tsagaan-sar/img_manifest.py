"""img/credits.json -> the IMG block in scenes.js (between // @IMG-BEGIN and // @IMG-END).
Key = file name without extension and size suffix (erdene-zuu.jpg -> erdene_zuu).  Scenes fall back to other keys when one is missing.
Usage: python3 -I episodes/L025-tsagaan-sar/img_manifest.py [--desc]
--desc writes img/credits-desc.txt: one «· subject — author, licence» line per CC BY / CC BY-SA file."""
import json, os, re, sys
from PIL import Image
EP = os.path.dirname(os.path.abspath(__file__)); IMG = os.path.join(EP, "img"); SCN = os.path.join(EP, "scenes.js")
POS = {"festival": "50% 30%", "ulboov_table": "50% 45%", "khubilai": "50% 22%", "polo": "50% 30%", "gandan": "50% 40%", "gandan_1913": "50% 45%", "table": "20% 100%", "ulboov": "30% 70%", "dairy": "50% 55%", "ger_interior": "50% 45%", "buuz": "50% 50%", "elista": "50% 62%", "moon": "50% 50%"}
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
