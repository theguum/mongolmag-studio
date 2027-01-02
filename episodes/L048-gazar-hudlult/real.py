# real-light pictures for L048 «Улаанбаатарт хүчтэй газар хөдлөлт болбол яах вэ?» (props3d; light and surfaces: Poly Haven, CC0; heights: USGS, Mapzen)
# PART=<name> KIND=… bash engine/real3d.sh episodes/L048-gazar-hudlult/real.py <out.png | folder --frames a-b> --size WxH --samples N
import json, math, os, random
import bpy, bmesh
from mathutils import Vector, noise
import props3d as P
PART, KIND = os.environ.get('PART', 'room'), os.environ.get('KIND', 'still')
GEO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'geo')
ME = dict(top='#E8632F', pants='#3A4766', hair='#2A1A14', shoes='#F0E4D2')                                     # the one we follow through the film


def warm(R, k=1):
    R.light('wooden_studio_15', power=.75 * k, turn=60, tint='#FFF3E8')
    R.soft((-3.4, -3.0, 3.6), size=2.6, power=300 * k, color='#FFF1E0', aim=(0, 0, .4))
    R.soft((3.4, 2.2, 2.6), size=1.6, power=190 * k, color='#FFB98A', aim=(0, 0, .5))


def kids(o): return [o] + [c for k in o.children for c in kids(k)]


def states(groups):
    """frame function: frame i shows only the things in groups[i]"""
    def go(f):
        for g in groups:
            for o in g: o.hide_render = not any(o is x for x in groups[f])
    go(0)
    return go


def where(R, name, pts):
    """prints where points of the scene stand in the picture (0…1 from the left / top)"""
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); print('WHERE', name, [[round(v.x, 4), round(1 - v.y, 4)] for v in (world_to_camera_view(R.sc, R.sc.camera, Vector(p)) for p in pts)], flush=True)


def poses(R):
    warm(R)
    for i, p in enumerate(('stand', 'wave', 'step', 'sit', 'cover', 'hold', 'lie')): P.figure(R, p, at=((i - 3) * .78, 0), size=1, turn=-50, **ME)
    R.ground('#7A3018'); R.cam((0, -8.4, 1.7), aim=(0, 0, .45), lens=52)


def plaster(R, c='#F3E6D5'): return P.bumpy(P.bumpy(R.paint(c, .85), 5, .25, .03, 5), 90, .25, .004, 4)


def shelf_things(R, w, d, h, loose=None):
    """books and a few things in the shelf; loose = list of (x, y, z, turn x, y, z) for the ones that lie on the floor"""
    rn = random.Random(5); C = ('#C9472B', '#33506B', '#E9B45A', '#F0E4D2', '#5B7A58', '#8C3B2A', '#D98A4B', '#6B5A4C'); out = []; n = 0
    for c, r in ((-1, 3), (0, 3), (1, 3), (-1, 2), (0, 2), (1, 2), (0, 1), (-1, 1)):
        x = c * w * .318 - w * .135; z0 = h * (.262 + .243 * (r - 1)) + .004
        for j in range(rn.choice((4, 5, 6))):
            t, hh = rn.uniform(.024, .042), rn.uniform(.16, .225); q = R._add('book', None); b = P.box(R, (t, .15, hh), (0, 0, hh / 2), R.paint(rn.choice(C), .55), .004); g = P.box(R, (t * .8, .142, hh - .012), (0, .006, hh / 2), R.paint('#F5EBDA', .8), .002); b.parent = g.parent = q
            if loose is not None and n < len(loose):
                X, Y, Z, a, e, f = loose[n]; q.location = (X, Y, Z); q.rotation_euler = (a, e, f); q['loose'] = 1
            else:
                q.location = (x + t / 2, -.02, z0); q.rotation_euler.y = .16 if j == 5 else 0
            x += t + .003; n += 1; out.append(q)
    return out


def room(R):
    W, D, H = 3.1, 2.0, 1.86; st = KIND; fell = st in ('fell', 'thumb'); rn = random.Random(2)
    R.light('wooden_studio_15', power=.62, turn=60, tint='#FFF3E8'); R.soft((-4.6, -4.4, 3.4), size=3.2, power=330, color='#FFF0DE', aim=(.1, 0, .6)); R.soft((3.6, -3.4, 2.4), size=1.6, power=70, color='#FFB98A', aim=(0, 0, .5), shine=False)
    oak = P.vary(R.skin('oak_veneer_03', tile=.9, tint='#E3B27C', bump=1.2), .16); wal = R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'); wall, rim, white = plaster(R), R.paint('#EFDCC2', .6), R.paint('#F3E6D4', .5)
    for i in range(13): P.box(R, (W, D / 13 - .004, .05), (0, -D / 2 + D / 13 * (i + .5), -.025), oak, .004)
    P.box(R, (W + .10, D + .10, .10), (.01, .01, -.10), rim, .02)
    P.box(R, (W + .09, .08, H + .055), (.005, D / 2 + .04, H / 2 - .0275), wall, .006); P.box(R, (.08, D + .01, H + .055), (W / 2 + .04, 0, H / 2 - .0275), wall, .006); P.box(R, (W + .14, D + .14, .07), (.01, .01, H + .055), rim, .02); P.box(R, (W - .01, D - .01, .03), (0, 0, H + .004), R.paint('#FBF4EA', .8), .003)
    P.box(R, (W, .018, .075), (0, D / 2 - .009, .0375), white, .005); P.box(R, (.018, D, .075), (W / 2 - .009, 0, .0375), white, .005)
    wx, wz, ww, wh = -.72, 1.10, .84, .82; sky = R.paint('#D8E6F2', 1, Emission_Color=(.72, .84, .96, 1), Emission_Strength=.9); P.box(R, (ww, .02, wh), (wx, D / 2 - .004, wz), sky, .002)                  # the window
    for a, b, c, d in ((ww + .10, .06, 0, wh / 2 + .02), (ww + .10, .06, 0, -wh / 2 - .02), (.05, wh, 0, 0), (.06, wh + .08, ww / 2 + .02, 0), (.06, wh + .08, -ww / 2 - .02, 0), (ww, .035, 0, .12)): P.box(R, (a, .05 if a > b else .044, b), (wx + c, D / 2 - .025, wz + d), white, .008)
    P.box(R, (ww + .22, .16, .035), (wx, D / 2 - .08, wz - wh / 2 - .06), white, .01)
    pot = R.lathe(P.crisp([(0, 0, 0), (.055, 0, 0), (.075, .11, 0), (.066, .11, 0), (.05, .09, 0), (0, .09, 0)]), [R.paint('#C9472B', .7)]); pot.location = (wx + .28, D / 2 - .09, wz - wh / 2 - .042); leaf = P.wool(R, '#5B7A4A')
    for i in range(7): a = i * .9; q = P.felted(R, [[(0, 0, 0, .012), (.05 * math.cos(a), .03 * math.sin(a), .10 + .03 * (i % 3), .020), (.10 * math.cos(a), .05 * math.sin(a), .15 + .05 * (i % 3), .008)]], leaf, .006, 2, 'leaf'); q.location = (wx + .28, D / 2 - .09, wz - wh / 2 + .05)
    pic = R._add('pic', None, (.86, D / 2 - .012, 1.50)); pp = [P.box(R, (.50, .03, .38), (0, 0, -.19), wal, .01), P.box(R, (.42, .012, .30), (0, -.014, -.19), R.paint('#F0D9B8', .8), .002)]                                 # a picture of mountains hangs on a nail
    for c, V in (('#D98A4B', [(-.20, -.33), (-.20, -.20), (-.11, -.12), (-.02, -.21), (.07, -.10), (.20, -.22), (.20, -.33)]), ('#8C3B2A', [(-.20, -.33), (-.20, -.27), (-.06, -.20), (.04, -.27), (.13, -.21), (.20, -.26), (.20, -.33)])):
        q = R.grid('m', [(x, -.0215 if c == '#D98A4B' else -.0225, z) for x, z in V], [tuple(range(len(V)))], mat=[R.paint(c, .8)], smooth=False); pp.append(q)
    q = R.lathe([(0, 0, 0), (.028, 0, 0), (.028, .002, 0), (0, .002, 0)], [R.paint('#F4512C', .8)], seg=40); q.rotation_euler.x = math.radians(90); q.location = (.11, -.0215, -.085); pp.append(q)
    for q in pp: q.parent = pic
    rug = P.wool(R, '#D9683A'); g = P.felted(R, [[(1.02 * math.cos(a) * k - .32, .62 * math.sin(a) * k - .12, .012, .016, 1) for a in [2 * math.pi * i / 90 for i in range(91)]] for k in (1, .985)], rug, .012, 2, 'rug'); q = R.lathe([(0, .018, 0), (1, .018, 0), (1, 0, 0), (0, 0, 0)], [P.wool(R, '#EBD6B2')], seg=120); q.scale = (1.0, .60, 1); q.location = (-.32, -.12, .002); P.fuzz(R, g, R.paint('#D9683A', .6), 9000, .02, .0008)
    T = R._add('table', None, (-.30, -.06, 0)); TZ = .575; tt = [P.box(R, (1.24, .80, .055), (0, 0, TZ), oak, .018), P.box(R, (1.08, .64, .07), (0, 0, TZ - .06), oak, .008)] + [P.box(R, (.075, .075, TZ - .03), (x * .53, y * .32, (TZ - .03) / 2), oak, .012) for x in (-1, 1) for y in (-1, 1)]
    for q in tt: q.parent = T
    cup = R.lathe(P.crisp([(0, 0, 0), (.032, 0, 0), (.046, .04, 0), (.050, .085, 0), (.044, .085, 0), (.038, .03, 0), (0, .022, 0)]), [R.paint('#F4EADB', .25, coat=.5)]); bowl = R.lathe(P.crisp([(0, 0, 0), (.06, 0, 0), (.13, .055, 0), (.15, .10, 0), (.14, .10, 0), (.12, .06, 0), (0, .02, 0)]), [wal]); ap = []
    for i in range(4): a = R.obj('food_apple_01', size=.085, turn=i * 80, at=(-.52 + .065 * math.cos(i * 1.9), .06 + .06 * math.sin(i * 1.9)), z=TZ + .055 + (.05 if i == 3 else 0)); ap.append(a)
    cup.location = (-.10, -.20, TZ + .028); bowl.location = (-.52, .06, TZ + .028)
    s = R.obj('wooden_display_shelves_01', size=1.44, turn=-90); d, w, h = s['box']                                  # it stands at the right wall and would fall to the left, about its front edge
    sh = R._add('sh', None, (W / 2 - .03 - d, .36, 0)); gr = R._add('g', None, (d / 2, 0, 0)); gr.parent = sh; gr.rotation_euler.z = math.radians(-90); hang = R._add('hang', None, (-.30, -.02, H - .01))
    lo = [(rn.uniform(.42, 1.30), rn.uniform(-.95, -.42), .022 + .035 * (i % 3 == 2), math.radians(90), 0, rn.uniform(0, 6.3)) for i in range(20)] if fell else None
    bk = shelf_things(R, w, d, h, lo)
    for q in [s] + [b for b in bk if not b.get('loose')]: q.parent = gr
    vase = R.lathe(P.crisp([(0, 0, 0), (.045, 0, 0), (.075, .07, 0), (.060, .15, 0), (.032, .19, 0), (.040, .215, 0), (.030, .215, 0), (.02, .19, 0), (0, .17, 0)]), [R.paint('#33506B', .22, coat=.5)]); vase.location = (w * .318, -.02, h * .262); vase.parent = gr
    try: hs = P.ger(R, size=.20, turn=0); hs.parent = gr; hs.location = (0, -.02, h * .262)
    except Exception as e: print('ger', e)
    L = R.obj('modern_ceiling_lamp_01', size=.66); L.parent = hang; L.location = (0, 0, -.66); R.soft((-.30, -.02, 1.02), size=.34, power=11, color='#FFC98E', aim=(-.30, -.02, 0), shine=False)
    if fell: sh.rotation_euler.y = -math.radians(55); vase.hide_render = True; pic.rotation_euler.y = math.radians(-24); hang.rotation_euler.y = .16; cup.rotation_euler.x = math.radians(90); cup.location = (-.58, -.30, TZ + .075)
    if st == 'drop': P.figure(R, 'sit', at=(-1.10, -.52), turn=-62, **ME); hang.rotation_euler.y = -.20
    if st == 'cover': P.figure(R, 'cover', at=(-.42, -.14), turn=-118, **ME); hang.rotation_euler.y = .24
    if st in ('hold', 'fell', 'thumb'):
        a = math.radians(-96); sz = .88 if st == 'thumb' else 1; hx, hy = .262 * sz, .088 * sz; lx, ly = -.30 + .53, -.06 - .32                                             # the right front leg of the table; the figure is mirrored, so that no leg stands before its face
        me = P.figure(R, 'hold', at=(lx - .03 - (hx * math.cos(a) - hy * math.sin(a)), ly + .05 - (hx * math.sin(a) + hy * math.cos(a))), size=sz, turn=-96, **ME); me.scale.y *= -1; hang.rotation_euler.y = -.14 if st == 'hold' else .10
    if st == 'stand': P.figure(R, 'stand', at=(-1.10, -.50), turn=-80, **ME)
    R.ground('#7A3018').location.z = -.15; R.contrast('Medium High Contrast', -.05); R.cam((-4.9, -7.4, 1.62), aim=(.06, 0, .80), lens=78)
    if st in ('drop', 'cover', 'hold', 'fell', 'stand'): R.cam((-4.9, -7.4, 1.62), aim=(-.16 if not fell else .10, 0, .66 if not fell else .68), lens=92 if not fell else 86)
    if st == 'thumb':
        for o in kids(L): o.hide_render = True                                  # the lamp would hang behind the logo
        R.cam((-4.9, -7.4, .62), aim=(.05, 0, .50), lens=176)

    def frame(f):                                                          # the whole house trembles: lamp, picture, shelf and books each in their own time
        a = 2 * math.pi * f / 8; hang.rotation_euler.y = .34 * math.sin(a); hang.rotation_euler.x = .08 * math.cos(a); pic.rotation_euler.y = .10 * math.sin(a + 1.1); sh.rotation_euler.y = -.028 * (1 + math.sin(a + .6)) / 2
        cup.location.x = -.10 + .025 * math.sin(a + 2)
        for i, b in enumerate(bk): b.rotation_euler.x = -.05 * max(0, math.sin(a + i))
    return frame if st == 'shake' else None


