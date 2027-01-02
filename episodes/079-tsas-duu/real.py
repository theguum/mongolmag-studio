# boot, snow and snow crystals for 079 «Гутал доорх цас яагаад шажигнадаг вэ?» (light: plains_sunset, wooden_studio_15; leather: fabric_leather_02; Poly Haven, CC0)
# PART=boot bash engine/real3d.sh episodes/079-tsas-duu/real.py <folder> --frames 0-9 --size 1000x680 --samples 32      a felt boot comes down and presses the snow together
# PART=flake|melt ... <folder> --frames 0-7|0-3 --size 1000x600;  PART=warm|cold ... <out.png> --size 1000x600;  PART=thermo ... --size 300x640
import math, os, random
from mathutils import noise, Vector
import bpy
import props3d as P
PART = os.environ.get('PART', 'boot')
W, D, TOP = 2.3, 1.15, .32
OUT = [P.sole(i / 72) for i in range(72)]


def inside(x, y):
    """distance to the edge of the sole: below 0 = under the boot"""
    d = min(math.hypot(x - a, y - b) for a, b in OUT); c = False; j = len(OUT) - 1
    for i in range(len(OUT)):
        (xi, yi), (xj, yj) = OUT[i], OUT[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi: c = not c
        j = i
    return -d if c else d


def scene(R):
    if PART == 'boot':
        R.light('plains_sunset', power=1.0, turn=210, tint='#B4CEFF'); R.sun(turn=-62, height=22, power=4.0, color='#FFC79A', soft=2); R.soft((-2.5, -5, 4), size=3, power=90, color='#DDE9FF', aim=(0, 0, 0), shine=False)
        n, m = 270, 125; sn = P.bumpy(P.bumpy(R.paint('#EEF4FA', .7, Subsurface_Weight=.2, Subsurface_Scale=.04), 30, .45, .015, 8), 150, .6, .006, 3)
        pts = [((i / n - .5) * W, (j / m - .5) * D) for j in range(m + 1) for i in range(n + 1)]
        base = [TOP + .035 * noise.fractal(Vector((x * 1.6, y * 1.6, 4)), .9, 2.1, 4) for x, y in pts]; sx, sy = .34, -.04
        now = [inside(x - sx, y - sy) for x, y in pts]; old = [inside(x + .78, (y - .22) * 1.0) for x, y in pts]
        crumb = [noise.noise(Vector((x * 26, y * 26, 2))) for x, y in pts]

        def press(z, d, low, c):                                           # under the sole the snow is pressed flat, round it a little rim stands up
            e = max(0, min(1, (d + .012) / .030)); return (z + .030 * math.exp(-max(0, d) / .05) * (1 + 1.3 * c)) * e + (low + .004 * c) * (1 - e) if d > -.04 else low + .004 * c
        F = [(a, a + 1, a + n + 2, a + n + 1) for j in range(m) for a in (j * (n + 1) + i for i in range(n))]; E = list(range(n + 1)) + [j * (n + 1) + n for j in range(1, m + 1)] + [m * (n + 1) + i for i in range(n - 1, -1, -1)] + [j * (n + 1) for j in range(m - 1, 0, -1)]; q = len(E)
        b = P.boot(R, at=(sx, sy, 0), felt='#7D7F86', trim='#E4642F'); held = []

        def go(f):
            for o in held: R.drop(o)
            held.clear(); low = [.40, .395, .38, .355, .33, .29, .245, .205, .18, .17][f]
            z = [press(h, d, .17, c) for h, d, c in zip(base, old, crumb)]
            if low < TOP: z = [press(h, d, low, c) if d < .2 else h for h, d, c in zip(z, now, crumb)]
            V = [(x, y, h) for (x, y), h in zip(pts, z)]; held.append(R.grid('snow', V, F, mat=[sn])); held.append(R.grid('side', [V[e] for e in E] + [(V[e][0], V[e][1], 0) for e in E], [(i, (i + 1) % q, (i + 1) % q + q, i + q) for i in range(q)], mat=[sn], smooth=False))
            b.location.z = low; b.rotation_euler.y = math.radians(-9 * max(0, min(1, (low - .2) / .5)))
        go(0); R.ground('#33262F'); R.contrast('High Contrast', -.1); R.cam((-1.2, -6.6, 2.0), aim=(.04, 0, .52), lens=84)
        return go
    if PART == 'thermo':
        R.light('wooden_studio_15', power=.8, turn=60, tint='#FFF3E8'); R.soft((-2.6, -3.2, 2.6), size=2, power=170, color='#FFF1E0', aim=(0, 0, 1))
        P.box(R, (.62, .07, 2.0), (0, 0, 1.06), P.upright(R.skin('oak_veneer_03', 1.2)), .03); ink = R.paint('#3A1712', .5); brass = R.paint('#D8A24A', .25, metal=1)
        for i in range(0, 7):                                              # from +20 to -40
            z = 1.82 - i * .22; P.box(R, (.15, .012, .014), (-.16, -.037, z), ink, 0); t = R.text(('+' if i < 2 else '') + str(20 - 10 * i).replace('-', '−'), (.19, -.037, z - .038), .115, ink)
            if i < 6: P.box(R, (.08, .012, .009), (-.125, -.037, z - .11), ink, 0)
        R.obj_lathe = R.lathe([(0, .30, 0), (.045, .30, 0), (.045, 1.90, 0), (.030, 1.94, 0), (0, 1.95, 0)], [P.clear(R)], seg=48); R.obj_lathe.location = (-.02, -.075, 0)
        red = R.paint('#D3301C', .25, coat=.6); o = R.mesh('uv_sphere', red, segments=48, ring_count=24, radius=.075); o.location = (-.02, -.085, .27)
        for z in (.40, 1.90): P.box(R, (.16, .05, .03), (-.02, -.06, z), brass, .006)
        R.ground('#7A3018'); R.cam((0, -8, 1.5), aim=(0, 0, 1.05), lens=116)
        return None
    R.light('wooden_studio_15', power=.9, turn=60, tint='#DCEBFF'); R.soft((-2.4, -2.6, 2.6), size=1.6, power=160, color='#F2F8FF', aim=(0, 0, .5)); R.soft((2.6, 1.2, 1.4), size=1.2, power=130, color='#FFA36A', aim=(0, 0, .5)); R.soft((0, 2.6, 1.6), size=1.4, power=110, color='#BFE0FF', aim=(0, 0, .5))
    ice, blue = P.frosty(R), P.bumpy(R.paint('#1D3A55', .35), 12, .3, .02)
    if PART in ('flake', 'melt'):                                          # one crystal in front of blue ice. cold: the arms break off and fall; warm: it gets round and wet and stands in its own water
        Z, rn = .48, random.Random(3); R.floor(size=60, mat=blue); w = R.mesh('plane', blue, smooth=False, size=40, location=(0, 7, 0)); w.rotation_euler.x = math.pi / 2; R.cam((0, -6, 1.25), aim=(0, 0, .42), lens=116)
        if PART == 'melt':
            wet = R.paint('#D6ECFA', .02, Transmission_Weight=.85, IOR=1.33, Coat_Weight=1, Coat_Roughness=.02); sets = []
            for f in range(4):
                q = f / 3; o = P.flake(R, ice if f == 0 else wet, at=(0, 0, Z - .16 * q), size=.84 - .20 * q, soft=3 + 3 * f, fat=1 + 1.5 * q); g = [o]
                if f:
                    d = P.felted(R, [[(.52 * q * math.cos(a) * rn.uniform(.5, 1), .30 * q * math.sin(a) * rn.uniform(.5, 1), 0, .10 + .16 * q) for a in [i * .7 for i in range(10)]]], wet, .012, 10, 'water'); d.scale.z = .16; g.append(d)
                sets.append(g)

            def go(f):
                for i, g in enumerate(sets):
                    for o in g: o.hide_render = i != f
            go(0)
            return go
        g = P.flake(R, ice, at=(0, 0, Z), size=.84, parts=True); way = [(rn.uniform(-.5, .5), rn.uniform(-40, 40), rn.uniform(-50, 50)) for _ in range(7)]

        def go(f):                                                         # 0 = whole
            t = f / 7
            for i, o in enumerate(g):
                a = math.radians(60 * (i - 1) + 90); s = 0 if i == 0 else (t ** .6) * .13; k = i > 0
                o.location = (s * math.cos(a) * (1 + .3 * way[i][0]), -.25 * t * way[i][0] * k, max(.10, Z + s * math.sin(a) - .30 * t * t * k)); o.rotation_euler = (math.radians(way[i][2] * t * k), math.radians(way[i][1] * t * k), 0)
        go(0)
        return go
    rn = random.Random(8)                                                  # a close look into the snow: warm = round wet grains, cold = sharp and broken crystals
    wet = R.paint('#CFE8FA', .03, Transmission_Weight=.75, IOR=1.33, Coat_Weight=1, Coat_Roughness=.02)
    shapes = [P.flake(R, ice, size=1, seed=k) for k in (1, 2, 3)] + [P.flake(R, ice, size=1, parts=True, seed=k)[j] for k, j in ((4, 0), (5, 2))] if PART == 'cold' else \
             [P.flake(R, wet, size=1, seed=k, soft=12, fat=2.5 + .25 * k) for k in range(1, 6)]
    for i in range(36):                          # copies of a few shapes, each lies in its own way
        o = bpy.data.objects.new('copy', shapes[i % 5].data); bpy.context.scene.collection.objects.link(o); row, n = i // 12, 12
        o.location = (-1.45 + (i % n) * 2.9 / (n - 1) + rn.uniform(-.09, .09), -.50 + row * .42 + rn.uniform(-.08, .08), .10 + .05 * rn.random() + row * .10 + (.10 if PART == 'cold' else 0))
        if PART == 'cold': o.scale = (rn.uniform(.50, .74) * (.55 if i % 5 == 4 else 1),) * 3; o.rotation_euler = (math.radians(rn.uniform(35, 100)), math.radians(rn.uniform(-50, 50)), rn.uniform(0, 6))
        else: o.scale = (rn.uniform(.42, .54),) * 3; o.rotation_euler = (math.radians(rn.uniform(50, 100)), math.radians(rn.uniform(-40, 40)), rn.uniform(0, 6))
    for o in shapes: o.hide_render = True
    R.floor(size=60, mat=blue); R.cam((0, -3.9, 2.1), aim=(0, .02, .12), lens=62)
