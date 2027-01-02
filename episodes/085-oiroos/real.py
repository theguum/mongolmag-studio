# 085 «Ойроос харвал энэ юу вэ?»: four things of home, each seen whole and through a magnifying glass (same camera, longer lens: the close picture is an exact part of the whole one).
#   PART=berry|buuz|boot|tea bash engine/real3d.sh episodes/085-oiroos/real.py <out.png> --size 1200x1000 --samples 40        the whole thing
#   PART=... MACRO=1 ...                                                          the close picture: ZOOM times larger, around the point SPOT (share of the picture's width from its middle, up = +)
# Light and surfaces: Poly Haven (CC0).
import math, os, random, sys
import bpy
from mathutils import Vector, noise
sys.path.insert(0, 'engine')
import props3d as P
PART, MACRO = os.environ.get('PART', 'berry'), os.environ.get('MACRO')
ZOOM = dict(berry=10, buuz=5, boot=6, tea=7)
SPOT = dict(berry=(-.020, .102), buuz=(.0, .045), boot=(-.066, .222), tea=(-.094, .054))


def warm(R):
    R.light('wooden_studio_15', power=.85, turn=60, tint='#FFF3E8'); R.soft((-2.6, -1.8, 2.8), size=1.7, power=130, color='#FFF1E0', aim=(0, 0, .25)); R.soft((2.6, 1.8, 1.9), size=1.2, power=80, color='#FFB98A', aim=(0, 0, .2), shine=False)


def spots(m, scale, size, color):
    """small round freckles on a painted surface"""
    t = m.node_tree; N, L, b = t.nodes.new, t.links.new, t.nodes['Principled BSDF']; co, v, r, mx = N('ShaderNodeTexCoord'), N('ShaderNodeTexVoronoi'), N('ShaderNodeValToRGB'), N('ShaderNodeMix')
    v.inputs['Scale'].default_value = scale; r.color_ramp.elements[0].position, r.color_ramp.elements[1].position = size * .6, size; r.color_ramp.elements[0].color, r.color_ramp.elements[1].color = (1, 1, 1, 1), (0, 0, 0, 1)
    mx.data_type = 'RGBA'; mx.inputs[6].default_value = b.inputs['Base Color'].default_value; mx.inputs[7].default_value = P.lin(color)
    L(co.outputs['Object'], v.inputs['Vector']); L(v.outputs['Distance'], r.inputs['Fac']); L(r.outputs['Color'], mx.inputs[0]); L(mx.outputs[2], b.inputs['Base Color']); return m


def berry(R):
    warm(R); R.ground('#7A3018'); rn = random.Random(5)
    bark = P.bumpy(P.vary(R.paint('#6A4630', .8), .3), 40, .6, .01, 6); skin = spots(R.paint('#FF7A08', .2, coat=.35, Subsurface_Weight=.35, Subsurface_Scale=.02), 46, .11, '#8A4A18'); end = R.paint('#4A2A14', .7)
    path = lambda s: Vector((-1.05 + 2.1 * s, .10 * math.sin(s * 5.2), .42 + .20 * math.sin(s * 3.3 + .3) - .10 * s))
    P.line(R, [path(i / 40) for i in range(41)], .020, bark)
    for s, a, l in ((.12, .9, .3), (.9, 2.2, .22)):                     # thorns
        p = path(s); P.line(R, [p, p + Vector((.10 * math.cos(a), -.05, l * .8))], .010, bark)
    o0 = R.mesh('uv_sphere', skin, segments=48, ring_count=28, radius=.064); o0.scale = (1, 1, 1.17); bpy.ops.object.transform_apply(scale=True)
    dot = R.mesh('uv_sphere', end, segments=16, ring_count=8, radius=.0085); dot.location.z = .0735; dot.parent = o0; got = []
    for _ in range(9000):
        s = rn.uniform(.13, .87); w = .5 + .5 * math.sin(s * math.pi * 1.06); a = rn.uniform(0, 6.283); r = rn.uniform(.075, .085 + .105 * w); p = path(s) + Vector((rn.uniform(-.03, .03), r * math.cos(a), r * math.sin(a)))
        if all((p - q).length > .112 for q in got): got.append(p)
    for i, p in enumerate(got):
        o, d = (o0, dot) if i == 0 else (o0.copy(), dot.copy())
        if i: R.sc.collection.objects.link(o); R.sc.collection.objects.link(d); d.parent = o
        s = (p.x + 1.05) / 2.1; out = (p - path(s)) + Vector((rn.uniform(-.05, .05), rn.uniform(-.05, 0), rn.uniform(-.05, .05))); o.location = p; o.rotation_euler = out.to_track_quat('Z', 'Y').to_euler(); k = rn.uniform(.86, 1.08); o.scale = (k, k, k)
    top, low = P.vary(R.paint('#5F7A48', .6, coat=.1), .25), None
    for i in range(30):                                                  # narrow leaves, a fold along the middle
        s = rn.uniform(.03, .99); a = rn.uniform(0, 6.283); l, w = rn.uniform(.26, .44), rn.uniform(.020, .028); V, F = [], []; n = 18; bend = rn.uniform(-.5, .5)
        for j in range(n + 1):
            u = j / n; h = w * math.sin(math.pi * min(1, u * .96 + .04)) ** .7
            for c in (-1, -.5, 0, .5, 1): V.append((c * h, l * u, .35 * abs(c) * h + bend * l * u * u * .5))
        for j in range(n):
            for c in range(4): q = j * 5 + c; F.append((q, q + 1, q + 6, q + 5))
        o = R.grid('leaf', V, F, mat=[top]); md = o.modifiers.new('t', 'SOLIDIFY'); md.thickness = .003; p = path(s); dr = Vector((rn.uniform(-.3, .9), math.cos(a) * .9 - .1, math.sin(a) * .9 + .25)).normalized(); o.location = p + dr * .03; o.rotation_euler = dr.to_track_quat('Y', 'Z').to_euler()
    R.contrast('Medium High Contrast', -.05); R.cam((.1, -5.2, 1.55), aim=(0, 0, .40), lens=72)


