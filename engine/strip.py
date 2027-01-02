#!/usr/bin/env python3
"""Frames of a moving object (engine/real3d.sh ... --frames) -> one picture with all of them, for STRIP() in a poster.
  python3 engine/strip.py <folder> <out.webp> [--cols 6] [--q 88] [--feather 14]      feather: soft edges, for a small moving part laid over a big still picture"""
import argparse, glob, os
from PIL import Image, ImageChops, ImageDraw, ImageFilter
p = argparse.ArgumentParser(); p.add_argument('dir'); p.add_argument('out'); p.add_argument('--cols', type=int, default=6); p.add_argument('--q', type=int, default=88); p.add_argument('--feather', type=int, default=0)
a = p.parse_args()
F = [Image.open(f).convert('RGBA') for f in sorted(glob.glob(os.path.join(a.dir, '*.png')))]
w, h = F[0].size
if a.feather:
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rectangle((a.feather, a.feather, w - a.feather, h - a.feather), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(a.feather / 2))
    for f in F:
        f.putalpha(ImageChops.multiply(f.getchannel('A'), m))
o = Image.new('RGBA', (w * a.cols, h * -(-len(F) // a.cols)))
for i, f in enumerate(F):
    o.paste(f, (i % a.cols * w, i // a.cols * h))
o.save(a.out, quality=a.q, method=6)
print(f'{a.out}: {len(F)} frames of {w}x{h}, {a.cols} a row, {os.path.getsize(a.out) // 1024} KB')