def stage(R, w, h, d=.92):
    """a piece of a flat: floor, wall with room for a door, a window or a lift"""
    oak = P.vary(R.skin('oak_veneer_03', tile=.9, tint='#E3B27C', bump=1.2), .16); rim = R.paint('#EFDCC2', .6)
    for i in range(6): P.box(R, (w, d / 6 - .004, .05), (0, -d + d / 6 * (i + .5), -.025), oak, .004)
    P.box(R, (w + .08, d + .14, .09), (0, -d / 2 + .04, -.095), rim, .02); P.box(R, (w + .04, .09, h + .05), (0, .045, h / 2 - .025), plaster(R), .01)
    R.light('wooden_studio_15', power=.68, turn=60, tint='#FFF3E8'); R.soft((-3.4, -4.2, 3.4), size=2.6, power=260, color='#FFF0DE', aim=(0, 0, .9)); R.soft((3.2, -2.6, 2.2), size=1.4, power=70, color='#FFB98A', aim=(0, 0, .8), shine=False)
    R.ground('#7A3018').location.z = -.14; R.contrast('Medium High Contrast', -.05); R.cam((-2.0, -8.6, 1.75), aim=(0, -.12, .99), lens=112)


def door(R):
    stage(R, 1.36, 2.12); white, blue, brass = R.paint('#F3E6D4', .5), R.paint('#33506B', .42, coat=.15), P.bumpy(R.paint('#B88A3E', .32, metal=1), 30, .1, .004, 3); P.box(R, (.90, .02, 1.88), (0, -.006, .94), R.paint('#1A1214', 1), .002)
    for a, b, x, z in ((.09, 1.94, -.49, .97), (.09, 1.94, .49, .97), (1.07, .09, 0, 1.925)): P.box(R, (a, .05 if a < b else .056, b), (x, -.02, z), white, .012)
    h = R._add('leaf', None, (-.44, -.03, 0)); L = [P.box(R, (.875, .05, 1.86), (.4375, 0, .945), blue, .01)]
    for z, hh in ((1.38, .76), (.52, .68)): L += [P.box(R, (.64, .022, hh), (.4375, -.030, z), blue, .02), P.box(R, (.52, .020, hh - .12), (.4375, -.042, z), blue, .025)]
    L += [P.box(R, (.045, .014, .17), (.80, -.032, .95), brass, .006), P.line(R, [(.80, -.03, .97), (.80, -.085, .97), (.69, -.085, .97)], .012, brass)]; q = R.lathe([(0, 0, 0), (.018, 0, 0), (.018, .012, 0), (0, .016, 0)], [brass], seg=40); q.rotation_euler.x = math.radians(90); q.location = (.4375, -.028, 1.52); L.append(q)
    for q in L: q.parent = h
    h.rotation_euler.z = math.radians(-24); m = P.felted(R, [[(x, -.52 + .15 * y, .012, .022) for x in [i / 30 * .74 - .37 for i in range(31)]] for y in [j / 9 * 2 - 1 for j in range(10)]], P.wool(R, '#D9683A'), .010, 2, 'mat'); P.fuzz(R, m, R.paint('#E0784A', .6), 12000, .02, .0008)


def window(R):
    stage(R, 1.50, 2.12); white = R.paint('#F6ECDF', .42, coat=.15); w, h, z0 = .98, 1.16, 1.22
    P.box(R, (w, .02, h), (0, -.004, z0), R.paint('#CFE2F2', 1, Emission_Color=(.60, .78, .95, 1), Emission_Strength=.9), .002)
    for a, b, x, z in ((w + .14, .08, 0, h / 2 + .03), (w + .14, .08, 0, -h / 2 - .03), (.08, h + .14, w / 2 + .03, 0), (.08, h + .14, -w / 2 - .03, 0), (.075, h, 0, 0), (w, .045, 0, .20)): P.box(R, (a, .060 if a > b else .054, b), (x, -.03, z0 + z), white, .010)
    P.box(R, (w + .30, .20, .04), (0, -.10, z0 - h / 2 - .085), white, .012); cu = P.wool(R, '#E9A94A')
    for s_ in (-1, 1):
        V = [((s_ * (w / 2 + .10 - .30 * (i / 60) * (1 - .25 * (j / 30)))), -.115 + .030 * math.sin(i / 60 * 26) * (.6 + .4 * j / 30), z0 + h / 2 + .13 - (h + .52) * j / 30) for j in range(31) for i in range(61)]
        o = R.grid('curtain', V, [(j * 61 + i, j * 61 + i + 1, (j + 1) * 61 + i + 1, (j + 1) * 61 + i) for j in range(30) for i in range(60)], mat=[cu]); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .014
    P.line(R, [(-w / 2 - .20, -.115, z0 + h / 2 + .15), (w / 2 + .20, -.115, z0 + h / 2 + .15)], .016, P.bumpy(R.paint('#B88A3E', .32, metal=1), 30, .1, .004, 3))
    pot = R.lathe(P.crisp([(0, 0, 0), (.065, 0, 0), (.088, .13, 0), (.078, .13, 0), (.06, .11, 0), (0, .11, 0)]), [R.paint('#C9472B', .7)]); pot.location = (.10, -.13, z0 - h / 2 - .063); lf = P.wool(R, '#5B7A4A')
    for i in range(9): a = i * 2.4; q = P.felted(R, [[(0, 0, 0, .014), (.06 * math.cos(a), .04 * math.sin(a), .13 + .03 * (i % 3), .024), (.13 * math.cos(a), .06 * math.sin(a), .20 + .06 * (i % 3), .009)]], lf, .006, 2, 'leaf'); q.location = (.10, -.13, z0 - h / 2 + .055)


def lift(R):
    stage(R, 1.50, 2.12); steel = P.bumpy(R.paint('#C9C6C3', .26, metal=1), 3, .10, .004, 2, (1, 1, 60)); dark = R.paint('#2A2426', .4, metal=.6); w, h = .96, 1.84; glow = R.paint('#FF8A4A', .5, Emission_Color=(1, .33, .10, 1), Emission_Strength=7)
    P.box(R, (w, .02, h), (0, -.004, h / 2), R.paint('#FFE2BE', .8, Emission_Color=(1, .74, .46, 1), Emission_Strength=.75), .002)
    for a, b, x, z in ((.10, h + .10, -w / 2 - .05, h / 2 + .05), (.10, h + .10, w / 2 + .05, h / 2 + .05), (w, .10, 0, h + .05)): P.box(R, (a, .09 if a < b else .084, b), (x, -.045, z), steel, .008)
    for s_ in (-1, 1): P.box(R, (.345, .030, h - .01), (s_ * (.345 / 2 + .135), -.030, h / 2), steel, .004); P.box(R, (.008, .034, h - .02), (s_ * .139, -.030, h / 2), dark, .002)
    P.box(R, (.30, .03, .12), (0, -.095, h + .05), dark, .01); t = R.text('5', (-.03, -.113, h + .018), .085, glow); R.grid('a', [(.055, -.1135, h + .078), (.105, -.1135, h + .078), (.08, -.1135, h + .030)], [(0, 2, 1)], mat=[glow], smooth=False)
    P.box(R, (.12, .03, .24), (.645, -.012, 1.02), steel, .012)
    for z, on in ((1.07, 0), (.97, 1)): q = R.lathe([(0, .012, 0), (.030, .012, 0), (.036, .006, 0), (.036, 0, 0)], [glow if on else dark], seg=48); q.rotation_euler.x = math.radians(90); q.location = (.645, -.027, z)
    P.box(R, (w, .09, .012), (0, -.05, .004), steel, .003); R.soft((0, -2.6, 2.6), size=2.4, power=70, color='#FFF6EA', aim=(0, 0, 1))


