#!/usr/bin/env python3
"""Самбарын (claude.ai artifact, «Data» төрөл) баримтуудыг файл болгож бэлдэнэ.

    python3 engine/dashboard_data.py                       # preview/dashboard/plan.json, usage.json
    (хоёр файлыг artifact-д upload_asset → /_blob/<id> хаяг авна)
    python3 engine/dashboard_docs.py <plan-ийн хаяг> <usage-ийн хаяг>
    (preview/dashboard/docs/*.json-ийг db_write_files-оор бичнэ: dash/meta, datasets/buffer|plan|usage, files/index.html)
"""
import datetime, json, os, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
OUT = os.path.join(ROOT, "preview", "dashboard", "docs")
ORG = "6b0af779f4da1c7ddff0ecba"  # Buffer: "My organization"


def main():
    plan_url, usage_url = sys.argv[1], sys.argv[2]
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    stamp = {"at": now, "by": "Claude"}
    docs = {
        "meta": {"title": "МонголМааг — контентын самбар", "lang": "mn"},
        "buffer": {
            "title": "Buffer-ийн сүүлийн 100 пост",
            "description": "Buffer дээрх хамгийн сүүлд товлогдсон 100 пост: суваг, төлөв, товлосон ба гарсан цаг.",
            "source": {"kind": "call", "connector": "Buffer", "tool": "list_posts",
                       "args": {"organizationId": ORG, "first": 100, "sort": [{"field": "dueAt", "direction": "desc"}]}},
        },
        "plan": {
            "title": "Контентын төлөвлөгөө, үйлдвэрлэлийн шат",
            "description": "Өдөр бүрийн постын жагсаалт: сэдэв, үйлдвэрлэлийн шат, Buffer-ийн постын дугаар, сүүлд бичигдсэн төлөв.",
            "source": {"kind": "file", "url": plan_url, "name": "plan.json", "format": "json"},
            "updated": stamp, "schedule": "Чатаар ажил хийх бүрд дахин үүсгэнэ (өдөрт нэгээс доошгүй)", "staleAfterHours": 48,
        },
        "usage": {
            "title": "ElevenLabs-ийн сарын хэрэглээ",
            "description": "Энэ сард дуу үүсгэхэд зарцуулсан тэмдэгт ба сарын төсөв.",
            "source": {"kind": "file", "url": usage_url, "name": "usage.json", "format": "json"},
            "updated": stamp, "schedule": "Чатаар ажил хийх бүрд дахин үүсгэнэ (өдөрт нэгээс доошгүй)", "staleAfterHours": 48,
        },
        "index": {"text": open(os.path.join(ROOT, "dashboard", "index.html"), encoding="utf-8").read()},
    }
    os.makedirs(OUT, exist_ok=True)
    for name, doc in docs.items():
        json.dump(doc, open(os.path.join(OUT, name + ".json"), "w", encoding="utf-8"), ensure_ascii=False)
    print(now, {name: os.path.getsize(os.path.join(OUT, name + ".json")) for name in docs})


if __name__ == "__main__":
    main()
