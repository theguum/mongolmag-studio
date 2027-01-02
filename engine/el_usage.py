"""Monthly ElevenLabs character budget (Creator plan ≈100k/month). Raises before a call would exceed it."""
import json, os, datetime
# 2026-12-19 09:10: хэрэглэгчийн дэлгэцийн зураг — данс дээр 95 280 кредит ҮЛДСЭН (нийт 122 159; төлбөрийн мөчлөг
# хуанлийн сараар биш шинэчлэгддэг бололтой). Тэр үед энд 91 460 орчим бүртгэгдсэн байсан → 12-р сарын хязгаар
# = 91 460 + 95 280 − 6 000 (нөөц) ≈ 180 000. Бусад сард хуучин 95 000 хэвээр; шинэ үлдэгдлийг хэрэглэгчээс асууж шинэчил.
# 2026-12-22 15:40: хэрэглэгч — нийт 122 159, ҮЛДСЭН 52 296 кредит. 12/19-өөс хойш 42 984 кредит ≈ 86 800 тэмдэгт
# зарцуулагдсан → 1 тэмдэгт ≈ 0.5 кредит (turbo/flash загвар). Үлдсэн ≈ 104 500 тэмдэгт; 6 000 нөөц хасав.
# 2026-12-31: 12-р сарын хязгаараас 2 338 тэмдэгт үлдсэн (+6 000 нөөц). Данс хэзээ шинэчлэгдэх нь тодорхойгүй тул 1-р сард
# хуучин 95 000-ыг БИШ, энэ үлдэгдлийг л хязгаар болгов. Хэрэглэгч үлдсэн кредит, шинэчлэгдэх өдрөө хэлэхээр шинэчил.
_OVERRIDE = {"2026-12": 282392, "2027-01": 2338}
LIMIT = int(os.environ.get("EL_MONTHLY_LIMIT", _OVERRIDE.get(f"{datetime.date.today():%Y-%m}", 95000)))
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "usage")
def _path():
    return os.path.join(ROOT, f"elevenlabs-{datetime.date.today():%Y-%m}.json")
def used():
    p = _path()
    return json.load(open(p))["chars"] if os.path.exists(p) else 0
def charge(n, what=""):
    u = used()
    if u + n > LIMIT:
        raise SystemExit(f"ELEVENLABS_BUDGET: {u}+{n} > {LIMIT} chars this month — stop, tell the user (quota resets next month or upgrade plan).")
    os.makedirs(ROOT, exist_ok=True); p = _path()
    d = json.load(open(p)) if os.path.exists(p) else {"chars": 0, "log": []}
    d["chars"] += n; d["log"].append({"date": str(datetime.date.today()), "chars": n, "what": what})
    json.dump(d, open(p, "w"), ensure_ascii=False, indent=1)
if __name__ == "__main__":
    print(f"used {used()} / {LIMIT}")