def sand(R):
    R.light('wooden_studio_15', power=.9, turn=60, tint='#FFF3E8'); R.soft((-2.8, -3.0, 2.6), size=1.6, power=150, color='#FFF1E0', aim=(0, 0, .8)); R.soft((2.6, -1.2, 1.8), size=1.0, power=70, color='#FFB98A', aim=(0, 0, .8)); b = R.soft((.4, 3.2, 2.2), size=2.6, power=170, color='#FFD9B0', aim=(0, 0, .8), shine=False); b.visible_transmission = b.visible_camera = False
    wal, brass = R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'), P.bumpy(R.paint('#B88A3E', .30, metal=1), 30, .1, .004, 3); gl = P.clear(R, '#FFF8F0', 0, 1.45); H = 1.56; R.sc.cycles.transmission_bounces = R.sc.cycles.max_bounces = 24; R.sc.cycles.film_transparent_glass = True
    for z, s_ in ((0, 1), (H, -1)): o = R.lathe(P.crisp([(0, 0, 0), (.50, 0, 0), (.52, .02, 0), (.52, .08, 0), (.49, .105, 0), (.38, .115, 0), (0, .115, 0)]), [wal]); o.location.z = z; o.scale.z = s_
    for i in range(3): a = math.radians(90 + 120 * i + 25); o = R.lathe(P.crisp([(0, 0, 0), (.030, 0, 0), (.020, .06, 0), (.016, .20, 0), (.026, .66, 0), (.016, 1.12, 0), (.020, 1.27, 0), (.030, 1.33, 0), (0, 1.33, 0)]), [brass], seg=40); o.location = (.435 * math.cos(a), .435 * math.sin(a), .113)
    r = lambda z: .036 + .300 * math.sin(math.pi * min(1, max(0, abs(z - H / 2) - .03) / .66) ** .62 * .78) ** .9 if abs(z - H / 2) > .03 else .036
    zs = [.125 + (H - .25) * i / 90 for i in range(91)]; out = [(r(z), z, 0) for z in zs]; inn = [(max(.012, q - .016), z, 0) for q, z, _ in out]; R.lathe(out + inn[::-1] + [out[0]], [gl], seg=160)
    sd = P.bumpy(P.bumpy(R.paint('#E98A3C', .95), 260, .7, .006, 3), 40, .3, .006, 4); ins = lambda z: max(.010, r(z) - .018)
    lo = [(0, .128, 0)] + [(ins(z), z, 0) for z in [.128 + .22 * i / 20 for i in range(21)]] + [(ins(.348) * (1 - q), .348 + .105 * q ** .9, 0) for q in [i / 20 for i in range(1, 21)]]; R.lathe(lo, [sd], seg=128)
    z1 = H / 2 + .30; hi = [(.006, H / 2, 0)] + [(ins(z), z, 0) for z in [H / 2 + .012 + (z1 - H / 2) * i / 30 for i in range(31)]] + [(ins(z1 + .012) * (1 - q), z1 + .012 - .07 * q, 0) for q in [i / 20 for i in range(1, 21)]]; R.lathe(hi, [sd], seg=128)
    P.line(R, [(0, 0, .44), (0, 0, H / 2)], .0055, sd); R.ground('#7A3018'); R.contrast('Medium High Contrast', -.05); R.cam((-.9, -7.0, 1.7), aim=(0, 0, .77), lens=124)


def pin(R, p, c='#F4512C', h=.30, r=.042, steel=None):
    steel = steel or R.paint('#D8D5D0', .22, metal=1); P.line(R, [p, (p[0] + h * .10, p[1], p[2] + h)], r * .16, steel); q = R.mesh('uv_sphere', R.paint(c, .30, coat=.6), segments=40, ring_count=24, radius=r); q.location = (p[0] + h * .10, p[1], p[2] + h); return (p[0] + h * .10, p[1], p[2] + h)


def mn(R):
    """Mongolia with its real mountains; four pins where the ground broke"""
    R.light('wooden_studio_15', power=.50, turn=60, tint='#FFF3E8'); R.sun(turn=-62, height=24, power=3.3, color='#FFE0BE', soft=4); R.soft((-3.6, -3.4, 3.2), size=2.4, power=90, color='#FFF0DE', aim=(0, 0, 0), shine=False)
    G = json.load(open(os.path.join(GEO, 'mn.json'))); k = 3.4 / 2560; wal = R.skin('black_walnut_veneer_02', tile=1.4, tint='#8A6450'); P.piece(R, G['plate']['parts'], k, .07, wal, .018, (0, 0, -.07))
    o, f = P.relief(R, os.path.join(GEO, 'mn.npz'), 3.4, lift=32, lo=700, hi=3300, cut=G['mn']['parts'], base=.045, ramp=((0, '#E8B36C'), (.28, '#D2894C'), (.55, '#A85F3A'), (.80, '#8C5440'), (.93, '#F3E8DA'), (1, '#FFFFFF')))
    import sys; sys.path.insert(0, os.path.dirname(P.__file__)); m0 = (103.8, 46.8)
    def ll(lo, la):
        a, b, l0, b0 = math.radians(lo), math.radians(la), math.radians(m0[0]), math.radians(m0[1]); q = math.sqrt(2 / (1 + math.sin(b0) * math.sin(b) + math.cos(b0) * math.cos(b) * math.cos(a - l0))); return 6371.007 * q * math.cos(b) * math.sin(a - l0), 6371.007 * q * (math.cos(b0) * math.sin(b) - math.sin(b0) * math.cos(b) * math.cos(a - l0))
    tips = []
    for i, (lo, la) in enumerate(((98.1, 49.55), (96.85, 49.29), (89.95, 46.9), (99.21, 45.15))): x, y = ll(lo, la); p = f(x, y) if i != 2 else (x * k, y * k, 0); tips.append(pin(R, p, h=.34 if i != 1 else .26, r=.040) if KIND != 'bare' else p)
    R.ground('#7A3018').location.z = -.07; R.contrast('Medium High Contrast', -.05); R.cam((0, -5.6, 6.4), aim=(0, -.02, .04), lens=80); where(R, 'mn', tips)


