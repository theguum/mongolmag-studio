# 086 «Үнэн үү, худал уу?»: four things, one a picture.   PART=honey (END=1: closed with a lid) | bull | cloth (--frames 0-7) | rice | diamond (END=1: glowing hot)
import math, os, random, sys
import bpy, bmesh
import numpy as np
from mathutils import Vector, noise
sys.path.insert(0, 'engine')
import props3d as P
PART, END = os.environ.get('PART', 'honey'), bool(os.environ.get('END'))


def studio(R, power=.75, front=420, rim=300):
    """the light of our felt: a wooden studio, a soft lamp left in front, a warm one right behind"""
    R.light('wooden_studio_15', power=power, turn=60, tint='#FFF3E8'); R.soft((-3.2, -3.4, 4.2), size=2.6, power=front, color='#FFF1E0', aim=(0, 0, .5)); R.soft((3.6, 2.6, 2.8), size=2.0, power=rim, color='#FFB98A', aim=(0, 0, .6))


HB, HY, HD = float(os.environ.get('HB', 50)), float(os.environ.get('HY', .80)), float(os.environ.get('HD', 3.0))


def honey(R):
    """a glass jar of honey; a wooden dipper is lifted out of it and the honey runs down in a thread"""
    R.light('wooden_studio_15', power=.9, turn=60, tint='#FFF6E4'); R.soft((-3.2, -3.4, 4.2), size=2.6, power=300, color='#FFF6E6', aim=(0, 0, .5)); R.soft((3.6, 2.6, 2.8), size=2.0, power=200, color='#FFE9BC', aim=(0, 0, .6)); R.soft((0, 3.4, 1.2), size=3.2, power=HB, color='#FFF0C4', aim=(0, 0, .6))       # light from behind: honey glows
    R.sc.cycles.max_bounces = R.sc.cycles.transmission_bounces = 24
    G = P.crisp([(0, 0), (.50, 0), (.575, .02), (.62, .09), (.63, .20), (.63, .86), (.612, .95), (.555, 1.02), (.515, 1.045), (.505, 1.07), (.505, 1.10), (.532, 1.115), (.532, 1.14), (.505, 1.155), (.505, 1.175), (.532, 1.19), (.532, 1.215), (.508, 1.235), (.500, 1.262), (.486, 1.270),
                 (.472, 1.262), (.466, 1.235), (.466, 1.06), (.480, 1.03), (.545, .965), (.585, .90), (.594, .84), (.594, .20), (.588, .11), (.55, .052), (.48, .036), (0, .036)], .006)
    R.lathe([(r, z, 0) for r, z in G], [P.clear(R)], seg=192)
    amber = P.clear(R, '#FFE6A8', 0, 1.49); b = amber.node_tree.nodes['Principled BSDF']; t = amber.node_tree
    v = t.nodes.new('ShaderNodeVolumeAbsorption'); v.inputs['Color'].default_value, v.inputs['Density'].default_value = (1, HY, .07, 1), HD; t.links.new(v.outputs[0], t.nodes['Material Output'].inputs['Volume'])
    top = .90; Z, A = 1.70, math.radians(62); G0 = lambda p: R.lathe([(r, z, 0) for r, z in P.crisp(p, .006)], [amber], seg=160)
    R.ground('#B98A2E'); R.contrast('Medium High Contrast', -.05); R.cam((.22, -8.4, 2.9), aim=(.22, 0, 1.06), lens=112)
    if END:                                                                 # the same jar with its lid on
        G0([(0, .0352), (.48, .0352), (.5508, .0512), (.5888, .1092), (.5948, .20), (.5948, .84), (.5858, top + .006), (.577, top - .004), (.55, top - .010), (0, top - .010)])
        gold = P.bumpy(R.paint('#C79A46', .30, metal=1), 30, .06, .004, 3); o = R.lathe([(0, 1.326, 0), (.44, 1.326, 0), (.455, 1.322, 0), (.468, 1.312, 0), (.482, 1.312, 0), (.495, 1.324, 0), (.510, 1.329, 0), (.545, 1.328, 0), (.566, 1.318, 0), (.577, 1.298, 0), (.577, 1.275, 0), (.577, 1.135, 0), (.577, 1.120, 0), (.586, 1.110, 0), (.586, 1.092, 0), (.576, 1.084, 0), (.552, 1.086, 0), (.550, 1.26, 0), (0, 1.290, 0)], [gold], seg=768)
        for v in o.data.vertices:                                           # the ridges for the fingers
            x, y, z = v.co; r = math.hypot(x, y)
            if 1.12 < z < 1.29 and r > .57: k = 1 + .011 * (abs(math.cos(48 * math.atan2(y, x))) - .5); v.co.x, v.co.y = x * k, y * k
        return
    G0([(0, .0352), (.48, .0352), (.5508, .0512), (.5888, .1092), (.5948, .20), (.5948, .84), (.5858, top + .006), (.577, top - .004), (.55, top - .010), (.16, top - .010), (.085, top + .002), (.05, top + .022), (.030, top + .055), (.020, top + .11), (.0150, top + .20), (.0135, top + .32), (.0135, top + .44), (.016, Z - .30), (.022, Z - .262), (.034, Z - .232), (.056, Z - .208), (.072, Z - .190), (.05, Z - .172), (0, Z - .168)])      # the honey and the thread
    dip = R._add('dipper', None, (.040, 0, Z)); dip.rotation_euler = (0, A, 0)
    coat = [(.170 * math.sin(q * math.pi / 40), -.215 * math.cos(q * math.pi / 40)) for q in range(41)]; c = G0(coat); c.parent = dip
    wood = P.upright(P.bumpy(R.skin('oak_veneer_03', tile=.35, tint='#D9A868', bump=1.2), 20, .08, .003, 3)); z0 = -.19; W = [(0, z0, 0)]
    for i in range(7):                                                      # the grooved head
        q = (i + .5) / 7; r = .055 + .098 * math.sin(math.pi * min(1, q * .93 + .07)) ** .75; z = z0 + .012 + i * .050; W += [(r * .62, z, 0), (r * .94, z + .004, 0), (r, z + .016, 0), (r * .94, z + .028, 0), (r * .62, z + .032, 0)]
    W += [(.036, z0 + .375, 0), (.034, z0 + .42, 0), (.031, z0 + .9, 0), (.033, z0 + 1.10, 0), (.040, z0 + 1.18, 0), (.041, z0 + 1.24, 0), (.030, z0 + 1.275, 0), (0, z0 + 1.283, 0)]
    R.lathe(W, [wood], seg=96).parent = dip


