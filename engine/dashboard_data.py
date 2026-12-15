#!/usr/bin/env python3
"""Контентын самбарын өгөгдөл.

SCHEDULE.md-ийн хуваарь, Buffer-т товлосон постын бичлэг (episodes/buffer-live.json),
Buffer-ийн сүүлд авсан төлөв (episodes/buffer-snapshot.json) болон episode хавтас дахь
файлуудаас контент бүрийн мөрийг үүсгэнэ. Гараар бичсэн мөр байхгүй.

    python3 engine/dashboard_data.py        →  preview/dashboard/plan.json, usage.json

Шат (stage):
  planned    хуваарьт байгаа, ажил эхлээгүй
  wip        episode хавтас / cards.js үүссэн, SCHEDULE.md-д 🎬 тэмдэггүй
  ready      SCHEDULE.md-д 🎬 (файл бэлэн, Buffer-т товлоогүй)
  scheduled  Buffer-т товлосон        published  Buffer нийтэлсэн        error  Buffer нийтэлж чадаагүй
"""
import datetime, glob, json, os, re

import el_usage

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
OUT = os.path.join(ROOT, "preview", "dashboard")
SLOTS = [("card", "09:00", "Карт"), ("short", "12:00", "Shorts"), ("long", "19:00", "Урт бичлэг"),
         ("summary", "19:30", "Товч"), ("clip", "21:30", "Клип")]
WEEKDAYS = ["Даваа", "Мягмар", "Лхагва", "Пүрэв", "Баасан", "Бямба", "Ням"]
CHANNELS = [("fb", "facebook", "Facebook"), ("ig", "instagram", "Instagram"), ("yt", "youtube", "YouTube")]
WORD = {"sent": "published", "scheduled": "scheduled", "sending": "scheduled", "error": "error",
        "draft": "ready", "needs_approval": "ready"}
UB = datetime.timezone(datetime.timedelta(hours=8))  # Asia/Ulaanbaatar, зуны цаггүй
warnings = []


def load(*parts):
    return json.load(open(os.path.join(ROOT, *parts), encoding="utf-8"))


def parse_cell(text):
    """'L003c Харх ба товчлуур ✅' → ('L003c', 'Харх ба товчлуур', 'scheduled')"""
    text = text.strip()
    if text in ("—", "-", ""):
        return None
    mark = "scheduled" if "✅" in text else "ready" if "🎬" in text else "error" if "⚠" in text else ""
    text = re.sub(r"\(.*?\)", "", re.sub("[✅🎬⚠️]", "", text)).strip()
    code, _, rest = text.partition(" ")
    return code, rest.strip(), mark


def schedule_rows():
    for line in open(os.path.join(ROOT, "SCHEDULE.md"), encoding="utf-8"):
        m = re.match(r"\|\s*(\d\d)/(\d\d)\s*\|(.*)\|\s*$", line)
        if not m:
            continue
        month, day = int(m.group(1)), int(m.group(2))
        date = datetime.date(2026 if month >= 6 else 2027, month, day)
        cells = [c for c in m.group(3).split("|")]
        if len(cells) == len(SLOTS):
            yield date, [parse_cell(c) for c in cells]


def episode_dir(prefix):
    hits = [h for h in sorted(glob.glob(os.path.join(ROOT, "episodes", prefix + "*"))) if os.path.isdir(h)]
    return hits[0] if hits else None


def steps(slot, folder):
    """Хийгдэж буй ажлын аль алхам нь бэлэн болсныг файлаар нь тодорхойлно."""
    has = lambda name: os.path.exists(os.path.join(folder, name))
    if slot == "card":
        todo = [("карт", has("cards.js"))]
    elif slot == "long":
        todo = [("скрипт", has("script.json") or has("script.md")), ("дуу", has("timing.json")),
                ("зураглал", has("scenes.js")), ("thumbnail", has("thumbnail.png"))]
    else:
        todo = [("скрипт", has("script.json")), ("дуу", has("timing.json")), ("зураглал", has("scenes.js"))]
    done = [name for name, ok in todo if ok]
    left = [name for name, ok in todo if not ok]
    if not done:
        return ""
    if not left:
        return ", ".join(done).capitalize() + " бэлэн · рендер, шалгалт үлдсэн"
    return ", ".join(done).capitalize() + " бэлэн · дараагийнх нь " + left[0]