def ub(R):
    """a round piece of land: Ulaanbaatar in its valley and the Emeelt fault west of it (place and length roughly)"""
    R.light('wooden_studio_15', power=.50, turn=60, tint='#FFF3E8'); R.sun(turn=-62, height=22, power=3.2, color='#FFE0BE', soft=4); R.soft((-3.6, -3.4, 3.2), size=2.4, power=90, color='#FFF0DE', aim=(0, 0, 0), shine=False)
    W, rad = 3.9, 22.4; k = W / 72; ring = [[(rad * math.cos(2 * math.pi * i / 240), rad * math.sin(2 * math.pi * i / 240)) for i in range(240)]]; o, f = P.relief(R, os.path.join(GEO, 'ub.npz'), W, lift=4.6, lo=1200, hi=2050, cut=[ring], base=.10, sm=1.2, ramp=((0, '#E6BE84'), (.18, '#D9A667'), (.45, '#B07A4A'), (.75, '#7F5F42'), (1, '#6A5140')))
    KM = lambda lo, la: ((lo - 106.76) * 111.32 * math.cos(math.radians(47.93)), (la - 47.93) * 111.2); rn = random.Random(4); cream, lit = P.vary(R.paint('#F6E3C6', .6), .12), R.paint('#FFC98E', .6, Emission_Color=(1, .55, .22, 1), Emission_Strength=1.1); n = 0
    while n < 210:
        x, y = KM(rn.gauss(106.905, .045), rn.gauss(47.917, .010)); p = f(x, y)
        if p[2] > .10 + .135 * k * 4.6 / 1 * 1.3 + .02: n += .05; continue
        h = rn.uniform(.028, .062) * (1.5 if abs(x - 11.6) < 2.4 and rn.random() < .4 else 1); P.box(R, (rn.uniform(.024, .056), rn.uniform(.018, .03), h), (p[0], p[1], p[2] + h / 2 - .004), lit if rn.random() < .16 else cream, .002, turn=rn.choice((0, 0, 90, 12))); n += 1
    a, b = KM(106.463, 48.057), KM(106.697, 47.783); pts = []
    for i in range(61):
        q = i / 60; x, y = a[0] + (b[0] - a[0]) * q + .35 * math.sin(q * 9), a[1] + (b[1] - a[1]) * q + .25 * math.sin(q * 14 + 1)
        if math.hypot(x, y) < rad - .5: p = f(x, y); pts.append((p[0], p[1], p[2] + .012))
    if KIND == 'on': P.line(R, pts, .012, R.paint('#FF5A2A', .5, Emission_Color=(1, .16, .03, 1), Emission_Strength=6))
    R.ground('#7A3018'); R.contrast('Medium High Contrast', -.05); R.cam((0, -6.2, 4.9), aim=(0, -.03, .08), lens=92); where(R, 'ub', [pts[0], pts[len(pts) // 2], pts[-1], f(*KM(106.917, 47.918))])


def fault(R):
    """two blocks of steppe slide past each other (to the left, as in 1957); a track that crossed them is cut in two"""
    R.light('plains_sunset', power=.85, turn=210, tint='#FFEBD2'); R.sun(turn=-55, height=27, power=3.5, color='#FFD9A8', soft=3); R.soft((-2.5, -5, 4), size=3, power=90, color='#FFF1E0', aim=(0, 0, 0), shine=False)
    so = P.bumpy(P.bumpy(R.paint('#6A432C', .95), 14, .9, .03, 8), 3, .5, .03, 4, (1, 1, 7)); top = R.skin('dry_ground_01', tile=1.5, tint='#DDB985', bump=1.4); pale = P.bumpy(R.paint('#F0D9B0', .95), 50, .5, .008, 5); W, D, H, n = 2.7, .86, .46, 220; cut = lambda x: .030 * noise.fractal(Vector((x * 3.1, 1.3, 2)), .9, 2.1, 4); tr = lambda y: .16 * math.sin(y * 1.9 + .4); G = []
    for s_ in (-1, 1):                                                                                                         # the front block, the back block
        b4 = set(bpy.data.objects); m = 70; V, F, w = [], [], []
        for j in range(m + 1):
            for i in range(n + 1): x = (i / n - .5) * W; y0 = cut(x); y = (y0 + s_ * .006) + s_ * D * j / m; V.append((x, y, .018 * noise.fractal(Vector((x * 1.6, y * 1.6, 7)), .9, 2.1, 4) + .03 * math.exp(-(j / 2.2) ** 2) * (.4 + noise.noise(Vector((x * 9, s_, 3))))))
        ok = lambda a: a if s_ > 0 else a[::-1]; F = [ok((j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i)) for j in range(m) for i in range(n)]
        for f in F: cx = sum(V[a][0] for a in f) / 4; cy = sum(V[a][1] for a in f) / 4; w.append(1 if abs(cx - tr(cy)) < .105 + .02 * noise.noise(Vector((cy * 7, cx * 3, 1))) else 0)
        edge = [i for i in range(n + 1)] + [j * (n + 1) + n for j in range(1, m + 1)] + [m * (n + 1) + i for i in range(n - 1, -1, -1)] + [j * (n + 1) for j in range(m - 1, 0, -1)]; N0 = len(V); K = 14
        for q in range(1, K + 1):
            for a in edge: x, y, z = V[a]; e = .016 * noise.fractal(Vector((x * 5, y * 5, q / K * 2.5)), .9, 2.1, 3); V.append((x + e, y + e, z * (1 - q / K) - H * q / K))
        L = len(edge); idx = lambda q, i: edge[i % L] if q == 0 else N0 + (q - 1) * L + i % L
        for q in range(K):
            for i in range(L): F.append(ok((idx(q, i), idx(q + 1, i), idx(q + 1, i + 1), idx(q, i + 1)))); w.append(2)
        R.grid('block', V, F, uv=[(x * .6, y * .6) for x, y, _ in V], mat=[top, pale, so], which=w)
        P.grass(R, 2600, lambda r: (lambda x, q: (x, cut(x) + s_ * (.05 + q * (D - .07)), 0) if abs(x - tr(cut(x) + s_ * (.05 + q * (D - .07)))) > .15 else None)(r.uniform(-W / 2 + .03, W / 2 - .03), r.random()), h=(.03, .085), colors=('#C9AC6B', '#B7A263', '#9C8A4E'), seed=3 + s_)
        if s_ > 0: P.ger(R, at=(.72, .50), size=.52, turn=-8); P.beast(R, 'horse', at=(-.62, .44), size=.36, turn=200, graze=.9, coat='#8C4A26', dark='#3A2018', fine=.5)
        else: P.beast(R, 'sheep', at=(.62, -.36), size=.20, turn=30, graze=1, fine=.5); P.beast(R, 'sheep', at=(.90, -.52), size=.20, turn=160, fine=.5); P.beast(R, 'goat', at=(.40, -.58), size=.20, turn=-20, graze=.8, fine=.5)
        e = R._add('side', None)
        for o in list(bpy.data.objects):
            if o not in b4 and o.parent is None and o is not e: o.parent = e
        G.append(e)
    R.ground('#7A3018').location.z = -H; R.contrast('Medium High Contrast', -.05); R.cam((-1.5, -6.6, 3.5), aim=(0, 0, -.10), lens=72)

    def frame(f): q = (f / 5) ** .8 * .62; G[0].location = (q * .5, 0, 0); G[1].location = (-q * .5, .012 * (f > 0), .03 * (f / 5))
    return frame


def twin(R, o, parent=None):
    """a copy of an object with everything that hangs on it; the shapes are shared"""
    c = o.copy(); R.sc.collection.objects.link(c)
    if parent is not None: c.parent = parent
    for k in o.children: twin(R, k, c)
    return c


def windows(R, L, seed=1, lit=.18, dark='#3B4A5E', glow=1.3):
    """one shape for the windows of many blocks: L = (x, y, z, width, depth, height, turn in degrees, floors, columns on the wide side, columns on the narrow side)"""
    rn = random.Random(seed); V, F, w = [], [], []
    for x, y, z, W, D, H, tu, fl, nx, ny in L:
        a = math.radians(tu); ca, sa = math.cos(a), math.sin(a)
        for wide, half, n, rot in ((W, D / 2, nx, 0), (D, W / 2, ny, 90), (W, D / 2, nx, 180), (D, W / 2, ny, 270)):
            b = a + math.radians(rot); cb, sb = math.cos(b), math.sin(b); cw = wide / n
            for f in range(fl):
                for c in range(n):
                    u = (c + .5) * cw - wide / 2; v = H * (f + .56) / fl; hu, hv = cw * .29, H / fl * .29; q = len(V)
                    for du, dv in ((-hu, -hv), (hu, -hv), (hu, hv), (-hu, hv)): X, Y = u + du, -half - .0016; V.append((x + X * cb - Y * sb, y + X * sb + Y * cb, z + v + dv))
                    F.append((q, q + 1, q + 2, q + 3)); w.append(1 if rn.random() < lit else 0)
    return R.grid('windows', V, F, mat=[R.paint(dark, .22, coat=.4), R.paint('#FFC98E', .5, Emission_Color=(1, .55, .22, 1), Emission_Strength=glow)], which=w, smooth=False)


def studio(R, k=1, aim=(0, 0, .5)):
    """soft light from the left, warm edge from the right, a little glare from the studio"""
    R.light('wooden_studio_15', power=.68 * k, turn=60, tint='#FFF3E8'); R.soft((-3.4, -3.6, 3.6), size=2.4, power=280 * k, color='#FFF1E0', aim=aim); R.soft((3.4, -1.4, 2.4), size=1.5, power=110 * k, color='#FFB98A', aim=aim, shine=False); R.gr = R.ground('#7A3018'); R.contrast('Medium High Contrast', -.05)


def wave(R):
    warm(R); P.figure(R, 'wave', size=1.5, turn=-70, **ME); R.ground('#7A3018'); R.cam((0, -8.4, 1.7), aim=(-.02, 0, .76), lens=150)


def city(R):
    """a small wooden town on a board, gers round it, felt hills behind"""
    studio(R, 1, (0, 0, .2)); rn = random.Random(11); G = R._add('town', None); b4 = set(bpy.data.objects); wal = R.skin('black_walnut_veneer_02', tile=1.3, tint='#93694F'); R.lathe(P.crisp([(0, -.09, 0), (1.62, -.09, 0), (1.66, -.06, 0), (1.66, -.02, 0), (1.63, 0, 0), (0, 0, 0)]), [wal]); R.gr.location.z = -.09
    for c, ridge in (('#7E7E4E', [(-1.18, .78, .02, .20), (-.92, .98, .10, .27), (-.60, 1.12, .20, .31), (-.28, 1.20, .17, .30), (.04, 1.22, .24, .33), (.36, 1.20, .16, .29), (.66, 1.10, .20, .30), (.94, .96, .10, .26), (1.18, .78, .02, .20)]), ('#96854F', [(-1.26, .62, .0, .15), (-.98, .76, .06, .19), (-.66, .90, .03, .16)]), ('#8E8A55', [(.62, .92, .02, .16), (.92, .78, .07, .20), (1.24, .60, .0, .15)])):
        o = P.felted(R, [ridge], P.wool(R, c), .016, 5, 'hill')
        for v in o.data.vertices: d = .030 * noise.fractal(v.co * 4, .9, 2.1, 4); v.co.z = max(0, v.co.z + d * (v.co.z > .03)); v.co.y += d * .6
        P.fuzz(R, o, R.paint(c, .7), 16000, .020, .0008)
    oak, cream, tan = P.vary(R.skin('oak_veneer_03', tile=.8, tint='#E8C08A', bump=1.1), .14), P.vary(R.paint('#F5E8D4', .6), .08), P.vary(R.paint('#D98A5C', .6), .12); L, used = [], []
    for k in range(900):
        if len(L) >= 46: break
        r, a = .98 * math.sqrt(rn.random()), rn.uniform(0, 2 * math.pi); x, y = r * math.cos(a), r * math.sin(a) * .74 - .12; tall = math.exp(-((x * 1.15) ** 2 + (y + .1) ** 2) / .30); h = .13 + .46 * tall * rn.uniform(.55, 1); w, d = ((rn.uniform(.20, .30), .095) if rn.random() < .5 and tall < .75 else (.125, .125)); t = rn.choice((0, 90)); R0 = max(w, d) * .62 + .035
        if any(math.hypot(x - X, y - Y) < R0 + Q for X, Y, Q in used): continue
        used.append((x, y, R0)); P.box(R, (w, d, h), (x, y, h / 2), rn.choice((oak, cream, cream, tan)), .008, turn=t); L.append((x, y, 0, w, d, h, t, max(2, round(h / .058)), max(2, round(w / .05)), max(2, round(d / .05))))
    windows(R, L, 3); g0 = None; n = 0
    for k in range(4000):
        if n >= 30: break
        a = rn.uniform(0, 2 * math.pi); r = rn.uniform(1.12, 1.50); x, y = r * math.cos(a), r * math.sin(a)
        if y > .55 or any(math.hypot(x - X, y - Y) < Q + .10 for X, Y, Q in used): continue
        used.append((x, y, .10)); n += 1
        if g0 is None: g0 = q = P.ger(R, size=.185, turn=0)
        else: q = twin(R, g0)
        q.location = (x, y, 0); q.rotation_euler.z = math.radians(rn.uniform(-30, 30))
    for o in list(bpy.data.objects):
        if o not in b4 and o.parent is None and o.type not in ('LIGHT', 'CAMERA'): o.parent = G
    G.rotation_euler.z = math.radians(-20); R.cam((0, -7.6, 3.7), aim=(0, .02, .14), lens=76)


def seismo(R):
    """a standing drum with paper; the pen has drawn many small shakes and one strong one"""
    studio(R, 1, (0, 0, .7)); R.soft((.6, -5.2, 2.6), size=2.6, power=90, color='#FFF6EA', aim=(0, 0, .7)); wal, brass, dark = R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'), P.bumpy(R.paint('#B88A3E', .32, metal=1), 30, .10, .004, 3), R.paint('#3A1A16', .6); paper = P.bumpy(R.paint('#F4E8D2', .85), 120, .25, .003, 4); rn = random.Random(5); RR, z0, z1 = .56, .22, 1.36
    P.box(R, (2.15, 1.34, .13), (.16, 0, .065), wal, .03); R.lathe(P.crisp([(0, .13, 0), (RR + .035, .13, 0), (RR + .035, .17, 0), (RR + .01, .19, 0), (RR, z0 - .02, 1), (RR, z1, 1), (RR + .01, z1 + .01, 0), (RR + .035, z1 + .03, 0), (RR + .035, z1 + .07, 0), (.10, z1 + .09, 0), (.07, z1 + .15, 0), (.03, z1 + .17, 0), (0, z1 + .17, 0)]), [brass, paper])
    hit = {1: [(-2.0, .030, .10)], 2: [(-1.2, .022, .08)], 3: [(-2.4, .026, .07), (-.9, .03, .10)], 4: [(-1.7, .11, .34)], 5: [(-2.5, .03, .10), (-1.35, .022, .08)], 6: [(-1.9, .036, .12)], 7: [(-1.1, .028, .09)], 8: [(-2.3, .024, .08), (-1.5, .034, .10)]}; nz = 10
    for i in range(nz):
        pts = []; z = z1 - .09 - i * (z1 - z0 - .15) / (nz - 1); n = 900
        for k in range(n):
            a = -math.pi * 1.06 + math.pi * 1.06 * k / n; A = .0032
            for a0, h, ta in hit.get(i, []): A += h * math.exp(-max(0, a - a0) / ta) * min(1, max(0, (a - a0) / .035))
            if i == nz - 1 and a > -.92: break
            pts.append(((RR + .002) * math.cos(a), (RR + .002) * math.sin(a), z + A * (math.sin(k * 1.17 + i) * .6 + rn.uniform(-.55, .55))))
        P.line(R, pts, .0030 if i != 4 else .0042, R.paint('#E8481F', .6) if i == 4 else dark)
    x, y, zz = pts[-1]; x *= 1.02; y *= 1.02; px, py = 1.02, -.30; R.lathe(P.crisp([(0, .13, 0), (.10, .13, 0), (.10, .16, 0), (.035, .18, 0), (.026, .22, 0), (.026, zz + .22, 0), (.036, zz + .23, 0), (.036, zz + .27, 0), (0, zz + .29, 0)]), [brass]).location = (px, py, 0)
    P.line(R, [(px, py, zz + .10), (x + (px - x) * .25, y + (py - y) * .25 - .05, zz + .07), (x, y, zz)], .012, brass); q = R.mesh('uv_sphere', R.paint('#F4512C', .3, coat=.5), segments=40, ring_count=24, radius=.050); q.location = (px, py, zz + .10)
    R.cam((.0, -8.2, 2.1), aim=(.16, 0, .74), lens=104)


def calendar(R):
    """a tear-off calendar: nobody knows which page"""
    studio(R, 1, (0, 0, .7)); wal, brass, pap, org = R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'), P.bumpy(R.paint('#B88A3E', .32, metal=1), 30, .1, .004, 3), R.paint('#FBF1E0', .8), R.paint('#E4552F', .55); W, H = 1.12, 1.30
    P.box(R, (W + .22, .07, H + .30), (0, .07, H / 2 + .10), wal, .03); rn = random.Random(3)
    for i in range(16): P.box(R, (W - rn.uniform(0, .006), .0065, H - .20), (rn.uniform(-.002, .002), .030 - i * .0068, (H - .20) / 2 + .10), pap, .001)
    P.box(R, (W + .01, .135, .24), (0, -.028, H + .01), org, .02)
    for x in (-.30, .30): P.line(R, [(x, -.110, H - .05), (x, -.135, H + .03), (x, -.120, H + .16), (x, .0, H + .215), (x, .075, H + .17)], .019, brass)
    n, m = 46, 50; V = []                                                                                                       # the top page, its corner comes up
    for j in range(m + 1):
        for i in range(n + 1):
            x, z = (i / n - .5) * W, (j / m) * (H - .20) + .10; d = max(0, (x - W / 2) + (.10 + .56 - z) * .9 + .0) / 1.345; a = min(d / .22, 2.4); k = .22; x2 = x - .74 * (d - k * math.sin(a) if d > 0 else 0); z2 = z + .67 * (d - k * math.sin(a) if d > 0 else 0); V.append((x2, -.082 - k * (1 - math.cos(a)) * (d > 0), z2))
    o = R.grid('page', V, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)], mat=[pap]); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .003
    R.text('?', (-.02, -.088, .30), 1.05, R.paint('#4A1716', .6), font='/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', depth=.003); R.cam((-1.5, -7.6, 1.7), aim=(0, 0, .78), lens=112)


def blocks(R):
    """29 wooden houses, each of them a thousand: 19 old ones, 10 newer ones"""
    studio(R, 1, (0, 0, .2)); old, new = P.vary(R.skin('oak_veneer_03', tile=.7, tint='#CC7C54', bump=1.1), .14), P.vary(R.skin('oak_veneer_03', tile=.7, tint='#F0D2A0', bump=1.1), .10); L = []
    for k in range(19): c, r = k % 5, k // 5; L.append((-1.30 + c * .295 + (.147 if r == 3 else 0), .52 - r * .345, 0, .215, .215, .36, 0, 4, 3, 3, old))
    for k in range(10): c, r = k % 3, k // 3; L.append((.56 + c * .295 + (.295 if r == 3 else 0), .52 - r * .345, 0, .215, .215, .36, 0, 4, 3, 3, new))
    for x, y, z, w, d, h, t, *_, m in L: P.box(R, (w, d, h), (x, y, h / 2), P.upright(m) if 0 else m, .012, turn=t)
    windows(R, [q[:-1] for q in L], 4, 0, '#5A2A1C'); R.cam((-.9, -7.4, 3.9), aim=(-.02, -.02, .13), lens=88); where(R, 'groups', [(-1.45, -.66, 0), (.02, -.66, 0), (.42, -.66, 0), (1.27, -.66, 0), (-.72, .64, .37), (.85, .64, .37)])


def panel(R, at=(0, 0), size=1, turn=0, crack=False, fl=5, n=5):
    """a block of flats put together from panels, size = its height"""
    b4 = set(bpy.data.objects); pl, seam, white, fr = P.bumpy(R.paint('#EFDCC0', .85), 60, .3, .006, 4), R.paint('#A98F74', .9), R.paint('#FBF4EA', .5), R.paint('#33506B', .18, coat=.5); H, W, D = 1, .235 * n, .34; fh = (H - .05) / fl; bw = W / n
    P.box(R, (W, D, H), (0, 0, H / 2), pl, .006); P.box(R, (W + .03, D + .03, .035), (0, 0, H + .012), R.paint('#8C5A40', .7), .006); P.box(R, (W + .02, D + .02, .035), (0, 0, .0175), R.paint('#9C7A62', .8), .006)
    for i in range(1, n): P.box(R, (.005, .004, H - .05), (-W / 2 + i * bw, -D / 2 - .0005, H / 2), seam, .001)
    for f in range(1, fl): P.box(R, (W, .004, .005), (0, -D / 2 - .0005, .035 + f * fh), seam, .001); P.box(R, (.004, D, .005), (-W / 2 - .0005, 0, .035 + f * fh), seam, .001)
    lit = R.paint('#FFC98E', .5, Emission_Color=(1, .55, .22, 1), Emission_Strength=.9); rn = random.Random(7)
    for f in range(fl):
        for i in range(n):
            x, z = -W / 2 + (i + .5) * bw, .035 + (f + .54) * fh
            if f == 0 and i == n // 2: P.box(R, (bw * .62, .02, fh * .78), (x, -D / 2, .035 + fh * .40), R.paint('#5A3326', .6), .004); P.box(R, (bw * .95, .12, .016), (x, -D / 2 - .05, .035 + fh * .88), white, .004); continue
            P.box(R, (bw * .64, .016, fh * .56), (x, -D / 2, z), white, .004); g = lit if rn.random() < .14 else fr
            for s_ in (-1, 1): P.box(R, (bw * .26, .014, fh * .46), (x + s_ * bw * .15, -D / 2 - .004, z), g, .002)
            if i in (0, n - 1) and f: P.box(R, (bw * .84, .085, fh * .36), (x, -D / 2 - .042, z - fh * .26), P.vary(R.paint('#E8A36C', .7), .1), .006)
    if crack:
        rn = random.Random(12); x0 = bw / 2; x, z = x0 - .012, .04; pts = [(x, -D / 2 - .003, z)]; ink = R.paint('#2A1210', .9)                       # the crack runs up the wall between two windows
        for k in range(30): x += rn.uniform(-.020, .020) - (x - x0) * .30; z += rn.uniform(.012, .027); pts.append((x, -D / 2 - .003, z))
        P.line(R, pts, .0056, ink)
        for b, sd in ((7, 1), (12, -1), (17, 1), (22, -1)): x, _, z = pts[b]; P.line(R, [pts[b], (x + sd * .013, -D / 2 - .003, z + .008), (x + sd * .020, -D / 2 - .003, z + .026), (x + sd * .036, -D / 2 - .003, z + .034)], .0036, ink)
    return P._hold(R, 'panel', [o for o in bpy.data.objects if o not in b4 and o.parent is None], at, size, turn, 1)


def lens(R):
    """a block of flats under the magnifying glass: a crack"""
    studio(R, 1, (0, 0, .7)); panel(R, size=1.62, crack=True); wal, brass = R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'), P.bumpy(R.paint('#B88A3E', .30, metal=1), 30, .1, .004, 3); R.sc.cycles.transmission_bounces = R.sc.cycles.max_bounces = 16; g = R._add('glass', None); r, C = .40, 1.25; sag = lambda q: math.sqrt(C * C - q * q) - math.sqrt(C * C - r * r)
    q = R.lathe([(r * i / 24, -sag(r * i / 24), 0) for i in range(25)] + [(r * i / 24, sag(r * i / 24), 0) for i in range(24, -1, -1)], [P.clear(R, '#FFFFFF', 0, 1.46)], seg=160); q.rotation_euler.x = math.radians(90); q.parent = g
    P.line(R, [((r + .016) * math.cos(a), 0, (r + .016) * math.sin(a)) for a in [2 * math.pi * i / 120 for i in range(120)]], .032, brass, closed=True).parent = g
    h = R.lathe(P.crisp([(0, 0, 0), (.040, 0, 0), (.052, .03, 0), (.046, .12, 0), (.060, .42, 0), (.052, .58, 0), (.030, .62, 0), (0, .62, 0)]), [wal]); n = R.lathe(P.crisp([(0, 0, 0), (.032, 0, 0), (.032, .09, 0), (0, .09, 0)]), [brass])
    for o, z in ((h, -.48), (n, -.40)): o.rotation_euler.x = math.pi; o.location = (0, 0, z); o.parent = g
    g.location = (.06, -1.05, .60); g.rotation_euler = (0, math.radians(-38), math.radians(-6)); R.cam((-1.1, -8.4, 1.75), aim=(.03, 0, .76), lens=108)


def plump(R, w, d, h, mat, e1=.8, e2=.4, n=120, m=60, name='plump'):
    """a soft stuffed shape inside the box w x d x h (pillow, bag), its middle at 0"""
    sg = lambda v, e: math.copysign(abs(v) ** e, v); V = []
    for j in range(m + 1):
        t = math.pi * (j / m - .5)
        for i in range(n): a = 2 * math.pi * i / n; c = sg(math.cos(t), e1); V.append((w / 2 * c * sg(math.cos(a), e2), d / 2 * c * sg(math.sin(a), e2), h / 2 * sg(math.sin(t), e1)))
    return R.grid(name, V, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(m) for i in range(n)], mat=[mat])


