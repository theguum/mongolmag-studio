"""script.md -> script.json for long videos. Beats start at each [Дүрс: ...] marker."""
import re, json, sys, os
ep = sys.argv[1]; md = open(os.path.join(ep, "script.md")).read().split("## Эх сурвалж")[0]
title = re.search(r"^# (?:\S+ — )?(.+)$", md, re.M).group(1).strip()
NUM = [("1274, 1281 онд","мянга хоёр зуун далан дөрөв, мянга хоёр зуун наян нэгэн онд"),("2024 онд","хоёр мянга хорин дөрвөн онд"),
 ("1993 онд","мянга есөн зуун ерэн гурван онд"),("2018 онд","хоёр мянга арван найман онд"),("55 орчим","тавин тав орчим"),
 ("91 орчим","ерэн нэг орчим"),("XIII зуунд","арван гуравдугаар зуунд"),("XIX зууны","арван есдүгээр зууны"),
 ("1930-аад онд","мянга есөн зуун гучаад онд"),("40 гаруй","дөч гаруй"),
 # N001 (Намтар №1): years and counts shown as numerals in the captions (fix_caps merges the spoken words back)
 ("1883 онд","мянга найман зуун наян гурван онд"),("1911 онд","мянга есөн зуун арван нэгэн онд"),("1916 онд","мянга есөн зуун арван зургаан онд"),
 ("1921 оны","мянга есөн зуун хорин нэгэн оны"),("1930 онд","мянга есөн зуун гучин онд"),("1931 оны","мянга есөн зуун гучин нэгэн оны"),
 ("1949 онд","мянга есөн зуун дөчин есөн онд"),("1949 оны","мянга есөн зуун дөчин есөн оны"),("1950 онд","мянга есөн зуун тавин онд"),
 ("1955 онд","мянга есөн зуун тавин таван онд"),("1960 онд","мянга есөн зуун жаран онд"),("1965 оны","мянга есөн зуун жаран таван оны"),
 ("1972 онд","мянга есөн зуун далан хоёр онд"),("1982 онд","мянга есөн зуун наян хоёр онд"),("1990 онд","мянга есөн зуун ерэн онд"),
 ("1992 оноос","мянга есөн зуун ерэн хоёр оноос"),("2026 оны","хоёр мянга хорин зургаан оны"),("10 000 гаруй","арван мянга гаруй"),
 ("60 гаруй","жаран гаруй"),("70 гаруй","далан гаруй"),("66 настай","жаран зургаан настай"),("18 жил","арван найман жил"),
 ("1 000 орчим","мянга орчим"),("5 настай","таван настай"),("4-р сарын 7-нд","дөрөвдүгээр сарын долоонд"),("12-р сарын 21-нд","арван хоёрдугаар сарын хорин нэгэнд")]
def tts(t):
    for a, b in NUM: t = t.replace(a, b)
    t = re.sub(r'"([^"]+)"-', r'\1', t); t = t.replace('"', '').replace('**', '')
    if re.search(r"\d", t): print("WARN digits:", t[:80], file=sys.stderr)
    return t
chapters = []
for blk in re.split(r"^## ", md, flags=re.M)[1:]:
    head, body = blk.split("\n", 1)
    ctitle = re.sub(r"\s*\(.*?\)\s*★?\s*$", "", head).split(". ", 1)[-1].strip().replace("★", "").strip()
    fb = "★" in head
    beats = []
    for part in re.split(r"(?=\[Дүрс:)", body):
        m = re.match(r"\[Дүрс:\s*(.*?)\]\s*(.*)", part, re.S)
        if not m: continue
        txt = " ".join(l.strip() for l in m.group(2).split("\n") if l.strip() and l.strip() != "---")
        beats.append({"vis": m.group(1).strip(), "text": txt.replace("**", ""), "tts": tts(txt)})
    chapters.append({"title": ctitle, "fb": fb, "beats": beats})
k = 0
for ci, c in enumerate(chapters):
    for bi, b in enumerate(c["beats"]): b["k"] = f"c{ci}b{bi}"
s = {"id": os.path.basename(ep.rstrip('/')), "title": title, "series": "МонголМааг", "voice_id": "18uJLPsGganM22ae3bs8",
     "model_id": "eleven_v4", "voice_settings": {"similarity_boost": 0.75}, "chapters": chapters}
old = os.path.join(ep, "script.json")
if os.path.exists(old):
    vs = json.load(open(old)).get("voice_settings")
    if vs: s["voice_settings"] = vs
json.dump(s, open(old, "w"), ensure_ascii=False, indent=1)
for ci, c in enumerate(chapters): print(ci, c["title"], c["fb"], [len(b["tts"]) for b in c["beats"]])
