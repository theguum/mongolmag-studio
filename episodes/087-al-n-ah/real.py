# 087 «Аль нь ах вэ?»: eight things, one a picture.   PART=shark | tree | can | opener | lighter | match | ub | ny
import math, os, random, sys
import bpy
sys.path.insert(0, 'engine')
import props3d as P
PART = os.environ.get('PART', 'can')


def studio(R, power=.75, front=420, rim=300):
    """the light of our felt: a wooden studio, a soft lamp left in front, a warm one right behind"""
    R.light('wooden_studio_15', power=power, turn=60, tint='#FFF3E8'); R.soft((-3.2, -3.4, 4.2), size=2.6, power=front, color='#FFF1E0', aim=(0, 0, .5)); R.soft((3.6, 2.6, 2.8), size=2.0, power=rim, color='#FFB98A', aim=(0, 0, .6))


def shiny(R):
    """for metal: big panels left, right and behind the camera"""
    R.light('wooden_studio_15', power=.9, turn=60, tint='#FFF3E8')
    R.soft((-4, -1.5, 2.4), size=3.2, power=330, color='#FFF4E8', aim=(0, 0, .7)); R.soft((4, -.6, 2.2), size=2.6, power=230, color='#FFC9A0', aim=(0, 0, .7)); R.soft((0, -7.5, 4.6), size=4.5, power=330, color='#FFF1E4', aim=(0, 0, .8))


def view(R, z=.8, lens=92, x=0, up=2.6, ground='#7A3018'):
    R.ground(ground); R.contrast('Medium High Contrast', -.05); R.cam((x, -8.4, up), aim=(x, 0, z), lens=lens)


def glowing(R, at, power=40, r=.10):
    """the light a flame throws on what stands round it (the flame itself is its own picture, the page lets it flicker)"""
    l = bpy.data.lights.new('flame', 'POINT'); l.energy, l.color, l.shadow_soft_size = power, (1, .52, .18), r; q = bpy.data.objects.new('flame', l); R.sc.collection.objects.link(q); q.location = at


def flame(R):
    """one flame, alone: bright inside, orange at its edge and tip, bluish and clear at the foot"""
    R.fill('#FFFFFF', .0); R.sc.view_settings.view_transform = 'Standard'; R.sc.view_settings.look = 'None'; h, n = 2.0, 72; prof = lambda q: 2.62 * q ** .62 * (1 - q) ** .92 * .150 * h
    o = R.lathe([(0, 0, 0)] + [(prof(i / n), h * i / n, 0) for i in range(1, n)] + [(0, h, 0)], [None], seg=96)
    for v in o.data.vertices:
        q = v.co.z / h; v.co.x += .035 * h * math.sin(q * 4.6) * q + .02 * h * q * q
    m = bpy.data.materials.new('flame'); m.use_nodes = True; t = m.node_tree; N, K = t.nodes.new, t.links.new; t.nodes.remove(t.nodes['Principled BSDF']); out = t.nodes['Material Output']
    co, sp, lw, c1, c2, al, ab, mu, mc, em, tr, mx = [N('ShaderNode' + k) for k in ('TexCoord', 'SeparateXYZ', 'LayerWeight', 'ValToRGB', 'ValToRGB', 'ValToRGB', 'ValToRGB', 'Math', 'MixRGB', 'Emission', 'BsdfTransparent', 'MixShader')]
    lw.inputs['Blend'].default_value = .5; K(co.outputs['Generated'], sp.inputs[0]); K(lw.outputs['Facing'], c1.inputs[0]); K(lw.outputs['Facing'], al.inputs[0]); K(sp.outputs['Z'], ab.inputs[0]); K(sp.outputs['Z'], c2.inputs[0])
    def ramp(r, L):
        e = r.color_ramp.elements; e[0].position, e[0].color = L[0]; e[1].position, e[1].color = L[-1]
        for p, c in L[1:-1]: e.new(p).color = c
    g = lambda x: (x, x, x, 1)
    ramp(c1, [(0, (1, .90, .50, 1)), (.28, (1, .72, .20, 1)), (.60, (1, .40, .045, 1)), (1, (.85, .13, .01, 1))]); ramp(c2, [(0, (.16, .30, 1, 1)), (.10, (.55, .45, .62, 1)), (.26, (1, .92, .85, 1)), (.55, (1, 1, 1, 1)), (.82, (1, .74, .55, 1)), (1, (.95, .42, .2, 1))])
    ramp(al, [(0, g(1)), (.45, g(.92)), (.78, g(.5)), (1, g(0))]); ramp(ab, [(0, g(.10)), (.10, g(.34)), (.30, g(.96)), (1, g(.96))])
    mu.operation = 'MULTIPLY'; mc.blend_type = 'MULTIPLY'; mc.inputs[0].default_value = 1; K(c1.outputs[0], mc.inputs[1]); K(c2.outputs[0], mc.inputs[2])
    K(al.outputs[0], mu.inputs[0]); K(ab.outputs[0], mu.inputs[1]); K(mc.outputs[0], em.inputs['Color']); K(mu.outputs[0], mx.inputs[0]); K(tr.outputs[0], mx.inputs[1]); K(em.outputs[0], mx.inputs[2]); K(mx.outputs[0], out.inputs['Surface'])
    o.data.materials.clear(); o.data.materials.append(m); R.cam((0, -9, 1.0), aim=(.03, 0, 1.0), lens=118)