def turf(R, rad=1.35, H=.30, seed=1, n=7000, keep=None, hgt=(.025, .07), flat=.84):
    """a round piece cut out of the steppe"""
    so = P.bumpy(P.bumpy(R.paint('#6A432C', .95), 14, .9, .03, 8), 3, .5, .03, 4, (1, 1, 7)); top = R.skin('dry_ground_01', tile=1.5, tint='#DDB985', bump=1.4); N, m, K = 220, 46, 10; V, F, w = [], [], []
    hill = lambda x, y: .016 * noise.fractal(Vector((x * 1.7, y * 1.7, seed)), .9, 2.1, 4)
    edge = lambda a: rad * (1 + .018 * noise.fractal(Vector((math.cos(a) * 2, math.sin(a) * 2, seed + 5)), .9, 2.1, 4))
    for j in range(m + 1):
        for i in range(N): a = 2 * math.pi * i / N; r = edge(a) * (.002 + .998 * j / m); x, y = r * math.cos(a), r * math.sin(a) * flat; V.append((x, y, hill(x, y)))
    for q in range(1, K + 1):
        for i in range(N): a = 2 * math.pi * i / N; r = edge(a) * (1 + .020 * noise.fractal(Vector((math.cos(a) * 6, math.sin(a) * 6, q * .5 + seed)), .9, 2.1, 3) - .03 * (q / K) ** 2); x, y, z = V[m * N + i]; V.append((r * math.cos(a), r * math.sin(a) * flat, z * (1 - q / K) - H * q / K))
    for j in range(m + K):
        for i in range(N): F.append((j * N + i, (j + 1) * N + i, (j + 1) * N + (i + 1) % N, j * N + (i + 1) % N)); w.append(0 if j < m else 1)
    R.grid('turf', V, F, uv=[(x * .6, y * .6) for x, y, _ in V], mat=[top, so], which=w)

    def place(r):
        a, q = r.uniform(0, 2 * math.pi), math.sqrt(r.random()) * rad * .97; x, y = q * math.cos(a), q * math.sin(a) * flat
        return None if keep and not keep(x, y) else (x, y, hill(x, y))
    P.grass(R, n, place, h=hgt, colors=('#C9AC6B', '#B7A263', '#9C8A4E'), seed=seed + 2); return hill


