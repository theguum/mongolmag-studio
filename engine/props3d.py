"""Our own objects for engine/real3d.py, ready to reuse: import props3d as P; g = P.ger(R, at=(0,0), size=6).
Every function returns a handle (an empty object) that can be moved, turned and scaled. Surfaces: Poly Haven (CC0)."""
import math, random
import bpy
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
