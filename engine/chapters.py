#!/usr/bin/env python3
"""Chapter times of a long film for its YouTube description, taken from the voice timing.
   python3 engine/chapters.py episodes/<ep>      rewrites the «0:00 …» lines in posts.json (or fills {CHAPTERS})"""
import json, re, sys
ep = sys.argv[1].rstrip('/'); S = json.load(open(f'{ep}/script.json')); T = json.load(open(f'{ep}/timing.json')); P = json.load(open(f'{ep}/posts.json'))
at = {s['k']: s['start'] for s in T['scenes']}
rows = []
for i, c in enumerate(S['chapters']):
    t = 0 if not i else int(at[f'c{i}b0']); rows.append(f"{t // 60}:{t % 60:02d} {c.get('title') or c.get('name')}")
gaps = [b - a for a, b in zip([at[f'c{i}b0'] for i in range(len(rows))], [at[f'c{i}b0'] for i in range(1, len(rows))] + [T['duration'] + 20])]          # + the end screen (finalize.sh: --tail 20)
assert min(gaps) >= 10, f'YouTube wants chapters of 10 s or more: {gaps}'
block, y = '\n'.join(rows), P['youtube']
if '{CHAPTERS}' in y['text']: y['text'] = y['text'].replace('{CHAPTERS}', block)
else: y['text'], n = re.subn(r'^0:00 .*(?:\n\d+:\d\d .*)+', lambda m: block, y['text'], count=1, flags=re.M); assert n == 1, 'no chapter block found'
json.dump(P, open(f'{ep}/posts.json', 'w'), ensure_ascii=False, indent=1)
print(block, '\n(practice timing)' if T.get('mock') else '')
