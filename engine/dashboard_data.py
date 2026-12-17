#!/usr/bin/env python3
"""Контентын самбарын өгөгдөл.

Мөр бүр нэг пост. Гурван эх сурвалжаас үүснэ:
  1. episodes/buffer-snapshot.json — Buffer-т байгаа (товлосон, гарсан) пост. FB+IG хос нэг мөр болно.
     Постыг episodes/buffer-live.json, episodes/<анги>/posts.json дахь дугаараар нь ангитай холбоно.
  2. episodes/dashboard-extra.json — Buffer-т байхгүй мөр: гараар оруулах урт бичлэг, товлоогүй бэлэн
     богино бичлэг, FB-д тавих YouTube линк, Buffer-ийн ноорог.
  3. youtube-shorts/README.md — YouTube Shorts-ийг гараар оруулах жагсаалт (өдөрт 1).

    python3 engine/dashboard_data.py        →  preview/dashboard/plan.json, usage.json

Төрөл (slot):  long урт бичлэг (YouTube) · link урт бичлэг FB-д (линк) · short богино (FB, IG) · ytshort YouTube Shorts
Шат (stage):   planned · ready (бэлэн, товлоогүй / гараар оруулна) · scheduled · published · error
"""
import datetime, glob, json, os, re

import el_usage

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
OUT = os.path.join(ROOT, "preview", "dashboard")
SLOT_NAME = {"long": "Урт бичлэг", "link": "FB линк", "short": "Богино", "ytshort": "YouTube Shorts"}
SLOT_NETS = {"long": "YouTube", "link": "Facebook", "short": "Facebook · Instagram", "ytshort": "YouTube"}
WEEKDAYS = ["Даваа", "Мягмар", "Лхагва", "Пүрэв", "Баасан", "Бямба", "Ням"]
COL = {"facebook": "fb", "instagram": "ig", "youtube": "yt"}
LABEL = {"fb": "Facebook", "ig": "Instagram", "yt": "YouTube"}
WORD = {"sent": "published", "scheduled": "scheduled", "sending": "scheduled", "error": "error",
        "draft": "ready", "needs_approval": "ready"}
UB = datetime.timezone(datetime.timedelta(hours=8))  # Asia/Ulaanbaatar, зуны цаггүй


def load(*parts):
    return json.load(open(os.path.join(ROOT, *parts), encoding="utf-8"))


def episode_title(name):
    path = os.path.join(ROOT, "episodes", name, "script.json")
    if os.path.exists(path):
        return re.sub(r"\s*\(.*?\)\s*$", "", json.load(open(path, encoding="utf-8")).get("title") or "")
    return ""


def episode_of_code(code):
    hits = [os.path.basename(h) for h in sorted(glob.glob(os.path.join(ROOT, "episodes", code + "-*"))) if os.path.isdir(h)]
    return hits[0] if hits else ""


def post_episodes():
    """Buffer-ийн постын дугаар → ангийн хавтас."""
    ids = {}
    for e in load("episodes", "buffer-live.json")["posts"]:
        for key in COL:
            if isinstance(e.get(key), str):
                ids[e[key]] = e["episode"].split("/")[0]
    for path in glob.glob(os.path.join(ROOT, "episodes", "*", "posts.json")):
        for found in re.findall(r"\b6b[0-9a-f]{22}\b", open(path, encoding="utf-8").read()):
            ids.setdefault(found, os.path.basename(os.path.dirname(path)))
    return ids


def shorts_list():
    text = open(os.path.join(ROOT, "youtube-shorts", "README.md"), encoding="utf-8").read()
    pattern = r"^## (\d\d)\. (.*?)\s+·\s+(\d{1,2})/(\d{1,2})\n.*?\*\*Тайлбар:\*\*\n```\n(.*?)\n.*?- \[(.)\]"
    for m in re.finditer(pattern, text, re.S | re.M):
        month, day = int(m.group(3)), int(m.group(4))
        yield {"n": m.group(1), "title": m.group(2), "date": datetime.date(2026 if month >= 6 else 2027, month, day),
               "match": m.group(5).strip(), "done": m.group(6) == "x"}


def blank(date, time, slot, code, title, how="buffer"):
    row = {"key": "", "date": date.isoformat(), "weekday": WEEKDAYS[date.weekday()], "time": time, "slot": slot,
           "slot_name": "Гараар" if (slot, how) == ("ytshort", "hand") else SLOT_NAME[slot] + (" · гараар" if how == "hand" else ""), "code": code, "title": title,
           "nets": SLOT_NETS[slot], "how": how, "stage": "planned", "note": "", "match": ""}
    for col in LABEL:
        row[col] = ""
        row[col + "_status"] = ""
    return row


