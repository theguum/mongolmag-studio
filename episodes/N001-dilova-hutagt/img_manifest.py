"""img/credits.json -> the IMG block in scenes.js (between // @IMG-BEGIN and // @IMG-END).

Usage:  python3 -I episodes/N001-dilova-hutagt/img_manifest.py [--dry] [--desc]

credits.json may be a list of entries or a dict {file: entry}.  Each entry: file (may start with "img/"), subject, beat,
credit_line (shown under the photo verbatim; built from author / license / source when missing), author, license, source;
optional key (one of KEYS) and pos (CSS object-position, e.g. "50% 25%").  An entry without a key is matched by keywords
in subject / file / beat.  IMG entries: f file, w h size, c credit line, cap subject (caption for place photos), pos.
Images larger than 2400 px on the long side get a display copy in img/display/ (resized only: no crop, no colour change).
--desc writes img/credits-desc.txt: one «· subject — author, licence» line per CC BY / CC BY-SA file (the description's
«Зургийн эх сурвалж» block; public-domain / CC0 files are covered by «бусад нь нийтийн өмч»).
"""
import json, os, re, sys
from urllib.parse import urlparse
from PIL import Image

EP = os.path.dirname(os.path.abspath(__file__))
IMG, SCN = os.path.join(EP, "img"), os.path.join(EP, "scenes.js")
# key -> keywords (checked in this order, so the specific ones win: «Johns Hopkins» before «Baltimore»)
KEYS = [
    ("dilowa", ["дилова", "dilowa", "diluv", "diluwa", "дилав"]),
    ("purge", ["choijin", "чойжин", "хэлмэгдүүлэлт", "repression"]),
    ("gandan", ["gandan", "гандан"]),
    ("urga", ["jugder", "жүгдэр", "urga", "их хүрээ"]),
    ("jhu", ["johns hopkins", "jhu", "homewood", "gilman hall", "жонс хопкинс"]),
    ("magsarjav", ["magsarjav", "магсаржав", "khatanbaatar", "хатанбаатар"]),
    ("mccarthy", ["mccarthy", "маккарти"]),
    ("ungern", ["ungern", "унгерн"]),
    ("jalama", ["ja lama", "ja_lama", "ja-lama", "jalama", "жа лам", "dambijantsan", "дамбийжанцан"]),
    ("tilopa", ["tilopa", "тилопа"]),
    ("telo", ["telo", "тэло", "ombadykow", "омбадыков"]),
    ("bogd", ["bogd", "богд", "jebtsundamba", "javzandamba", "жавзандамба"]),
    ("lattimore", ["owen lattimore", "lattimore", "латтимор"]),
    ("zavkhan", ["zavkhan", "завхан"]),
    ("ruin", ["ruin", "туурь", "нурсан", "destroyed monastery", "manzushir", "манзушир", "togchin"]),
    ("beijing", ["beijing", "peking", "peiping", "бээжин"]),
    ("chongqing", ["chongqing", "chungking", "чунцин"]),
    ("museum", ["national museum", "museum", "музей"]),
    ("library", ["national library", "library", "номын сан"]),
    ("baltimore", ["baltimore", "балтимор"]),
]
SECOND = {"bogd": "bogd2", "jhu": "jhu2"}           # a second photo of the same subject fills this slot
POS = {"dilowa": "50% 30%", "bogd": "50% 22%", "bogd2": "50% 22%", "magsarjav": "50% 22%", "jalama": "50% 22%", "ungern": "50% 22%",
       "mccarthy": "50% 25%", "lattimore": "50% 25%", "telo": "50% 25%", "tilopa": "50% 35%"}
UNKNOWN = {"", "unknown", "unknown author", "anonymous", "unknown photographer", "үл мэдэгдэх", "n/a", "none"}


def entries():
    d = json.load(open(os.path.join(IMG, "credits.json")))
    if isinstance(d, dict):
        d = d.get("images") or d.get("files") or [dict(v, file=v.get("file", k)) for k, v in d.items()]
    d = [dict(e) for e in d if isinstance(e, dict) and e.get("file")]
    for e in d:                                   # paths may be given relative to the episode ("img/x.jpg")
        e["file"] = re.sub(r"^\.?/?img/", "", e["file"])
    return d


