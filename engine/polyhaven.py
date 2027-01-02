#!/usr/bin/env python3
"""Poly Haven library for the studio: real light (HDRI), real surfaces (textures) and real objects (models). All CC0: free to use, no credit needed.

  python3 engine/polyhaven.py find "wooden table" [hdris|textures|models] [--n 12] [--sheet out.png]   best matches; any language works
  python3 engine/polyhaven.py get <slug> [<slug> ...] [--res 2k]                                       download into engine/assets/polyhaven/<slug>/
  python3 engine/polyhaven.py sync                                                                      fetch again everything in list.json (fresh clone)
  python3 engine/polyhaven.py list

Only list.json is kept in git; the files themselves come back with "sync".
A slug folder holds: HDRI -> light.hdr, preview.jpg · texture -> color/normal/rough/ao/height.jpg · model -> model.gltf + its files.
"""
import argparse, concurrent.futures as cf, hashlib, json, os, sys, time, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
HOME = os.path.join(HERE, 'assets', 'polyhaven')
LIST = os.path.join(HOME, 'list.json')
API = 'https://api.polyhaven.com'
UA = {'User-Agent': 'VideoSceneKit/1.0 (video scene builder)'}   # the API asks for an app name; keep it generic
KIND = ['hdris', 'textures', 'models']
MAPS = {'color': ['Diffuse', 'diffuse', 'Color', 'col', 'col_01', 'coll1', 'col1', 'albedo'], 'normal': ['nor_gl'], 'rough': ['Rough', 'rough'],
        'ao': ['AO', 'ao'], 'metal': ['Metal', 'metal'], 'height': ['Displacement', 'disp']}


