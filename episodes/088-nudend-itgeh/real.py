# 088 «Нүдэндээ итгэх үү?»: real things that fool the eye.   PART=board | tables | ball | wood | stick | fin      (board: SKY, SUN = the two lights; prints the two squares' colours with measure.py)
import json, math, os, random, sys
import bpy
sys.path.insert(0, 'engine')
import props3d as P
PART = os.environ.get('PART', 'board')
V = lambda k, d: float(os.environ.get(k, d))
FIX = [float(x) for x in os.environ.get('FIX', '1,1.05,1.09').split(',')]


def grey(r, k=(1, 1, 1)):
    """one warm stone colour, only lighter or darker: r = how much light it gives back; k = a small correction"""
    f = lambda x: round(255 * (12.92 * x if x <= .0031308 else 1.055 * x ** (1 / 2.4) - .055)); return '#%02X%02X%02X' % tuple(f(r * c) for c in (k[0], .925 * k[1], .85 * k[2]))


def where(R, name, pts):
    """where points of the scene land in the picture, as parts of its width and height from the top left"""
    from bpy_extras.object_utils import world_to_camera_view as w
    from mathutils import Vector
    bpy.context.view_layer.update(); print('WHERE', name, json.dumps([[round(c.x, 5), round(1 - c.y, 5)] for c in (w(R.sc, R.sc.camera, Vector(p)) for p in pts)]))


TURN = math.radians(-32); rot = lambda x, y: (x * math.cos(TURN) - y * math.sin(TURN), x * math.sin(TURN) + y * math.cos(TURN))


def board(R):
    """a stone chessboard with a round block on it. The light square in the shadow (Б) gives back exactly as much light as the dark square in the sun (А)"""
    R.fill('#FFFFFF', V('SKY', .5)); R.sun(turn=115, height=40, power=V('SUN', 3.7), color='#FFFFFF', soft=7); R.contrast('Medium High Contrast', -.05)
    L, D = [P.bumpy(R.paint(grey(r), .62), 9, .10, .01, 5) for r in (.56, .20)]
    Q = P.bumpy(R.paint(grey(.56, FIX), .62), 9, .10, .01, 5)               # Б is a light square too; its paint only makes up for the orange light that the block throws on it
    for i in range(-2, 3):
        for j in range(-2, 3):
            x, y = rot(i, j); P.box(R, (.992, .992, .30), (x, y, .15), Q if i == j == 0 else L if (i + j) % 2 == 0 else D, bevel=.018, turn=-32)
    w = P.bumpy(R.skin('black_walnut_veneer_02', tile=1.6, tint='#8A5A3E', bump=1.2), 14, .08, .004, 3)
    for i, j, a, b in ((0, 2.64, 5.56, .28), (0, -2.64, 5.56, .28), (2.64, 0, .28, 5.0), (-2.64, 0, .28, 5.0)):
        x, y = rot(i, j); P.box(R, (a, b, .36), (x, y, .18), w, bevel=.03, turn=-32)
    c = P.bumpy(R.paint('#E8552B', .42, coat=.12), 8, .06, .008, 4); cx, cy = 1.86, .90; r, h = .88, 1.95
    o = R.lathe([(a, z, 0) for a, z in P.crisp([(0, 0), (r, 0), (r, h), (0, h)], .05)], [c], seg=192); o.location = (cx, cy, .30)
    R.ground('#7A3018'); P.fromabove(R, 8.2, tilt=50, aim=(.0, .12, .55))
    q = lambda i, j: [(*rot(i + a, j + b), .30) for a, b in ((-.5, -.5), (.5, -.5), (.5, .5), (-.5, .5))]
    where(R, 'A', q(-2, 1)); where(R, 'B', q(0, 0))


S60, G, F1, F2, LA, LB = .5, 75.3, -5.2, 109.9, 2.3, 1.16        # Shepard's tables: two edges LA and LB long on the picture, G degrees between them; once LA lies at F1, once at F2


