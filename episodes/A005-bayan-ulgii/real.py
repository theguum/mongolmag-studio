# real-light pictures for A005 «Баян-Өлгий» (props3d; light and surfaces: Poly Haven, CC0; heights: USGS, Mapzen)
# PART=<name> KIND=… bash engine/real3d.sh episodes/A005-bayan-ulgii/real.py <out.png | folder --frames a-b> --size WxH --samples N
import json, math, os, random
import bpy
from mathutils import Matrix, Vector, noise
import props3d as P
PART, KIND = os.environ.get('PART', 'eagle'), os.environ.get('KIND', 'still')
HERE = os.path.dirname(os.path.abspath(__file__)); GEO = os.path.join(HERE, 'geo'); GEO48 = os.path.join(HERE, '..', 'L048-gazar-hudlult', 'geo')


def kids(o): return [o] + [c for k in o.children for c in kids(k)]


def where(R, name, pts):
    """prints where points of the scene stand in the picture (0…1 from the left / top)"""
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); print('WHERE', name, [[round(v.x, 4), round(1 - v.y, 4)] for v in (world_to_camera_view(R.sc, R.sc.camera, Vector(p)) for p in pts)], flush=True)


def warm(R, k=1, aim=(0, 0, .5)):
    R.light('wooden_studio_15', power=.66 * k, turn=60, tint='#FFF3E8'); R.soft((-2.6, -2.6, 2.9), size=2.0, power=150 * k, color='#FFF1E0', aim=aim); R.soft((2.6, 1.7, 2.1), size=1.3, power=110 * k, color='#FFB98A', aim=aim)


# ---------------------------------------------------------------- the golden eagle, felted by hand
C = dict(body='#5A3722', deep='#3A2417', wing='#8C5D36', pale='#C0915C', gold='#C48A3E', light='#E3B96F', leg='#94683F', grey='#6E5746', yel='#EAA92B', beak='#2B2729', claw='#17120F', glove='#C08C55')
MATS, PL = {}, {}


def wool(R, c):
    if c not in MATS: MATS[c] = P.wool(R, C[c])
    return MATS[c]


def hair(R, c):
    if 'h' + c not in MATS: MATS['h' + c] = R.paint(C[c], .65, Sheen_Weight=.15)
    return MATS['h' + c]


KINDS = dict(finger=('body', 'deep', 'pale'), flight=('grey', 'deep', 'pale'), great=('wing', 'pale', 'deep'), small=('wing', 'pale', 'body'), dark=('body', 'wing', 'deep'), under=('grey', 'light', 'deep'), tail=('grey', 'deep', 'pale'))


def plume(R, kind, L, w, bend=.10):
    """one felt feather along +x, its root at 0, its upper side to +z"""
    key = (kind, round(L, 2), round(w, 3), round(bend, 2)); L, w, bend = key[1:]
    if key in PL: o = bpy.data.objects.new('plume', PL[key]); R.sc.collection.objects.link(o); return o
    n, m = 24, 8; V, F, W = [], [], []; a = {'finger': .84, 'small': .52, 'dark': .55, 'great': .64}.get(kind, .74)
    def hw(t):
        h = min(1, .18 + (t / .26) ** .75) * (math.sqrt(max(0, 1 - ((t - a) / (1 - a)) ** 2)) if t > a else 1)
        return w / 2 * h * (1 if kind != 'finger' or t < .42 else .60 + .40 * .5 * (1 + math.cos(math.pi * min(1, (t - .42) / .20))))
    for side in (1, -1):
        for i in range(n + 1):
            t = i / n; h = hw(t)
            for j in range(m + 1): u = j / m * 2 - 1; V.append((L * t, h * u, -bend * L * t * t - .24 * h * u * u + .0011 * math.sin(t * 70 + abs(u) * 9) + side * .0024 * (1 - .8 * abs(u)) * (1 - .6 * t)))
    k = m + 1; N = (n + 1) * k
    for i in range(n):
        for j in range(m):
            b = i * k + j; t, u = (i + .5) / n, abs((j + .5) / m * 2 - 1)
            e = int(t > .60) if kind == 'finger' else int(t > .66) if kind in ('flight', 'tail') else int(t > .91 or (u > .8 and t > .55))
            F += [(b, b + k, b + k + 1, b + 1), (N + b + 1, N + b + k + 1, N + b + k, N + b)]; W += [e, e]
        for j in (0, m): b = i * k + j; F.append((b, N + b, N + b + k, b + k) if j else (b + k, N + b + k, N + b, b)); W.append(1)
    q0 = len(V)
    for i in range(15):
        t = i / 14 * .96
        for s in range(6): g = 6.283 * s / 6; r = .0030 * (1 - .8 * t); V.append((L * t, r * math.cos(g), -bend * L * t * t + .0030 + r * math.sin(g)))
    for i in range(14):
        for s in range(6): F.append((q0 + i * 6 + s, q0 + i * 6 + (s + 1) % 6, q0 + i * 6 + 6 + (s + 1) % 6, q0 + i * 6 + 6 + s)); W.append(2)
    o = R.grid('plume', V, F, mat=[wool(R, c) for c in KINDS[kind]], which=W); PL[key] = o.data; return o


def lay(o, p, d, n):
    """puts a feather: root at p, pointing along d, its upper side turned to n"""
    X = Vector(d).normalized(); Z = Vector(n); Z = (Z - X * Z.dot(X)).normalized(); o.matrix_world = Matrix.Translation(Vector(p)) @ Matrix((X, Z.cross(X), Z)).transposed().to_4x4(); return o


def soft(C_, n=10):
    """a smooth line through the points"""
    C_ = [Vector(c) for c in C_]; C_ = [2 * C_[0] - C_[1]] + C_ + [2 * C_[-1] - C_[-2]]; O = []
    for i in range(1, len(C_) - 2):
        a, b, c, d = C_[i - 1:i + 3]
        for k in range(n): t = k / n; O.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return O + [tuple(C_[-2])]


def head(R, hood=False):
    """the head, looks to +x; the neck joins at (-.03, 0, -.06); hood = the leather hood (томаго) that covers the eyes"""
    H = R._add('head', None); Q = []
    sk = P.felted(R, [[(-.050, 0, -.030, .078, .95), (-.030, 0, .012, .080, .92), (.022, 0, .020, .072, .88), (.064, 0, .008, .050, .82)]], wool(R, 'gold'), .0052, 4, 'skull'); Q += [sk, P.fuzz(R, sk, hair(R, 'gold'), 19000, .026, .0006, (-.80, 0, -.05), .32, lambda x, y, z: 1 - .70 * (x > .05), lock=.6, fq=70)]
    Q.append(P.fuzz(R, sk, hair(R, 'light'), 5200, .034, .0007, (-.95, 0, -.45), .25, lambda x, y, z: (x < .0) * 1., seed=4, lock=.7, fq=60)); Q.append(P.fuzz(R, sk, hair(R, 'wing'), 15000, .0095, .0005, (-.25, 0, .25), .45, lambda x, y, z: (x > .035) * 1., seed=9, lock=.5, fq=110))
    yel = P.bumpy(R.paint(C['yel'], .42, coat=.25), 90, .25, .002, 2)
    Q.append(P.felted(R, [[(.078, 0, .012, .0350, .72), (.106, 0, .011, .0325, .66), (.114, 0, .012, .0305, .64)], [(.078, 0, -.020, .0185, .82), (.108, 0, -.022, .0145, .74)]], yel, .0034, 3, 'cere'))                                                  # the yellow skin at the root of the beak
    Q.append(P.felted(R, [[(.114, 0, .012, .0300, .62), (.138, 0, .010, .0272, .58), (.160, 0, -.001, .0222, .54), (.177, 0, -.021, .0148, .5), (.184, 0, -.044, .0078, .5), (.182, 0, -.064, .0028, .5)], [(.108, 0, -.022, .0145, .66), (.140, 0, -.027, .0105, .6), (.157, 0, -.029, .0050, .6)]], R.paint(C['beak'], .28, coat=.5), .0028, 2, 'beak'))
    for s in (1, -1):
        Q.append(P.line(R, soft([(.040, .0520 * s, -.016), (.072, .0395 * s, -.0125), (.102, .0270 * s, -.0095), (.128, .0188 * s, -.0125), (.146, .0140 * s, -.0190)]), .0024, yel))                                                                                # the corner of the mouth
        n_ = R.mesh('uv_sphere', R.paint('#1A100B', .7), segments=20, ring_count=12, radius=1); n_.scale = (.0062, .0025, .0036); n_.location = (.103, .0222 * s, .0185); n_.rotation_euler = (0, .5, 0); Q.append(n_)
        if hood: continue
        br = P.felted(R, [[(-.010, .0560 * s, .046, .0120, .8), (.026, .0610 * s, .0455, .0135, .9), (.060, .0490 * s, .0370, .0110, .9), (.086, .0330 * s, .0265, .0070, .8)]], wool(R, 'wing'), .0036, 2, 'brow'); Q += [br, P.fuzz(R, br, hair(R, 'wing'), 2400, .011, .0005, (-.8, .2 * s, .1), .25, lock=.5, fq=90)]
        e = R.mesh('uv_sphere', R.paint('#C8741A', .08, coat=1), segments=48, ring_count=24, radius=.0210); e.location = (.040, .0500 * s, .0205); q = R.mesh('uv_sphere', R.paint('#0A0605', .05, coat=1), segments=48, ring_count=24, radius=.0115); q.location = (.0455, .0618 * s, .0210); Q += [e, q]
    if hood:
        import bmesh
        L = P.bumpy(P.bumpy(R.paint('#4E2616', .50, coat=.12), 40, .25, .006, 4), 240, .35, .002, 3); o = P.felted(R, [[(-.040, 0, .004, .0935, .95), (.010, 0, .016, .0885, .93), (.052, 0, .012, .0665, .88), (.090, 0, .006, .0500, .84)], [(.040, .034, .020, .036)], [(.040, -.034, .020, .036)]], L, .0045, 4, 'hood')
        m = bmesh.new(); m.from_mesh(o.data)
        for co, no in (((.074, 0, 0), (1, 0, -.35)), ((0, 0, -.046), (-.25, 0, -1))): g = m.verts[:] + m.edges[:] + m.faces[:]; bmesh.ops.bisect_plane(m, geom=g, plane_co=co, plane_no=no, clear_outer=True)
        ed = [e for e in m.edges if e.is_boundary]; V = {}; [V.setdefault(v, []).append(e) for e in ed for v in e.verts]; loop = [ed[0].verts[0]]; e = ed[0]
        while True:
            w = e.other_vert(loop[-1])
            if w is loop[0] or len(loop) > 4000: break
            loop.append(w); e = [k for k in V[w] if k is not e][0]
        rim = [tuple(v.co) for v in loop][::3]; m.to_mesh(o.data); m.free(); md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness, md.offset = .004, 0; gold = P.bumpy(R.paint('#E9B45C', .45, metal=.6), 200, .3, .002, 2); n0 = len(Q); Q += [o, P.line(R, rim, .0034, gold, closed=True)]
        Q.append(P.line(R, [(-.05, 0, .099), (0, 0, .1065), (.045, 0, .0905), (.072, 0, .066)], .0022, gold)); kn = P.felted(R, [[(-.004, 0, .106, .0125), (-.004, 0, .122, .0095), (-.004, 0, .134, .0125)]], R.paint('#D9482A', .7), .0030, 2, 'knot'); Q.append(kn)
        for i in range(9): a = 6.283 * i / 9; f = plume(R, 'small' if i % 2 else 'dark', .070, .024, .25); lay(f, (-.004, 0, .134), (math.cos(a) * .55 - .25, math.sin(a) * .55, 1), (-math.cos(a), -math.sin(a), .5)); Q.append(f)
        for s in (1, -1): Q.append(P.line(R, soft([(-.118, .020 * s, -.004), (-.150, .030 * s, -.030), (-.160, .036 * s, -.085), (-.172, .040 * s, -.150)]), .0036, L))
        for o in Q[n0:]: o['hood'] = 1
    for o in Q:
        if o.parent is None: o.parent = H
    return H