def fetch(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(min(60, int(e.headers.get('Retry-After') or 5)))
            elif e.code < 500 or i == tries - 1:
                sys.exit(f'{e.code} {url}')
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            if 'Tunnel connection failed: 403' in str(e):
                sys.exit(f'{urllib.parse.urlparse(url).hostname}: this environment does not allow the site yet')
            if i == tries - 1:
                sys.exit(f'{e} {url}')
        time.sleep(1.5 * (i + 1))
    sys.exit('no answer: ' + url)


def api(path, **q):
    return json.loads(fetch(API + path + ('?' + urllib.parse.urlencode(q) if q else '')))


def save(f, path):
    """f = {url, md5, size}; skipped when the same file is already there, checked against the md5 the library gives"""
    if os.path.exists(path) and (not f.get('md5') or hashlib.md5(open(path, 'rb').read()).hexdigest() == f['md5']):
        return 0
    d = fetch(f['url'])
    if f.get('md5') and hashlib.md5(d).hexdigest() != f['md5']:
        sys.exit('damaged download: ' + f['url'])
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb') as o:
        o.write(d)
    return len(d)


def res(tree, want):
    """the wanted size, else the nearest smaller one, else the smallest there is"""
    k = sorted((r for r in tree if r[:-1].isdigit()), key=lambda r: int(r[:-1]))
    if not k:
        return None
    ok = [r for r in k if int(r[:-1]) <= int(want[:-1])]
    return (ok or k[:1])[-1]


def inside(base, rel):
    """file names come from outside: never let one leave its own folder"""
    p = os.path.normpath(os.path.join(base, rel))
    if not p.startswith(os.path.normpath(base) + os.sep):
        sys.exit('bad file name: ' + rel)
    return p


def get(slug, want='2k'):
    if not slug.replace('_', '').replace('-', '').isalnum():
        sys.exit('bad name: ' + slug)
    info, files, out = api('/info/' + slug), api('/files/' + slug), os.path.join(HOME, slug)
    kind = KIND[info['type']] if isinstance(info.get('type'), int) else info['type']
    todo = []
    if kind == 'hdris':
        r = res(files['hdri'], want)
        todo.append((files['hdri'][r]['hdr'], os.path.join(out, 'light.hdr')))
        if files.get('tonemapped'):
            todo.append((files['tonemapped'], os.path.join(out, 'preview.jpg')))
    elif kind == 'textures':
        for name, keys in MAPS.items():
            m = next((files[k] for k in keys if k in files), None)
            if m:
                r = res(m, want)
                f = m[r].get('jpg') or m[r].get('png')
                if f:
                    todo.append((f, os.path.join(out, name + os.path.splitext(f['url'].split('?')[0])[1])))
    else:
        e = 'gltf' if 'gltf' in files else 'blend'   # a few models exist only as a Blender file
        r = res(files[e], want)
        f = files[e][r][e]
        todo.append((f, os.path.join(out, 'model.' + e)))
        todo += [(x, inside(out, rel)) for rel, x in f.get('include', {}).items()]
    with cf.ThreadPoolExecutor(4) as ex:
        n = sum(ex.map(lambda a: save(*a), todo))
    row = {'name': info['name'], 'kind': kind, 'res': r, 'authors': sorted(info.get('authors', {})), 'license': 'CC0', 'source': 'https://polyhaven.com/a/' + slug}
    if kind == 'textures' and info.get('dimensions'):
        row['mm'] = info['dimensions']
    L = load()
    L[slug] = row
    os.makedirs(HOME, exist_ok=True)
    with open(LIST, 'w') as o:
        json.dump(dict(sorted(L.items())), o, ensure_ascii=False, indent=1)
    print(f"{slug}: {row['name']} · {kind} · {r} · {len(todo)} files · {n / 1e6:.1f} MB")


def load():
    return json.load(open(LIST)) if os.path.exists(LIST) else {}


def find(q, kind, n, sheet):
    a = api('/search', q=q.strip().lower()[:100], t=kind or 'all', limit=n)
    hits = a.get('results', a) if isinstance(a, dict) else a
    slugs = [h if isinstance(h, str) else h.get('slug') or h.get('id') for h in hits][:n]
    with cf.ThreadPoolExecutor(4) as ex:
        infos = list(ex.map(lambda s: api('/info/' + s), slugs))
    for i, (s, x) in enumerate(zip(slugs, infos), 1):
        k = KIND[x['type']] if isinstance(x.get('type'), int) else x['type']
        print(f"{i:2} {s:34} {k:9} {x['name']} · {', '.join(x.get('tags', [])[:7])}")
    if sheet:
        import io
        from PIL import Image, ImageDraw, ImageFont
        w, c = 300, min(6, max(1, len(slugs)))
        b = Image.new('RGB', (c * w, -(-len(slugs) // c) * (w + 30)), (28, 12, 18))
        d, f = ImageDraw.Draw(b), ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf', 17)
        with cf.ThreadPoolExecutor(4) as ex:
            pics = list(ex.map(lambda x: fetch(x['thumbnail_url']), infos))
        for i, p in enumerate(pics):
            im = Image.open(io.BytesIO(p)).convert('RGBA')
            im.thumbnail((w - 12, w - 12))
            x, y = i % c * w, i // c * (w + 30)
            b.paste(im, (x + (w - im.width) // 2, y + (w - im.height) // 2), im)
            d.text((x + 8, y + w), f'{i + 1} {slugs[i]}'[:32], font=f, fill=(255, 226, 210))
        b.save(sheet)


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('cmd', choices=['find', 'get', 'sync', 'list'])
    p.add_argument('what', nargs='*')
    p.add_argument('--res', default='2k')
    p.add_argument('--n', type=int, default=12)
    p.add_argument('--sheet')
    a = p.parse_args()
    if a.cmd == 'find':
        k = a.what[-1] if len(a.what) > 1 and a.what[-1] in KIND else None
        find(' '.join(a.what[:-1] if k else a.what), k, a.n, a.sheet)
    elif a.cmd == 'get':
        for s in a.what:
            get(s, a.res)
    elif a.cmd == 'sync':
        for s, r in load().items():
            get(s, r['res'])
    else:
        for s, r in load().items():
            print(f"{s:34} {r['kind']:9} {r['res']:4} {r['name']}")