def sheet(R, f=0, n=8, w=1.05, h=1.25, seed=0):
    """a red cloth sewn round a stick, in the wind; f of n = one round of its movement"""
    N, M, T, V = 150, 120, 12, []
    for j in range(M + 1):
        for i in range(N + 1):
            u = i / N
            if j < T:                                                      # round the stick
                t = math.pi * (1 - j / T); V.append((w * (u - .5), -.036 * math.cos(t), h + .036 * math.sin(t))); continue
            v = (j - T) / (M - T); a = 2 * math.pi * f / n; k = v ** .55
            d = -.036 + .100 * k * math.sin(12.5 * u + 1.5 * v - a) + .046 * k * math.sin(23 * u - 2.2 * v - a + 1.2) + .035 * k * noise.noise(Vector((u * 5, v * 3, seed)))
            V.append((w * (u - .5) * (1 - .05 * v), d, h * (1 - v) - .05 * v * math.sin(math.pi * u)))
    F = [(j * (N + 1) + i, j * (N + 1) + i + 1, (j + 1) * (N + 1) + i + 1, (j + 1) * (N + 1) + i) for j in range(M) for i in range(N)]
    red = P.bumpy(R.paint('#B3140F', .74, Sheen_Weight=.30), 220, .25, .002, 2); return R.grid('cloth', V, F, mat=[red])


def bull(R):
    """a hand-felted bull"""
    studio(R, .75, 430, 340); P.beast(R, 'bull', at=(0, 0), size=1.95, turn=-24, fine=1.5, graze=.30, step=.06); R.ground('#7A3018'); R.contrast('Medium High Contrast', -.05); R.cam((0, -7.6, 2.2), aim=(.10, 0, .74), lens=86)