def toes(R, p, s, grip=1):
    """a yellow foot that holds on, black claws"""
    x, y, z = p; Y = []
    for dy in (-.030, .002, .034): Y.append([(x, y, z + .018, .0235), (x + .050, y + dy, z + .022, .0195), (x + .098, y + dy * 1.7, z + .004, .0165), (x + .122, y + dy * 1.9, z - .024, .0125)])
    Y.append([(x, y, z + .018, .022), (x - .045, y, z + .012, .0175), (x - .074, y, z - .016, .0125)]); o = P.felted(R, Y, R.paint(C['yel'], .55, coat=.1), .0040, 2, 'toes'); Q = [P.bumpy(o.data.materials[0], 120, .5, .003, 2) and o]
    cl = [[(x + .116, y + dy * 1.9, z - .018, .0100), (x + .140, y + dy * 1.95, z - .042, .0070), (x + .138, y + dy * 1.95, z - .066, .0025)] for dy in (-.030, .002, .034)] + [[(x - .070, y, z - .010, .0105), (x - .092, y, z - .036, .0075), (x - .086, y, z - .064, .0025)]]
    Q.append(P.felted(R, cl, R.paint(C['claw'], .22, coat=.6), .0026, 2, 'claws')); return Q


def sitting(R, look=-30, tilt=-6, hood=False):
    """the eagle at rest, upright; its feet stand at z = 0; looks to +x, the head turned by look"""
    h = R._add('eagle', None); Q = []
    b = P.felted(R, [[(-.195, 0, .135, .060, .95), (-.145, 0, .255, .122, 1.04), (-.070, 0, .400, .174, 1.06), (-.010, 0, .545, .182, 1.07), (.030, 0, .680, .148, 1.04), (.046, 0, .785, .108, 1), (.052, 0, .850, .086, .97)], [(.015, 0, .43, .158, 1), (.062, 0, .55, .146, 1), (.064, 0, .66, .118, 1)]], wool(R, 'body'), .0095, 4, 'body'); Q.append(b)
    Q.append(P.fuzz(R, b, hair(R, 'body'), 36000, .036, .0009, (-.05, 0, -.92), .32, lock=.62, fq=44)); Q.append(P.fuzz(R, b, hair(R, 'wing'), 12000, .040, .0009, (0, 0, -.95), .30, lambda x, y, z: (x > .0) * (z < .76) * 1., seed=3, lock=.75, fq=34))
    Q.append(P.fuzz(R, b, hair(R, 'gold'), 17000, .046, .0009, (-.15, 0, -.92), .28, lambda x, y, z: (z > .70) * 1., seed=5, lock=.65, fq=50)); Q.append(P.fuzz(R, b, hair(R, 'light'), 6500, .050, .0009, (-.20, 0, -.92), .25, lambda x, y, z: (z > .70) * (x < .05) * 1., seed=6, lock=.7, fq=44))
    for s in (1, -1):
        lg = P.felted(R, [[(.010, .096 * s, .330, .108, .92), (.045, .102 * s, .200, .080), (.050, .100 * s, .105, .050), (.048, .098 * s, .045, .034)]], wool(R, 'leg'), .0075, 4, 'leg'); Q += [lg, P.fuzz(R, lg, hair(R, 'leg'), 13000, .036, .0008, (.02, 0, -.95), .28, lock=.65, fq=50)]; Q += toes(R, (.050, .098 * s, .010), s)
        def S(a, b):                                                                                             # the outside of the folded wing: a = from the bend down to the tip, b = from its front edge to the back
            fx, fz, bx, bz = .140 - .10 * a - .38 * max(0, a) ** 1.6, .745 - .77 * a, -.105 - .250 * a, .800 - .815 * a; w = 2 * b - 1
            return Vector((fx + (bx - fx) * b, s * ((.232 - .02 * a - .140 * a * a) - (.030 if w < 0 else .085) * abs(w) ** 2.2 * (1 - .5 * a)), fz + (bz - fz) * b))
        def along(a, b): d = (S(min(1, a + .02), b) - S(a - .02, b)).normalized(); e = (S(a, b + .03) - S(a, b - .03)).normalized(); return d, (d.cross(e) * (1 if d.cross(e).y * s > 0 else -1)).normalized()
        wg = P.felted(R, [[(*(S(a, b) - along(a, b)[1] * r * .62), r, .75) for a, b, r in ((.04, .30, .070), (.18, .42, .088), (.36, .50, .078), (.55, .55, .050), (.72, .55, .028))], [(*(S(.05, .75) - along(.05, .75)[1] * .05), .060, .8), (*(S(.30, .80) - along(.30, .80)[1] * .05), .058, .8)]], wool(R, 'body'), .0085, 4, 'wing'); Q.append(wg)
        rows = [('finger', .47, 6, .02, .50, .47, .078), ('flight', .41, 6, .16, .92, .37, .110), ('great', .290, 6, .05, .95, .215, .118), ('great', .190, 6, .10, .92, .190, .112), ('small', .100, 6, .04, .94, .160, .104), ('small', .035, 5, .10, .88, .140, .100)]
        for k, (kind, a, n, b0, b1, L, w) in enumerate(rows):
            for i in range(n):
                v = b0 + (b1 - b0) * i / (n - 1) + .012 * math.sin(i * 5.1 + k * 2.3); d, nn = along(a, v); long = kind in ('finger', 'flight'); side = d.cross(nn) * s
                if long: d = ((Vector((-.375, s * .045, -.075)) - S(a, v)).normalized() * .65 + d * .35).normalized()
                kd = kind if long or (i + 2 * k) % 3 else 'dark'; f = plume(R, kd, L * (1 + .06 * math.sin(i * 3.7 + k)), w, .06); lay(f, S(a, v) + nn * (.004 + .0042 * k - .0012 * i * long), d + nn * ((.012 if long else .034) / L) * .35, nn + side * (.05 if long else .17)); Q.append(f)
                if not long: Q.append(P.fuzz(R, f, hair(R, 'wing' if kd != 'dark' else 'body'), 420, .020, .0007, (1.0, 0, .05), .22, seed=i + 9 * k, lock=.6, fq=70))
        cap = P.felted(R, [[(*(S(a, b) - along(a, b)[1] * r * k), r, .85) for a, b, r, k in ((.030, .16, .046, .62), (.012, .36, .058, .70), (.020, .60, .060, .72), (.050, .84, .050, .70))], [(*(S(a, b) - along(a, b)[1] * r * .55), r, .8) for a, b, r in ((.03, .25, .046), (.09, .18, .040), (.17, .10, .028))], [(*(S(.02, .45) - along(.02, .45)[1] * .050), .056, .9), (.030, .085 * s, .800, .060, 1)]], wool(R, 'wing'), .0070, 7, 'cap'); Q.append(cap)                       # the soft bend of the wing
        top = lambda x, y, z: (z > .715) * 1.; Q += [P.fuzz(R, cap, hair(R, 'wing'), 11000, .036, .0009, (-.15, 0, -.95), .30, lock=.68, fq=46, seed=7), P.fuzz(R, cap, hair(R, 'pale'), 3000, .030, .0008, (-.15, 0, -.95), .30, lock=.7, fq=40, seed=8), P.fuzz(R, cap, hair(R, 'body'), 9000, .034, .0009, (-.35, .55 * s, .05), .35, top, seed=11, lock=.66, fq=44), P.fuzz(R, cap, hair(R, 'wing'), 9000, .034, .0009, (-.35, .60 * s, .0), .35, top, seed=12, lock=.66, fq=44)]
        for i in range(6): f = plume(R, 'dark', .23 - .008 * i, .090, .06); lay(f, (-.085 - .018 * i, (.150 - .019 * i) * s, .760 - .050 * i), (-.36, .02 * s, -.93), (-.80, .58 * s, .25)); Q.append(f)                                                       # the feathers of the shoulder lie over the back
    for j in range(6):
        for i in range(4 + j % 2): y = (i - (3 + j % 2) / 2) * .062; f = plume(R, 'dark', .15, .076, .05); lay(f, (-.105 - .024 * j, y, .760 - .080 * j), (-.30, y * .5, -.95), (-.95, y * 4, .30)); Q.append(f)
    for i in range(11): k = i - 5; f = plume(R, 'tail', .40 - .008 * abs(k), .080, -.03); lay(f, (-.200 - .0025 * (5 - abs(k)), .010 * k, .190), (-.50, .045 * k, -.86), (-.86, .05 * k, .50)); Q.append(f)
    H = head(R, hood); H.matrix_world = Matrix.Translation((.070, 0, .905)) @ Matrix.Rotation(math.radians(look), 4, 'Z') @ Matrix.Rotation(math.radians(-tilt), 4, 'Y'); Q.append(H)
    for o in Q:
        if o.parent is None: o.parent = h
    return h


def arm(R, sleeve='#26324C'):
    """a strong arm in a leather glove that comes from below; the fist's upper side is at z = 0"""
    L = P.bumpy(P.bumpy(R.paint('#6C3A20', .52, coat=.12), 30, .38, .010, 5), 210, .42, .0022, 3); S = P.wool(R, sleeve); h = R._add('arm', None); A, B = Vector((.02, .00, -.105)), Vector((-.50, .00, -1.30)); q = lambda t: A.lerp(B, t)
    ch = [[(.085, 0, -.095, .088, 1.15), (.020, 0, -.105, .100, 1.15), (*q(.12), .096, 1.05), (*q(.25), .112, 1), (*q(.40), .135, 1), (*q(.52), .150, 1)]]
    for j in range(4): y = -.098 + .064 * j; ch.append([(.055, y, -.050, .040), (.130, y, -.062, .039), (.166, y, -.112, .037), (.130, y, -.165, .035), (.070, y, -.178, .033)])
    ch.append([(.000, -.125, -.110, .044), (.070, -.150, -.085, .040), (.135, -.138, -.080, .035)]); g = P.felted(R, ch, L, .0070, 3, 'glove'); Q = [g]; ax = (B - A).normalized(); up = ax.cross(Vector((0, 1, 0))).normalized(); rad = lambda t: .096 + (t - .12) / .40 * .054
    for t, r, c in ((.515, .012, '#F4E3C4'), (.475, .0045, '#E8632F'), (.455, .0045, '#E8632F')): Q.append(P.line(R, [tuple(q(t) + (Vector((0, 1, 0)) * math.cos(a) + up * math.sin(a)) * (rad(t) + .004)) for a in [6.283 * i / 72 for i in range(72)]], r, R.paint(c, .8), closed=True))          # seams and the hem of the cuff
    th = R.paint('#F0DDB8', .8)
    for j in range(4):                                                                                            # light thread on the back of the fingers and along the cuff
        y = -.098 + .064 * j; c = [(.040, y, -.0085), (.085, y, -.0135), (.128, y, -.0215), (.160, y, -.046), (.188, y, -.082), (.197, y, -.118)]
        for k in range(5): a_, b_ = Vector(c[k]), Vector(c[k + 1]); [Q.append(P.line(R, [tuple(a_.lerp(b_, u) + Vector((.001, 0, .002))), tuple(a_.lerp(b_, u + .26) + Vector((.001, 0, .002)))], .0026, th)) for u in (.06, .56)]
    s = P.felted(R, [[(*q(.50), .118, 1), (*q(.62), .128, 1), (*q(.80), .150, 1), (*q(1.0), .175, 1)]], S, .012, 4, 'sleeve'); Q.append(s)
    for o in Q: o.parent = h
    return h


def jesses(R):
    """the two soft straps at the eagle's feet"""
    m = P.bumpy(R.paint('#C2452A', .62), 120, .3, .002, 2)
    for s in (1, -1): P.line(R, [(.040 + .036 * math.cos(a), .098 * s + .036 * math.sin(a), .066) for a in [6.283 * i / 32 for i in range(32)]], .0075, m, closed=True); P.line(R, soft([(.005, .104 * s, .062), (-.045, .116 * s, .040), (-.090, .122 * s, -.020), (-.110, .118 * s, -.110), (-.100, .110 * s, -.200), (-.118, .104 * s, -.300 - .03 * s)]), .0066, m)


def eagle(R):
    """KIND still = eagle on the glove | arm = only the glove | bird = only the eagle"""
    R.light('wooden_studio_15', power=.72, turn=60, tint='#FFF3E8'); R.soft((2.3, -3.4, 2.5), size=2.4, power=205, color='#FFF0DE', aim=(0, 0, .45)); R.soft((-2.9, -1.2, 1.9), size=1.5, power=95, color='#FFD9B6', aim=(0, 0, .5)); R.soft((-1.2, 2.8, 2.6), size=1.3, power=150, color='#FFB07A', aim=(0, 0, .6)); t = -24
    b = sitting(R, look=-12, hood=KIND == 'hood'); a = arm(R); before = set(bpy.data.objects); jesses(R); j = R._add('j', None); [setattr(o, 'parent', j) for o in set(bpy.data.objects) - before if o is not j]
    for o in (b, a, j): o.rotation_euler.z = math.radians(t)
    for o in {'arm': kids(b) + kids(j), 'bird': kids(a)}.get(KIND, []): o.hide_render = True
    R.contrast('Medium High Contrast', -.05); R.cam((0, -6.2, 1.35), aim=(-.03, 0, .27), lens=114); where(R, 'eagle', [(0, 0, 0), (0, 0, .97)])


