#!/usr/bin/env python3
"""Buffer-ийн list_posts хариуг episodes/buffer-snapshot.json-д нэгтгэнэ.

    python3 engine/buffer_snapshot.py <list_posts-ийн хариу.json> [<дараагийн хуудас.json> ...] <авсан цаг, ISO>

Олон хуудсыг (after-аар авсан) нэг дор өгч болно. Хариунд багтаагүй хуучин постууд өмнөх бичлэгээрээ
үлдэнэ ("carried": true). via: buffer = Buffer-ээр гарсан, network = сувагт шууд (гараар) орсон.
"""
import json, os, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PATH = os.path.join(ROOT, "episodes", "buffer-snapshot.json")


def read_answer(path):
    d = json.load(open(path, encoding="utf-8"))
    if isinstance(d, list):  # MCP хариу: [{type: text, text: "<json>"}, ...]
        for block in d:
            try:
                page = json.loads(block.get("text", ""))
            except (ValueError, AttributeError):
                continue
            if isinstance(page, dict) and "edges" in page:
                return page
        raise SystemExit("edges олдсонгүй")
    return d


def compact(node):
    assets = node.get("assets") or []
    media = ""
    if assets:
        media = "video" if assets[0].get("type") == "video" else f"{len(assets)} зураг"
    source = (assets[0].get("source") or "") if assets else ""
    return {
        "id": node["id"],
        "channel": node["channelService"],
        "status": node["status"],
        "dueAt": node["dueAt"],
        "sentAt": node["sentAt"],
        "title": (node.get("text") or "").split("\n")[0],
        "media": media,
        "fault": (node.get("error") or {}).get("message", "") if node.get("error") else "",
        "via": node.get("via") or "",
        "url": source if "youtube.com/" in source else "",
    }


def main():
    *answers, taken = sys.argv[1:]
    pages = [read_answer(a) for a in answers]
    fresh = {e["node"]["id"]: compact(e["node"]) for page in pages for e in page["edges"]}
    old = json.load(open(PATH, encoding="utf-8"))["posts"] if os.path.exists(PATH) else []
    carried = [dict(p, carried=True) for p in old if p["id"] not in fresh]
    posts = sorted(list(fresh.values()) + carried, key=lambda p: p["dueAt"] or "")
    json.dump({"takenAt": taken, "hasNextPage": pages[-1]["pageInfo"]["hasNextPage"], "posts": posts},
              open(PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(fresh)} шинэ/шинэчлэгдсэн, {len(carried)} хуучнаар үлдсэн → {os.path.relpath(PATH, ROOT)}")


if __name__ == "__main__":
    main()