def cloth(R):
    studio(R, .75, 430, 340); stick = P.upright(R.skin('oak_veneer_03', tile=.4, tint='#C08A54')); bar = R.lathe([(0, -.68, 0), (.024, -.675, 0), (.028, -.66, 0), (.028, .66, 0), (.024, .675, 0), (0, .68, 0)], [stick], seg=32); bar.rotation_euler = (0, math.pi / 2, 0); bar.location = (0, 0, 1.25)
    R.contrast('Medium High Contrast', -.05); R.cam((0, -7.6, 1.5), aim=(0, 0, .64), lens=122); H = []
    for f in range(8):
        H.append(sheet(R, f))
    return P.flip(H)


def rice(R):
    """a phone stands in a bowl of rice"""
    studio(R, .8, 460, 330); rg = np.random.default_rng(4); Rb, zt = .98, .80
    arc = lambda r0, z0, r1, z1, k=24: [(r0 + (r1 - r0) * math.sin(q * math.pi / 2 / k) ** .86, z1 - (z1 - z0) * math.cos(q * math.pi / 2 / k)) for q in range(k + 1)]
    B = P.crisp([(0, .03), (.36, .03), (.385, 0), (.42, 0), (.43, .04)], .008) + arc(.45, .055, 1.02, .87) + [(1.018, .882), (1.006, .890), (.992, .888), (.982, .876)] + arc(0, .10, .978, .86)[::-1]
    glaze = P.bumpy(R.paint('#43190F', .20, coat=.8), 9, .10, .01, 3); R.lathe([(r, z, 0) for r, z in B], [glaze], seg=192)
    # grains: one shape, many copies in one mesh
    A, L = 8, 7; T = [(0, 0, -1)] + [(math.cos(2 * math.pi * a / A) * math.sin(math.pi * l / L) ** .62, math.sin(2 * math.pi * a / A) * math.sin(math.pi * l / L) ** .62, -math.cos(math.pi * l / L)) for l in range(1, L) for a in range(A)] + [(0, 0, 1)]
    TF = [(0, 1 + (a + 1) % A, 1 + a) for a in range(A)] + [(1 + (l - 1) * A + a, 1 + (l - 1) * A + (a + 1) % A, 1 + l * A + (a + 1) % A, 1 + l * A + a) for l in range(1, L - 1) for a in range(A)] + [(1 + (L - 2) * A + a, 1 + (L - 2) * A + (a + 1) % A, 1 + (L - 1) * A) for a in range(A)]
    T = np.array(T); n = 9000; r = .955 * np.sqrt(rg.random(n)); a = rg.random(n) * 2 * math.pi; x, y = r * np.cos(a), r * np.sin(a)
    px, py, hp = .05, .10, .17                                              # where the phone stands; rice is heaped round it
    top = zt + .10 * (1 - (r / .955) ** 2) + hp * np.exp(-(((x - px) / .52) ** 2 + ((y - py + .10) / .30) ** 2)) + .018 * np.sin(x * 9 + 1) * np.cos(y * 8); z = top - rg.random(n) ** 1.6 * .10
    rad = .0165 * (.9 + .25 * rg.random(n)); ln = .047 * (.85 + .35 * rg.random(n)); ya = rg.random(n) * 2 * math.pi; ti = rg.normal(size=n) * .33
    d = np.stack([np.cos(ya) * np.cos(ti), np.sin(ya) * np.cos(ti), np.sin(ti)], 1); e1 = np.stack([-np.sin(ya), np.cos(ya), 0 * ya], 1); e2 = np.cross(d, e1)
    bend = rg.normal(size=n) * .10
    V = np.stack([x, y, z], 1)[:, None] + T[None, :, 0:1] * (e1 * rad[:, None])[:, None] + T[None, :, 1:2] * (e2 * (rad * .86)[:, None])[:, None] + T[None, :, 2:3] * (d * ln[:, None])[:, None] + (1 - T[None, :, 2:3] ** 2) * (e2 * (ln * bend)[:, None])[:, None]
    white = R.paint('#EFE6D6', .38, coat=.15, Subsurface_Weight=.25, Subsurface_Scale=.01); m = len(T); F = [tuple(i * m + q for q in f) for i in range(n) for f in TF]; R.grid('rice', V.reshape(-1, 3).tolist(), F, mat=[white])
    fill = R.lathe([(0, zt + .03, 0), (.5, zt + .0, 0), (.93, zt - .06, 0), (.93, zt - .2, 0)], [R.paint('#D9CDB8', .8)], seg=96)
    # the phone: a rounded frame of metal, black glass, one camera, no name
    def slab(w, h, t, rd, mat, at=(0, 0, 0), bev=.012):
        c = bpy.data.curves.new('slab', 'CURVE'); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution = '2D', 'BOTH', t / 2 - bev, bev, 5; pts = []
        for cx, cy, s in ((w / 2 - rd, h / 2 - rd, 0), (-w / 2 + rd, h / 2 - rd, 90), (-w / 2 + rd, -h / 2 + rd, 180), (w / 2 - rd, -h / 2 + rd, 270)):
            pts += [(cx + (rd - bev) * math.cos(math.radians(s + q * 6)), cy + (rd - bev) * math.sin(math.radians(s + q * 6))) for q in range(16)]
        sp = c.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
        for q, p in zip(sp.points, pts): q.co = (*p, 0, 1)
        c.materials.append(mat); return R._add('slab', c, at)
    H = R._add('phone', None, (px, py, zt + .60)); w, h = .74, 1.52; metal, black = R.paint('#3A3436', .30, metal=1), R.paint('#050506', .05, coat=1); Q = [slab(w, h, .085, .125, metal), slab(w - .035, h - .035, .02, .110, black, (0, 0, .040), .006)]
    Q.append(R.lathe([(0, .0, 0), (.020, .0, 0), (.020, .002, 0), (0, .002, 0)], [R.paint('#16161A', .1, coat=1)], seg=48)); Q[-1].location = (0, h / 2 - .075, .0505)
    wet = P.clear(R, '#FFFFFF', 0, 1.33); rn = random.Random(7); spots = []
    for i in range(400):                                                    # drops on the glass
        s = rn.choice([.010, .012, .015, .019, .026, .034]); u, v = rn.uniform(-w / 2 + .05, w / 2 - .05), rn.uniform(-.05, h / 2 - .06)
        if all(math.hypot(u - a, v - b) > (s + c) * 1.25 for a, b, c in spots) and len(spots) < 74: spots.append((u, v, s))
    for u, v, s in spots:
        o = R.mesh('uv_sphere', wet, segments=32, ring_count=20, radius=1); o.scale = (s, s * rn.uniform(1, 1.25), s * .42); o.location = (u, v, .0505); Q.append(o)
    for o in Q: o.parent = H
    H.rotation_euler = (math.radians(90 - 17), 0, 0); H.rotation_mode = 'XYZ'; G = R._add('turn', None, (0, 0, 0)); H.parent = G; H.location = (0, 0, 0); G.location = (px, py, zt + .60); G.rotation_euler = (0, math.radians(9), math.radians(-14))
    R.ground('#7A3018'); R.contrast('Medium High Contrast', -.05); R.cam((0, -8.2, 3.5), aim=(0, 0, .80), lens=92)


