"""Captions: merge spelled-out years/counts in timing.json words back into numerals (idempotent).
Speech stays in words (script.md); only the on-screen caption words change.  Usage: python3 episodes/L027-1911-tusgaar-togtnol/caps.py"""
import json, os, re
EP = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(EP, "timing.json")
NUM = [("1691", "мянга зургаан зуун ерэн нэгэн"), ("1911", "мянга есөн зуун арван нэгэн"), ("1912", "мянга есөн зуун арван хоёр"),
       ("1915", "мянга есөн зуун арван таван"), ("1919", "мянга есөн зуун арван есөн"), ("1921", "мянга есөн зуун хорин нэгэн"),
       ("1945", "мянга есөн зуун дөчин таван"), ("1961", "мянга есөн зуун жаран нэгэн"), ("1910", "мянга есөн зуун арван"),
       ("2011", "хоёр мянга арван нэгэн"), ("220", "хоёр зуун хорин")]
t = json.load(open(P, encoding="utf-8")); W = t["words"]; n = 0
norm = lambda w: re.sub(r"[^\wөүё]", "", w.lower())
for disp, spoken in NUM:
    sp = spoken.split(); i = 0
    while i <= len(W) - len(sp):
        if [norm(x["w"]) for x in W[i:i + len(sp)]] == sp:
            tail = re.search(r"[^\wөүё]*$", W[i + len(sp) - 1]["w"]).group(0)
            m = dict(W[i]); m["w"] = disp + tail; m["e"] = W[i + len(sp) - 1]["e"]
            W[i:i + len(sp)] = [m]; n += 1
        i += 1
json.dump(t, open(P, "w", encoding="utf-8"), ensure_ascii=False)
print("merged", n)
