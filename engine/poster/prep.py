#!/usr/bin/env python3
"""Постерын давхаргууд бэлдэнэ: «тамга» (stamp) эффекттэй хүний дүрс, нэг өнгийн лого.

  python3 engine/poster/prep.py <posterDir>

<posterDir>/prep.json:
  {
    "people": {"g1": {"thr": 0.5, "gamma": 1.0, ...}, ...},   # cut/<name>.png -> layers/<name>-<tone>.png
    "tones":  {"red": {...}, "mono": {...}},
    "logos":  {"venue": {"src": "src/logo-venue.png", "mode": "luma"}, ...}
  }
"""
import sys, os, json
import numpy as np
from PIL import Image, ImageFilter

TONES = {
    # paper = гэрэлтэй хэсэг, mid = дунд тон, ink = сүүдэр
    'red':  {'paper': (226, 16, 24), 'mid': (120, 4, 10), 'ink': (10, 2, 3)},
    'mono': {'paper': (244, 243, 240), 'mid': (150, 150, 150), 'ink': (12, 11, 12)},
}


def _box(a, w, axis):
    r = w // 2
    pad = [(0, 0), (0, 0)]
    pad[axis] = (r + 1, r)
    c = np.cumsum(np.pad(a, pad, mode='edge'), axis=axis, dtype=np.float64)
    n = a.shape[axis]
    hi = [slice(None)] * 2
    lo = [slice(None)] * 2
    hi[axis] = slice(w, w + n)
    lo[axis] = slice(0, n)
    return ((c[tuple(hi)] - c[tuple(lo)]) / w).astype(np.float32)


def blur(a, sigma):
    """float32 массивыг gaussian-аар бүдгэрүүлнэ (numpy; жижиг sigma-д яг цөм, томд 3 удаагийн box)."""
    if sigma <= 0:
        return a
    a = a.astype(np.float32)
    if sigma < 3:
        rad = max(1, int(np.ceil(sigma * 3)))
        x = np.arange(-rad, rad + 1, dtype=np.float32)
        k = np.exp(-x * x / (2 * sigma * sigma))
        k /= k.sum()
        for axis in (0, 1):
            pad = [(0, 0), (0, 0)]
            pad[axis] = (rad, rad)
            ap = np.pad(a, pad, mode='edge')
            out = np.zeros_like(a)
            for i, kv in enumerate(k):
                sl = [slice(None)] * 2
                sl[axis] = slice(i, i + a.shape[axis])
                out += kv * ap[tuple(sl)]
            a = out
        return a
    w = int(np.sqrt(12 * sigma * sigma / 3 + 1))
    w = w if w % 2 else w + 1
    for _ in range(3):
        a = _box(_box(a, w, 0), w, 1)
    return a


def sstep(lo, hi, x):
    t = np.clip((x - lo) / max(1e-6, hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def grain(shape, rng, r=0.0):
    n = rng.standard_normal(shape).astype(np.float32)
    if r > 0:
        n = blur(n, r)
        n /= max(1e-6, n.std())
    return n


def stamp(rgba, tone, *, height=1600, thr=0.50, gamma=1.0, local=0.55, amp=0.20, mid=0.22,
          clump=0.75, edge=0.9, fade=0.0, fade_at=0.80, seed=1, lo=1.0, hi=99.0, mid_amount=1.0, flat=0.35):
    """Тасдсан RGBA зургийг 2–3 өнгийн, үрэлтэй «тамга» дүрс болгоно."""
    rng = np.random.default_rng(seed)
    w = round(rgba.width * height / rgba.height)
    im = rgba.resize((w, height), Image.LANCZOS)
    a = np.asarray(im, np.float32) / 255.0
    rgb, al = a[..., :3], a[..., 3]
    L = rgb @ np.array([0.299, 0.587, 0.114], np.float32)

    # түвшин тэгшлэх (зөвхөн хүний дүрсэн дотор)
    inside = al > 0.5
    p_lo, p_hi = np.percentile(L[inside], [lo, hi])
    L = np.clip((L - p_lo) / max(1e-6, p_hi - p_lo), 0, 1) ** gamma

    # орон нутгийн контраст: хар хувцас, цагаан хувцасны нугалаас тодорно
    r = height * 0.035
    wsum = blur(al, r) + 1e-4
    Lm = blur(L * al, r) / wsum
    Lc = np.clip(L + local * (L - Lm) * 1.6 + local * flat * (0.5 - Lm), 0, 1)   # flat: сүүдэрт орсон нүүрийг тэгшилнэ

    # үрэл + босго → бэх
    n = grain(L.shape, rng, clump)
    v = Lc + n * amp
    ink = 1.0 - sstep(thr - 0.035, thr + 0.035, v)
    ink = sstep(0.32, 0.68, blur(ink, 0.7))
    n2 = grain(L.shape, rng, clump)
    v2 = Lc + n2 * amp * 1.15
    midm = (1.0 - sstep(thr + mid - 0.035, thr + mid + 0.035, v2)) * mid_amount
    midm = sstep(0.32, 0.68, blur(midm, 0.7))

    # ирмэгийг үрэлтэй болгох, доод хэсгийг уусгах
    n3 = grain(L.shape, rng, 1.1)
    band = sstep(0.0, 1.0, 1.0 - np.abs(blur(al, 2.5) - 0.5) * 2.0)
    al2 = sstep(0.38, 0.62, blur(al, 1.2) + n3 * 0.22 * edge * band)
    if fade > 0:
        y = np.linspace(0, 1, height, dtype=np.float32)[:, None]
        f = 1.0 - sstep(fade_at, min(1.0, fade_at + fade), y)
        n4 = grain(L.shape, rng, 1.4)
        al2 = al2 * sstep(0.30, 0.70, f * 1.25 - 0.12 + n4 * 0.20 * (f < 0.995))

    paper, midc, inkc = (np.array(tone[k], np.float32) / 255.0 for k in ('paper', 'mid', 'ink'))
    out = np.empty(L.shape + (4,), np.float32)
    col = paper[None, None, :] * (1 - midm[..., None]) + midc[None, None, :] * midm[..., None]
    col = col * (1 - ink[..., None]) + inkc[None, None, :] * ink[..., None]
    out[..., :3] = col
    out[..., 3] = al2
    return Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA')


def trim(im, pad=4):
    box = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if not box:
        return im
    x0, y0, x1, y1 = box
    return im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))


