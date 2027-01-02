# real-light pictures for L047 «Монгол малгүй болбол яах вэ?» (props3d; light and surfaces: Poly Haven, CC0)
# PART=<name> bash engine/real3d.sh episodes/L047-malgui-mongol/real.py <out.png | folder --frames a-b> --size WxH --samples N
#   walk (KIND=…, --frames 0-5, 600x520)   five animals walking
#   bowl (--frames 0-1)   tea with milk and dried curds -> black tea, empty plate
#   loco, wagon           a wooden toy train
#   four                  four people, one of them a herder
#   balls                 ten balls of raw cashmere, four of them lit
#   sweater               a folded cashmere sweater
#   corral                an empty winter corral in the snow
#   bare (--frames 0-1)   a ger with its felt -> only the wooden frame
#   coats                 three horses: bay, dun, chestnut
#   plots                 steppe: grazed by animals | not grazed
#   land (--frames 0-3)   a round piece of steppe: 58 % bare | full of grass and sheep | grass eaten | empty
import math, os, random
import bpy
from mathutils import Vector, noise
import props3d as P
PART, KIND = os.environ.get('PART', 'bowl'), os.environ.get('KIND', 'sheep')


def warm(R, k=1):
    R.light('wooden_studio_15', power=.75 * k, turn=60, tint='#FFF3E8')
    R.soft((-3.4, -3.0, 3.6), size=2.6, power=300 * k, color='#FFF1E0', aim=(0, 0, .4))
    R.soft((3.4, 2.2, 2.6), size=1.6, power=190 * k, color='#FFB98A', aim=(0, 0, .5))


def states(groups):
    """frame function: frame i shows only the things in groups[i]"""
    def go(f):
        for i, g in enumerate(groups):
            for o in g: o.hide_render = not any(o is x for x in groups[f])
    go(0)
    return go


def walk(R):
    warm(R); h = [P.beast(R, KIND, at=(-.02, 0), size=1, turn=-10, step=f / 12) for f in range(12)]
    R.ground('#7A3018'); R.cam((0, -6.4, 1.5), aim=(.02, 0, .50 if KIND != 'camel' else .56), lens=132 if KIND in ('sheep', 'goat') else 116)
    return P.flip(h)


