#!/usr/bin/env python3
"""Контентын самбарын өгөгдөл.

Мөр бүр нэг пост. Дөрвөн эх сурвалжаас үүснэ:
  1. episodes/buffer-snapshot.json — Buffer-т байгаа бүх пост (engine/buffer_snapshot.py). Buffer-ээр гарсан
     (via buffer) ба сувагт шууд, гараар орсон (via network) хоёулаа. FB+IG хос нэг мөр болно.
     Постыг ангитай нь дугаараар (episodes/buffer-live.json, episodes/<анги>/posts.json), YouTube-ийн
     видеоны дугаараар (fb_links) эсвэл тайлбарын эхний мөрөөр (youtube-upload.txt, posts.json) тулгана.
  2. youtube-shorts/README.md, youtube-shorts/MMDD-5.txt — YouTube Shorts-ийг гараар оруулах жагсаалтууд.
     Buffer гараар оруулсан Shorts-ын заримыг л таньдаг тул таниагүйг нь жагсаалтаар нь нэмнэ.
  3. episodes/dashboard-extra.json — Buffer-т байхгүй мөр: гараар оруулах урт бичлэг, товлоогүй бэлэн
     богино бичлэг, FB-д тавих YouTube линк.
  4. episodes/youtube-channel.json — сувагт нийтэд харагдаж буй бичлэг, үзэлт (engine/youtube_channel.py).
     Гараар оруулах Shorts сувагт харагдахгүй бол «нийтлэгдсэн» гэж тооцохгүй.

    python3 engine/dashboard_data.py        →  preview/dashboard/plan.json, usage.json

Төрөл (slot):  long урт бичлэг (YouTube) · link урт бичлэг FB-д (линк) · short богино (FB, IG) · ytshort YouTube Shorts
Шат (stage):   planned · wip (хийгдэж байна) · ready (бэлэн, товлоогүй / гараар оруулна) · scheduled · published · error
Яаж (how):     buffer · hand (гараар: YouTube Studio, Instagram, Facebook-т шууд)
"""
import datetime, glob, json, os, re

import el_usage

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
OUT = os.path.join(ROOT, "preview", "dashboard")
SLOT_NAME = {"long": "Урт бичлэг", "link": "FB линк", "short": "Богино", "ytshort": "YouTube Shorts"}
HAND_NAME = {"long": "Урт бичлэг · гараар", "link": "FB линк · гараар", "short": "Шууд тавьсан", "ytshort": "Shorts · гараар"}
SLOT_NETS = {"long": "YouTube", "link": "Facebook", "short": "Facebook · Instagram", "ytshort": "YouTube"}
WEEKDAYS = ["Даваа", "Мягмар", "Лхагва", "Пүрэв", "Баасан", "Бямба", "Ням"]
COL = {"facebook": "fb", "instagram": "ig", "youtube": "yt"}
LABEL = {"fb": "Facebook", "ig": "Instagram", "yt": "YouTube"}
WORD = {"sent": "published", "scheduled": "scheduled", "sending": "scheduled", "error": "error",
        "draft": "ready", "needs_approval": "ready"}
UB = datetime.timezone(datetime.timedelta(hours=8))  # Asia/Ulaanbaatar, зуны цаггүй
LONG = re.compile(r"[LNA]\d{3}")
POST_ID = re.compile(r"\b6b[0-9a-f]{22}\b")
VIDEO_ID = re.compile(r"(?:youtu\.be/|youtube\.com/(?:watch\?v=|shorts/))([A-Za-z0-9_-]{11})")
CODE_IN_KEY = re.compile(r"(?<![A-Za-z0-9/:])(\d{3}(?:-[a-z0-9-]+)?|[LNA]\d{3}[a-z]?(?:-[a-z0-9-]+)?)(?![\w:])")


def load(*parts):
    return json.load(open(os.path.join(ROOT, *parts), encoding="utf-8"))


def folders():
    return sorted(os.path.basename(h) for h in glob.glob(os.path.join(ROOT, "episodes", "*")) if os.path.isdir(h))


FOLDERS = folders()


def episode_of(label):
    """«L013», «031-soyombo», «L010-2050/…» → ангийн хавтасны нэр."""
    label = (label or "").split("/")[0]
    if label in FOLDERS:
        return label
    code = label.split("-")[0]
    hits = [f for f in FOLDERS if f == code or f.startswith(code + "-")]
    return hits[0] if hits else ""