def main():
    snapshot = load("episodes", "buffer-snapshot.json")
    ids = post_episodes()
    shorts = list(shorts_list())
    extra_doc = load("episodes", "dashboard-extra.json")
    extra, skip = extra_doc["rows"], extra_doc.get("skip_posts", {})
    rows = []

    # 1. Buffer-т байгаа постууд (устгагдсан = "carried", ноорог хоёрыг алгасна)
    posts = [p for p in snapshot["posts"] if not p.get("carried") and p["status"] not in ("draft", "needs_approval") and p.get("dueAt") and p["id"] not in skip]
    for p in sorted(posts, key=lambda p: p["dueAt"]):
        due = datetime.datetime.fromisoformat(p["dueAt"].replace("Z", "+00:00")).astimezone(UB)
        col, name = COL[p["channel"]], ids.get(p["id"], "")
        code = name.split("-")[0]
        is_long = bool(re.fullmatch(r"L\d+", code))
        how, match = "buffer", ""
        if name:
            slot = ("long" if col == "yt" else "link") if is_long else "ytshort" if col == "yt" else "short"
            title = episode_title(name) or p["title"]
            if "зураг" in (p.get("media") or ""):  # хуучин баримт карт (одоо хийдэггүй)
                slot, code = "short", code + " карт"
        else:
            hand_long = next((e for e in extra if e.get("match") and p["title"].startswith(e["match"])), None) if col == "yt" else None
            short = next((s for s in shorts if p["title"].startswith(s["match"])), None) if col == "yt" else None
            if hand_long:
                slot, code, title, how, match = "long", hand_long["code"], hand_long["title"], "hand", hand_long["match"]
            elif short:
                slot, code, title, how, match = "ytshort", "Shorts " + short["n"], short["title"], "hand", short["match"]
                short["seen"] = True
            elif col == "fb" and not p.get("media"):
                slot, title = "link", p["title"]
            else:
                slot, title, how = "short", p["title"] or "Гараар тавьсан пост", "hand"
        if name and col == "yt" and is_long and p["id"] not in [e.get("youtube") for e in load("episodes", "buffer-live.json")["posts"]]:
            how = "hand"  # posts.json-д бичигдсэн, гараар оруулсан урт бичлэг
        mate = next((r for r in rows if slot == "short" and r["slot"] == "short" and r["date"] == due.date().isoformat()
                     and not r[col] and (r["code"], r["title"]) == (code, title) and (r["fb"] or r["ig"])), None)
        row = mate or blank(due.date(), due.strftime("%H:%M"), slot, code, title, how)
        row[col], row[col + "_status"], row["match"] = p["id"], p["status"], match
        if p["status"] == "error":
            row["note"] = p.get("fault", "")
        if not mate:
            rows.append(row)
    for row in rows:
        words = [WORD.get(row[c + "_status"], "scheduled") for c in LABEL if row[c]]
        row["stage"] = ("error" if "error" in words else "published" if all(w == "published" for w in words) else "scheduled")
        if row["slot"] == "short":
            row["nets"] = " · ".join(LABEL[c] for c in LABEL if row[c])

    # 2. Buffer-т байхгүй мөрүүд. Ижил код+төрөлтэй мөр Buffer-ээс гарсан бол хасна.
    have = {(r["code"], r["slot"]) for r in rows}
    for e in extra:
        if (e["code"], e["slot"]) in have:
            continue
        if e["slot"] == "link" and any(r["code"] == e["code"] and r["slot"] == "link" for r in rows):
            continue
        title = e.get("title") or episode_title(episode_of_code(e["code"]))
        row = blank(datetime.date.fromisoformat(e["date"]), e["time"], e["slot"], e["code"], title, e.get("how", "buffer"))
        row["stage"] = "planned" if e["slot"] == "link" else "ready"
        row["note"], row["match"] = e.get("note", ""), e.get("match", "")
        if e.get("yt"):
            row["yt"], row["yt_status"] = e["yt"], "draft"
        rows.append(row)

    # 3. YouTube Shorts — гараар, өдөрт 1
    for s in shorts:
        if s.get("seen"):
            continue
        row = blank(s["date"], "19:00", "ytshort", "Shorts " + s["n"], s["title"], "hand")
        row["stage"], row["match"] = ("published" if s["done"] else "ready"), s["match"]
        rows.append(row)

    order = list(SLOT_NAME)
    rows.sort(key=lambda r: (r["date"], r["time"], order.index(r["slot"]), r["code"]))
    used_keys = {}
    for row in rows:
        base = f"{row['date']}_{row['slot']}_{row['code'] or row['time']}".replace(" ", "")
        used_keys[base] = used_keys.get(base, 0) + 1
        row["key"] = base if used_keys[base] == 1 else f"{base}_{used_keys[base]}"
    now = datetime.datetime.now(UB)
    code = open(os.path.abspath(__file__), encoding="utf-8").read()
    os.makedirs(OUT, exist_ok=True)
    json.dump({"rows": rows, "meta": [
        {"label": "dashboard_data.py", "value": code, "type": "code", "lang": "python"},
        {"label": "Оролт", "value": "episodes/buffer-snapshot.json · episodes/buffer-live.json · episodes/<анги>/posts.json, script.json · episodes/dashboard-extra.json · youtube-shorts/README.md"},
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


if __name__ == "__main__":
    main()
