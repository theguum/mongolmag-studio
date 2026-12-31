# Painted ornament of the roof poles (uni.png) and the dawn sky seen through the crown (sky.png). Drawn here, no photo.   python textures.py
import numpy as np, math, sys, os
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__))

# ---------- uni.png: 97.5 cm of a pole from the crown outwards, x = along, y = across ----------
S, CM, HH = 2, 42, 256                               # supersampling, px per cm, height
WW = 4096
im = Image.new('RGB', (WW * S, HH * S), '#F1621F'); d = ImageDraw.Draw(im); X = lambda c: c * CM * S; Y = lambda v: (v * .5 + .5) * HH * S      # v = -1..1 across
GOLD, IV, BLU, DK, OR = '#F3B044', '#FFF1DC', '#134A9C', '#6A130B', '#F1621F'
band = lambda a, b, c: d.rectangle([X(a), 0, X(b), HH * S], fill=c)
line = lambda P, w, c: (d.line([(X(x), Y(y)) for x, y in P], fill=c, width=int(w * CM * S), joint='curve'), [d.ellipse([X(x) - w * CM * S / 2, Y(y) - w * CM * S / 2, X(x) + w * CM * S / 2, Y(y) + w * CM * S / 2], fill=c) for x, y in (P[0], P[-1])])
poly = lambda P, c: d.polygon([(X(x), Y(y)) for x, y in P], fill=c)
R = HH / 2 / CM                                       # half width in cm as drawn (3.05)
def scroll(cx, sgn, dr, w, c, r=1.45, turns=1.35):   # one horn (угалз): a spiral that opens into a stem
    P = [(cx + dr * (r * (1 - t) + .12) * math.cos(TAU * turns * t), sgn * (.42 + 0) + sgn * (r * (1 - t) + .12) * math.sin(TAU * turns * t) / R) for t in np.linspace(0, 1, 70)]
    line(P, w, c)
TAU = math.tau
band(0, 2.0, GOLD); band(2.0, 2.8, DK); band(2.8, 3.8, IV); band(3.8, 4.6, DK)
band(4.6, 15.6, BLU)                                  # blue field, two lozenges
for i in range(2):
    c = 7.4 + i * 5.4
    poly([(c - 2.5, 0), (c, -.74), (c + 2.5, 0), (c, .74)], GOLD); poly([(c - 1.75, 0), (c, -.52), (c + 1.75, 0), (c, .52)], BLU); poly([(c - 1.05, 0), (c, -.30), (c + 1.05, 0), (c, .30)], IV)
band(15.6, 16.4, DK); band(16.4, 17.4, IV); band(17.4, 19.2, GOLD); band(19.2, 20.0, DK)
band(20.0, 29.4, OR)                                  # orange field, horns (угалз)
for s in (-1, 1): scroll(24.7 - 1.9, s, 1, .46, IV); scroll(24.7 + 1.9, s, -1, .46, IV)
poly([(24.7 - .9, 0), (24.7, -.28), (24.7 + .9, 0), (24.7, .28)], GOLD)
band(29.4, 30.2, DK); band(30.2, 32.2, GOLD); band(32.2, 33.2, IV); band(33.2, 34.0, DK)
def head(k, c):                                       # a cloud head: three round lobes
    for x, y, r in ((34.0, -.52, 2.3), (34.0, .52, 2.3), (36.3, 0, 2.5)): d.ellipse([X(x - r * k), Y(y - r * k / R), X(x + r * k), Y(y + r * k / R)], fill=c)
head(1.0, GOLD); head(.74, BLU); head(.42, IV)
band(33.2, 34.0, DK); band(32.2, 33.2, IV)
im = im.resize((WW, HH), Image.LANCZOS); a = np.asarray(im).astype(float)
g = np.random.default_rng(3); n = g.normal(0, 1, (HH, WW)); k = np.ones(91) / 91; n = np.apply_along_axis(lambda r: np.convolve(r, k, 'same'), 1, n); n /= n.std()   # brush marks along the wood
Image.fromarray(np.clip(a * (1 + .045 * n[..., None]), 0, 255).astype('uint8')).save(HERE + '/uni.png')

# ---------- sky.png ----------
N = 2048; yy, xx = np.mgrid[0:N, 0:N] / (N - 1) * 2 - 1; g = np.random.default_rng(11)
def fbm(o, base=3, sx=1., sy=1.):
    out = np.zeros((N, N)); amp = 1.
    for i in range(o):
        m = base * 2 ** i; q = Image.fromarray(g.normal(0, 1, (max(2, int(m * sy)) + 3, max(2, int(m * sx)) + 3)).astype('float32')).resize((N, N), Image.BICUBIC); out += amp * np.asarray(q); amp *= .52
    return (out - out.min()) / (out.max() - out.min())
t = np.clip(((-xx * .62 + yy * .78) + .95) / 1.9, 0, 1)      # 0 = night, upper right; 1 = dawn, lower left
stops = [(0, (8, 22, 62)), (.30, (18, 52, 122)), (.52, (52, 108, 188)), (.70, (150, 166, 206)), (.84, (255, 196, 150)), (1, (255, 158, 92))]
col = np.stack([np.interp(t, [s[0] for s in stops], [s[1][c] for s in stops]) for c in range(3)], 2)
big = Image.fromarray((fbm(7, 4, .8, 2.6) * 255).astype('uint8')).resize((2 * N, 2 * N), Image.BICUBIC).rotate(38, Image.BICUBIC); cl = np.asarray(big.crop((N // 2, N // 2, N // 2 + N, N // 2 + N))).astype(float) / 255
cl = np.clip((cl - .50) / .30, 0, 1) ** 1.4 * np.clip((t - .12) / .4, 0, 1) * .85
warm = np.array([255, 206, 176]) * (.75 + .25 * t[..., None]) + np.array([10, 0, 20]) * (1 - t[..., None]); col = col * (1 - cl[..., None]) + warm * cl[..., None]
st = Image.new('L', (N, N), 0); q = ImageDraw.Draw(st)
for i in range(260):
    x, y = g.uniform(0, N, 2); r = g.pareto(2.6) * .9 + 1.0; r = min(r, 5.5); b = int(255 * min(1, .35 + r / 4)); q.ellipse([x - r, y - r, x + r, y + r], fill=b)
s0 = np.asarray(st.filter(ImageFilter.GaussianBlur(1.1))).astype(float); s1 = np.asarray(st.filter(ImageFilter.GaussianBlur(6))).astype(float) * 2.2
col += (np.clip(s0 + s1, 0, 255) * np.clip(1 - t * 1.55, 0, 1) * (1 - cl))[..., None] * np.array([1, .97, .92])
Image.fromarray(np.clip(col, 0, 255).astype('uint8')).save(HERE + '/sky.png'); print('textures ok')