def dough(R, at, seed, turn, size=1):
    """a steamed dumpling: a round belly, folds that lean and run together round the little hole"""
    prof = [(0, 0), (.30, 0), (.44, .012), (.515, .06), (.54, .135), (.525, .215), (.47, .295), (.385, .355), (.295, .395), (.215, .425), (.155, .450), (.115, .470), (.094, .474), (.080, .462), (.072, .435), (.066, .39)]
    fine = []; Q = [prof[0]] + prof + [prof[-1]]
    for a, b, c, d in zip(Q, Q[1:], Q[2:], Q[3:]):                        # a smooth line through the points
        for i in range(7): t = i / 7; fine.append(tuple(.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)))
    fine.append(prof[-1]); m = len(fine); nP = 19; n = 760; V, F = [], []
    for j, (r, z) in enumerate(fine):
        q = j / (m - 1); up = max(0, min(1, (q - .30) / .45)); up = up * up * (3 - 2 * up); amp = .060 * up * min(1, r / .17) ** .55; lean = 1.05 * up ** 1.5
        for i in range(n):                                                 # the columns of the mesh run along the folds, so their edges stay clean
            f = 2 * math.pi * i / n; t = f - lean; x = (nP * f / (2 * math.pi) + .22 * noise.noise(Vector((math.cos(f) * 1.3 + seed, math.sin(f) * 1.3, 0)))) % 1
            fold = (x / .80) ** .75 if x < .80 else .5 + .5 * math.cos(math.pi * (x - .80) / .20)           # climbs slowly, falls quickly: one fold lies over the next
            w = noise.noise(Vector((math.cos(t) * 1.5 + seed * 3, math.sin(t) * 1.5, z * 2))); rr = r * (1 + .035 * w) + amp * (fold - .55) * (1 if r > .1 else .5)
            V.append((rr * math.cos(t), rr * math.sin(t), z * (1 + .05 * w) + amp * .42 * fold))
    for j in range(m - 1):
        for i in range(n): a, b = j * n + i, j * n + (i + 1) % n; F.append((a, b, b + n, a + n))
    flour = P.bumpy(P.bumpy(P.vary(R.paint('#E2C69A', .36, coat=.3, Subsurface_Weight=.3, Subsurface_Scale=.04), .10), 7, .30, .03, 4), 90, .16, .003, 3); o = R.grid('dough', V, F, mat=[flour])
    meat = R.mesh('uv_sphere', P.bumpy(R.paint('#6A3F28', .35, coat=.5), 40, .8, .02, 5), segments=32, ring_count=16, radius=.11); meat.location.z = .335; meat.parent = o; o.location = at; o.rotation_euler.z = turn; o.scale = (size,) * 3; return o


def buuz(R):
    warm(R); R.ground('#7A3018'); wood = P.bumpy(R.skin('oak_veneer_03', tile=.7, tint='#8A5A3A', bump=1.4), 20, .1, .004, 3)
    R.lathe(P.crisp([(0, .03, 0), (.9, .03, 0), (.95, 0, 0), (1.05, 0, 0), (1.10, .03, 0), (1.34, .115, 0), (1.37, .14, 0), (1.34, .155, 0), (1.06, .085, 0), (0, .08, 0)]), [wood])
    dough(R, (0, -.42, .082), 1.3, .4); dough(R, (-.62, .30, .082), 4.1, 1.9, .96); dough(R, (.60, .32, .082), 7.7, 3.2, .98)
    R.contrast('Medium High Contrast', -.05); R.cam((0, -5.0, 3.4), aim=(0, 0, .18), lens=72)