def plate(R, pts, t, mat, bev=.005):
    """a flat piece of metal standing upright: pts = its outline (x, z)"""
    c = bpy.data.curves.new('plate', 'CURVE'); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution = '2D', 'BOTH', t / 2 - bev, bev, 3
    sp = c.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
    for q, p in zip(sp.points, pts): q.co = (*p, 0, 1)
    c.materials.append(mat); o = R._add('plate', c, (0, 0, 0)); o.rotation_euler.x = math.pi / 2; return o


def smooth(pts, n=6):
    """a closed line through the points, rounded (Catmull-Rom); a point given with a third value stays sharp"""
    L, out = len(pts), []
    for i in range(L):
        a, b, c, d = pts[i - 1], pts[i], pts[(i + 1) % L], pts[(i + 2) % L]
        if len(b) > 2: a = b
        if len(c) > 2: d = c
        for k in range(n):
            t = k / n; out.append(tuple(.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)))
    return out


def shark(R):
    """the bronze shark without its stand, swimming"""
    import bmesh
    R.light('wooden_studio_15', power=1.25, turn=60, tint='#FFF3E8'); R.soft((-4, -3.5, 3.4), size=3.2, power=620, color='#FFF1E4', aim=(0, 0, .8)); R.soft((3.8, 1.2, 2.6), size=2.4, power=420, color='#FFB98A', aim=(0, 0, .8)); R.soft((0, -7.5, 3.6), size=4.5, power=460, color='#FFF1E4', aim=(0, 0, .8))
    h = R.obj('bronze_shark_statue', size=2.5, turn=-66, z=-.12); o = next(x for x in bpy.data.objects if x.type == 'MESH' and x.name.startswith('bronze')); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    seen, parts = set(), []
    for v in bm.verts:
        if v in seen: continue
        st, isl = [v], []; seen.add(v)
        while st:
            a = st.pop(); isl.append(a)
            for e in a.link_edges:
                w = e.other_vert(a)
                if w not in seen: seen.add(w); st.append(w)
        parts.append(isl)
    keep = max(parts, key=len); bmesh.ops.delete(bm, geom=[v for p in parts if p is not keep for v in p], context='VERTS'); bm.to_mesh(o.data); bm.free(); o.data.update(); view(R, z=.70, lens=116)


def tree(R):
    studio(R, 1.2, 760, 420); R.obj('tree_small_02', size=2.0, turn=20); view(R, z=.98, lens=128)


