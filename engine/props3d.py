"""Our own objects for engine/real3d.py, ready to reuse: import props3d as P; g = P.ger(R, at=(0,0), size=6).
Every function returns a handle (an empty object) that can be moved, turned and scaled. Surfaces: Poly Haven (CC0)."""
import math, random
import bpy, bmesh
from real3d import lin


def _hold(R, name, parts, at, size, turn, unit):
    h = R._add(name, None, (at[0], at[1], at[2] if len(at) > 2 else 0))
    for o in parts:
        if o.parent is None:
            o.parent = h
    h.scale, h.rotation_euler.z = (size / unit,) * 3, math.radians(turn)
    return h


def line(R, pts, r, mat, closed=False, name='line'):
    """a round bar, rope or pipe through the points"""
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions, c.bevel_depth, c.bevel_resolution, c.use_fill_caps = '3D', r, 4, True
    sp = c.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = closed
    for p, q in zip(sp.points, pts):
        p.co = (*q, 1)
    c.materials.append(mat)
    return R._add(name, c)


def box(R, size, at, mat, bevel=.01, turn=0, seg=3):
    """a block with soft edges; at = its middle"""
    o = R.mesh('cube', mat, smooth=False, size=1, location=at)
    o.scale = size
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.select_set(False)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width, b.segments, b.harden_normals = bevel, seg, False
        for f in o.data.polygons:
            f.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    o.rotation_euler.z = math.radians(turn)
    return o


def bumpy(m, scale=6, strength=.4, dist=.02, detail=6, stretch=(1, 1, 1)):
    """uneven surface (folds, hand-made look) on top of a material's own relief"""
    t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    N, L = t.nodes.new, t.links.new
    co, mp, no, bp = N('ShaderNodeTexCoord'), N('ShaderNodeMapping'), N('ShaderNodeTexNoise'), N('ShaderNodeBump')
    mp.inputs['Scale'].default_value = stretch
    no.inputs['Scale'].default_value, no.inputs['Detail'].default_value = scale, detail
    bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = strength, dist
    L(co.outputs['Object'], mp.inputs['Vector']); L(mp.outputs['Vector'], no.inputs['Vector']); L(no.outputs[0], bp.inputs['Height'])
    if b.inputs['Normal'].links:
        L(b.inputs['Normal'].links[0].from_socket, bp.inputs['Normal'])
    L(bp.outputs['Normal'], b.inputs['Normal'])
    return m


def vary(m, amount=.25):
    """copies of one object differ a little in brightness, like pieces of real wood"""
    t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    N, L = t.nodes.new, t.links.new
    oi, mr, hs, src = N('ShaderNodeObjectInfo'), N('ShaderNodeMapRange'), N('ShaderNodeHueSaturation'), b.inputs['Base Color'].links
    mr.inputs[3].default_value, mr.inputs[4].default_value = 1 - amount, 1 + amount * .4
    L(oi.outputs['Random'], mr.inputs[0]); L(mr.outputs[0], hs.inputs['Value'])
    if src:
        L(src[0].from_socket, hs.inputs['Color'])
    else:
        hs.inputs['Color'].default_value = b.inputs['Base Color'].default_value
    L(hs.outputs[0], b.inputs['Base Color'])
    return m


PEG = [(0, 0), (.150, 0), (.162, .012), (.166, .05), (.163, .13), (.150, .22), (.128, .30), (.100, .365), (.080, .405), (.072, .43), (.074, .445), (.0, .445)]


