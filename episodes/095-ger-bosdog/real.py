# A felt ger rises on a round piece of the steppe, picture by picture like a puppet film, for 095 «Ганц ч хадаасгүй байшин яаж босдог вэ?»
# PART=build bash engine/real3d.sh episodes/095-ger-bosdog/real.py <folder> --frames 0-61 --size 1000x760 --samples 32        (door 1-6, walls 7-18, crown 19-25, poles 26-36, felt 37-47, white cover 48-53, ropes 54-60)
# PART=dusk ... <out.png> --size 1000x760 --samples 64      the finished ger in the evening, a fire inside
# light and materials: Poly Haven (CC0)
import bpy, math, os
import props3d as P
PART = os.environ.get('PART', 'build'); HERE = os.path.dirname(os.path.abspath(__file__)); W, H, TOP, CR, EAVE = 3.0, 1.56, 2.62, .74, 3.13; GAP = math.radians(11.5); N = 80


def ep(name):
    """the scene file of another film, for its helpers"""
    import importlib.util as u
    q = u.spec_from_file_location(name.replace('-', '_'), os.path.join(HERE, '..', name, 'real.py')); m = u.module_from_spec(q); q.loader.exec_module(m); return m


def kids(o): return [o] + [c for k in o.children for c in kids(k)]
def ease(q): q = max(0, min(1, q)); return q * q * (3 - 2 * q)


