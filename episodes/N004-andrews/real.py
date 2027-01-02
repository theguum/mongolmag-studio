# real-light pictures for N004 «Рой Чапман Эндрюс» (props3d; light and surfaces: Poly Haven, CC0; heights: USGS, Mapzen)
# PART=<name> KIND=… bash engine/real3d.sh episodes/N004-andrews/real.py <out.png | folder --frames a-b> --size WxH --samples N
import json, math, os, random
import bpy, bmesh
from mathutils import Vector, noise
import props3d as P
PART, KIND = os.environ.get('PART', 'nest'), os.environ.get('KIND', 'still')
HERE = os.path.dirname(os.path.abspath(__file__)); GEO = os.path.join(HERE, 'geo'); GEO48 = os.path.join(HERE, '..', 'L048-gazar-hudlult', 'geo')


def kids(o): return [o] + [c for k in o.children for c in kids(k)]


def where(R, name, pts):
    """prints where points of the scene stand in the picture (0…1 from the left / top)"""
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); print('WHERE', name, [[round(v.x, 4), round(1 - v.y, 4)] for v in (world_to_camera_view(R.sc, R.sc.camera, Vector(p)) for p in pts)], flush=True)


def fr(x, y, z, o=4): return noise.fractal(Vector((x, y, z)), .9, 2.1, o)