def outdoor(R, k=1):
    R.light('plains_sunset', power=.85 * k, turn=210, tint='#FFEBD2'); R.sun(turn=-55, height=29, power=3.4 * k, color='#FFD9A8', soft=3); R.soft((-2.5, -5, 4), size=3, power=90 * k, color='#FFF1E0', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', -.05)


def planks(R, w, d, n=6):
    """a piece of a wooden floor, its top at z = 0"""
    oak = P.vary(R.skin('oak_veneer_03', tile=.9, tint='#E3B27C', bump=1.2), .16)
    for i in range(n): P.box(R, (w, d / n - .004, .05), (0, -d / 2 + d / n * (i + .5), -.025), oak, .004)
    P.box(R, (w + .08, d + .08, .08), (0, 0, -.09), R.paint('#EFDCC2', .6), .02)


OTHERS = [dict(top='#33506B', pants='#8C5A40', hair='#20140F', shoes='#F0E4D2', long=True), dict(top='#E9B45A', pants='#4E6B4A', hair='#3A2418', shoes='#8C3B2A'), dict(top='#F0DCC4', pants='#A8452E', hair='#241611', shoes='#33506B', long=True), dict(top='#5B7A58', pants='#3A2E2A', hair='#6B625C', shoes='#2A1A14'), dict(top='#8C3B2A', pants='#D9B98A', hair='#20140F', shoes='#F0E4D2', long=True)]


def stove(R):
    """the little steel stove of a ger: on = it burns, off = the fire is out"""
    on = KIND != 'off'; studio(R, .92, (0, 0, .6)); R.soft((-.6, -6.4, 2.2), size=4.2, power=330, color='#FFF2E2', aim=(0, 0, .6)); R.soft((3.6, -3.2, 1.6), size=2.4, power=130, color='#FFD9B8', aim=(0, 0, .6)); R.soft((-4.2, -.6, 1.6), size=2.4, power=120, color='#FFF1E0', aim=(0, 0, .6)); st = P.bumpy(R.paint('#9A918B', .44, metal=.8), 24, .14, .006, 4); dk = R.paint('#171112', .9); pl = P.bumpy(R.paint('#C9C3BD', .34, metal=.95), 30, .10, .004, 3); W, D, H, z0 = .98, .64, .54, .17
    P.box(R, (W, D, .05), (0, 0, z0 + .025), st, .015); P.box(R, (W, .03, H), (0, D / 2 - .015, z0 + H / 2), st, .01)
    for x in (-1, 1): P.box(R, (.03, D, H), (x * (W / 2 - .015), 0, z0 + H / 2), st, .01)
    dx, dw, dh, dz = -.13, .40, .32, z0 + .09                                                                                    # the front has an opening
    for a, b, x, z in ((W / 2 + dx - dw / 2, H, (-W / 2 + dx - dw / 2) / 2, z0 + H / 2), (W / 2 - dx - dw / 2, H, (W / 2 + dx + dw / 2) / 2, z0 + H / 2), (dw, .09, dx, z0 + .045), (dw, H - .09 - dh, dx, z0 + H - (H - .09 - dh) / 2)): P.box(R, (a, .03, b), (x, -D / 2 + .015, z), st, .004)
    P.box(R, (W + .07, D + .07, .035), (0, 0, z0 + H + .015), pl, .012); q = R.lathe(P.crisp([(0, .012, 0), (.03, .012, 0), (.10, .010, 0), (.105, .004, 0), (.115, .004, 0), (.12, .010, 0), (.195, .010, 0), (.205, 0, 0)]), [st]); q.location = (-.20, -.02, z0 + H + .034)
    for x in (-1, 1):
        for y in (-1, 1): P.line(R, [(x * (W / 2 - .09), y * (D / 2 - .09), z0), (x * (W / 2 - .03), y * (D / 2 - .03), 0)], .024, st)
    c = R.lathe(P.crisp([(.078, 0, 0), (.078, .44, 0), (.090, .445, 0), (.090, .475, 0), (.078, .48, 0), (.078, .93, 0), (.090, .935, 0), (.090, .965, 0), (.078, .97, 0), (.078, 1.24, 0), (.066, 1.24, 0), (.066, .9, 0)]), [pl]); c.location = (.30, .08, z0 + H + .03)
    L = R._add('leaf', None, (dx - dw / 2, -D / 2 - .012, dz + dh / 2)); g = [P.box(R, (dw + .03, .022, dh + .03), (dw / 2, 0, 0), pl, .01), P.line(R, [(dw - .05, -.03, -.06), (dw - .05, -.06, -.04), (dw - .05, -.06, .04), (dw - .05, -.03, .06)], .011, R.paint('#B88A3E', .3, metal=1))]
    for q in g: q.parent = L
    L.rotation_euler.z = math.radians(-118); rn = random.Random(4); P.box(R, (W - .08, D - .08, .01), (0, 0, z0 + .055), dk, .002)
    hot = [R.paint(c, .8, Emission_Color=(*e, 1), Emission_Strength=q) for c, e, q in (('#FF7A2A', (1, .20, .02), 2.6), ('#FFB347', (1, .38, .06), 3.8), ('#C23A12', (1, .08, .01), 1.3))] if on else [P.bumpy(R.paint(c, .95), 30, .8, .01, 5) for c in ('#4A4341', '#6E6662', '#2C2625')]
    for k in range(70): q = R.mesh('ico_sphere', rn.choice(hot), subdivisions=2, radius=rn.uniform(.024, .042)); q.location = (dx + rn.uniform(-.24, .24), rn.uniform(-D / 2 + .07, .12), z0 + .085 + rn.uniform(0, .05)); q.scale = (1, rn.uniform(.7, 1.1), rn.uniform(.6, .9))
    bark = P.bumpy(R.paint('#3A2118' if on else '#2A2423', .9), 30, 1, .012, 6)
    for a, x, y, z in ((8, 0, -.14, .17), (-14, .02, .0, .20), (22, -.02, -.07, .245)): r = math.radians(a); P.line(R, [(dx + x - .19 * math.cos(r), y - .19 * math.sin(r), z0 + z), (dx + x + .19 * math.cos(r), y + .19 * math.sin(r), z0 + z + .01)], .032, bark)
    if on: R.soft((dx, -.06, z0 + .34), size=.24, power=9, color='#FF7A2A', aim=(dx, -2, z0), shine=False); R.soft((dx, -.62, .36), size=.3, power=7, color='#FF7A2A', aim=(dx, -.9, 0), shine=False)
    R.cam((-1.7, -7.4, 1.9), aim=(.02, 0, .88), lens=111)


def bed(R):
    """in bed: stay there, the pillow over the head"""
    studio(R, 1, (0, 0, .4)); planks(R, 2.5, 1.5, 8); oak = P.vary(R.skin('oak_veneer_03', tile=.9, tint='#D9A066', bump=1.2), .1); z = .44
    for y in (-.49, .49): P.box(R, (2.10, .05, .17), (0, y, .255), oak, .012)
    P.box(R, (.06, 1.04, .84), (1.06, 0, .42), oak, .02); P.box(R, (.06, 1.04, .46), (-1.06, 0, .23), oak, .02); P.box(R, (2.04, .92, .19), (0, 0, z - .095), R.paint('#F6ECDD', .9), .05)
    k = 1.42; J = P.POSE['lie']; x0 = .66 - k * J['head'][0]; P.figure(R, 'lie', at=(x0, -.02), size=k, turn=0, z=z, **ME); hx, hz = J['head']; q = plump(R, .56, .74, .25, P.bumpy(R.paint('#FFF8EC', .9), 7, .5, .02, 4), .95, .55)
    for v in q.data.vertices: r = math.hypot(v.co.x / .28, v.co.y / .37); v.co.z += .075 * math.exp(-(r / .62) ** 2) - .085 * r ** 2                # it bends over the head
    q.location = (x0 + k * hx + .05, -.02, z + k * (hz + .085)); q.rotation_euler = (.03, .10, .08)
    n, m = 90, 60; V = []; X0, X1 = -1.02, .27                                                                                 # the blanket lies over the legs
    for j in range(m + 1):
        for i in range(n + 1):
            u, v = i / n, j / m * 2 - 1; x = X0 + (X1 - X0) * u; y = v * .60; body = (.16 + .11 * min(1, max(0, (u - .45) / .3))) * math.exp(-(y / (.20 + .05 * u)) ** 4) * (1 if u > .05 else u / .05); fold = .018 * noise.fractal(Vector((x * 3.2, y * 3.2, 4)), .9, 2.1, 4); over = max(0, abs(y) - .47); V.append((x, math.copysign(.47 + .035 * min(1, over / .05), y) if over else y, z + .018 + body + fold - over * 1.5))
    o = R.grid('blanket', V, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)], mat=[P.wool(R, '#E9B45A')]); t = o.modifiers.new('t', 'SOLIDIFY'); t.thickness = .03; t.offset = 1
    R.gr.location.z = -.13; R.cam((-1.3, -7.4, 3.3), aim=(0, 0, .34), lens=82)


def pole(R, x, y, h=1.15):
    w = P.bumpy(R.paint('#7A5A42', .85), 20, .8, .01, 5, (1, 1, .1)); wh = R.paint('#F4EADB', .25, coat=.5); P.line(R, [(x, y, -.02), (x, y, h)], .024, w); P.box(R, (.44, .034, .034), (x, y - .02, h - .10), w, .004)
    for d in (-.19, 0, .19): q = R.lathe(P.crisp([(0, 0, 0), (.016, 0, 0), (.020, .02, 0), (.012, .035, 0), (.018, .05, 0), (0, .06, 0)]), [wh], seg=32); q.location = (x + d, y - .02, h - .083)


def far(R):
    """outside: away from houses and poles, down on the ground"""
    outdoor(R); hill = turf(R, 1.55, .26, 3, 9000, lambda x, y: math.hypot(x, y + .18) > .20 and not (abs(x + 1.0) < .36 and abs(y - .52) < .22)); panel(R, at=(-1.0, .52), size=.86, turn=14, fl=5, n=4); pole(R, 1.14, .46, 1.02); P.figure(R, 'sit', at=(0, -.20), size=.66, turn=-62, **ME); R.ground('#7A3018').location.z = -.26
    R.cam((0, -7.4, 3.0), aim=(0, 0, .20), lens=84); where(R, 'far', [(0, -.18, .2), (-1.0, .52, .4), (1.14, .46, .5)])


def boots(R):
    """felt boots stand ready beside broken glass"""
    studio(R, 1, (0, 0, .3)); R.soft((.5, 3.4, 2.4), size=2.4, power=120, color='#FFE9D2', aim=(0, 0, .1)); planks(R, 1.94, 1.16, 7)
    for x, y, t in ((-.52, .08, -58), (-.10, .18, -66)): P.boot(R, at=(x, y), size=.80, turn=t, dense=5)
    gl, rn = P.clear(R, '#D6F0E6', 0, 1.52), random.Random(9); R.sc.cycles.transmission_bounces = R.sc.cycles.max_bounces = 16
    for k in range(54):
        x, y = rn.uniform(.14, .86), rn.uniform(-.48, .42); r = rn.uniform(.07, .19) * (1 if k < 26 else .40); m = rn.choice((3, 4, 4, 5)); A = sorted(rn.uniform(0, 2 * math.pi) for _ in range(m)); pts = [(r * math.cos(a) * rn.uniform(.6, 1.2), r * math.sin(a) * rn.uniform(.6, 1.2)) for a in A]
        if max(b - a for a, b in zip(A, A[1:] + [A[0] + 2 * math.pi])) > 2.9: continue
        q = R.grid('shard', [(*p, .012) for p in pts] + [(*p, 0) for p in pts], [tuple(range(m)), tuple(range(2 * m - 1, m - 1, -1))] + [(i, m + i, m + (i + 1) % m, (i + 1) % m) for i in range(m)], mat=[gl], smooth=False); b = q.modifiers.new('b', 'BEVEL'); b.width = .002; b.segments = 2; q.location = (x, y, .003); q.rotation_euler = (rn.uniform(.25, .75) * (k % 4 == 0), rn.uniform(0, .12), rn.uniform(0, 6)); q.location.z += r * .5 * abs(math.sin(q.rotation_euler.x))
    R.gr.location.z = -.13; R.cam((-.8, -7.4, 3.0), aim=(.0, 0, .27), lens=112)