def peg(R, mat, seg=48):
    """a little wooden person, 0.68 high; one mesh, ready to be copied many times"""
    b = R.lathe([(r, z, 0) for r, z in PEG], [mat], seg=seg)
    h = R.mesh('uv_sphere', mat, segments=seg, ring_count=seg // 2, radius=.128, location=(0, 0, .552))
    for o in bpy.context.selected_objects:
        o.select_set(False)
    b.select_set(True); h.select_set(True); bpy.context.view_layer.objects.active = b
    bpy.ops.object.modifier_apply(modifier='w'); bpy.ops.object.join(); b.select_set(False)
    return b


def hat(R, kind='fedora', felt='#2B1B1C', band='#E4552F'):
    """a hat for peg(): stands on the top of its head (same place as the figure)"""
    f, b = bumpy(R.paint(felt, .9, Sheen_Weight=.4), 60, .3, .004, 4), R.paint(band, .5)
    if kind == 'fedora':
        P = [(.0, .628, 0), (.118, .620, 0), (.150, .612, 0), (.185, .613, 0), (.205, .622, 0), (.211, .629, 0), (.207, .635, 0), (.190, .629, 0), (.155, .626, 0), (.134, .629, 0), (.1275, .636, 0), (.1265, .638, 1), (.1235, .678, 1), (.1215, .680, 0),
             (.1185, .708, 0), (.1145, .732, 0), (.108, .750, 0), (.097, .762, 0), (.082, .767, 0), (.064, .763, 0), (.04, .755, 0), (.0, .751, 0)]
    else:                                                                  # a round lady's hat
        P = [(.0, .60, 0), (.137, .580, 0), (.158, .562, 0), (.169, .556, 0), (.174, .560, 0), (.170, .570, 0), (.156, .586, 0), (.147, .598, 0), (.1435, .606, 0), (.1425, .608, 1), (.1385, .636, 1), (.1365, .638, 0),
             (.131, .658, 0), (.120, .680, 0), (.103, .699, 0), (.080, .713, 0), (.050, .722, 0), (.022, .7255, 0), (.0, .726, 0)]
    o = R.lathe([(r, z - .6, m) for r, z, m in P], [f, b], seg=96)          # worn a little askew
    o.location, o.rotation_euler = (0, 0, .603), (math.radians(4), math.radians(-5), 0)
    return o


def upright(m):
    """wood with the grain running up"""
    next(n for n in m.node_tree.nodes if n.type == 'MAPPING').inputs['Rotation'].default_value = (0, math.pi / 2, math.pi / 2)
    return m


def ger(R, at=(0, 0), size=6, turn=0, glow=0, door='#E4552F', cloth='#F4EFE6', trim='#D9642F'):
    """a Mongolian ger, size = its width. glow = light inside (seen through the crown and round the door)"""
    rn = random.Random(5)
    cov = R.paint(cloth, .85, Sheen_Weight=.25)
    bumpy(cov, 3.2, .55, .05, 5, (1, 1, .35)); bumpy(cov, 60, .25, .006, 3)
    trimm = bumpy(R.paint(trim, .8), 50, .2, .006, 3)
    rope, wood, dark = bumpy(R.paint('#8A6A4C', .85), 90, .7, .01, 2), R.paint(door, .38, coat=.25), R.paint('#7A2412', .45, coat=.2)
    gold, steel = R.paint('#F2B65A', .3, metal=1), R.paint('#5C5753', .45, metal=1)
    W, H, EAVE, TOP, CR = 3.0, 1.56, 3.13, 2.62, .74
    parts, n = [], 360
    fold = lambda a, s: sum(k * math.sin(f * a + p) for f, p, k in ((7, 1.1, .5), (16, 2.7, .32), (29, .6, .2), (47, 4.1, .12))) * s   # soft hanging folds
    V, F, rows = [], [], [(z / 16 * H, W + .035 * math.sin(math.pi * z / 16)) for z in range(17)]
    for z, r in rows:
        for k in range(n):
            a = 2 * math.pi * k / n
            q = r + fold(a, .016 * (1.25 - z / H))
            V.append((q * math.cos(a), q * math.sin(a), z))
    for j in range(len(rows) - 1):
        for k in range(n):
            a, b = j * n + k, j * n + (k + 1) % n
            F.append((a, b, b + n, a + n))
    parts.append(R.grid('wall', V, F, mat=[cov]))
    V, F, w, M = [], [], [], 26                                            # the roof: 81 poles press through the felt a little; an orange hem at the eaves
    prof = [(EAVE - .045, H - .15), (EAVE, H - .135), (EAVE + .004, H - .06), (EAVE - .012, H + .004)] + [
        (EAVE - .03 - (EAVE - .03 - CR) * u, H + .03 + (TOP - H - .03) * (u ** .94) - .05 * math.sin(math.pi * u)) for u in (i / M for i in range(M + 1))]
    for i, (r, z) in enumerate(prof):
        u = max(0, (i - 4) / M)
        for k in range(n * 2):
            a = math.pi * k / n
            d = (.007 * math.cos(81 * a) * (1 - .5 * u) + fold(a * 1.0, .012) * (1 - u)) * (i > 3)
            e = fold(a, .010) if i < 4 else 0
            V.append(((r + e) * math.cos(a), (r + e) * math.sin(a), z + d))
    for j in range(len(prof) - 1):
        for k in range(2 * n):
            a, b = j * 2 * n + k, j * 2 * n + (k + 1) % (2 * n)
            F.append((a, b, b + 2 * n, a + 2 * n)); w.append(1 if j < 3 else 0)
    parts.append(R.grid('roof', V, F, mat=[cov, trimm], which=w))
    ring = lambda r, z, sag=0: [(r * math.cos(a), r * math.sin(a), z + sag * math.sin(5 * a + z * 9)) for a in (2 * math.pi * k / 180 for k in range(180))]
    for z in (.30, .78, 1.24):                                             # three belts of horse-hair rope
        for d in (0, .052):
            parts.append(line(R, ring(W + .062, z + d, .008), .024, rope, True))
    for k in range(10):                                                    # ropes over the roof
        a = 2 * math.pi * (k + .5) / 10 + rn.uniform(-.05, .05)
        L = [(prof[i][0], prof[i][1]) for i in range(len(prof) - 1, 3, -1)]
        pts = [((r + .01) * math.cos(a + .10 * (1 - r / EAVE)), (r + .01) * math.sin(a + .10 * (1 - r / EAVE)), z + .030) for r, z in L] + [((EAVE + .022) * math.cos(a), (EAVE + .022) * math.sin(a), H - .05), ((EAVE + .018) * math.cos(a), (EAVE + .018) * math.sin(a), H - .135), ((EAVE - .01) * math.cos(a + .004), (EAVE - .01) * math.sin(a + .004), H - .19), ((W + .085) * math.cos(a + .012), (W + .085) * math.sin(a + .012), 1.285)]
        parts.append(line(R, pts, .018, rope))
    parts.append(line(R, ring(CR, TOP), .062, wood, True)); parts.append(line(R, ring(CR * .52, TOP + .17), .030, wood, True))     # the crown (тооно)
    for k in range(4):
        a = math.pi * k / 4 + .2
        parts.append(line(R, [(CR * math.cos(t) * math.cos(a), CR * math.cos(t) * math.sin(a), TOP + .24 * math.sin(t)) for t in (math.pi * i / 24 for i in range(25))], .034 if k % 2 == 0 else .024, wood))
    parts.append(line(R, [(.24, .30, TOP - .3), (.24, .30, TOP + .78)], .075, steel)); parts.append(line(R, [(.24, .30, TOP + .74), (.24, .30, TOP + .80)], .088, steel))
    y = -(W + .07)                                                         # the door looks at the camera
    parts += [box(R, (1.08, .34, .12), (0, y + .05, 1.50), wood, .02), box(R, (1.16, .40, .05), (0, y + .04, 1.58), dark, .012), box(R, (1.12, .42, .11), (0, y + .02, .055), dark, .02)]
    for s in (-1, 1):
        parts.append(box(R, (.11, .34, 1.44), (s * .485, y + .05, .77), wood, .02))
    parts.append(box(R, (.88, .06, 1.38), (0, y + .02, .77), dark, .005))
    for s in (-1, 1):                                                      # two leaves, each with two raised fields
        parts.append(box(R, (.415, .06, 1.33), (s * .213, y - .03, .775), wood, .012))
        for z, h in ((.46, .50), (1.08, .56)):
            parts.append(box(R, (.285, .03, h), (s * .213, y - .065, z), dark, .012))
            d = box(R, (.145, .03, .145), (0, 0, 0), gold, .008); d.rotation_euler, d.scale = (0, math.radians(45), 0), (1, 1, 1); d.location = (s * .213, y - .085, z)
            parts.append(d)
    parts.append(line(R, [(-.045, y - .075, .70), (-.045, y - .10, .73), (-.045, y - .10, .87), (-.045, y - .075, .90)], .013, gold))
    h = _hold(R, 'ger', parts, at, size, turn, 2 * W)
    if glow:
        d = bpy.data.lights.new('fire', 'POINT'); d.energy, d.color, d.shadow_soft_size = glow, lin('#FF9A4A')[:3], .3
        o = R._add('fire', d, (0, 0, 1.3)); o.parent = h
    return h


def snow(R, size=(1.6, 1.6), h=.12, seed=3, n=150, lump=.05):
    """a soft blanket of snow on top of a block, standing at z = 0; round uneven edges"""
    from mathutils import noise, Vector
    m = R.paint('#EEF4F8', .75, Subsurface_Weight=.25, Subsurface_Scale=.05)
    bumpy(m, 26, .5, .02, 8)
    V, F = [], []
    for j in range(n + 1):
        for i in range(n + 1):
            u, v = i / n * 2 - 1, j / n * 2 - 1
            q = max(abs(u), abs(v)); d = (abs(u) ** 7 + abs(v) ** 7) ** (1 / 7) or 1e-6          # a square with round corners
            x, y = u * q / d, v * q / d
            e = max(0, 1 - q ** 12) ** .5                                                     # full in the middle, rolls over the edge
            k = noise.fractal(Vector((u * 1.5 + seed, v * 1.5, 0)), .9, 2.1, 5)
            rim = 1 + q ** 6 * (.022 * noise.noise(Vector((u * 3.5, v * 3.5 + seed, 2))) + .008 * noise.noise(Vector((u * 11, v * 11, seed))))
            V.append((x * size[0] / 2 * rim, y * size[1] / 2 * rim, (h + lump * k) * e - .05 * (1 - e) * (1 + 1.2 * noise.noise(Vector((u * 4, v * 4, seed + 5))))))
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i; F.append((a, a + 1, a + n + 2, a + n + 1))
    return R.grid('snow', V, F, mat=[m])


def ice(R, seed=1, scale=1.7, deep='#2C86AB', light='#A9DDEE'):
    """cracked blue ice as a material"""
    m = R.paint('#CFE6F0', .22, Subsurface_Weight=.12, Subsurface_Scale=.05, Specular_IOR_Level=.5)
    t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    N, L = t.nodes.new, t.links.new
    co, mp, wob, add = N('ShaderNodeTexCoord'), N('ShaderNodeMapping'), N('ShaderNodeTexNoise'), N('ShaderNodeMix')
    mp.inputs['Location'].default_value = (seed * 3.7, seed * 1.9, seed)
    L(co.outputs['Object'], mp.inputs['Vector']); wob.inputs['Scale'].default_value, wob.inputs['Detail'].default_value = 2.4, 5; L(mp.outputs['Vector'], wob.inputs['Vector'])
    add.data_type, add.blend_type = 'RGBA', 'ADD'; add.inputs[0].default_value = .5
    L(mp.outputs['Vector'], add.inputs[6]); L(wob.outputs['Color'], add.inputs[7])
    cr, ln, cl = N('ShaderNodeTexVoronoi'), N('ShaderNodeMapRange'), N('ShaderNodeTexNoise')
    cr.feature, cr.inputs['Scale'].default_value = 'DISTANCE_TO_EDGE', scale; L(add.outputs[2], cr.inputs['Vector'])
    ln.inputs[1].default_value, ln.inputs[2].default_value, ln.inputs[3].default_value, ln.inputs[4].default_value = 0, .016, .85, 0; L(cr.outputs['Distance'], ln.inputs[0])
    cl.inputs['Scale'].default_value, cl.inputs['Detail'].default_value = 5, 8; L(mp.outputs['Vector'], cl.inputs['Vector'])
    c1, c2 = N('ShaderNodeMix'), N('ShaderNodeMix')
    c1.data_type = c2.data_type = 'RGBA'
    c1.inputs[6].default_value, c1.inputs[7].default_value, c2.inputs[7].default_value = lin(deep), lin(light), (1, 1, 1, 1)
    L(cl.outputs[0], c1.inputs[0]); L(ln.outputs[0], c2.inputs[0]); L(c1.outputs[2], c2.inputs[6]); L(c2.outputs[2], b.inputs['Base Color'])
    return m


def clear(R, tint='#FFFFFF', rough=0, ior=1.45):
    """glass or water: one sees through it, and its shadow stays light"""
    m = R.paint(tint, rough, Transmission_Weight=1, IOR=ior)
    t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    N, L = t.nodes.new, t.links.new
    lp, mx, tr, sh = N('ShaderNodeLightPath'), N('ShaderNodeMath'), N('ShaderNodeBsdfTransparent'), N('ShaderNodeMixShader')
    mx.operation, tr.inputs['Color'].default_value = 'MAXIMUM', lin(tint)
    L(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L(lp.outputs['Is Diffuse Ray'], mx.inputs[1]); L(mx.outputs[0], sh.inputs[0]); L(b.outputs[0], sh.inputs[1]); L(tr.outputs[0], sh.inputs[2])
    L(sh.outputs[0], next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL').inputs['Surface'])
    return m


def crisp(prof, e=.005):
    """more points next to the corners of a lathe profile: long walls stay straight in the light (needed for glass); the points may carry a material number"""
    out = [prof[0]]
    for a, b in zip(prof, prof[1:]):
        d = math.hypot(b[0] - a[0], b[1] - a[1])
        if d > 4 * e:
            out += [(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q) + tuple(a[2:]) for q in (e / d, .5, 1 - e / d)]
        out.append(b)
    return out


def glass(R, at=(0, 0), size=1, water=((.82, '#8FD3EE'),), wide=1):
    """a drinking glass, size = its height; water = ((how full 0..1, colour), ...) from the bottom up; wide = how wide for its height"""
    G = [(0, 0), (.27, 0), (.300, .010), (.312, .035), (.355, .975), (.352, .992), (.343, .997), (.334, .99), (.331, .975), (.293, .10), (.27, .078), (0, .07)]
    parts, lo = [R.lathe([(r, z, 0) for r, z in crisp([(r * wide, z) for r, z in G])], [clear(R)], seg=192)], 0
    side = lambda z: (.293 + .038 * (z - .10) / .875) * wide + .0012
    for q, c in water:
        a, b = .08 + lo * .88, .08 + q * .88
        foot = [(0, .0695), (.271 * wide, .0775), (side(.10), .10)] if not lo else [(0, a + .0004), (side(a), a + .0004)]
        parts.append(R.lathe([(r, z, 0) for r, z in crisp(foot + [(side(b), b + .008), (side(b) - .010, b + .001), (side(b) - .03, b), (0, b)])], [clear(R, c, 0, 1.33)], seg=192)); lo = q
    return _hold(R, 'glass', parts, at, size, 0, 1)


def frost(R, seed=1, scale=2.6, veil=.16):
    """clear ice to lay over something: one sees through it, with white cracks and a thin veil"""
    m = clear(R, '#E2F2F8', .03, 1.31)
    t = m.node_tree; N, L = t.nodes.new, t.links.new
    out = next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL'); old = out.inputs['Surface'].links[0].from_socket
    co, no, ad, vo, mr, cl, mc, su, wh, mx = [N('ShaderNode' + k) for k in ('TexCoord', 'TexNoise', 'Mix', 'TexVoronoi', 'MapRange', 'TexNoise', 'MapRange', 'Math', 'BsdfPrincipled', 'MixShader')]
    no.inputs['Scale'].default_value, no.inputs['Detail'].default_value = 2.1 + seed * .1, 6; L(co.outputs['Object'], no.inputs['Vector'])
    ad.data_type, ad.blend_type = 'RGBA', 'ADD'; ad.inputs[0].default_value = .55; L(co.outputs['Object'], ad.inputs[6]); L(no.outputs['Color'], ad.inputs[7])
    vo.feature, vo.inputs['Scale'].default_value = 'DISTANCE_TO_EDGE', scale; L(ad.outputs[2], vo.inputs['Vector'])
    mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = 0, .020, .9, 0; L(vo.outputs['Distance'], mr.inputs[0])
    cl.inputs['Scale'].default_value, cl.inputs['Detail'].default_value = 3.1, 9; L(co.outputs['Object'], cl.inputs['Vector'])
    mc.inputs[1].default_value, mc.inputs[2].default_value, mc.inputs[3].default_value, mc.inputs[4].default_value = .42, .72, veil * .35, veil * 3; L(cl.outputs[0], mc.inputs[0])
    su.operation, su.use_clamp = 'ADD', True; L(mr.outputs[0], su.inputs[0]); L(mc.outputs[0], su.inputs[1])
    wh.inputs['Base Color'].default_value, wh.inputs['Roughness'].default_value = (.86, .94, 1, 1), .25
    L(su.outputs[0], mx.inputs[0]); L(old, mx.inputs[1]); L(wh.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs['Surface'])
    return m


def grass(R, n, place, h=(.05, .14), colors=('#C9AC6B', '#A98B50', '#8C7442'), seed=1, r=.0045, bend=.55):
    """blades of grass; place(rnd) -> (x, y, z) or None"""
    rn, out = random.Random(seed), []
    for c in colors:
        V, F = [], []
        for _ in range(n // len(colors)):
            p = place(rn)
            if not p:
                continue
            k, a, b, w = rn.uniform(*h), rn.uniform(0, 2 * math.pi), rn.uniform(.1, 1) * bend, rn.uniform(.6, 1.3) * r
            dx, dy, sx, sy, o = math.cos(a), math.sin(a), -math.sin(a) * w, math.cos(a) * w, len(V)
            for j in range(5):
                u = j / 4
                x, y, z, q = p[0] + dx * b * k * u * u, p[1] + dy * b * k * u * u, p[2] + k * (u - .22 * b * u * u), 1 - u * .92
                V += [(x - sx * q, y - sy * q, z), (x + sx * q, y + sy * q, z)]
            F += [(o + 2 * j, o + 2 * j + 1, o + 2 * j + 3, o + 2 * j + 2) for j in range(4)]
        out.append(R.grid('grass', V, F, mat=[R.paint(c, .7, Sheen_Weight=.2)]))
    return out


def felted(R, bones, mat, voxel=.011, smooth=5, name='felt'):
    """a hand-felted body: bones = chains of (x, y, z, radius[, width factor along y]); everything grows together into one soft shape. Gives the object (a plain mesh: o.data can be used again by copies)"""
    import numpy as np
    sm = bpy.data.meshes.new('s'); import bmesh
    b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=3, radius=1); b.to_mesh(sm); b.free()
    sv = np.array([v.co[:] for v in sm.vertices]); sf = np.array([p.vertices[:] for p in sm.polygons]); V, F, k = [], [], 0
    for ch in bones:
        ch = [(*c, 1)[:5] for c in ch]
        for p, q in zip(ch, ch[1:] if len(ch) > 1 else ch):
            d = math.dist(p[:3], q[:3]); n = max(1, math.ceil(d / (.30 * max(.004, min(p[3], q[3])))))
            for j in range(n + 1):
                t = j / n; c = [p[i] + (q[i] - p[i]) * t for i in range(5)]
                V.append(sv * [c[3], c[3] * c[4], c[3]] + c[:3]); F.append(sf + k); k += len(sv)
    me = bpy.data.meshes.new(name); me.from_pydata(np.concatenate(V).tolist(), [], np.concatenate(F).tolist())
    o = R._add(name, me)
    r = o.modifiers.new('r', 'REMESH'); r.mode, r.voxel_size, r.use_smooth_shade = 'VOXEL', voxel, True
    f = o.modifiers.new('f', 'SMOOTH'); f.iterations, f.factor = smooth, .5
    ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); o2 = bpy.data.meshes.new_from_object(ev); o.modifiers.clear(); o.data = o2
    o.data.materials.clear(); o.data.materials.append(mat)
    return o


def fuzz(R, o, mat, n=12000, length=.028, r=.0009, lay=(0, 0, 0), curl=.5, where=None, seed=1, lock=.35, fq=42):
    """short loose fibres standing on a felted object; lay = the way the hair lies (length 0…1), where(x, y, z arrays) -> length factor 0…1 per place, lock 0…1 = how far the fibres hold together in tufts"""
    import numpy as np
    me = o.data; rg = np.random.default_rng(seed); me.calc_loop_triangles()
    v = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3)
    t = np.empty(len(me.loop_triangles) * 3, 'i'); me.loop_triangles.foreach_get('vertices', t); t = t.reshape(-1, 3)
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; cr = np.cross(b - a, c - a); ar = np.linalg.norm(cr, axis=1)
    i = rg.choice(len(t), n, p=ar / ar.sum()); u, w = rg.random((2, n, 1)); q = u + w > 1; u, w = np.where(q, 1 - u, u), np.where(q, 1 - w, w)
    p = a[i] + u * (b[i] - a[i]) + w * (c[i] - a[i]); nn = cr[i] / np.maximum(ar[i], 1e-9)[:, None]
    L = length * (.45 + .8 * rg.random((n, 1)))
    if where is not None:
        L = L * np.asarray(where(p[:, 0], p[:, 1], p[:, 2]), 'f').reshape(-1, 1)
    ok = L[:, 0] > length * .04; p, nn, L = p[ok], nn[ok], L[ok]; n = len(p)
    w = rg.normal(size=(9, 3)); w *= (fq * (.6 + .9 * rg.random((9, 1)))) / np.linalg.norm(w, axis=1)[:, None]; tuft = np.stack([np.sin(p @ w[i * 3:i * 3 + 3].T + 7 * i).sum(1) for i in range(3)], 1) * .75
    loose = lambda: rg.normal(size=(n, 3)) * (1 - lock) + tuft * lock * 1.25
    d = nn + np.array(lay) * 1.6 + curl * loose() * .6; d /= np.linalg.norm(d, axis=1)[:, None]
    e = np.cross(d, loose()[:, [1, 2, 0]] + 1e-4); e /= np.maximum(np.linalg.norm(e, axis=1), 1e-6)[:, None]
    K = 5; g = np.linspace(0, 1, K)[None, :, None]
    P3 = p[:, None] - nn[:, None] * length * .06 + d[:, None] * L[:, None] * g + e[:, None] * L[:, None] * curl * .45 * g ** 2 + np.array(lay)[None, None] * L[:, None] * .5 * g ** 2
    h = bpy.data.hair_curves.new('fuzz'); h.add_curves([K] * n)
    h.attributes['position'].data.foreach_set('vector', P3.astype('f').ravel())
    rad = h.attributes.get('radius') or h.attributes.new('radius', 'FLOAT', 'POINT'); rad.data.foreach_set('value', np.tile(r * np.linspace(1, .35, K), n).astype('f'))
    h.materials.append(mat); f = R._add('fuzz', h); f.parent = o
    R.sc.cycles_curves.shape = 'RIBBONS'
    return f


def wool(R, color, soft=.9):
    """plain felt: one colour, a little uneven, with a soft glow on the edges"""
    m = R.paint(color, soft, Sheen_Weight=.25, Sheen_Roughness=.5)
    bumpy(m, 9, .5, .03, 5); bumpy(m, 120, .55, .004, 6)
    return m


def _two(ch):
    """the same chain for the left and the right side"""
    return [[(c[0], c[1] * s, *c[2:]) for c in ch] for s in (1, -1)]


BEASTS = dict(                                                             # length of the body ≈ 1, looks to +x; chains for felted(): (x, y, z, radius[, width])
    horse=dict(
        body=[[(-.40, 0, .61, .150, .95), (-.28, 0, .625, .176, .95), (-.05, 0, .585, .176, 1), (.17, 0, .60, .176, .92), (.30, 0, .625, .148, .82)],
              [(.27, 0, .68, .138, .68), (.41, 0, .845, .100, .60), (.51, 0, .975, .078, .62)], [(.525, 0, .985, .077, .70), (.62, 0, .925, .068, .68), (.725, 0, .850, .046, .78), (.765, 0, .822, .043, .82)],
              [(.565, 0, .925, .066, .60), (.63, 0, .88, .045, .6)]],
        legs=[[(-.33, .080, .50, .118, .66), (-.375, .088, .36, .064, .75), (-.43, .090, .275, .040), (-.408, .090, .11, .028), (-.395, .090, .062, .033)],
              [(.225, .080, .50, .098, .66), (.245, .086, .345, .050), (.247, .086, .25, .039), (.240, .086, .11, .027), (.250, .086, .062, .033)]],
        hoof=[(-.385, .090), (.262, .086)], ears=[(.495, .034, 1.045, .021, .7), (.500, .046, 1.125, .006)], eye=(.603, .0475, .957), coat='#5C301C', dark='#17100E',
        hair=[[(.17, 0, .795, .020, .5), (.31, 0, .935, .034, .42), (.43, 0, 1.055, .034, .42), (.495, 0, 1.098, .026, .5)], [(.53, 0, 1.075, .026, .9), (.585, 0, 1.01, .018, .9)],
              [(-.525, 0, .69, .028), (-.585, 0, .60, .046), (-.612, 0, .42, .052), (-.600, 0, .26, .036), (-.590, 0, .17, .012)]], tuft=(.050, (-.2, 0, -.5)), fur=(.014, (-.5, 0, -.25))),
    cow=dict(
        body=[[(-.43, 0, .61, .158, .95), (-.22, 0, .59, .198, 1), (.08, 0, .58, .206, 1), (.29, 0, .605, .186, .86)], [(.33, 0, .655, .150, .74), (.49, 0, .715, .112, .70)],
              [(.55, 0, .745, .090, .92), (.64, 0, .680, .070, .86)], [(.30, 0, .44, .060, .35), (.42, 0, .52, .050, .35), (.50, 0, .60, .040, .4)]],
        legs=[[(-.37, .092, .47, .112, .66), (-.42, .100, .31, .056), (-.43, .100, .25, .043), (-.405, .100, .11, .034), (-.395, .100, .064, .040)],
              [(.235, .092, .46, .098, .66), (.245, .100, .30, .053), (.247, .100, .24, .042), (.240, .100, .11, .033), (.248, .100, .064, .040)]],
        hoof=[(-.385, .100), (.258, .100)], ears=[(.520, .070, .775, .026), (.490, .135, .775, .040, .6), (.470, .205, .755, .030, .5), (.462, .235, .745, .010)], eye=(.625, .0665, .745), coat='#7E3F22', dark='#23130F',
        nose=[[(.700, 0, .632, .058, 1.0), (.745, 0, .598, .053, 1.05)]], horn=[(.545, .055, .815, .023), (.535, .125, .850, .020), (.550, .172, .915, .013), (.572, .180, .965, .005)],
        hair=[[(-.565, 0, .69, .020), (-.610, 0, .58, .015), (-.618, 0, .36, .013), (-.615, 0, .27, .032), (-.612, 0, .18, .010)], [(.535, 0, .825, .038, 1.3), (.585, 0, .795, .024, 1.3)]], tuft=(.035, (0, 0, -.5)), fur=(.014, (-.5, 0, -.3))),
    bull=dict(
        body=[[(-.43, 0, .60, .150, .95), (-.22, 0, .585, .188, 1), (.05, 0, .60, .216, 1.02), (.27, 0, .655, .222, .95)], [(.33, 0, .74, .180, .80), (.47, 0, .745, .140, .82)],
              [(.56, 0, .735, .106, .98), (.655, 0, .655, .082, .94)], [(.31, 0, .44, .080, .34), (.43, 0, .50, .068, .34), (.52, 0, .585, .050, .4)]],
        legs=[[(-.36, .092, .47, .118, .68), (-.41, .100, .31, .062), (-.42, .100, .25, .049), (-.40, .100, .11, .039), (-.392, .100, .064, .045)],
              [(.235, .098, .47, .112, .70), (.245, .108, .30, .062), (.247, .108, .24, .049), (.240, .108, .11, .038), (.248, .108, .064, .045)]],
        hoof=[(-.382, .100), (.258, .108)], ears=[(.530, .085, .775, .026), (.505, .150, .765, .038, .6), (.488, .210, .738, .028, .5), (.480, .235, .722, .010)], eye=(.650, .0760, .735), coat='#3A241C', dark='#150C0A', nose_color='#54403A', horn_color='#CDB99A', nostril=(.800, .030, .600),
        nose=[[(.715, 0, .610, .066, 1.05), (.765, 0, .572, .060, 1.1)]], horn=[(.560, .070, .825, .034), (.556, .150, .858, .030), (.580, .225, .915, .021), (.625, .255, .985, .011), (.650, .252, 1.030, .004)],
        hair=[[(-.565, 0, .69, .020), (-.610, 0, .58, .015), (-.618, 0, .36, .013), (-.615, 0, .27, .032), (-.612, 0, .18, .010)], [(.545, 0, .850, .046, 1.4), (.600, 0, .815, .032, 1.3)]], tuft=(.035, (0, 0, -.5)), fur=(.014, (-.5, 0, -.3))),
    camel=dict(
        body=[[(-.34, 0, .735, .132, .95), (-.16, 0, .715, .166, .95), (.07, 0, .710, .170, .92), (.23, 0, .725, .140, .85)], [(.110, 0, .820, .135, .78), (.132, 0, .935, .092, .74), (.146, 0, 1.040, .046, .74)],
              [(-.200, 0, .820, .135, .78), (-.210, 0, .935, .090, .74), (-.216, 0, 1.032, .044, .74)], [(.27, 0, .725, .108, .72), (.41, 0, .665, .080, .72), (.52, 0, .700, .068, .75), (.585, 0, .820, .060, .80), (.612, 0, .955, .056, .80)],
              [(.625, 0, 1.003, .058, .86), (.705, 0, .985, .049, .80), (.785, 0, .950, .038, .88), (.812, 0, .935, .035, .92)]],
        legs=[[(-.32, .080, .60, .104, .66), (-.365, .088, .435, .058, .8), (-.405, .090, .335, .036), (-.388, .090, .13, .025), (-.380, .090, .055, .030)],
              [(.195, .080, .58, .078, .70), (.208, .086, .38, .042), (.212, .086, .315, .038), (.208, .086, .13, .025), (.212, .086, .055, .030)]],
        pad=[(-.368, .090), (.226, .086)], ears=[(.600, .036, 1.048, .017), (.588, .050, 1.092, .006)], eye=(.690, .0395, 1.012), coat='#A8743F', dark='#4C2C17',
        hair=[[(.140, 0, 1.055, .044, .75), (.146, 0, 1.085, .026, .75)], [(-.212, 0, 1.046, .042, .75), (-.216, 0, 1.076, .025, .75)], [(.34, 0, .595, .050, .6), (.43, 0, .575, .046, .6), (.535, 0, .615, .045, .6), (.615, 0, .745, .036, .6), (.655, 0, .890, .028, .7)],
              [(.598, 0, 1.062, .034, .9), (.640, 0, 1.060, .024, .9)], [(-.470, 0, .76, .020), (-.515, 0, .64, .016), (-.518, 0, .50, .024), (-.515, 0, .43, .008)],
              [(.190, .125, .60, .045, .6), (.200, .120, .48, .038, .6)], [(.190, -.125, .60, .045, .6), (.200, -.120, .48, .038, .6)]], tuft=(.055, (0, 0, -.55)), fur=(.020, (-.35, 0, -.35))),
    sheep=dict(
        body=[[(-.31, 0, .505, .165, 1), (-.10, 0, .500, .195, 1), (.12, 0, .505, .192, 1), (.25, 0, .535, .158, .95)], [(.27, 0, .590, .130, .86), (.365, 0, .715, .098, .88), (.395, 0, .775, .080, .95)], [(-.445, 0, .500, .100, 1.25), (-.475, 0, .430, .070, 1.3)]],
        legs=[], face=[[(.420, 0, .790, .080, .88), (.530, 0, .725, .062, .84), (.625, 0, .668, .045, .95)]]
        + [[(x, .085 * s, .40, .050), (x - .02 * (x < 0), .085 * s, .235, .030), (x, .085 * s, .10, .021), (x + .006, .085 * s, .048, .025)] for x in (-.265, .185) for s in (1, -1)],
        hoof=[(-.258, .085), (.192, .085)], ears=[(.405, .058, .800, .020), (.388, .120, .770, .032, .5), (.380, .168, .728, .010)], ear_dark=1, eye=(.515, .0560, .775), coat='#DCCDB2', dark='#2E1C14',
        hair=[], tuft=(.03, (0, 0, 0)), fur=(.042, (0, 0, -.12)), curly=1),
    lamb=dict(                                                             # a few days old: long legs, short body, a big head with hanging ears
        body=[[(-.235, 0, .560, .118, 1), (-.08, 0, .562, .136, 1), (.09, 0, .568, .134, 1), (.19, 0, .595, .115, .95)], [(.20, 0, .640, .098, .88), (.275, 0, .765, .078, .9), (.305, 0, .845, .088, 1.0)], [(-.335, 0, .545, .060, 1.15), (-.372, 0, .450, .040, 1.1), (-.372, 0, .345, .030, 1)]],
        legs=[], face=[[(.335, 0, .865, .090, .95), (.430, 0, .812, .070, .90), (.505, 0, .772, .052, 1.0)]]
        + [[(x, .070 * s, .46, .046), (x - .022 * (x < 0), .072 * s, .27, .030), (x, .072 * s, .115, .022), (x + .006, .072 * s, .050, .027)] for x in (-.205, .155) for s in (1, -1)],
        hoof=[(-.198, .072), (.162, .072)], ears=[(.315, .066, .895, .022), (.290, .140, .858, .040, .5), (.275, .190, .795, .012)], ear_dark=1, eye=(.415, .0640, .860), eye_r=.0160, coat='#F2E8D8', dark='#3A241A',
        hair=[], tuft=(.03, (0, 0, 0)), fur=(.030, (0, 0, -.10)), curly=1),
    wolf=dict(                                                             # lean and long-legged, upright ears, a long muzzle, a bushy tail that hangs
        body=[[(-.34, 0, .550, .108, .84), (-.14, 0, .548, .124, .84), (.09, 0, .552, .146, .84), (.23, 0, .590, .134, .80)], [(.25, 0, .635, .126, .82), (.37, 0, .725, .112, .88), (.435, 0, .785, .096, 1.0)],
              [(.455, 0, .800, .094, 1.02), (.530, 0, .775, .068, .92), (.610, 0, .745, .047, .86), (.668, 0, .732, .038, .92)], [(-.415, 0, .565, .050), (-.480, 0, .490, .066), (-.520, 0, .380, .066), (-.535, 0, .270, .044), (-.540, 0, .185, .014)]],
        legs=[[(-.30, .074, .48, .094, .66), (-.345, .080, .335, .050, .75), (-.395, .082, .250, .031), (-.376, .082, .105, .025), (-.366, .082, .038, .027), (-.335, .082, .026, .024)],
              [(.195, .070, .48, .082, .66), (.206, .078, .325, .041), (.209, .080, .245, .032), (.205, .080, .105, .025), (.212, .080, .038, .027), (.240, .080, .026, .024)]],
        ears=[(.438, .052, .850, .034, .6), (.430, .066, .918, .024, .5), (.425, .074, .975, .006)], eye=(.540, .0560, .815), coat='#8F8578', dark='#3B322E', nose_color='#1C1412', nose=[[(.690, 0, .742, .021, 1.15), (.700, 0, .738, .017, 1.1)]],
        hair=[[(-.36, 0, .628, .026, 1.5), (-.12, 0, .645, .032, 1.6), (.12, 0, .670, .040, 1.6), (.28, 0, .742, .042, 1.5), (.38, 0, .835, .030, 1.4)]], tuft=(.030, (-.9, 0, -.35)), fur=(.034, (-.5, 0, -.35))),
    goat=dict(
        body=[[(-.33, 0, .565, .122, .86), (-.12, 0, .555, .146, .92), (.10, 0, .555, .146, .92), (.25, 0, .580, .124, .80)], [(.27, 0, .625, .098, .70), (.385, 0, .775, .070, .70), (.440, 0, .855, .060, .72)],
              [(.465, 0, .880, .062, .78), (.555, 0, .832, .047, .76), (.630, 0, .788, .034, .84)]],
        legs=[[(-.285, .070, .47, .088, .66), (-.330, .075, .315, .040), (-.352, .076, .245, .029), (-.335, .076, .095, .020), (-.328, .076, .048, .024)],
              [(.195, .066, .47, .078, .66), (.208, .070, .305, .035), (.210, .070, .235, .029), (.206, .070, .095, .020), (.212, .070, .048, .024)]],
        hoof=[(-.320, .076), (.220, .070)], ears=[(.452, .052, .880, .018), (.428, .112, .862, .025, .5), (.420, .152, .845, .008)], eye=(.535, .0385, .872), coat='#EFE6DA', dark='#5B463A',
        horn=[(.445, .027, .930, .023), (.405, .046, 1.030, .020), (.335, .070, 1.105, .015), (.250, .096, 1.135, .006)],
        hair=[[(.575, 0, .770, .022, .6), (.582, 0, .705, .018, .6), (.580, 0, .650, .006, .6)], [(-.440, 0, .640, .034, .8), (-.490, 0, .705, .026, .8), (-.505, 0, .740, .010, .8)]], tuft=(.035, (0, 0, -.4)), fur=(.045, (-.15, 0, -.75))))


def _disguised():
    import copy
    s, w = copy.deepcopy(BEASTS['sheep']), BEASTS['wolf']; dx, dz = -.045, .020; mv = lambda c: (c[0] + dx, c[1], c[2] + dz, *c[3:])
    s['face'][0] = [mv(c) for c in w['body'][2]]; s['ears'] = [mv(c) for c in w['ears']]; s['eye'] = mv(w['eye']); s['nose'] = [[mv(c) for c in w['nose'][0]]]; s['nose_color'] = w['nose_color']; s['dark'] = w['coat']; return s


BEASTS['wolfsheep'] = _disguised()
RIG = dict(                                                                # shoulder and head joints (x, z), how far the neck goes down and the head turns when the animal eats, which chains belong to the neck and the head
    horse=dict(S=(.25, .68), H=(.515, .975), k=1.22, a=103, b=42, neck=[1], head=[2, 3], hn=[0], hh=[1]),
    cow=dict(S=(.30, .66), H=(.530, .735), k=1.62, a=72, b=32, neck=[1, 3], head=[2], hn=[], hh=[1]),
    bull=dict(S=(.30, .70), H=(.545, .735), k=1.3, a=50, b=36, neck=[1, 3], head=[2], hn=[], hh=[1]),
    camel=dict(S=(.25, .73), H=(.615, .965), k=1.55, a=82, b=48, neck=[3], head=[4], hn=[2], hh=[3]),
    sheep=dict(S=(.25, .56), H=(.400, .775), k=1.42, a=109, b=41, neck=[1], head=[], hn=[], hh=[]),
    wolfsheep=dict(S=(.25, .56), H=(.400, .800), k=1.42, a=100, b=36, neck=[1], head=[], hn=[], hh=[]),
    lamb=dict(S=(.19, .62), H=(.310, .845), k=1.42, a=109, b=41, neck=[1], head=[], hn=[], hh=[]),
    wolf=dict(S=(.24, .62), H=(.450, .790), k=1.25, a=88, b=34, neck=[1], head=[2], hn=[], hh=[]),
    goat=dict(S=(.25, .62), H=(.450, .860), k=1.45, a=110, b=40, neck=[1], head=[2], hn=[], hh=[0]))


def _posed(kind, graze=0, step=None):
    """the chains of an animal that eats (graze 0…1) and walks (step 0…1 = one round of the legs)"""
    import copy
    b, r = copy.deepcopy(BEASTS[kind]), RIG[kind]; (sx, sz), (hx, hz) = r['S'], r['H']
    turn = lambda x, z, cx, cz, deg, k=1: (cx + k * ((x - cx) * math.cos(math.radians(deg)) + (z - cz) * math.sin(math.radians(deg))), cz + k * (-(x - cx) * math.sin(math.radians(deg)) + (z - cz) * math.cos(math.radians(deg))))
    if graze:
        K = 1 + (r['k'] - 1) * graze; A, B = r['a'] * graze, r['b'] * graze; nx, nz = turn(hx, hz, sx, sz, A, K)

        def nk(c):                                                         # the nearer to the shoulder, the less it moves
            t = max(0, min(1, math.hypot(c[0] - sx, c[2] - sz) / math.hypot(hx - sx, hz - sz))); x, z = turn(c[0], c[2], sx, sz, A * min(1, .35 + .65 * t), 1 + (K - 1) * t)
            return (x, c[1], z, *c[3:])

        def hd(c):
            x, z = turn(c[0], c[2], hx, hz, B); return (x + nx - hx, c[1], z + nz - hz, *c[3:])
        for i in r['neck']: b['body'][i] = [nk(c) for c in b['body'][i]]
        for i in r['head']: b['body'][i] = [hd(c) for c in b['body'][i]]
        for i in r['hn']: b['hair'][i] = [nk(c) for c in b['hair'][i]]
        for i in r['hh']: b['hair'][i] = [hd(c) for c in b['hair'][i]]
        if 'face' in b: b['face'][0] = [hd(c) for c in b['face'][0]]
        if 'nose' in b: b['nose'][0] = [hd(c) for c in b['nose'][0]]
        for q in ('ears', 'horn'):
            if q in b: b[q] = [hd(c) for c in b[q]]
        b['eye'] = hd(b['eye'])
        if 'nostril' in b: b['nostril'] = hd(b['nostril'])
    b['swing'] = (lambda front, side: 0) if step is None else (lambda front, side: 2 * math.pi * (step + (.5 if (side > 0) == front else 0)))
    b['moves'] = step is not None
    return b


def _again(parts):
    """copies that share the shape and the fibres"""
    out = []
    for o in parts:
        c = bpy.data.objects.new(o.name, o.data); bpy.context.scene.collection.objects.link(c); c.location, c.rotation_euler, c.scale = o.location, o.rotation_euler, o.scale; out.append(c)
    return out


def beast(R, kind, at=(0, 0), size=1, turn=0, coat=None, dark=None, fine=1, graze=0, step=None, thin=1):
    """a hand-felted horse, cow, bull, camel, sheep, lamb, wolf or goat (see BEASTS), size = its length, looks to the right (+x). The second one of the same kind, colour and pose costs nothing.
    graze 0…1 = the head goes down to the grass, step 0…1 = one round of walking legs, thin < 1 = a hungry one, fine < 1 = fewer fibres for a crowd"""
    b = _posed(kind, graze, step); coat, dark = coat or b['coat'], dark or b['dark']; key = (kind, coat, dark, graze, step, thin); b['body'][0] = [(x, y, z, r * (.35 + .65 * thin), w * thin) for x, y, z, r, w in b['body'][0]]; made = R.__dict__.setdefault('_beasts', {})
    if key not in made:
        A, D = R.skin('curly_teddy_natural', .5, tint=coat, bump=1.2) if b.get('curly') else wool(R, coat), wool(R, dark); H, E, K = R.paint('#241915', .55), R.paint('#0B0706', .06, coat=1), bumpy(R.paint(b.get('horn_color', '#6B5A49'), .45, coat=.2), 60, .5, .004, 3)
        hA, hD = R.paint(coat, .65, Sheen_Weight=.15), R.paint(dark, .55, Sheen_Weight=.15); P = []

        def leg(c, top, front, side):                                      # a leg swings from its hip; the foot is lifted while it goes forward
            if not b['moves']: return c
            w = b['swing'](front, side); g, up = math.radians(21) * math.sin(w), .055 * max(0, math.cos(w)); d = max(0, top[2] - c[2]); q = d / max(.01, top[2])
            return (c[0] + d * math.sin(g), c[1], c[2] + d * (1 - math.cos(g)) * .6 + up * q * q, *c[3:])
        side = lambda ch, sg: [(c[0], c[1] * sg, *c[2:]) for c in ch]
        legs = [[leg(c, l[0], i == 1, sg) for c in side(l, sg)] for i, l in enumerate(b['legs']) for sg in (1, -1)]
        o = felted(R, b['body'] + legs, A, .0095, 4, kind); P.append(o)
        L, lay = b['fur']; low, c = (lambda x, y, z: (z > .30) * .9 + .1), b.get('curly')
        P.append(fuzz(R, o, hA, int((42000 if c else 26000) * fine), L, .00095 if c else .00075, lay, 1.5 if c else .45, None if c else low, lock=.62 if c else .45, fq=78 if c else 42))
        if 'face' in b:
            f = [b['face'][0]] + [[leg(c, l[0], l[0][0] > 0, l[0][1]) for c in l] for l in b['face'][1:]]
            q = felted(R, f, D, .0075, 3, 'face'); P += [q, fuzz(R, q, hD, int(9000 * fine), .010, .0006, (-.3, 0, -.2), .4)]
        e = felted(R, _two(b['ears']), D if b.get('ear_dark') else A, .006, 2, 'ears'); P += [e, fuzz(R, e, hD if b.get('ear_dark') else hA, int(1800 * fine), .010, .0007, (0, 0, 0), .5)]
        if b['hair']:
            h = felted(R, b['hair'], D, .0075, 2, 'hair'); tl, ty = b['tuft']; P += [h, fuzz(R, h, hD, int(11000 * fine), tl, .0008, ty, .35)]
        if 'nose' in b:
            nc = b.get('nose_color', '#C7A08A'); q = felted(R, b['nose'], wool(R, nc), .007, 3, 'nose'); P += [q, fuzz(R, q, R.paint(nc, .6), int(1500 * fine), .007, .0006)]
        if 'horn' in b:
            P.append(felted(R, _two(b['horn']), K, .005, 2, 'horn'))
        tops = [l[0] for l in b['legs']] or [l[0] for l in b['face'][1::2]]
        foot = lambda x, y, s: leg((x, y * s, 0), next(t for t in tops if (t[0] > 0) == (x > 0)), x > 0, s)
        for x, y in b.get('hoof', []):
            for s in (1, -1):
                P.append(R.lathe([(0, 0, 0), (.043, 0, 0), (.046, .006, 0), (.036, .052, 0), (.030, .058, 0), (0, .058, 0)], [H], seg=32)); P[-1].location = foot(x, y, s)[:3]
        for x, y in b.get('pad', []):
            q = [foot(x, y, s) for s in (1, -1)]; o = felted(R, [[(f[0] - .022, f[1], f[2] + .032, .030, 1.15), (f[0] + .030, f[1], f[2] + .030, .032, 1.2)] for f in q], D, .007, 2, 'pad'); P.append(o)
        x, y, z = b['eye'][:3]
        for s in (1, -1):
            P.append(R.mesh('uv_sphere', E, segments=24, ring_count=12, radius=b.get('eye_r', .0125))); P[-1].location = (x, y * s, z)
            if 'nostril' in b:
                q = b['nostril']; P.append(R.mesh('uv_sphere', H, segments=20, ring_count=10, radius=.0105)); P[-1].location = (q[0], q[1] * s, q[2])
        made[key] = parts = P
    else:
        parts = _again(made[key])
    for o in parts:
        o.parent = None if o.type != 'CURVES' else o.parent
    return _hold(R, kind, parts, at, size, turn, 1)


def flip(handles):
    """frame function: only one of the objects is seen in each frame (poses built beforehand)"""
    def go(f):
        for i, h in enumerate(handles):
            for o in [h] + list(h.children_recursive):
                o.hide_render = i != f % len(handles)
    go(0)
    return go


def person(R, at=(0, 0), size=1, turn=0, deel='#2F5E8C', sash='#E4642F', fur='#3B2418', skin='#D9A27E', fine=1):
    """a little felt person in a deel, sash and winter hat (no face, nobody in particular); size = the height, looks to +x. Copies of the same colours cost nothing"""
    key = ('person', deel, sash, fur); made = R.__dict__.setdefault('_beasts', {})
    if key not in made:
        D, K, F, G = wool(R, deel), wool(R, sash), wool(R, fur), wool(R, skin); hp = lambda c: R.paint(c, .6, Sheen_Weight=.15); P = []
        ring = lambda rx, ry, z, r, w=1: [(rx * math.cos(a), ry * math.sin(a), z, r, w) for a in [2 * math.pi * i / 28 for i in range(29)]]
        arm = lambda s: [(0, .098 * s, .640, .050), (.012, .150 * s, .535, .047), (.040, .162 * s, .425, .044)]
        o = felted(R, [[(0, 0, .185, .150, .92), (0, 0, .30, .137, .92), (0, 0, .43, .120, .95), (0, 0, .55, .118, .98), (0, 0, .635, .098, 1.1)], arm(1), arm(-1)], D, .009, 4, 'deel')
        for v in o.data.vertices:                                          # the hem is cut straight
            v.co.z = max(v.co.z, .072 + .02 * abs(v.co.y) / .15)
        P += [o, fuzz(R, o, hp(deel), int(15000 * fine), .012, .0006, (0, 0, -.3), .5)]
        for b, m, c, n, L in (([ring(.126, .121, .435, .020), ring(.125, .120, .405, .019), [(.118, -.052, .40, .020), (.132, -.062, .33, .016), (.136, -.066, .27, .013)]], K, sash, 3000, .010),
                              ([[(.066, .020, .668, .014, 1.2), (.100, -.005, .628, .013, 1.2), (.106, -.050, .590, .013, 1.2), (.082, -.096, .552, .013, 1.2)]], F, fur, 700, .008),
                              ([[(0, 0, .765, .080, .96), (.006, 0, .800, .080, .96)], [(0, 0, .69, .045), (0, 0, .74, .05)], [(.046, .163, .385, .030)], [(.046, -.163, .385, .030)]], G, skin, 2500, .006),
                              ([ring(.072, .074, .848, .034), [(-.01, .078, .80, .030, .6), (0, .082, .735, .022, .6)], [(-.01, -.078, .80, .030, .6), (0, -.082, .735, .022, .6)], ring(.050, .060, .650, .022)], F, fur, 9000, .030),
                              ([[(-.004, 0, .875, .070), (-.004, 0, .925, .046), (-.004, 0, .960, .020)], [(-.004, 0, .985, .016)]], K, sash, 2500, .009),
                              ([[(-.03, .058 * s, .050, .046, .9), (.045, .060 * s, .040, .036, 1), (.075, .060 * s, .048, .022, 1)] for s in (1, -1)], F, fur, 2500, .008)):
            q = felted(R, b, m, .0075, 3, 'part'); P += [q, fuzz(R, q, hp(c), int(n * fine), L, .0007, (0, 0, 0), .6)]
        made[key] = parts = P
    else:
        parts = _again(made[key])
    for o in parts:
        o.parent = None
    return _hold(R, 'person', parts, at, size, turn, 1)


def sole(t):
    """the outline of a boot sole, t 0…1 round it: (x, y), heel at x = -.26, toe at x = .53"""
    a = 2 * math.pi * t; x = .135 + .395 * math.cos(a); w = .161 - .013 * math.exp(-((x - .10) / .13) ** 2)
    return x, w * math.copysign(abs(math.sin(a)) ** .72, math.sin(a))


def boot(R, at=(0, 0), size=1, turn=0, felt='#7C4530', trim='#E6D3B4', hide='#2A1712', dense=1):
    """a winter boot of felt with a leather rand, a sole and edging; size = its height, looks to +x; dense = 14 for close pictures: many more and finer fibres"""
    F, T, H = wool(R, felt), wool(R, trim), R.skin('fabric_leather_02', .5, tint=hide); P = []
    chain = [(-.085, 0, .92, .190, .94), (-.085, 0, .62, .168, .94), (-.080, 0, .38, .160, .95), (-.062, 0, .22, .172, .90), (.10, 0, .185, .160, .92), (.28, 0, .150, .142, 1.0), (.40, 0, .135, .112, 1.15)]
    o = felted(R, [chain], F, .0085, 4, 'boot')
    for v in o.data.vertices:
        v.co.z = min(max(v.co.z, .055), .985)
    top = lambda x: .118 + .030 * math.exp(-((x + .26) / .10) ** 2) + .040 * math.exp(-((x - .50) / .13) ** 2)
    m = bmesh.new(); m.from_mesh(o.data); bmesh.ops.delete(m, geom=[f for f in m.faces if all(v.co.z < top(v.co.x) - .012 for v in f.verts)], context='FACES'); m.to_mesh(o.data); m.free()
    P += [o, fuzz(R, o, R.paint(felt, .65, Sheen_Weight=.2), 26000 * dense, .013 / dense ** .12, .0006 / dense ** .45, (0, 0, -.1), .9 + .25 * (dense > 1), lock=.3)]
    out = [sole(i / 120) for i in range(120)]; V, N = [], 120                                                     # the leather rand follows the sole
    for k, up in ((1.030, lambda x: .030), (1.050, lambda x: .050), (1.045, lambda x: top(x) * .75), (1.022, lambda x: top(x) - .008), (1.000, lambda x: top(x)), (.965, lambda x: top(x) - .004), (.900, lambda x: top(x) - .030)):
        V += [(.135 + (x - .135) * k, y * (k + (k - 1) * 1.2), up(x)) for x, y in out]
    P.append(R.grid('rand', V, [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(6) for i in range(N)], mat=[H]))
    P.append(R.lathe([(0, .9875, 0), (.166, .9875, 0), (.166, .97, 0), (0, .97, 0)], [R.paint('#1A0E0B', 1)], seg=64)); P[-1].location = (-.085, 0, 0); P[-1].scale.y = .94
    for z, r, c in ((.978, .186, T), (.800, .188, T)):
        q = felted(R, [[(-.085 + r * .985 * math.cos(a), r * .94 * math.sin(a), z, .020) for a in [2 * math.pi * i / 36 for i in range(37)]]], c, .007, 2, 'band'); P += [q, fuzz(R, q, R.paint(trim, .6), 2500 * dense, .008, .0006 / dense ** .45)]
    c = bpy.data.curves.new('sole', 'CURVE'); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution = '2D', 'BOTH', .009, .012, 4
    sp = c.splines.new('POLY'); sp.points.add(N - 1); sp.use_cyclic_u = True
    for (x, y), p in zip(out, sp.points):
        p.co = (.135 + (x - .135) * 1.035, y * 1.07, 0, 1)
    c.materials.append(R.paint('#15100F', .6)); q = R._add('sole', c, (0, 0, .021)); P.append(q)
    return _hold(R, 'boot', P, at, size, turn, 1)


def flake(R, mat, at=(0, 0, 0), size=1, parts=False, seed=0, soft=3, fat=1):
    """a snow crystal with six arms standing in the x-z plane, size = its width. parts=True: the middle and six loose arms as separate objects [middle, arm 1…6] (to break it); fat > 1 = melted, round arms"""
    rn = random.Random(seed); tw = [(.34, .30), (.50, .36), (.66, .27), (.82, .16)]; k = size / 2
    tw = [(t + rn.uniform(-.03, .03) * (seed > 0), l * (1 + rn.uniform(-.2, .2) * (seed > 0))) for t, l in tw]
    at2 = lambda d, a: (d * math.cos(a), 0, d * math.sin(a))

    def arm(i, lo):
        a = math.radians(60 * i + 90); c = [[(*at2(lo, a), .050, .62), (*at2(.70, a), .036, .62), (*at2(1.0, a), .020, .62)]]
        for t, l in tw:
            if t >= lo:
                x, _, z = at2(t, a)
                for s in (1, -1):
                    b = a + s * math.radians(60); c.append([(x, 0, z, .033, .62), (x + l * math.cos(b), 0, z + l * math.sin(b), .019, .62)])
        return c
    hexa = [[(*at2(.20, math.radians(60 * i + 90)), .046, .62) for i in range(7)], [(0, 0, 0, .055, .62), (0, 0, 0, .055, .62)]]
    core = hexa + [[(0, 0, 0, .050, .62), (*at2(.40, math.radians(60 * i + 90)), .045, .62)] for i in range(6)]
    g = [core + [c for i in range(6) for c in arm(i, .2)]] if not parts else [core] + [arm(i, .42) for i in range(6)]
    out = []
    for c in g:
        o = felted(R, [[(x * k, y * k, z * k, r * k * fat, w) for x, y, z, r, w in ch] for ch in c], mat, .0085 * k * min(2, fat), soft, 'flake'); o.location = at; out.append(o)
    return out if parts else out[0]


def frosty(R, tint='#DDF0FF', milk=.25):
    """ice: clear, a little milky, shines on the edges; what stands behind it in the video is seen through it"""
    R.sc.cycles.film_transparent_glass, R.sc.cycles.film_transparent_roughness = True, .2
    return bumpy(R.paint(tint, .06, Transmission_Weight=1 - milk, IOR=1.31, Coat_Weight=.8, Coat_Roughness=.03), 22, .25, .01, 4)


def coin(R, sign, at=(0, 0), size=1, font='/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', metal='#DCDDE0', dark='#3C3633', rough=.24, fit=.92, thin=0):
    """a silver coin with a raised sign, standing on its edge and facing the camera; size = its width; thin: for a sign with small gaps (.014), or they close"""
    m = R.paint(metal, rough, metal=1)
    t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    N, L = t.nodes.new, t.links.new
    ao, mr, mx = N('ShaderNodeAmbientOcclusion'), N('ShaderNodeMapRange'), N('ShaderNodeMix')             # old silver is dark in its corners
    ao.inputs['Distance'].default_value = .035 * size; mr.inputs[1].default_value, mr.inputs[2].default_value = .45, .92
    mx.data_type = 'RGBA'; mx.inputs[6].default_value, mx.inputs[7].default_value = lin(dark), lin(metal)
    L(ao.outputs['AO'], mr.inputs[0]); L(mr.outputs[0], mx.inputs[0]); L(mx.outputs[2], b.inputs['Base Color'])
    bumpy(m, 5, .10, .02, 8); bumpy(m, 160, .10, .002, 3)
    half = [(0, .036), (.60, .036), (.78, .037), (.862, .040), (.872, .046), (.880, .060), (.890, .066), (.955, .066), (.975, .062), (.990, .050), (1, .034)]
    body = R.lathe([(r, z, 0) for r, z in [(r, -z) for r, z in half] + half[::-1]], [m], seg=256)
    parts = [body]
    bead = R.mesh('uv_sphere', m, segments=16, ring_count=8, radius=.0165)
    for side in (1, -1):
        for k in range(88):
            o = bead if side == 1 and k == 0 else R._add('bead', bead.data)
            a = 2 * math.pi * k / 88
            o.location = (.832 * math.cos(a), .832 * math.sin(a), side * .039); parts.append(o)
    for side in (1, -1):
        c = bpy.data.curves.new('sign', 'FONT'); c.body, c.font, c.size = sign, bpy.data.fonts.load(font), 1
        c.extrude, c.bevel_depth, c.bevel_resolution, c.resolution_u, c.offset = .022, .016, 4, 24, -thin
        o = R._add('sign', c); bpy.context.view_layer.update()
        q = [Vector3(v) for v in o.bound_box]; lo, hi = [min(v[i] for v in q) for i in (0, 1)], [max(v[i] for v in q) for i in (0, 1)]
        k = fit / max(hi[1] - lo[1], (hi[0] - lo[0]))
        o.scale, o.location = (k, k, 1), (-(lo[0] + hi[0]) / 2 * k * side, -(lo[1] + hi[1]) / 2 * k, side * .040)
        if side < 0:
            o.rotation_euler.y = math.pi
        c.materials.append(m); parts.append(o)
    up = R._add('up', None); up.rotation_euler.x = math.pi / 2; up.location.z = 1
    for o in parts:
        o.parent = up
    return _hold(R, 'coin', [up], at, size, 0, 2)


def Vector3(v):
    return (v[0], v[1], v[2])


def piece(R, parts, k, h, mat, bevel=.008, at=(0, 0, 0), mid=(0, 0)):
    """a flat piece cut from a board: parts = [[outline, hole, ...], ...] (engine/shapes.py), k = units for one of its lengths, h = thickness, mid = the point of the outline that lands on at.
    The round edge grows outwards by bevel: give shapes.py the same width (bevel / k) as shrink, then the piece keeps its true size"""
    c = bpy.data.curves.new('piece', 'CURVE'); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution = '2D', 'BOTH', max(.0005, h / 2 - bevel), bevel, 3
    for part in parts:
        for ring in part:
            sp = c.splines.new('POLY'); sp.points.add(len(ring) - 1); sp.use_cyclic_u = True
            sp.points.foreach_set('co', [v for x, y in ring for v in ((x - mid[0]) * k, (y - mid[1]) * k, 0, 1)])
    t = bpy.data.objects.new('t', c); R.sc.collection.objects.link(t); bpy.context.view_layer.update()
    m = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(t); m.materials.clear(); m.materials.append(mat)
    return R._add('piece', m, (at[0], at[1], at[2] + h / 2))


def fromabove(R, width, tilt=28, aim=(0, 0, 0)):
    """a camera without perspective, looking down; width = units across the picture. A point (x, y, z) lands at x/width and (y cos tilt + z sin tilt)/width from the middle of the picture"""
    a = math.radians(tilt); o = R.cam((aim[0], aim[1] - 20 * math.sin(a), aim[2] + 20 * math.cos(a)), aim=aim); d = o.data; d.type, d.ortho_scale = 'ORTHO', width; d.clip_end = 100
    r = R.sc.render
    if r.resolution_y > r.resolution_x: d.ortho_scale = width * r.resolution_y / r.resolution_x
    return o


def relief(R, npz, width, lift=18, ramp=((0, '#B98E5C'), (.5, '#9C6B45'), (1, '#F0E4D2')), lo=None, hi=None, cut=None, base=.06, at=(0, 0, 0), rough=.9, sm=0, paint=None, water='#3E7C9E', side=None):
    """real land from engine/relief.py: width = units across, lift = how many times the heights are stretched, ramp = colours from the lowest to the highest place, cut = parts of an outline (engine/shapes.py, same middle; km), base = thickness below the lowest place,
    paint(z, slope, X, Y) -> (ny, nx, 3) = own colours (0…1 as on the screen) instead of the ramp, water = the colour of the lakes, if the file knows them, side = the colour of the cut edge.
    Gives (object, f): f(x km, y km) -> the place on the land (x, y, z)"""
    import numpy as np
    d = np.load(npz); z, st = d['z'].astype('f'), float(d['step']); ny, nx = z.shape; k = width / ((nx - 1) * st)
    if sm:
        g = np.exp(-np.arange(-int(3 * sm), int(3 * sm) + 1) ** 2 / 2 / sm ** 2); g /= g.sum(); pad = len(g) // 2
        for ax in (0, 1): z = np.apply_along_axis(lambda v: np.convolve(np.pad(v, pad, 'edge'), g, 'valid'), ax, z)
    lo = float(np.percentile(z, 1)) if lo is None else lo; hi = float(np.percentile(z, 99.7)) if hi is None else hi; z = np.maximum(z, lo - 60)
    X, Y = np.meshgrid((np.arange(nx) - (nx - 1) / 2) * st, (np.arange(ny) - (ny - 1) / 2) * st); Z = (z - lo) / 1000 * k * lift + base
    ok = np.ones((ny, nx), bool)
    if cut:
        ok[:] = False
        for part in cut:
            for j, ring in enumerate(part):
                p = np.array(ring, 'f'); q = np.roll(p, -1, 0); ins = np.zeros((ny, nx), bool)
                for (x0, y0), (x1, y1) in zip(p, q):
                    c = (y0 > Y) != (y1 > Y); ins ^= c & (X < (x1 - x0) * (Y - y0) / (y1 - y0 + 1e-9) + x0)
                ok = ok & ~ins if j else ok | ins
    n = np.arange(nx * ny).reshape(ny, nx); q = ok[:-1, :-1] & ok[1:, :-1] & ok[:-1, 1:] & ok[1:, 1:]; F = np.stack([n[:-1, :-1][q], n[:-1, 1:][q], n[1:, 1:][q], n[1:, :-1][q]], 1)
    use = np.zeros(nx * ny, bool); use[F.ravel()] = True; new = np.cumsum(use) - 1; V = np.stack([X.ravel() * k, Y.ravel() * k, Z.ravel()], 1)[use]; F = new[F]
    E = np.concatenate([F[:, [i, (i + 1) % 4]] for i in range(4)]); key = np.sort(E, 1); _, i, cnt = np.unique(key[:, 0].astype('i8') * len(V) + key[:, 1], return_index=True, return_counts=True); B = E[i[cnt == 1]]          # the cut edge goes down to the ground
    rim = np.unique(B)
    if cut:                                                                                                                                   # … and follows the outline itself, not the steps of the grid
        P0 = np.concatenate([np.array(r, 'f') for p in cut for r in p]); D_ = np.concatenate([np.roll(np.array(r, 'f'), -1, 0) for p in cut for r in p]) - P0; L2 = (D_ ** 2).sum(1) + 1e-9
        for a in range(0, len(rim), 400):
            r = rim[a:a + 400]; c = V[r, :2] / k; t = np.clip(((c[:, None] - P0) * D_).sum(-1) / L2, 0, 1); near = P0 + t[..., None] * D_; d2 = ((near - c[:, None]) ** 2).sum(-1); j = d2.argmin(1); ii = np.arange(len(r)); g = d2[ii, j] < (1.7 * st) ** 2; V[r[g], :2] = near[ii, j][g] * k
    dn = np.zeros(len(V), 'i8'); dn[rim] = np.arange(len(rim)) + len(V); V2 = np.concatenate([V, V[rim] * [1, 1, 0]]); S = np.stack([B[:, 1], B[:, 0], dn[B[:, 0]], dn[B[:, 1]]], 1)
    me = bpy.data.meshes.new('land'); al = np.concatenate([F, S]); me.vertices.add(len(V2)); me.vertices.foreach_set('co', V2.astype('f').ravel()); me.loops.add(al.size); me.loops.foreach_set('vertex_index', al.ravel().astype('i')); me.polygons.add(len(al)); me.polygons.foreach_set('loop_start', np.arange(len(al)) * 4)
    sm_ = np.ones(len(al), bool); sm_[len(F):] = False; me.polygons.foreach_set('use_smooth', sm_); me.update(); me.validate()
    h = np.clip((z.ravel()[use] - lo) / (hi - lo), 0, 1); h = np.concatenate([h, np.zeros(len(rim))]); col = np.array([lin(c) for _, c in ramp]); ps = [p for p, _ in ramp]; rgba = np.stack([np.interp(h, ps, col[:, j]) for j in range(4)], 1)
    if paint:
        gy, gx = np.gradient(z, st * 1000); c = np.clip(np.asarray(paint(z, np.hypot(gx, gy), X, Y), 'f'), 0, 1).reshape(-1, 3)[use]; c = np.concatenate([c, c[rim]]); rgba[:, :3] = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    at_ = me.attributes.new('Col', 'FLOAT_COLOR', 'POINT'); at_.data.foreach_set('color', rgba.astype('f').ravel()); m = R.paint('#FFFFFF', rough); N = m.node_tree.nodes.new('ShaderNodeVertexColor'); N.layer_name = 'Col'; m.node_tree.links.new(N.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    me.materials.append(bumpy(m, 60, .25, .004, 4)); o = R._add('land', me, at)
    if side: me.materials.append(bumpy(bumpy(R.paint(side, .95), 9, .9, .03, 7, (1, 1, .25)), 3, .4, .02, 4, (1, 1, 6))); mi = np.zeros(len(al), 'i'); mi[len(F):] = 1; me.polygons.foreach_set('material_index', mi)
    if 'water' in d.files:
        W = d['water']; lv = np.where(W, Z, -9.)                                                                                       # the mirror of a lake reaches a little under its shores: so the land itself draws the shoreline
        for _ in range(4): n_ = np.pad(lv, 1, constant_values=-9.); n_ = np.maximum.reduce([n_[1 + a:n_.shape[0] - 1 + a, 1 + b:n_.shape[1] - 1 + b] for a in (-1, 0, 1) for b in (-1, 0, 1)]); lv = np.where(lv > -5, lv, n_)
        i, j = np.nonzero(q & (lv[:-1, :-1] > -5) & (lv[1:, :-1] > -5) & (lv[:-1, 1:] > -5) & (lv[1:, 1:] > -5))
        if len(i):
            c = [np.stack([X[i + a, j + b] * k, Y[i + a, j + b] * k, lv[i, j] + .0022], 1) for a, b in ((0, 0), (0, 1), (1, 1), (1, 0))]; VV = np.stack(c, 1).reshape(-1, 3)
            s = R.grid('water', VV.tolist(), [tuple(range(4 * t, 4 * t + 4)) for t in range(len(i))], mat=[bumpy(R.paint(water, .10, coat=.5), 30, .08, .002, 3)], smooth=False); s.parent = o

    def f(x, y):
        i = min(ny - 1, max(0, round(y / st + (ny - 1) / 2))); j = min(nx - 1, max(0, round(x / st + (nx - 1) / 2))); return (x * k + at[0], y * k + at[1], float(Z[i, j]) + at[2])
    return o, f


# joints of a felt figure of height 1 that looks to +x: hip, knee, ankle, toe | shoulder, elbow, hand (right side y < 0; a second list = the left side, if it is different), pelvis, chest, head, where the face looks (degrees below the horizon)
POSE = {
    'stand': dict(leg=[(0, .052, .46), (.008, .056, .25), (0, .058, .055), (.085, .062, .032)], arm=[(0, .112, .685), (.005, .158, .56), (.035, .160, .435)], body=((0, .47), (0, .70)), head=(.012, .865), look=0),
    'wave': dict(leg=[(0, .052, .46), (.008, .056, .25), (0, .058, .055), (.085, .062, .032)], arm=[(0, .112, .690), (.02, .205, .72), (.03, .225, .875)], arm2=[(0, .112, .685), (.005, .158, .56), (.035, .160, .435)], body=((0, .47), (0, .70)), head=(.012, .865), look=-4),
    'step': dict(leg=[(0, .052, .45), (.085, .056, .26), (.055, .058, .065), (.135, .062, .045)], leg2=[(0, .052, .45), (-.05, .056, .245), (-.155, .058, .085), (-.095, .062, .030)], arm=[(.01, .112, .680), (-.06, .158, .57), (-.03, .165, .455)], arm2=[(.01, .112, .680), (.07, .158, .575), (.16, .150, .52)], body=((0, .46), (.02, .695)), head=(.045, .86), look=4),
    'sit': dict(leg=[(-.085, .060, .135), (.085, .078, .285), (.070, .078, .055), (.150, .082, .032)], arm=[(.02, .112, .375), (.135, .135, .295), (.165, .050, .225)], body=((-.085, .15), (.01, .385)), head=(.065, .545), look=16),
    'cover': dict(leg=[(-.150, .058, .165), (.030, .078, .060), (-.150, .070, .045), (-.230, .068, .036)], arm=[(.085, .108, .250), (.215, .168, .225), (.205, .045, .372)], body=((-.145, .175), (.080, .255)), head=(.205, .265), look=62),
    'hold': dict(leg=[(-.110, .058, .185), (.070, .078, .060), (-.110, .070, .045), (-.190, .068, .036)], arm=[(.020, .108, .345), (.135, .145, .300), (.262, .088, .285)], arm2=[(.020, .108, .345), (.120, .165, .360), (.110, .050, .470)], body=((-.105, .200), (.015, .355)), head=(.090, .420), look=34),
    'lie': dict(leg=[(-.06, .052, .085), (-.27, .060, .080), (-.46, .064, .070), (-.53, .066, .050)], arm=[(.15, .112, .100), (.26, .185, .100), (.33, .060, .190)], body=((-.06, .10), (.15, .115)), head=(.325, .115), look=80),
}


def figure(R, pose='stand', at=(0, 0), size=1, turn=0, top='#E4642F', pants='#33415E', hair='#2A1A14', skin='#D9A27E', shoes='#F0E4D2', long=False, fine=1, z=0):
    """a little felt person in everyday clothes (no face, nobody in particular); size = the height when it stands, looks to +x. Copies of the same clothes and pose cost nothing"""
    key = ('figure', pose, top, pants, hair, shoes, long); made = R.__dict__.setdefault('_beasts', {})
    if key not in made:
        J = POSE[pose]; T, B, H, K, S = (wool(R, c) for c in (top, pants, hair, skin, shoes)); hp = lambda c: R.paint(c, .6, Sheen_Weight=.15); P = []
        side = lambda n, s: [(x, y * s, zz) for x, y, zz in (J.get(n + '2', J[n]) if s > 0 else J[n])]
        (px, pz), (cx, cz) = J['body']; hx, hz = J['head']; a = math.radians(J['look']); fx, fz = math.cos(a), -math.sin(a); ux, uz = math.sin(a), math.cos(a)                   # where the face looks, where the top of the head is
        dx, dz = cx - px, cz - pz; L = math.hypot(dx, dz); dx, dz = dx / L, dz / L
        legs = [[(*p, r) for p, r in zip(side('leg', s), (.066, .056, .050))] for s in (1, -1)] + [[(px, 0, pz, .082, 1.22), (px + dx * .05, 0, pz + dz * .05, .086, 1.18)]]
        arms = [[(*p, r) for p, r in zip(side('arm', s), (.050, .046, .043))] for s in (1, -1)]
        body = [[(px + dx * .045, 0, pz + dz * .045, .094, 1.18), (px + dx * L * .55, 0, pz + dz * L * .55, .093, 1.15), (cx, 0, cz - .01, .086, 1.25), (cx + dx * .045, 0, cz + dz * .045, .055, 1.1)]]
        nx_, nz_ = cx + (hx - cx) * .42, cz + (hz - cz) * .42
        hm = [(hx - fx * .030 + ux * .020, 0, hz - fz * .030 + uz * .020, .108), (hx - fx * .012 + ux * .045, 0, hz - fz * .012 + uz * .045, .092)]
        locks = [hm, [(hx - fx * .055 - ux * .035, 0, hz - fz * .055 - uz * .035, .078, 1.1)], [(hx + fx * .058 + ux * .072, .045, hz + fz * .058 + uz * .072, .036), (hx + fx * .070 + ux * .062, -.030, hz + fz * .070 + uz * .062, .034)]]
        if long: locks += [[(hx - fx * .060, 0, hz - fz * .060, .085, 1.15), (hx - fx * .085 - ux * .10, 0, hz - fz * .085 - uz * .10, .070, 1.25), (hx - fx * .090 - ux * .19, 0, hz - fz * .090 - uz * .19, .050, 1.3)]]
        for bones, m, c, n, Ln, vx in ((legs, B, pants, 9000, .009, .0085), (arms + body, T, top, 14000, .012, .0085),
                                       ([[(nx_, 0, nz_, .042), (hx, 0, hz - .02 * uz, .05)], [(hx, 0, hz, .100, .97), (hx + fx * .012 - ux * .020, 0, hz + fz * .012 - uz * .020, .094, .97)]] + [[(*side('arm', s)[2], .036), tuple(b + (b - a_) * .16 for a_, b in zip(side('arm', s)[1], side('arm', s)[2])) + (.030,)] for s in (1, -1)], K, skin, 3000, .006, .0075),
                                       (locks, H, hair, 9000, .020, .0075), ([[(*side('leg', s)[2], .047), (*side('leg', s)[3], .034, 1.15)] for s in (1, -1)], S, shoes, 2500, .008, .0075)):
            o = felted(R, bones, m, vx, 3, 'part')
            if c == shoes and pose in ('stand', 'wave', 'sit'):
                for v in o.data.vertices: v.co.z = max(v.co.z, .004)
            P += [o, fuzz(R, o, hp(c), int(n * fine), Ln, .0007, (0, 0, -.1), .6)]
        made[key] = parts = P
    else:
        parts = _again(made[key])
    for o in parts:
        o.parent = None
    h = _hold(R, 'figure', parts, at, size, turn, 1); h.location.z = z
    return h