def boot(R):
    warm(R); R.ground('#7A3018'); P.boot(R, at=(0, 0), size=1.5, turn=-28, dense=16); R.contrast('Medium High Contrast', -.05); R.cam((0, -5.2, 1.9), aim=(.03, 0, .665), lens=86)


def tea(R):
    warm(R); R.ground('#7A3018'); rn = random.Random(8)
    wood = P.bumpy(R.skin('oak_veneer_03', tile=.7, tint='#C98F55', bump=1.4), 20, .1, .004, 3); rim = R.paint('#DADBDD', .22, metal=1)
    R.lathe(P.crisp([(0, .05, 0), (.15, .05, 0), (.17, .0, 0), (.20, .0, 0), (.205, .045, 0), (.30, .09, 0), (.395, .18, 0), (.445, .30, 0), (.46, .385, 1), (.455, .40, 1), (.436, .398, 1), (.425, .30, 1), (.375, .195, 1), (.28, .11, 1), (.0, .075, 1)]), [wood, rim])
    R.lathe([(0, .318, 0), (.20, .318, 0), (.38, .320, 0), (.4255, .327, 0)], [R.paint('#C98E5C', .14, coat=.35, Subsurface_Weight=.5, Subsurface_Scale=.03)])
    gold = R.paint('#F2A51E', .05, coat=.8, Subsurface_Weight=.25, Subsurface_Scale=.02); got = []
    for _ in range(5000):                                                # drops of melted butter on the tea
        r = .006 + .030 * rn.random() ** 3.2; a, d = rn.uniform(0, 6.283), .395 * rn.random() ** .55; x, y = d * math.cos(a), d * math.sin(a)
        if d + r < .405 and len(got) < 150 and all(math.hypot(x - u, y - v) > r + s + .003 for u, v, s in got): got.append((x, y, r))
    for x, y, r in got: o = R.mesh('uv_sphere', gold, segments=40, ring_count=16, radius=r); o.scale.z = .26; o.location = (x, y, .3195 + .004 * (math.hypot(x, y) / .42) ** 4)
    R.contrast('Medium High Contrast', -.05); R.cam((0, -2.55, 2.1), aim=(0, 0, .22), lens=84)


def loupe(R):
    """a magnifying glass, only its frame: the opening has the radius 1, the picture is 4 wide and the opening is in its middle"""
    R.light('wooden_studio_15', power=.9, turn=60, tint='#FFF3E8'); R.soft((-4, -4, 4), size=3.5, power=520, color='#FFF1E0', aim=(0, 0, 0)); R.soft((4.5, -2, -1), size=2.5, power=220, color='#FFB98A', aim=(0, 0, 0)); R.soft((0, -9, 1.5), size=6, power=420, color='#FFF6EC', aim=(0, 0, 0))
    brass = P.bumpy(R.paint('#C08E3C', .24, metal=1), 30, .06, .003, 3); steel = R.paint('#2A1712', .35, metal=1); wood = P.upright(P.bumpy(R.skin('black_walnut_veneer_02', tile=.5, tint='#8E5C42', bump=1.2), 20, .1, .003, 3)); wood.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .5; C = lambda r, y=0: [(r * math.cos(a), y, r * math.sin(a)) for a in (2 * math.pi * i / 160 for i in range(160))]
    ring = R.lathe(P.crisp([(1.0, -.075, 0), (1.03, -.095, 0), (1.10, -.095, 0), (1.135, -.06, 0), (1.145, 0, 0), (1.135, .06, 0), (1.10, .095, 0), (1.03, .095, 0), (1.0, .075, 0), (1.0, -.075, 0)], .008), [brass]); ring.rotation_euler.x = math.pi / 2
    P.line(R, C(1.012), .016, steel, closed=True)
    h = R._add('handle', None, (0, 0, 0)); K = R.lathe(P.crisp([(0, 1.13, 0), (.060, 1.13, 0), (.060, 1.24, 0), (.095, 1.25, 0), (.105, 1.28, 0), (.100, 1.36, 0), (.088, 1.38, 0)], .006), [brass]); B = R.lathe([(.088, 1.38, 0), (.100, 1.40, 0), (.118, 1.52, 0), (.132, 1.70, 0), (.135, 1.90, 0), (.126, 2.10, 0), (.110, 2.26, 0), (.098, 2.33, 0), (.100, 2.37, 0), (.098, 2.42, 0), (.075, 2.455, 0), (.04, 2.47, 0), (0, 2.475, 0)], [wood])
    for o in (K, B): o.parent = h
    h.rotation_euler = (0, math.radians(225), 0)                          # the handle points down to the left
    R.contrast('Medium High Contrast', -.05); R.cam((0, -14, 0), aim=(0, 0, 0), lens=36 * 14 / 4)


def scene(R):
    globals()[PART](R)
    if MACRO:
        d = R.sc.camera.data; z, (u, v) = ZOOM[PART], SPOT[PART]; d.lens *= z; d.shift_x, d.shift_y = u * z, v * z
