"""Average the sub-frames of fast moments (s00012_0.jpg … s00012_5.jpg) into one frame (00012.jpg), in linear light: real motion blur.
usage: python3 blur.py <frames folder>"""
import sys, glob, os, numpy as np
from collections import defaultdict
from multiprocessing import Pool
from PIL import Image
D = sys.argv[1]; LIN = (np.arange(256) / 255.0).astype(np.float32) ** 2.2
def one(a):
    k, fs = a; acc = 0
    for f in fs: acc = acc + LIN[np.asarray(Image.open(f).convert('RGB'))]
    Image.fromarray(np.clip((acc / len(fs)) ** (1 / 2.2) * 255 + .5, 0, 255).astype(np.uint8)).save(f"{D}/{k}.jpg", quality=97, subsampling=0)
    for f in fs: os.remove(f)
if __name__ == '__main__':
    g = defaultdict(list)
    for f in sorted(glob.glob(D + '/s*_*.jpg')): g[os.path.basename(f)[1:6]].append(f)
    with Pool(4) as p: p.map(one, g.items(), chunksize=4)
    print('blurred', len(g))
