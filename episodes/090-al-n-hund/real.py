# 090 «Аль нь хүнд вэ?»: a brass balance.   PART=stand | beam | cloud | elephant | wool | gold | water | icy | people | ants   (the last eight lie in the same pan)
# one unit = half the beam. The beam turns round (0, 0, 0); a pan hangs by the ring at its top, which lies H above the plate.
import math, os, random, sys
import bmesh, bpy
from mathutils import Matrix, Vector
sys.path.insert(0, 'engine')
import props3d as P
PART, H, E = os.environ.get('PART', 'cloud'), 1.06, math.radians(11)
BRASS = lambda R, r=.27: P.bumpy(R.paint('#BE8D3C', r, metal=1), 30, .08, .003, 3)
WAL = lambda R: R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74')


def studio(R, k=1, z=0):
    R.light('wooden_studio_15', power=.85 * k, turn=60, tint='#FFF3E8'); R.soft((-3.6, -4.4, 4.2 + z), size=3, power=560 * k, color='#FFF4E6', aim=(0, 0, z)); R.soft((3.8, 1.8, 2.2 + z), size=2.2, power=300 * k, color='#FFBE92', aim=(0, 0, z)); R.soft((0, -9, 2.5 + z), size=5, power=330 * k, color='#FFFFFF', aim=(0, 0, z)); R.contrast('Medium High Contrast', -.05)


def flat(R, width, z, e=E):
    """no perspective, from a little above: a point (x, 0, z) lies x right of the middle and (z - aim) * cos(e) above it"""
    o = R.cam((0, -12 * math.cos(e), z + 12 * math.sin(e)), aim=(0, 0, z)); o.data.type = 'ORTHO'; r = R.sc.render; o.data.ortho_scale = width * max(1, r.resolution_y / r.resolution_x)


def facing(o):
    o.rotation_euler.x = math.radians(90); return o


def slab(R, out, y, mat, bevel=.005):
    """a flat piece standing upright: outline [(x, z), ...], y = half its thickness"""
    V = [(x, s * y, z) for s in (-1, 1) for x, z in out]; n = len(out); F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]; o = R.grid('slab', V, F, mat=[mat], smooth=False); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    b = o.modifiers.new('b', 'BEVEL'); b.width, b.segments, b.limit_method, b.angle_limit = bevel, 3, 'ANGLE', .9; return o


def stand(R):
    studio(R, 1, -.9); br, wal = BRASS(R), WAL(R); z = -1.86
    R.lathe([(r, z + h, m) for r, h, m in P.crisp([(0, 0, 0), (.56, 0, 0), (.575, .02, 0), (.575, .075, 0), (.54, .115, 0), (.40, .135, 0), (.395, .136, 1), (.33, .165, 1), (.20, .185, 1), (.13, .235, 1), (.105, .30, 1), (.085, .33, 1), (.125, .35, 1), (.125, .39, 1), (.080, .41, 1), (.060, .47, 1), (.052, .80, 1), (.050, 1.25, 1), (.056, 1.55, 1), (.085, 1.58, 1), (.085, 1.62, 1), (.060, 1.64, 1), (.055, 1.80, 1), (0, 1.81, 1)], .006)], [wal, br], seg=256)
    for s in (-1, 1): slab(R, [(s * .050, -.14), (s * .100, -.06), (s * .105, .05), (s * .070, .07), (s * .050, .02), (s * .030, -.06), (0, -.085), (0, -.14)][:: s], .05, br, .008)
    arc = [(.17 * 1.0 * math.sin(a), -.075, -.64 - .05 + .05 * math.cos(a * 1.6)) for a in [-.95 + 1.9 * i / 30 for i in range(31)]]; P.line(R, arc, .016, br)
    for i in range(-3, 4): P.box(R, (.006, .006, .045 if i else .07), (i * .043, -.088, -.672 - .010 * abs(i) ** 1.4 / 3), R.paint('#3B1710', .5), bevel=0)
    R.ground('#7A3018').location.z = z; flat(R, 1.9, -.86)


