"""Merge spelled-out numbers back into numerals in timing.json words (for captions)."""
import json, sys, re
sys.path.insert(0, __file__.rsplit('/',1)[0])
ep = sys.argv[1]; t = json.load(open(f"{ep}/timing.json"))
src = open(__file__.rsplit('/',1)[0] + '/parse_md.py').read()
NUM = eval(re.search(r"NUM = (\[.*?\])\n", src, re.S).group(1))
# longer phrases first, so "хоёр мянга долоон зуу орчим" is not half-merged into "хоёр 1 700 орчим"
NUM = [("2 700 орчим", "хоёр мянга долоон зуу орчим")] + NUM + [("1 700 орчим", "мянга долоон зуун орчим"), ("1 700 орчим", "мянга долоон зуу орчим")]
norm = lambda w: re.sub(r"[^\wөүё]", "", w.lower())
W = t["words"]; n = 0
for disp, spoken in NUM:
    sp = spoken.split(); dp = disp.split()
    i = 0
    while i <= len(W) - len(sp):
        if all(norm(W[i+j]["w"]) == norm(sp[j]) for j in range(len(sp))):
            punct = re.sub(r".*?([.,?!:]*)$", r"\1", W[i+len(sp)-1]["w"])
            W[i:i+len(sp)] = [{"w": " ".join(dp) + punct, "s": W[i]["s"], "e": W[i+len(sp)-1]["e"]}]; n += 1
        i += 1
json.dump(t, open(f"{ep}/timing.json", "w"), ensure_ascii=False, indent=1); print("merged", n)