def can(R):
    """a tin with ribs"""
    shiny(R); tin = P.bumpy(R.paint('#CFCDCB', .27, metal=1), 26, .05, .004, 3); wall = [(.485 + .0105 * (.5 - .5 * math.cos((z - .34) / .068 * 2 * math.pi)) * (.34 <= z <= .952), z) for z in [.07 + i * .0068 for i in range(173)]]
    Q = P.crisp([(0, .03), (.455, .03), (.462, 0), (.497, 0), (.506, .02), (.500, .050)], .005) + wall + P.crisp([(.500, 1.262), (.507, 1.285), (.500, 1.308), (.486, 1.313), (.473, 1.303), (.467, 1.268), (.455, 1.262), (.405, 1.262), (.392, 1.272), (.368, 1.272), (.355, 1.262), (.262, 1.262), (.250, 1.271), (.226, 1.271), (.214, 1.262), (0, 1.262)], .004)
    R.lathe([(r, z, 0) for r, z in Q], [tin], seg=192); view(R, z=.64, lens=160, up=3.0, ground='#C4A79A')


def opener(R):
    """the old can opener with its wooden handle"""
    shiny(R); wood = P.upright(P.bumpy(R.skin('oak_veneer_03', tile=.5, tint='#C98A4B', bump=1.1), 18, .07, .003, 3)); steel = P.bumpy(R.paint('#B9BBC0', .26, metal=1), 34, .07, .004, 3); H = R._add('opener', None, (0, 0, 0))
    h = R.lathe([(r, z, 0) for r, z in P.crisp([(0, 0), (.100, 0), (.128, .020), (.138, .07), (.126, .30), (.120, .48), (.130, .70), (.128, .80), (.112, .845), (0, .85)], .006)], [wood], seg=96); f = R.lathe([(r, z, 0) for r, z in P.crisp([(0, .80), (.136, .80), (.140, .81), (.134, .95), (.120, .965), (0, .965)], .004)], [steel], seg=96)
    p = plate(R, smooth([(-.060, .90, 1), (.060, .90, 1), (.062, 1.06), (.085, 1.085), (.165, 1.050), (.200, 1.065), (.196, 1.110), (.120, 1.165), (.070, 1.215), (.072, 1.285), (.130, 1.325), (.250, 1.285), (.335, 1.180), (.372, 1.030, 1), (.425, 1.160), (.400, 1.345), (.290, 1.500), (.130, 1.585), (.000, 1.590), (-.060, 1.530), (-.068, 1.30)]), .034, steel, .007)
    for o in (h, f, p): o.parent = H
    H.rotation_euler = (math.radians(-6), math.radians(6), math.radians(-24)); view(R, z=.80, lens=150, ground='#B08A7C')


def lighter(R):
    shiny(R); R.obj('vintage_lighter', size=1.72, turn=-20); glowing(R, (.36, -.02, 1.22), 34); view(R, z=.60, lens=130, ground='#C4A79A')


def match(R):
    """a burning match, as big as the lighter"""
    studio(R, .6, 330, 260); wood = P.upright(P.bumpy(R.skin('oak_veneer_03', tile=.5, tint='#F0CE96', bump=1.2), 26, .10, .004, 3)); H = R._add('match', None, (0, 0, 0)); black = P.bumpy(R.paint('#140D0B', .75), 60, .5, .006, 4)
    a = P.box(R, (.115, .115, 1.16), (0, 0, .58), wood, bevel=.012); b = P.box(R, (.112, .112, .20), (0, 0, 1.24), black, bevel=.014); s = R.mesh('uv_sphere', P.bumpy(R.paint('#2A100C', .6), 40, .6, .01, 4), segments=48, ring_count=32, radius=1); s.scale = (.088, .088, .125); s.location = (0, 0, 1.385)
    for o in (a, b, s): o.parent = H
    H.rotation_euler = (0, math.radians(-7), math.radians(24)); bpy.context.view_layer.update(); p = H.matrix_world @ s.location; glowing(R, (p.x, p.y - .05, p.z + .22), 44); view(R, z=.74, lens=160)