def beam(R):
    studio(R); br, red = BRASS(R, .24), R.paint('#D9482A', .34, coat=.3); n = 40; f = lambda x: (1 - abs(x)) ** 1.35
    top = [(x, .024 + .060 * f(x)) for x in [-1 + 2 * i / n for i in range(n + 1)]]; low = [(x, -.022 - .034 * f(x)) for x in [1 - 2 * i / n for i in range(n + 1)]]; slab(R, top + low, .020, br)
    facing(R.lathe(P.crisp([(0, -.05, 0), (.105, -.05, 0), (.115, -.03, 0), (.115, .03, 0), (.095, .045, 0), (.060, .050, 0), (.055, .060, 1), (.035, .068, 1), (0, .070, 1)], .004), [br, red], seg=128))
    slab(R, [(-.020, -.08), (.020, -.08), (.004, -.575), (0, -.60), (-.004, -.575)], .008, red, .003)
    for s in (-1, 1):
        R.mesh('uv_sphere', br, segments=64, ring_count=32, radius=.046).location = (s, 0, 0)
        P.line(R, [(s + .030 * math.sin(a), 0, -.072 - .030 * math.cos(a)) for a in [math.pi * (1 - i / 14 * 1.55) for i in range(15)]], .0095, br); P.line(R, [(s, 0, -.02), (s, 0, -.048)], .011, br)
    flat(R, 2.24, 0, 0)


def pan(R):
    br = BRASS(R, .34); R.soft((-.8, 7, 2.1), size=4.4, power=300, color='#FFE2BE', aim=(0, 0, 0)).visible_camera = False      # makes the plate shine from inside
    R.lathe([(r, z, 0) for r, z in P.crisp([(0, -.060), (.30, -.058), (.50, -.030), (.585, .030), (.605, .046), (.612, .060), (.604, .068), (.592, .062), (.575, .040), (.49, .004), (.30, 0), (0, 0)], .006)], [br], seg=256)
    bow = [(.592 * math.copysign(abs(math.cos(a)) ** .62, math.cos(a)), 0, .055 + (H - .175) * math.sin(a) ** .80) for a in [math.pi * i / 64 for i in range(65)]]; P.line(R, bow, .0125, br)
    for s in (-1, 1): R.mesh('uv_sphere', br, segments=32, ring_count=16, radius=.026).location = (s * .592, 0, .060)
    R.mesh('uv_sphere', br, segments=32, ring_count=16, radius=.028).location = (0, 0, H - .118)
    P.line(R, [(.040 * math.sin(a), 0, H - .052 + .040 * math.cos(a)) for a in [2 * math.pi * i / 32 for i in range(33)]], .0095, br); flat(R, 1.5, .47); return br


def cloud(R):
    studio(R, .9, .4); pan(R); L = [(-.41, .02, .17, .125), (-.25, -.01, .30, .175), (.02, .03, .43, .235), (.26, 0, .31, .180), (.42, .02, .165, .120), (-.10, -.19, .175, .135), (.13, -.20, .165, .130), (-.29, -.13, .145, .110), (.32, -.13, .145, .105), (.02, .14, .20, .17), (0, 0, .20, .20), (-.13, .02, .50, .125), (.17, .02, .50, .115)]
    o = P.felted(R, [[q] * 2 for q in L], P.wool(R, '#FBF8F3', .95), .0085, 2, 'cloud')
    for v in o.data.vertices: v.co.z = max(v.co.z, .035 + .3 * (v.co.z - .035)) if v.co.z < .035 else v.co.z
    P.fuzz(R, o, R.paint('#FDFBF8', .7, Sheen_Weight=.2), 42000, .030, .0007, (0, 0, .05), 1.1)


def elephant(R):
    studio(R, .95, .4); pan(R); o = R.obj('carved_wooden_elephant', size=.96, turn=float(os.environ.get('TURN', 0)), at=(0, 0), z=-.006)