def brilliant(R, mat):
    """a round brilliant cut: a cylinder cut by the planes of its 57 facets"""
    m = bmesh.new(); bmesh.ops.create_cone(m, cap_ends=True, segments=96, radius1=1, radius2=1, depth=3); g = .018; rt = .56; ca, pa = math.radians(34.5), math.radians(40.8); ht = g + (1 - rt) * math.tan(ca)
    def cut(az, ang, r, z):                                                 # keeps what lies under the plane through (r, z) at the angle az, tilted by ang
        n = Vector((math.sin(ang) * math.cos(az), math.sin(ang) * math.sin(az), math.cos(ang))); p = Vector((r * math.cos(az), r * math.sin(az), z)); q = bmesh.ops.bisect_plane(m, geom=m.verts[:] + m.edges[:] + m.faces[:], plane_co=p, plane_no=n, clear_outer=True)
        ed = [x for x in q['geom_cut'] if isinstance(x, bmesh.types.BMEdge)]
        if ed: bmesh.ops.edgeloop_fill(m, edges=ed)
    D = math.radians
    cut(0, 0, 0, ht)
    for k in range(8): cut(D(45 * k), ca, 1, g)
    for k in range(8): cut(D(45 * k + 22.5), D(21.5), rt * math.cos(D(22.5)), ht)
    for k in range(16): cut(D(22.5 * k + 11.25), D(39.8), math.cos(D(11.25)) * 1.0, g)
    for k in range(8): cut(D(45 * k), math.pi - pa, 1, -g)
    for k in range(16): cut(D(22.5 * k + 11.25), math.pi - D(41.9), math.cos(D(11.25)) * 1.0, -g)
    bmesh.ops.remove_doubles(m, verts=m.verts[:], dist=1e-5); bmesh.ops.recalc_face_normals(m, faces=m.faces[:]); me = bpy.data.meshes.new('brilliant'); m.to_mesh(me); m.free(); me.materials.append(mat); return R._add('brilliant', me)