def episode_title(name):
    path = os.path.join(ROOT, "episodes", name, "script.json")
    if os.path.exists(path):
        return re.sub(r"\s*\(.*?\)\s*$", "", json.load(open(path, encoding="utf-8")).get("title") or "")
    return ""


def norm(text):
    text = re.sub(r"#\w+", "", text or "")
    return re.sub(r"[^\w]+", " ", text.lower()).strip()


def post_episodes(extra):
    """Buffer-ийн постын дугаар → ангийн хавтас. buffer-live.json-ийг бүхэлд нь (fb_links, _note_* гэх мэт), posts.json-уудыг уншина."""
    ids = {post: episode_of(code) for post, code in extra.get("post_ids", {}).items()}

    def walk(obj, ctx):
        if isinstance(obj, dict):
            own = obj.get("episode") or obj.get("ep") or ctx
            for key, value in obj.items():
                found = CODE_IN_KEY.search(key) if isinstance(key, str) else None
                walk(value, found.group(1) if found else own)
        elif isinstance(obj, list):
            for value in obj:
                walk(value, ctx)
        elif isinstance(obj, str):
            for hit in POST_ID.finditer(obj):
                label = ctx
                if not label:  # «09:00 034 зүрх … (post 6b…)» — ID-гийн өмнөх 60 тэмдэгтэд байгаа код
                    near = CODE_IN_KEY.findall(obj[max(0, hit.start() - 60):hit.start()])
                    label = near[-1] if near else ""
                name = episode_of(label)
                if name:
                    ids.setdefault(hit.group(0), name)

    walk(load("episodes", "buffer-live.json"), "")
    for path in glob.glob(os.path.join(ROOT, "episodes", "*", "posts.json")):
        for found in POST_ID.findall(open(path, encoding="utf-8").read()):
            ids.setdefault(found, os.path.basename(os.path.dirname(path)))
    return ids


def video_episodes(extra):
    """YouTube-ийн видеоны дугаар → урт бичлэгийн хавтас (гараар оруулсныг танихад)."""
    vids = {}
    live = load("episodes", "buffer-live.json")
    for code, link in live.get("fb_links", {}).items():
        for url in (link.get("yt"), link.get("youtube")):
            found = VIDEO_ID.search(url or "")
            if found:
                vids.setdefault(found.group(1), episode_of(code))
    for entry in live.get("posts", []):
        found = VIDEO_ID.search(entry.get("url") or "")
        if found and LONG.fullmatch(entry["episode"].split("-")[0]):
            vids.setdefault(found.group(1), episode_of(entry["episode"]))
    for vid, code in extra.get("youtube_ids", {}).items():
        vids.setdefault(vid, episode_of(code))
    return vids


def long_openings():
    """Урт бичлэгийн YouTube тайлбарын эхний мөр → хавтас (гараар оруулсан бичлэгийг Buffer-ийн бичвэрээр нь танина)."""
    found = {}
    for name in FOLDERS:
        if not LONG.fullmatch(name.split("-")[0]):
            continue
        lines = []
        upload = os.path.join(ROOT, "episodes", name, "youtube-upload.txt")
        if os.path.exists(upload):
            m = re.search(r"ТАЙЛБАР:\s*\n(.+)", open(upload, encoding="utf-8").read())
            if m:
                lines.append(m.group(1))
        posts = os.path.join(ROOT, "episodes", name, "posts.json")
        if os.path.exists(posts):
            yt = json.load(open(posts, encoding="utf-8")).get("youtube")
            if isinstance(yt, dict):
                lines.append((yt.get("description") or yt.get("text") or "").split("\n")[0])
        for line in lines:
            if norm(line)[:30]:
                found.setdefault(norm(line)[:30], name)
    return found


