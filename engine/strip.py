#!/usr/bin/env python3
"""Frames of a moving object (engine/real3d.sh ... --frames) -> one picture with all of them, for STRIP() in a poster. One .png instead of a folder = one picture.
  python3 engine/strip.py <folder or .png> <out.webp> [--cols 6] [--q 88] [--shadow 70] [--feather 14] [--size WxH]
      shadow:  the see-through shadow fades out towards the picture's edges, so that no straight cut shows on the background; the object itself stays as it is
      feather: soft edges for everything, for a small moving part laid over a big still picture"""
import argparse, glob, os
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
p = argparse.ArgumentParser(); p.add_argument('dir'); p.add_argument('out'); p.add_argument('--cols', type=int, default=6); p.add_argument('--q', type=int, default=88)
p.add_argument('--feather', type=int, default=0); p.add_argument('--shadow', type=int, default=0); p.add_argument('--size')
a = p.parse_args()
F = [Image.open(f).convert('RGBA') for f in ([a.dir] if os.path.isfile(a.dir) else sorted(glob.glob(os.path.join(a.dir, '*.png'))))]
w, h = F[0].size
if a.feather:
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rectangle((a.feather, a.feather, w - a.feather, h - a.feather), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(a.feather / 2))
    for f in F:
        f.putalpha(ImageChops.multiply(f.getchannel('A'), m))
if a.shadow:
    y, x = np.ogrid[:h, :w]
    k = np.clip(np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)) / a.shadow, 0, 1); k = k * k * (3 - 2 * k)
    for f in F:
        q = np.asarray(f.getchannel('A')).astype(float); f.putalpha(Image.fromarray(np.where(q < 250, q * k, q).astype(np.uint8)))
if a.size:
    w, h = map(int, a.size.split('x')); F = [f.resize((w, h), Image.LANCZOS) for f in F]
a.cols = min(a.cols, len(F))
o = Image.new('RGBA', (w * a.cols, h * -(-len(F) // a.cols)))
for i, f in enumerate(F):
    o.paste(f, (i % a.cols * w, i // a.cols * h))
o.save(a.out, quality=a.q, method=4)
print(f'{a.out}: {len(F)} frames of {w}x{h}, {a.cols} a row, {os.path.getsize(a.out) // 1024} KB')