# ---------------------------------------------------------------- the nest in the red sandstone
def shell(R, cells=30, wide=.030):
    """old egg shell: cream and rust, fine cracks"""
    m = R.paint('#C9B393', .62); t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']; N, L = t.nodes.new, t.links.new
    co, oi, ad = N('ShaderNodeTexCoord'), N('ShaderNodeObjectInfo'), N('ShaderNodeVectorMath'); ad.operation = 'ADD'; cb = N('ShaderNodeCombineXYZ'); mu = N('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = 40
    L(oi.outputs['Random'], mu.inputs[0]); L(mu.outputs[0], cb.inputs[0]); L(mu.outputs[0], cb.inputs[1]); L(co.outputs['Object'], ad.inputs[0]); L(cb.outputs[0], ad.inputs[1])
    no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value, no.inputs['Detail'].default_value = 16, 7; L(ad.outputs[0], no.inputs['Vector'])
    rp = N('ShaderNodeValToRGB'); e = rp.color_ramp.elements; from real3d import lin
    e[0].position, e[0].color, e[1].position, e[1].color = .36, lin('#8E5B3E'), .62, lin('#DCCBAE'); q = e.new(.48); q.color = lin('#BFA07C'); L(no.outputs[0], rp.inputs[0])
    vo = N('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = cells; w2 = N('ShaderNodeTexNoise'); w2.inputs['Scale'].default_value = 20; mx0 = N('ShaderNodeMix'); mx0.data_type = 'VECTOR'; mx0.inputs[0].default_value = .05
    L(ad.outputs[0], w2.inputs['Vector']); L(ad.outputs[0], mx0.inputs[4]); L(w2.outputs[1], mx0.inputs[5]); L(mx0.outputs[1], vo.inputs['Vector'])
    mr = N('ShaderNodeMapRange'); mr.inputs[1].default_value, mr.inputs[2].default_value = .004, wide; L(vo.outputs[0], mr.inputs[0])
    mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = lin('#5A3424'); L(mr.outputs[0], mx.inputs[0]); L(rp.outputs[0], mx.inputs[7]); L(mx.outputs[2], b.inputs['Base Color'])
    bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = .5, .002; L(mr.outputs[0], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
    return P.bumpy(m, 260, .35, .0012, 3)


def egg(R, mat, seed=0, L=.19, W=.074, n=84, m=72):
    """a long egg (its length along z, the blunt end up) with the fine wavy ridges these eggs have"""
    V, F = [], []
    for j in range(m + 1):
        t = j / m; z = -math.cos(math.pi * t); r = math.sin(math.pi * t) * (1 + .10 * z) * (1 - .06 * math.cos(2 * math.pi * t))
        for i in range(n):
            a = 2 * math.pi * i / n; c, s = math.cos(a), math.sin(a); q = noise.noise(Vector((c * 7 + seed * 3.1, s * 7, z * 3.0))) + .6 * noise.noise(Vector((c * 15, s * 15 + seed, z * 6)))
            k = W / 2 * r * (1 + .05 * noise.noise(Vector((c * 1.2 + seed, s * 1.2, z * 1.1)))) + .0016 * max(0, 1 - abs(q) * 3.2) * min(1, r * 2); V.append((k * c, k * s, L / 2 * z))
        if j: F += [((j - 1) * n + i, (j - 1) * n + (i + 1) % n, j * n + (i + 1) % n, j * n + i) for i in range(n)]
    o = R.grid('egg', V, F, mat=[mat]); w = o.modifiers.new('w', 'WELD'); w.merge_threshold = 1e-5
    return o


def block(R, W, D, H, up, seed=1, N=300, M=120, K=34, tint='#EBBEA9', side='#FFD0C2'):
    """a piece of red sandstone cut out of the ground; up(x, y) = the height of its upper face"""
    top, wall = R.skin('sandstone_cracks', tile=1.25, tint=tint, bump=1.5), R.skin('cliff_side', tile=.95, tint=side, bump=1.5)

    def rim(a):
        c, s = math.cos(a), math.sin(a); r = (abs(c / (W / 2)) ** 3.2 + abs(s / (D / 2)) ** 3.2) ** (-1 / 3.2)
        return r * (1 + .045 * noise.noise(Vector((c * 2.2 + seed, s * 2.2, 5))) + .020 * noise.noise(Vector((c * 8, s * 8 + seed, 9))))
    A = [2 * math.pi * i / N for i in range(N)]; E = [rim(a) for a in A]; V, F, w = [(0, 0, up(0, 0))], [], []
    for j in range(1, M + 1):
        t = (j / M) ** .85
        for a, r in zip(A, E):
            x, y = r * t * math.cos(a), r * t * math.sin(a); V.append((x, y, up(x, y) - .016 * max(0, (t - .965) / .035) ** 2))
    F += [(0, 1 + i, 1 + (i + 1) % N) for i in range(N)]; w += [0] * N
    for j in range(1, M):
        b = 1 + (j - 1) * N; F += [(b + i, b + N + i, b + N + (i + 1) % N, b + (i + 1) % N) for i in range(N)]; w += [0] * N
    b0 = 1 + (M - 1) * N
    for k in range(1, K + 1):
        for i, (a, r) in enumerate(zip(A, E)):
            z0 = V[b0 + i][2]; z = z0 + (-H - z0) * k / K; c, s = math.cos(a), math.sin(a)
            g = .030 * noise.noise(Vector((seed, 3, z * 17))) + .045 * noise.noise(Vector((c * 3.5, s * 3.5, z * 6 + seed))) + .016 * noise.noise(Vector((c * 14, s * 14, z * 20))); q = r + (g - .02) * min(1, k / 3) - .05 * (k / K) ** 2; V.append((q * c, q * s, z))
        b = b0 + (k - 1) * N; F += [(b + i, b + N + i, b + N + (i + 1) % N, b + (i + 1) % N) for i in range(N)]; w += [1] * N
    return R.grid('block', V, F, mat=[top, wall], which=w)


def ring(seed=4):
    """where the eggs lie: pairs in two circles, the inner ends higher → (x, y, angle, tilt, lift)"""
    rn = random.Random(seed); out = []
    for n, r, tl, up in ((7, .320, 17, .004), (4, .150, 36, .034)):
        for i in range(n):
            for s in (-1, 1):
                a = 2 * math.pi * (i + .5 * (n == 4)) / n + s * (.155 if n == 7 else .30) + rn.uniform(-.03, .03); q = r * rn.uniform(.96, 1.05); out.append((q * math.cos(a), q * math.sin(a), a + s * -.04 + rn.uniform(-.06, .06), tl + rn.uniform(-4, 4), up))
    return out


def nestbed(E, seed=1, mound=.085):
    """height of the sandstone with the mound and the sand that lies against the eggs"""
    ax = [(x, y, math.cos(a), math.sin(a)) for x, y, a, *_ in E]

    def base(x, y):
        r = math.hypot(x, y); q = .5 + .5 * fr(x * 2.6 + seed, y * 2.6, 4, 3) + .35 * max(0, r - .40); st = math.floor(q * 4.5); u = q * 4.5 - st; led = (st + min(1, max(0, (u - .80) / .20)) ** 2) * .020 * min(1, max(0, (r - .44) / .08))      # low ledges round the nest
        return mound * math.exp(-(r / .30) ** 2.4) - .030 * math.exp(-((r - .50) / .09) ** 2) + led + .016 * fr(x * 2.2 + seed, y * 2.2, 1) + .010 * fr(x * 13, y * 13, seed, 5)

    def up(x, y):
        z = base(x, y)
        if math.hypot(x, y) < .60:
            for ex, ey, c, s in ax:
                u = (x - ex) * c + (y - ey) * s; v = -(x - ex) * s + (y - ey) * c
                if abs(u) < .16 and abs(v) < .10: z += .012 * math.exp(-(max(0, abs(u) - .07) / .03) ** 2 - (v / .045) ** 2)
        return z
    return base, up


def layeggs(R, E, base, skip=()):
    S = shell(R, 22, .05); kinds = [egg(R, S, i) for i in range(5)]; out = []
    for i, (x, y, a, tl, lift) in enumerate(E):
        if i in skip: continue
        q = bpy.data.objects.new('egg', kinds[i % 5].data); R.sc.collection.objects.link(q); w = q.modifiers.new('w', 'WELD'); w.merge_threshold = 1e-5
        t = math.radians(tl); q.rotation_euler = Vector((-math.cos(a) * math.cos(t), -math.sin(a) * math.cos(t), math.sin(t))).to_track_quat('Z', 'Y').to_euler(); q.location = (x, y, base(x, y) + .010 + lift * .4); k = 1 + .07 * math.sin(i * 7.3); q.scale = (k, k, 1 + .05 * math.sin(i * 3.1)); out.append(q)
    for o in kinds: o.hide_render = True
    return out


def crumbs(R, base, n=90, seed=3, area=(.75, .55), keep=.0):
    """little stones and pieces of shell"""
    rn = random.Random(seed); S, T = shell(R), R.skin('sandstone_cracks', tile=.5, tint='#D98A62', bump=1.6); st = []
    for k in range(4):
        o = R.mesh('ico_sphere', T, subdivisions=3, radius=1); [setattr(v, 'co', v.co * (1 + .45 * noise.noise(v.co * 1.3 + Vector((k * 5, 0, 0))))) for v in o.data.vertices]; o.hide_render = True; st.append(o)
    for i in range(n):
        x, y = rn.uniform(-1, 1) * area[0], rn.uniform(-1, 1) * area[1]
        if math.hypot(x, y) < keep: continue
        r = rn.choice((.005, .007, .010, .014, .022)); q = bpy.data.objects.new('st', st[i % 4].data); R.sc.collection.objects.link(q); q.scale = (r, r * .8, r * .6); q.rotation_euler = (rn.random() * 6, rn.random() * 6, rn.random() * 6); q.location = (x, y, base(x, y) + r * .25)
    for i in range(14):                                                                                        # curved bits of shell
        a, r = rn.random() * 6.28, rn.uniform(.50, .62); x, y = r * math.cos(a), r * math.sin(a) * .85; w = rn.uniform(.012, .024); g = 7; V = [((u / g - .5) * w * 2, (v / g - .5) * w * 1.5, -((u / g - .5) ** 2 + (v / g - .5) ** 2) * w * 1.6) for v in range(g + 1) for u in range(g + 1)]
        o = R.grid('bit', V, [(v * (g + 1) + u, v * (g + 1) + u + 1, (v + 1) * (g + 1) + u + 1, (v + 1) * (g + 1) + u) for v in range(g) for u in range(g) if (u, v) not in ((0, 0), (g - 1, 0), (0, g - 1), (1, 0))], mat=[S]); sd = o.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .0022; o.location = (x, y, base(x, y) + w * .42); o.rotation_euler = (rn.uniform(-.3, .3), rn.uniform(-.3, .3), rn.random() * 6)


def brush(R, at, turn, z, k=1):
    """the brush the diggers use"""
    wd, br = R.skin('oak_veneer_03', tile=.5, tint='#D89A5E', bump=1), R.paint('#B88A3E', .32, metal=1); Q = []
    h = R.lathe([(0, 0, 0), (.006, .001, 0), (.0085, .010, 0), (.0070, .050, 0), (.0095, .100, 0), (.0105, .125, 0), (.0100, .140, 0), (0, .140, 0)], [wd], seg=40); h.scale.y = .62; Q.append(h)
    f = R.lathe([(0, .137, 0), (.0115, .137, 0), (.0120, .142, 0), (.0115, .147, 0), (.0135, .166, 0), (.0130, .168, 0), (0, .168, 0)], [br], seg=48); f.scale = (1.15, .55, 1); Q.append(f)
    c = R.felted if False else P.felted(R, [[(0, 0, .165, .0125, .55), (0, 0, .195, .0150, .50)]], P.wool(R, '#3A2A20'), .0022, 2, 'hair'); c.scale.x = 1.15; Q.append(c); Q.append(P.fuzz(R, c, R.paint('#4A372A', .6), 5200, .040, .00035, (0, 0, 1.6), .12, lock=.3)); Q[-1].parent = c
    b = R._add('brush', None, (at[0], at[1], z)); [setattr(o, 'parent', b) for o in Q if o.parent is None]; b.rotation_euler = (math.radians(84), 0, math.radians(turn)); b.scale = (k,) * 3; return b


def desert(R):
    R.light('plains_sunset', power=.34, turn=205, tint='#EFEAF0'); R.sun(turn=-78, height=27, power=5.4, color='#FFE0BE', soft=1.6); R.soft((1.2, -4.6, 2.2), size=3, power=60, color='#FFE2C8', aim=(0, 0, .0), shine=False)
    R.contrast('Medium High Contrast', -.02)


def nest(R):
    desert(R); E = ring(); base, up = nestbed(E); block(R, 1.34, 1.12, .24, up); layeggs(R, E, base); crumbs(R, base, 90, area=(.60, .48), keep=.46); brush(R, (.56, -.455), -112, max(base(.56, -.455), base(.35, -.37)) + .018, 1.35)
    R.ground('#7A3018', 60).location.z = -.24; R.cam((0, -5.1, 3.7), aim=(0, -.01, -.04), lens=122)


# ---------------------------------------------------------------- one egg for sale
def gavel(R, at, turn, k=1):
    """the wooden hammer of an auction and its little round block"""
    W = R.skin('black_walnut_veneer_02', tile=.35, tint='#A8714E', bump=1); B = P.bumpy(R.paint('#B88A3E', .30, metal=1), 30, .1, .004, 3); W.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .35
    hd = R.lathe([(0, -.060, 0), (.030, -.060, 0), (.0335, -.056, 0), (.0345, -.046, 0), (.0335, -.036, 0), (.029, -.031, 0), (.0275, -.022, 0), (.0275, .022, 0), (.029, .031, 0), (.0335, .036, 0), (.0345, .046, 0), (.0335, .056, 0), (.030, .060, 0), (0, .060, 0)], [W], seg=96)
    bd = R.lathe([(.0278, -.012, 0), (.0296, -.010, 0), (.0296, .010, 0), (.0278, .012, 0)], [B], seg=96); hn = R.lathe([(0, .020, 0), (.0085, .020, 0), (.0080, .060, 0), (.0100, .120, 0), (.0118, .170, 0), (.0100, .200, 0), (.0125, .214, 0), (.0100, .228, 0), (0, .231, 0)], [W], seg=64)
    hd.rotation_euler.y = bd.rotation_euler.y = math.radians(90); hn.rotation_euler.x = math.radians(90); g = R._add('gavel', None, (at[0], at[1], at[2] if len(at) > 2 else 0))
    for o in (hd, bd, hn): o.parent = g
    g.rotation_euler.z = math.radians(turn); g.scale = (k,) * 3; return g


def tag(R, words, at, size, turn, tilt=0, paper='#F0E0C4'):
    """a paper label with a hole and a string, standing; gives the handle and the place of the hole"""
    w, h = size; c = bpy.data.curves.new('tag', 'CURVE'); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth = '2D', 'BOTH', .0009, .0004; sp = c.splines.new('POLY'); q = .26 * h; pts = [(-w / 2 + q, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2 + q, h / 2), (-w / 2, h / 2 - q), (-w / 2, -h / 2 + q)]
    sp.points.add(5); sp.use_cyclic_u = True; [setattr(p, 'co', (x, y, 0, 1)) for p, (x, y) in zip(sp.points, pts)]; ho = c.splines.new('POLY'); ho.points.add(23); ho.use_cyclic_u = True; [setattr(p, 'co', (-w / 2 + q * .72 + .05 * h * math.cos(-i / 24 * 6.283), .05 * h * math.sin(-i / 24 * 6.283), 0, 1)) for i, p in enumerate(ho.points)]
    c.materials.append(P.bumpy(R.paint(paper, .8), 60, .25, .002, 5)); o = R._add('tag', c); o.rotation_euler.x = math.radians(90); g = R._add('label', None, at); o.parent = g; br = R.lathe([(.052 * h, -.0016, 0), (.095 * h, -.0016, 0), (.100 * h, 0, 0), (.095 * h, .0016, 0), (.052 * h, .0016, 0), (.052 * h, -.0016, 0)], [R.paint('#B88A3E', .32, metal=1)], seg=48); br.rotation_euler.x = math.radians(90); br.location = (-w / 2 + q * .72, 0, 0); br.parent = g
    t = R.text(words, (w * .06, -.0016, -.235 * h), .62 * h, R.paint('#3A1712', .7), depth=.0003); t.parent = g; g.rotation_euler = (math.radians(tilt), 0, math.radians(turn)); return g, (-w / 2 + q * .72, 0, 0)


def sale(R):
    """one egg on a turned stand, a label on a string, the hammer of the auction"""
    R.light('wooden_studio_15', power=.55, turn=60, tint='#FFF3E8'); R.soft((-2.2, -2.0, 2.3), size=1.5, power=70, color='#FFF1E0', aim=(0, 0, .15)); R.soft((2.0, 1.4, 1.6), size=1.0, power=46, color='#FFB98A', aim=(0, 0, .2)); R.contrast('Medium High Contrast', -.05)
    W = R.skin('black_walnut_veneer_02', tile=.5, tint='#A8714E', bump=1); W.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .35; B = P.bumpy(R.paint('#B88A3E', .28, metal=1), 30, .1, .004, 3)
    R.lathe([(0, 0, 0), (.112, 0, 0), (.118, .004, 0), (.118, .012, 0), (.112, .018, 0), (.100, .021, 0), (.094, .030, 0), (.070, .036, 0), (.050, .040, 0), (.034, .050, 0), (.026, .064, 0), (.030, .078, 0), (.040, .086, 0), (.046, .092, 0), (.042, .094, 0), (0, .080, 0)], [W], seg=160); R.lathe([(.0455, .089, 0), (.0490, .0905, 0), (.0490, .0950, 0), (.0455, .0965, 0), (.0430, .0950, 0), (.0430, .0905, 0), (.0455, .089, 0)], [B], seg=128)
    e = egg(R, shell(R), 2, n=200, m=170); e.location = (0, 0, .176); e.rotation_euler = (math.radians(4), math.radians(-5), .6)
    g, h = tag(R, '5 000 $', (.155, -.100, .078), (.185, .085), -12, -14); bpy.context.view_layer.update(); q = g.matrix_world @ Vector(h); s = R.paint('#C23A22', .8)
    P.line(R, [tuple(q.lerp(Vector((.030, -.046, .1005)), t) + Vector((0, -.004 * math.sin(math.pi * t), .010 * math.sin(math.pi * t)))) for t in [i / 16 for i in range(17)]], .0014, s); P.line(R, [(.0500 * math.cos(a), .0500 * math.sin(a), .1000) for a in [6.283 * i / 48 for i in range(48)]], .0014, s, closed=True)
    gavel(R, (-.190, -.115, .0345), -30, .92); R.lathe([(0, 0, 0), (.050, 0, 0), (.053, .004, 0), (.053, .012, 0), (.048, .017, 0), (0, .017, 0)], [W], seg=96).location = (-.235, .080, 0)
    R.ground('#7A3018', 60); R.cam((0, -2.1, .62), aim=(-.006, 0, .128), lens=106)


# ---------------------------------------------------------------- the floor of the museum
def suds(R, at, r, n=520, seed=4):
    """soap foam heaped up in a bucket: many small bubbles"""
    rn = random.Random(seed); m = R.paint('#FFFFFF', .18, coat=.6, Subsurface_Weight=.25, Subsurface_Radius=(.02, .02, .02)); b = R.mesh('uv_sphere', m, segments=24, ring_count=14, radius=1); b.hide_render = True
    for i in range(n):
        a, q = rn.random() * 6.283, math.sqrt(rn.random()) * r; z = .050 * (1 - (q / r) ** 2) + .018 * math.sin(a * 3) * (q / r); k = rn.choice((.008, .011, .014, .018, .024)); o = bpy.data.objects.new('b', b.data); R.sc.collection.objects.link(o); o.location = (at[0] + q * math.cos(a), at[1] + q * math.sin(a), at[2] + z + rn.uniform(-.006, .006)); o.scale = (k, k, k * .9)


def mop(R):
    """a piece of a polished museum floor, half of it still wet, with a bucket and a mop"""
    R.light('wooden_studio_15', power=.55, turn=60, tint='#FFF3E8'); R.soft((-2.8, 1.6, 3.0), size=2.0, power=150, color='#FFF1E0', aim=(0, 0, .1)); R.soft((2.8, -1.6, 2.4), size=1.5, power=70, color='#FFC79A', aim=(0, 0, .3)); R.contrast('Medium High Contrast', -.05)
    W, D, H = 1.62, 1.12, .07; fl = R.skin('herringbone_parquet', tile=1.5, tint='#F0C29C', bump=.8); b = fl.node_tree.nodes['Principled BSDF']; t = fl.node_tree; N, L = t.nodes.new, t.links.new
    co, sx, no, ad, rp = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeTexNoise'), N('ShaderNodeMath'), N('ShaderNodeValToRGB'); no.inputs['Scale'].default_value, no.inputs['Detail'].default_value = 2.6, 3; mu = N('ShaderNodeMath'); mu.operation = 'MULTIPLY_ADD'; mu.inputs[1].default_value, mu.inputs[2].default_value = .9, -.45
    L(co.outputs['Object'], sx.inputs[0]); L(co.outputs['Object'], no.inputs['Vector']); L(no.outputs[0], mu.inputs[0]); L(sx.outputs[0], ad.inputs[0]); L(mu.outputs[0], ad.inputs[1]); L(ad.outputs[0], rp.inputs[0]); e = rp.color_ramp.elements; e[0].position, e[1].position = .02, .10; L(rp.outputs[0], b.inputs['Coat Weight']); b.inputs['Coat Roughness'].default_value = .02; b.inputs['Coat IOR'].default_value = 1.6
    V = []; q = .16; c = bpy.data.curves.new('slab', 'CURVE'); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution = '2D', 'BOTH', H / 2 - .008, .008, 4; pts = [(sx_ * (W / 2 - q) + q * math.cos(a), sy_ * (D / 2 - q) + q * math.sin(a)) for sx_, sy_, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for a in [math.radians(a0 + 90 * i / 12) for i in range(13)]]
    sp = c.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True; [setattr(p, 'co', (*xy, 0, 1)) for p, xy in zip(sp.points, pts)]; c.materials.append(fl); o = R._add('slab', c); o.location.z = -H / 2
    bk = R.obj('wooden_bucket_02', size=.56, turn=25, at=(-.33, .12)); suds(R, (-.33, .12, .285), .185)
    wd = R.skin('oak_veneer_03', tile=.6, tint='#D9A067', bump=1); ct = P.bumpy(R.paint('#E9DDC8', .95, Sheen_Weight=.3), 160, .5, .003, 3); rn = random.Random(5); hx, hy = .34, -.16; top = Vector((-.06, .22, 1.16)); foot = Vector((hx, hy, .115)); d = (top - foot).normalized()
    P.line(R, [tuple(foot + d * (i * 1.24 / 6)) for i in range(7)], .0125, wd); k = R.lathe([(0, -.02, 0), (.030, -.02, 0), (.036, 0, 0), (.034, .05, 0), (.020, .075, 0), (0, .075, 0)], [R.paint('#9AA0A4', .35, metal=1)], seg=64); k.location = foot; k.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    c = bpy.data.curves.new('strings', 'CURVE'); c.dimensions, c.bevel_depth, c.bevel_resolution, c.use_fill_caps = '3D', .0058, 3, True
    for i in range(150):
        a, R1 = rn.random() * 6.283, rn.uniform(.10, .235) * (1.12 if rn.random() < .25 else 1); px, py = math.cos(a), math.sin(a) * .9; z0 = .125 + rn.uniform(-.01, .01); sw = rn.uniform(-.5, .5); P0 = [(.018, z0), (.050, z0 - .008 + rn.uniform(-.006, .008)), (.085, .062 + rn.uniform(0, .02)), (.085 + (R1 - .085) * .35, .016 + rn.uniform(0, .018)), (.085 + (R1 - .085) * .7, .007 + rn.uniform(0, .010)), (R1, .006 + rn.uniform(0, .004))]
        sp = c.splines.new('NURBS'); sp.points.add(len(P0) - 1); sp.use_endpoint_u, sp.order_u, sp.resolution_u = True, 4, 6
        for j, (r, z) in enumerate(P0): w_ = a + sw * (j / 5) ** 2; sp.points[j].co = (hx + r * math.cos(w_), hy + r * math.sin(w_) * .9, z, 1)
    c.materials.append(ct); R._add('strings', c)
    q = R.soft((.9, 4.6, 2.3), size=2.6, power=17, color='#FFEAD2', aim=(.2, 0, 0)); q.visible_camera = False
    R.ground('#7A3018', 60).location.z = -H; R.cam((0, -5.6, 2.25), aim=(.0, 0, .40), lens=98)


# ---------------------------------------------------------------- what the boy from Beloit taught himself
def owl(R):
    """a hand-felted owl on a stand, as if prepared for a museum"""
    R.light('wooden_studio_15', power=.62, turn=60, tint='#FFF3E8'); R.soft((-2.6, -2.4, 2.8), size=2.0, power=130, color='#FFF1E0', aim=(0, 0, .5)); R.soft((2.4, 1.6, 2.0), size=1.3, power=90, color='#FFB98A', aim=(0, 0, .5)); R.contrast('Medium High Contrast', -.05)
    wal = R.skin('black_walnut_veneer_02', tile=.7, tint='#A8714E', bump=1); wal.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = .3; R.lathe([(0, 0, 0), (.255, 0, 0), (.265, .008, 0), (.265, .034, 0), (.252, .046, 0), (.236, .050, 0), (0, .050, 0)], [wal], seg=160)
    bark = P.bumpy(R.paint('#6B4A36', .9), 22, .9, .03, 7, (1, 1, .3)); br = P.felted(R, [[(.0, .0, .03, .048), (-.01, .0, .14, .040), (.0, .0, .25, .038)], [(.0, 0, .235, .040), (-.14, .02, .255, .034), (-.27, .03, .300, .026), (-.34, .03, .345, .018)], [(.0, 0, .235, .040), (.13, .0, .250, .034), (.24, -.02, .240, .026), (.30, -.02, .225, .020)]], bark, .008, 3, 'branch')
    A, B, C, D, E = (P.wool(R, c) for c in ('#8C6646', '#E3CFAE', '#5B3F2E', '#F0E2C8', '#D9A05A')); hp = lambda c: R.paint(c, .65, Sheen_Weight=.15); Q = []
    body = P.felted(R, [[(0, .01, .42, .135, .92), (0, 0, .55, .168, .90), (0, .005, .68, .150, .90)], [(0, -.01, .80, .150, .86), (0, -.015, .875, .135, .88)], [(0, .06, .36, .075, .7), (0, .10, .22, .050, .5), (0, .11, .12, .036, .4)]], A, .0095, 4, 'owl'); Q += [body, P.fuzz(R, body, hp('#8C6646'), 30000, .030, .0009, (0, .15, -.9), .35, lock=.6, fq=46), P.fuzz(R, body, hp('#7A563A'), 26000, .026, .0009, (0, .75, .12), .35, lambda x, y, z: (z > .86) * 1., lock=.6, fq=46)]
    bib = P.felted(R, [[(0, -.085, .42, .088, .62), (0, -.105, .55, .108, .55), (0, -.088, .67, .092, .55)]], B, .008, 4, 'bib'); Q += [bib, P.fuzz(R, bib, hp('#E3CFAE'), 15000, .030, .0009, (0, -.15, -.9), .35, lock=.6, fq=46)]
    rn = random.Random(2)
    for z, n, w in ((.645, 4, .070), (.590, 5, .088), (.535, 5, .092), (.480, 5, .082), (.430, 3, .050)):                     # dark drops on the chest
        for i in range(n):
            x = (i / (n - 1) - .5) * 2 * w + rn.uniform(-.007, .007); z += rn.uniform(-.007, .007); y = -.165 + .30 * x * x / w * .4 - .006; q = P.felted(R, [[(x, y - .012 * (1 - abs(x) / .12), z + .018, .006, 1), (x, y - .012 * (1 - abs(x) / .12), z - .004, .0125, .8)]], C, .0035, 1, 'drop'); Q += [q, P.fuzz(R, q, hp('#5B3F2E'), 260, .012, .0007, (0, -.1, -.8), .3)]
    for s in (1, -1):
        w = P.felted(R, [[(.140 * s, .005, .715, .052, .9), (.172 * s, .020, .60, .070, .75), (.160 * s, .060, .46, .056, .6), (.110 * s, .105, .32, .032, .5), (.080 * s, .125, .24, .012, .5)]], C, .008, 4, 'wing'); Q += [w, P.fuzz(R, w, hp('#5B3F2E'), 11000, .030, .0009, (0, .25, -.95), .25, lock=.6, fq=52)]
        f = P.felted(R, [[(.060 * s, -.118, .838, .060, .42)]], D, .0055, 3, 'face'); Q += [f, P.fuzz(R, f, hp('#F0E2C8'), 9000, .020, .0007, (0, -.05, -.12), .5, lock=.5, fq=60)]
        rim = P.felted(R, [[(.060 * s + .066 * math.cos(a), -.114 + .004, .838 + .068 * math.sin(a), .0085) for a in [6.283 * i / 30 for i in range(31)]]], C, .005, 2, 'rim'); Q += [rim, P.fuzz(R, rim, hp('#5B3F2E'), 1500, .010, .0006, (0, 0, 0), .5)]
        e1 = R.mesh('uv_sphere', R.paint('#E8861E', .10, coat=1), segments=48, ring_count=24, radius=.0300); e1.location = (.058 * s, -.137, .842); e2 = R.mesh('uv_sphere', R.paint('#0A0605', .05, coat=1), segments=48, ring_count=24, radius=.0195); e2.location = (.056 * s, -.1520, .842); Q += [e1, e2]
        t = P.felted(R, [[(.088 * s, -.030, .955, .034, .7), (.112 * s, -.028, 1.005, .020, .7), (.128 * s, -.024, 1.050, .007, .7)]], C, .006, 2, 'tuft'); Q += [t, P.fuzz(R, t, hp('#5B3F2E'), 1900, .020, .0008, (.3 * s, 0, 1.0), .2)]
        for j in (-1, 0, 1): Q.append(P.felted(R, [[(.055 * s + .020 * j, -.030, .298, .016), (.055 * s + .026 * j, -.062, .276, .014), (.055 * s + .028 * j, -.072, .242, .008)]], E, .004, 2, 'toe'))
    bk = P.felted(R, [[(0, -.142, .825, .020, .8), (0, -.168, .800, .014, .8), (0, -.172, .772, .006, .8)]], R.paint('#3A2A22', .35, coat=.4), .004, 2, 'beak'); Q.append(bk)
    h = R._add('owl', None); [setattr(o, 'parent', h) for o in Q if o.parent is None]; h.rotation_euler.z = math.radians(-14); h.location = (.0, .01, .0)
    R.ground('#7A3018', 60); R.cam((0, -4.6, 1.15), aim=(0, 0, .535), lens=118)


# ---------------------------------------------------------------- the "thief" that was a parent
def feather(R, mats, L, w, bend=.18, tip=.72):
    """one big felt feather along +x, its root at 0, a light tip"""
    n, m = 22, 6; V = []
    for i in range(n + 1):
        t = i / n; hw = w / 2 * min(1, .16 + (t / .30) ** .8) * (math.sqrt(max(0, 1 - ((t - .70) / .30) ** 2)) if t > .70 else 1); z = -bend * L * t * t
        for j in range(m + 1): u = j / m * 2 - 1; V.append((L * t, hw * u, z - .22 * hw * u * u + .0016 * math.sin(t * 60 + abs(u) * 9)))
    o = R.grid('feather', V, [(i * (m + 1) + j, (i + 1) * (m + 1) + j, (i + 1) * (m + 1) + j + 1, i * (m + 1) + j + 1) for i in range(n) for j in range(m)], mat=mats, which=[int(i / n > tip) for i in range(n) for _ in range(m)]); sd = o.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .006; sd.offset = 0
    q = R.grid('quill', [(L * .97 * t, .0030 * (1 - .8 * t) * math.cos(a), -bend * L * t * t + .004 + .0030 * (1 - .8 * t) * math.sin(a)) for t in [i / 16 for i in range(17)] for a in [6.283 * k / 8 for k in range(8)]], [(i * 8 + k, i * 8 + (k + 1) % 8, (i + 1) * 8 + (k + 1) % 8, (i + 1) * 8 + k) for i in range(16) for k in range(8)], mat=[mats[2]]); q.parent = o; return o


def raptor(R, at=(0, 0, 0), turn=-50, size=1):
    """a hand-felted Oviraptor sitting on its nest, the feathered arms spread over the eggs; looks to +x"""
    C = dict(body='#A8643A', dark='#5A3222', light='#EAD5B4', face='#4D6873', crest='#E8632F', beak='#33261F', leg='#6B5A50'); M = {k: P.wool(R, c) for k, c in C.items()}; hp = lambda k: R.paint(C[k], .65, Sheen_Weight=.15); Q = []
    def part(chains, k, v, n, L, lay, sm=4, curl=.35, lock=.6, fq=46, where=None, r=.0009): o = P.felted(R, chains, M[k], v, sm, k); Q.extend([o, P.fuzz(R, o, hp(k), n, L, r, lay, curl, where, lock=lock, fq=fq)]); return o
    b = part([[(-.34, 0, .350, .150, .95), (-.16, 0, .345, .205, 1), (.06, 0, .355, .215, .95), (.23, 0, .395, .165, .90)], [(.25, 0, .44, .130, .88), (.37, 0, .58, .090, .85), (.405, 0, .73, .068, .85), (.400, 0, .87, .062, .88), (.415, 0, .955, .066, .85)],
              [(-.38, 0, .370, .120, .95), (-.58, 0, .405, .080), (-.78, 0, .460, .050), (-.93, 0, .505, .028)]], 'body', .0105, 42000, .038, (-.75, 0, -.30))
    Q.append(P.fuzz(R, b, hp('dark'), 15000, .042, .0010, (-.85, 0, .05), .35, lambda x, y, z: ((abs(y) < .075) & (z > .44) & (x < .36)) | ((x < .30) & (x > .2) & (abs(y) < .05) & (z > .6)), lock=.6, fq=40))
    part([[(.335, 0, .36, .105, .85), (.395, 0, .48, .082, .80), (.445, 0, .60, .055, .80), (.452, 0, .72, .043, .8), (.445, 0, .83, .038, .8)]], 'light', .008, 13000, .030, (-.10, 0, -.9))
    part([[(.420, 0, .985, .078, .80), (.500, 0, .975, .066, .76), (.560, 0, .955, .046, .72)]], 'face', .0060, 9000, .009, (-.5, 0, -.1), 3, .4, .4, 60, r=.0006)
    part([[(.395, 0, 1.055, .040, .42), (.440, 0, 1.105, .044, .36), (.500, 0, 1.105, .038, .34), (.550, 0, 1.055, .030, .34), (.575, 0, 1.000, .020, .4)]], 'crest', .0055, 5000, .008, (-.3, 0, .2), 3, .4, .4, 60, r=.0006)
    Q.append(P.felted(R, [[(.560, 0, .965, .046, .62), (.615, 0, .945, .034, .58), (.650, 0, .905, .017, .6), (.655, 0, .880, .006, .6)], [(.545, 0, .912, .030, .62), (.600, 0, .893, .020, .58), (.625, 0, .885, .010, .6)]], R.paint(C['beak'], .38, coat=.35), .0045, 2, 'beak'))
    for s in (1, -1):
        e = R.mesh('uv_sphere', R.paint('#E8A22E', .10, coat=1), segments=48, ring_count=24, radius=.0225); e.location = (.497, .0455 * s, 1.000); q = R.mesh('uv_sphere', R.paint('#0A0605', .05, coat=1), segments=48, ring_count=24, radius=.0140); q.location = (.503, .0575 * s, 1.001); Q += [e, q]
        part([[(-.06, .150 * s, .330, .120, .8), (.10, .215 * s, .280, .085, .8), (.20, .235 * s, .235, .055)]], 'body', .009, 9000, .032, (-.7, 0, -.35))
        Q.append(P.felted(R, [[(.20, .235 * s, .225, .040), (.04, .262 * s, .150, .030), (-.02, .268 * s, .128, .027)], [(-.02, .268 * s, .128, .027), (.12, .275 * s, .118, .024), (.20, .275 * s, .112, .020)]] + [[(.17, .275 * s, .114, .018), (.27, (.275 + dy) * s, .108, .0145), (.315, (.275 + dy * 1.4) * s, .104, .010)] for dy in (-.045, 0, .045)], M['leg'], .006, 2, 'leg'))
        A = [(.17, .150 * s, .420, .080, 1), (.02, .300 * s, .375, .062), (-.06, .415 * s, .325, .046), (.10, .505 * s, .270, .036), (.24, .550 * s, .225, .030)]; part([A], 'body', .0075, 9000, .026, (-.4, .35 * s, -.3))
        Q.append(P.felted(R, [[(.24, .550 * s, .225, .024), (.30, .555 * s, .205, .018)]] + [[(.29, (.555 + dy) * s, .207, .013), (.35, (.555 + 1.6 * dy) * s, .185, .011), (.385, (.555 + 1.8 * dy) * s, .155, .006)] for dy in (-.022, 0, .022)], M['leg'], .0045, 2, 'hand'))
        fm = [M['body'], M['light'], M['dark']]; N = 13
        for i in range(N):                                                                                   # the fan of the arm: from the elbow backwards to the hand forwards
            t = i / (N - 1); k = t * 2; p0, p1 = (A[2], A[3]) if k < 1 else (A[3], A[4]); u = k % 1 if k < 2 else 1; root = Vector([p0[j] + (p1[j] - p0[j]) * u for j in range(3)]); an = math.radians(178 - 118 * t); d = Vector((math.cos(an), math.sin(an) * s, -.42 - .12 * math.sin(math.pi * t))); L = .32 - .07 * t
            f = feather(R, fm, L, .088, .12, .80); f.location = root + Vector((0, 0, -.006 - .004 * (i % 2))); f.rotation_euler = d.to_track_quat('X', 'Z').to_euler(); Q.append(f)
        for i in range(9):                                                                                   # a second, shorter row above
            t = i / 8; k = t * 2; p0, p1 = (A[2], A[3]) if k < 1 else (A[3], A[4]); u = k % 1 if k < 2 else 1; root = Vector([p0[j] + (p1[j] - p0[j]) * u for j in range(3)]); an = math.radians(170 - 105 * t); d = Vector((math.cos(an), math.sin(an) * s, -.30)); f = feather(R, [M['dark'], M['body'], M['dark']], .17, .070, .14, .62); f.location = root + Vector((0, 0, .016)); f.rotation_euler = d.to_track_quat('X', 'Z').to_euler(); Q.append(f)
    for i in range(11):                                                                                      # the fan of the tail
        a = math.radians(180 + (i - 5) * 15); f = feather(R, [M['body'], M['light'], M['dark']], .32 - .012 * abs(i - 5), .088, -.06, .78); f.location = (-.80 - .006 * abs(5 - i), .010 * (i - 5), .470 + .003 * (i % 2)); f.rotation_euler = Vector((math.cos(a), math.sin(a), .22)).to_track_quat('X', 'Z').to_euler(); Q.append(f)
    h = R._add('raptor', None, at); [setattr(o, 'parent', h) for o in Q if o.parent is None]; h.rotation_euler.z = math.radians(turn); h.scale = (size,) * 3; return h


def brood(R):
    desert(R); E = ring(); base, up = nestbed(E); block(R, 1.66, 1.36, .24, up); layeggs(R, E, base); crumbs(R, base, 90, area=(.74, .60), keep=.48); raptor(R, (-.10, .06, -.02), -48, 1)
    R.ground('#7A3018', 60).location.z = -.24; R.cam((0, -5.6, 2.35), aim=(-.02, 0, .33), lens=88)


# ---------------------------------------------------------------- a five minutes' walk (September 1922)
def edge(R):
    """the plain breaks off: gers and a herder on the left, a man at the rim of a deep red basin on the right"""
    R.light('plains_sunset', power=.36, turn=205, tint='#EFEAF0'); R.sun(turn=50, height=31, power=5.2, color='#FFE0BE', soft=1.4); R.soft((-1.6, -4.6, 2.6), size=3, power=70, color='#FFE2C8', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', -.02)
    X0, H = .18, .62
    rim = lambda y: X0 + .11 * math.sin(y * 5.2 + .6) + .05 * math.sin(y * 13 + 2) + .025 * math.sin(y * 31)
    def up(x, y):
        plain = .018 * fr(x * 1.6 + 3, y * 1.6, 5) + .005 * fr(x * 9, y * 9, 2, 5); d = x - rim(y) + .020 * fr(x * 9, y * 9, 8); u = min(1, max(0, d / .26)); n = 5; st = math.floor(u * n); w = u * n - st; z = -(st + min(1, max(0, (w - .55) / .45)) ** 1.6) / n * H        # the wall goes down in ledges
        floor = .030 * fr(x * 3, y * 3, 9) + .012 * fr(x * 12, y * 12, 4, 5)
        for cx, cy, r, h in ((.62, .20, .085, .40), (.80, -.10, .060, .27), (.56, -.30, .050, .20), (.98, .26, .070, .30)):                                                                                                                       # towers of red stone left standing below
            q = math.hypot(x - cx, (y - cy) * 1.1) + .016 * fr(x * 16, y * 16, cx * 9); floor += h * min(1, max(0, (r * 1.75 - q) / (r * .75))) ** .7
        return plain * (1 - u) + z + floor * u if d > 0 else plain
    b = block(R, 2.5, 1.20, .84, up, seed=6, N=520, M=300, K=42, tint='#E59A78')
    G = lambda rn: (lambda x, y: (x, y, up(x, y) - .004) if x < rim(y) - .02 and abs(x / 1.24) ** 3.2 + abs(y / .59) ** 3.2 < .90 and math.hypot(x + .86, y - .20) > .25 and math.hypot(x + .38, y - .36) > .16 and noise.noise(Vector((x * 3.2, y * 3.2, 1))) + rn.random() * .9 > .25 else None)(rn.uniform(-1.24, .3), rn.uniform(-.6, .6))
    P.grass(R, 30000, G, h=(.012, .050), colors=('#E3C588', '#CFA964', '#B58F50'), r=.0024)
    P.ger(R, (-.86, .20, up(-.86, .20) - .004), .46, 18); P.ger(R, (-.38, .36, up(-.38, .36) - .004), .30, -12)
    HT = [(0, 0, 0), (.168, .004, 0), (.176, .010, 0), (.170, .016, 0), (.112, .018, 0), (.104, .030, 0), (.098, .085, 0), (.080, .108, 0), (.030, .100, 0), (0, .100, 0)]
    def man(pose, x, y, size, turn, top, pants, felt):                                                                       # a traveller in a brimmed hat
        P.figure(R, pose, (x, y, up(x, y)), size, turn, top=top, pants=pants, hair='#3A2618', shoes='#3A2A20'); q = R.lathe(HT, [P.wool(R, felt)], seg=64); q.scale = (size * 1.02,) * 3; q.location = (x + .010 * size * math.cos(math.radians(turn)), y + .010 * size * math.sin(math.radians(turn)), up(x, y) + .885 * size); q.rotation_euler = (math.radians(4), math.radians(5), math.radians(turn))
    P.person(R, (-.57, -.13, up(-.57, -.13)), .225, -20, deel='#2F5E8C'); man('wave', -.37, -.20, .235, 158, '#9A7A50', '#4A4038', '#B89468'); man('stand', .075, -.205, .245, -24, '#E8632F', '#3A4766', '#C9A87A')
    dk, br = R.paint('#2A1C16', .5), R.paint('#B88A3E', .32, metal=1); cx, cy = -.045, -.300; z = up(cx, cy) + .165                                                                    # the photographer's camera on three legs
    for k in range(3): u = math.radians(40 + 120 * k); P.line(R, [(cx, cy, z), (cx + .070 * math.cos(u), cy + .070 * math.sin(u), up(cx, cy) - .004)], .0038, R.paint('#9A6A3C', .55))
    c = P.box(R, (.052, .050, .052), (cx, cy, z + .024), dk, .006, 20); l = R.mesh('cylinder', br, radius=.014, depth=.030, vertices=40); l.rotation_euler = (0, math.radians(90), math.radians(20)); l.location = (cx + .034, cy + .012, z + .024)
    sx, sy = .800, -.100; sk = P.felted(R, [[(-.034, 0, .020, .020, 1.25), (-.010, 0, .014, .017), (.016, 0, .010, .013), (.036, 0, .002, .0065)], [(-.030, 0, .016, .018), (-.052, 0, .030, .012, 1.9)], [(.006, .012, .004, .008), (.012, .012, -.006, .005)], [(.006, -.012, .004, .008), (.012, -.012, -.006, .005)]], R.paint('#F6EEDD', .6), .0022, 2, 'skull')          # the white skull on top of a red pillar
    sk.location = (sx, sy, up(sx, sy) + .006); sk.rotation_euler.z = math.radians(-140); sk.scale = (1.15,) * 3
    R.ground('#7A3018', 60).location.z = -.84; R.cam((.55, -6.4, 3.25), aim=(.03, 0, -.19), lens=94); where(R, 'edge', [(sx, sy, up(sx, sy) + .02), (.075, -.205, .24), (-.37, -.20, .24)])


# ---------------------------------------------------------------- what they believed in 1923
def sneak(R, at=(0, 0, 0), turn=-25, size=1, D=.40, look=-24):
    """the same animal on its feet, an egg held to its chest; looks to +x, the head a little towards us"""
    from mathutils import Matrix
    C = dict(body='#A8643A', dark='#5A3222', light='#EAD5B4', face='#4D6873', crest='#E8632F', beak='#33261F', leg='#6B5A50'); M = {k: P.wool(R, c) for k, c in C.items()}; hp = lambda k: R.paint(C[k], .65, Sheen_Weight=.15); Q, H = [], []
    def part(chains, k, v, n, L, lay, sm=4, curl=.35, lock=.6, fq=46, where=None, r=.0009, to=None): o = P.felted(R, chains, M[k], v, sm, k); (Q if to is None else to).extend([o, P.fuzz(R, o, hp(k), n, L, r, lay, curl, where, lock=lock, fq=fq)]); return o
    up = lambda ch: [tuple([p[0], p[1], p[2] + D, *p[3:]]) for p in ch]
    b = part([up([(-.34, 0, .345, .135, .90), (-.16, 0, .335, .178, .95), (.06, 0, .345, .185, .92), (.22, 0, .395, .150, .90)]), up([(.24, 0, .44, .120, .88), (.36, 0, .57, .086, .85), (.400, 0, .72, .066, .85), (.398, 0, .86, .061, .88), (.415, 0, .955, .066, .85)]),
              up([(-.38, 0, .360, .110, .95), (-.58, 0, .395, .076), (-.78, 0, .470, .048), (-.93, 0, .540, .028)])], 'body', .0105, 42000, .036, (-.75, 0, -.30))
    Q.append(P.fuzz(R, b, hp('dark'), 15000, .040, .0010, (-.85, 0, .05), .35, lambda x, y, z: ((abs(y) < .075) & (z > .44 + D) & (x < .36)) | ((x < .30) & (x > .2) & (abs(y) < .05) & (z > .6 + D)), lock=.6, fq=40))
    part([up([(.315, 0, .37, .098, .85), (.385, 0, .48, .078, .80), (.440, 0, .60, .053, .80), (.450, 0, .72, .042, .8), (.443, 0, .83, .037, .8)])], 'light', .008, 13000, .030, (-.10, 0, -.9))
    part([up([(.420, 0, .985, .078, .80), (.500, 0, .975, .066, .76), (.560, 0, .955, .046, .72)])], 'face', .0060, 9000, .009, (-.5, 0, -.1), 3, .4, .4, 60, r=.0006, to=H)
    part([up([(.395, 0, 1.055, .040, .42), (.440, 0, 1.105, .044, .36), (.500, 0, 1.105, .038, .34), (.550, 0, 1.055, .030, .34), (.575, 0, 1.000, .020, .4)])], 'crest', .0055, 5000, .008, (-.3, 0, .2), 3, .4, .4, 60, r=.0006, to=H)
    H.append(P.felted(R, [up([(.560, 0, .965, .046, .62), (.615, 0, .945, .034, .58), (.650, 0, .905, .017, .6), (.655, 0, .880, .006, .6)]), up([(.545, 0, .912, .030, .62), (.600, 0, .893, .020, .58), (.625, 0, .885, .010, .6)])], R.paint(C['beak'], .38, coat=.35), .0045, 2, 'beak'))
    for s in (1, -1):
        e = R.mesh('uv_sphere', R.paint('#E8A22E', .10, coat=1), segments=48, ring_count=24, radius=.0225); e.location = (.497, .0455 * s, 1.000 + D); q = R.mesh('uv_sphere', R.paint('#0A0605', .05, coat=1), segments=48, ring_count=24, radius=.0140); q.location = (.503, .0575 * s, 1.001 + D); H += [e, q]
        f = -s                                                                                              # the leg nearer to us steps forward
        K = (.16, .165 * s, .470) if f > 0 else (.04, .165 * s, .450); A = (.055, .175 * s, .255) if f > 0 else (-.190, .175 * s, .270); F = (.150, .180 * s, .050) if f > 0 else (-.135, .180 * s, .072)
        part([[(-.07, .120 * s, .700, .125, .8), (.05 if f > 0 else -.01, .155 * s, .580, .096, .8), (*K, .056)]], 'body', .009, 10000, .032, (-.5, 0, -.55))
        Q.append(P.felted(R, [[(*K, .041), ((K[0] + A[0]) / 2, .170 * s, (K[2] + A[2]) / 2, .034), (*A, .028)], [(*A, .028), (*F, .024)]] + [[(*F, .021), (F[0] + .085, F[1] + dy * s, F[2] - .022 if f > 0 else .030, .0165), (F[0] + .150, F[1] + dy * 1.7 * s, .020, .011)] for dy in (-.045, 0, .045)] + [[(*F, .018), (F[0] - .050, F[1] - .020 * s, F[2] + .004, .010)]], M['leg'], .006, 2, 'leg'))
        B = [(.16, .140 * s, .440 + D, .078, 1), (.11, .225 * s, .300 + D, .058), (.24, .215 * s, .225 + D, .042), (.380, .155 * s, .205 + D, .031)]; part([B], 'body', .0075, 9000, .026, (-.5, .2 * s, -.35))
        Q.append(P.felted(R, [[(.370, .158 * s, .205 + D, .026), (.440, .118 * s, .205 + D, .022)]] + [[(.435, .120 * s, .203 + D + dz * .5, .0155), (.500, .094 * s, .200 + D + dz, .0135), (.560, .052 * s, .196 + D + dz * 1.2, .0075)] for dz in (-.042, 0, .042)], M['leg'], .0045, 2, 'hand'))
        fm = [M['body'], M['light'], M['dark']]; N = 11
        for i in range(N):                                                                                   # the arm feathers hang back along the side
            t = i / (N - 1); p0, p1 = B[1], B[2]; root = Vector([p0[j] + (p1[j] - p0[j]) * t for j in range(3)]) + Vector((0, .030 * s, 0)); th = math.radians(8 + 66 * t); d = Vector((-math.cos(th), (.20 - .05 * t) * s, -math.sin(th)))
            g = feather(R, fm, .33 - .09 * t, .082, .10, .80); g.location = root + Vector((0, .006 * (i % 2) * s, 0)); g.rotation_euler = d.to_track_quat('X', 'Y').to_euler(); Q.append(g)
    hm = Matrix.Translation((.405, 0, .90 + D)) @ Matrix.Rotation(math.radians(look), 4, 'Z') @ Matrix.Translation((-.405, 0, -.90 - D))
    for o in H:
        if o.parent is None: o.matrix_world = hm @ o.matrix_basis
    Q += H
    for i in range(11):
        a = math.radians(180 + (i - 5) * 15); f = feather(R, [M['body'], M['light'], M['dark']], .32 - .012 * abs(i - 5), .088, -.06, .78); f.location = (-.80 - .006 * abs(5 - i), .010 * (i - 5), .490 + D + .003 * (i % 2)); f.rotation_euler = Vector((math.cos(a), math.sin(a), .30)).to_track_quat('X', 'Z').to_euler(); Q.append(f)
    g = egg(R, shell(R, 22, .05), 2, .330, .150); g.location = (.505, 0, .275 + D); g.rotation_euler = (math.radians(4), math.radians(10), .5); Q.append(g)
    h = R._add('sneak', None, at); [setattr(o, 'parent', h) for o in Q if o.parent is None]; h.rotation_euler.z = math.radians(turn); h.scale = (size,) * 3; return h


def thief(R):
    desert(R); E = [(x - .34, y - .02, a, t, l) for x, y, a, t, l in ring()]; b0, _ = nestbed(ring()); base = lambda x, y: b0(x + .34, y + .02); ax = [(x, y, math.cos(a), math.sin(a)) for x, y, a, *_ in E]
    def up(x, y):
        z = base(x, y)
        if math.hypot(x + .34, y + .02) < .60:
            for ex, ey, c, s in ax:
                u = (x - ex) * c + (y - ey) * s; v = -(x - ex) * s + (y - ey) * c
                if abs(u) < .16 and abs(v) < .10: z += .012 * math.exp(-(max(0, abs(u) - .07) / .03) ** 2 - (v / .045) ** 2)
        return z
    block(R, 1.90, 1.30, .22, up); layeggs(R, E, base, skip=(0, 1)); crumbs(R, base, 90, area=(.88, .56), keep=.0); sneak(R, (.34, .14, base(.34, .08) - .004), -24)
    R.ground('#7A3018', 60).location.z = -.22; R.cam((0, -6.4, 2.4), aim=(.06, 0, .60), lens=101)


# ---------------------------------------------------------------- what lay in the egg (1993)
def hatch(R):
    """an egg in the red stone, its front broken away: inside a little one is curled up, hand-felted"""
    from mathutils import Matrix
    desert(R); up = lambda x, y: .010 * fr(x * 5 + 2, y * 5, 3) + .004 * fr(x * 22, y * 22, 7, 5) - .020 * math.exp(-((x / .125) ** 2 + (y / .060) ** 2)) + .016 * math.exp(-((math.hypot(x / 1.35, y / .62) - .135) / .030) ** 2)
    b = block(R, .44, .31, .075, up, seed=3, N=240, M=110, K=24)
    for m in b.data.materials:                                                                               # a small piece, so a finer grain
        for n in m.node_tree.nodes:
            if n.type == 'MAPPING': n.inputs['Scale'].default_value = [v * 1.9 for v in n.inputs['Scale'].default_value]
    S = shell(R, 30, .05); L, W, n, m = .215, .104, 300, 240; V, F = [], []                                                # the shell with a hole in front
    for j in range(m + 1):
        t = j / m; z = -math.cos(math.pi * t); r = math.sin(math.pi * t) * (1 + .10 * z) * (1 - .05 * math.cos(2 * math.pi * t))
        for i in range(n):
            a = 2 * math.pi * i / n; c, s = math.cos(a), math.sin(a); q = noise.noise(Vector((c * 7 + 5, s * 7, z * 3.0))) + .6 * noise.noise(Vector((c * 15, s * 15, z * 6))); k = W / 2 * r + .0014 * max(0, 1 - abs(q) * 3.2) * min(1, r * 2); V.append((k * c, k * s, L / 2 * z))
    for j in range(m):
        for i in range(n):
            t = (j + .5) / m; z = -math.cos(math.pi * t); a = ((i + .5) / n * 360 + 180) % 360 - 180; e = math.hypot(a / 74, (z - .02) / .80) + .13 * noise.noise(Vector((a * .055, z * 5, 3))) + .09 * noise.noise(Vector((a * .16, z * 13, 8)))
            if e > 1: F.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
    o = R.grid('shell', V, F, mat=[S]); w = o.modifiers.new('w', 'WELD'); w.merge_threshold = 1e-5; sd = o.modifiers.new('s', 'SOLIDIFY'); sd.thickness, sd.offset = .0026, -1; Q = [o]
    C = dict(down='#C98F5C', dark='#6E4028', light='#F0DDBB', face='#5B7A84', beak='#33261F', leg='#7A675A', crest='#E8632F'); M = {k: P.wool(R, c) for k, c in C.items()}; hp = lambda k: R.paint(C[k], .65, Sheen_Weight=.2)
    def part(ch, k, v, cnt, ln, lay=(0, 0, 0), sm=3, curl=.8, where=None): q = P.felted(R, ch, M[k], v, sm, k); Q.append(q); Q.append(P.fuzz(R, q, hp(k), cnt, ln, .00022, lay, curl, where, lock=.45, fq=260)); return q
    # x looks out of the hole, z runs along the egg, y across it
    sp = [(.004, -.024, -.040, .0030), (.002, -.016, -.062, .0045), (-.004, .004, -.076, .0062), (-.006, .018, -.064, .0095), (-.006, .024, -.042, .0145), (-.006, .020, -.018, .0200), (-.006, .018, .010, .0215), (-.006, .016, .036, .0180), (-.002, .010, .058, .0120), (.006, -.004, .067, .0095), (.013, -.016, .060, .0092), (.016, -.020, .046, .0100)]
    body = part([[(x, y, z, r) for x, y, z, r in sp]], 'down', .0016, 30000, .0075, (.1, 0, 0)); Q.append(P.fuzz(R, body, hp('dark'), 15000, .0085, .00024, (.1, .2, 0), .8, lambda x, y, z: ((y > .024) | ((z > .050) & (y > -.006))) * 1., seed=5, lock=.45, fq=260))
    part([[(.007, .000, -.010, .0140), (.008, -.003, .014, .0135)]], 'light', .0016, 9000, .0075)
    part([[(.0200, -.0200, .034, .0178, 1), (.0215, -.0165, .020, .0160, 1), (.0220, -.0120, .007, .0110, 1)]], 'face', .0012, 9000, .0026, (0, 0, 0), 2)                                    # the head
    part([[(.0220, -.0385, .034, .0046, 1), (.0230, -.0400, .024, .0050, 1), (.0225, -.0350, .012, .0038, 1)]], 'crest', .0010, 1800, .0024, (0, 0, 0), 2)
    Q.append(P.felted(R, [[(.0225, -.0110, .0035, .0098), (.0225, -.0060, -.0070, .0074), (.0215, -.0005, -.0135, .0034)]], R.paint(C['beak'], .34, coat=.4), .0009, 2, 'beak'))
    lid = P.felted(R, [[(.0325, -.0205, .0235, .0080, 1)]], P.wool(R, '#7F9DA6'), .0009, 2, 'lid'); Q.append(lid)                                                                                    # a big shut eye
    a0 = [(.0325 + .0080 * math.sqrt(max(0, 1 - (.92 * math.cos(u)) ** 2 - (.50 * math.sin(u) - .12) ** 2)) + .0002, -.0205 + .0080 * (.50 * math.sin(u) - .12), .0235 + .0080 * .92 * math.cos(u)) for u in [math.pi * i / 18 for i in range(19)]]; Q.append(P.line(R, a0, .0011, R.paint('#1E1410', .5)))
    part([[(.011, .012, -.034, .0130), (.019, -.008, -.026, .0100), (.018, -.012, -.030, .0075)]], 'down', .0014, 6500, .0060); Q.append(P.felted(R, [[(.019, -.011, -.030, .0056), (.019, .004, -.053, .0046), (.018, .006, -.058, .0044)], [(.018, .006, -.058, .0042), (.021, -.006, -.061, .0036), (.021, -.016, -.056, .0022)], [(.018, .006, -.058, .0040), (.020, -.002, -.067, .0034), (.019, -.012, -.068, .0020)]], M['leg'], .0011, 2, 'leg'))
    Q.append(P.felted(R, [[(.014, .012, .030, .0080), (.021, .006, .012, .0064), (.0225, .006, -.008, .0046)]], M['down'], .0012, 2, 'arm')); Q.append(P.fuzz(R, Q[-1], hp('light'), 5200, .0110, .00026, (0, .25, -.8), .45, lock=.55, fq=220))
    g = R._add('egg', None); [setattr(q, 'parent', g) for q in Q if q.parent is None]; out = Vector((.05, -.80, .60)).normalized(); ln = Vector((.985, .05, .13)); ln = (ln - out * ln.dot(out)).normalized(); g.matrix_world = Matrix.Translation((0, 0, .034)) @ Matrix((out, ln.cross(out), ln)).transposed().to_4x4()
    rn = random.Random(8); T = R.skin('sandstone_cracks', tile=.3, tint='#D98A62', bump=1.4)                                                    # bits of the shell lie in front
    for i in range(16):
        a, r = rn.uniform(-2.9, -.25), rn.uniform(.10, .155); x, y = r * 1.35 * math.cos(a), r * .72 * math.sin(a) - .012; w = rn.uniform(.006, .014); k = 7; V = [((u / k - .5) * w * 2, (v / k - .5) * w * 1.5, -((u / k - .5) ** 2 + (v / k - .5) ** 2) * w * 1.6) for v in range(k + 1) for u in range(k + 1)]
        q = R.grid('bit', V, [(v * (k + 1) + u, v * (k + 1) + u + 1, (v + 1) * (k + 1) + u + 1, (v + 1) * (k + 1) + u) for v in range(k) for u in range(k) if (u, v) not in ((0, 0), (k - 1, 0), (0, k - 1), (1, 0))], mat=[S]); z = q.modifiers.new('s', 'SOLIDIFY'); z.thickness = .0016; q.location = (x, y, up(x, y) + w * .45); q.rotation_euler = (rn.uniform(-.3, .3), rn.uniform(-.3, .3), rn.random() * 6)
    for i in range(40):
        q = R.mesh('ico_sphere', T, subdivisions=2, radius=rn.choice((.002, .003, .004, .006))); a, r = rn.random() * 6.283, rn.uniform(.12, .165); x, y = r * 1.15 * math.cos(a), r * .74 * math.sin(a); q.location = (x, y, up(x, y)); q.scale = (1, .8, .6); q.rotation_euler.z = rn.random() * 6
    R.ground('#7A3018', 60).location.z = -.075; R.cam((0, -1.60, 1.12), aim=(0, -.004, .006), lens=142)


# ---------------------------------------------------------------- the journey of 1922 on the real land
def pin(R, p, h=.34, r=.040):
    x, y, z = p; R.lathe([(0, 0, 0), (.0055, 0, 0), (.0055, h, 0), (0, h, 0)], [R.paint('#D9D2C6', .22, metal=1)], seg=24).location = (x, y, z - .01); b = R.mesh('uv_sphere', R.paint('#E8421E', .22, coat=.8), segments=64, ring_count=32, radius=r); b.location = (x, y, z + h); return (x, y, z + h)


def route(R):
    """Mongolia with its real mountains; a red thread from the south-east to Urga, to the west, to the Flaming Cliffs and back"""
    R.light('wooden_studio_15', power=.50, turn=60, tint='#FFF3E8'); R.sun(turn=-62, height=24, power=3.3, color='#FFE0BE', soft=4); R.soft((-3.6, -3.4, 3.2), size=2.4, power=90, color='#FFF0DE', aim=(0, 0, 0), shine=False)
    G = json.load(open(os.path.join(GEO48, 'mn.json'))); k = 3.4 / 2560; wal = R.skin('black_walnut_veneer_02', tile=1.4, tint='#8A6450'); P.piece(R, G['plate']['parts'], k, .07, wal, .018, (0, 0, -.07))
    o, f = P.relief(R, os.path.join(GEO48, 'mn.npz'), 3.4, lift=32, lo=700, hi=3300, cut=G['mn']['parts'], base=.045, ramp=((0, '#E8B36C'), (.28, '#D2894C'), (.55, '#A85F3A'), (.80, '#8C5440'), (.93, '#F3E8DA'), (1, '#FFFFFF')))
    def ll(lo, la):
        a, b, b0 = math.radians(lo - 103.8), math.radians(la), math.radians(46.8); q = math.sqrt(2 / (1 + math.sin(b0) * math.sin(b) + math.cos(b0) * math.cos(b) * math.cos(a))); return 6371.007 * q * math.cos(b) * math.sin(a), 6371.007 * q * (math.cos(b0) * math.sin(b) - math.sin(b0) * math.cos(b) * math.cos(a))
    def at(lo, la):
        x, y = ll(lo, la)
        try: p = f(x, y); return p if p[2] > -.02 else (x * k, y * k, -.07)
        except Exception: return (x * k, y * k, -.07)
    way = [(114.6, 41.3), (112.6, 43.0), (111.6, 44.0), (109.2, 46.0), (106.92, 47.92), (104.6, 47.5), (102.2, 46.9), (101.2, 45.3), (102.4, 44.6), (103.73, 44.14), (106.5, 43.6), (110.0, 43.1), (112.4, 42.6), (114.6, 41.3)]
    import itertools; pts = []
    for (a, b), (c, d) in zip(way, way[1:]):
        n = max(8, int(math.hypot(c - a, d - b) * 9)); pts += [(a + (c - a) * i / n, b + (d - b) * i / n) for i in range(n)]
    P3 = [at(*q) for q in pts + [way[-1]]]; z = [p[2] for p in P3]; zz = [max(z[max(0, i - 4):i + 5]) for i in range(len(z))]; zz = [sum(zz[max(0, i - 3):i + 4]) / len(zz[max(0, i - 3):i + 4]) for i in range(len(zz))]
    xs = [sum(p[0] for p in P3[max(0, i - 6):i + 7]) / len(P3[max(0, i - 6):i + 7]) for i in range(len(P3))]; ys = [sum(p[1] for p in P3[max(0, i - 6):i + 7]) / len(P3[max(0, i - 6):i + 7]) for i in range(len(P3))]
    line = [(x, y, q + .012) for x, y, q in zip(xs, ys, zz)]
    if KIND != 'bare': P.line(R, line, .0085, P.bumpy(R.paint('#E8421E', .75, Sheen_Weight=.3), 260, .5, .004, 3))
    tips = [pin(R, at(106.92, 47.92), .30), pin(R, at(103.73, 44.14), .38, .048)]; kal = at(114.6, 41.3); w = R.lathe([(0, 0, 0), (.060, 0, 0), (.066, .006, 0), (.066, .030, 0), (.060, .036, 0), (0, .036, 0)], [wal], seg=96); w.location = (kal[0], kal[1], -.07); tips.append(pin(R, (kal[0], kal[1], -.034), .22, .034))
    R.ground('#7A3018').location.z = -.07; R.contrast('Medium High Contrast', -.05); R.cam((.10, -5.8, 6.4), aim=(.10, -.10, .04), lens=76); where(R, 'route', tips); where(R, 'line', line[::12])


# ---------------------------------------------------------------- the first ones who found the eggs
def beads(R):
    """a necklace of small squares of dinosaur egg shell, as the people of the dunes wore it thousands of years ago, and their stone blades"""
    desert(R); up = lambda x, y: .009 * fr(x * 4 + 6, y * 4, 3) + .003 * fr(x * 20, y * 20, 2, 5) + .010 * math.exp(-((x / .10) ** 2 + ((y - .01) / .07) ** 2))
    b = block(R, .445, .325, .070, up, seed=9, N=240, M=110, K=24)
    for m in b.data.materials:
        for n in m.node_tree.nodes:
            if n.type == 'MAPPING': n.inputs['Scale'].default_value = [v * 1.8 for v in n.inputs['Scale'].default_value]
    S, O, C = shell(R, 46, .05), P.bumpy(R.paint('#EFE3CB', .42, coat=.2), 220, .25, .001, 4), P.bumpy(R.paint('#4A2C1E', .8), 300, .6, .001, 3); rn = random.Random(3); n = 26; M = 27
    X, L = spline([(-.150, .100, 0), (-.155, .040, 0), (-.125, -.030, 0), (-.060, -.078, 0), (.010, -.088, 0), (.080, -.066, 0), (.128, -.010, 0), (.140, .050, 0), (.110, .095, 0), (.060, .088, 0), (.045, .110, 0)], 240); top = [Vector((p.x, p.y, up(p.x, p.y) + .0052)) for p in X]
    P.line(R, [tuple(p) for p in top], .0013, C)
    tail, _ = spline([(-.150, .100, 0), (-.130, .125, 0), (-.095, .118, 0)], 40); P.line(R, [(p.x, p.y, up(p.x, p.y) + .0042 if i > 3 else up(p.x, p.y) + .0050) for i, p in enumerate(tail)], .0013, C); k = R.mesh('uv_sphere', C, segments=24, ring_count=12, radius=.0036); k.location = top[0]
    for i in range(M):
        j = int(14 + (196 - 14) * i / (M - 1)); p = top[j]; d = (top[j + 2] - top[j - 2]).normalized(); big = i % 3 != 2; side = d.cross(Vector((0, 0, 1))).normalized(); hang = rn.uniform(-.25, .25)
        if big:                                                                                             # a square of shell, rubbed smooth at the corners, with a drilled hole near one edge
            w = .0122 * rn.uniform(.93, 1.08); g = 26; V, F = [], []
            for v in range(g + 1):
                for u in range(g + 1):
                    a, c = u / g * 2 - 1, v / g * 2 - 1; sq = (abs(a) ** 7 + abs(c) ** 7) ** (1 / 7); m = max(abs(a), abs(c)); f = m / sq if sq > 0 else 1; x, y = a * f * w * (1 + .05 * noise.noise(Vector((c * 2, i, 1)))), c * f * w * (1 + .05 * noise.noise(Vector((a * 2, i, 7)))); V.append((x, y, -.16 * (x * x + y * y) / w + .0005 * max(0, 1 - 3 * abs(noise.noise(Vector((x * 380, y * 90, i)))))))
            hx, hy, hr = 0, .55 * w, .0021
            for v in range(g):
                for u in range(g):
                    q = [(v * (g + 1) + u), v * (g + 1) + u + 1, (v + 1) * (g + 1) + u + 1, (v + 1) * (g + 1) + u]; cx = sum(V[t][0] for t in q) / 4; cy = sum(V[t][1] for t in q) / 4
                    if math.hypot(cx - hx, cy - hy) > hr * .9: F.append(tuple(q))
            ring_ = [t for t in range(len(V)) if hr * .5 < math.hypot(V[t][0] - hx, V[t][1] - hy) < hr * 1.45]
            for t in ring_: a = math.atan2(V[t][1] - hy, V[t][0] - hx); V[t] = (hx + hr * math.cos(a), hy + hr * math.sin(a), V[t][2])
            o = R.grid('bead', V, F, mat=[S]); z = o.modifiers.new('s', 'SOLIDIFY'); z.thickness, z.offset = .0017, 0; bv = o.modifiers.new('b', 'BEVEL'); bv.width, bv.segments, bv.limit_method = .0004, 2, 'ANGLE'
            out = -side if (p - Vector((0, 0, 0))).dot(-side) > 0 else side; yy = (-out).normalized(); xx = d; tl = rn.uniform(.10, .34) * (1 if i % 2 else -1); nn = (Vector((0, 0, 1)) + d * tl).normalized(); xx = yy.cross(nn).normalized(); nn = xx.cross(yy).normalized()
            from mathutils import Matrix
            c = p + out * (.55 * w); c.z = max(up(c.x, c.y) + .0036 + abs(tl) * w * .55, p.z - .002); o.matrix_world = Matrix.Translation(c) @ Matrix((xx, yy, nn)).transposed().to_4x4() @ Matrix.Rotation(hang, 4, 'Z')
        else:                                                                                               # a little round one cut from the shell of a giant ostrich
            o = R.lathe([(.0013, -.0013, 0), (.0040, -.0013, 0), (.0046, 0, 0), (.0040, .0013, 0), (.0013, .0013, 0), (.0013, -.0013, 0)], [O], seg=40); o.location = p + Vector((0, 0, .0004)); o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    J = [P.bumpy(R.paint(c, .30, coat=.25), 40, .35, .003, 5) for c in ('#9C2F22', '#5E3A30', '#C9A98A', '#7A6A5E')]                                        # flaked stone blades: red jasper, chalcedony
    for i, (x, y, s, t) in enumerate(((.020, .012, 1.0, 20), (-.050, .030, .82, 75), (.072, .038, .70, -40), (-.010, -.034, .58, 130), (.180, -.070, .7, 15), (-.175, -.090, .62, 60), (.120, -.125, .5, 100))):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1); r2 = random.Random(i * 7 + 2)
        for v in bm.verts: t0 = v.co.x; v.co.y *= .36 * (1 - .55 * max(0, t0) ** 1.6); v.co.z *= .16
        for _ in range(26):                                                                                 # knock flakes off
            a, h = r2.random() * 6.283, r2.choice((1, 1, 1, -1)); nn = Vector((math.cos(a) * .5, math.sin(a), h * r2.uniform(.8, 2.0))).normalized(); c = Vector((math.cos(a) * .7, math.sin(a) * .25, h * .06)) * r2.uniform(.75, 1.0)
            geo = bm.verts[:] + bm.edges[:] + bm.faces[:]; cut = bmesh.ops.bisect_plane(bm, geom=geo, plane_co=c, plane_no=nn, clear_outer=True); e = [q for q in cut['geom_cut'] if isinstance(q, bmesh.types.BMEdge)]
            if e:
                try: bmesh.ops.contextual_create(bm, geom=e)
                except Exception: pass
        me = bpy.data.meshes.new('flint'); bm.to_mesh(me); bm.free(); me.materials.append(J[i % 4]); o = R._add('flint', me); o.scale = (.036 * s,) * 3; o.rotation_euler = (rn.uniform(-.1, .1), rn.uniform(-.1, .1), math.radians(t)); o.location = (x, y, up(x, y) + .0036 * s)
    T = R.skin('sandstone_cracks', tile=.3, tint='#D98A62', bump=1.4)
    for i in range(46):
        q = R.mesh('ico_sphere', T, subdivisions=2, radius=rn.choice((.0015, .002, .003, .004))); x, y = rn.uniform(-.18, .18), rn.uniform(-.125, .125); q.location = (x, y, up(x, y)); q.scale = (1, .8, .6); q.rotation_euler.z = rn.random() * 6
    R.ground('#7A3018', 60).location.z = -.070; R.cam((0, -1.50, 1.45), aim=(0, -.002, .000), lens=149)


# ---------------------------------------------------------------- the night of the vipers
def spline(C, n):
    """an even line of n + 1 points through the places C"""
    C = [Vector(c) for c in C]; Q = [C[0] * 2 - C[1]] + C + [C[-1] * 2 - C[-2]]; fine = []
    for a, b, c, d in zip(Q, Q[1:], Q[2:], Q[3:]):
        for i in range(40): t = i / 40; fine.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    fine.append(C[-1]); acc = [0]
    for a, b in zip(fine, fine[1:]): acc.append(acc[-1] + (b - a).length)
    out, j = [], 0
    for i in range(n + 1):
        s = acc[-1] * i / n
        while j < len(acc) - 2 and acc[j + 1] < s: j += 1
        out.append(fine[j].lerp(fine[j + 1], min(1, max(0, (s - acc[j]) / max(1e-9, acc[j + 1] - acc[j])))))
    return out, acc[-1]


def viper(R, C, r=.021, up=None, seed=0, look=None):
    """a hand-felted pit viper along the places C (tail … neck); up(p) = where its back looks; look = the way the head points"""
    L0, n, m = spline(C, 300)[1], 300, 26; X, _ = spline(C, n); up = up or (lambda p: Vector((0, 0, 1))); ss = lambda t: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, t)))
    V, A = [], []
    for i, p in enumerate(X):
        t = i / n; T = (X[min(n, i + 1)] - X[max(0, i - 1)]).normalized(); U = up(p); U = (U - T * U.dot(T)).normalized(); W = T.cross(U); q = r * (.13 + .87 * ss(t / .34)) * (1 - .40 * ss((t - .91) / .07)) * (1 + .03 * noise.noise(Vector((t * 30, seed, 0))))
        for k in range(m): a = 2 * math.pi * k / m; V.append(tuple(p + U * (q * .88 * math.cos(a)) + W * (q * 1.06 * math.sin(a))))
    F = {'sand': [], 'dark': [], 'pale': []}
    for i in range(n):
        for k in range(m):
            a = abs(((k + .5) / m * 360 + 180) % 360 - 180); ph = (i / n * L0 / .066 + seed * .3) % 1; jag = 12 * noise.noise(Vector((i * .31, k * .9, seed)))
            kind = 'pale' if a > 118 + jag * .5 else 'dark' if (ph < .52 and a < 74 + jag - 40 * abs(ph - .26)) or (abs(ph - .76) < .11 and 84 < a < 108) else 'sand'; F[kind].append((i * m + k, (i + 1) * m + k, (i + 1) * m + (k + 1) % m, i * m + (k + 1) % m))
    col = dict(sand='#B99A74', dark='#4B372B', pale='#E3D2B2'); h = R._add('viper', None); Q = []
    for k, f in F.items():
        used = sorted({v for q in f for v in q}); ix = {v: j for j, v in enumerate(used)}; o = R.grid(k, [V[v] for v in used], [tuple(ix[v] for v in q) for q in f], mat=[P.wool(R, col[k])]); Q += [o, P.fuzz(R, o, R.paint(col[k], .7, Sheen_Weight=.2), dict(sand=15000, dark=12000, pale=7000)[k], .0075, .00042, (0, 0, 0), .8, seed=seed + 2, lock=.3, fq=160)]
    d = (Vector(look) if look else X[-1] - X[-4]).normalized(); U = up(X[-1]); U = (U - d * U.dot(d)).normalized(); W = U.cross(d); k = r / .021
    hd = P.felted(R, [[(-.012, 0, 0, .0125, 1.0), (.006, 0, .001, .0150, 1.30), (.020, 0, .002, .0160, 1.42), (.036, 0, .001, .0135, 1.30), (.052, 0, -.001, .0105, 1.15), (.063, 0, -.002, .0080, 1.05)]], P.wool(R, col['sand']), .0024, 3, 'head'); K = [hd]
    K.append(P.fuzz(R, hd, R.paint(col['sand'], .7, Sheen_Weight=.2), 9000, .0060, .00040, (-.5, 0, 0), .6, lambda x, y, z: ~((abs(z - .004) < .0045) & (x > -.012) & (x < .046)), lock=.3, fq=160)); K.append(P.fuzz(R, hd, R.paint(col['dark'], .7, Sheen_Weight=.2), 9000, .0075, .00045, (-.5, 0, 0), .6, lambda x, y, z: ((abs(z - .004) < .0050) & (x > -.014) & (x < .048)) | ((z > .010) & (abs(y) < .006) & (x < .022)), seed=4, lock=.3, fq=160))
    for s in (1, -1):
        e = R.mesh('uv_sphere', R.paint('#E89A22', .08, coat=1), segments=32, ring_count=16, radius=.0042); e.location = (.040, .0142 * s, .0075); q = R.mesh('uv_sphere', R.paint('#070403', .05, coat=1), segments=32, ring_count=16, radius=.0030); q.scale = (.45, 1, 1.15); q.location = (.0405, .0162 * s, .0078); K += [e, q]
    K.append(P.line(R, [(.068, 0, -.003), (.082, 0, -.003), (.094, 0, -.005)], .0010, R.paint('#3A0F12', .4))); K += [P.line(R, [(.094, 0, -.005), (.102, .004 * s, -.004), (.110, .007 * s, -.001)], .0007, R.paint('#3A0F12', .4)) for s in (1, -1)]
    from mathutils import Matrix
    g = R._add('head', None); g.matrix_world = Matrix.Translation(X[-1]) @ Matrix((d, W, U)).transposed().to_4x4() @ Matrix.Scale(k, 4)
    for o in K:
        if o.parent is None: o.parent = g
    return h