def shorts_lists():
    """YouTube Shorts-ийн гараар оруулах жагсаалтууд. Нэг бичлэг хэд хэдэн жагсаалтад орсон бол сүүлийнх нь давамгайлна."""
    entries = []
    text = open(os.path.join(ROOT, "youtube-shorts", "README.md"), encoding="utf-8").read()
    for m in re.finditer(r"^## (\d\d)\. (.*?)\s+·\s+(\d{1,2})/(\d{1,2})\n(.*?)(?=^## |\Z)", text, re.S | re.M):
        body = m.group(5)
        file = re.search(r"Файл: `([^`]*)`", body)
        desc = re.search(r"\*\*Тайлбар:\*\*\n```\n(.*?)\n", body)
        done = re.search(r"- \[(.)\]", body)
        month, day = int(m.group(3)), int(m.group(4))
        entries.append({"list": "README", "title": m.group(2).strip(), "date": datetime.date(2026 if month >= 6 else 2027, month, day),
                        "time": "", "desc": desc.group(1).strip() if desc else "", "file": file.group(1) if file else "",
                        "done": bool(done and done.group(1) == "x")})
    for path in sorted(glob.glob(os.path.join(ROOT, "youtube-shorts", "[01][0-9][0-3][0-9]-*.txt"))):
        stem = os.path.basename(path)
        month, day = int(stem[:2]), int(stem[2:4])
        text = open(path, encoding="utf-8").read()
        for m in re.finditer(r"^=== (\d\d:\d\d) · (?:файл: )?(\S+) ===\n(.*?)(?=^=== |\Z)", text, re.S | re.M):
            title = re.search(r"ГАРЧИГ:\n(.*?)\n", m.group(3))
            desc = re.search(r"ТАЙЛБАР:\n(.*?)\n", m.group(3))
            entries.append({"list": stem, "title": re.sub(r"\s*#shorts\b", "", title.group(1) if title else "").strip(),
                            "date": datetime.date(2026 if month >= 6 else 2027, month, day), "time": m.group(1),
                            "desc": desc.group(1).strip() if desc else "", "file": m.group(2), "done": False})
    groups = []
    for e in entries:
        code = re.search(r"(?:^|[/-])(\d{3})-", e["file"])
        e["code"] = code.group(1) if code else ""
        same = next((g for g in groups if norm(g["title"])[:16] == norm(e["title"])[:16]
                     or (len(e["desc"]) >= 20 and norm(g["desc"]) == norm(e["desc"]))), None)
        if same:
            same.update({k: v for k, v in e.items() if v or k == "done"} | {"code": same["code"] or e["code"], "done": same["done"] or e["done"],
                                                                              "descs": same["descs"] + [e["desc"]]})
        else:
            groups.append(dict(e, descs=[e["desc"]]))
    return groups


def blank(date, time, slot, code, title, how="buffer"):
    row = {"key": "", "date": date.isoformat(), "weekday": WEEKDAYS[date.weekday()], "time": time, "slot": slot,
           "slot_name": HAND_NAME[slot] if how == "hand" else SLOT_NAME[slot], "code": code, "title": title,
           "nets": SLOT_NETS[slot], "how": how, "stage": "planned", "note": "", "match": ""}
    for col in LABEL:
        row[col] = ""
        row[col + "_status"] = ""
    return row