def main():
    posts_by_episode = {e["episode"]: e for e in load("episodes", "buffer-live.json")["posts"]}
    snapshot = load("episodes", "buffer-snapshot.json")
    seen = {p["id"]: p for p in snapshot["posts"]}
    rows = []
    for date, cells in schedule_rows():
        long_cell = cells[2]
        long_code = long_cell[0] if long_cell else ""
        long_title = long_cell[1] if long_cell else ""
        for (slot, slot_time, slot_name), cell in zip(SLOTS, cells):
            if not cell:
                continue
            code, rest, mark = cell
            # богино бичлэгийн хавтас "003-…", бусад нь кодоороо ("L003-…", "L003s-…"); карт нь урт бичлэгийнхээ хавтсанд
            folder = episode_dir((re.sub(r"\D", "", code).zfill(3) if slot == "short" else code) + "-")
            name = os.path.basename(folder) if folder else ""
            entry = posts_by_episode.get(name + "/cards" if slot == "card" else name) if name else None

            title = long_title
            if slot == "clip" and rest:
                title = rest
            if slot == "short":
                title = rest or "Сэдэв сонгоогүй"
                if folder and os.path.exists(os.path.join(folder, "script.json")):
                    title = load("episodes", name, "script.json").get("title") or title

            row = {"key": f"{date.isoformat()}_{slot}", "date": date.isoformat(), "weekday": WEEKDAYS[date.weekday()],
                   "time": slot_time, "slot": slot, "slot_name": slot_name,
                   "code": code, "title": title,
                   "nets": "YouTube" if slot == "long" else "Facebook · Instagram",
                   "stage": "planned", "note": ""}
            for col, _, _ in CHANNELS:
                row[col] = ""
                row[col + "_status"] = ""

            ids = {}
            if entry:
                for col, key, _ in CHANNELS:
                    if entry.get(key) and not str(entry.get(key + "_status", "")).startswith("draft"):
                        ids[col] = entry[key]
            if ids:
                words, due = [], []
                for col, key, label in CHANNELS:
                    if col not in ids:
                        continue
                    post = seen.get(ids[col])
                    if not post:
                        warnings.append(f"{row['key']}: {label} пост {ids[col]} Buffer-ийн бичлэгт алга")
                    status = post["status"] if post else "scheduled"
                    row[col], row[col + "_status"] = ids[col], status
                    words.append(WORD.get(status, "scheduled"))
                    if post and post.get("dueAt") and status != "error":
                        due.append(datetime.datetime.fromisoformat(post["dueAt"].replace("Z", "+00:00")).astimezone(UB))
                row["stage"] = ("error" if "error" in words else "published" if all(w == "published" for w in words)
                                else "scheduled" if any(w in ("scheduled", "published") for w in words) else "ready")
                row["nets"] = " · ".join(label for col, _, label in CHANNELS if col in ids)
                if due and min(due).date() == date:
                    row["time"] = min(due).strftime("%H:%M")
                if row["stage"] == "error":
                    faults = [seen[i].get("fault", "") for i in ids.values() if i in seen and seen[i]["status"] == "error"]
                    row["note"] = entry.get("note_mn") or " · ".join(f for f in faults if f)
            else:
                if mark in ("scheduled", "error"):
                    warnings.append(f"{row['key']}: SCHEDULE.md-д тэмдэгтэй ч Buffer-ийн постын дугаар алга")
                made = folder and (slot != "card" or os.path.exists(os.path.join(folder, "cards.js")))
                if mark == "ready":
                    row["stage"] = "ready"
                elif made:
                    row["stage"] = "wip"
                    row["note"] = steps(slot, folder)
            rows.append(row)

    rows.sort(key=lambda r: (r["date"], [s[0] for s in SLOTS].index(r["slot"])))
    now = datetime.datetime.now(UB)
    code = open(os.path.abspath(__file__), encoding="utf-8").read()
    os.makedirs(OUT, exist_ok=True)
    json.dump({"rows": rows, "meta": [
        {"label": "dashboard_data.py", "value": code, "type": "code", "lang": "python"},
        {"label": "Оролт", "value": "SCHEDULE.md · episodes/buffer-live.json · episodes/buffer-snapshot.json · episodes/<анги>/ доторх файлууд"},
        {"label": "Buffer-ийн төлөв бичигдсэн цаг", "value": snapshot["takenAt"]},
        {"label": "Үүсгэсэн цаг", "value": now.isoformat(timespec="seconds")},
    ]}, open(os.path.join(OUT, "plan.json"), "w", encoding="utf-8"), ensure_ascii=False)

    month = f"{now:%Y-%m}"
    usage_path = os.path.join(ROOT, "usage", f"elevenlabs-{month}.json")
    used = json.load(open(usage_path, encoding="utf-8"))["chars"] if os.path.exists(usage_path) else 0
    json.dump({"rows": [{"month": month, "month_name": f"{now.month}-р сар", "used": used, "limit": el_usage.LIMIT,
                         "left": el_usage.LIMIT - used}], "meta": [
        {"label": "dashboard_data.py", "value": code, "type": "code", "lang": "python"},
        {"label": "Оролт", "value": f"usage/elevenlabs-{month}.json (дуу үүсгэх бүрд engine/el_usage.py нэмж бичдэг) · сарын төсөв: engine/el_usage.py LIMIT"},
        {"label": "Үүсгэсэн цаг", "value": now.isoformat(timespec="seconds")},
    ]}, open(os.path.join(OUT, "usage.json"), "w", encoding="utf-8"), ensure_ascii=False)

    count = {}
    for r in rows:
        count[r["stage"]] = count.get(r["stage"], 0) + 1
    print(f"{len(rows)} мөр · {count} · ElevenLabs {used}/{el_usage.LIMIT}")
    for w in warnings:
        print("  ⚠", w)


if __name__ == "__main__":
    main()