def tables(R):
    """two tables whose tops are, on the picture, one and the same shape, turned by 65 degrees"""
    R.light('wooden_studio_15', power=.8, turn=60, tint='#FFF3E8'); R.soft((-4, -4, 7), size=3.4, power=900, color='#FFF1E0', aim=(0, 0, 1)); R.soft((5, 3, 5), size=2.6, power=480, color='#FFB98A', aim=(0, 0, 1)); R.contrast('Medium High Contrast', -.05)
    oak, nut = [P.bumpy(R.skin(s, tile=1.5, tint=c, bump=1.2), 20, .06, .004, 3) for s, c in (('oak_veneer_03', '#E3B27A'), ('black_walnut_veneer_02', '#B07C5A'))]; H = 1.35
    pre = lambda l, a: (l * math.cos(math.radians(a)), l * math.sin(math.radians(a)) / S60)
    for name, at, a, b, mat in (('T1', (-1.75, .1), pre(LA, F1), pre(LB, F1 + G), oak), ('T2', (1.72, .1), pre(LA, F2), pre(LB, F2 - 180 + G), oak)):
        la, lb = math.hypot(*a), math.hypot(*b); t = math.degrees(math.atan2(a[1], a[0])); c, s = math.cos(math.radians(t)), math.sin(math.radians(t)); g = lambda u, v: (at[0] + u * c - v * s, at[1] + u * s + v * c)
        P.box(R, (la, lb, .085), (*at, H - .0425), mat, bevel=.008, turn=t)
        for u in (-1, 1):
            P.box(R, (la - .34, .05, .15), (*g(0, u * (lb / 2 - .16)), H - .16), mat, bevel=.006, turn=t); P.box(R, (.05, lb - .34, .15), (*g(u * (la / 2 - .16), 0), H - .16), mat, bevel=.006, turn=t)
            for v in (-1, 1): P.box(R, (.11, .11, H - .085), (*g(u * (la / 2 - .15), v * (lb / 2 - .15)), (H - .085) / 2), mat, bevel=.010, turn=t)
        SPOTS.append((name, [(*g(u * la / 2, v * lb / 2), H) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]))
    R.ground('#7A3018'); P.fromabove(R, 7.4, tilt=60, aim=(0, .1, .55))
    for n, p in SPOTS: where(R, n, p)


SPOTS = []


def small(R, width):
    """the light for little things seen from above"""
    R.light('wooden_studio_15', power=.5, turn=60, tint='#FFF3E8'); R.soft((-3, 2.2, 5), size=2.2, power=470, color='#FFF1E0', aim=(0, 0, .2)); R.soft((3.6, -2, 3), size=2.0, power=130, color='#FFB98A', aim=(0, 0, .3)); R.contrast('Medium High Contrast', -.05); R.ground('#7A3018'); P.fromabove(R, width, tilt=14, aim=(0, 0, .3))


def ball(R):
    """the same ball, painted orange"""
    small(R, 2.9); R.mesh('uv_sphere', P.bumpy(R.paint('#E8552B', .34, coat=.18), 16, .06, .004, 3), segments=128, ring_count=64, radius=1, location=(0, 0, 1))


def wood(R):
    small(R, 2.9); R.mesh('uv_sphere', P.bumpy(R.skin('black_walnut_veneer_02', tile=1.1, tint='#A8714E', bump=1.3), 16, .08, .004, 3), segments=128, ring_count=64, radius=1, location=(0, 0, 1))


def stick(R):
    """a planed stick, 10 units long"""
    small(R, 11); P.box(R, (10, .34, .34), (0, 0, .17), P.bumpy(R.skin('oak_veneer_03', tile=3, tint='#EBC592', bump=1.3), 8, .08, .006, 3), bevel=.05)


def fin(R):
    """a short painted stick, 2.3 units long"""
    small(R, 3.2); P.box(R, (2.3, .30, .30), (0, 0, .15), P.bumpy(R.paint('#E8552B', .48, coat=.1), 14, .12, .006, 4), bevel=.05)


def scene(R):
    return globals()[PART](R)