# ---------------------------------------------------------------- … and in the air
def flying(R, ph=None, glide=.35):
    """the eagle with its wings open; ph = 0…1 one beat of the wings, None = it glides"""
    h = R._add('flyer', None); Q = []; w = 2 * math.pi * (ph or 0)
    a1, a2, a3, pull = (math.radians(20), math.radians(9), math.radians(-1), 0) if ph is None else (math.radians(16 + 36 * math.sin(w)), math.radians(8 + 34 * math.sin(w - .55)), math.radians(-2 + 42 * math.sin(w - 1.15)), .30 * max(0, math.cos(w - .35)))
    b = P.felted(R, [[(-.330, 0, .000, .070, .95), (-.180, 0, -.010, .125, 1), (.020, 0, -.008, .148, 1), (.190, 0, .015, .122, .95), (.300, 0, .040, .092, .92), (.370, 0, .052, .080, .92)]], wool(R, 'body'), .0090, 4, 'body'); Q += [b, P.fuzz(R, b, hair(R, 'body'), 30000, .034, .0009, (-.92, 0, 0), .32, lock=.62, fq=44), P.fuzz(R, b, hair(R, 'wing'), 10000, .038, .0009, (-.95, 0, 0), .30, lambda x, y, z: (z < .02) * (x < .28) * 1., seed=3, lock=.75, fq=34), P.fuzz(R, b, hair(R, 'gold'), 15000, .044, .0009, (-.95, 0, -.05), .28, lambda x, y, z: (x > .24) * 1., seed=5, lock=.65, fq=50), P.fuzz(R, b, hair(R, 'light'), 5000, .048, .0009, (-.95, 0, 0), .25, lambda x, y, z: (x > .26) * (z > .06) * 1., seed=6, lock=.7, fq=44)]
    back = Vector((-1, 0, 0))
    for s in (1, -1):
        u = lambda a, x: Vector((x, s * math.cos(a), math.sin(a))).normalized(); S = Vector((.135, .100 * s, .055)); d1, d2, d3 = u(a1, -.42), u(a2, .44 - pull), u(a3, -.26 - pull * 1.4); E = S + d1 * .25; W = E + d2 * .35; T = W + d3 * .24; up = lambda d: (s * d.cross(back)).normalized()
        am = P.felted(R, [[(*S, .070, .9), (*E, .050, .9), (*W, .036, .9), (*T, .016, .9)]], wool(R, 'wing'), .0070, 3, 'arm'); Q += [am, P.fuzz(R, am, hair(R, 'wing'), 12000, .034, .0009, (-.85, 0, .1), .32, lock=.65, fq=50), P.fuzz(R, am, hair(R, 'body'), 6000, .034, .0009, (-.70, 0, .25), .35, seed=5, lock=.7, fq=40)]
        def at(t):                                                                                               # a place along the arm: 0 = shoulder, 1 = elbow, 2 = wrist, 3 = tip
            p, q, d = ((S, E, d1), (E, W, d2), (W, T, d3))[min(2, int(t))]; return p.lerp(q, t - min(2, int(t))), d
        n_ = lambda t: (up(d1) * max(0, 1 - t / 1.2) + up(d2) * max(0, 1 - abs(t - 1.5) / 1.1) + up(d3) * max(0, min(1, t - 1.6))).normalized()
        for i in range(10):                                                                                      # the long fingers of the hand
            t = i / 9; p, d = at(2 + .96 * t); g = math.radians(14 + 72 * t ** .92); v = back * math.cos(g) + d3 * math.sin(g); nn = n_(2 + t); f = plume(R, 'finger', .40 + .16 * math.sin(math.pi * (.22 + .58 * t)), .084, -.06 - .10 * glide * t); lay(f, p - nn * (.002 * i), v, nn); Q.append(f)
        for i in range(11): t = i / 10; p, d = at(1.02 + .96 * t); nn = n_(1 + t); f = plume(R, 'flight', .33 + .035 * t, .078, .03); lay(f, p - nn * (.0015 * (i % 2)), back + d * (.02 + .22 * t), nn); Q.append(f)
        for i in range(5): t = i / 4; p, d = at(.10 + .85 * t); nn = n_(t); f = plume(R, 'flight', .27 + .05 * t, .086, .03); lay(f, p, back + d * .04, nn); Q.append(f)
        for kind, n, t0, t1, L, wd, o_ in (('great', 15, .10, 2.05, .185, .066, .013), ('small', 17, .08, 2.10, .125, .056, .022), ('small', 19, .05, 2.15, .078, .046, .030)):
            for i in range(n): t = t0 + (t1 - t0) * i / (n - 1); p, d = at(t); nn = n_(t); f = plume(R, kind, L, wd, .05); lay(f, p + nn * (o_ + .0012 * (i % 2)) + back * -.004, back + d * (.04 + .08 * max(0, t - 1)), nn); Q.append(f)
        for i in range(7): t = i / 6; p, d = at(2.05 + .85 * t); g = math.radians(14 + 66 * t); nn = n_(2 + t); f = plume(R, 'dark', .20 - .02 * t, .050, -.02); lay(f, p + nn * .010, back * math.cos(g) + d3 * math.sin(g), nn); Q.append(f)
        for i in range(14): t = .10 + 1.95 * i / 13; p, d = at(t); nn = n_(t); f = plume(R, 'under', .17, .064, -.03); lay(f, p - nn * .016, back + d * .06, -nn); Q.append(f)
        lg = P.felted(R, [[(-.060, .062 * s, -.085, .052), (-.165, .060 * s, -.105, .034), (-.235, .058 * s, -.100, .022)]], wool(R, 'leg'), .0070, 3, 'leg'); Q += [lg, P.fuzz(R, lg, hair(R, 'leg'), 3600, .026, .0008, (-.9, 0, -.1), .28, lock=.6)]
        Q.append(P.felted(R, [[(-.240, (.058 + dy) * s, -.100, .017), (-.285, (.058 + 1.7 * dy) * s, -.112, .013), (-.305, (.058 + 1.5 * dy) * s, -.135, .007)] for dy in (-.018, 0, .018)], R.paint(C['yel'], .55), .0042, 2, 'foot'))
    for i in range(12): k = i - 5.5; g = math.radians(k * 5.6); f = plume(R, 'tail', .40 - .006 * abs(k), .082, .02); lay(f, (-.325, .011 * k, .012 - .0016 * abs(k)), (-math.cos(g), math.sin(g), .02), (0, 0, 1)); Q.append(f)
    H = head(R); H.matrix_world = Matrix.Translation((.430, 0, .078)) @ Matrix.Rotation(math.radians(-16), 4, 'Z') @ Matrix.Rotation(math.radians(10), 4, 'Y'); Q.append(H)
    for o in Q:
        if o.parent is None: o.parent = h
    return h


def pose(h, turn, pitch, bank, at=(0, 0, 0), size=1): h.matrix_world = Matrix.Translation(at) @ Matrix.Rotation(math.radians(turn), 4, 'Z') @ Matrix.Rotation(math.radians(-pitch), 4, 'Y') @ Matrix.Rotation(math.radians(bank), 4, 'X') @ Matrix.Scale(size, 4)


