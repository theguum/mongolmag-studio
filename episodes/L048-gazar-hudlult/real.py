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
    W, D, H = 3.1, 2.0, 1.86; st = KIND; fell = st == 'fell'; rn = random.Random(2)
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
    if st in ('hold', 'fell'):
        a = math.radians(-96); hx, hy = .262, .088; lx, ly = -.30 + .53, -.06 - .32                                             # the right front leg of the table; the figure is mirrored, so that no leg stands before its face
        me = P.figure(R, 'hold', at=(lx - .03 - (hx * math.cos(a) - hy * math.sin(a)), ly + .05 - (hx * math.sin(a) + hy * math.cos(a))), turn=-96, **ME); me.scale.y *= -1; hang.rotation_euler.y = -.14 if st == 'hold' else .10
    if st == 'stand': P.figure(R, 'stand', at=(-1.10, -.50), turn=-80, **ME)
    R.ground('#7A3018').location.z = -.15; R.contrast('Medium High Contrast', -.05); R.cam((-4.9, -7.4, 1.62), aim=(.06, 0, .80), lens=78)
    if st in ('drop', 'cover', 'hold', 'fell', 'stand'): R.cam((-4.9, -7.4, 1.62), aim=(-.16 if not fell else .10, 0, .66 if not fell else .68), lens=92 if not fell else 86)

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
    for i, (lo, la) in enumerate(((98.1, 49.55), (96.85, 49.29), (89.95, 46.9), (99.21, 45.15))): x, y = ll(lo, la); p = f(x, y) if i != 2 else (x * k, y * k, 0); tips.append(pin(R, p, h=.34 if i != 1 else .26, r=.040))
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


def scene(R):
    return dict(poses=poses, room=room, door=door, window=window, lift=lift, sand=sand, mn=mn, ub=ub, fault=fault)[PART](R)
