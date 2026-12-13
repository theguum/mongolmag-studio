"""Monthly ElevenLabs character budget (Creator plan ≈100k/month). Raises before a call would exceed it."""
import json, os, datetime
LIMIT = int(os.environ.get("EL_MONTHLY_LIMIT", "95000"))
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