def bowl(R):
    R.light('wooden_studio_15', power=.9, turn=60, tint='#FFF3E8'); R.soft((-2.4, -1.6, 2.6), size=1.8, power=120, color='#FFF1E0', aim=(0, 0, .2)); R.soft((2.6, 1.8, 1.8), size=1.2, power=70, color='#FFB98A', aim=(0, 0, .2), shine=False)
    R.floor(mat=R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'), size=300)
    wood = P.bumpy(R.skin('oak_veneer_03', tile=.7, tint='#C98F55', bump=1.4), 20, .1, .004, 3); rim = R.paint('#DADBDD', .22, metal=1)
    # a wooden bowl with a silver lining, as on every table
    prof = P.crisp([(0, .05, 0), (.15, .05, 0), (.17, .0, 0), (.20, .0, 0), (.205, .045, 0), (.30, .09, 0), (.395, .18, 0), (.445, .30, 0), (.46, .385, 1), (.455, .40, 1), (.436, .398, 1), (.425, .30, 1), (.375, .195, 1), (.28, .11, 1), (.0, .075, 1)])
    R.lathe(prof, [wood, rim])
    def tea(color, sub, rough):
        o = R.lathe([(0, .30, 0), (.20, .30, 0), (.38, .302, 0), (.4215, .309, 0)], [R.paint(color, rough, coat=.35, Subsurface_Weight=sub, Subsurface_Scale=.03)]); return o
    milk, black = tea('#C98E5C', .5, .16), tea('#3A1206', 0, .05)
    # the plate beside it and dried curds (aaruul)
    pl = R.lathe(P.crisp([(0, .02, 0), (.30, .02, 0), (.31, 0, 0), (.34, 0, 0), (.36, .02, 0), (.50, .065, 0), (.52, .078, 0), (.51, .086, 0), (.36, .045, 0), (0, .04, 0)]), [wood]); pl.location = (.98, .16, 0)
    rn = random.Random(3); cream = P.bumpy(R.paint('#EFDCB4', .75, Subsurface_Weight=.25, Subsurface_Scale=.03), 30, .6, .014, 6); cur = []

    def curd(at, seed):                                                    # pressed by hand: three finger marks, rough edges
        n, m = 40, 26; V, F = [], []
        for s in (1, -1):
            for j in range(m + 1):
                for i in range(n + 1):
                    u, v = i / n * 2 - 1, j / m * 2 - 1; e = max(0, (1 - abs(u) ** 6) * (1 - abs(v) ** 6)) ** .45; w = 1 + .16 * noise.noise(Vector((u * 1.6 + seed, v * 1.6, seed)))
                    V.append((u * .108 * w, v * .066 * w, s * e * (.032 - (.012 * max(0, math.cos(u * 7.2)) ** 2 if s > 0 else 0)) + .006 * noise.noise(Vector((u * 4, v * 4 + seed, s)))))
        N = (n + 1) * (m + 1)
        for s in (0, 1):
            for j in range(m):
                for i in range(n): a = s * N + j * (n + 1) + i; f = (a, a + 1, a + n + 2, a + n + 1); F.append(f if s == 0 else f[::-1])
        o = R.grid('curd', V, F, mat=[cream]); o.location = at; o.rotation_euler = (rn.uniform(-.2, .2), rn.uniform(-.2, .2), rn.uniform(0, 6.3)); cur.append(o)
    for i in range(12): r, a = (.0 if i == 0 else .155 if i < 5 else .305), i * 1.57 * (1 if i < 5 else .57); curd((.98 + r * math.cos(a), .16 + r * math.sin(a), .085 + .012 * (i % 3)), i * 3.7)
    for i in range(6): a = i * 1.05 + .3; curd((.98 + .135 * math.cos(a), .16 + .135 * math.sin(a), .148 + .01 * (i % 2)), 50 + i * 2.3)
    curd((.99, .15, .215), 90)
    R.contrast('Medium High Contrast', -.05); R.cam((.50, -3.9, 2.05), aim=(.54, .05, .14), lens=72)
    return states([[milk] + cur, [black]])


def train(R):
    R.light('wooden_studio_15', power=.85, turn=60, tint='#FFF3E8'); R.soft((-2.6, -3.2, 3.0), size=2.2, power=210, color='#FFF1E0', aim=(0, 0, .3)); R.soft((3, 2, 2.2), size=1.4, power=120, color='#FFB98A', aim=(0, 0, .3))
    oak = R.skin('oak_veneer_03', tile=.9, tint='#E8BF86', bump=1.4); wal = R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'); red = R.paint('#D9482A', .38, coat=.25); brass = P.bumpy(R.paint('#B88A3E', .36, metal=1), 30, .12, .004, 3); cream = R.paint('#F0E0C4', .5, coat=.1)

    def wheel(x, r=.15):
        for s in (-1, 1):
            o = R.lathe(P.crisp([(0, -.045, 0), (r * .9, -.045, 0), (r, -.03, 0), (r, .03, 0), (r * .9, .045, 0), (r * .45, .045, 0), (r * .42, .06, 1), (0, .06, 1)]), [wal, brass], seg=96); o.rotation_euler = (math.radians(90 * (1 if s < 0 else -1)), 0, 0); o.location = (x, s * .30, r)
    P.box(R, (1.42, .50, .10), (0, 0, .20), wal, .03)
    if PART == 'wagon':
        P.box(R, (1.30, .56, .62), (0, 0, .57), oak, .045); P.box(R, (1.38, .64, .07), (0, 0, .905), red, .03)
        P.box(R, (.44, .02, .44), (0, -.285, .56), red, .02); P.box(R, (.05, .03, .16), (.13, -.30, .56), brass, .01)      # the door
        for x in (-.44, .44): P.box(R, (.05, .02, .52), (x, -.285, .57), wal, .01)
        for x in (-.44, .44): wheel(x)
        for x in (-.76, .76): P.line(R, [(x - .05, 0, .2), (x + .05, 0, .2)], .022, brass)
    else:
        b = R.lathe(P.crisp([(0, 0, 0), (.25, 0, 0), (.27, .02, 0), (.27, .84, 0), (.25, .87, 1), (.06, .88, 1), (0, .88, 1)]), [red, brass]); b.rotation_euler = (0, math.radians(-90), 0); b.location = (.20, 0, .53)
        P.box(R, (.50, .56, .74), (.44, 0, .62), oak, .045); P.box(R, (.60, .66, .07), (.44, 0, 1.02), red, .03)
        for y in (-.285,): P.box(R, (.24, .02, .24), (.44, y, .78), R.paint('#2A1712', .3, coat=.3), .02)
        for x, r, h in ((-.44, .085, .30), (-.14, .06, .14)):
            c = R.lathe(P.crisp([(0, 0, 0), (r * .7, 0, 0), (r * .7, h * .6, 0), (r, h, 1), (r * .8, h, 1), (r * .5, h * .6, 1), (0, h * .55, 1)]), [wal, brass]); c.location = (x, 0, .76)
        for x in (-.44, .0): wheel(x)
        wheel(.46, .20); P.line(R, [(.70, 0, .2), (.81, 0, .2)], .022, brass)
    R.ground('#7A3018'); R.contrast('Medium High Contrast', -.05); R.cam((0, -6.4, 1.35), aim=(0, 0, .52), lens=118)


def four(R):
    warm(R); D = [('#5E6470', '#8A8F99'), ('#E4642F', '#F2C14E'), ('#6B6058', '#9A8F84'), ('#566268', '#8B969B')]
    for i, (d, s) in enumerate(D): P.person(R, at=((i - 1.5) * .92, -.10 + .05 * (i % 2)), size=1.36 + .05 * (i * 3 % 4 == 3), turn=-90 - (i - 1.5) * 5, deel=d, sash=s)
    P.line(R, [(-.80, -.34, .02), (-.755, -.28, .9), (-.69, -.22, 1.78)], .016, R.skin('oak_veneer_03', tile=.7, tint='#D9AE78'))                          # the herder's pole (uurga) with its loop
    P.line(R, [(-.69 + .17 * q * (1 - q) * 4 * 1.0 + .01 * math.sin(6 * q), -.22, 1.77 - .22 * q + .05 * math.sin(math.pi * q)) for q in (i / 24 for i in range(25))], .008, R.paint('#E8D2AE', .8))
    R.ground('#7A3018'); R.cam((0, -8.4, 2.0), aim=(0, 0, .84), lens=84)


def balls(R):
    warm(R, .95); rn = random.Random(7); lit, dim = P.wool(R, '#F2DFC2'), P.wool(R, '#7C6A60')
    made = {}
    for i in range(10):
        on = i in (0, 1, 4, 5); row = 0 if i < 4 else 1 if i < 7 else 2; n = (4, 3, 2, 1)[row] if i < 9 else 1
        x = [(-1.08, 0), (-.36, 0), (.36, 0), (1.08, 0), (-.72, 1), (0, 1), (.72, 1), (-.36, 2), (.36, 2), (0, 3)][i]; z = .36 + x[1] * .60
        k = (on, i % 3)
        if k not in made:
            o = P.felted(R, [[(.05 * math.cos(a) * rn.uniform(.3, 1), .05 * math.sin(a) * rn.uniform(.3, 1), .05 * rn.uniform(-1, 1), .30 + .03 * rn.random()) for a in range(7)]], lit if on else dim, .016, 4, 'ball')
            f = P.fuzz(R, o, R.paint('#FFF0D8' if on else '#94827A', .65, Sheen_Weight=.3), 30000, .085, .0007, (0, 0, -.12), 1.3, seed=i + 2, lock=.5, fq=26); made[k] = (o, f); g = [o]
        else:
            o, f = made[k]; c = o.copy(); R.sc.collection.objects.link(c); h = f.copy(); R.sc.collection.objects.link(h); h.parent = c; o = c
        o.location = (x[0], x[1] * .05 + .06 * (i % 2), z); o.rotation_euler = (rn.uniform(-3, 3), rn.uniform(-3, 3), rn.uniform(-3, 3))
    R.ground('#7A3018'); R.cam((0, -7.6, 2.0), aim=(0, 0, 1.13), lens=61)


def sweater(R):
    """three folded cashmere sweaters, as on a shop's shelf"""
    warm(R, .9)

    def yarn(c): return P.bumpy(R.paint(c, .85, Sheen_Weight=.6, Sheen_Roughness=.4), 60, .25, .004, 3)

    def pad(w, d, h, at, col, seed, turn=0, ribs=92):                      # a folded layer: the folded front edge is round; fine ribs run from back to front
        n, m = 460, 84; V, F = [], []; mt = yarn(col)
        for j in range(m + 1):                                             # once round the section: top from the back to the front, round the fold, back underneath
            q = j / m
            if q < .44: y, z = d / 2 - d * (q / .44), h / 2
            elif q < .56: a = math.pi * (q - .44) / .12; y, z = -d / 2 - math.sin(a) * h * .5, h / 2 * math.cos(a)
            else: y, z = -d / 2 + d * ((q - .56) / .44), -h / 2
            for i in range(n + 1):
                u = i / n * 2 - 1; e = max(0, 1 - abs(u) ** 14) ** .5; r = .0055 * abs(math.sin(math.pi * ribs * i / n)) ** .7
                sag = .022 * noise.noise(Vector((u * 1.5 + seed, y * 1.6, seed))); k = e + r / (h / 2); V.append((u * w / 2 * (1 + .010 * noise.noise(Vector((y * 3, seed, 1)))), y - (r if .44 < q < .56 else 0) * math.sin(math.pi * (q - .44) / .12), z * k + sag))
        for j in range(m):
            for i in range(n): a = j * (n + 1) + i; F.append((a, a + n + 1, a + n + 2, a + 1))
        o = R.grid('pad', V, F, mat=[mt]); o.location = at; o.rotation_euler.z = math.radians(turn); P.fuzz(R, o, R.paint(col, .7, Sheen_Weight=.3), 26000, .016, .0005, (0, 0, .1), 1.2, lock=.2, seed=seed); return o

    def collar(at, col, r=.27, t=.040):                                    # a ribbed neck
        n, m = 340, 18; V = []
        for i in range(n):
            a = 2 * math.pi * i / n; w = .007 * abs(math.sin(a * 44)) ** .7
            for j in range(m): b = 2 * math.pi * j / m; q = t * 1.25 * math.cos(b); V.append(((r + q * .8 + w * math.cos(b)) * math.cos(a) * 1.18, (r + q * .8 + w * math.cos(b)) * math.sin(a) * .62, (t + w) * math.sin(b) * .8 + .020 * math.sin(a)))
        o = R.grid('collar', V, [(i * m + j, ((i + 1) % n) * m + j, ((i + 1) % n) * m + (j + 1) % m, i * m + (j + 1) % m) for i in range(n) for j in range(m)], mat=[yarn(col)]); o.location = at; return o
    z = 0
    for k, (c, t) in enumerate((('#8C7F76', 1.5), ('#B98D5E', -2), ('#EBD6B2', 1))):
        for l in range(2): pad(1.78 - .03 * l, 1.16, .125, (0, .02 * k, z + .065), c, k * 3 + l + 1, t + l * .8); z += .122
    for s in (-1, 1): q = pad(.44, .94, .070, (s * .60, .06, z + .034), '#EBD6B2', 11 + s, -s * 7, 24)                                                          # the sleeves lie on top
    collar((0, .37, z + .030), '#E6CFA8', .205, .026); dark = R.lathe([(0, 0, 0), (.172, 0, 0)], [R.paint('#7D684A', .95)], seg=64); dark.scale = (1.18, .62, 1); dark.location = (0, .37, z + .016); P.box(R, (.10, .012, .045), (0, .455, z + .030), R.paint('#F4512C', .7), .004)
    R.ground('#7A3018'); R.cam((.0, -5.4, 3.1), aim=(0, .02, .36), lens=78)


def corral(R):
    R.light('snow_field' if os.path.isdir(os.path.join(os.path.dirname(P.__file__), 'assets/polyhaven/snow_field')) else 'plains_sunset', power=.55, turn=210, tint='#9DBBF2'); R.sun(turn=-62, height=14, power=3.2, color='#FFC79A', soft=2); R.soft((-3, -6, 4), size=3, power=120, color='#CFE0FF', aim=(0, 0, 0), shine=False)
    sn = P.bumpy(P.bumpy(R.paint('#EEF4FA', .7, Subsurface_Weight=.2, Subsurface_Scale=.04), 30, .4, .015, 8), 150, .5, .006, 3); wood = P.vary(P.bumpy(R.skin('oak_veneer_03', tile=.7, tint='#8A6A50', bump=1.8), 40, .5, .01, 4), .2); rn = random.Random(4)
    hgt = lambda x, y: .07 * noise.fractal(Vector((x * .7, y * .7, 3)), .9, 2.1, 4) + .16 * math.exp(-((math.hypot(x, y * 1.15) - 1.62) / .16) ** 2) * (1 if y > -.9 else .5)
    n = 260; L = 9.0; V = [((i / n - .5) * L, (j / n - .5) * L, 0) for j in range(n + 1) for i in range(n + 1)]; V = [(x, y, hgt(x, y) - 1.1 * max(0, math.hypot(x / 3.9, y / 2.7) - 1) ** 1.3) for x, y, _ in V]
    R.grid('snow', V, [(a, a + 1, a + n + 2, a + n + 1) for j in range(n) for a in (j * (n + 1) + i for i in range(n))], mat=[sn])
    K = 22; post = []
    for i in range(K + 1):
        a = math.radians(-62 + 304 * i / K); x, y = 1.62 * math.cos(a), 1.42 * math.sin(a); h = .78 * rn.uniform(.92, 1.1); z = hgt(x, y); post.append((x, y, z)); p = P.line(R, [(x, y, z - .15), (x + rn.uniform(-.03, .03), y + rn.uniform(-.03, .03), z + h)], .038, wood)
        cap = R.mesh('uv_sphere', sn, segments=20, ring_count=12, radius=.052); cap.location = (x, y, z + h + .004); cap.scale.z = .6
    for lv in (.24, .46, .66):
        for i in range(K):
            (x, y, z), (u, v, w) = post[i], post[i + 1]; dz = rn.uniform(-.03, .03)
            if (i * 7 + int(lv * 100)) % 17 == 3: continue                                                                                                      # a rail is missing here and there
            P.line(R, [(x, y, z + lv + dz), ((x + u) / 2, (y + v) / 2, (z + w) / 2 + lv), (u, v, w + lv - dz)], .021, wood)
            P.line(R, [(x, y, z + lv + dz + .020), ((x + u) / 2, (y + v) / 2, (z + w) / 2 + lv + .021), (u, v, w + lv - dz + .020)], .015, sn)                  # snow lies on the rails
    x, y, z = post[0]; g = [(x, y, z + .1), (x + .10, y - .62, z + .05)]                                                                                         # the gate stands open
    for lv in (.20, .42, .62): P.line(R, [(x, y, z + lv), (x + .52, y - .60, z + lv - .03)], .021, wood)
    P.line(R, [(x + .52, y - .60, z + .05), (x + .52, y - .60, z + .70)], .030, wood); P.line(R, [(x, y, z + .18), (x + .52, y - .60, z + .58)], .018, wood)
    R.contrast('High Contrast', -.15); R.cam((-.5, -8.2, 3.2), aim=(.05, 0, .86), lens=52)


def bare(R):
    """the same ger twice: with its felt | the felt is gone, only the wooden frame stands"""
    warm(R); g = P.ger(R, size=3.3, turn=0); s = g.scale.x; wood = P.vary(R.skin('oak_veneer_03', tile=.7, tint='#D99A62', bump=1.2), .15); red = R.paint('#D9482A', .38, coat=.25)
    def kids(o): return [o] + [c for k in o.children for c in kids(k)]
    full = kids(g); num = lambda o: int((o.name.split('.') + ['0'])[1]); felt = [o for o in full if o.name.split('.')[0] in ('wall', 'roof') or (o.name.startswith('line') and num(o) <= 15)]
    W, H, TOP, CR = 2.97 * s, 1.56 * s, 2.62 * s, .74 * s; before = set(bpy.data.objects); n = 56; gap = math.radians(10.8); span = 2 * math.pi - 2 * gap; a1 = -math.pi / 2 + gap
    for d in (1, -1):                                                                                                                                              # the lattice wall: laths that cross
        for i in range(-10, n + 10):
            a0 = a1 + span * i / n; pts = [((W + d * .010) * math.cos(a0 + d * .56 * q), (W + d * .010) * math.sin(a0 + d * .56 * q), .02 + H * q) for q in (k / 16 for k in range(17)) if a1 - .001 <= a0 + d * .56 * q <= a1 + span + .001]
            if len(pts) > 1: P.line(R, pts, .0115, wood)
    for i in range(64):                                                                                                                                            # the roof poles
        a = 2 * math.pi * (i + .5) / 64; P.line(R, [(W * math.cos(a), W * math.sin(a), H), (CR * math.cos(a), CR * math.sin(a), TOP - .03 * s)], .0125, red)
    P.line(R, [(1.008 * W * math.cos(a), 1.008 * W * math.sin(a), H * .97) for a in [a1 + span * i / 90 for i in range(91)]], .012, P.bumpy(R.paint('#D8C3A0', .9), 90, .6, .01, 2))      # the band that holds the wall together
    for q in (-1, 1): P.line(R, [(q * .40, 0, 0), (q * .40, 0, TOP - .05 * s)], .028, red)                                                                       # the two columns
    frame = [o for o in bpy.data.objects if o not in before]
    R.ground('#7A3018'); R.cam((0, -8.8, 1.9), aim=(0, 0, .66), lens=76)
    return states([full, [o for o in full if not any(o is f for f in felt)] + frame])


def coats(R):
    warm(R); C = [('#5C2C16', '#17100E'), ('#D9B273', '#3A2A1C'), ('#A34E22', '#B8642E')]                                                                     # bay, dun, chestnut
    for i, (c, d) in enumerate(C): P.beast(R, 'horse', at=((i - 1) * 1.66 - .06, .0 if i != 1 else .22), size=1.28, turn=-22, coat=c, dark=d)
    R.ground('#7A3018'); R.cam((0, -8.2, 1.9), aim=(.04, 0, .60), lens=52)


def turf(R, W, D, H, seed=1):
    """a block cut out of the steppe: earth at the sides"""
    so = P.bumpy(R.paint('#5A3A26', .95), 14, .9, .03, 8); top = R.skin('dry_ground_01', tile=1.6, tint='#C9A878', bump=1.4); b = P.box(R, (W, D, H), (0, 0, -H / 2), so, .03); n = 120
    V = [((i / n - .5) * W, (j / n - .5) * D, .02 * noise.fractal(Vector((i / n * 4 + seed, j / n * 4, 2)), .9, 2.1, 4) + .008) for j in range(n + 1) for i in range(n + 1)]
    R.grid('top', V, [(a, a + 1, a + n + 2, a + n + 1) for j in range(n) for a in (j * (n + 1) + i for i in range(n))], uv=[(x * .6, y * .6) for x, y, _ in V], mat=[top]); return b


def plots(R):
    R.light('plains_sunset', power=.9, turn=210, tint='#FFEBD2'); R.sun(turn=-55, height=26, power=3.6, color='#FFD9A8', soft=3); R.soft((-2.5, -5, 4), size=3, power=90, color='#FFF1E0', aim=(0, 0, 0), shine=False)
    G = ('#8FA34F', '#6F8A3A', '#B7B765', '#A99A55')
    for s in (-1, 1):
        x0 = s * .93; ob = set(bpy.data.objects); turf(R, 1.70, 1.25, .30, 3 + s)
        if s < 0: P.grass(R, 2600, lambda r: (r.uniform(-.83, .83), r.uniform(-.60, .60), 0) if r.random() < .9 else None, h=(.03, .085), colors=('#B7A263', '#9C8A4E', '#A9A45A'), seed=2)
        else:
            P.grass(R, 9500, lambda r: (r.uniform(-.83, .83), r.uniform(-.60, .60), 0), h=(.22, .46), colors=G, seed=3); P.grass(R, 5200, lambda r: (r.uniform(-.83, .83), r.uniform(-.60, .60), 0), h=(.10, .24), colors=G, seed=4)
            rn = random.Random(5)
            for i in range(46):                                                                                                                                     # steppe flowers
                x, y, h = rn.uniform(-.80, .80), rn.uniform(-.58, .58), rn.uniform(.26, .50); c = ('#F4A52C', '#F2E3EC', '#9A6BD0', '#F15A3A')[i % 4]; P.line(R, [(x, y, 0), (x + .01, y, h * .6), (x + rn.uniform(-.03, .03), y, h)], .0032, R.paint('#6F8A3A', .7))
                q = R.mesh('uv_sphere', R.paint(c, .55, Sheen_Weight=.3), segments=14, ring_count=9, radius=.024); q.location = (x, y, h); q.scale.z = .6
        for o in bpy.data.objects:
            if o not in ob and o.parent is None: o.location.x += x0
    R.ground('#7A3018').location.z = -.30; R.contrast('Medium High Contrast', -.05); R.cam((0, -7.2, 2.5), aim=(0, 0, .06), lens=66)


def land(R):
    R.light('plains_sunset', power=.9, turn=210, tint='#FFEBD2'); R.sun(turn=-55, height=28, power=3.6, color='#FFD9A8', soft=3); R.soft((-2.5, -5, 4), size=3, power=100, color='#FFF1E0', aim=(0, 0, 0), shine=False)
    so = P.bumpy(R.paint('#5A3A26', .95), 14, .9, .03, 8); dry = R.skin('dry_ground_01', tile=1.5, tint='#D2AE7C', bump=1.6); Rr = 1.5; n = 150; V, F = [(0, 0, .01)], []
    R.lathe([(0, -.30, 0), (Rr * .97, -.30, 0), (Rr, -.27, 0), (Rr * 1.004, -.03, 0), (Rr * .985, .0, 0), (0, .0, 0)], [so], seg=200)
    for j in range(1, 50):
        for i in range(n): a = 2 * math.pi * i / n; r = Rr * .99 * j / 49; x, y = r * math.cos(a), r * math.sin(a); V.append((x, y, .014 + .02 * noise.fractal(Vector((x * 2.2, y * 2.2, 5)), .9, 2.1, 4) * (1 - (j / 49) ** 8)))
    F = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)] + [(1 + j * n + i, 1 + (j + 1) * n + i, 1 + (j + 1) * n + (i + 1) % n, 1 + j * n + (i + 1) % n) for j in range(48) for i in range(n)]
    R.grid('dry', V, F, uv=[(x * .6, y * .6) for x, y, _ in V], mat=[dry]); G = ('#8FA34F', '#6F8A3A', '#B7B765', '#7E9A45')

    def spot(a0, a1):
        def f(r):
            q, a = Rr * .975 * math.sqrt(r.random()), r.uniform(a0, a1); return (q * math.cos(a), q * math.sin(a), 0)
        return f
    t0 = math.radians(90); part = P.grass(R, 9000, spot(t0 - 2 * math.pi * .42, t0), h=(.08, .20), colors=G, seed=6); allg = P.grass(R, 17000, spot(0, 2 * math.pi), h=(.08, .20), colors=G, seed=7); stub = P.grass(R, 2200, spot(0, 2 * math.pi), h=(.015, .035), colors=('#B7A263', '#9C8A4E'), seed=8)
    rn = random.Random(9); S = []
    for i in range(15):
        a, r = i * 2.4, Rr * .84 * math.sqrt((i + .6) / 15); S.append(P.beast(R, ('sheep', 'goat', 'sheep')[i % 3], at=(r * math.cos(a), r * math.sin(a)), size=.46, turn=rn.uniform(0, 360), coat=('#DCCDB2', '#EFE6DA', '#E4D9C4')[i % 3], graze=(1, 0, .9)[i % 3], fine=.6))
    def kids(o): return [o] + [c for k in o.children for c in kids(k)]
    sh = [k for s in S for k in kids(s)]; L = lambda g: list(g) if isinstance(g, (list, tuple)) else [g]
    R.ground('#7A3018').location.z = -.30; R.contrast('Medium High Contrast', -.05); R.cam((0, -7.0, 4.2), aim=(0, 0, -.02), lens=74)
    few = [k for i in (2, 6, 10) for k in kids(S[i])]                       # 4: the same grass with only three animals
    return states([L(part), L(allg) + sh, L(stub) + sh, L(stub), L(allg) + few])


def scene(R):
    return dict(walk=walk, bowl=bowl, loco=train, wagon=train, four=four, balls=balls, sweater=sweater, corral=corral, bare=bare, coats=coats, plots=plots, land=land)[PART](R)