def plug(R):
    """the plug is out of the socket"""
    studio(R, 1, (0, 0, .6)); white, dark, steel, org = R.paint('#FBF6EC', .28, coat=.5), R.paint('#1A1214', .7), R.paint('#D8D5D0', .22, metal=1), R.paint('#F4512C', .34, coat=.4); P.box(R, (1.24, .09, 1.24), (0, .045, .62), plaster(R), .012); P.box(R, (1.28, .30, .05), (0, -.06, -.025), P.vary(R.skin('oak_veneer_03', tile=.9, tint='#E3B27C', bump=1.2), .1), .01); P.box(R, (1.24, .022, .11), (0, -.011, .055), white, .006)
    P.box(R, (.40, .035, .40), (-.10, -.0125, .72), white, .035); q = R.lathe(P.crisp([(.162, 0, 0), (.162, .024, 0), (.154, .032, 0), (.144, .030, 0), (.136, .004, 0), (0, .004, 0)]), [white]); q.rotation_euler.x = math.radians(90); q.location = (-.10, -.030, .72)
    for x in (-.048, .048): q = R.lathe([(0, .0015, 0), (.015, .0015, 0), (.015, 0, 0), (0, 0, 0)], [dark], seg=40); q.rotation_euler.x = math.radians(90); q.location = (-.10 + x, -.0342, .72)
    for z in (-1, 1): P.box(R, (.020, .020, .014), (-.10, -.042, .72 + z * .122), steel, .003)
    g = R._add('plug', None, (.20, -.40, .56)); body = R.lathe(P.crisp([(0, 0, 0), (.108, 0, 0), (.114, .008, 0), (.114, .055, 0), (.092, .085, 0), (.052, .135, 0), (.030, .150, 0), (.026, .215, 0), (0, .215, 0)]), [org]); body.parent = g                 # +z of the plug = away from the wall
    for x in (-.048, .048): q = R.lathe(P.crisp([(0, -.105, 0), (.009, -.10, 0), (.0115, -.09, 0), (.0115, 0, 0), (0, 0, 0)]), [steel], seg=40); q.location.x = x; q.parent = g
    g.rotation_euler = Vector((.80, -.56, -.10)).to_track_quat('Z', 'Y').to_euler(); bpy.context.view_layer.update(); e = g.matrix_world @ Vector((0, 0, .21)); d = (g.matrix_world.to_3x3() @ Vector((0, 0, 1))).normalized(); p1, p2, p3 = e + d * .26, Vector((.80, -.50, .06)), Vector((.58, -.16, .019)); pts = [e * (1 - t) ** 3 + p1 * 3 * t * (1 - t) ** 2 + p2 * 3 * t * t * (1 - t) + p3 * t ** 3 for t in [i / 40 for i in range(41)]]; P.line(R, [tuple(v) for v in pts], .019, org)
    R.gr.location.z = -.05; R.cam((-2.7, -7.2, 1.7), aim=(.06, 0, .60), lens=152)


def stairs(R):
    """down the stairs, not by lift"""
    studio(R, 1, (0, 0, .6)); oak = P.vary(R.skin('oak_veneer_03', tile=.9, tint='#DDA66C', bump=1.2), .12); body, wal = plaster(R), R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'); brass = P.bumpy(R.paint('#B88A3E', .32, metal=1), 30, .1, .004, 3); n, ru, ri, D = 8, .225, .135, .86; X = lambda i: -n * ru / 2 + i * ru
    for i in range(n): z = (n - i) * ri; P.box(R, (ru + .002, D, z - .03), (X(i) + ru / 2, 0, (z - .03) / 2), body, .003); P.box(R, (ru + .022, D + .02, .032), (X(i) + ru / 2 + .010, 0, z - .016), oak, .008)
    P.box(R, (.42, D, n * ri - .03), (X(0) - .21, 0, (n * ri - .03) / 2), body, .003); P.box(R, (.43, D + .02, .032), (X(0) - .21, 0, n * ri - .016), oak, .008); P.box(R, (n * ru + .96, .07, n * ri + .96), (.06, D / 2 + .035, (n * ri + .96) / 2), body, .01); P.box(R, (n * ru + .98, D + .16, .07), (.06, .02, -.035), R.paint('#EFDCC2', .6), .018)
    y = D / 2 - .07; a, b = (X(0) - .30, n * ri + .56), (X(0), n * ri + .56); c = (X(n), .56); P.line(R, [(a[0], y, a[1]), (b[0], y, b[1]), (c[0], y, c[1]), (c[0] + .22, y, c[1])], .024, wal)
    for t in (.03, .36, .69, .97): x = b[0] + (c[0] - b[0]) * t; z = b[1] + (c[1] - b[1]) * t; P.line(R, [(x, D / 2, z - .06), (x, y, z - .06), (x, y, z - .01)], .009, brass)
    i = 2; P.figure(R, 'step', at=(X(i) + .10, -.10), size=1.16, turn=-12, z=(n - i) * ri, **ME); R.gr.location.z = -.07; R.cam((1.2, -8.0, 2.3), aim=(.02, 0, .92), lens=92)


def square(R):
    """an open place: everybody is out"""
    outdoor(R); turf(R, 1.55, .26, 6, 8000, lambda x, y: not (abs(x + 1.02) < .36 and abs(y - .62) < .24)); panel(R, at=(-1.02, .62), size=.80, turn=14, fl=5, n=4)
    for k, (p, x, y, t, z, c) in enumerate((('wave', .10, -.52, -74, .62, ME), ('stand', -.34, -.30, -52, .60, OTHERS[0]), ('sit', .58, -.48, -112, .60, OTHERS[3]), ('stand', .46, .10, -98, .60, OTHERS[4]), ('stand', .80, -.06, -120, .42, OTHERS[1]), ('sit', 1.04, -.36, -118, .56, OTHERS[2]))): P.figure(R, p, at=(x, y), size=z, turn=t, **c)
    R.ground('#7A3018').location.z = -.26; R.cam((0, -7.4, 2.9), aim=(0, 0, .20), lens=84)


def rounded(w, h, r, n=14):
    return [(sx * (w / 2 - r) + r * math.cos(a), sy * (h / 2 - r) + r * math.sin(a)) for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for a in [math.radians(a0 + 90 * i / n) for i in range(n + 1)]]


def phone(R):
    """a telephone with one short message: 0 = nothing yet, 1 = sent, 2 = the answer"""
    studio(R, .9, (0, 0, .8)); g = R._add('phone', None, (0, 0, .78)); W, H = .76, 1.56; F1, F2 = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', '/usr/share/fonts/opentype/inter/Inter-Medium.otf'; lay = lambda o, z, x=0, y=0: (setattr(o, 'parent', g), setattr(o, 'rotation_euler', (math.radians(90), 0, 0)), setattr(o, 'location', (x, -z, y)), o)[3]
    body = P.piece(R, [[rounded(W, H, .125)]], 1, .070, R.paint('#D9D2CC', .26, metal=1), .022); lay(body, -.035); scr = P.piece(R, [[rounded(W - .045, H - .045, .105)]], 1, .004, R.paint('#2A0D10', .30, coat=.15, Emission_Color=(.10, .018, .016, 1), Emission_Strength=1.0), .002); lay(scr, .0355)
    lay(P.piece(R, [[rounded(.17, .030, .0149)]], 1, .003, R.paint('#050304', .3), .001), .040, 0, H / 2 - .075); glow = lambda c, e, q: R.paint(c, .6, Emission_Color=(*e, 1), Emission_Strength=q)
    wh = glow('#FFF6EC', (1, .93, .86), .85); dim = glow('#C9A79C', (.60, .42, .38), .5); org = glow('#F4512C', (1, .13, .035), .80); crm = glow('#F3E2D0', (1, .80, .64), .55); ink = glow('#3A1210', (.03, .006, .006), .3)

    def words(t, x, y, k, m, f=F1): o = R.text(t, (0, 0, 0), k, m, font=f, depth=.0006, center=False); o.parent = g; o.location = (x, -.0455, y); return o
    top = [words('Гэр бүл', -.11, H / 2 - .180, .070, wh), lay(P.piece(R, [[rounded(.105, .105, .0524)]], 1, .003, org, .001), .040, -.20, H / 2 - .157), lay(P.piece(R, [[[(-.33, -.0012), (.33, -.0012), (.33, .0012), (-.33, .0012)]]], 1, .001, dim, .0001), .040, 0, H / 2 - .245)]
    one = [lay(P.piece(R, [[rounded(.62, .285, .070)]], 1, .004, org, .0015), .040, .025, .235), words('Би зүгээр.', -.245, .262, .076, wh), words('Талбай дээр байна.', -.245, .160, .0545, wh, F2)]
    two = [lay(P.piece(R, [[rounded(.46, .165, .070)]], 1, .004, crm, .0015), .040, -.105, -.035), words('За, очлоо.', -.290, -.056, .066, ink)]
    lay(P.piece(R, [[rounded(.62, .105, .0520)]], 1, .003, glow('#4A2422', (.16, .05, .045), .6), .001), .040, 0, -H / 2 + .125); words('Мессеж бичих', -.265, -H / 2 + .109, .046, dim, F2)
    g.rotation_euler = (math.radians(-7), 0, math.radians(-15)); R.cam((0, -8.4, 1.5), aim=(0, 0, .80), lens=142); return shown(one, two)


def shown(*later):
    """frame function: one more group appears in every frame"""
    def go(f):
        for i, g in enumerate(later):
            for o in g: o.hide_render = i >= f
    go(0); return go


def bracket(R):
    """a steel angle holds the cupboard to the wall"""
    studio(R, 1, (0, 0, .8)); oak = P.upright(R.skin('oak_veneer_03', tile=.9, tint='#DDA66C', bump=1.2)); steel, brass = P.bumpy(R.paint('#CFCBC6', .28, metal=1), 40, .08, .003, 3), R.paint('#C89B4A', .28, metal=1); org, dark = R.paint('#F4512C', .34, coat=.4), R.paint('#2A2022', .5); W, D, H = 1.20, .62, .92
    P.box(R, (1.72, .09, 1.80), (0, .045, .90), plaster(R), .012); P.box(R, (1.76, D + .36, .06), (0, -D / 2 - .08, -.03), P.vary(R.skin('oak_veneer_03', tile=.9, tint='#E3B27C', bump=1.2), .1), .012)
    P.box(R, (W, D, H), (0, -D / 2 - .004, H / 2), oak, .010); P.box(R, (W + .05, D + .03, .045), (0, -D / 2 - .01, H + .022), R.skin('oak_veneer_03', tile=.9, tint='#D9A066', bump=1.2), .010)
    for x in (-.5, .5): P.box(R, (W / 2 - .05, .025, H - .12), (x * (W / 2 - .01) * 1.0, -D - .012, H / 2), oak, .010); q = R.mesh('uv_sphere', brass, segments=32, ring_count=20, radius=.026); q.location = (-.07 if x < 0 else .07, -D - .045, H * .56)
    T = H + .045; bx, w, t, L = -.10, .25, .022, .52; P.box(R, (w, L, t), (bx, -L / 2 - .002, T + t / 2), steel, .004); P.box(R, (w, t, L), (bx, -t / 2 - .002, T + L / 2), steel, .004)

    def screw(at, up):
        h = R._add('screw', None, at); h.scale = (1.45,) * 3; q = R.lathe(P.crisp([(0, .012, 0), (.018, .012, 0), (.030, .008, 0), (.033, 0, 0)]), [brass], seg=64); q.parent = h
        for a in (0, 90): c = P.box(R, (.040, .006, .006), (0, 0, .0118), dark, .001, turn=a); c.parent = h
        if not up: h.rotation_euler.x = math.radians(90)
        return h
    for y in (-.19, -.39): screw((bx, y, T + t), 1)
    screw((bx, -t - .002, T + .40), 0); screw((bx, -t - .020, T + .20), 0); g = R._add('driver', None, (bx, -t - .036, T + .20)); g.scale = (1.35,) * 3; S_ = [(0, 0, 1), (.011, .004, 1), (.011, .36, 1), (.016, .37, 0), (.040, .40, 0), (.046, .46, 0), (.038, .50, 0), (.050, .56, 0), (.052, .68, 0), (.040, .74, 0), (0, .75, 0)]; q = R.lathe(P.crisp(S_), [org, steel], seg=96); q.parent = g
    g.rotation_euler = (math.radians(90), 0, 0); R.gr.location.z = -.06; R.cam((-3.6, -6.2, 2.9), aim=(.0, -.16, .68), lens=84)


