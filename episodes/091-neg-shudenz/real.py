# 091 «Нэг л шүдэнз хөдөлгө»: matches on a walnut tray, seen from straight above.   PART=board | box | h | v   KIND=0-3 (0, 1: head right / up; 2, 3: head left / down)
# one unit = the length of a match and its gap; the tray is 6.4 wide and 3.84 high
import math, os, random, sys
import bpy
sys.path.insert(0, 'engine')
import props3d as P
PART, KIND = os.environ.get('PART', 'board'), int(os.environ.get('KIND', 0))


def above(R, width, x=0, y=0):
    o = R.cam((x, y, 12), aim=(x, y + .001, 0)); o.rotation_euler = (0, 0, 0); o.data.type = 'ORTHO'; r = R.sc.render; o.data.ortho_scale = width * max(1, r.resolution_y / r.resolution_x)


def lamps(R):
    """one lamp, low and from the upper left, so that every match throws its shadow to the lower right"""
    R.light('wooden_studio_15', power=.42, turn=60, tint='#FFF3E8'); R.soft((-6.5, 6.0, 5.4), size=1.5, power=1500, color='#FFF0DE', aim=(0, 0, 0)); R.soft((6, -3, 6), size=5, power=150, color='#FFBE92', aim=(0, 0, 0)); R.contrast('Medium High Contrast', -.05)


def rounded(w, h, r, n=14):
    """corners of a rounded rectangle, one after another"""
    return [(sx * (w / 2 - r) + r * math.cos(a + k * math.pi / 2 + math.pi / 2 * i / n), sy * (h / 2 - r) + r * math.sin(a + k * math.pi / 2 + math.pi / 2 * i / n)) for k, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]) for a in [0] for i in range(n + 1)]


def tray(R, w, h, r, prof, mat):
    """prof = [(how far inside the edge, height), ...] from the foot over the rim to the floor"""
    V, n = [], 0
    for d, z in prof:
        ring = rounded(w - 2 * d, h - 2 * d, max(.02, r - d)); n = len(ring); V += [(x, y, z) for x, y in ring]
    F = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(len(prof) - 1) for i in range(n)] + [tuple(range((len(prof) - 1) * n, len(prof) * n))]
    return R.grid('tray', V, F, mat=[mat], smooth=False)


def round_(R, p, n=8):
    """a closed line through the points without corners (Catmull-Rom); the first point stays sharp"""
    out, L = [], len(p)
    for i in range(L):
        a, b, c, d = p[i - 1], p[i], p[(i + 1) % L], p[(i + 2) % L]; a, d = (b if i == 0 else a), (c if i == L - 1 else d)
        for k in range(n): t = k / n; out.append(tuple(.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)))
    return out


def sticks(R):
    """wood, head and the darker end under it"""
    return (P.vary(P.bumpy(R.skin('oak_veneer_03', tile=.55, tint='#F6D9A6', bump=.8), 40, .06, .002, 3), .10), P.bumpy(R.paint('#C4311B', .62), 70, .5, .006, 4))


def stick(R, mats, at=(0, 0), turn=0, seed=0, z=0, length=.90):
    """a match lying flat, its head at the far end of +x before it is turned"""
    rnd = random.Random(seed); wood, red = mats; H = R._add('match', None, (0, 0, 0)); t = .092
    a = P.box(R, (length - .05, t, t), (-.025, 0, t / 2), wood, bevel=.013); s = R.mesh('uv_sphere', red, segments=40, ring_count=24, radius=1); s.scale = (.096, .070 + .004 * rnd.random(), .066); s.location = (length / 2 - .083, .003 * rnd.uniform(-1, 1), t / 2 + .006)
    for o in (a, s): o.parent = H
    H.location, H.rotation_euler = (*at, z), (0, 0, math.radians(turn + rnd.uniform(-.8, .8))); return H


def board(R):
    lamps(R); wal = R.skin('black_walnut_veneer_02', tile=2.4, tint='#93694F', bump=1.2)
    tray(R, 6.4, 3.84, .46, [(.03, 0), (0, .03), (0, .24), (.012, .275), (.04, .29), (.13, .29), (.158, .275), (.17, .24), (.176, .13), (.19, .108), (.215, .10)], wal); R.ground('#7A3018'); above(R, 6.9)


def box(R):
    """a matchbox with its drawer half open"""
    lamps(R); lab, cream, card = P.bumpy(R.paint('#E2532D', .55), 120, .08, .002, 3), R.paint('#FFEFD9', .6), P.bumpy(R.paint('#D9B98A', .8), 90, .12, .002, 3); m = sticks(R); w, h, t = 1.62, .96, .30
    P.box(R, (w, h, t), (-.42, 0, t / 2), lab, bevel=.022)
    for r, c, z in ((.055, cream, .0035), (.075, lab, .005)): tray(R, w - 2 * r, h - 2 * r, .05, [(0, t - .01), (0, t + z)], c).location.x = -.42
    o = R.text('mongolmag', (-.42, -.215, t + .006), .262, cream, font='/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', depth=.003); o.rotation_euler.x = 0
    f = round_(R, [(0, .31), (.030, .235), (.085, .150), (.094, .070), (.055, .008), (0, -.008), (-.055, .008), (-.092, .065), (-.078, .125), (-.046, .150), (-.030, .220)]); c = R.grid('flame', [(-.42 + x * 1.0, .02 + y, t + .008) for x, y in f], [tuple(range(len(f)))[::-1]], mat=[cream], smooth=False)
    a, b, k = .74, h - .07, .028                                                                    # the drawer: how far out, how wide, how thick
    P.box(R, (a + .1, b, k), (.39 + a / 2 - .05, 0, .03), card, bevel=.004); P.box(R, (k, b, t - .05), (.39 + a, 0, t / 2 + .005), card, bevel=.006)
    for s in (-1, 1): P.box(R, (a + .1, k, t - .05), (.39 + a / 2 - .05, s * (b / 2 - k / 2), t / 2 + .005), card, bevel=.006)
    rnd = random.Random(4)
    for lay in range(2):
        for i in range(8): stick(R, m, (.39 + a - .50 + rnd.uniform(-.05, .02), -b / 2 + .090 + i * .1025 + rnd.uniform(-.008, .008)), rnd.uniform(-1.5, 1.5), 20 + lay * 9 + i, .045 + lay * .094)
    R.ground('#5A3626'); above(R, 2.9)


def h(R): lamps(R); stick(R, sticks(R), turn=0 if KIND < 2 else 180, seed=KIND); R.ground('#5A3626'); above(R, 1.25)
def v(R): lamps(R); stick(R, sticks(R), turn=90 if KIND < 2 else 270, seed=KIND + 4); R.ground('#5A3626'); above(R, .36)


def scene(R):
    return globals()[PART](R)