def coil(A, B, h0, turns, Rr, pitch, a0, sgn=1):
    """places of a snake wound round a pole from A to B"""
    A, B = Vector(A), Vector(B); a = (B - A).normalized(); e1 = a.cross(Vector((0, 1, 0))).normalized(); e2 = a.cross(e1); n = int(turns * 12)
    return [A + a * (h0 + pitch * i / 12) + (e1 * math.cos(a0 + sgn * i / 12 * 2 * math.pi) + e2 * math.sin(a0 + sgn * i / 12 * 2 * math.pi)) * Rr for i in range(n + 1)]


def cot(R):
    """a tent in the desert at night: moonlight falls through the door, vipers look for a warm place"""
    R.fill('#2C4480', .30); R.sun(turn=185, height=27, power=5.2, color='#B4CCFF', soft=.55); R.contrast('Medium High Contrast', .15); X0, HW, H, Y1 = -.30, 1.42, 2.05, 1.60
    spot = bpy.data.lights.new('torch', 'SPOT'); spot.energy, spot.color, spot.spot_size, spot.spot_blend, spot.shadow_soft_size = 46, (1, .58, .27), math.radians(36), .85, .03; t = R._add('torch', spot, (.02, -2.10, .74)); R._aim(t, (.40, -.28, .24)); R.soft((X0 + .2, -2.3, 1.15), size=.9, power=6.5, color='#7FA0E6', aim=(X0, .6, .5), shine=False)
    R.floor('dry_ground_01', tile=1.5, tint='#E9CBA0', bump=1.3, size=40)
    cv = R.skin('hessian_230', tile=.5, tint='#E8D8B8', bump=.8); b = cv.node_tree.nodes['Principled BSDF']; nt = cv.node_tree; out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); tr = nt.nodes.new('ShaderNodeBsdfTranslucent'); mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .30; tr.inputs[0].default_value = (.60, .58, .50, 1)
    nt.links.new(b.outputs[0], mx.inputs[1]); nt.links.new(tr.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], out.inputs[0])

    def sheet(f, n, m, thick=.006):
        V = [tuple(f(i / n, j / m)) for j in range(m + 1) for i in range(n + 1)]; o = R.grid('canvas', V, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)], mat=[cv]); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = thick; return o
    for s in (-1, 1):
        sheet(lambda u, v: (X0 + s * HW * (1 - v) + s * .05 * math.sin(math.pi * v), -3.2 + (Y1 + 3.2) * u, H * v - .09 * math.sin(math.pi * v) * (1 + .25 * math.sin(u * 19)) + .012 * math.sin(u * 50 + v * 5)), 160, 60)
        door = lambda v: .50 * (1 - v) ** 1.05 + .13 * math.exp(-((v - .40) / .17) ** 2) * (1 - v)                                   # the flap is tied back
        sheet(lambda u, v: (X0 + s * (HW * (1 - v) * (1 - u) + door(v) * u), Y1 + .030 * math.sin(u * 17 + 3 * v) * u + .05 * math.sin(math.pi * u) * (1 - v) * math.sin(v * 9), H * v), 110, 90)
        P.line(R, [(X0 + s * (door(v)) + s * .0, Y1 - .004, H * v) for v in [i / 40 for i in range(41)]], .011, cv)
    sky = R.paint('#0B1638', 1); nt = sky.node_tree; b = nt.nodes['Principled BSDF']; co, sx, rp, no, r2, ad = (nt.nodes.new(k) for k in ('ShaderNodeTexCoord', 'ShaderNodeSeparateXYZ', 'ShaderNodeValToRGB', 'ShaderNodeTexVoronoi', 'ShaderNodeMapRange', 'ShaderNodeMix')); from real3d import lin
    nt.links.new(co.outputs['Object'], sx.inputs[0]); dv = nt.nodes.new('ShaderNodeMath'); dv.operation = 'DIVIDE'; dv.inputs[1].default_value = 16; nt.links.new(sx.outputs[2], dv.inputs[0]); nt.links.new(dv.outputs[0], rp.inputs[0]); e = rp.color_ramp.elements; e[0].color, e[1].color = lin('#5E83CF'), lin('#101F52'); e[1].position = .9
    no.inputs['Scale'].default_value = 1.9; nt.links.new(co.outputs['Object'], no.inputs['Vector']); r2.inputs[1].default_value, r2.inputs[2].default_value, r2.inputs[3].default_value, r2.inputs[4].default_value = .020, .050, 1, 0; nt.links.new(no.outputs[0], r2.inputs[0]); ad.data_type = 'RGBA'; ad.inputs[7].default_value = (6, 6.5, 8, 1); nt.links.new(r2.outputs[0], ad.inputs[0]); nt.links.new(rp.outputs[0], ad.inputs[6]); nt.links.new(ad.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .55; b.inputs['Base Color'].default_value = (0, 0, 0, 1)
    o = R.grid('sky', [(-22, 30, -1), (22, 30, -1), (22, 30, 18), (-22, 30, 18)], [(0, 1, 2, 3)], mat=[sky]); o.visible_shadow = False
    for k, (y, h, c) in enumerate(((24, 2.0, '#33478A'), (16, 1.0, '#2A3A70'))):                                                     # far hills
        n = 120; V = []
        for i in range(n + 1): x = -18 + 36 * i / n; V += [(x, y, -.5), (x, y, h * (.55 + .5 * noise.fractal(Vector((x * .16 + k * 7, k, 2)), .9, 2.1, 5)))]
        o = R.grid('hill', V, [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)], mat=[R.paint(c, 1, Emission_Color=lin(c), Emission_Strength=.5)]); o.visible_shadow = False
    # the camp bed: two long rails, crossed legs, canvas, a blanket
    wd = R.skin('oak_veneer_03', tile=.6, tint='#C98F58', bump=1.1); x0, x1, y0, y1, z = .24, .86, -.34, 1.42, .43; lm = lambda a, b: [tuple(Vector(a).lerp(Vector(b), i / 6)) for i in range(7)]
    for x in (x0, x1): P.line(R, lm((x, y0 - .03, z), (x, y1, z)), .019, wd)
    for y in (y0, .52, 1.34):
        P.line(R, lm((x0 - .01, y, 0), (x1, y, z)), .0165, wd); P.line(R, lm((x1 + .01, y + .034, 0), (x0, y + .034, z)), .0165, wd); q = R.lathe([(0, -.012, 0), (.008, -.012, 0), (.008, .046, 0), (0, .046, 0)], [R.paint('#B88A3E', .3, metal=1)], seg=32); q.rotation_euler.x = math.radians(-90); q.location = ((x0 + x1) / 2, y, z / 2)
    sheet(lambda u, v: (x0 - .018 + (x1 - x0 + .036) * u, y0 - .02 + (y1 - y0) * v, z + .020 - .035 * math.sin(math.pi * u)), 30, 60, .005)
    bl, cr = P.wool(R, '#C2472B'), P.wool(R, '#F0E2C8'); n, m = 130, 70; V, W = [], []
    for j in range(m + 1):
        for i in range(n + 1):
            u, v = i / n, j / m; y = y0 + .05 + 1.5 * u; s = -.235 + 1.0 * v; over = max(0, .0 - s); f = .012 * noise.fractal(Vector((y * 4, s * 5, 2)), .9, 2.1, 4); V.append((x0 - .030 - .012 * math.sin(y * 21) * min(1, over * 9) - f * .8 if s < 0 else x0 - .030 + s * .78, y, z + .040 - over + (f * 2 if s >= 0 else 0) + .05 * math.sin(min(1, max(0, s / .8)) * math.pi)))
    o = R.grid('blanket', V, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)], mat=[bl, cr], which=[int((i / n * 1.5) % .30 < .036 or j in (3, 4)) for j in range(m) for i in range(n)]); t = o.modifiers.new('t', 'SOLIDIFY'); t.thickness = .012; P.fuzz(R, o, R.paint('#D9694A', .8, Sheen_Weight=.3), 26000, .010, .0005, (0, 0, -.2), .8, lock=.3, fq=120)
    # the vipers
    A, B = (x0 - .01, y0, 0), (x1, y0, z); ax = (Vector(B) - Vector(A)).normalized(); rr = .0165 + .0185

    def back(p):
        q = p - Vector(A); rad = q - ax * q.dot(ax); w = min(1, max(0, (.085 - rad.length) / .035)); return (rad.normalized() * w + Vector((0, 0, 1)) * (1 - w)).normalized()
    K = coil(A, B, .085, 2.7, rr, .047, 2.2); viper(R, [(-.04, -.66, .012), (.04, -.60, .014), (.11, -.50, .016), (.14, -.42, .019), (.19, -.385, .026)] + K + [K[-1] + Vector((-.040, -.050, .016)), K[-1] + Vector((-.095, -.075, .030)), K[-1] + Vector((-.150, -.090, .030))], .0185, back, 1, look=(-1, -.30, -.10))
    S = [(-.86 + .88 * i / 26, -.10 + .060 * math.sin(i * .78) * (1 - .35 * i / 26) + .0016 * i, .0185 if i < 23 else .0185 + .010 * (i - 22)) for i in range(27)]; viper(R, S, .0210, None, 5, look=(1, .05, .10))
    R.cam((-.10, -2.02, .47), aim=(.01, .2, .29), lens=43.5, blur=0)
    R.sc.render.film_transparent = False


SC = {k: v for k, v in globals().items() if callable(v) and getattr(v, '__module__', None) == __name__}


def scene(R): return SC[PART](R)