def logo(src, mode, color=(255, 255, 255), lo=0.04, hi=0.5, close=0):
    """Логог тунгалаг дэвсгэртэй болгоно.
    luma       — хар дэвсгэр дээрх цайвар лого: өнгийг нь хадгалж, хар хэсгийг тунгалаг болгоно
    luma-flat  — мөн адил, гэхдээ нэг өнгөөр будна
    dark-flat  — цагаан дэвсгэр дээрх лого: нэг өнгөөр будна
    keep       — байгаагаар нь (зөвхөн тайрна)
    """
    im = Image.open(src)
    if mode == 'keep':
        return trim(im.convert('RGBA'))
    src_a = np.asarray(im.convert('RGBA'), np.float32)[..., 3] / 255.0
    a = np.asarray(im.convert('RGB'), np.float32) / 255.0
    L = a @ np.array([0.299, 0.587, 0.114], np.float32)
    flat = np.broadcast_to(np.array(color, np.float32) / 255.0, a.shape)
    if mode == 'luma':
        al = sstep(lo, hi, a.max(axis=2))
        if close:   # үсгийн доторх бараан судлыг (хром) битүүлж, дүрсийг бүтэн үлдээнэ
            m = Image.fromarray((al * 255).astype(np.uint8), 'L')
            m = m.filter(ImageFilter.MaxFilter(close * 2 + 1)).filter(ImageFilter.MinFilter(close * 2 + 1))
            al = np.maximum(al, np.asarray(m, np.float32) / 255.0)
        rgb = a
    elif mode == 'luma-flat':
        al = sstep(lo, hi, L)
        rgb = flat
    elif mode == 'dark-flat':
        al = sstep(lo, hi, 1.0 - a.min(axis=2))
        rgb = flat
    else:
        raise SystemExit('logo mode? ' + mode)
    out = np.dstack([rgb, al * src_a])
    return trim(Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA'))


def main():
    d = sys.argv[1]
    only = set(sys.argv[2:])
    cfg = json.load(open(os.path.join(d, 'prep.json'), encoding='utf-8'))
    os.makedirs(os.path.join(d, 'layers'), exist_ok=True)
    tones = {**TONES, **cfg.get('tones', {})}
    base = cfg.get('defaults', {})
    for i, (name, p) in enumerate(cfg.get('people', {}).items()):
        if only and name not in only:
            continue
        src = Image.open(os.path.join(d, 'cut', name + '.png')).convert('RGBA')
        for tname in p.get('tones', list(tones)):
            kw = {**base, **{k: v for k, v in p.items() if k not in ('tones', 'by_tone')}, **p.get('by_tone', {}).get(tname, {})}
            kw.setdefault('seed', 11 + i * 7)
            out = stamp(src, tones[tname], **kw)
            out.save(os.path.join(d, 'layers', f'{name}-{tname}.png'))
            print(f'{name}-{tname}: {out.size}', flush=True)
    for name, p in cfg.get('logos', {}).items():
        if only and name not in only:
            continue
        out = logo(os.path.join(d, p['src']), p.get('mode', 'keep'), tuple(p.get('color', (255, 255, 255))),
                   p.get('lo', 0.04), p.get('hi', 0.5), p.get('close', 0))
        out.save(os.path.join(d, 'layers', f'logo-{name}.png'))
        print(f'logo-{name}: {out.size}', flush=True)


if __name__ == '__main__':
    main()
