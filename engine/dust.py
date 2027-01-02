# A cut-out whose back turns to tufts of wool (or dust) that blow away: python3 engine/dust.py <in.png> <out.webp> [flip] [x0 x1]   x0..x1 = where it starts and where nothing is left, share of the width
import sys, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1:3]; flip = 'flip' in sys.argv; nums = [float(a) for a in sys.argv[3:] if a.replace('.', '').isdigit()]; x0, x1 = (nums + [.5, 1.02])[:2] if len(nums) >= 2 else (.5, 1.02)
im = Image.open(src).convert('RGBA'); im = im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im
W0, H0 = im.size; L, T, RR, B = im.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox(); PX, PY = int(W0 * .42), int(H0 * .3)
big = Image.new('RGBA', (W0 + PX, H0 + PY)); big.paste(im, (0, PY)); a = np.asarray(big).astype(np.float32) / 255; H, W = a.shape[:2]; rng = np.random.default_rng(7)
n = np.zeros((H, W), np.float32)
for sg, w in ((W / 150, .6), (W / 60, .4)):
    k = Image.fromarray((rng.random((H, W)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(sg)); k = np.asarray(k).astype(np.float32); n += w * (k - k.mean()) / k.std()
n = np.argsort(np.argsort(n[::2, ::2], axis=None)).reshape(n[::2, ::2].shape).astype(np.float32); n = np.asarray(Image.fromarray(n / n.max()).resize((W, H), Image.BILINEAR))
X, Y = np.meshgrid(np.arange(W), np.arange(H)); t = np.clip(((X - L) / (RR - L) - x0) / (x1 - x0), 0, 1) ** 1.1
keep = np.clip((n - t) / .05 + .5, 0, 1); keep[t <= 0] = 1
lum = a[..., :3].mean(-1); sh = np.clip((.16 - lum) / .06, 0, 1) * np.clip((.9 - a[..., 3]) / .12, 0, 1)   # the shadow on the ground only fades, it does not turn to wool
sh = np.asarray(Image.fromarray((sh * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32) / 255
keep = keep * (1 - sh) + sh * np.clip(1 - t * 1.25, 0, 1); ramp = lambda v, r: np.clip(v / r, 0, 1) ** 1.4
edge = ramp(X, W0 * .16) * ramp(H - 1 - Y, H0 * .1); a[..., 3] *= (1 - sh) + sh * edge
base = a.copy(); base[..., 3] *= keep; canvas = Image.fromarray((base * 255).astype(np.uint8), 'RGBA')
gone = a.copy(); gone[..., 3] *= (1 - keep) * (1 - sh); gone = Image.fromarray((gone * 255).astype(np.uint8), 'RGBA'); c = max(10, int(W0 / 62))
P = [(x, y) for y in range(PY + T, PY + B, c) for x in range(int(L + (RR - L) * x0), RR + c, c)]; rng.shuffle(P)
for x, y in P:
    x, y = int(x), int(y); q = float(t[min(y, H - 1), min(x, W - 1)])
    if q <= .02: continue
    r = int(c * (.7 + .8 * rng.random())); p = gone.crop((x - r, y - r, x + r, y + r)); al = np.asarray(p.getchannel('A')).astype(np.float32)
    if al.max() < 60: continue
    yy, xx = np.mgrid[-r:r, -r:r]; m = np.clip((1 - np.hypot(xx, yy) / r) * 3, 0, 1); d = rng.random()
    p.putalpha(Image.fromarray((al * m * (1 - .45 * q * d)).astype(np.uint8))); p = p.rotate(rng.random() * 360); s = 1 - .45 * d * q; p = p.resize((max(2, int(2 * r * s)),) * 2, Image.LANCZOS)
    dx = W0 * (.02 + .36 * d * q); dy = -H0 * (.01 + .34 * rng.random() * q) - H0 * .05 * d; canvas.alpha_composite(p, (max(0, min(W - p.width, int(x + dx - r * s))), max(0, min(H - p.height, int(y + dy - r * s)))))
canvas = canvas.crop(canvas.getbbox()); canvas.save(out, quality=92); print(out, canvas.size)