def wool(R):
    studio(R, .95, .4); pan(R); r = random.Random(4); w = P.wool(R, '#E3CDA8', .9); L = [(0, 0, .36, .27), (-.20, -.02, .25, .20), (.21, 0, .26, .20), (-.05, -.15, .24, .19), (.12, -.14, .30, .18), (-.14, .05, .44, .18), (.13, .04, .47, .18), (0, .12, .28, .2)]
    o = P.felted(R, [[q] * 2 for q in L], w, .0085, 4, 'fleece')
    P.fuzz(R, o, R.paint('#EAD8B8', .7, Sheen_Weight=.2), 52000, .050, .0008, (0, 0, -.1), 1.9, lock=.8, fq=26)
    red = P.wool(R, '#D9482A')
    for q in ([(.02 * math.cos(t), .352 * math.cos(t) - .02, .325 + .345 * math.sin(t), .0185) for t in [2 * math.pi * i / 60 for i in range(61)]], [(.432 * math.cos(t), .372 * math.sin(t) - .02, .300, .0185) for t in [2 * math.pi * i / 60 for i in range(61)]], [(.055 * math.sin(t) * (1 if t < 3.1416 else -1) + (.05 if t < 3.1416 else -.05), -.400, .30 + .035 * math.cos(t * 2), .013) for t in [2 * math.pi * i / 40 for i in range(41)]]): P.felted(R, [q], red, .0065, 2, 'cord')


def gold(R):
    studio(R, .95, .2); pan(R); g = P.bumpy(R.paint('#F2B33A', .20, metal=1), 22, .05, .003, 3); a, b, h = (.335, .145), (.285, .105), .155
    V = [(x * s, y * t, z) for (x, y), z in ((a, 0), (b, h)) for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; o = R.grid('bar', V, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], mat=[g], smooth=False); m = o.modifiers.new('b', 'BEVEL'); m.width, m.segments = .016, 5
    hnd = bpy.data.objects.new('h', None); R.sc.collection.objects.link(hnd); o.parent = hnd; t = R.text('1 кг', (0, 0, 0), .125, R.paint('#6E3C08', .45, metal=1), depth=.010); t.parent = hnd; lean = math.atan2(.040, h); t.location = (0, -.1345, .035); t.rotation_euler.x += -lean; hnd.rotation_euler.z = math.radians(-14); hnd.location.z = .008


def card(R, c='#E9C9B4'):
    """what the glass shows behind itself"""
    o = R.mesh('plane', R.paint(c, .9), smooth=False, size=3); o.rotation_euler.x = math.radians(90); o.location = (0, 1.7, .4); o.visible_camera = o.visible_shadow = o.visible_glossy = o.visible_diffuse = False; R.soft((0, -.6, .9), size=2.4, power=130, color='#FFF6EE', aim=(0, 1.7, .4), shine=False, only=[o])


def water(R):
    studio(R, .95, .4); pan(R); card(R); P.glass(R, at=(0, 0), size=.80, water=((.86, '#7CCBEE'),)).location.z = .004


def icy(R):
    studio(R, .95, .4); pan(R); card(R); g = P.glass(R, at=(0, 0), size=.80, water=()); g.location.z = .004
    side = lambda z: .293 + .038 * (z - .10) / .875 - .004; b = .08 + .86 * .88
    o = R.lathe([(r, z, 0) for r, z in P.crisp([(0, .073), (.268, .081), (side(.10), .104), (side(b), b - .01), (side(b) - .03, b + .006), (.15, b + .022), (0, b + .026)], .008)], [P.frost(R, 2, 3.1, .30)], seg=192); o.scale = (.80,) * 3; o.location.z = .004
    for v in o.data.vertices: v.co.z += .006 * math.sin(v.co.x * 19) * math.cos(v.co.y * 23) if v.co.z > b - .02 else 0