def ub(R):
    """where Ulaanbaatar began: a camp of felt tents"""
    studio(R, .8, 460, 320); P.ger(R, at=(0, -.35), size=1.55); P.ger(R, at=(-1.02, .95), size=1.10, turn=-16); P.ger(R, at=(1.05, 1.05), size=1.05, turn=18); view(R, z=.40, lens=98, up=3.2)


def ny(R):
    """a small New York cut from wood"""
    studio(R, .8, 470, 320); dark, mid, light = [P.upright(R.skin(s, tile=.8, tint=c, bump=1.2)) for s, c in (('black_walnut_veneer_02', '#A5714F'), ('oak_veneer_03', '#B9793F'), ('oak_veneer_03', '#E2B983'))]
    def tower(x, y, w, d, L, mat, step=.062, spire=0):
        z0, V, F = 0, [], []
        def add(cx, cy, cz, a, b, c):
            n = len(V); V.extend([(cx + i * a / 2, cy + j * b / 2, cz + k * c / 2) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]); F.extend([tuple(n + q for q in f) for f in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3))])
        for s, z1 in L:
            a, b, c = w * s, d * s, z1 - z0; P.box(R, (a, b, c), (x, y, z0 + c / 2), mat, bevel=.006)
            for u, v, along in ((a, b, 0), (b, a, 1)):                      # the ribs between the windows
                k = max(2, round(u / step))
                for i in range(k + 1):
                    p = -u / 2 + .012 + i * (u - .024) / k
                    for g in (-1, 1): add(*((x + p, y + g * (b / 2 + .004), z0 + c / 2 - .012, .020, .012, c - .03) if not along else (x + g * (a / 2 + .004), y + p, z0 + c / 2 - .012, .012, .020, c - .03)))
            z0 = z1
        R.grid('ribs', V, F, mat=[mat], smooth=False)
        if spire: o = R.lathe([(0, 0, 0), (.040, 0, 0), (.034, .05, 0), (.016, .09, 0), (.010, spire, 0), (0, spire + .01, 0)], [mat], seg=32); o.location = (x, y, z0)
    def tank(x, y, z, s=1):                                                # the water tanks on the roofs
        o = R.lathe([(0, .09, 0), (.052, .09, 0), (.054, .20, 0), (.060, .202, 0), (0, .262, 0)], [dark], seg=40); o.location = (x, y, z); o.scale = (s,) * 3
        for i in (-1, 1):
            for j in (-1, 1): P.box(R, (.010, .010, .10 * s), (x + i * .034 * s, y + j * .034 * s, z + .05 * s), dark, bevel=.001)
    tower(0, .25, .56, .50, [(1, .62), (.80, 1.02), (.62, 1.72), (.44, 1.88), (.26, 1.98)], light, spire=.42)
    tower(-.58, .10, .42, .42, [(1, 1.18), (.72, 1.36)], dark); tower(.60, .18, .40, .44, [(1, 1.42)], dark); tank(.66, .10, 1.42)
    tower(-.98, .02, .34, .40, [(1, .80)], light); tank(-1.0, -.04, .80, .95); tower(1.02, .05, .36, .40, [(1, .92), (.66, 1.08)], light)
    tower(-.34, -.42, .36, .34, [(1, .56)], mid); tower(.10, -.50, .40, .30, [(1, .40)], dark); tower(.54, -.42, .36, .34, [(1, .66)], mid); tank(.50, -.44, .66, .85); tower(-.80, -.44, .34, .30, [(1, .36)], dark); tower(.94, -.44, .32, .30, [(1, .42)], light)
    view(R, z=1.06, lens=92, up=3.6)


def scene(R):
    return globals()[PART](R)