CELL = float(os.environ.get('CELL', 4))


def diamond(R):
    """a cut diamond standing on its point; the colours come from three kinds of glass, one for each colour of light"""
    R.sc.cycles.max_bounces = R.sc.cycles.transmission_bounces = R.sc.cycles.glossy_bounces = 32
    R.fill('#FFF1E4', 1.0); t = R.sc.world.node_tree; N, K = t.nodes.new, t.links.new; bg = next(x for x in t.nodes if x.type == 'BACKGROUND')      # a room of white, grey and black patches: every facet finds another one
    co, vo, sp, rp = N('ShaderNodeTexCoord'), N('ShaderNodeTexVoronoi'), N('ShaderNodeSeparateColor'), N('ShaderNodeValToRGB'); vo.inputs['Scale'].default_value = CELL; K(co.outputs['Generated'], vo.inputs['Vector']); K(vo.outputs['Color'], sp.inputs[0]); K(sp.outputs[0], rp.inputs[0]); K(rp.outputs[0], bg.inputs['Color'])
    rp.color_ramp.interpolation = 'CONSTANT'; e = rp.color_ramp.elements; e[0].position, e[0].color = 0, (.012, .010, .012, 1); e[1].position, e[1].color = .30, (.60, .56, .54, 1); e.new(.56).color = (1.25, 1.18, 1.12, 1); e.new(.84).color = (3.4, 3.3, 3.2, 1)
    if END:
        for x, c in zip(e, ((.02, .004, .002, 1), (.9, .16, .03, 1), (2.6, .62, .10, 1), (7.0, 3.2, 1.1, 1))): x.color = c
        R.soft((0, -.4, .02), size=1.5, power=150, color='#FF5A14', aim=(0, 0, .9), shine=False)
    R.soft((0, -5, 6), size=3, power=120 if END else 420, color='#FF9A5A' if END else '#FFFFFF', aim=(0, 0, .9))
    m = bpy.data.materials.new('diamond'); m.use_nodes = True; t = m.node_tree; N, K = t.nodes.new, t.links.new; out = t.nodes['Material Output']; t.nodes.remove(t.nodes['Principled BSDF']); last = None
    for c, ior in (((1, 0, 0, 1), 2.405), ((0, 1, 0, 1), 2.42), ((0, 0, 1, 1), 2.440)):
        b = N('ShaderNodeBsdfGlass'); b.inputs['Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['IOR'].default_value = c, 0, ior
        if last: ad = N('ShaderNodeAddShader'); K(last.outputs[0], ad.inputs[0]); K(b.outputs[0], ad.inputs[1]); last = ad
        else: last = b
    K(last.outputs[0], out.inputs['Surface']); o = brilliant(R, m); o.scale = (.95,) * 3; o.location = (0, 0, .99); o.rotation_euler = (math.radians(float(os.environ.get('TILT', 15))), 0, math.radians(11))
    R.ground('#7A2A12' if END else '#C9B8AA'); R.contrast('High Contrast', -.1); R.cam((0, -8.2, 2.3), aim=(0, 0, .80), lens=105)


def scene(R):
    return globals()[PART](R)