def scene(R):
    L = ep('L048-gazar-hudlult'); B = ep('A005-bayan-ulgii'); dusk = PART == 'dusk'
    if dusk: R.light('plains_sunset', power=.16, turn=210, tint='#8E9AE0'); R.sun(turn=-58, height=14, power=.9, color='#FF9E6A', soft=3); R.soft((-2.5, -5, 4), size=3, power=60, color='#A9B6FF', aim=(0, 0, .4), shine=False); R.contrast('Medium High Contrast', .1)
    else: L.outdoor(R, 1.05)
    hill = L.turf(R, rad=1.62, H=.26, seed=9, n=15000, keep=lambda x, y: math.hypot(x, y) > .99 and not (abs(x + .02) < .22 and -1.25 < y < -.9), hgt=(.022, .062), flat=.90); R.ground('#7A3018').location.z = -.26
    K, old = [], P._hold; P._hold = lambda R, name, parts, *a: (K.extend(parts), old(R, name, parts, *a))[1]; g = P.ger(R, at=(0, 0, .0), size=1.92, turn=-9, glow=46 if dusk else 0); P._hold = old; wall, roof, belts, ropes, crown, pipe, door = K[0], K[1], K[2:8], K[8:18], K[18:24], K[24:26], K[26:43]
    who = P.person(R, at=(0, 0), size=.60, turn=-60, deel='#2C4A7C', sash='#F2C14E', fur='#4A2E20'); R.cam((0, -8.2, 3.15), aim=(0, 0, .30), lens=84)
    spot = lambda x, y, t: (setattr(who, 'location', (x, y, hill(x, y))), setattr(who, 'rotation_euler', (0, 0, math.radians(t))))
    spot(1.22, -.66, -76)
    if dusk: return None
    wood = P.vary(R.skin('oak_veneer_03', tile=2.2, tint='#D99A62', bump=1.2), .15); red = R.paint('#D9482A', .42, coat=.2); wool = P.bumpy(P.bumpy(R.paint('#CDBFA9', .95, Sheen_Weight=.5), 4, .6, .06, 5), 46, .6, .012, 4); rope = P.bumpy(R.paint('#8A6A4C', .85), 90, .7, .01, 2); held = []
    felt = roof.copy(); felt.data = roof.data.copy(); R.sc.collection.objects.link(felt); felt.parent = g; felt.data.materials.clear(); [felt.data.materials.append(wool) for _ in range(2)]
    post = [P.line(R, [(x, 0, 0), (x, 0, TOP - .03)], .045, red) for x in (-.40, .40)]
    for o in post: o.parent = g
    base = {o: o.location.copy() for k in (crown, post, door, [roof, wall, felt]) for o in k}

    def add(o): o.parent = g; held.append(o)

    def lattice(u):
        """two folded walls run from the door round to the back: the more they open, the lower they get"""
        r, e = W - .10, .60 * u; h = math.sqrt((.60 * r) ** 2 + (H - .08) ** 2 - (e * r) ** 2); span = (math.pi - GAP) * u; n = 23; Q = []
        for side in (1, -1):
            for d in (1, -1):
                for i in range(-9, n + 10):
                    a0 = span * i / n; pts = []
                    for k in range(13):
                        q = k / 12; a = a0 + d * e * q
                        if -.0005 <= a <= span + .0005: b = -math.pi / 2 + side * (GAP + a); pts.append(((r + d * .014) * math.cos(b), (r + d * .014) * math.sin(b), .03 + h * q))
                    Q += list(zip(pts, pts[1:]))
        add(B.net(R, Q, .021, wood))

    def poles(m, rising):
        """m of the poles are in their place; the next ones are on their way"""
        quart = N // 4; order = [(j + quart * c) % N for j in range(quart) for c in range(4)]; on, go = [], []
        for i, j in enumerate(order[:min(N, m + rising)]):
            a = 2 * math.pi * (j + .5) / N; up = 0 if i < m else .34; c, s_ = math.cos(a), math.sin(a); r0, z0 = W - .05, H - .05
            (on if i < m else go).append((((r0 + up * .9) * c, (r0 + up * .9) * s_, z0 + up * .9), (CR * 1.0 * c, CR * 1.0 * s_, TOP - .085 + up * .35)))
        for q in (on, go):
            if q: add(B.net(R, q, .026, red))

    def sheet(a1, r, h, mat, z=0):
        """the felt goes round the wall from both sides of the door to the back"""
        n, m = 120, 10; fold = lambda a, k: sum(c * math.sin(f * a + p) for f, p, c in ((7, 1.1, .5), (16, 2.7, .32), (29, .6, .2))) * k
        for side in (1, -1):
            V = []
            for j in range(m + 1):
                for i in range(n + 1): b = -math.pi / 2 + side * (GAP * .9 + (a1 - GAP * .9) * i / n); q = r + fold(b, .03 * (1.2 - j / m)) + .10 * (i / n > .985) * (a1 < 3.1); V.append((q * math.cos(b), q * math.sin(b), z + h * j / m))
            o = R.grid('felt', V, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)], mat=[mat]); t = o.modifiers.new('t', 'SOLIDIFY'); t.thickness = .05; add(o)

    def belt(a1, k):
        for z in (.30, .78, 1.24)[:k]:
            for d in (0, .052):
                for side in (1, -1): add(P.line(R, [((W + .062) * math.cos(b), (W + .062) * math.sin(b), z + d) for b in [-math.pi / 2 + side * (GAP + (a1 - GAP) * i / 90) for i in range(91)]], .024, rope))

    def show(things, on, z=0):
        for o in things:
            o.hide_render = not on
            if o in base: o.location = base[o].copy(); o.location.z += z

    def go(f):
        for o in held: R.drop(o)
        held.clear(); fall = lambda a, b, h: h * (1 - ease((f - a + 1) / (b - a + 1))) ** 1.6
        show(door, f >= 1, fall(1, 6, 2.6) if f <= 6 else 0); show(crown + post, f >= 19, fall(19, 25, 2.0) if f <= 25 else 0); show(pipe, f >= 54)
        if 7 <= f <= 52: lattice(.07 + .93 * ease((f - 6) / 12) if f < 18 else 1)
        if 26 <= f <= 52: poles(N if f >= 36 else 8 * (f - 26), 0 if f >= 36 else 8)
        if 37 <= f <= 53: sheet(GAP + (math.pi - GAP) * ease((f - 36) / 6) if f < 42 else math.pi, W - .035, H - .06, wool)
        show([felt], 43 <= f <= 53, (fall(43, 47, 2.2) if f <= 47 else 0) - .035); show([roof, wall], f >= 48, fall(48, 53, 2.6) if f <= 53 else 0)
        show(belts, f >= 58); show(ropes, f >= 59)
        if 54 <= f <= 57: belt(GAP + (math.pi - GAP) * ease((f - 53) / 4), 3)
        steps = ((1, .62, -.98, -140), (7, -1.24, -.55, -40), (19, 1.20, -.62, -150), (26, 1.24, -.50, -160), (37, -1.26, -.50, -20), (43, 1.22, -.62, -150), (48, -1.22, -.62, -30), (54, 1.22, -.66, -150), (61, 1.22, -.66, -76)); x, y, t = next(q[1:] for q in reversed(steps) if f >= q[0]) if f else (.62, -1.02, -84); spot(x, y, t + 7 * (f % 2) * (f < 61))
    go(0); return go
