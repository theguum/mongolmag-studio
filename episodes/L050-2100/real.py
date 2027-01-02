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
GRAN = dict(top='#4E7C86', pants='#2F4650', hair='#EFE9E2', shoes='#2E2420', long=True)                          # born in 2027, 73 years old in 2100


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
    P.box(R, (.56, .030, .200), (0, -.706, .225), P.bumpy(R.paint('#E2BE78', .42, metal=.85), 30, .1, .004, 3), .014); q = R.text(sign, (0, -.726, .165), .165, R.paint('#3B2012', .5), depth=.006)
    g = P.clear(R, '#FFFFFF', 0, 1.45); N = 96
    for rr, inv in ((r, False), (r - .016, True)):
        s = R.mesh('uv_sphere', g, segments=N, ring_count=N // 2, radius=rr); s.location.z = cz
        if inv: s.data.flip_normals()
    fl = -.36; R1 = math.sqrt((r - .03) ** 2 - fl ** 2); hill = lambda x, y: cz + fl + .050 * noise.fractal(Vector((x * 1.6, y * 1.6, 4)), .9, 2.1, 4) + .07 * (x * x + y * y)
    V, F, M = [], [], 40
    for j in range(M + 1):
        for i in range(N): a, q = 2 * math.pi * i / N, R1 * (.002 + .998 * j / M); x, y = q * math.cos(a), q * math.sin(a); z = hill(x, y); lim = math.sqrt(max(0, (r - .024) ** 2 - (z - cz) ** 2)); k = min(1, lim / max(q, 1e-6)); V.append((x * k, y * k, z))
    for j in range(1, 13):                                                                              # down along the glass to the foot
        for i in range(N): x, y, z = V[M * N + i]; z1 = z + (.452 - z) * j / 12; q = math.sqrt(max(0, (r - .030) ** 2 - (z1 - cz) ** 2)); a = 2 * math.pi * i / N; V.append((q * math.cos(a), q * math.sin(a), z1))
    for j in range(M + 12):
        for i in range(N): F.append((j * N + i, (j + 1) * N + i, (j + 1) * N + (i + 1) % N, j * N + (i + 1) % N))
    top = white(R) if snowy else R.skin('dry_ground_01', tile=.9, tint='#E6BE8A', bump=1.6); R.grid('land', V, F, uv=[(x * .9, (y if i < (M + 1) * N else z * 1.4) * .9) for i, (x, y, z) in enumerate(V)], mat=[top, top if snowy else P.bumpy(R.paint('#9A6238', .95), 16, .7, .02, 6)], which=[0 if j < M else 1 for j in range(M + 12) for _ in range(N)])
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
    gx, gy = -.12, .16; b4 = set(bpy.data.objects); G = P.ger(R, at=(gx, gy), size=.62, turn=-14, glow=26 if snowy else 0); G.location.z = hill(gx, gy) - .012
    for o in bpy.data.objects:
        if o not in b4 and o.type == 'LIGHT': o.visible_camera = o.visible_transmission = o.visible_glossy = False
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
    R.sc.cycles.film_transparent_glass = True; R.sc.cycles.transmission_bounces, R.sc.cycles.max_bounces, R.sc.cycles.transparent_max_bounces = 20, 22, 32
    c = R.soft((x0 - .1, y0 - .35, cz + .55), size=.5, power=7 if snowy else 9, color='#E4F0FF' if snowy else '#FFE0B0', aim=(x0, y0, cz - .4), shine=False); c.visible_camera = c.visible_transmission = c.visible_glossy = False
    return Vector((x0, y0, cz))


def globe(R):
    """snow | dry = the ball alone, ask = grandmother and grandchild look into it, cover = the same, both at the right (the ball is the last zero of 2100)"""
    c = ball(R, 'dry' if KIND == 'dry' else 'snow'); warm(R, 1, (0, 0, .9), 1.25); R.soft((.4, -5.6, 2.2), size=2.6, power=120, color='#FFF1E0', aim=(0, 0, .8), shine=False); R.ground(GROUND); R.contrast('Medium High Contrast', -.05)
    if KIND == 'ask':
        P.figure(R, 'stand', at=(-1.12, -.66), size=1.24, turn=38, **GRAN); P.figure(R, 'wave', at=(.94, -.92), size=.90, turn=128, **KID); R.cam((.0, -9.0, 2.5), aim=(-.06, -.2, .96), lens=104)
    elif KIND == 'cover': P.figure(R, 'stand', at=(1.28, -.42), size=1.24, turn=152, **GRAN); P.figure(R, 'wave', at=(.80, -1.02), size=.88, turn=118, **KID); R.cam((.45, -9.0, 2.5), aim=(.45, -.2, .96), lens=104)
    else: R.cam((0, -8.2, 2.2), aim=(0, 0, .98), lens=125)
    where(R, 'globe', [tuple(c), (c.x, c.y, c.z + .9), (c.x, c.y, 0)])


FONT = '/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'
OTHERS = [dict(top='#33506B', pants='#8C5A40', hair='#20140F', shoes='#F0E4D2', long=True), dict(top='#E9C98A', pants='#4E6B4A', hair='#3A2418', shoes='#8C3B2A'), dict(top='#F0DCC4', pants='#6B4A3E', hair='#241611', shoes='#33506B', long=True), dict(top='#5B7A58', pants='#3A2E2A', hair='#2A1A14', shoes='#2A1A14'), dict(top='#7A5A48', pants='#D9B98A', hair='#20140F', shoes='#2A1A14')]
OLDIE = [dict(top='#4E7C86', pants='#2F4650', hair='#EFE9E2', shoes='#2E2420', long=True), dict(top='#4F6A74', pants='#3A322E', hair='#D6CFC6', shoes='#2A1A14'), dict(top='#8A5A62', pants='#463840', hair='#E8E2DA', shoes='#2E2420', long=True)]


def up(o, turn=0):
    """a flat piece made by P.piece stands up and faces the camera"""
    o.rotation_euler = (math.pi / 2, 0, math.radians(turn)); return o


def outlast(R, tone='day'):
    """sun from the left, outside"""
    k = dict(day=(.85, '#FFEBD2', 3.6, '#FFD9A8'), cold=(.70, '#C9DBF6', 3.2, '#FFE6CC'), hot=(.62, '#FFE0B8', 5.0, '#FFCF94'))[tone]
    R.light('plains_sunset', power=k[0], turn=210, tint=k[1]); R.sun(turn=-55, height=29, power=k[2], color=k[3], soft=3); R.soft((-2.5, -5, 4), size=3, power=90, color='#FFF1E0', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', -.05)


def disc(R, rad=1.35, H=.30, seed=1, flat=.84, mat=None, rough=.016, side='#6A432C', tile=1.5, cap=0):
    """a round piece cut out of the land, its top from any material; gives hill(x, y)"""
    so = P.bumpy(P.bumpy(R.paint(side, .95), 14, .9, .03, 8), 3, .5, .03, 4, (1, 1, 7)); N, m, K = 220, 60, 10; V, F, w = [], [], []
    hill = lambda x, y: rough * noise.fractal(Vector((x * 1.7, y * 1.7, seed)), .9, 2.1, 4)
    edge = lambda a: rad * (1 + .018 * noise.fractal(Vector((math.cos(a) * 2, math.sin(a) * 2, seed + 5)), .9, 2.1, 4))
    for j in range(m + 1):
        for i in range(N): a = 2 * math.pi * i / N; q = edge(a) * (.002 + .998 * j / m); x, y = q * math.cos(a), q * math.sin(a) * flat; V.append((x, y, hill(x, y)))
    for q in range(1, K + 1):
        for i in range(N): a = 2 * math.pi * i / N; e = edge(a) * (1 + .020 * noise.fractal(Vector((math.cos(a) * 6, math.sin(a) * 6, q * .5 + seed)), .9, 2.1, 3) - .03 * (q / K) ** 2); z = V[m * N + i][2]; V.append((e * math.cos(a), e * math.sin(a) * flat, z * (1 - q / K) - H * q / K))
    for j in range(m + K):
        for i in range(N): F.append((j * N + i, (j + 1) * N + i, (j + 1) * N + (i + 1) % N, j * N + (i + 1) % N)); w.append(0 if j < m + cap + (cap > 0 and math.sin(i * .31) + math.sin(i * .117 + 1) > .7) else 1)
    R.grid('disc', V, F, uv=[(x * .6, y * .6) for x, y, _ in V], mat=[mat or R.skin('dry_ground_01', tile=tile, tint='#DDB985', bump=1.4), so], which=w); return hill


def dead(R, at, size=1, z=0, seed=0):
    """a dry leafless little tree"""
    k = size; L = [[(0, 0, 0, .030), (.01, 0, .22, .022), (-.01, .01, .44, .014), (.03, 0, .62, .007)], [(0, 0, .26, .014), (.10, .02, .40, .009), (.13, .03, .52, .005)], [(0, 0, .36, .012), (-.10, 0, .48, .008), (-.16, .02, .56, .004)], [(0, 0, .18, .012), (-.09, -.03, .28, .006)]]
    o = P.felted(R, [[tuple(v * k for v in p[:3]) + (p[3] * k,) for p in b] for b in L], P.wool(R, '#7A5A42'), .006, 2, 'dead'); o.location = (at[0], at[1], z - .01); o.rotation_euler.z = seed; return o


def secret(R):
    """a wooden box, its lid stands a little open and light comes out"""
    wal, br = walnut(R, .8, '#D19A72'), P.bumpy(R.paint('#F0C978', .40, metal=.45), 30, .1, .004, 3); W, D, H, t = 1.50, 1.00, .62, .06
    for w, d, h, x, y, z in ((W, t, H, 0, -D / 2 + t / 2, H / 2), (W, t, H, 0, D / 2 - t / 2, H / 2), (t, D - 2 * t, H - .002, -W / 2 + t / 2, 0, H / 2), (t, D - 2 * t, H - .002, W / 2 - t / 2, 0, H / 2), (W - 2 * t, D - 2 * t, t, 0, 0, t / 2)): P.box(R, (w, d, h), (x, y, z), wal, .012)
    lid = R._add('lid', None, (0, D / 2, H + .004)); q = P.box(R, (W + .05, D + .05, .085), (0, -D / 2, .045), wal, .018); q.parent = lid
    for x in (-.50, .50): a = P.box(R, (.085, D + .075, .100), (x, -D / 2, .045), br, .010); a.parent = lid; P.box(R, (.085, .016, H), (x, -D / 2 - .004, H / 2), br, .006)
    lid.rotation_euler.x = math.radians(-27); P.box(R, (.20, .03, .17), (0, -D / 2 - .012, H - .12), br, .016)
    P.box(R, (W - .14, D - .14, .01), (0, 0, .30), R.paint('#FFC067', 1, Emission_Color=(1, .55, .20, 1), Emission_Strength=7), .002)
    R.soft((0, -.1, .42), size=.5, power=22, color='#FFC27A', aim=(0, -2.0, 1.4), shine=False); R.soft((0, .0, .40), size=.6, power=14, color='#FFB85E', aim=(0, 0, 2), shine=False)
    R.light('wooden_studio_15', power=.34, turn=60, tint='#FFE9D6'); R.soft((-3.4, -3.0, 3.6), size=2.6, power=190, color='#FFF1E0', aim=(0, 0, .4)); R.soft((-.8, -6.6, 2.2), size=3.2, power=150, color='#FFEBD8', aim=(0, 0, .4)); R.soft((3.4, 2.2, 2.6), size=1.6, power=150, color='#FFB98A', aim=(0, 0, .5)); R.ground(GROUND); R.contrast('Medium High Contrast', .02); R.cam((-1.5, -7.4, 2.7), aim=(0, 0, .46), lens=108)


def people(R):
    """one figure = 100 000 people. KIND now = 36, all = 55 (the new ones are orange)"""
    rn = random.Random(3); n = 11; L = []
    for j in range(5):
        for i in range(n): L.append(((i - (n - 1) / 2) * .36 + (j % 2 - .5) * .17 + rn.uniform(-.035, .035), (j - 2) * .36 + rn.uniform(-.035, .035)))
    L.sort(key=lambda p: (p[0] / 1.25) ** 2 + (p[1] * 1.15) ** 2)
    for k, (x, y) in enumerate(L):
        new = k >= 36
        if new and KIND != 'all': continue
        c = dict(top='#F0622E', pants='#8A3420', hair='#2A1A14', shoes='#F0E4D2', long=bool(k % 2)) if new else OTHERS[k % 5]; P.figure(R, 'wave' if k % 7 == 3 else 'stand', at=(x, y), size=rn.uniform(.50, .58), turn=-88 + x * 9 + rn.uniform(-16, 16), fine=.6, **c)
    warm(R, 1, (0, 0, .2), 1.15); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((0, -8.6, 4.0), aim=(0, -.04, .22), lens=77)


def seesaw(R):
    """of 20 people: now 6 children and 1 elder, then 3 children and 5 elders"""
    then = KIND == 'then'; oak, wal, br = P.vary(R.skin('oak_veneer_03', tile=.9, tint='#E8BF86', bump=1.4), .1), walnut(R), brass(R); tl = 9 if then else -9; zb = .62
    q = R.grid('foot', [(-.30, -.24, 0), (.30, -.24, 0), (.05, -.20, zb), (-.05, -.20, zb), (-.30, .24, 0), (.30, .24, 0), (.05, .20, zb), (-.05, .20, zb)], [(0, 1, 2, 3), (5, 4, 7, 6), (1, 5, 6, 2), (4, 0, 3, 7), (3, 2, 6, 7), (4, 5, 1, 0)], uv=[(x * 1.2, z * 1.2) for x, z in ((-.3, 0), (.3, 0), (.05, zb), (-.05, zb)) * 2], mat=[wal], smooth=False); b = q.modifiers.new('b', 'BEVEL'); b.width, b.segments = .018, 3
    beam = R._add('beam', None, (0, 0, zb + .035)); beam.rotation_euler.y = math.radians(tl)
    for o in (P.box(R, (3.50, .56, .075), (0, 0, .035), oak, .018), P.box(R, (.16, .60, .05), (0, 0, -.01), br, .012), P.box(R, (.05, .60, .10), (-1.74, 0, .035), wal, .012), P.box(R, (.05, .60, .10), (1.74, 0, .035), wal, .012)): o.parent = beam
    K = [(-1.60 + .228 * i, .07 * (-1) ** i) for i in range(6)] if not then else [(-1.58 + .30 * i, .06 * (-1) ** i) for i in range(3)]; E = [(1.50, 0)] if not then else [(1.58 - .285 * i, .07 * (-1) ** i) for i in range(5)]
    kid = [KID, dict(top='#F2B84A', pants='#4E6B4A', hair='#2A1A14', shoes='#8C3B2A'), dict(top='#5FA0B8', pants='#3A2E2A', hair='#3A2418', shoes='#F0E4D2', long=True)]
    for i, (x, y) in enumerate(K): o = P.figure(R, 'wave' if i in (1, 4) else 'stand', at=(x, y), size=(.50, .56, .46)[i % 3], turn=-84 + (i * 37) % 30 - 15, **kid[i % 3]); o.parent = beam; o.location = (x, y, .072)
    for i, (x, y) in enumerate(E): o = P.figure(R, 'stand', at=(x, y), size=(.76, .80, .74)[i % 3], turn=-92 - (i * 29) % 26 + 10, **OLDIE[i % 3]); o.parent = beam; o.location = (x, y, .072)
    warm(R, 1, (0, 0, .6), 1.1); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((0, -8.8, 2.0), aim=(0, 0, .74), lens=84); a = math.radians(-tl); where(R, 'seesaw', [(-1.25 * math.cos(a), 0, zb - 1.25 * math.sin(a)), (1.25 * math.cos(a), 0, zb + 1.25 * math.sin(a))])


def arrow(R, text, at, turn, left, mat, ink, w=1.10, h=.34, fs=.265):
    """a wooden board with one pointed end and words on it"""
    s = -1 if left else 1; o = P.piece(R, [[[(-s * w / 2, -h / 2), (s * (w / 2 - h * .48), -h / 2), (s * w / 2, 0), (s * (w / 2 - h * .48), h / 2), (-s * w / 2, h / 2)][::s]]], 1, .055, mat, .012); g = R._add('arrow', None, at); o.parent = g; o.location = (0, 0, 0); up(o)
    q = R.text(text, (-s * .06, -.030, -fs * .36), fs, ink, font=FONT, depth=.008); q.parent = g; g.rotation_euler.z = math.radians(turn); return g


def fork(R):
    """two ways: a sign post where the road splits, snow on the left, dry land on the right, the child stands before it"""
    road = lambda x, y: min(abs(x) + (0 if y < -.10 else 9), abs(x + .62 * (y + .10)) if y >= -.12 else 9, abs(x - .62 * (y + .10)) if y >= -.12 else 9) < .135
    L = ep('L048-gazar-hudlult'); hill = L.turf(R, 1.70, .28, seed=6, n=9000, keep=lambda x, y: not road(x, y) and x > -.10 - .2 * y, flat=.86, hgt=(.025, .065)); sn = white(R); n = 90; V, F = [], []
    for j in range(n + 1):                                                                              # a blanket of snow on the left
        for i in range(n + 1):
            a, q = math.pi * (.34 + 1.32 * i / n), 1.64 * j / n; x, y = q * math.cos(a), q * math.sin(a) * .86; e = min(1, max(0, (-.16 - .25 * y - x + .05 * noise.fractal(Vector((x * 5, y * 5, 2)), .9, 2.1, 4)) / .16)); f = min(1, max(0, (abs(x + .62 * (y + .10)) - .10) / .08)) if y > -.12 else 1; u = min(1, (1.64 - q) / .06); V.append((x, y, hill(x, y) - .012 + (.052 + .010 * noise.noise(Vector((x * 6, y * 6, 3)))) * e * f * max(0, u) ** .5))
    for j in range(n):
        for i in range(n): F.append((j * (n + 1) + i, (j + 1) * (n + 1) + i, (j + 1) * (n + 1) + i + 1, j * (n + 1) + i + 1))
    R.grid('snow', V, F, mat=[sn]); wal = walnut(R, .8, '#A8714E'); P.line(R, [(0, .22, -.05), (0, .22, 1.52)], .046, wal); o = R.lathe(P.crisp([(0, 0, 0), (.060, 0, 0), (.066, .03, 0), (.03, .075, 0), (0, .08, 0)]), [brass(R)]); o.location = (0, .22, 1.52)
    arrow(R, '+1,6°', (-.40, .095, 1.28), 8, True, P.vary(R.paint('#F2ECE2', .6), .05), R.paint('#2F5F86', .5)); arrow(R, '+5,3°', (.40, .095, .90), -8, False, R.paint('#E8552A', .5, coat=.15), R.paint('#FFF3E4', .5))
    for x, y, s in ((-1.10, .30, .74), (-.78, .74, .58), (-1.24, -.30, .52)): fir(R, (x, y), s).location.z = hill(x, y) - .01
    dead(R, (1.08, .36), 1.05, hill(1.08, .36)); dead(R, (1.20, -.34), .72, hill(1.20, -.34), 1.4); P.figure(R, 'stand', at=(0, -.62), size=.60, turn=86, **KID).location.z = hill(0, -.62)
    outlast(R); R.ground(GROUND).location.z = -.28; R.cam((0, -7.6, 2.75), aim=(0, 0, .46), lens=74); where(R, 'fork', [(-.40, .17, 1.28), (.40, .17, .90)])


def ll(mid):
    """lon, lat -> km round the middle of a map"""
    def f(lo, la):
        a, b, b0 = math.radians(lo - mid[0]), math.radians(la), math.radians(mid[1]); q = math.sqrt(2 / (1 + math.sin(b0) * math.sin(b) + math.cos(b0) * math.cos(b) * math.cos(a))); return 6371.007 * q * math.cos(b) * math.sin(a), 6371.007 * q * (math.cos(b0) * math.sin(b) - math.sin(b0) * math.cos(b) * math.cos(a))
    return f


def pin(R, p, h=.22, r=.030, color='#F2E6D2'):
    P.line(R, [(p[0], p[1], p[2] - .02), (p[0], p[1], p[2] + h)], r * .16, R.paint('#B9B2AA', .25, metal=1)); o = R.mesh('uv_sphere', R.paint(color, .22, coat=.6), segments=48, ring_count=24, radius=r); o.location = (p[0], p[1], p[2] + h); return (p[0], p[1], p[2] + h)


def climate(z, sl, X, Y):
    """a drawing of the yearly mean temperature: latitude fitted to nine weather stations, 3.5 degrees colder each kilometre up; cold = pale blue, mild = cream, warm = orange"""
    import numpy as np
    t = 1.98 - 1.08 * Y / 111.2 - 3.5 * (z - 1300) / 1000; c = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); K = ((-12, '#F4F8FC'), (-5, '#BFD6EA'), (-.5, '#DCE2DE'), (2.0, '#F0DDBE'), (4.2, '#EFA86C'), (6.5, '#E4632F')); out = np.stack([np.interp(t, [k for k, _ in K], [c(h)[i] for _, h in K]) for i in range(3)], -1)
    return out * (1 - .30 * np.clip((sl - .10) / .9, 0, 1))[..., None]


def land(R):
    """Mongolia with Ulaanbaatar and Sainshand; KIND move = a thread leads from one to the other"""
    G48 = os.path.join(HERE, '..', 'L048-gazar-hudlult', 'geo'); G = json.load(open(os.path.join(G48, 'mn.json'))); k = 3.4 / 2560; P.piece(R, G['plate']['parts'], k, .07, walnut(R, 1.4, '#8A6450'), .018, (0, 0, -.07))
    o, f = P.relief(R, os.path.join(G48, 'mn.npz'), 3.4, lift=26, lo=700, hi=3300, cut=G['mn']['parts'], base=.045, sm=.8, side='#C79F78', paint=climate); L = ll(G['mn']['mid'] if 'mid' in G['mn'] else (103.8, 46.8))
    a, b = pin(R, f(*L(106.92, 47.92)), .30, .046, '#CFE3F4'), pin(R, f(*L(110.14, 44.89)), .30, .046, '#F0592A')
    if KIND == 'move':
        pts = [tuple(Vector(a).lerp(Vector(b), u) + Vector((.10 * math.sin(math.pi * u), 0, .30 * math.sin(math.pi * u)))) for u in [i / 50 for i in range(51)]]; P.line(R, pts, .011, P.bumpy(R.paint('#FF6A32', .7, Sheen_Weight=.3), 200, .5, .003, 3))
    R.light('wooden_studio_15', power=.70, turn=60, tint='#FFF3E8'); R.soft((-3.2, -1.2, 3.4), size=1.5, power=330, color='#FFF1E0', aim=(0, 0, 0)); R.soft((3.0, 2.4, 2.2), size=1.4, power=140, color='#FFB98A', aim=(0, 0, 0)); R.contrast('Medium High Contrast', -.05)
    R.ground(GROUND).location.z = -.07; R.cam((0, -5.6, 6.4), aim=(0, -.02, .04), lens=80); where(R, 'land', [a, b])


def gobi(R):
    """the capital as warm as a town of the Gobi: a camel walks between the blocks of flats"""
    L = ep('L048-gazar-hudlult'); sand = P.bumpy(P.bumpy(R.paint('#E2AE72', .9), 3, .5, .05, 5, (1, 5, 1)), 190, .5, .004, 3); hill = disc(R, 1.72, .28, 9, .86, sand, .030, '#9A6238')
    for x, y, s, t, n in ((-.86, .52, 1.10, 12, 5), (.70, .78, .92, -10, 4)): L.panel(R, at=(x, y), size=s, turn=t, fl=5, n=n).location.z = hill(x, y) - .03
    P.beast(R, 'camel', at=(.10, -.34), size=1.06, turn=-20, coat='#C98E56', dark='#7A4A2C', step=.10).location.z = hill(.10, -.34) - .01
    for x, y, s, a in ((1.24, -.16, .62, 0), (-1.22, -.40, .54, 1.2), (1.02, -.70, .40, 2.2)): dead(R, (x, y), s, hill(x, y), a)
    outlast(R, 'hot'); R.ground(GROUND).location.z = -.28; R.cam((0, -7.4, 2.35), aim=(0, 0, .38), lens=72)


def medal(R):
    """the first place for the coldest capital: a golden medal in the snow"""
    sn = white(R); rn = random.Random(5); B = [[(-.95, .02, -.02, .15), (-.62, -.03, .04, .22), (-.25, .04, .05, .25), (.16, .02, .05, .25), (.56, .0, .05, .23), (.92, .04, -.01, .16)], [(-.50, -.30, -.02, .17), (-.10, -.34, .0, .19), (.34, -.30, -.01, .18), (.66, -.20, -.02, .14)], [(-.52, .32, .02, .18), (0, .36, .03, .20), (.48, .32, .01, .18)], [(-1.16, -.10, -.04, .08), (-1.02, -.06, -.02, .11)], [(1.12, -.12, -.05, .09)]]
    o = P.felted(R, B, sn, .016, 9, 'snow')
    for v in o.data.vertices: d = .030 * noise.fractal(v.co * 2.6, .9, 2.1, 4); v.co += Vector((v.co.x * .2, v.co.y * .2, 1)).normalized() * d; v.co.z = max(0, v.co.z)
    for x, y, q in ((1.30, -.34, .055), (-1.32, .16, .045), (1.16, -.48, .034), (-.98, -.50, .050)): b = R.mesh('ico_sphere', sn, subdivisions=4, radius=q); b.location = (x, y, q * .6); b.scale = (1.1, 1, .8)
    c = P.coin(R, '1', at=(0, 0), size=1.22, metal='#E0A93C', dark='#7A4A18', rough=.26, fit=.62); c.rotation_euler = (math.radians(-9), 0, math.radians(8)); c.location.z += .15; cap = P.felted(R, [[(math.cos(a), 0, 1 + math.sin(a), q) for a, q in ((math.radians(150), .030), (math.radians(136), .058), (math.radians(120), .074), (math.radians(106), .060), (math.radians(97), .030))]], sn, .013, 4, 'cap'); cap.scale.y = 1.6; cap.parent = c
    rb = P.wool(R, '#F0592A'); 
    for s in (-1, 1):
        pts = [(s * .02, .03, 1.365), (s * .16, .02, 1.62), (s * .34, .02, 1.90), (s * .52, .03, 2.18)]; W = .085
        V = [(x + d * W * .9, y + .004 * s, z - d * W * .55 * s) for x, y, z in [tuple(Vector(pts[int(min(2, q))]).lerp(Vector(pts[int(min(2, q)) + 1]), q - int(min(2, q)))) for q in [i * 3 / 40 for i in range(41)]] for d in (-1, -.5, 0, .5, 1)]
        o = R.grid('ribbon', V, [(j * 5 + i, j * 5 + i + 1, (j + 1) * 5 + i + 1, (j + 1) * 5 + i) for j in range(40) for i in range(4)], mat=[rb]); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .016
    P.line(R, [(.055 * math.cos(a), .03, 1.355 + .055 * math.sin(a)) for a in [2 * math.pi * i / 60 for i in range(60)]], .016, brass(R, '#D9A441'), closed=True)
    R.light('wooden_studio_15', power=.62, turn=60, tint='#E4EEFA'); R.soft((-3.4, -3.4, 3.6), size=2.6, power=260, color='#FFF1E0', aim=(0, 0, .6)); R.soft((3.4, 1.6, 2.6), size=1.8, power=200, color='#A9CCF4', aim=(0, 0, .5)); R.soft((.6, -6.4, 2.4), size=3.4, power=150, color='#FFF2E2', aim=(0, 0, .6)); R.ground(GROUND); R.contrast('Medium High Contrast', -.03); R.cam((0, -8.2, 2.1), aim=(0, 0, .96), lens=104)


def ice(R):
    """the Tavan Bogd mountains with their real heights, 36 x 30 km; KIND now | mid | bad = all snow and ice, a quarter less, 60 % less (a drawing, not a map of the glaciers)"""
    import numpy as np
    A = ep('A005-bayan-ulgii'); part = dict(now=1, mid=.74, bad=.40).get(KIND, 1)

    def paint(z, sl, X, Y):
        rg = np.random.default_rng(3); q = np.kron(rg.normal(size=(z.shape[0] // 6 + 2, z.shape[1] // 6 + 2)), np.ones((6, 6)))[:z.shape[0], :z.shape[1]]
        for ax in (0, 1): q = sum(np.roll(q, d, ax) for d in range(-4, 5)) / 9
        c = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); mix = lambda a, b, t: a + (b - a) * t[..., None]; st = lambda a, b, v: np.clip((v - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((v - a) / (b - a), 0, 1))
        g = mix(c('#B9854F'), c('#8E5A3C'), st(2100, 2900, z + 160 * q)); g = mix(g, c('#5E4338'), st(.45, .85, sl)); rock = mix(c('#6C5145'), c('#4A3731'), st(.6, 1.2, sl)); g = mix(g, rock, st(2700, 3200, z + 220 * q)); m = (np.abs(X) < 17) & (np.abs(Y) < 14)
        snow = lambda d: st(2960 + d, 3200 + d, z + 260 * q - 620 * np.maximum(0, sl - .42)) * (1 - .9 * st(.80, 1.25, sl)); full = float(snow(0)[m].sum()); a, b = 0, 1200
        for _ in range(30): h = (a + b) / 2; a, b = (h, b) if float(snow(h)[m].sum()) > part * full else (a, h)
        print('ICE', KIND, round(a), round(float(snow(a)[m].sum()) / full, 3), round(full / m.sum(), 3)); return mix(g, c('#F4F7FB'), snow(a))
    A.KIND, A.snowy = 'bare', paint; A.bogd(R)


def perma(R):
    """a block of the steppe with ice in the ground. KIND a = under 63 % of its width, b = 29 %, c = the same and the ground has sunk, the house leans, d = one eighth of it is left"""
    W, D, H = 2.60, 1.25, 1.02; part = dict(a=.63, b=.29, c=.29, d=.29 / 8).get(KIND, .63); sunk = KIND in ('c', 'd'); hx = -.02; n = 160
    sink = lambda x, y: -.115 * math.exp(-((x - hx - .13) / .34) ** 2) * (.75 + .25 * math.cos(y * 2)) if sunk else 0
    h = lambda x, y: .018 * noise.fractal(Vector((x * 1.7, y * 1.7, 4)), .9, 2.1, 4) + sink(x, y); rn = random.Random(5)
    top, so = R.skin('dry_ground_01', tile=1.4, tint='#CDB27C', bump=1.4), P.bumpy(P.bumpy(R.paint('#5C3C2B', .95), 14, .9, .03, 8), 3, .6, .03, 4, (1, 1, 9)); V = [((i / n - .5) * W, (j / n - .5) * D, h((i / n - .5) * W, (j / n - .5) * D)) for j in range(n + 1) for i in range(n + 1)]
    R.grid('top', V, [(a, a + 1, a + n + 2, a + n + 1) for j in range(n) for a in (j * (n + 1) + i for i in range(n))], uv=[(x * .6, y * .6) for x, y, _ in V], mat=[top]); m = 24
    for s, ax in ((-1, 'f'), (1, 'f'), (-1, 's'), (1, 's')):
        V = []
        for j in range(m + 1):
            for i in range(n + 1):
                u = i / n - .5; x, y = (u * W, s * D / 2) if ax == 'f' else (s * W / 2, u * D); z1 = h(x, y); z = z1 + (-H - z1) * j / m; e = .010 * noise.fractal(Vector((x * 5, y * 5, z * 9)), .9, 2.1, 4) * (1 if j else 0); V.append((x + (e if ax == 's' else 0), y + (e if ax == 'f' else 0), z))
        R.grid('side', V, [(a, a + 1, a + n + 2, a + n + 1) for j in range(m) for a in (j * (n + 1) + i for i in range(n))], mat=[so])
    x0, x1 = -W / 2 - .012, -W / 2 + part * W; zt, zb = -.27, -.70; Q = 70; f = lambda u, k, a: a * noise.fractal(Vector((u * 6, k, 1)), .9, 2.1, 4); tp = lambda u: 1 - max(0, (u - (1 - .16 * min(1, .45 / part))) / (.16 * min(1, .45 / part))) ** 2.2
    hi = [(x0 + (x1 - x0) * i / Q, (zt + zb) / 2 + ((zt - zb) / 2 + f(i / Q * part * 3, 1, .020)) * max(.0, tp(i / Q)) ** .5) for i in range(Q + 1)]; lo = [(x0 + (x1 - x0) * i / Q, (zt + zb) / 2 - ((zt - zb) / 2 + f(i / Q * part * 3, 5, .024)) * max(.0, tp(i / Q)) ** .5) for i in range(Q, -1, -1)]
    o = P.piece(R, [[lo[:0] + [p for p in reversed(hi)] + [p for p in reversed(lo)]]], 1, D + .030, P.ice(R, 2, 2.2), .008); up(o); o.location = (0, 0, 0)
    P.grass(R, 5200, lambda r: (lambda x, y: (x, y, h(x, y)) if math.hypot(x - hx, (y - .06)) > .36 else None)(r.uniform(-W / 2 + .02, W / 2 - .02), r.uniform(-D / 2 + .02, D / 2 - .02)), h=(.025, .065), colors=('#C9AC6B', '#B7A263', '#9C8A4E') if not sunk else ('#C9A05C', '#B58A4C', '#9A7440'), seed=3)
    g = R._add('house', None, (hx, .06, h(hx, .06) - (.03 if sunk else .004))); cream, roof, wd = P.bumpy(R.paint('#F3E6D2', .85), 30, .3, .006, 4), P.bumpy(R.paint('#C9472B', .7), 40, .3, .004, 3), R.paint('#6A4230', .6); w, d, hh, rh = .58, .46, .40, .23
    L = [P.box(R, (w, d, hh), (0, 0, hh / 2), cream, .010), P.box(R, (.13, .02, .25), (.13, -d / 2, .125), wd, .004), P.box(R, (.16, .02, .15), (-.13, -d / 2, .22), R.paint('#FBF4EA', .5), .004), P.box(R, (.125, .024, .115), (-.13, -d / 2 - .001, .22), R.paint('#FFC98E', .5, Emission_Color=(1, .55, .22, 1), Emission_Strength=.9) if not sunk else R.paint('#33506B', .18, coat=.5), .003), P.box(R, (.09, .09, .22), (.17, .06, hh + .16), P.bumpy(R.paint('#A9583A', .9), 30, .5, .006, 4), .006)]
    q = R.grid('roof', [(-w / 2 - .05, -d / 2 - .05, hh - .004), (w / 2 + .05, -d / 2 - .05, hh - .004), (w / 2 + .05, d / 2 + .05, hh - .004), (-w / 2 - .05, d / 2 + .05, hh - .004), (-w / 2 - .05, 0, hh + rh), (w / 2 + .05, 0, hh + rh)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], mat=[roof], smooth=False); b = q.modifiers.new('b', 'BEVEL'); b.width, b.segments = .010, 3; L.append(q)
    if sunk:
        ck = R.paint('#4A3026', .9); L.append(P.line(R, [(-.02, -d / 2 - .003, hh), (-.05, -d / 2 - .003, .31), (.01, -d / 2 - .003, .24), (-.03, -d / 2 - .003, .13), (.02, -d / 2 - .003, .02)], .0045, ck))
        for x, a in ((.52, .2), (-.50, 2.9)): P.line(R, [(x + .02 * math.sin(i * 1.7 + a), -D / 2 + .03 + i * .105, h(x, -D / 2 + .03 + i * .105) + .002) for i in range(11)], .011, R.paint('#3A241A', .95))
    for o in L: o.parent = g
    if sunk: g.rotation_euler = (math.radians(3), math.radians(11), math.radians(-3))
    for x, y, s in ((-.94, .26, .62), (.96, .22, .70)): (fir(R, (x, y), s, False) if not sunk or x < 0 else dead(R, (x, y), .95)).location.z = h(x, y) - .01
    R.light('plains_sunset', power=.80, turn=210, tint='#FFEBD2'); R.sun(turn=-48, height=30, power=3.4, color='#FFD9A8', soft=3); R.soft((-1.6, -5.4, 1.2), size=3, power=150, color='#FFF1E0', aim=(0, 0, -.4)); R.contrast('Medium High Contrast', -.05); R.ground(GROUND).location.z = -H; R.cam((.9, -7.6, 1.55), aim=(.0, 0, -.28), lens=82); where(R, 'perma', [(-W / 2, -D / 2, -.48), (x1, -D / 2, -.48), (hx, 0, .75)])


def season(R):
    """the same place: KIND dry = a summer without rain, snow = the winter after it"""
    cold = KIND == 'snow'; rn = random.Random(4)
    if cold: hill = disc(R, 1.66, .26, 3, .86, white(R), .060, '#8A5A3A', cap=3)
    else:
        m = R.skin('dry_ground_01', tile=1.1, tint='#E8C08A', bump=1.6); hill = disc(R, 1.66, .26, 3, .86, m, .018, '#8A5A3A'); ck = R.paint('#6E4730', .95)
        for k in range(34):                                                                             # cracks
            a, q = rn.uniform(0, 6.28), 1.5 * math.sqrt(rn.random()); x, y = q * math.cos(a), q * math.sin(a) * .84; b = rn.uniform(0, 6.28); pts = []
            for i in range(rn.choice((5, 7, 9))):
                if math.hypot(x, y / .86) > 1.58: break
                pts.append((x, y, hill(x, y) + .0005)); b += rn.uniform(-.8, .8); x += .065 * math.cos(b); y += .065 * math.sin(b)
            if len(pts) > 2: P.line(R, pts, .0055, ck)
        P.grass(R, 1500, lambda r: (lambda a, q: (q * math.cos(a), q * math.sin(a) * .85, hill(q * math.cos(a), q * math.sin(a) * .85)))(r.uniform(0, 6.283), 1.6 * math.sqrt(r.random())), h=(.02, .07), colors=('#D9B877', '#C49A5C', '#A8804A'), seed=4)
    for i, (x, y, s, t, g) in enumerate(((-.46, .06, .74, -18, 1), (.56, .30, .68, 200, 1), (.38, -.52, .72, -160, .6), (-1.02, .52, .58, 16, 1))):
        o = P.beast(R, 'sheep', at=(x, y), size=s, turn=t, coat=('#EFE4D0', '#E2D2B6', '#F1E7D6', '#DCCBAE')[i], dark='#4A3A30', fine=.8, **({} if cold and i == 2 else dict(graze=g))); o.location.z = hill(x, y) - (.085 if cold else .004)
    dead(R, (1.16, .44), 1.3, hill(1.16, .44)); 
    if cold:
        outlast(R, 'cold')
    else: outlast(R, 'hot')
    R.ground(GROUND).location.z = -.26; R.cam((0, -7.4, 2.75), aim=(0, 0, .18), lens=71)


def coal(R):
    """a heap of coal, a little man with a helmet beside it"""
    rn = random.Random(7); K = [P.bumpy(R.paint(c, g, coat=.55), 9, .5, .05, 5) for c, g in (('#1B1716', .34), ('#26201E', .42), ('#15110F', .26))]; S_ = []
    for k in range(5):
        o = R.mesh('ico_sphere', K[k % 3], smooth=False, subdivisions=2, radius=1); 
        for v in o.data.vertices: v.co *= 1 + .34 * noise.noise(v.co * 1.5 + Vector((k * 7, 0, 0)))
        b = o.modifiers.new('b', 'BEVEL'); b.width, b.segments = .05, 2; S_.append(o)
    H0, R0 = .98, 1.18; L = []
    for k in range(1500):
        a, u = rn.uniform(0, 6.283), math.sqrt(rn.random()); q = R0 * u * (1 + .10 * noise.noise(Vector((math.cos(a) * 2, math.sin(a) * 2, 1)))); z = H0 * (1 - u) ** .92 * (1 + .10 * noise.noise(Vector((q * math.cos(a) * 2, q * math.sin(a) * 2, 5)))); s = rn.uniform(.040, .095) * (1.15 if u > .8 else 1); L.append((q * math.cos(a) - .22, q * math.sin(a) * .86, z + s * .25, s))
    for k in range(60): a = rn.uniform(0, 6.283); q = rn.uniform(1.16, 1.52); s = rn.uniform(.025, .060); L.append((q * math.cos(a) - .22, q * math.sin(a) * .80, s * .7, s))
    for i, (x, y, z, s) in enumerate(L): o = S_[i] if i < 5 else S_[i % 5].copy(); i < 5 or R.sc.collection.objects.link(o); o.location, o.scale, o.rotation_euler = (x, y, z), (s, s * rn.uniform(.8, 1.1), s * rn.uniform(.65, .95)), tuple(rn.uniform(0, 6.28) for _ in range(3))
    g = P.figure(R, 'stand', at=(1.36, -.42), size=.74, turn=-106, top='#F0592A', pants='#3A4766', hair='#2A1A14', shoes='#2E2420'); hm = R.lathe(P.crisp([(0, .128, 0), (.040, .122, 0), (.082, .096, 0), (.110, .050, 0), (.118, .0, 0), (.146, -.010, 0), (.146, -.022, 0), (.112, -.018, 0), (0, -.018, 0)]), [R.paint('#F6C445', .35, coat=.5)], seg=80); hm.scale = (.90, .84, .78); hm.location = (1.36, -.42, .742 * .905 + .022)
    R.light('wooden_studio_15', power=.95, turn=60, tint='#FFF3E8'); R.soft((-3.6, -3.0, 3.4), size=2.6, power=420, color='#FFF1E0', aim=(0, 0, .4)); R.soft((3.6, 1.8, 2.6), size=1.8, power=330, color='#FFB98A', aim=(0, 0, .5)); R.soft((.6, -6.2, 2.6), size=3.4, power=170, color='#FFE9D6', aim=(0, 0, .4)); R.ground('#9A4A2C'); R.contrast('Medium High Contrast', .06); R.cam((0, -8.0, 2.5), aim=(.06, 0, .46), lens=80); where(R, 'coal', [(-.22, 0, 1.05)])


def gate(R):
    """a wagon full of coal stands before a closed barrier: 2060"""
    rn = random.Random(3); wal, oak, red, br = walnut(R), P.vary(R.skin('oak_veneer_03', tile=.9, tint='#E3B27C', bump=1.3), .1), R.paint('#D9482A', .40, coat=.25), brass(R); steel = R.paint('#A9A29C', .30, metal=1); X = -.60
    for y in (-.26, .26): P.box(R, (3.16, .035, .045), (0, y, .070), steel, .008)
    for i in range(12): P.box(R, (.10, .86, .048), (-1.463 + i * .266, 0, .024), P.vary(R.skin('oak_veneer_03', tile=.9, tint='#8A5F44', bump=1.6), .2), .010)
    P.box(R, (1.42, .50, .09), (X, 0, .345), wal, .025)
    for x in (-.46, .46):
        for s in (-1, 1): o = R.lathe(P.crisp([(0, -.040, 0), (.145, -.040, 0), (.160, -.028, 0), (.160, .020, 0), (.185, .024, 0), (.185, .040, 0), (.072, .040, 0), (.068, .055, 1), (0, .055, 1)]), [steel, br], seg=96); o.rotation_euler = (math.radians(90 * (1 if s < 0 else -1)), 0, 0); o.location = (X + x, s * .285, .252)
    for w, d, h, x, y, z in ((1.50, .035, .46, 0, -.33, .62), (1.50, .035, .46, 0, .33, .62), (.035, .69, .46, -.735, 0, .62), (.035, .69, .46, .735, 0, .62)): P.box(R, (w, d, h), (X + x, y, z), red, .010)
    for x in (-.50, 0, .50): P.box(R, (.05, .02, .46), (X + x, -.355, .62), wal, .008)
    P.box(R, (1.44, .64, .30), (X, 0, .58), R.paint('#1B1716', .6), .01); K = [P.bumpy(R.paint(c, g, coat=.55), 9, .5, .05, 5) for c, g in (('#1B1716', .34), ('#26201E', .42), ('#15110F', .26))]; S_ = []
    for k in range(5):
        o = R.mesh('ico_sphere', K[k % 3], smooth=False, subdivisions=2, radius=1)
        for v in o.data.vertices: v.co *= 1 + .34 * noise.noise(v.co * 1.5 + Vector((k * 7, 0, 0)))
        b = o.modifiers.new('b', 'BEVEL'); b.width, b.segments = .05, 2; S_.append(o)
    for i in range(420): x, y = rn.uniform(-.69, .69), rn.uniform(-.28, .28); z = .76 + .20 * (1 - (x / .78) ** 2) * (1 - (y / .36) ** 2); s = rn.uniform(.036, .070); o = S_[i] if i < 5 else S_[i % 5].copy(); i < 5 or R.sc.collection.objects.link(o); o.location, o.scale, o.rotation_euler = (X + x, y, z), (s, s * .95, s * .8), tuple(rn.uniform(0, 6.28) for _ in range(3))
    px, py = .88, -.84; P.box(R, (.20, .20, .10), (px, py, .05), wal, .02); P.box(R, (.11, .11, 1.02), (px, py, .56), R.paint('#F5E8D4', .5, coat=.2), .012); a = R._add('arm', None, (px + .085, py, .92)); a.rotation_euler.z = math.radians(-90); cw = P.box(R, (.20, .13, .22), (.24, 0, 0), wal, .02); cw.parent = a; n = 9; Lb = 1.62
    for i in range(n): o = P.box(R, (Lb / n + .001, .050, .105), (-.06 - Lb / n * (i + .5), 0, 0), R.paint('#F0592A' if i % 2 == 0 else '#FBF1E4', .42, coat=.25), .0015); o.parent = a
    o = P.box(R, (.16, .060, .125), (0, 0, 0), br, .012); o.parent = a; g = R._add('sign', None, (px + .16 + .225, py + .87 - .215, .92)); g.rotation_euler.z = math.radians(46)
    d = R.lathe(P.crisp([(0, 0, 0), (.282, 0, 0), (.290, .012, 0), (.290, .034, 1), (.240, .038, 1), (.236, .036, 0), (0, .036, 0)]), [R.paint('#FBF1E4', .45, coat=.2), R.paint('#E8421E', .42, coat=.3)], seg=120); d.rotation_euler.x = math.pi / 2; d.parent = g; q = R.text('2060', (0, -.040, -.060), .165, R.paint('#2A1712', .5), font=FONT, depth=.006); q.parent = g
    warm(R, 1, (0, 0, .5), 1.1); R.soft((.6, -6.4, 2.4), size=3.4, power=110, color='#FFF2E2', aim=(0, 0, .5)); R.ground(GROUND); R.contrast('Medium High Contrast', -.04); R.cam((6.3, -6.0, 2.7), aim=(-.02, 0, .50), lens=103); where(R, 'gate', [(px + .385, py + .655, .92)])


def power(R):
    """wind and sun of the Gobi: two wind turbines, solar panels, sheep in their shade"""
    L = ep('L048-gazar-hudlult'); hill = L.turf(R, 1.72, .28, seed=14, n=5200, keep=None, flat=.86, hgt=(.02, .055)); w = R.paint('#F6F1EA', .38, coat=.25)
    for x, y, s, a in ((-.82, .46, 1.0, 38), (.98, .72, .80, 76)):
        z = hill(x, y); o = R.lathe(P.crisp([(0, 0, 0), (.050 * s, 0, 0), (.026 * s, 1.50 * s, 0), (0, 1.50 * s, 0)]), [w], seg=64); o.location = (x, y, z - .01); P.box(R, (.075 * s, .20 * s, .080 * s), (x, y - .02, z + 1.52 * s), w, .022); hb = R.mesh('uv_sphere', w, segments=32, ring_count=16, radius=.046 * s); hb.location = (x, y - .13 * s, z + 1.52 * s)
        for k in range(3):
            V, F, n = [], [], 30
            for i in range(n + 1): u = i / n; c = (.014 + .038 * (lambda q: q * q * (3 - 2 * q))(max(0, min(1, (u - .03) / .19))) if u < .22 else .008 + .044 * (1 - (u - .22) / .78) ** .85) * s + .003; th = .012 * s * (1 - u * .8); V += [(-c * .35, th, .03 + u * .78 * s), (c * .65, 0, .03 + u * .78 * s), (-c * .35, -th, .03 + u * .78 * s)]
            for i in range(n): F += [(i * 3 + e, i * 3 + (e + 1) % 3, i * 3 + 3 + (e + 1) % 3, i * 3 + 3 + e) for e in range(3)]
            b = R.grid('blade', V, F, mat=[w]); b.location = (x, y - .135 * s, z + 1.52 * s); b.rotation_euler.y = math.radians(a + 120 * k)
    pv, fr = R.paint('#16335C', .16, coat=.9), R.paint('#D9DEE4', .35, metal=.8)
    for x, y, t in ((-.30, -.30, -8), (.48, -.10, -8), (.34, -.74, -8)):
        g = R._add('panel', None, (x, y, hill(x, y))); g.rotation_euler.z = math.radians(t); q = R._add('tilt', None, (0, 0, .25)); q.parent = g; q.rotation_euler.x = math.radians(33); o = P.box(R, (.66, .40, .018), (0, 0, 0), fr, .005); o.parent = q
        for i in range(6):
            for j in range(4): o = P.box(R, (.098, .088, .006), ((i - 2.5) * .1055, (j - 1.5) * .0955, .010), pv, .002); o.parent = q
        for s in (-1, 1): o = P.line(R, [(s * .24, .09, -.02), (s * .24, .09, .31)], .010, fr); o.parent = g; o = P.line(R, [(s * .24, -.10, -.02), (s * .24, -.10, .19)], .010, fr); o.parent = g
    for i, (x, y, t) in enumerate(((-.96, -.42, 18), (-.66, -.74, 168), (1.16, -.34, 196))): P.beast(R, 'sheep', at=(x, y), size=.30, turn=t, coat=('#F1E7D6', '#E8DBC4', '#EFE4D0')[i], dark='#4A3A30', fine=.5, graze=i % 2).location.z = hill(x, y)
    outlast(R, 'hot'); R.soft((0, -5, 4), size=4, power=90, color='#DCEBFF', aim=(0, 0, .2)); R.ground(GROUND).location.z = -.28; R.cam((0, -7.6, 2.5), aim=(0, 0, .74), lens=67); where(R, 'power', [(-.82, .46, 1.5), (.48, -.1, .3)])


def beads(R):
    """a thousand beads in a wooden tray, two of them are Mongolia"""
    wal = walnut(R, 1.6, '#8F6248'); NX, NY, r = 40, 25, .0385; d = r * 2.04; W, D = NX * d + .10, NY * d * .885 + .10; P.box(R, (W + .14, D + .14, .05), (0, 0, .025), wal, .018); og = P.bumpy(R.paint('#FF5A22', .34, coat=.5), 50, .06, .002, 3); M = [P.bumpy(R.paint(c, .44, coat=.2), 50, .08, .002, 3) for c in ('#CDBDA6', '#BBA88F', '#D9CAB4')]
    for w, q, x, y in ((W + .14, .07, 0, D / 2 + .035), (W + .14, .07, 0, -D / 2 - .035), (.07, D, W / 2 + .035, 0), (.07, D, -W / 2 - .035, 0)): P.box(R, (w, q, .13), (x, y, .065), wal, .016)
    S_ = [R.mesh('uv_sphere', m, segments=28, ring_count=16, radius=r) for m in M]; rn = random.Random(2); pick = {(17, 9), (18, 9)}; W_ = []
    for j in range(NY):
        for i in range(NX):
            x, y = (i - (NX - 1) / 2 + (.25 if j % 2 else -.25)) * d, (j - (NY - 1) / 2) * d * .885
            if (i, j) in pick: o = R.mesh('uv_sphere', og, segments=48, ring_count=28, radius=r * 1.02); o.location = (x, y, .05 + r + (.075 if KIND != 'flat' else 0)); W_.append(tuple(o.location)); continue
            o = rn.choice(S_).copy(); R.sc.collection.objects.link(o); o.location = (x + rn.uniform(-.0012, .0012), y, .05 + r)
    for o in S_: o.hide_render = True
    R.light('wooden_studio_15', power=.62, turn=60, tint='#FFF3E8'); R.soft((-3.4, -2.0, 3.0), size=1.5, power=300, color='#FFF1E0', aim=(0, 0, 0)); R.soft((3.0, 2.2, 2.4), size=1.4, power=170, color='#FFB98A', aim=(0, 0, 0)); R.ground(GROUND); R.contrast('Medium High Contrast', -.04); R.cam((0, -5.4, 5.2), aim=(0, -.03, .0), lens=66); where(R, 'beads', W_)


def four(R):
    """what helps on both ways. KIND 0 = pasture that rests, 1 = a pond, 2 = a tree, 3 = a warmly dressed house (the same camera for all)"""
    L = ep('L048-gazar-hudlult'); k = int(KIND); x0 = (-1.53, -.51, .51, 1.53)[k]; old = set(bpy.data.objects); rn = random.Random(2)
    if k == 0:
        hill = L.turf(R, .46, .13, seed=2, n=3600, keep=None, flat=.86, hgt=(.07, .17)); wd = P.vary(R.skin('oak_veneer_03', tile=.9, tint='#D9A26C', bump=1.4), .2); A = [math.radians(a) for a in range(200, 345, 24)]
        for a in A: P.line(R, [(.41 * math.cos(a), .41 * math.sin(a) * .86, -.03), (.41 * math.cos(a), .41 * math.sin(a) * .86, .20)], .014, wd)
        for a, b in zip(A, A[1:]):
            for z in (.08, .15): P.line(R, [(.41 * math.cos(a), .41 * math.sin(a) * .86, z), (.41 * math.cos(b), .41 * math.sin(b) * .86, z)], .008, wd)
        for i in range(9): x, y, h = rn.uniform(-.30, .30), rn.uniform(-.16, .26), rn.uniform(.16, .25); P.line(R, [(x, y, 0), (x + .01, y, h)], .003, R.paint('#6F8A3A', .8)); q = R.mesh('uv_sphere', R.paint(('#F4A52C', '#F2E3EC', '#F15A3A')[i % 3], .55), segments=14, ring_count=9, radius=.018); q.location = (x + .01, y, h)
    elif k == 1:
        hill = L.turf(R, .46, .13, seed=5, n=3000, keep=lambda x, y: math.hypot(x, y / .80) > .33, flat=.86, hgt=(.03, .09)); w = R.lathe([(0, .006, 0), (.315, .006, 0), (.325, .0, 0)], [P.bumpy(R.paint('#2C86B4', .22, coat=.35), 7, .16, .02, 4)], seg=120); w.scale.y = .78; w.location.z = .012; st = [P.bumpy(R.paint(c, .85), 9, .5, .03, 5) for c in ('#B9A48E', '#9A8472', '#CDBBA6')]
        for i in range(24): a = 2 * math.pi * i / 24 + rn.uniform(-.05, .05); q = R.mesh('ico_sphere', st[i % 3], subdivisions=3, radius=rn.uniform(.034, .050)); q.location = (.335 * math.cos(a), .335 * math.sin(a) * .79, .016); q.scale = (1.1, .9, .62); q.rotation_euler.z = rn.uniform(0, 6)
    elif k == 2: hill = L.turf(R, .46, .13, seed=8, n=2600, keep=lambda x, y: math.hypot(x, y) > .08, flat=.86, hgt=(.03, .08)); L.tree(R, (0, .02), .78)
    else:
        hill = L.turf(R, .46, .13, seed=11, n=2600, keep=lambda x, y: abs(x) > .27 or abs(y - .03) > .22, flat=.86, hgt=(.03, .08)); cream, roof = P.bumpy(R.paint('#F3E6D2', .85), 30, .3, .006, 4), P.bumpy(R.paint('#C9472B', .7), 40, .3, .004, 3); w, d, hh, rh = .44, .34, .33, .19; P.box(R, (w, d, hh), (0, .03, hh / 2), cream, .010); P.box(R, (.09, .02, .18), (.140, .03 - d / 2, .09), R.paint('#6A4230', .6), .004); P.box(R, (.10, .022, .09), (-.140, .03 - d / 2, .115), R.paint('#FFC98E', .5, Emission_Color=(1, .55, .22, 1), Emission_Strength=.9), .003)
        q = R.grid('roof', [(-w / 2 - .04, .03 - d / 2 - .04, hh - .004), (w / 2 + .04, .03 - d / 2 - .04, hh - .004), (w / 2 + .04, .03 + d / 2 + .04, hh - .004), (-w / 2 - .04, .03 + d / 2 + .04, hh - .004), (-w / 2 - .04, .03, hh + rh), (w / 2 + .04, .03, hh + rh)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], mat=[roof], smooth=False); b = q.modifiers.new('b', 'BEVEL'); b.width, b.segments = .010, 3; sc = P.wool(R, '#F2A93C'); e = .024                                       # the scarf
        c = P.felted(R, [[(sx * (w / 2 + .012), .03 + sy * (d / 2 + .012), .245, .040, 1) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))], [(.00, .03 - d / 2 - .030, .245, .040), (.0, .03 - d / 2 - .034, .215, .036)], [(-.012, .03 - d / 2 - .036, .20, .026), (-.032, .03 - d / 2 - .040, .03, .029)], [(.014, .03 - d / 2 - .034, .20, .025), (.034, .03 - d / 2 - .036, .075, .028)]], sc, .009, 3, 'scarf'); P.fuzz(R, c, R.paint('#F2A93C', .7), 7000, .014, .0008)
    for o in list(bpy.data.objects):
        if o not in old and o.parent is None and o.type not in ('LIGHT', 'CAMERA'): o.location.x += x0
    outlast(R); R.ground(GROUND).location.z = -.13; R.cam((0, -7.6, 2.9), aim=(0, 0, .18), lens=62); where(R, 'four', [(x, 0, -.13) for x in (-1.53, -.51, .51, 1.53)])


def night(R):
    """grandmother and grandchild look up at the sky, a ger glows beside them (see-through: the page draws the stars)"""
    R.light('plains_sunset', power=.045, turn=200, tint='#6E93D8'); R.soft((-3.6, -2.4, 4.6), size=3, power=120, color='#7FA4F0', aim=(0, 0, .4), shine=False); R.soft((3.8, 2.6, 3.2), size=2, power=170, color='#8FB0F4', aim=(0, 0, .6), shine=False); R.contrast('Medium High Contrast', .05)
    hill = lambda x, y: .26 * math.exp(-((x - .9) / 1.9) ** 2 - ((y - .3) / 1.6) ** 2) + .05 * noise.fractal(Vector((x * .6, y * .6, 2)), .9, 2.1, 4); n = 200; V = [((i / n - .5) * 15, (j / n) * 9 - 3.4, 0) for j in range(n + 1) for i in range(n + 1)]; V = [(x, y, hill(x, y) - .05 * max(0, y - 2.2) ** 2) for x, y, _ in V]
    R.grid('steppe', V, [(a, a + 1, a + n + 2, a + n + 1) for j in range(n) for a in (j * (n + 1) + i for i in range(n))], uv=[(x * .3, y * .3) for x, y, _ in V], mat=[R.skin('dry_ground_01', tile=3, tint='#B99B72', bump=1)]); P.grass(R, 70000, lambda r: (lambda x, y: (x, y, hill(x, y) - .05 * max(0, y - 2.2) ** 2))(r.uniform(-5, 5), r.uniform(-2.6, 3.4)), h=(.03, .12), colors=('#C9AC6B', '#A98B50', '#8C7442'), seed=2, r=.004)
    P.ger(R, at=(-1.52, .9), size=1.50, turn=18, glow=230).location.z = hill(-1.52, .9) - .07; P.figure(R, 'stand', at=(.74, -.10), size=.98, turn=74, **GRAN).location.z = hill(.74, -.10); P.figure(R, 'wave', at=(1.16, -.16), size=.70, turn=100, **KID).location.z = hill(1.16, -.16); R.soft((-.9, -1.5, .9), size=.7, power=16, color='#FFB46A', aim=(1, 0, .6), shine=False)
    R.cam((0, -8.2, .95), aim=(0, 0, 1.02), lens=68); where(R, 'night', [(.74, -.1, 1.2), (1.16, -.16, .9), (-1.52, .9, 1.0)])


SC = {k: v for k, v in list(globals().items()) if callable(v)}
def scene(R): return SC[PART](R)
