# Light, snow and colour over the rendered picture.   python comp.py <feed|story> <beauty.exr> <mask.exr> <out.png>
import sys, math, numpy as np, OpenEXR
from PIL import Image
from scipy.ndimage import gaussian_filter as G, map_coordinates, zoom
FMT, B, M, OUT = sys.argv[1:5]
CX, CY, HC, F = {'feed': (724, 384, 1350, 632), 'story': (738, 660, 1920, 690)}[FMT]      # same numbers as LAY in scene.py
def load(p):
    with OpenEXR.File(p) as f: c = f.channels(); k = list(c)[0]; a = c[k].pixels if k in ('RGB', 'RGBA') else np.stack([c[q].pixels for q in 'RGB'], 2)
    return np.asarray(a, np.float32)[..., :3]
im, mk = load(B), load(M); H, W = im.shape[:2]; K = W / 1080; cx, cy = CX * K, CY * K
if mk.shape[:2] != (H, W): mk = np.stack([zoom(mk[..., i], (H / mk.shape[0], W / mk.shape[1]), order=1) for i in range(3)], 2)[:H, :W]
dig, too, sky = [np.clip(mk[..., i], 0, 1) for i in range(3)]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X, Y = xx / K, yy / K; dx, dy = X - CX, Y - CY; R = np.hypot(dx, dy); TH = np.arctan2(dy, dx)
sm = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
hexl = lambda h: np.array([((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5)], np.float32)
PLUM, ORA, PEACH = hexl('#1A0C12'), hexl('#F9572F'), hexl('#FFB07A')
rng = np.random.default_rng(2027)

# 1. the light of the crown falls off towards the corners (dark plum, as in every picture of the channel)
back = np.clip(1 - dig - too - sky, 0, 1)
fall = .10 + 1.16 * np.exp(-(R / 600) ** 1.6) + .34 * np.exp(-(np.hypot(X - 120, Y - HC * .80) / 520) ** 2)         # second pool of light at the lower left
im = im * (1 - back[..., None]) + back[..., None] * (im * fall[..., None] + PLUM * .55 * np.clip(1 - fall, 0, 1)[..., None])

# 2. rays: the bright window is dragged outwards from the crown; digits stand in the way and throw shadows
def drag(src, n=56, far=5.2, dec=2.2):
    q = 4; s = src[::q, ::q]; h, w = s.shape; y, x = np.mgrid[0:h, 0:w].astype(np.float32); c0, c1 = cx / q, cy / q; out = np.zeros_like(s); tot = 0
    for t in np.linspace(0, 1, n): z = 1 + (far - 1) * t; k = (1 - t) ** dec; out += k * map_coordinates(s, [c1 + (y - c1) / z, c0 + (x - c0) / z], order=1, mode='constant'); tot += k
    return np.clip(zoom(out / tot, (H / h, W / w), order=1)[:H, :W], 0, None)
spk = np.interp(TH, np.linspace(-math.pi, math.pi, 1441), np.clip(G(rng.normal(0, 1, 1441), 5, mode='wrap') * 3.2 + G(rng.normal(0, 1, 1441), 16, mode='wrap') * 5 + .55, 0, 2))
halo = np.exp(-(R / 250) ** 2) * (1 - dig) * spk
ray = drag(sky) * 2.6 + drag(halo, far=6.0, dec=1.6) * .62
ray = G(ray, 1.2 * K) * sm(R, 150, 330) * (.35 + .65 * spk); ray *= (1 - .94 * dig) * (1 - too)
im = im * (1 + 1.05 * ray[..., None] * np.array([1, 1.10, 1.06], np.float32)) + ray[..., None] * (np.array([1, .17, .05], np.float32) * .23)

# 2b. the shade between the poles is deep wine red, not brown; the lit side of a pole stays clean orange
lu = im.max(2, keepdims=True); far = (sm(R, 300, 430) * back)[..., None]; sat = im / np.maximum(lu, 1e-5); dk = 1 - sm(lu, .03, .34)
deep = lu * np.clip(lu / .24, .02, 1.25) ** .42 * sat ** (1 + dk * np.array([0, .42, .16], np.float32)); im = im * (1 - far) + far * deep

# 3. glow round the bright parts
br = np.clip(im - .72, 0, 2.0); gl = G(br, (14 * K, 14 * K, 0)) * .14 + G(br, (46 * K, 46 * K, 0)) * .20; im = im + gl * (1 - .75 * dig - .6 * too - .5 * sky)[..., None]
im = im * (1 + .10 * dig + .16 * too)[..., None]; im = im * (1 + .55 * too * (1 - sm(im.max(2), .12, .80)))[..., None]       # the ring has to read as a digit: its shaded side is lifted

def sun(x, y, r, col=np.array([1, .80, .52], np.float32)):
    u, v = X - x, Y - y; q = np.hypot(u, v) + 1e-3; a = np.arctan2(v, u); g = np.exp(-(q / (r * .16)) ** 2) * 3.2 + np.exp(-q / (r * .30)) * .85 + np.exp(-q / (r * 1.1)) * .16
    for i in range(14): L = r * (2.0 if i % 7 == 0 else 1.25 if i % 2 else .8); d = np.abs((a - i / 14 * math.tau - .22 + math.pi) % math.tau - math.pi); g += .95 * np.exp(-(d * q / (1.0 + q * .004)) ** 2) * np.exp(-q / (L * .42)) * (d < 1)
    return g[..., None] * col
im = im + sun(*{'feed': (643, 485, 74), 'story': (650, 770, 80)}[FMT])

# 4. snow that falls through the crown towards us: near the crown small and slow, near the eye large and soft
sn = np.zeros((H, W), np.float32)
def flake(x, y, r, b, a):
    x, y, r, b = x * K, y * K, r * K, max(b * K, .5); q = int(r + 3 * b + 2); x0, y0 = int(x) - q, int(y) - q; x1, y1 = x0 + 2 * q, y0 + 2 * q
    if x1 <= 0 or y1 <= 0 or x0 >= W or y0 >= H: return
    xa, ya, xb, yb = max(x0, 0), max(y0, 0), min(x1, W), min(y1, H); d = np.hypot(xx[ya:yb, xa:xb] - x, yy[ya:yb, xa:xb] - y); v = a * np.clip((r + b - d) / (2 * b), 0, 1) ** 1.4; s = sn[ya:yb, xa:xb]; s += v * (1 - s)
nf, hid = 330, np.zeros((H, W), np.float32)
for i in range(nf):
    d = 2.25 - 1.93 * rng.random() ** .72; rr = .70 * math.sqrt(rng.random()) + .20 * (2.3 - d) * rng.random(); a = rng.random() * math.tau; x, y = CX + math.cos(a) * rr / d * F, CY + math.sin(a) * rr / d * F
    if not (-40 < x < 1120 and -40 < y < HC + 40): continue
    yi, xi = min(max(int(y * K), 0), H - 1), min(max(int(x * K), 0), W - 1)
    if d > 1.40 and dig[yi, xi] > .2: continue                                            # behind a digit
    r = F * rng.uniform(.0022, .0046) / d; b = .5 + 5.2 * max(0, .95 - d) ** 1.25 * 1.6; flake(x, y, r, b, rng.uniform(.55, .95) * (r / (r + b * .75)) * (.0 if dig[yi, xi] > .3 else 1))
im = im * (1 - sn[..., None]) + sn[..., None] * np.array([1.0, .90, .81], np.float32)

# 5. calm places for the logo (top) and the words (below)
lo = {'feed': (985, 1215), 'story': (1330, 1580)}[FMT]
top = (1 - sm(Y, 10, {'feed': 215, 'story': 420}[FMT])) * .62; top = np.maximum(top, .92 * np.exp(-(((X - 548) / 235) ** 2 + ((Y - 84) / 116) ** 2) ** 1.5) if FMT == 'feed' else .92 * np.exp(-(((X - 548) / 265) ** 2 + ((Y - 290) / 150) ** 2) ** 1.5)); bot = sm(Y, *lo) * .93
for k, c in ((top, PLUM), (bot, PLUM + ORA * .018)): k = (k * (1 - dig) * (1 - .85 * too * (Y > 150)))[..., None]; im = im * (1 - k) + c * k
fire = np.exp(-(((X - 200) / 760) ** 2 + ((Y - HC - 40) / 200) ** 2)); im = im + fire[..., None] * ORA * .34                       # embers under the words

# 6. film curve, sRGB, a breath of dither
im = np.clip(im, 0, None) * 1.04; lum = im.max(2, keepdims=True); sh = np.where(lum > .70, .70 + .30 * (1 - np.exp(-(lum - .70) / .30)), lum); im = im * sh / np.maximum(lum, 1e-6); im = im + np.clip(lum - sh, 0, None) * .16
im = np.where(im <= .0031308, 12.92 * im, 1.055 * np.clip(im, 1e-7, None) ** (1 / 2.4) - .055)
im = np.clip(im * 255 + rng.normal(0, .55, im.shape), 0, 255).round().astype('uint8'); Image.fromarray(im).save(OUT); print(OUT, im.shape)