def key_of(e):
    if e.get("key"):
        return e["key"]
    text = " ".join(str(e.get(k, "")) for k in ("subject", "file", "beat", "title")).lower()
    for k, words in KEYS:
        if any(w in text for w in words):
            return k
    return None


def lic(s):
    s = (s or "").strip()
    if re.search(r"public\s*domain|^pd\b|cc0|нийтийн", s, re.I):
        return "Public domain" if not re.search(r"cc0", s, re.I) else "CC0"
    return re.sub(r"\s+", " ", s)


SITES = {"loc.gov": "Library of Congress", "archive.org": "Internet Archive", "flickr.com": "Flickr", "nara.gov": "NARA",
         "archives.gov": "NARA", "si.edu": "Smithsonian"}


def site(src):
    h = re.sub(r"^www\.", "", urlparse(src or "").netloc.lower())
    if "wikimedia" in h or "wikipedia" in h:
        return "Wikimedia Commons"
    return next((v for k, v in SITES.items() if h == k or h.endswith("." + k)), h)


def credit(e):
    if e.get("credit_line"):                      # the credit line as given, verbatim
        return str(e["credit_line"]).strip()
    a = re.sub(r"\s+", " ", str(e.get("author", "")).strip())
    a = re.sub(r"<[^>]+>", "", a)
    if a.lower() in UNKNOWN:
        a = ""
    if len(a) > 42:
        a = a[:40].rstrip(" ,;") + "…"
    parts = [p for p in (a, lic(e.get("license")), e.get("source_name") or site(e.get("source"))) if p]
    return "Зураг: " + " · ".join(parts)


def display(fn):
    p = os.path.join(IMG, fn)
    im = Image.open(p)
    w, h = im.size
    if max(w, h) <= 2400:
        return fn, w, h
    os.makedirs(os.path.join(IMG, "display"), exist_ok=True)
    out = "display/" + os.path.splitext(os.path.basename(fn))[0] + "-1600.jpg"
    s = 1600 / max(w, h)
    nw, nh = round(w * s), round(h * s)
    if not os.path.exists(os.path.join(IMG, out)):
        im.convert("RGB").resize((nw, nh), Image.LANCZOS).save(os.path.join(IMG, out), quality=91)
    return out, nw, nh


def main():
    got, skipped, desc = {}, [], []
    for e in entries():
        fn = e["file"]
        if not os.path.exists(os.path.join(IMG, fn)):
            skipped.append((fn, "file missing"))
            continue
        k = key_of(e)
        if not k:
            skipped.append((fn, "no slot for this subject"))
            continue
        if k in got:
            k2 = SECOND.get(k)
            if not k2 or k2 in got:
                skipped.append((fn, f"slot {k} already has {got[k]['f']}"))
                continue
            k = k2
        f, w, h = display(fn)
        c = credit(e)
        got[k] = {"f": f, "w": w, "h": h, "c": c, "cap": str(e.get("subject") or ""), "pos": e.get("pos") or POS.get(k, "50% 40%")}
        a = re.sub(r"<[^>]+>", "", re.sub(r"\s+", " ", str(e.get("author", "")).strip()))   # full author for the description
        if re.search(r"\bCC\s*BY", str(e.get("license", "")), re.I):       # attribution licences: subject — author, licence
            desc.append(f"· {e.get('subject') or k} — {a}, {lic(e.get('license'))}")
    js = "const IMG={\n" + "".join(f" {k}:{json.dumps(v, ensure_ascii=False)},\n" for k, v in got.items()) + "};"
    src = open(SCN).read()
    new = re.sub(r"(// @IMG-BEGIN[^\n]*\n).*?(\n// @IMG-END)", lambda m: m.group(1) + js + m.group(2), src, flags=re.S)
    assert new != src or js in src, "IMG block markers not found"
    for k, v in got.items():
        print(f"{k:10s} {v['f']:40s} {v['w']}x{v['h']}  {v['c']}")
    for fn, why in skipped:
        print(f"SKIP {fn}: {why}")
    if "--dry" not in sys.argv:
        open(SCN, "w").write(new)
        if "--desc" in sys.argv:
            open(os.path.join(IMG, "credits-desc.txt"), "w").write("\n".join(desc) + "\n")
        print("scenes.js: IMG block updated,", len(got), "photos")


if __name__ == "__main__":
    main()
