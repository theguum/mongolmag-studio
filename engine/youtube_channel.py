#!/usr/bin/env python3
"""YouTube сувгийн нийтэд харагдаж буй бичлэгүүд → episodes/youtube-channel.json (самбарт: аль нь гарсан, хэдэн үзэлттэй).

    curl -s -o <хавтас>/videos.html -H "Accept-Language: en-US,en;q=0.9" -A "Mozilla/5.0 ..." https://www.youtube.com/@mongolmag/videos
    curl -s -o <хавтас>/shorts.html ... https://www.youtube.com/@mongolmag/shorts
    python3 engine/youtube_channel.py <хавтас>/videos.html <хавтас>/shorts.html

Хуудасны эхний ачаалалд ~30 бичлэг багтдаг. Товлосон, ноорог (private) бичлэг энд харагдахгүй.
"""
import datetime, json, os, re, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
PATH = os.path.join(ROOT, "episodes", "youtube-channel.json")


def initial(path):
    text = open(path, encoding="utf-8").read()
    found = re.search(r"var ytInitialData = (\{.*?\});</script>", text, re.S)
    if not found:
        raise SystemExit(f"{path}: ytInitialData олдсонгүй")
    return json.loads(found.group(1))


def collect(obj, key, out):
    if isinstance(obj, dict):
        if key in obj:
            out.append(obj[key])
        for value in obj.values():
            collect(value, key, out)
    elif isinstance(obj, list):
        for value in obj:
            collect(value, key, out)
    return out


def views(text):
    """'12K views' / '1.6K' / '939' → тоо."""
    m = re.match(r"([\d.,]+)\s*([KMB]?)", (text or "").strip())
    if not m:
        return None
    n = float(m.group(1).replace(",", ""))
    return int(round(n * {"": 1, "K": 1e3, "M": 1e6, "B": 1e9}[m.group(2)]))


def main():
    videos_html, shorts_html = sys.argv[1], sys.argv[2]
    videos = []
    for item in collect(initial(videos_html), "lockupViewModel", []):
        meta = item.get("metadata", {}).get("lockupMetadataViewModel", {})
        parts = [p.get("text", {}).get("content", "") for row in meta.get("metadata", {}).get("contentMetadataViewModel", {}).get("metadataRows", [])
                 for p in row.get("metadataParts", [])]
        videos.append({"id": item.get("contentId"), "title": meta.get("title", {}).get("content", ""),
                       "views": views(parts[0]) if parts else None, "views_text": parts[0] if parts else "", "ago": parts[1] if len(parts) > 1 else ""})
    shorts = []
    for item in collect(initial(shorts_html), "shortsLockupViewModel", []):
        over = item.get("overlayMetadata", {})
        count = "".join(p.get("text", {}).get("content", "") for p in over.get("secondRow", {}).get("metadataParts", []))
        shorts.append({"id": (item.get("entityId") or "").replace("shorts-shelf-item-", ""),
                       "title": re.sub(r"\s*#shorts\b", "", over.get("primaryText", {}).get("content", "")).strip(),
                       "views": views(count), "views_text": count})
    taken = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).isoformat(timespec="minutes")
    json.dump({"takenAt": taken, "channel": "https://www.youtube.com/@mongolmag", "videos": videos, "shorts": shorts},
              open(PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(videos)} урт, {len(shorts)} Shorts → {os.path.relpath(PATH, ROOT)}")


if __name__ == "__main__":
    main()