def fly(R):
    """KIND still = it glides | beat = one beat of the wings in 12 pictures"""
    R.light('plains_sunset', power=.55, turn=200, tint='#F2EEEC'); R.sun(turn=-46, height=38, power=4.2, color='#FFE6C8', soft=3); R.soft((1.6, -4.6, -2.2), size=3.2, power=120, color='#FFD9B4', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', .02); R.cam((0, -8.2, .9), aim=(0, 0, .06), lens=82); cm = R.sc.camera.data
    if KIND == 'beat': cm.lens, cm.shift_x, cm.shift_y = 128, -.090, .068
    if KIND != 'beat': q = [int(v) for v in KIND.split('_')] if '_' in KIND else [-38, 10, 50]; pose(flying(R), *q); return
    H = [flying(R, f / 12) for f in range(12)]
    for f, h in enumerate(H): pose(h, -38, 14, -8, (0, 0, -.06 * math.sin(2 * math.pi * f / 12 - .3)))
    return P.flip(H)


# ---------------------------------------------------------------- maps: real heights, real outlines
def table(R, k=1):
    R.light('wooden_studio_15', power=.50 * k, turn=60, tint='#FFF3E8'); R.sun(turn=-62, height=26, power=3.4 * k, color='#FFE0BE', soft=3.5); R.soft((-3.6, -3.4, 3.2), size=2.4, power=90 * k, color='#FFF0DE', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', -.05)


def geo(): return json.load(open(os.path.join(GEO, 'a005.json')))


def ll(mid):
    """lon, lat -> km round the middle of a map"""
    def f(lo, la):
        a, b, b0 = math.radians(lo - mid[0]), math.radians(la), math.radians(mid[1]); q = math.sqrt(2 / (1 + math.sin(b0) * math.sin(b) + math.cos(b0) * math.cos(b) * math.cos(a))); return 6371.007 * q * math.cos(b) * math.sin(a), 6371.007 * q * (math.cos(b0) * math.sin(b) - math.sin(b0) * math.cos(b) * math.cos(a))
    return f


def pin(R, p, h=.22, r=.030, color='#F2E6D2'):
    """a steel pin with a round head; gives the place of the head"""
    P.line(R, [(p[0], p[1], p[2] - .02), (p[0], p[1], p[2] + h)], r * .16, R.paint('#B9B2AA', .25, metal=1)); o = R.mesh('uv_sphere', R.paint(color, .22, coat=.6), segments=48, ring_count=24, radius=r); o.location = (p[0], p[1], p[2] + h); return (p[0], p[1], p[2] + h)


def spin(R, deg, pts, move=(0, 0, 0)):
    """turns everything that was made so far (not lamps, not the camera) round the middle; gives the turned points"""
    h = R._add('spin', None); [setattr(o, 'parent', h) for o in list(R.sc.collection.objects) if o.parent is None and o is not h and o.type not in ('LIGHT', 'CAMERA')]; M = Matrix.Translation(move) @ Matrix.Rotation(math.radians(deg), 4, 'Z'); h.matrix_world = M; return [tuple(M @ Vector(p)) for p in pts]


LAND = ((0, '#E6B77A'), (.25, '#CF9058'), (.50, '#A96443'), (.72, '#86503C'), (.86, '#D9C6B2'), (1, '#FFFFFF'))


def prov(R):
    """the province with its real mountains and lakes. KIND pins = with the town and the highest peak"""
    table(R); G = geo(); k = 3.0 / 394; P.piece(R, G['plate']['parts'], k, .075, R.skin('black_walnut_veneer_02', tile=1.4, tint='#8A6450'), .018, (0, 0, -.075))
    o, f = P.relief(R, os.path.join(GEO, 'prov.npz'), 326 * k, lift=8, lo=1300, hi=3900, cut=G['prov']['parts'], base=.05, ramp=LAND, sm=1.1, side='#8A5A3A', water='#2F86B0'); L = ll(G['prov']['mid'])
    pts = [f(*L(89.969, 48.968)), f(*L(87.8192, 49.1458)), f(*L(88.517, 48.847)), f(*L(90.30, 48.56))]; 
    if KIND != 'bare': pts[0] = pin(R, pts[0], .20, .030); pts[1] = pin(R, pts[1], .20, .030, '#E8421E')
    R.ground('#7A3018').location.z = -.075; R.cam((0, -5.2, 6.6), aim=(.0, -.05, .04), lens=92); where(R, 'prov', pts)


def mn(R):
    """Mongolia on its plate, the five provinces of the series stand out; the fifth one highest. KIND one = only the fifth"""
    table(R); G48, G = json.load(open(os.path.join(GEO48, 'mn.json'))), geo(); k = 3.4 / 2560; npz = os.path.join(GEO48, 'mn.npz'); P.piece(R, G48['plate']['parts'], k, .07, R.skin('black_walnut_veneer_02', tile=1.4, tint='#8A6450'), .018, (0, 0, -.07))
    P.relief(R, npz, 3.4, lift=26, lo=700, hi=3300, cut=G48['mn']['parts'], base=.045, sm=.8, side='#C79F78', ramp=((0, '#EAD3AC'), (.35, '#DDBB8C'), (.65, '#C79F78'), (.90, '#F3E8DA'), (1, '#FFFFFF'))); top = []
    for i, (n, q) in enumerate(G['five'].items()):
        if KIND == 'one' and n != 'bayanulgii': continue
        up = .15 if n == 'bayanulgii' else .06; o, f = P.relief(R, npz, 3.4, lift=26, lo=700, hi=3300, cut=q['parts'], base=.05, at=(0, 0, up), sm=.8, side='#B23F1C' if n == 'bayanulgii' else '#7E3A22', ramp=((0, '#F58A52'), (.35, '#E4602F'), (.65, '#C24824'), (.90, '#FBE3D0'), (1, '#FFFFFF')) if n == 'bayanulgii' else ((0, '#D98A5E'), (.35, '#C26A42'), (.65, '#9C4C30'), (.90, '#F0DCC8'), (1, '#FFFFFF')))
        x = [p for part in q['parts'] for p in part[0]]; cx, cy = sum(p[0] for p in x) / len(x), sum(p[1] for p in x) / len(x); top.append((cx * k, cy * k, up + .2))
        P.piece(R, q['parts'], k, up + .065, R.paint('#B23F1C' if n == 'bayanulgii' else '#7E3A22', .55), .016, (0, 0, -.016))          # the block under it stands out a little on all sides: it hides the edge of the map behind it
    R.ground('#7A3018').location.z = -.07; R.cam((0, -5.6, 6.4), aim=(0, -.02, .04), lens=80); where(R, 'mn', top)


def twins(R):
    """the province and Estonia, cut from wood to the same scale"""
    table(R); G = geo(); k = 1.72 / 394
    P.piece(R, G['prov2']['parts'], k, .11, R.paint('#D8522A', .42, coat=.3), 1.6 * k, (-.86, 0, 0)); P.piece(R, G['est']['parts'], k, .11, R.skin('oak_veneer_03', tile=.9, tint='#E8BF86', bump=1.4), 1.6 * k, (.80, 0, 0))
    R.ground('#7A3018'); R.cam((0, -4.6, 6.4), aim=(0, -.05, 0), lens=84); where(R, 'twins', [(-.86, 0, .11), (.80, 0, .11)])


def sums(R):
    """the thirteen sums as pieces of a puzzle; Цэнгэл is the largest"""
    table(R); G = geo(); k = 3.0 / 394; P.piece(R, G['plate']['parts'], k, .075, R.skin('black_walnut_veneer_02', tile=1.4, tint='#8A6450'), .018, (0, 0, -.075)); rn = random.Random(4); W = []
    for i, (n, q) in enumerate(G['sums'].items()):
        big = n == 'Цэнгэл' and KIND != 'plain'; m = R.paint('#E2552B', .40, coat=.3) if big else R.skin('oak_veneer_03', tile=.9, tint=('#EBC690', '#DDB27A', '#CF9F68', '#E4BC86', '#C79562')[(i * 3 + i // 4) % 5], bump=1.3)
        o = P.piece(R, q['parts'], k, .085, m, (.9 if n == 'Өлгий' else 1.25) * k, (0, 0, .08 if big else 0)); x = q['parts'][0][0]; a = [(x[j][0] * x[(j + 1) % len(x)][1] - x[(j + 1) % len(x)][0] * x[j][1]) for j in range(len(x))]; A = sum(a); W.append((n, (sum((x[j][0] + x[(j + 1) % len(x)][0]) * a[j] for j in range(len(x))) / 3 / A * k, sum((x[j][1] + x[(j + 1) % len(x)][1]) * a[j] for j in range(len(x))) / 3 / A * k, .17 if big else .09)))
    R.ground('#7A3018').location.z = -.075; R.cam((0, -3.6, 7.4), aim=(.0, -.03, .0), lens=94); print('NAMES', [n for n, _ in W]); where(R, 'sums', [p for _, p in W])


def snowy(z, sl, X, Y):
    """colours of high mountains: snow and ice where it can lie, dark rock where it is steep, brown meadows below"""
    import numpy as np
    nz = np.array([[0.]]); rg = np.random.default_rng(3); q = rg.normal(size=(z.shape[0] // 6 + 2, z.shape[1] // 6 + 2)); q = np.kron(q, np.ones((6, 6)))[:z.shape[0], :z.shape[1]]
    for ax in (0, 1): q = sum(np.roll(q, d, ax) for d in range(-4, 5)) / 9
    c = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); mix = lambda a, b, t: a + (b - a) * t[..., None]; st = lambda a, b, v: np.clip((v - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((v - a) / (b - a), 0, 1))
    g = mix(c('#B9854F'), c('#8E5A3C'), st(2100, 2900, z + 160 * q)); g = mix(g, c('#5E4338'), st(.45, .85, sl)); rock = mix(c('#6C5145'), c('#4A3731'), st(.6, 1.2, sl)); g = mix(g, rock, st(2700, 3200, z + 220 * q)); snow = st(2950, 3350, z + 260 * q - 620 * np.maximum(0, sl - .42)) * (1 - .9 * st(.80, 1.25, sl))
    return mix(g, c('#F4F7FB'), snow)


def bogd(R):
    """the Tavan Bogd massif, 36 x 30 km, with its real heights; the thread = the state border, pins = the highest peak and the point where three countries meet"""
    R.light('plains_sunset', power=.42, turn=200, tint='#DDE6F4'); R.sun(turn=-70, height=24, power=5.0, color='#FFE2C2', soft=1.2); R.contrast('Medium High Contrast', -.02); k = 3.4 / 36; L = ll((87.87, 49.125)); edge = [[[(x * .5 * (1 + .012 * math.sin(7 * a)), y * .5 * (1 + .015 * math.sin(5 * a + 1))) for a in [2 * math.pi * i / 400 for i in range(400)] for x, y in [(35.2 * (abs(math.cos(a)) ** .5) * (1 if math.cos(a) > 0 else -1), 29.2 * (abs(math.sin(a)) ** .5) * (1 if math.sin(a) > 0 else -1))]]]]
    o, f = P.relief(R, os.path.join(GEO, 'bogd.npz'), 3.4, lift=1.9, lo=1950, hi=4330, cut=edge, base=.16, paint=snowy, sm=.6, side='#7A4E34'); G = geo(); W = []
    for lo, la in G['line']:
        x, y = L(lo, la); W.append((x, y))
    i0 = min(range(len(W)), key=lambda i: abs(W[i][0] - L(87.8145, 49.1702)[0]) + abs(W[i][1] - L(87.8145, 49.1702)[1])); inside = lambda p: abs(p[0]) < 16.6 and abs(p[1]) < 13.6; run = []
    for d in (1, -1):
        j, r = i0, []
        while inside(W[j % len(W)]) and len(r) < 400: r.append(W[j % len(W)]); j += d
        run.append(r)
    def drape(r):
        q = []
        for a, b in zip(r, r[1:]): n = max(1, int(math.dist(a, b) / .10)); q += [(a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n) for t in range(n)]
        z = [f(*p)[2] for p in q]; z = [max(z[max(0, i - 2):i + 3]) for i in range(len(z))]; z = [sum(z[max(0, i - 3):i + 4]) / len(z[max(0, i - 3):i + 4]) for i in range(len(z))]; return [(p[0] * k, p[1] * k, h + .010) for p, h in zip(q, z)]
    if KIND != 'bare':
        for r in run:
            if len(r) > 2: P.line(R, drape(r), .0075, P.bumpy(R.paint('#E8421E', .75, Sheen_Weight=.3), 260, .5, .004, 3))
    T = [f(*L(87.8192, 49.1458)), f(*L(87.8156, 49.1704))]; H = [pin(R, T[0], .30, .034, '#E8421E'), pin(R, T[1], .20, .026)] if KIND != 'bare' else T
    Q = spin(R, -62, H + [f(*L(*q)) for q in ((88.06, 49.06), (87.84, 49.235), (87.70, 49.12), (87.97, 49.150))]); R.ground('#7A3018'); R.cam((.0, -6.4, 3.3), aim=(.02, -.05, .14), lens=63); where(R, 'bogd', Q)


def lakes(R):
    """the twin lakes Khoton and Khurgan between the mountains, 62 x 46 km"""
    R.light('plains_sunset', power=.46, turn=200, tint='#E6ECF4'); R.sun(turn=-66, height=28, power=4.6, color='#FFE2C2', soft=1.4); R.contrast('Medium High Contrast', -.02); k = 3.4 / 62
    edge = [[[(x * .5, y * .5) for a in [2 * math.pi * i / 400 for i in range(400)] for x, y in [(60.5 * (abs(math.cos(a)) ** .5) * (1 if math.cos(a) > 0 else -1) * (1 + .010 * math.sin(7 * a)), 44.5 * (abs(math.sin(a)) ** .5) * (1 if math.sin(a) > 0 else -1) * (1 + .013 * math.sin(5 * a + 1)))]]]]
    def col(z, sl, X, Y):
        import numpy as np
        g = snowy(z, sl, X, Y); c = np.array([.38, .44, .27]); t = np.clip((sl - .22) / .25, 0, 1) * np.clip((2650 - z) / 250, 0, 1) * np.clip((Y * .8 - X * .5 + 6) / 10, 0, 1); return g + (c - g) * t[..., None] * .75
    o, f = P.relief(R, os.path.join(GEO, 'lakes.npz'), 3.4, lift=3.2, lo=1900, hi=3700, cut=edge, base=.14, paint=col, sm=.6, water='#2F86B0', side='#7A4E34'); L = ll((88.45, 48.58)); Q = spin(R, 205, [f(*L(*q)) for q in ((88.30, 48.66), (88.62, 48.53), (88.44, 48.60))]); R.ground('#7A3018'); R.cam((0, -6.2, 3.6), aim=(.03, -.05, .08), lens=63); where(R, 'lakes', Q)


# ---------------------------------------------------------------- things and people
def ep(name):
    """the scene file of another film, for its helpers"""
    import importlib.util as u
    q = u.spec_from_file_location(name.replace('-', '_'), os.path.join(HERE, '..', name, 'real.py')); m = u.module_from_spec(q); q.loader.exec_module(m); return m


def twin(R, o, parent=None):
    c = o.copy(); R.sc.collection.objects.link(c)
    if parent is not None: c.parent = parent
    for k in o.children: twin(R, k, c)
    return c


def net(R, L, r, mat):
    """many thin straight bars as one thing; L = pairs of points"""
    c = bpy.data.curves.new('net', 'CURVE'); c.dimensions, c.bevel_depth, c.bevel_resolution, c.use_fill_caps = '3D', r, 2, True
    for a, b in L: sp = c.splines.new('POLY'); sp.points.add(1); sp.points[0].co = (*a, 1); sp.points[1].co = (*b, 1)
    c.materials.append(mat); return R._add('net', c)


def ten(R):
    """ten people of felt, nine of them of one colour"""
    R.light('wooden_studio_15', power=.75, turn=60, tint='#FFF3E8'); R.soft((-3.4, -3.0, 3.6), size=2.6, power=300, color='#FFF1E0', aim=(0, 0, .4)); R.soft((3.4, 2.2, 2.6), size=1.6, power=190, color='#FFB98A', aim=(0, 0, .5))
    for i in range(10):
        row = i // 5; x = (i % 5 - 2) * .80 + (.0 if row else .0) + (.40 if row else 0) - .2; one = i == 3
        P.person(R, at=(x, .62 * row - .05 * (i % 2)), size=1.30 + .04 * (i * 3 % 4 == 1), turn=-88 + (i * 37 % 15 - 7), deel='#F0E0C4' if one else '#2C4A7C', sash='#E4642F' if one else '#F2C14E', fur='#4A2E20')
    R.ground('#7A3018'); R.cam((0, -8.4, 2.5), aim=(0, .15, .62), lens=70); where(R, 'ten', [((3 - 2) * .80 - .2, 0, 1.36)])


POP = (135095, 116732, 110110, 108530, 107634, 107018, 94994, 94250, 89712, 88672, 83223, 82054, 77957, 72823, 71014, 69187, 63182, 62089, 57748, 47104, 17928)      # the census of 2020, all 21 provinces


def rank(R):
    """twenty-one wooden columns: the people of each province, the fourth one is Баян-Өлгий"""
    R.light('wooden_studio_15', power=.72, turn=60, tint='#FFF3E8'); R.soft((-3.6, -4.2, 3.8), size=2.8, power=330, color='#FFF1E0', aim=(0, 0, .5)); R.soft((4.0, 2.2, 2.8), size=1.8, power=210, color='#FFB98A', aim=(0, 0, .6)); R.soft((0, -6, 2.0), size=3.2, power=110, color='#FFF2E4', aim=(0, 0, .5), shine=False); R.contrast('Medium High Contrast', -.05)
    oak, one, base = P.vary(R.skin('oak_veneer_03', tile=.6, tint='#DDA56C', bump=1.2), .20), R.paint('#E8501F', .30, coat=.5), R.skin('black_walnut_veneer_02', tile=1.2, tint='#A8714E', bump=1.1); base.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .3; P.box(R, (6.75, .74, .09), (0, 0, .045), base, .022); st = .312; W = []
    for i, v in enumerate(POP): h = 1.62 * v / POP[0]; x = (i - 10) * st; P.box(R, (.222, .222, h), (x, 0, .09 + h / 2), one if i == 3 else oak, .022); W += [(x, -.11, .09 + h), (x, -.37, .045)]
    R.ground('#7A3018'); R.cam((0, -9.6, 2.35), aim=(0, 0, .80), lens=49.5); where(R, 'rank', W)


def leave(R):
    """four people stand in a row; one of them goes away with a suitcase. KIND three: those who stay, one: who leaves"""
    warm(R, 1, (0, 0, .7)); D = [('#2C4A7C', '#F2C14E'), ('#F0E0C4', '#E4642F'), ('#8A3B2A', '#F2C14E'), ('#3F6B52', '#F0D9A8')]
    for i, (d, s) in enumerate(D):
        if (i == 3) != (KIND == 'one'): continue
        x = (i - 1.5) * .95; P.person(R, at=(x, -.10 + .05 * (i % 2)), size=1.36 + .05 * (i == 1), turn=-90 - (i - 1.5) * 5 if i < 3 else -24, deel=d, sash=s)
        if i == 3:                                                                                               # a leather suitcase in the hand
            L, br, H = R.skin('fabric_leather_02', tile=.45, tint='#B5713F', bump=.8), P.bumpy(R.paint('#E0B060', .32, metal=1), 60, .1, .002, 2), R._add('case', None); dk = P.bumpy(R.paint('#4A2818', .55, coat=.1), 90, .3, .002, 3)
            Q = [P.box(R, (.52, .150, .33), (0, 0, .165), L, .030), P.box(R, (.524, .012, .006), (0, -.0745, .215), dk, .002)] + [P.box(R, (.034, .158, .338), (q * .150, 0, .165), dk, .008) for q in (-1, 1)] + [P.box(R, (.050, .012, .046), (q * .150, -.082, .205), br, .004) for q in (-1, 1)] + [P.box(R, (.070, .158, .070), (q * .227, 0, z), dk, .018) for q in (-1, 1) for z in (.034, .296)]
            Q.append(P.line(R, soft([(-.075, 0, .33), (-.070, 0, .365), (-.03, 0, .385), (.03, 0, .385), (.070, 0, .365), (.075, 0, .33)]), .012, dk)); [setattr(o, 'parent', H) for o in Q]; H.location = (x - .030, -.315, .145); H.rotation_euler.z = math.radians(-24)
    R.ground('#7A3018'); R.cam((0, -8.4, 2.0), aim=(.06, 0, .78), lens=72); where(R, 'leave', [((i - 1.5) * .95, 0, 1.44) for i in range(4)])


def gers(R):
    """Өлгий in 1940: about thirty felt gers by the river"""
    M = ep('L048-gazar-hudlult'); M.outdoor(R, .95); rn = random.Random(8); riv = lambda x: -.62 + .20 * math.sin(1.5 * x + .6) + .07 * math.sin(4.1 * x); G, t = [], 0
    while len(G) < 30 and t < 6000:
        t += 1; a, q = rn.uniform(0, 2 * math.pi), math.sqrt(rn.random()) * 2.05; x, y = q * math.cos(a), q * math.sin(a) * .62 + .12
        if y > riv(x) + .30 and all(math.hypot(x - u, (y - v) * 1.15) > .415 for u, v in G): G.append((x, y))
    hill = M.turf(R, rad=2.55, H=.34, seed=6, n=26000, keep=lambda x, y: abs(y - riv(x)) > .15 and all(math.hypot(x - u, y - v) > .185 for u, v in G), hgt=(.020, .060), flat=.66)
    g = P.ger(R, at=(*G[0], hill(*G[0])), size=.345, turn=0)
    for i, (x, y) in enumerate(G[1:]): c = twin(R, g); c.location = (x, y, hill(x, y) + .002); c.rotation_euler.z = math.radians(rn.uniform(-16, 16)); c.scale = [v * rn.uniform(.92, 1.06) for v in g.scale]
    V, F, n = [], [], 220
    for i in range(n + 1):
        x = -2.52 + 5.04 * i / n
        for j in range(7): u = j / 6 * 2 - 1; V.append((x, riv(x) + u * (.085 + .03 * math.sin(2.2 * x + 1)) * (1.15 if abs(x) < 2.3 else 1), .0))
    ok = lambda i: (V[i * 7 + 3][0] / 2.50) ** 2 + (V[i * 7 + 3][1] / (2.50 * .66)) ** 2 < 1
    F = [(i * 7 + j, (i + 1) * 7 + j, (i + 1) * 7 + j + 1, i * 7 + j + 1) for i in range(n) for j in range(6) if ok(i) and ok(i + 1)]; zt = max(hill(v[0], v[1]) for v in V); V = [(x, y, hill(x, y) + .010) for x, y, _ in V]; R.grid('river', V, F, mat=[P.bumpy(R.paint('#3F86A6', .08, coat=.6), 14, .12, .006, 3)])
    R.ground('#7A3018').location.z = -.34; R.cam((0, -7.4, 4.0), aim=(0, -.05, -.06), lens=59); print('WHERE GERS', len(G))


def clocks(R):
    """two clocks: ten o'clock and nine o'clock"""
    warm(R, 1.15, (0, 0, .7)); R.soft((.4, -6.0, 3.0), size=3.0, power=120, color='#FFF2E2', aim=(0, 0, .7), shine=False); ink = R.paint('#2A1812', .5)
    for x, h, case in ((-1.02, 10, R.skin('black_walnut_veneer_02', tile=.9, tint='#A8714E', bump=1)), (1.02, 9, R.paint('#DB552C', .35, coat=.35))):
        H = R._add('clock', None); Q = []; case.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .35
        Q.append(R.lathe([(0, -.13, 0), (.74, -.13, 0), (.80, -.10, 0), (.82, -.03, 0), (.82, .06, 0), (.80, .11, 0), (.75, .135, 0), (.70, .12, 0), (.685, .085, 0), (.68, .050, 0), (.66, .046, 1), (0, .046, 1)], [case, P.bumpy(R.paint('#F6EAD6', .75), 40, .1, .003, 3)], seg=256))
        for i in range(60):
            a = 6.283 * i / 60; big = i % 5 == 0; r0, r1 = (.545, .625) if big else (.600, .625); o = P.box(R, (.022 if big else .008, r1 - r0, .010), ((r0 + r1) / 2 * math.sin(a), (r0 + r1) / 2 * math.cos(a), .050), ink, .002); o.rotation_euler.z = -a; Q.append(o)
        for L, w, a, z in ((.34, .040, math.radians(30 * h), .066), (.52, .026, 0, .080)): o = P.box(R, (w, L + .09, .010), ((L - .09) / 2 * math.sin(a), (L - .09) / 2 * math.cos(a), z), ink, .004); o.rotation_euler.z = -a; Q.append(o)
        Q.append(R.lathe([(0, .050, 0), (.034, .050, 0), (.036, .090, 0), (.028, .096, 0), (0, .097, 0)], [R.paint('#E8632F', .35, coat=.4)], seg=64))
        for o in Q: o.parent = H
        H.rotation_euler.x = math.radians(84); H.location = (x, 0, .90)
        for q in (-1, 1): f = P.felted(R, [[(x + .42 * q, .02, .22, .050), (x + .50 * q, .02, .045, .045)]], case, .008, 3, 'foot')
    R.ground('#7A3018'); R.cam((0, -8.2, 1.9), aim=(0, 0, .84), lens=74); where(R, 'clocks', [(-1.02, 0, 0), (1.02, 0, 0), (-1.02, 0, .9), (1.02, 0, .9)])


def silver(R):
    """a piece of ore with veins of native silver"""
    R.light('wooden_studio_15', power=.62, turn=60, tint='#FFF3E8'); R.soft((-2.4, -2.6, 2.6), size=1.7, power=170, color='#FFF1E0', aim=(0, 0, .4)); R.soft((2.4, -1.0, 1.6), size=1.1, power=90, color='#FFFFFF', aim=(0, 0, .4)); R.soft((.5, 2.8, 2.4), size=1.2, power=120, color='#FFB98A', aim=(0, 0, .5)); R.contrast('Medium High Contrast', -.02)
    o = R.mesh('ico_sphere', None, subdivisions=7, radius=1)
    rn = lambda v, f, s, n=5: noise.fractal(Vector((v.x * f + s, v.y * f, v.z * f)), .95, 2.1, n); cell = lambda v, f, s: noise.voronoi(Vector((v.x * f + s, v.y * f, v.z * f)))[0]
    for v in o.data.vertices:
        d = v.co.normalized(); c = cell(d, 1.5, 3); k = 1 + .30 * (c[1] - c[0]) - .16 + .10 * rn(d, 2.2, 7) + .030 * rn(d, 9, 2, 4); v.co = Vector((d.x * .88 * k, d.y * .66 * k, max(-.40, d.z * .62 * k)))
    m = P.bumpy(P.bumpy(R.paint('#6B5B52', .88), 9, .7, .03, 9), 46, .55, .008, 6); t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']; N, Lk = t.nodes.new, t.links.new; co = N('ShaderNodeTexCoord')
    def tex(sc, det, lo, hi, dist=0):
        x = N('ShaderNodeTexNoise'); x.inputs['Scale'].default_value, x.inputs['Detail'].default_value, x.inputs['Distortion'].default_value = sc, det, dist; Lk(co.outputs['Object'], x.inputs['Vector']); q = N('ShaderNodeValToRGB'); q.color_ramp.elements[0].position, q.color_ramp.elements[1].position = lo, hi; Lk(x.outputs[0], q.inputs[0]); return q.outputs[0]
    from real3d import lin
    vein = N('ShaderNodeTexNoise'); vein.inputs['Scale'].default_value, vein.inputs['Detail'].default_value, vein.inputs['Distortion'].default_value = 1.7, 6, 1.1; Lk(co.outputs['Object'], vein.inputs['Vector']); sub = N('ShaderNodeMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = .5; Lk(vein.outputs[0], sub.inputs[0]); ab = N('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; Lk(sub.outputs[0], ab.inputs[0]); rp = N('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position, rp.color_ramp.elements[0].color, rp.color_ramp.elements[1].position, rp.color_ramp.elements[1].color = .020, (1, 1, 1, 1), .034, (0, 0, 0, 1); Lk(ab.outputs[0], rp.inputs[0]); mask = rp.outputs[0]
    mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; g = N('ShaderNodeMix'); g.data_type = 'RGBA'; g.inputs[6].default_value, g.inputs[7].default_value = lin('#4C3F39'), lin('#9A8674'); Lk(tex(3.2, 9, .36, .66), g.inputs[0]); Lk(g.outputs[2], mix.inputs[6]); mix.inputs[7].default_value = lin('#F1EEE8'); Lk(mask, mix.inputs[0]); Lk(mix.outputs[2], b.inputs['Base Color']); Lk(mask, b.inputs['Metallic'])
    ro = N('ShaderNodeMapRange'); ro.inputs[3].default_value, ro.inputs[4].default_value = .88, .24; Lk(mask, ro.inputs[0]); Lk(ro.outputs[0], b.inputs['Roughness']); o.data.materials.clear(); o.data.materials.append(m); o.location.z = .40; o.rotation_euler.z = .5
    rs = random.Random(3)
    for i in range(9): c = o.copy(); R.sc.collection.objects.link(c); a = rs.uniform(-2.9, .1); q = rs.uniform(.05, .11); c.scale = (q, q * rs.uniform(.8, 1.2), q); c.rotation_euler = (rs.random() * .6, rs.random() * .6, rs.random() * 6); c.location = (math.cos(a) * rs.uniform(1.0, 1.35), math.sin(a) * rs.uniform(.78, .95), q * .36)
    R.ground('#7A3018'); R.cam((0, -5.6, 2.3), aim=(0, 0, .38), lens=92)


def masts(R):
    """the radio mast of Өлгий (352.5 m) beside the Eiffel Tower (330 m), to one scale; 1 = 100 m"""
    R.light('wooden_studio_15', power=.70, turn=60, tint='#FFF3E8'); R.soft((-4.2, -4.4, 4.6), size=3.0, power=560, color='#FFF1E0', aim=(0, 0, 1.6)); R.soft((4.4, 2.4, 3.6), size=2.0, power=330, color='#FFB98A', aim=(0, 0, 1.7)); R.soft((1.0, -7, 2.4), size=3.5, power=220, color='#FFF2E4', aim=(0, 0, 1.6), shine=False); wal = R.skin('black_walnut_veneer_02', tile=.9, tint='#A8714E', bump=1); wal.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .3
    br, rd, wh = R.paint('#8A5A36', .45, metal=.55), R.paint('#E2431F', .42, coat=.3), R.paint('#FBF1E2', .45, coat=.3); ex, ax = 1.18, -1.02; P.box(R, (1.66, 1.66, .07), (ex, 0, .035), wal, .018); P.box(R, (1.66, 1.66, .07), (ax, 0, .035), wal, .018); z0 = .07
    OUT = ((0, .625), (.20, .53), (.40, .445), (.57, .380), (.80, .285), (1.0, .225), (1.15, .189), (1.40, .142), (1.70, .104), (2.0, .076), (2.3, .056), (2.6, .041), (2.76, .035), (3.0, .022)); INN = ((0, .375), (.20, .330), (.40, .275), (.57, .232), (.80, .150), (1.0, .100), (1.15, .070), (1.40, .020), (1.52, .0))
    def at(T, z):
        for (a, u), (b, w) in zip(T, T[1:]):
            if a <= z <= b: return u + (w - u) * (z - a) / (b - a)
        return T[-1][1]
    main, thin = [], []
    Zs = [0, .11, .22, .33, .45, .57, .69, .80, .91, 1.03, 1.15, 1.28, 1.40, 1.52]
    for sx in (1, -1):
        for sy in (1, -1):
            K = lambda z: [(ex + sx * at(OUT, z), sy * at(OUT, z), z0 + z), (ex + sx * at(OUT, z), sy * at(INN, z), z0 + z), (ex + sx * at(INN, z), sy * at(INN, z), z0 + z), (ex + sx * at(INN, z), sy * at(OUT, z), z0 + z)]
            for a, b in zip(Zs, Zs[1:]):
                A, B = K(a), K(b); main += list(zip(A, B))
                for i in range(4): j = (i + 1) % 4; thin += [(A[i], B[j]), (A[j], B[i]), (B[i], B[j])]
    zs = [1.52 + (3.0 - 1.52) * i / 17 for i in range(18)]; K = lambda z: [(ex + sx * at(OUT, z), sy * at(OUT, z), z0 + z) for sx, sy in ((1, 1), (1, -1), (-1, -1), (-1, 1))]
    for a, b in zip(zs, zs[1:]):
        A, B = K(a), K(b); main += list(zip(A, B))
        for i in range(4): j = (i + 1) % 4; thin += [(A[i], B[j]), (A[j], B[i]), (B[i], B[j])]
    net(R, main, .0125, br); net(R, thin, .0052, br)
    for z, w, h in ((.57, .80, .045), (1.15, .46, .035), (2.76, .17, .050), (.0, .0, 0)):
        if w: P.box(R, (w, w, h), (ex, 0, z0 + z), br, .008)
    for s_ in (1, -1):
        for f in (lambda u, v: (ex + u, s_ * at(OUT, v - z0), v), lambda u, v: (ex + s_ * at(OUT, v - z0), u, v)): P.line(R, [f(.375 * math.cos(a), z0 + .02 + .375 * math.sin(a)) for a in [math.pi * i / 40 for i in range(41)]], .012, br)
    P.line(R, [(ex, 0, z0 + 3.0), (ex, 0, z0 + 3.30)], .010, br); H = 3.525; w = .030; n = 70; Lr, Lw, Tr, Tw = [], [], [], []
    for i in range(n):
        a, b = H * i / n, H * (i + 1) / n; band = int(a / H * 9) % 2; M, T = (Lw, Tw) if band else (Lr, Tr); k = [(1, 1), (1, -1), (-1, -1), (-1, 1)]; A, B = [[(ax + w * u, w * v, z0 + z) for u, v in k] for z in (a, b)]; M += list(zip(A, B))
        for q in range(4): j = (q + 1) % 4; T += [(A[q], B[j]) if (i + q) % 2 else (A[j], B[q]), (B[q], B[j])]
    for L, r_, m in ((Lr, .0085, rd), (Lw, .0085, wh), (Tr, .0045, rd), (Tw, .0045, wh)): net(R, L, r_, m)
    guy = []
    for z, d in ((.85, .55), (1.65, .55), (2.45, .76), (3.20, .76)):
        for u, v in ((1, .9), (-1, .9), (-1, -.9), (1, -.9)): guy.append(((ax + w * u, w * v, z0 + z), (ax + d * u, d * v, z0)))
    net(R, guy, .0028, R.paint('#D8CFC4', .35, metal=.8)); o = R.mesh('uv_sphere', R.paint('#FF5A2C', .3, coat=.5), segments=32, ring_count=16, radius=.034); o.location = (ax, 0, z0 + H + .03)
    R.ground('#7A3018'); R.cam((0, -13.5, 3.2), aim=(.06, 0, 1.78), lens=100); where(R, 'masts', [(ax, 0, z0 + H), (ex, 0, z0 + 3.30), (ax, 0, 0), (ex, 0, 0)])


def mammoth(R):
    """a hand-felted mammoth, as the oldest drawings on the rocks show"""
    R.light('wooden_studio_15', power=.72, turn=60, tint='#FFF3E8'); R.soft((2.4, -3.6, 2.9), size=2.6, power=270, color='#FFF0DE', aim=(0, 0, .6)); R.soft((-3.2, -1.2, 2.2), size=1.7, power=130, color='#FFD9B6', aim=(0, 0, .6)); R.soft((-1.4, 3.0, 2.8), size=1.5, power=190, color='#FFB07A', aim=(0, 0, .8)); R.contrast('Medium High Contrast', -.02)
    A, D = P.wool(R, '#6E3E22'), P.wool(R, '#3E2416'); hp = lambda c: R.paint(c, .65, Sheen_Weight=.15); Q = []
    b = P.felted(R, [[(-.52, 0, .74, .20, .9), (-.38, 0, .80, .285, .92), (-.10, 0, .88, .330, .90), (.16, 0, .97, .335, .86), (.30, 0, .98, .28, .84)], [(.40, 0, .99, .20, .9), (.56, 0, 1.07, .205, .86), (.57, 0, 1.22, .150, .84)], [(-.64, 0, .72, .050), (-.70, 0, .56, .032), (-.71, 0, .44, .022)]], A, .016, 5, 'mammoth'); Q.append(b)
    Q += [P.fuzz(R, b, hp('#6E3E22'), 46000, .105, .0016, (-.10, 0, -.95), .35, lock=.70, fq=20), P.fuzz(R, b, hp('#8E552F'), 26000, .120, .0016, (-.12, 0, -.95), .35, seed=3, lock=.78, fq=14), P.fuzz(R, b, hp('#4A2A18'), 30000, .190, .0016, (-.05, 0, -1), .30, lambda x, y, z: (z < .82) * 1., seed=5, lock=.78, fq=13), P.fuzz(R, b, hp('#6E3E22'), 26000, .100, .0016, (-.92, 0, -.10), .30, lambda x, y, z: (z > .92) * 1., seed=6, lock=.72, fq=18), P.fuzz(R, b, hp('#8E552F'), 12000, .110, .0016, (-.90, 0, -.05), .32, lambda x, y, z: (z > 1.0) * 1., seed=16, lock=.76, fq=15), P.fuzz(R, b, hp('#7A4727'), 5000, .110, .0016, (-.45, 0, .25), .40, lambda x, y, z: (z > 1.27) * (x > .36) * 1., seed=17, lock=.6, fq=18)]
    for s in (1, -1):
        for x, top in ((-.38, .70), (.22, .78)):
            x += .05 * s; g = P.felted(R, [[(x, .16 * s, top, .155, .9), (x + .01, .17 * s, .44, .118), (x, .17 * s, .22, .104), (x + .01, .17 * s, .070, .112)]], A, .013, 4, 'leg'); Q += [g, P.fuzz(R, g, hp('#4A2A18'), 15000, .085, .0015, (-.03, 0, -1), .30, lambda x, y, z: (z > .10) * 1., seed=int(100 + x * 90 + s), lock=.75, fq=18)]
            for t in (-.06, 0, .06): n = R.mesh('uv_sphere', R.paint('#D9C3A0', .5), segments=20, ring_count=12, radius=.026); n.location = (x + .105 - abs(t) * .4, .17 * s + t, .030); Q.append(n)
        e = P.felted(R, [[(.47, .165 * s, 1.14, .055, .4), (.43, .215 * s, 1.07, .070, .35), (.41, .235 * s, .99, .045, .35)]], D, .010, 3, 'ear'); Q += [e, P.fuzz(R, e, hp('#6E3E22'), 3000, .050, .0012, (-.1, 0, -.9), .3, lock=.7, fq=24)]
        y = R.mesh('uv_sphere', R.paint('#120A07', .06, coat=1), segments=32, ring_count=16, radius=.022); y.location = (.712, .128 * s, 1.085); Q.append(y)
        tk = soft([(.68, .105 * s, .92), (.80, .150 * s, .70), (.98, .175 * s, .56), (1.18, .150 * s, .56), (1.32, .095 * s, .70), (1.345, .050 * s, .86)], 8); Q.append(P.felted(R, [[(*q, .040 * (1 - .72 * (i / (len(tk) - 1)) ** 1.5)) for i, q in enumerate(tk)]], P.bumpy(R.paint('#F0DFBE', .34, coat=.35), 20, .15, .006, 5), .0062, 4, 'tusk'))
    tr = soft([(.68, 0, 1.02), (.80, 0, .84), (.83, 0, .60), (.80, 0, .38), (.84, 0, .22), (.93, 0, .17)], 8); k = P.felted(R, [[(*q, .098 - .060 * i / (len(tr) - 1)) for i, q in enumerate(tr)]], A, .0095, 4, 'trunk'); Q += [k, P.fuzz(R, k, hp('#6E3E22'), 11000, .042, .0012, (.1, 0, -.9), .3, lock=.7, fq=30)]
    h = R._add('m', None); [setattr(o, 'parent', h) for o in Q if o.parent is None]; h.rotation_euler.z = math.radians(-32); h.location = (-.14, 0, 0)
    R.ground('#7A3018'); R.cam((0, -8.0, 1.9), aim=(.02, 0, .66), lens=100)


def pair(R):
    """two eagles on wooden perches: the female is larger than the male"""
    R.light('wooden_studio_15', power=.72, turn=60, tint='#FFF3E8'); R.soft((2.3, -3.6, 2.7), size=2.6, power=270, color='#FFF0DE', aim=(0, 0, .8)); R.soft((-3.1, -1.4, 2.1), size=1.6, power=130, color='#FFD9B6', aim=(0, 0, .8)); R.soft((-1.2, 3.0, 2.8), size=1.5, power=190, color='#FFB07A', aim=(0, 0, .9)); R.contrast('Medium High Contrast', -.05); oak = R.skin('oak_veneer_03', tile=.5, tint='#C98F58', bump=1.4)
    b = sitting(R, look=-16); c = twin(R, b); k = .80
    for h, x, sz, t, hh in ((b, -.56, 1, -38, .42), (c, .60, k, -128, .42)):
        h.location = (x, 0, hh); h.rotation_euler.z = math.radians(t); h.scale = (sz, sz, sz); d = Vector((-math.sin(math.radians(t)), math.cos(math.radians(t)), 0)); f = Vector((math.cos(math.radians(t)), math.sin(math.radians(t)), 0)) * .045 * sz; p = Vector((x, 0, hh - .010)) + f
        P.line(R, [tuple(p - d * .30 * sz), tuple(p - d * .15 * sz), tuple(p), tuple(p + d * .15 * sz), tuple(p + d * .30 * sz)], .036 * sz, oak); P.line(R, [tuple(p), (p.x, p.y, .02)], .032, oak); w = R.lathe([(0, 0, 0), (.20, 0, 0), (.21, .010, 0), (.21, .035, 0), (.19, .050, 0), (.05, .060, 0), (.04, .09, 0), (0, .09, 0)], [oak], seg=128); w.location = (p.x, p.y, 0)
    R.ground('#7A3018'); R.cam((0, -7.6, 1.6), aim=(.02, 0, .70), lens=104); where(R, 'pair', [(-.56, 0, 0), (.60, 0, 0), (-.56, 0, 1.42), (.60, 0, 1.24)])


def chick(R, at, turn, size=1):
    """an eaglet in white down"""
    W = P.wool(R, '#F1E8DA'); hp = R.paint('#FFF9EE', .65, Sheen_Weight=.15); Q = []
    b = P.felted(R, [[(-.03, 0, .085, .085, 1), (0, 0, .135, .088, 1), (.02, 0, .20, .050)], [(.030, 0, .245, .062, .95)], [(-.02, .085, .15, .030), (-.05, .105, .08, .022)], [(-.02, -.085, .15, .030), (-.05, -.105, .08, .022)]], W, .0065, 4, 'chick'); Q += [b, P.fuzz(R, b, hp, 16000, .026, .0006, (0, 0, -.25), .6, lock=.35, fq=60)]
    Q.append(P.felted(R, [[(.082, 0, .242, .0175, .8), (.100, 0, .240, .0155, .7)]], R.paint(C['yel'], .5), .003, 2, 'cere')); Q.append(P.felted(R, [[(.104, 0, .242, .0140, .66), (.122, 0, .234, .0095, .6), (.128, 0, .220, .0035, .6)]], R.paint(C['beak'], .3, coat=.5), .0026, 2, 'beak'))
    for s in (1, -1): e = R.mesh('uv_sphere', R.paint('#120A07', .06, coat=1), segments=24, ring_count=12, radius=.0115); e.location = (.070, .042 * s, .256); Q.append(e)
    h = R._add('chick', None); [setattr(o, 'parent', h) for o in Q if o.parent is None]; h.location = at; h.rotation_euler.z = math.radians(turn); h.scale = (size,) * 3; return h


def nest(R):
    """a nest on the rock: the eagle is free again and has young"""
    R.light('plains_sunset', power=.50, turn=205, tint='#EFEAF0'); R.sun(turn=-58, height=34, power=4.6, color='#FFE0BE', soft=1.8); R.soft((1.6, -4.6, 2.4), size=3, power=120, color='#FFE2C8', aim=(0, 0, .2), shine=False); R.contrast('Medium High Contrast', .0)
    N4 = ep('N004-andrews'); up = lambda x, y: .03 * noise.fractal(Vector((x * 2, y * 2, 4)), .9, 2.1, 5); N4.block(R, 2.05, 1.45, .46, up, 9, tint='#CDB9A8', side='#D9C4B4'); rn = random.Random(5); tones = [P.bumpy(R.paint(c, .9), 40, .5, .004, 4) for c in ('#8A6A4C', '#6E5038', '#A58462', '#5A4030')]; L = {i: [] for i in range(4)}
    for i in range(760):
        a = rn.uniform(0, 6.283); lay_ = rn.random(); r = .40 + .17 * lay_ + rn.uniform(-.05, .05); z = .03 + .17 * (1 - abs(lay_ - .45) * 1.1) * rn.random() ** .7; t = a + math.pi / 2 + rn.gauss(0, .42); l = rn.uniform(.12, .30); d = Vector((math.cos(t), math.sin(t) * .86, rn.gauss(0, .16))).normalized() * l; c_ = Vector((r * math.cos(a), r * math.sin(a) * .84, z)); L[i % 4].append((tuple(c_ - d), tuple(c_ + d)))
    for i, q in L.items(): net(R, q, .0085 if i % 2 else .0062, tones[i])
    gr = P.bumpy(R.paint('#CDAE72', .9), 60, .4, .003, 3); net(R, [((.36 * math.sqrt(rn.random()) * math.cos(a), .31 * math.sqrt(rn.random()) * math.sin(a), rn.uniform(.03, .065)), (.36 * math.sqrt(rn.random()) * math.cos(b), .31 * math.sqrt(rn.random()) * math.sin(b), rn.uniform(.03, .065))) for a, b in [(rn.uniform(0, 6.283), rn.uniform(0, 6.283)) for _ in range(420)]], .0034, gr)
    chick(R, (-.13, -.10, .045), -50, 1.05); chick(R, (.13, -.06, .045), -128, .95); e = sitting(R, look=-52, tilt=-30); e.location = (.30, .36, .10); e.rotation_euler.z = math.radians(-112); e.scale = (.92,) * 3
    R.ground('#7A3018', 60).location.z = -.46; R.cam((0, -6.2, 2.1), aim=(.02, 0, .28), lens=82)


def left(R):
    """what stays behind: an empty perch, the hood hangs on it, and the strap"""
    R.light('wooden_studio_15', power=.62, turn=60, tint='#FFF3E8'); R.soft((2.3, -3.6, 2.7), size=2.2, power=200, color='#FFF0DE', aim=(0, 0, .7)); R.soft((-3.1, -1.4, 2.1), size=1.6, power=100, color='#FFD9B6', aim=(0, 0, .7)); R.soft((-1.2, 3.0, 2.8), size=1.5, power=170, color='#FFB07A', aim=(0, 0, .8)); R.contrast('Medium High Contrast', -.05); oak = R.skin('oak_veneer_03', tile=.5, tint='#C98F58', bump=1.4)
    d = Vector((math.cos(math.radians(-14)), math.sin(math.radians(-14)), 0)); p = Vector((0, 0, 1.0)); P.line(R, [tuple(p + d * q) for q in (-.46, -.23, 0, .23, .46)], .044, oak); P.line(R, [(0, 0, 1.0), (0, 0, .02)], .040, oak); w = R.lathe([(0, 0, 0), (.27, 0, 0), (.285, .014, 0), (.285, .046, 0), (.26, .066, 0), (.07, .080, 0), (.055, .12, 0), (0, .12, 0)], [oak], seg=160)
    for q in (-1, 1): o = R.mesh('uv_sphere', oak, segments=48, ring_count=24, radius=.058); o.location = tuple(p + d * .48 * q)
    f = P.bumpy(R.paint('#8C3A22', .9, Sheen_Weight=.3), 120, .5, .003, 3); [P.line(R, [tuple(p + d * (x0 + .0 * a) + Vector((0, 0, 0)) + (d.cross(Vector((0, 0, 1))) * math.cos(a) + Vector((0, 0, 1)) * math.sin(a)) * .0475) for a in [6.283 * i / 32 for i in range(32)]], .0095, f, closed=True) for x0 in [-.17 + .0165 * i for i in range(21)]]          # the place where the eagle sat is wound with cord
    H = head(R, True); [setattr(o, 'hide_render', True) for o in H.children_recursive if not o.get('hood')]; top = p + d * .31; H.matrix_world = Matrix.Translation(top + Vector((.0, -.055, -.31))) @ Matrix.Rotation(math.radians(-58), 4, 'Z') @ Matrix.Rotation(math.radians(8), 4, 'Y') @ Matrix.Scale(1.25, 4)
    L = P.bumpy(R.paint('#4E2616', .50, coat=.12), 120, .3, .002, 3); k = top + Vector((.0, -.055, -.31)); P.line(R, soft([tuple(k + Vector((.0, .0, .165))), tuple(top + Vector((-.012, -.058, -.06))), tuple(top + Vector((-.006, -.046, .030))), tuple(top + Vector((0, .0, .052))), tuple(top + Vector((.006, .046, .020))), tuple(top + Vector((.010, .040, -.09)))]), .0060, L)
    m = P.bumpy(R.paint('#C2452A', .62), 120, .3, .002, 2); q0 = p - d * .33
    for j, (u, l) in enumerate(((0, .52), (.045, .43))): P.line(R, soft([tuple(q0 + d * u + Vector((0, .05, -.10))), tuple(q0 + d * u + Vector((0, .046, .02))), tuple(q0 + d * u + Vector((0, 0, .052))), tuple(q0 + d * u + Vector((0, -.050, .01))), tuple(q0 + d * u + Vector((.01, -.055, -.16))), tuple(q0 + d * u + Vector((-.012, -.05, -.34))), tuple(q0 + d * u + Vector((.006, -.05, -l)))]), .0085, m)
    R.ground('#7A3018'); R.cam((0, -6.2, 1.5), aim=(.02, 0, .56), lens=96)


def tome(R, at, w, d, h, color, title='', turn=0):
    """a book lying on its side, its back to the camera"""
    Q = []; L = R.skin('fabric_leather_02', tile=.5, tint=color, bump=.7); pg = P.bumpy(R.paint('#EBDCBE', .9), 3, .8, .010, 3, (1, 1, 90)); Q.append(P.box(R, (w, d, .018), (0, 0, .009), L, .006)); Q.append(P.box(R, (w, d, .018), (0, 0, h - .009), L, .006)); Q.append(P.box(R, (w - .03, d - .03, h - .034), (0, .0, h / 2), pg, .004))
    V, F = [], []; n = 24
    for i in range(n + 1): a = math.pi * i / n; y, z = -d / 2 + .004 - .040 * math.sin(a), h / 2 - (h / 2) * math.cos(a); V += [(-w / 2, y, z), (w / 2, y, z)]
    F = [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n)]; Q.append(R.grid('back', V, F, uv=[(x / .5, z / .5) for x, y, z in V], mat=[L])); gold = R.paint('#F0BE66', .30, metal=1)
    for x in (-w * .44, -w * .41, w * .41, w * .44): Q.append(P.line(R, [(x, -d / 2 + .003 - .0405 * math.sin(a), h / 2 - h / 2 * math.cos(a)) for a in [math.pi * i / 20 for i in range(1, 20)]], .0028, gold))
    if title: Q.append(R.text(title, (0, -d / 2 - .0385, h * .36), h * .40, gold, '/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf', .0025))
    o = R._add('tome', None); [setattr(q, 'parent', o) for q in Q]; o.location = at; o.rotation_euler.z = math.radians(turn); return o


def books(R):
    R.light('wooden_studio_15', power=.62, turn=60, tint='#FFF3E8'); R.soft((-2.6, -3.0, 2.6), size=1.8, power=200, color='#FFF1E0', aim=(0, 0, .3)); R.soft((.4, -5, 1.2), size=2.4, power=70, color='#FFF2E2', aim=(0, 0, .3)); R.soft((2.6, 1.8, 2.0), size=1.3, power=110, color='#FFB98A', aim=(0, 0, .4)); R.contrast('Medium High Contrast', -.05); z = 0
    for w, d, h, c, t, a, x in ((1.62, 1.10, .20, '#9C6A4A', '', 2, .02), (1.52, 1.04, .25, '#C4583A', 'ХӨВЧИЙН БОР', -3, -.03), (1.46, 1.02, .16, '#B08A5A', '', 3, .05), (1.44, 1.00, .27, '#4E7A96', 'ХУНГИЙН ДУУЛЬ', -1, .0)): tome(R, (x, 0, z), w, d, h, c, t, a); z += h + .001
    f = plume(R, 'under', .62, .10, .12); lay(f, (.22, -.18, z + .022), (-.86, -.30, .10), (0, 0, 1)); R.ground('#7A3018'); R.cam((0, -6.0, 1.75), aim=(0, 0, .42), lens=96)


def frame(R, x, bent, size=1.0):
    """the wooden frame of a ger: bent = a Kazakh one (the poles are curved at the lower end, the roof is higher), else a Mongolian one"""
    wood, red = P.vary(R.skin('oak_veneer_03', tile=.7, tint='#D99A62', bump=1.2), .15), R.paint('#D9482A' if bent else '#C98A4C', .42, coat=.2); s = size; W, H, CR = 1.0 * s, .54 * s, .24 * s; TOP = (1.16 if bent else .90) * s; n = 44; gap = math.radians(11); span = 2 * math.pi - 2 * gap; a1 = -math.pi / 2 + gap; L = []
    for d in (1, -1):
        for i in range(-10, n + 10):
            a0 = a1 + span * i / n; pts = [((W + d * .004) * math.cos(a0 + d * .60 * q), (W + d * .004) * math.sin(a0 + d * .60 * q), .01 + H * q) for q in (k / 10 for k in range(11)) if a1 - .001 <= a0 + d * .60 * q <= a1 + span + .001]; L += list(zip(pts, pts[1:]))
    Q = [net(R, L, .0062, wood)]; U = []
    for i in range(56):
        a = 2 * math.pi * (i + .5) / 56; c, q = math.cos(a), math.sin(a)
        if bent: pr = [(W, H), (W * .985, H + .10 * s), (W * .94, H + .20 * s), (W * .84, H + .30 * s), (CR + (W * .84 - CR) * .5, H + .30 * s + (TOP - H - .30 * s) * .55), (CR, TOP)]; pr = [(p[0], p[2]) for p in soft([(r_, 0, z_) for r_, z_ in pr], 5)]
        else: pr = [(W, H), (CR, TOP)]
        pts = [(r_ * c, r_ * q, z_) for r_, z_ in pr]; U += list(zip(pts, pts[1:]))
    Q.append(net(R, U, .0070, red)); ring = lambda r_, z_, k: P.line(R, [(r_ * math.cos(a), r_ * math.sin(a), z_) for a in [6.2832 * i / 96 for i in range(96)]], k, red, True); Q += [ring(CR, TOP, .020 * s), P.line(R, [(1.006 * W * math.cos(a), 1.006 * W * math.sin(a), H * .96) for a in [a1 + span * i / 90 for i in range(91)]], .010 * s, P.bumpy(R.paint('#F0E0C4', .9), 90, .6, .01, 2))]
    if bent:
        for ax_ in (0, 1):                                                                                      # the crown of a Kazakh ger: two bundles of arched bars that cross
            for o_ in (-.070, 0, .070):
                e = math.sqrt(CR * CR - (o_ * s) ** 2); pts = [(e * math.cos(t), o_ * s, TOP + .115 * s * math.sin(t)) for t in [math.pi * i / 20 for i in range(21)]]; Q.append(P.line(R, pts if ax_ else [(b, a, c) for a, b, c in pts], .0085 * s, red))
    else:
        Q.append(ring(CR * .5, TOP + .050 * s, .010 * s))
        for k in range(4): a = math.pi * k / 4 + .2; Q.append(P.line(R, [(CR * math.cos(t) * math.cos(a), CR * math.cos(t) * math.sin(a), TOP + .070 * s * math.sin(t)) for t in [math.pi * i / 20 for i in range(21)]], .0085 * s, red))
        for q in (-1, 1): Q.append(P.line(R, [(q * .13 * s, 0, 0), (q * .13 * s, 0, TOP - .01)], .0125 * s, red))
    dr = R.paint('#3F6FA0' if bent else '#D9642F', .4, coat=.25); y = -W - .005
    Q += [P.box(R, (.035 * s, .07 * s, H), (k * .172 * s, y, H / 2), dr, .006) for k in (-1, 1)] + [P.box(R, (.40 * s, .09 * s, .045 * s), (0, y, H), dr, .008), P.box(R, (.40 * s, .09 * s, .035 * s), (0, y, .018 * s), dr, .008)] + [P.box(R, (.150 * s, .022 * s, H - .09 * s), (k * .078 * s, y, H / 2), dr, .006) for k in (-1, 1)]
    h = R._add('frame', None); [setattr(o, 'parent', h) for o in Q]; h.location = (x, 0, 0); return TOP


def frames(R):
    """the frames of a Kazakh and of a Mongolian ger beside each other"""
    warm(R, 1.5, (0, 0, .5)); R.soft((0, -6, 2.4), size=3, power=150, color='#FFF2E4', aim=(0, 0, .5), shine=False); a = frame(R, -1.16, True); b = frame(R, 1.16, False); R.ground('#7A3018'); R.cam((0, -8.6, 2.5), aim=(0, 0, .50), lens=66); where(R, 'frames', [(-1.16, 0, a + .11), (1.16, 0, b + .07), (-1.16, -1, 0), (1.16, -1, 0)])


def koje(R):
    """a bowl of наурыз көже and seven things that go into it"""
    R.light('wooden_studio_15', power=.75, turn=60, tint='#FFF3E8'); R.soft((-2.4, -1.6, 3.2), size=2.0, power=190, color='#FFF1E0', aim=(0, 0, .1)); R.soft((2.6, 2.0, 2.0), size=1.4, power=110, color='#FFB98A', aim=(0, 0, .1)); R.contrast('Medium High Contrast', -.05); rn = random.Random(6)
    def dish(x, y, k, m, fill, fm, lvl=.62):
        pr = [(0, 0), (.50, 0), (.54, .03), (.52, .07), (.70, .17), (.90, .36), (1.0, .60), (.985, .625), (.95, .60), (.85, .38), (.66, .22), (.40, .145), (0, .13)]; o = R.lathe([(r_ * k, z_ * k, 0) for r_, z_ in pr], [m], seg=192); o.location = (x, y, 0); z = .60 * k * lvl; rad = k * (.66 + (.95 - .66) * max(0, (lvl * .60 - .22) / .38))
        f = R.lathe([(rad, z, 0), (rad * .9, z + .004 * k * fill, 0), (rad * .6, z + .05 * k * fill, 0), (rad * .3, z + .09 * k * fill, 0), (0, z + .10 * k * fill, 0)], [fm], seg=128); f.location = (x, y, 0); return z, rad
    def seed(m, size, kind='uv_sphere', bumps=0):
        """one grain, hidden; its copies share the mesh"""
        o = R.mesh(kind, m, **(dict(segments=18, ring_count=10, radius=1) if kind == 'uv_sphere' else dict(size=1.7)))
        if kind == 'cube': q = o.modifiers.new('b', 'BEVEL'); q.width, q.segments = .35, 4; w = o.modifiers.new('s', 'SUBSURF'); w.levels = w.render_levels = 1
        for v in o.data.vertices:
            if bumps: v.co *= 1 + bumps * noise.noise(Vector(v.co) * 2.6)
        o.scale = size; o.hide_render = True; return o
    def strew(o, n, x, y, z, rad, rise, up=.006, tilt=.5, jit=.15):
        for _ in range(n):
            b, q = rn.uniform(0, 6.2832), math.sqrt(rn.random()) * rad; c = o.copy(); c.hide_render = False; R.sc.collection.objects.link(c); j = rn.uniform(1 - jit, 1 + jit); c.scale = [v * j for v in o.scale]; c.location = (x + q * math.cos(b), y + q * math.sin(b), z + rise * (1 - (q / rad) ** 2) + rn.uniform(0, up)); c.rotation_euler = (rn.uniform(-tilt, tilt), rn.uniform(-tilt, tilt), rn.uniform(0, 6.28))
    meat, rais, corn, rice, mill = P.bumpy(R.paint('#8E4630', .55, coat=.15), 24, .4, .006, 4), P.bumpy(R.paint('#3A1A14', .42, coat=.2), 16, .9, .010, 3), R.paint('#F5B92E', .32, coat=.35), R.paint('#FBF3E2', .45), R.paint('#EBC25A', .5)
    g = dict(rice=seed(rice, (.0255, .0074, .0070)), mill=seed(mill, (.0098, .0098, .0090)), rais=seed(rais, (.032, .021, .018), bumps=.5), corn=seed(corn, (.026, .024, .018), 'cube'), meat=seed(meat, (.050, .040, .034), 'cube'))
    soup = P.bumpy(R.paint('#FBEFD9', .30, coat=.35), 5, .25, .02, 4); z, rad = dish(0, .06, .78, R.paint('#3A6A94', .25, coat=.5), 0, soup, .80)
    for k, n, up in (('rice', 190, .002), ('mill', 260, .002), ('corn', 30, .004), ('rais', 17, .004), ('meat', 13, .004)): strew(g[k], n, 0, .06, z - .004, rad * .92, 0, up, .25)
    cream = R.paint('#F4EADA', .35, coat=.3); K = .27; W = []
    FILL = (('сүү', R.paint('#FFFDF6', .22, coat=.5), None, 0), ('мах', meat, 'meat', 15), ('тос', R.paint('#E9AC2C', .08, coat=1.0), None, 0), ('шар будаа', mill, 'mill', 620), ('цагаан будаа', rice, 'rice', 560), ('үзэм', rais, 'rais', 62), ('эрдэнэ шиш', corn, 'corn', 74))
    for i, (n, m, kind, num) in enumerate(FILL):
        a = math.radians(196 + 148 * i / 6); x, y = 1.36 * math.cos(a), .10 + 1.10 * math.sin(a); z1, r1 = dish(x, y, K, cream, .5 if kind else 0, m, .74 if kind != 'meat' else .60); W.append((x, y, .18))
        if kind: strew(g[kind], num, x, y, z1 + .004, r1 * .93, .030 if kind != 'meat' else .045, .010)
    R.ground('#7A3018'); R.cam((0, -4.9, 4.7), aim=(0, -.28, .08), lens=70); where(R, 'koje', W)


def cradle(R):
    """a wooden cradle with a small blanket, nobody in it"""
    warm(R, 1.1, (0, 0, .5)); R.contrast('Medium High Contrast', -.05); red, yl, wd = R.paint('#C8431F', .36, coat=.35), R.paint('#F2C14E', .40, coat=.3), R.skin('oak_veneer_03', tile=.6, tint='#D9A066', bump=1.2)
    post = [(0, 0, 0), (.040, 0, 0), (.044, .06, 0), (.030, .10, 1), (.046, .16, 0), (.046, .22, 0), (.028, .27, 1), (.040, .36, 0), (.044, .48, 0), (.030, .54, 1), (.046, .60, 0), (.040, .68, 0), (.024, .72, 1), (.040, .77, 0), (.032, .81, 0), (0, .82, 0)]
    for x in (-.62, .62):
        for y in (-.30, .30): o = R.lathe(P.crisp(post) if False else post, [red, yl], seg=64); o.location = (x, y, .10)
        P.line(R, soft([(x, -.46, .175), (x, -.34, .085), (x, -.17, .040), (x, 0, .026), (x, .17, .040), (x, .34, .085), (x, .46, .175)]), .034, red); P.line(R, soft([(x, -.30, .80), (x, -.18, .93), (x, 0, .985), (x, .18, .93), (x, .30, .80)]), .030, red)
        for z in (.34, .62): P.line(R, [(x, -.30, z), (x, .30, z)], .022, yl)
        for y in (-.15, 0, .15): P.line(R, [(x, y, .34), (x, y, .62)], .013, wd)
    P.line(R, [(-.72, 0, .985), (.72, 0, .985)], .030, red)
    for s in (-1, 1): o = R.mesh('uv_sphere', yl, segments=32, ring_count=16, radius=.046); o.location = (.74 * s, 0, .985)
    for y in (-.30, .30):
        for z in (.36, .50): P.line(R, [(-.62, y, z), (.62, y, z)], .020, red)
        for i in range(9): x = -.50 + i * .125; P.line(R, [(x, y, .36), (x, y, .50)], .011, wd)
    m = P.felted(R, [[(-.46, .0, .42, .100, 2.2), (0, 0, .425, .105, 2.25), (.46, 0, .42, .100, 2.2)]], P.wool(R, '#F3E8D4'), .016, 5, 'mattress'); P.fuzz(R, m, R.paint('#F3E8D4', .65, Sheen_Weight=.2), 9000, .018, .0008, (0, 0, 0), .6)
    b = P.felted(R, [[(-.10, 0, .500, .090, 2.55), (.20, 0, .512, .098, 2.60), (.46, 0, .500, .090, 2.5)], [(-.13, -.20, .535, .034), (-.145, 0, .562, .036), (-.13, .20, .535, .034)]], P.wool(R, '#D9532B'), .014, 5, 'blanket'); P.fuzz(R, b, R.paint('#D9532B', .65, Sheen_Weight=.2), 26000, .020, .0008, (0, 0, 0), .6)
    q = P.felted(R, [[(-.42, -.13, .535, .066), (-.43, 0, .545, .072), (-.42, .13, .535, .066)]], P.wool(R, '#FFF7EA'), .010, 5, 'pillow'); P.fuzz(R, q, R.paint('#FFF7EA', .65, Sheen_Weight=.2), 7000, .014, .0007, (0, 0, 0), .6)
    for i, c in enumerate(('#F2C14E', '#3F6FA0', '#F0E4D2')): x = -.16 + .16 * i; P.line(R, [(x, 0, .955), (x, 0, .84)], .004, yl); o = P.felted(R, [[(x, 0, .80, .036)]], P.wool(R, c), .006, 3, 'ball'); P.fuzz(R, o, R.paint(c, .65), 1500, .010, .0006, (0, 0, 0), .6)
    spin(R, -24, []); R.ground('#7A3018'); R.cam((0, -6.4, 2.3), aim=(0, 0, .50), lens=92)


SC = dict(rank=rank, leave=leave, eagle=eagle, fly=fly, prov=prov, mn=mn, twins=twins, sums=sums, bogd=bogd, lakes=lakes, ten=ten, gers=gers, clocks=clocks, silver=silver, masts=masts, mammoth=mammoth, pair=pair, nest=nest, left=left, books=books, frames=frames, koje=koje, cradle=cradle)


def scene(R): return SC[PART](R)
