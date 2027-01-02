# real-light pictures for L050 «2100 онд Монгол ямар байх вэ?» (props3d; light and surfaces: Poly Haven, CC0; heights: USGS, Mapzen; land: Natural Earth, geoBoundaries)
# PART=<name> KIND=… bash engine/real3d.sh episodes/L050-2100/real.py <out.png | folder --frames a-b> --size WxH --samples N
import json, math, os, random
import bpy
from mathutils import Vector, noise
import props3d as P
PART, KIND = os.environ.get('PART', 'globe'), os.environ.get('KIND', '0')
HERE = os.path.dirname(os.path.abspath(__file__)); GEO, IMG = os.path.join(HERE, 'geo'), os.path.join(HERE, 'img')
OR, GROUND = '#F0592A', '#7A3018'
KID = dict(top='#E8632F', pants='#3A4766', hair='#2A1A14', shoes='#F0E4D2')                                       # the grandchild
GRAN = dict(top='#6E5A96', pants='#4A3B55', hair='#DAD4CC', shoes='#2E2420', long=True)                          # born in 2027, 73 years old in 2100


def ep(name):
    """the scene file of another film, for its helpers"""
    import importlib.util as u
    q = u.spec_from_file_location(name.replace('-', '_'), os.path.join(HERE, '..', name, 'real.py')); m = u.module_from_spec(q); q.loader.exec_module(m); return m


def kids(o): return [o] + [c for k in o.children for c in kids(k)]


def where(R, name, pts):
    """prints where points of the scene stand in the picture (0…1 from the left / top)"""
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); print('WHERE', name, [[round(v.x, 4), round(1 - v.y, 4)] for v in (world_to_camera_view(R.sc, R.sc.camera, Vector(p)) for p in pts)], flush=True)


def warm(R, k=1, aim=(0, 0, .4), s=1):
    R.light('wooden_studio_15', power=.75 * k, turn=60, tint='#FFF3E8')
    R.soft((-3.4 * s, -3.0 * s, 3.6 * s), size=2.6 * s, power=300 * k * s * s, color='#FFF1E0', aim=aim); R.soft((3.4 * s, 2.2 * s, 2.6 * s), size=1.6 * s, power=190 * k * s * s, color='#FFB98A', aim=aim)


def brass(R, c='#B88A3E'): return P.bumpy(R.paint(c, .32, metal=1), 30, .1, .004, 3)
def walnut(R, tile=.9, tint='#B98E74'): return R.skin('black_walnut_veneer_02', tile=tile, tint=tint)
def white(R): return P.bumpy(P.bumpy(R.paint('#F4F7FA', .72, Subsurface_Weight=.15, Subsurface_Scale=.03), 22, .35, .010, 6), 160, .4, .003, 3)


def dots(R, pts, mat, name='dots'):
    """many little balls as one thing: pts = (x, y, z, r)"""
    t = (1 + 5 ** .5) / 2; n = math.hypot(1, t); A = [(-1, t, 0), (1, t, 0), (-1, -t, 0), (1, -t, 0), (0, -1, t), (0, 1, t), (0, -1, -t), (0, 1, -t), (t, 0, -1), (t, 0, 1), (-t, 0, -1), (-t, 0, 1)]
    T = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]; V, F = [], []
    for x, y, z, r in pts:
        q = len(V); V += [(x + a / n * r, y + b / n * r, z + c / n * r) for a, b, c in A]; F += [(q + a, q + b, q + c) for a, b, c in T]
    return R.grid(name, V, F, mat=[mat], smooth=True)


def fir(R, at, size, snowy=True):
    """a small larch of felt, with snow on its branches"""
    K = [P.felted(R, [[(0, 0, .0, .035), (0, 0, .30, .030)]], P.wool(R, '#6A4630'), .010, 3, 'stem')]; g = P.wool(R, '#3E5F4C' if snowy else '#8C7A48')
    for z, r, h in ((.20, .24, .30), (.42, .19, .27), (.62, .135, .30)):
        o = R.lathe([(0, 0, 0), (r * .96, 0, 0), (r, .012, 0), (r * .55, h * .48, 0), (.012, h, 0), (0, h, 0)], [g], seg=40); o.location.z = z; K.append(o); K.append(P.fuzz(R, o, R.paint('#3E5F4C' if snowy else '#8C7A48', .8), 2600, .030, .0010, (0, 0, -.5), .5))
        if snowy: q = R.lathe([(0, h * .36, 0), (r * .66, h * .36, 0), (r * .70, h * .40, 0), (r * .36, h * .74, 0), (.02, h + .018, 0), (0, h + .020, 0)], [white(R)], seg=40); q.location.z = z + .006; K.append(q)
    return P._hold(R, 'fir', K, at, size, 0, 1)