def main():
    snapshot = load("episodes", "buffer-snapshot.json")
    extra_doc = load("episodes", "dashboard-extra.json")
    extra, skip = extra_doc["rows"], extra_doc.get("skip_posts", {})
    ids, vids, openings, shorts = post_episodes(extra_doc), video_episodes(extra_doc), long_openings(), shorts_lists()
    now = datetime.datetime.now(UB)
    channel_path = os.path.join(ROOT, "episodes", "youtube-channel.json")
    channel = load("episodes", "youtube-channel.json") if os.path.exists(channel_path) else None
    public = {v["id"]: v for v in (channel["videos"] + channel["shorts"] if channel else [])}
    folder_vid = {name: vid for vid, name in vids.items() if name}

    claimed = {}

    def same_title(a, b):
        a, b = norm(a), norm(b)
        return bool(a and b) and (a == b or (min(len(a), len(b)) >= 12 and (a.startswith(b) or b.startswith(a))))

    def on_channel(row, vid=None, pool="videos"):
        """Сувагт нийтэд харагдаж байвал үзэлтийг нь мөрөнд бичнэ. Нэг видеог нэг л дугаарт ононо."""
        if not channel:
            return None
        vid = vid or folder_vid.get(episode_of(row["code"]) if row["code"] else "")
        seen = public.get(vid) if vid else None
        if not seen:
            seen = next((v for v in channel[pool] if claimed.get(v["id"], row["code"]) == row["code"]
                         and same_title(v["title"], row["title"])), None)
        if seen and claimed.get(seen["id"], row["code"]) != row["code"]:
            seen = None
        if seen:
            claimed[seen["id"]] = row["code"]
            row["views"], row["video"], row["views_at"] = seen["views"], seen["id"], channel["takenAt"]
        return seen
    rows = []

    # 1. Buffer-т байгаа постууд (устгагдсан = "carried", ноорог хоёрыг алгасна)
    posts = [p for p in snapshot["posts"] if not p.get("carried") and p["status"] not in ("draft", "needs_approval") and p.get("dueAt") and p["id"] not in skip]
    for p in sorted(posts, key=lambda p: p["dueAt"]):
        due = datetime.datetime.fromisoformat(p["dueAt"].replace("Z", "+00:00")).astimezone(UB)
        col, name, url = COL[p["channel"]], ids.get(p["id"], ""), p.get("url", "")
        how = "hand" if p.get("via") == "network" else "buffer"
        match, title, slot, short = "", "", "", None
        video = VIDEO_ID.search(url)
        if not name and video:
            name = vids.get(video.group(1), "")
        if not name and col == "yt" and "/watch" in url:
            name = next((n for key, n in openings.items() if key and norm(p["title"]).startswith(key[:25])), "")
        if col == "yt" and ("/shorts/" in url or (not name and p["title"])):
            short = next((s for s in shorts if any(d and norm(p["title"]) == norm(d) for d in s["descs"])), None)
        code = name.split("-")[0] if name else ""
        is_long = bool(LONG.fullmatch(code))
        if "зураг" in (p.get("media") or ""):  # хуучин баримт карт (одоо хийдэггүй)
            slot, code, title = "short", (code + " карт").strip(), (episode_title(name) if name else "") or p["title"]
        elif short:
            short["seen"] = True
            slot, code, title, match = "ytshort", short["code"] or code, short["title"], short["desc"]
        elif col == "yt":
            slot = "long" if is_long or "/watch" in url else "ytshort"
        elif is_long:
            slot = "link"
        elif col == "fb" and not p.get("media"):
            slot = "link"
        else:
            slot = "short"
        if not title:
            title = (episode_title(name) if name else "") or p["title"] or ("Шууд тавьсан видео (тайлбаргүй)" if how == "hand" else "Тайлбаргүй пост")
        # FB+IG хос: ижил өдөр, ижил анги (эсвэл 3 минутын дотор гараар тавьсан тайлбаргүй видео) нэг мөр
        mate = None
        if slot == "short":
            for r in rows:
                if r["slot"] != "short" or r[col] or not (r["fb"] or r["ig"]) or r["how"] != how:
                    continue
                if code and (r["code"], r["title"], r["date"]) == (code, title, due.date().isoformat()):
                    mate = r
                elif not code and how == "hand" and not r["code"] and abs((r["_due"] - due).total_seconds()) <= 180:
                    mate = r
                if mate:
                    break
            if not mate and not code and how == "hand":  # FB нэг видеог хоёр удаа бүртгэдэг
                twin = next((r for r in rows if r["slot"] == "short" and r["how"] == "hand" and not r["code"] and r[col]
                             and abs((r["_due"] - due).total_seconds()) <= 180), None)
                if twin:
                    continue
        row = mate or blank(due.date(), due.strftime("%H:%M"), slot, code, title, how)
        row["_due"] = row.get("_due") or due
        row[col], row[col + "_status"] = p["id"], p["status"]
        row["match"] = row["match"] or match
        if slot == "link" and p.get("media"):
            row["slot_name"] = "Урт бичлэг · FB-д бүтнээр"
        if p["status"] == "error":
            row["note"] = p.get("fault", "")
        if col == "yt":
            on_channel(row, video.group(1) if video else folder_vid.get(name), "videos" if slot == "long" else "shorts")
        if not mate:
            rows.append(row)
    for row in rows:
        words = [WORD.get(row[c + "_status"], "scheduled") for c in LABEL if row[c]]
        row["stage"] = ("error" if "error" in words else "published" if all(w == "published" for w in words) else "scheduled")
        if row["slot"] in ("short", "ytshort"):
            row["nets"] = " · ".join(LABEL[c] for c in LABEL if row[c])
        row.pop("_due", None)

    # 2. Buffer-т байхгүй мөрүүд. Ижил код+төрөлтэй мөр Buffer-ээс гарсан бол хасна.
    have = {(r["code"], r["slot"]) for r in rows if r["code"]}
    for e in extra:
        if (e["code"], e["slot"]) in have:
            continue
        name = episode_of(e["code"])
        title = e.get("title") or episode_title(name)
        row = blank(datetime.date.fromisoformat(e["date"]), e["time"], e["slot"], e["code"], title, e.get("how", "buffer"))
        row["stage"] = e.get("stage") or ("planned" if e["slot"] == "link" else "ready")
        row["note"], row["match"] = e.get("note", ""), e.get("match", "")
        if row["nets"] == "YouTube" and on_channel(row, pool="videos" if e["slot"] == "long" else "shorts"):
            row["stage"], row["note"] = "published", ("Гараар оруулсан · " if row["how"] == "hand" else "") + "Сувагт харагдаж байна"
        rows.append(row)

    # 3. YouTube Shorts — гараар. Buffer таниагүйг нь жагсаалтаар нь.
    have = {(r["code"], r["slot"]) for r in rows if r["code"]}
    for s in shorts:
        if s.get("seen"):
            continue
        code = s["code"] or "Shorts"
        if s["code"] and (code, "ytshort") in have:
            continue
        row = blank(s["date"], s["time"] or "—", "ytshort", code, s["title"], "hand")
        row["match"] = s["desc"]
        at = datetime.datetime.combine(s["date"], datetime.time.fromisoformat(s["time"] or "23:59"), UB)
        if channel:
            checked = channel["takenAt"][5:16].replace("-", "/").replace("T", " ")
            if on_channel(row, pool="shorts"):
                row["stage"], row["note"] = "published", "Гараар оруулсан · Buffer-т бүртгэгдээгүй"
            elif at <= now or s["done"]:
                row["stage"], row["note"] = "ready", f"Сувагт харагдахгүй байна ({checked}-д шалгав). YouTube Studio-д ноорог эсвэл товлосон хэвээр байж магадгүй."
            else:
                row["stage"], row["note"] = "ready", "Файл бэлэн, чатаар өгсөн"
        elif s["done"] or (s["list"] != "README" and s["list"][:4] < now.strftime("%m%d")):
            row["stage"], row["note"] = "published", "Гараар оруулсан · Buffer-т бүртгэгдээгүй"
        elif at > now or s["list"] == "README":
            row["stage"], row["note"] = "ready", "Файл бэлэн, чатаар өгсөн"
        else:
            row["stage"], row["note"] = "ready", "Цаг нь болсон — оруулаагүй бол оруулна"
        rows.append(row)
        have.add((code, "ytshort"))

    order = list(SLOT_NAME)
    rows.sort(key=lambda r: (r["date"], r["time"], order.index(r["slot"]), r["code"]))
    used_keys = {}
    for row in rows:
        base = f"{row['date']}_{row['slot']}_{row['code'] or row['time']}".replace(" ", "")
        used_keys[base] = used_keys.get(base, 0) + 1
        row["key"] = base if used_keys[base] == 1 else f"{base}_{used_keys[base]}"
    code = open(os.path.abspath(__file__), encoding="utf-8").read()
    os.makedirs(OUT, exist_ok=True)
    for row in rows:
        row.setdefault("views", None)
        row.setdefault("video", "")
        row.setdefault("views_at", "")
    json.dump({"rows": rows, "meta": [
        {"label": "dashboard_data.py", "value": code, "type": "code", "lang": "python"},
        {"label": "Оролт", "value": "episodes/buffer-snapshot.json (Buffer: buffer + network) · episodes/buffer-live.json · episodes/<анги>/posts.json, script.json, youtube-upload.txt · youtube-shorts/README.md, MMDD-5.txt · episodes/dashboard-extra.json"},
        {"label": "Buffer-ийн төлөв бичигдсэн цаг", "value": snapshot["takenAt"]},
        {"label": "YouTube сувгийг уншсан цаг", "value": channel["takenAt"] if channel else "—"},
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

    count, hand = {}, 0
    for r in rows:
        count[r["stage"]] = count.get(r["stage"], 0) + 1
        hand += r["how"] == "hand"
    print(f"{len(rows)} мөр · {count} · гараар {hand} · ElevenLabs {used}/{el_usage.LIMIT}")


if __name__ == "__main__":
    main()