def people(R):
    studio(R, .95, .4); pan(R)
    for x, y, s, t, d, k, f in ((-.27, .16, .64, -80, '#2F5E8C', '#E4A23F', '#3B2418'), (.02, .20, .68, -90, '#7A2E22', '#E4A23F', '#2C1A12'), (.30, .15, .63, -98, '#3E6B4A', '#E4642F', '#3B2418'), (-.15, -.14, .60, -84, '#D8863A', '#2F5E8C', '#2C1A12'), (.17, -.15, .58, -95, '#E9DCC6', '#D9482A', '#5A3A28')): P.person(R, at=(x, y), size=s, turn=t, deel=d, sash=k, fur=f)


def ant(R, mat):
    """an ant that looks to +x, its body about one long, its feet at z = 0"""
    made = []; egg = lambda c, r, t=0: made.append(R.mesh('uv_sphere', mat, segments=32, ring_count=16, radius=1)) or (setattr(made[-1], 'scale', r), setattr(made[-1], 'location', c), setattr(made[-1], 'rotation_euler', (0, math.radians(t), 0)))
    egg((-.36, 0, .225), (.225, .150, .145), 8); egg((-.105, 0, .190), (.040, .036, .050)); egg((.055, 0, .205), (.140, .072, .080), -6); egg((.285, 0, .225), (.115, .105, .088), 14)
    tube = lambda pts, r: made.append(P.line(R, pts, r, mat))
    for s in (1, -1):
        egg((.335, .080 * s, .262), (.018, .012, .020)); tube([(.360, .045 * s, .255), (.420, .115 * s, .345), (.455, .130 * s, .352), (.560, .105 * s, .270), (.640, .085 * s, .215)], .0115); tube([(.375, .050 * s, .190), (.435, .040 * s, .165), (.450, .008 * s, .160)], .014)
        for a, k, f in (((.130, .050), (.270, .215, .285), (.400, .360, 0)), ((.050, .058), (.070, .265, .300), (.075, .440, 0)), ((-.030, .050), (-.170, .250, .310), (-.370, .400, 0))): tube([(a[0], a[1] * s, .190), (k[0] * .5 + a[0] * .5, (k[1] + a[1]) * .5 * s, .262), (k[0], k[1] * s, k[2]), ((k[0] + f[0]) * .5, (k[1] + f[1]) * .5 * s, .135), (f[0], f[1] * s, .012), (f[0] + .035, f[1] * 1.05 * s, .010)], .0125)
    bpy.ops.object.select_all(action='DESELECT')
    for o in made: o.select_set(True)
    bpy.context.view_layer.objects.active = made[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); o = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); return o


def ants(R):
    studio(R, 1.15, .3); pan(R); tone = [P.vary(R.paint(c, .26, coat=.5), .25) for c in ('#7A2C14', '#4A1A0E', '#9A4522')]; kind = []; r = random.Random(7); X, Z = .36, .27
    for m in tone: a = ant(R, m); a.hide_render = True; kind.append(a)
    d = R.mesh('uv_sphere', R.paint('#1C0A06', .8), segments=64, ring_count=32, radius=1); d.scale = (X - .05, X - .05, Z - .05)

    def one(pos, up, yaw, s, k):
        o = bpy.data.objects.new('ant', kind[k].data); R.sc.collection.objects.link(o); up = Vector(up).normalized(); q = Vector((0, 0, 1)).rotation_difference(up).to_matrix().to_4x4(); o.matrix_world = Matrix.Translation(pos) @ q @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Scale(s, 4)
    n = 44
    for i in range(n):
        z = 1 - i / n * .97; t = i * 2.39996 + 1; k = math.sqrt(1 - z * z); p = (X * k * math.cos(t), X * k * math.sin(t), Z * z + .01); one(p, (p[0] / X ** 2, p[1] / X ** 2, p[2] / Z ** 2), r.uniform(0, 6.3), r.uniform(.25, .32), i % 3)
    for i, (x, y, t) in enumerate(((-.47, -.22, 3.6), (-.18, -.46, 2.7), (.16, -.48, .3), (.44, -.27, 1.0), (.50, .08, 5.4), (-.50, .10, 2))): one((x, y, .010 + .12 * max(0, math.hypot(x, y) - .47)), (0, 0, 1), t, .30, i % 3)


def scene(R):
    return globals()[PART](R)