def ball(R, kind='snow', at=(0, 0), sign='2100'):
    """the snow globe: a little Mongolia in a glass ball on a turned wooden foot; kind snow | dry. Gives the middle of the ball"""
    r, cz, snowy = .90, 1.10, kind == 'snow'; x0, y0 = at; wal = walnut(R, .8, '#A8765A'); rn = random.Random(5); old = set(bpy.data.objects)
    R.lathe(P.crisp([(0, 0, 0), (.80, 0, 0), (.82, .02, 0), (.82, .07, 0), (.76, .11, 0), (.70, .18, 0), (.68, .30, 0), (.72, .38, 0), (.735, .42, 0), (.70, .45, 0), (.64, .46, 0), (0, .46, 0)]), [wal], seg=160)
    o = R.lathe(P.crisp([(.700, .400, 0), (.752, .400, 0), (.760, .412, 0), (.752, .436, 0), (.700, .440, 0)]), [brass(R, '#C59A4C')], seg=160)
    P.box(R, (.46, .030, .165), (0, -.700, .235), brass(R, '#D0A556'), .012); q = R.text(sign, (0, -.720, .235), .125, R.paint('#3B2418', .5), depth=.006)
    g = P.clear(R, '#FFFFFF', 0, 1.45); N = 96
    for rr, inv in ((r, False), (r - .016, True)):
        s = R.mesh('uv_sphere', g, segments=N, ring_count=N // 2, radius=rr); s.location.z = cz
        if inv: s.data.flip_normals()
    fl = -.36; R1 = math.sqrt((r - .03) ** 2 - fl ** 2); hill = lambda x, y: cz + fl + .050 * noise.fractal(Vector((x * 1.6, y * 1.6, 4)), .9, 2.1, 4) + .07 * (x * x + y * y)
    V, F, M = [], [], 40
    for j in range(M + 1):
        for i in range(N): a, q = 2 * math.pi * i / N, R1 * (.002 + .998 * j / M); x, y = q * math.cos(a), q * math.sin(a); z = hill(x, y); lim = math.sqrt(max(0, (r - .024) ** 2 - (z - cz) ** 2)); k = min(1, lim / max(q, 1e-6)); V.append((x * k, y * k, z))
    for j in range(M):
        for i in range(N): F.append((j * N + i, (j + 1) * N + i, (j + 1) * N + (i + 1) % N, j * N + (i + 1) % N))
    top = white(R) if snowy else R.skin('dry_ground_01', tile=.9, tint='#E6BE8A', bump=1.6); R.grid('land', V, F, uv=[(x * .9, y * .9) for x, y, _ in V], mat=[top])
    # the sky in the ball: the back half of a dome, light by itself
    sky = R.paint('#FFFFFF', .9); t, b = sky.node_tree, sky.node_tree.nodes['Principled BSDF']; tc, sp, cr = t.nodes.new('ShaderNodeTexCoord'), t.nodes.new('ShaderNodeSeparateXYZ'), t.nodes.new('ShaderNodeValToRGB')
    t.links.new(tc.outputs['Object'], sp.inputs[0]); mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value, mr.inputs[2].default_value = -.45, .85; t.links.new(sp.outputs['Z'], mr.inputs[0]); t.links.new(mr.outputs[0], cr.inputs[0])
    for e, (p, c) in zip(list(cr.color_ramp.elements), ((0, '#F3F6F8' if snowy else '#F6DDB0'), (1, '#8DB6D2' if snowy else '#D79A5C'))): e.position, e.color = p, P.lin(c)
    t.links.new(cr.outputs[0], b.inputs['Base Color']); t.links.new(cr.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .42
    V, F, K = [], [], 48
    for j in range(K + 1):
        for i in range(K + 1): a, e = math.pi * i / K, math.radians(-26) + math.radians(116) * j / K; V.append(((r - .022) * math.cos(a) * math.cos(e), (r - .022) * math.sin(a) * math.cos(e), (r - .022) * math.sin(e)))
    for j in range(K):
        for i in range(K): F.append((j * (K + 1) + i, j * (K + 1) + i + 1, (j + 1) * (K + 1) + i + 1, (j + 1) * (K + 1) + i))
    d = R.grid('sky', V, F, mat=[sky]); d.location.z = cz; d.visible_shadow = False
    gx, gy = -.12, .16; G = P.ger(R, at=(gx, gy), size=.62, turn=-14, glow=26 if snowy else 0); G.location.z = hill(gx, gy) - .012
    if snowy:
        k = .62 / 3.13 if False else None; bpy.context.view_layer.update()
        for x, y, s in ((.44, .34, .74), (-.58, .30, .60), (.62, .06, .50)): fir(R, (x, y), s).location.z = hill(x, y) - .01
        for x, y, tn, c in ((.30, -.34, 200, '#F1E7D6'), (.10, -.50, 160, '#E8DBC4'), (-.42, -.34, 20, '#F1E7D6')): P.beast(R, 'sheep', at=(x, y), size=.20, turn=tn, coat=c, dark='#4A3A30', fine=.5).location.z = hill(x, y) - .004
        L = []
        while len(L) < 330:
            x, y, z = (rn.uniform(-r, r) for _ in range(3))
            if x * x + y * y + z * z < (r - .07) ** 2 and z > fl + .04: L.append((x, y, z + cz, rn.choice((.0065, .0085, .011, .014))))
        dots(R, L, R.paint('#FFFFFF', .8, Emission_Color=P.lin('#FFFFFF'), Emission_Strength=.35))
    else:
        P.grass(R, 900, lambda q: (lambda a, s: (s * math.cos(a), s * math.sin(a), hill(s * math.cos(a), s * math.sin(a))) if math.hypot(s * math.cos(a) - gx, s * math.sin(a) - gy) > .36 else None)(q.uniform(0, 2 * math.pi), math.sqrt(q.random()) * .76), h=(.025, .07), colors=('#D9B877', '#C49A5C', '#A8804A'), seed=4)
        st = P.wool(R, '#7A5A42'); dead = [[(0, 0, 0, .030), (.01, 0, .22, .022), (-.01, .01, .44, .014), (.03, 0, .62, .007)], [(0, 0, .26, .014), (.10, .02, .40, .009), (.13, .03, .52, .005)], [(0, 0, .36, .012), (-.10, 0, .48, .008), (-.16, .02, .56, .004)], [(0, 0, .18, .012), (-.09, -.03, .28, .006)]]
        for x, y, s in ((.48, .26, .9), (-.60, .22, .7)): o = P.felted(R, [[tuple(v * s for v in p[:3]) + (p[3] * s,) for p in b_] for b_ in dead], st, .006, 2, 'dead'); o.location = (x, y, hill(x, y) - .01)
        P.beast(R, 'sheep', at=(.28, -.36), size=.20, turn=205, coat='#D9C6A4', dark='#5A463A', fine=.35, graze=1).location.z = hill(.28, -.36) - .004
    new = [o for o in bpy.data.objects if o not in old and o.parent is None]
    for o in new: o.location.x += x0; o.location.y += y0
    R.sc.cycles.film_transparent_glass = True; R.sc.cycles.transmission_bounces, R.sc.cycles.max_bounces, R.sc.cycles.transparent_max_bounces = 12, 14, 24
    c = R.soft((x0 - .1, y0 - .35, cz + .55), size=.5, power=7 if snowy else 9, color='#E4F0FF' if snowy else '#FFE0B0', aim=(x0, y0, cz - .4), shine=False); c.visible_camera = c.visible_transmission = False
    return Vector((x0, y0, cz))


def globe(R):
    """snow | dry = the ball alone, ask = grandmother and grandchild look into it"""
    c = ball(R, 'dry' if KIND == 'dry' else 'snow'); warm(R, 1, (0, 0, .9), 1.25); R.soft((.4, -5.6, 2.2), size=2.6, power=120, color='#FFF1E0', aim=(0, 0, .8), shine=False); R.ground(GROUND); R.contrast('Medium High Contrast', -.05)
    if KIND == 'ask':
        P.figure(R, 'stand', at=(-1.12, -.66), size=1.24, turn=38, **GRAN); P.figure(R, 'wave', at=(.94, -.92), size=.90, turn=128, **KID); R.cam((.0, -9.0, 2.5), aim=(-.06, -.2, .96), lens=104)
    else: R.cam((0, -8.2, 2.2), aim=(0, 0, .98), lens=125)
    where(R, 'globe', [tuple(c), (c.x, c.y, c.z + .9), (c.x, c.y, 0)])


SC = {k: v for k, v in list(globals().items()) if callable(v)}
def scene(R): return SC[PART](R)