def bag(R):
    """what one takes along: water, food, torch, medicine, papers"""
    studio(R, 1, (0, 0, .4)); planks(R, 2.5, 1.5, 8); fe, lt = P.wool(R, '#DB5C30'), R.skin('fabric_leather_02', .5, tint='#5A3326'); brass, steel = R.paint('#C89B4A', .28, metal=1), P.bumpy(R.paint('#D3CFCA', .24, metal=1), 40, .06, .003, 3); g = R._add('bag', None, (-.34, .22, 0)); b4 = set(bpy.data.objects); fz = R.paint('#E26A3C', .65, Sheen_Weight=.2)
    for w, d, h, at, e in ((.74, .42, .86, (0, 0, .43), .45), (.50, .17, .36, (0, -.235, .24), .5), (.76, .46, .30, (0, -.015, .80), .7), (.17, .26, .34, (-.395, -.01, .24), .55), (.17, .26, .34, (.395, -.01, .24), .55)): o = plump(R, w, d, h, fe, e, .45, 160, 90); o.location = at; P.fuzz(R, o, fz, 15000, .012, .0007, (0, 0, -.1), .8)
    for x in (-.17, .17): P.line(R, [(x, -.262, .72), (x, -.262, .60), (x, -.335, .40), (x, -.338, .22)], .016, lt); P.box(R, (.072, .018, .060), (x, -.300, .50), brass, .006); P.box(R, (.044, .024, .034), (x, -.302, .50), lt, .004)
    P.line(R, [(-.10, .05, .93), (-.085, .05, 1.02), (.085, .05, 1.02), (.10, .05, .93)], .018, lt)
    for o in list(bpy.data.objects):
        if o not in b4 and o.parent is None: o.parent = g
    g.rotation_euler.z = math.radians(-8); R.sc.cycles.transmission_bounces = R.sc.cycles.max_bounces = 20
    pr = [(0, .006, 0), (.085, 0, 0), (.108, .014, 0), (.110, .05, 0), (.104, .17, 0), (.110, .19, 0), (.110, .40, 0), (.098, .47, 0), (.046, .545, 0), (.040, .575, 0)]; o = R.lathe(P.crisp(pr + [(r - .005, z, 0) for r, z, _ in pr[:0:-1]] + [(0, .012, 0)]), [P.clear(R, '#F2FBFF', 0, 1.45)]); wa = R.lathe(P.crisp([(0, .014, 0)] + [(r - .0052, z, 0) for r, z, _ in pr[1:7]] + [(.1046, .43, 0), (0, .43, 0)]), [P.clear(R, '#CDE9F7', 0, 1.33)]); cap = R.lathe(P.crisp([(0, .625, 0), (.040, .625, 0), (.046, .618, 0), (.046, .575, 0), (.040, .572, 0)]), [R.paint('#33506B', .35, coat=.3)]); lb = R.lathe([(.1125, .215, 0), (.1125, .375, 0)], [R.paint('#F6ECDD', .6)])
    for q in (o, wa, cap, lb): q.location = (.34, .30, 0)
    for x, y, z, c in ((.64, .14, 0, '#E9B45A'), (.66, .12, .172, '#C9472B')):
        prof = [(0, .004, 1), (.098, .004, 1), (.106, 0, 1), (.110, .006, 1), (.108, .016, 0)] + [(.1062 + .0016 * math.cos(i * 1.6), .016 + .136 * i / 40, 0) for i in range(41)] + [(.108, .154, 1), (.110, .164, 1), (.106, .170, 1), (.098, .164, 1), (.06, .164, 1), (.055, .162, 1), (0, .162, 1)]; R.lathe(prof, [R.paint(c, .55), steel]).location = (x, y, z)
    k = R._add('kit', None, (.30, -.34, 0)); gr = R.paint('#3F7D5A', .45, coat=.2); wh = R.paint('#FBF6EC', .5)
    for q in (P.box(R, (.44, .17, .29), (0, 0, .145), gr, .03), P.box(R, (.446, .176, .012), (0, 0, .195), R.paint('#2C5B41', .5), .002), P.box(R, (.13, .012, .042), (0, -.086, .115), wh, .004), P.box(R, (.042, .0135, .13), (0, -.086, .115), wh, .004), P.line(R, [(-.08, 0, .285), (-.07, 0, .335), (.07, 0, .335), (.08, 0, .285)], .013, wh)): q.parent = k
    k.rotation_euler.z = math.radians(-14); R.obj('small_plastic_torch', size=.44, turn=24, at=(.86, -.34)); d = R._add('docs', None, (-.52, -.46, 0)); pp = R.paint('#FBF3E4', .85)
    for i in range(5): q = P.box(R, (.40, .28, .004), (.004 * i, .003 * (i % 2), .005 + i * .0046), pp, .0006, turn=(i % 3 - 1) * 1.6); q.parent = d
    for q in (P.box(R, (.25, .18, .016), (.02, -.01, .038), R.paint('#2E4A78', .6), .004, turn=-9), P.box(R, (.25, .18, .014), (.05, .03, .054), R.paint('#8C3B2A', .6), .004, turn=11)): q.parent = d
    d.rotation_euler.z = math.radians(10); R.gr.location.z = -.13; R.cam((-.7, -7.4, 3.1), aim=(.06, 0, .36), lens=90)


def mark(R, at, size=.5, c='#F4512C'):
    """a map pin that stands in the air"""
    pr = [(0, 0, 0)] + [(.5 * math.sin(a) * (.62 + .0 * a) * 1, 0, 0) for a in ()] ; r, z = .31, .69; t0 = math.asin(r / z); pts = [(0, 0, 0), (.012, .010, 0)] + [(r * math.cos(t), z + r * math.sin(t), 0) for t in [-t0 + (math.pi / 2 + t0) * i / 40 for i in range(41)]]; o = R.lathe([(max(0, a), b, 0) for a, b, _ in pts], [R.paint(c, .28, coat=.6)], seg=120); q = R.lathe(P.crisp([(0, .018, 0), (.125, .018, 0), (.135, .008, 0), (.135, 0, 0)]), [R.paint('#FFF4E8', .35, coat=.4)]); q.rotation_euler.x = math.radians(90); q.location = (0, -r + .004, z); h = R._add('mark', None, at); o.parent = q.parent = h; h.scale = (size,) * 3; return h


def tree(R, at=(0, 0), size=1):
    b4 = set(bpy.data.objects); br = P.bumpy(P.wool(R, '#7A4E34'), 20, .6, .01, 5); P.felted(R, [[(0, 0, -.02, .060), (.006, 0, .20, .042), (-.006, .004, .44, .036), (0, 0, .62, .030)], [(0, 0, .36, .026), (.12, -.02, .52, .020), (.17, -.02, .60, .016)], [(0, 0, .40, .024), (-.12, .03, .54, .020), (-.18, .03, .62, .016)]], br, .008, 3, 'trunk'); gr = P.wool(R, '#7E8F4A'); rn = random.Random(3); B = [(0, 0, .92, .24), (.20, -.04, .78, .18), (-.21, .03, .78, .185), (.03, -.13, .74, .17), (.02, .15, .78, .17), (.12, -.05, .99, .16), (-.13, -.04, 1.00, .17)]
    o = P.felted(R, [[(x - .02, y, z, r), (x + .02, y, z, r)] for x, y, z, r in B], gr, .013, 4, 'crown')
    for v in o.data.vertices: d = .026 * noise.fractal(v.co * 7, .9, 2.1, 3); v.co += v.co.normalized() * 0 + Vector((v.co.x, v.co.y, v.co.z - .85)).normalized() * d
    P.fuzz(R, o, R.paint('#93A256', .7), 26000, .024, .0010, curl=.9); return P._hold(R, 'tree', [q for q in bpy.data.objects if q not in b4 and q.parent is None], at, size, 0, 1)


def meet(R):
    """the family has agreed on one place"""
    outdoor(R); turf(R, 1.50, .26, 9, 8000); tree(R, (-.34, .24), 1.12)
    for p, x, y, t, z, c in (('stand', -.02, -.34, -58, .62, ME), ('stand', .34, -.16, -112, .60, OTHERS[0]), ('wave', .66, -.36, -104, .44, OTHERS[1]), ('stand', -.56, -.44, -48, .38, OTHERS[2])): P.figure(R, p, at=(x, y), size=z, turn=t, **c)
    mark(R, (.50, .30, .86), .62); R.ground('#7A3018').location.z = -.26; R.cam((0, -7.4, 2.5), aim=(0, 0, .46), lens=84)


def family(R):
    warm(R); rug = P.wool(R, '#EBD6B2'); q = R.lathe([(0, .022, 0), (1, .022, 0), (1.01, .010, 0), (1, 0, 0)], [rug], seg=120); q.scale = (1.35, .72, 1); g = P.felted(R, [[(1.36 * math.cos(a), .73 * math.sin(a), .014, .018, 1) for a in [2 * math.pi * i / 90 for i in range(91)]]], P.wool(R, '#D9683A'), .012, 2, 'rug'); P.fuzz(R, g, R.paint('#D9683A', .6), 9000, .02, .0008)
    for p, x, y, t, z, c in (('stand', -.50, .06, -78, 1.22, ME), ('stand', .34, .08, -100, 1.16, OTHERS[0]), ('wave', .84, -.14, -106, .78, OTHERS[1]), ('stand', -.08, -.20, -84, .64, OTHERS[2])): P.figure(R, p, at=(x, y), size=z, turn=t, z=.02, **c)
    R.ground('#7A3018'); R.cam((0, -8.4, 1.9), aim=(.10, 0, .58), lens=92)


def scene(R):
    return dict(poses=poses, room=room, door=door, window=window, lift=lift, sand=sand, mn=mn, ub=ub, fault=fault, wave=wave, city=city, seismo=seismo, calendar=calendar, blocks=blocks, lens=lens, stove=stove, bed=bed, far=far, boots=boots, plug=plug, stairs=stairs, square=square, phone=phone, bracket=bracket, bag=bag, meet=meet, family=family)[PART](R)
