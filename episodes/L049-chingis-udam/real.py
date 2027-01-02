# real-light pictures for L049 «16 сая эрэгтэй үнэхээр Чингис хааны удам уу?» (props3d; light and surfaces: Poly Haven, CC0; heights: USGS, Mapzen; land and lakes: Natural Earth)
# PART=<name> KIND=… bash engine/real3d.sh episodes/L049-chingis-udam/real.py <out.png | folder --frames a-b> --size WxH --samples N
import json, math, os, random
import bpy
from mathutils import Vector, noise
import props3d as P
PART, KIND = os.environ.get('PART', 'crowd'), os.environ.get('KIND', '0')
HERE = os.path.dirname(os.path.abspath(__file__)); GEO, IMG = os.path.join(HERE, 'geo'), os.path.join(HERE, 'img')
OR, GROUND = '#F0592A', '#7A3018'
ME = dict(top='#E8632F', pants='#3A4766', hair='#2A1A14', shoes='#F0E4D2')                                     # you, today
OLD = [('#E9DCC4', '#9C7B5A', '#5A4030'), ('#CDB898', '#7A4E38', '#3B2418'), ('#A98E6E', '#E2CFAE', '#4A3022'), ('#86705A', '#D9C3A0', '#2E1D15'), ('#5E6B73', '#D9C3A0', '#3B2418')]                 # deel, sash, hat of the others


def kids(o): return [o] + [c for k in o.children for c in kids(k)]


def where(R, name, pts):
    """prints where points of the scene stand in the picture (0…1 from the left / top)"""
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); print('WHERE', name, [[round(v.x, 4), round(1 - v.y, 4)] for v in (world_to_camera_view(R.sc, R.sc.camera, Vector(p)) for p in pts)], flush=True)


def states(groups):
    """frame function: frame i shows only the things in groups[i]"""
    def go(f):
        for g in groups:
            for o in g: o.hide_render = not any(o is x for x in groups[f])
    go(0); return go


def warm(R, k=1, aim=(0, 0, .4), s=1):
    R.light('wooden_studio_15', power=.75 * k, turn=60, tint='#FFF3E8')
    R.soft((-3.4 * s, -3.0 * s, 3.6 * s), size=2.6 * s, power=300 * k * s * s, color='#FFF1E0', aim=aim); R.soft((3.4 * s, 2.2 * s, 2.6 * s), size=1.6 * s, power=190 * k * s * s, color='#FFB98A', aim=aim)


def brass(R, c='#B88A3E'): return P.bumpy(R.paint(c, .32, metal=1), 30, .1, .004, 3)
def oak(R, tile=.9, tint='#E3B27C'): return P.vary(R.skin('oak_veneer_03', tile=tile, tint=tint, bump=1.2), .14)
def walnut(R, tile=.9, tint='#B98E74'): return R.skin('black_walnut_veneer_02', tile=tile, tint=tint)


def photo(R, name, w, at, turn=0, tilt=0):
    """a printed picture, upright, its middle at at; gives (object, height)"""
    im = bpy.data.images.load(os.path.join(IMG, name)); h = w * im.size[1] / im.size[0]; m = R.paint('#FFFFFF', .55, coat=.10); n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; m.node_tree.links.new(n.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    o = R.grid('photo', [(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [(0, 1, 2, 3)], uv=[(0, 0), (1, 0), (1, 1), (0, 1)], mat=[m], smooth=False); o.location = at; o.rotation_euler = (math.radians(tilt), 0, math.radians(turn)); return o, h


def one(R, k, **kw):
    d, s, f = OLD[k % len(OLD)]; return P.person(R, deel=d, sash=s, fur=f, **kw)


# ---------- two hundred men ----------
def crowd(R):
    """KIND none = two hundred men, one = one of them is orange, all = all of them"""
    rn, rc = random.Random(7), random.Random(21); W, D = 20, 10; hit = (11, 0); at = None
    for j in range(D):
        for i in range(W):
            x = (i - (W - 1) / 2 + (.25 if j % 2 else -.25)) * .66 + rn.uniform(-.08, .08); y = j * .74 + rn.uniform(-.09, .09); k = rc.randrange(4); sz, tn = 1 + rn.uniform(-.06, .05), -90 + rn.uniform(-15, 15)
            if (i, j) == hit: at = (x, y)
            if KIND == 'all' or (KIND == 'one' and (i, j) == hit): P.person(R, at=(x, y), size=sz, turn=tn, deel=OR, sash='#FFE3C4', fur='#3B2418', fine=.45)
            else: one(R, k, at=(x, y), size=sz, turn=tn, fine=.45)
    R.light('wooden_studio_15', power=.70, turn=60, tint='#FFF3E8'); R.soft((-9, -6, 9), size=5, power=2600, color='#FFF1E0', aim=(0, 3, 0)); R.soft((9, 9, 6), size=4, power=1500, color='#FFB98A', aim=(0, 3, 0)); R.ground(GROUND, 80); R.contrast('Medium High Contrast', -.05)
    R.cam((0, -14.2, 6.9), aim=(0, 2.55, .30), lens=68); where(R, 'crowd', [(*at, .6), (*at, 1.05)])


# ---------- the portrait ----------
def frame(R, w, h, at=(0, 0, 0), tilt=-7):
    """a carved wooden frame that leans back a little; its lower edge stands at at"""
    g = R._add('frame', None, at); g.rotation_euler.x = math.radians(tilt); wal, br = walnut(R, .7, '#A8765A'), brass(R, '#C59A4C'); t = .115; L = []
    def bar(a, b, prof, mat):                                                                 # a moulding along one side, cut at 45 degrees
        d = Vector(b) - Vector(a); n = d.normalized(); up = Vector((0, -1, 0)); out = n.cross(up); V = []
        for p, s in ((a, -1), (b, 1)):
            for o, y in prof: V.append(tuple(Vector(p) + out * o + up * y + n * s * o))
        K = len(prof); L.append(R.grid('bar', V, [(i, (i + 1) % K, K + (i + 1) % K, K + i) for i in range(K)], mat=[mat], smooth=False))
    W, H = w / 2, h / 2; c = [(-W, 0, H * 2 + t), (-W, 0, t), (W, 0, t), (W, 0, H * 2 + t)]
    big = [(-.004, 0), (-.004, .030), (.012, .044), (.030, .040), (.042, .052), (.070, .066), (.092, .058), (.104, .036), (t, .030), (t, 0)]; gold = [(-.016, .006), (-.016, .026), (-.010, .031), (-.003, .030), (-.003, .006)]
    for i in range(4): bar(c[i], c[(i + 1) % 4], big, wal); bar(c[i], c[(i + 1) % 4], gold, br)
    L.append(P.box(R, (w, .02, h), (0, .012, t + H), R.paint('#3A241A', .9), .002))
    for o in L: o.parent = g
    return g, t


def portrait(R):
    """KIND 0 = the old album portrait of Chinggis Khaan in a wooden frame"""
    w = .98; o, h = photo(R, 'chinggis.jpg', w, (0, 0, 0)); g, t = frame(R, w, h); o.parent = g; o.location = (0, -.004, t + h / 2)
    R.light('wooden_studio_15', power=.55, turn=60, tint='#FFF3E8'); R.soft((-3.4, -3.4, 3.4), size=2.0, power=330, color='#FFF1E0', aim=(0, 0, .8)); R.soft((3.0, 1.6, 2.4), size=1.4, power=170, color='#FFB98A', aim=(0, 0, .8)); R.ground(GROUND); R.contrast('Medium High Contrast', -.08)
    R.cam((-1.15, -7.6, 1.35), aim=(0, 0, .80), lens=124)


# ---------- you and the mirror ----------
def mirror(R):
    """you look into the mirror, somebody of eight hundred years ago looks back: each of the two is hidden from the other one's way of light"""
    w, h, r = 1.16, 1.62, .30; z0 = .12; wal = walnut(R, .7, '#A8765A'); ol = []
    for cx, cz, a0 in ((w / 2 - r, h - r, 0), (-w / 2 + r, h - r, 90), (-w / 2 + r, r, 180), (w / 2 - r, r, 270)):
        for i in range(25): a = math.radians(a0 + 90 * i / 24); ol.append((cx + r * math.cos(a), cz + r * math.sin(a)))
    g = R._add('m', None, (0, 0, z0)); g.rotation_euler.x = math.radians(-3)
    q = R.grid('glass', [(x, 0, z) for x, z in ol], [tuple(range(len(ol)))], mat=[R.paint('#F6EFE6', .0, metal=1)], smooth=False); q.parent = g
    P.line(R, [(x * 1.055, -.005, (z - h / 2) * 1.04 + h / 2) for x, z in ol], .052, wal, closed=True).parent = g; P.line(R, [(x * .992, -.022, (z - h / 2) * .994 + h / 2) for x, z in ol], .012, brass(R, '#C59A4C'), closed=True).parent = g
    b = P.box(R, (w * .96, .03, h * .96), (0, .045, h / 2), wal, .02); b.parent = g
    for s in (1, -1): f = P.box(R, (.09, .62, .09), (s * .40, .02, .045), wal, .02)
    x, y = -.42, -1.16; me = P.figure(R, 'stand', at=(x, y), size=1.16, turn=78, **ME); you = P.person(R, at=(x, y), size=1.22, turn=78, deel='#2F5E8C', sash=OR, fur='#3B2418')
    for o in kids(me): o.visible_glossy = False
    for o in kids(you): o.visible_camera = o.visible_shadow = o.visible_diffuse = False
    wall = R.mesh('plane', R.paint('#B5512C', .9, Emission_Color=P.lin('#B04A22'), Emission_Strength=.75), smooth=False, size=16); wall.rotation_euler.x = math.radians(90); wall.location = (0, -9.5, 4); wall.visible_camera = wall.visible_shadow = False                # what the mirror sees behind you
    fl = R.mesh('plane', R.paint('#A8452A', .9), smooth=False, size=12); fl.location = (0, -6.05, -.004); fl.visible_camera = fl.visible_shadow = fl.visible_diffuse = False
    R.light('wooden_studio_15', power=.55, turn=60, tint='#FFF3E8'); R.soft((-3.2, -3.6, 3.8), size=2.0, power=330, color='#FFF1E0', aim=(-.2, -.8, .6), shine=False); R.soft((3.2, .6, 2.6), size=1.4, power=160, color='#FFB98A', aim=(0, -.6, .6), shine=False); q = R.soft((.35, .45, 2.75), size=1.1, power=150, color='#FFF1E0', aim=(x, y, .95), shine=False, only=kids(you)); q.light_linking.blocker_collection = q.light_linking.receiver_collection      # the one in front does not throw a shadow on the one in the mirror
    g0 = R.ground(GROUND); g0.visible_glossy = g0.visible_shadow = False; R.contrast('Medium High Contrast', -.05)
    R.cam((1.55, -7.6, 1.55), aim=(-.06, -.30, .86), lens=104)


def cover(R):
    """the cover: you look into the mirror and see the old portrait (the painting itself is unchanged, only the mirror's shape cuts its edges)"""
    w, h, r = 1.16, 1.50, .30; z0 = .12; wal = walnut(R, .7, '#A8765A'); ol = []
    for cx, cz, a0 in ((w / 2 - r, h - r, 0), (-w / 2 + r, h - r, 90), (-w / 2 + r, r, 180), (w / 2 - r, r, 270)):
        for i in range(25): a = math.radians(a0 + 90 * i / 24); ol.append((cx + r * math.cos(a), cz + r * math.sin(a)))
    g = R._add('m', None, (0, 0, z0)); g.rotation_euler.x = math.radians(-3); im = bpy.data.images.load(os.path.join(IMG, 'chinggis.jpg')); W = h * im.size[0] / im.size[1]; m = R.paint('#FFFFFF', .42, coat=.25, Emission_Strength=.34); n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; b = m.node_tree.nodes['Principled BSDF']; m.node_tree.links.new(n.outputs[0], b.inputs['Base Color']); m.node_tree.links.new(n.outputs[0], b.inputs['Emission Color'])
    q = R.grid('glass', [(x, 0, z) for x, z in ol], [tuple(range(len(ol)))], uv=[(.5 + x / W, z / h) for x, z in ol], mat=[m], smooth=False); q.parent = g
    P.line(R, [(x * 1.055, -.005, (z - h / 2) * 1.04 + h / 2) for x, z in ol], .052, wal, closed=True).parent = g; P.line(R, [(x * .992, -.022, (z - h / 2) * .994 + h / 2) for x, z in ol], .012, brass(R, '#C59A4C'), closed=True).parent = g
    k = P.box(R, (w * .96, .03, h * .96), (0, .045, h / 2), wal, .02); k.parent = g
    for s in (1, -1): P.box(R, (.09, .62, .09), (s * .40, .02, .045), wal, .02)
    P.figure(R, 'stand', at=(-.66, -.92), size=.98, turn=70, **ME)
    R.light('wooden_studio_15', power=.60, turn=60, tint='#FFF3E8'); R.soft((-3.2, -3.6, 3.8), size=2.0, power=330, color='#FFF1E0', aim=(-.2, -.6, .7), shine=False); R.soft((3.2, .6, 2.6), size=1.4, power=190, color='#FFB98A', aim=(0, -.6, .6), shine=False); R.soft((1.6, -5.2, 2.2), size=2.4, power=170, color='#FFF4E4', aim=(0, 0, .9), shine=False, only=[q]); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((1.25, -7.6, 1.45), aim=(-.14, -.20, .82), lens=116)


# ---------- father, son and the letter Y ----------
def why(R, at=(0, 0), size=.46, turn=0, c=OR):
    """a soft letter Y"""
    o = P.felted(R, [[(0, 0, .10, .085, .8), (0, 0, .50, .080, .8)], [(0, 0, .50, .080, .8), (.27, 0, .93, .078, .8)], [(0, 0, .50, .080, .8), (-.27, 0, .93, .078, .8)]], P.wool(R, c), .010, 4, 'Y')
    for v in o.data.vertices: v.co.z = max(v.co.z, .012 + .03 * (abs(v.co.x) + abs(v.co.y)))
    f = P.fuzz(R, o, R.paint(c, .6, Sheen_Weight=.15), 14000, .012, .0007, (0, 0, -.1), .5); return P._hold(R, 'Y', [o, f], at, size, turn, 1)


ROW = (-1.40, -.50, .42, 1.24)
def row(R):
    """KIND men = great-grandfather, grandfather, father, son; y0…y3 = the letter at the feet of each of them"""
    if KIND == 'men':
        P.person(R, at=(ROW[0], 0), size=1.08, turn=-66, deel='#8F7558', sash='#E2CFAE', fur='#5A4030'); P.person(R, at=(ROW[1], .03), size=1.08, turn=-70, deel='#3D5A78', sash='#E9DCC4', fur='#3B2418')
        P.figure(R, 'stand', at=(ROW[2], 0), size=1.08, turn=-72, top='#E9DCC4', pants='#4A4038', hair='#2A1A14', shoes='#5A4030'); P.figure(R, 'stand', at=(ROW[3], 0), size=.72, turn=-78, top='#E6B24E', pants='#3A4766', hair='#2A1A14', shoes='#F0E4D2')
    elif KIND[0] == 'y': i = int(KIND[1]); why(R, at=(ROW[i] + .43 - .05 * (i == 3), -.34), size=.44 if i < 3 else .36, turn=-8)
    warm(R); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((0, -8.2, 1.9), aim=(0, 0, .47), lens=80)
    where(R, 'row', [(x + .43, -.34, 0) for x in ROW] + [(x, 0, 1.15) for x in ROW])


def line(R):
    """the whole line of fathers and sons; one orange cord goes through all the hands"""
    N, pts = 15, []; c = P.wool(R, OR)
    for i in range(N):
        u = i / (N - 1); y = u * 11.5; x = 1.18 - 3.0 * math.sin(u * 2.5) * .62 - u * .9; tn = -78 + 16 * math.sin(u * 2.6); sz = 1.0
        if i == 0: P.figure(R, 'stand', at=(x, y), size=1.02, turn=tn, **{**ME, 'top': '#E9DCC4'})
        elif i == 1: P.figure(R, 'stand', at=(x, y), size=1.02, turn=tn, top='#5E6B73', pants='#3B2F2A', hair='#2A1A14', shoes='#3B2418')
        else: one(R, i * 3 + 1, at=(x, y), size=sz, turn=tn, fine=.8 if i < 6 else .5)
        a = math.radians(tn); hx, hy, hz = (.060, -.168, .430 if i < 2 else .385); X, Y, Z = x + hx * math.cos(a) - hy * math.sin(a), y + hx * math.sin(a) + hy * math.cos(a), hz * 1.01
        pts.append((X, Y, Z))
    L = [(pts[0][0] - .10, pts[0][1] - .05, .015), (pts[0][0] - .05, pts[0][1] - .03, .18)]                                       # the loose end hangs down in front
    for i, (p, q) in enumerate(zip(pts, pts[1:])):
        for k in range(12): t = k / 12; L.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t - .02, p[2] + (q[2] - p[2]) * t - .16 * 4 * t * (1 - t)))
    P.line(R, L + [pts[-1]], .020, c)
    warm(R, 1, (0, 1, .5)); R.soft((-5, 6, 6), size=3, power=900, color='#FFF1E0', aim=(-.6, 7, 0)); R.ground(GROUND, 60); R.contrast('Medium High Contrast', -.05); R.cam((.35, -5.6, 1.72), aim=(-.02, 1.2, .56), lens=80); R.sc.camera.data.shift_x, R.sc.camera.data.shift_y = .12, -.02; where(R, 'line', [(*p[:2], 1.05) for p in pts])


# ---------- letters ----------
def letters(R):
    """three rows of wooden letters, one under the other; frame 0…2 = one, two, three rows. From the second row on one letter is another one, and it stays"""
    T = 'GATCAGT'; rows = [T, T[:4] + 'T' + T[5:], T[:4] + 'T' + T[5:]]; ok, dk = oak(R, .8, '#EAC08C'), R.paint('#3A2018', .6); og, cr = P.bumpy(R.paint(OR, .42, coat=.25), 60, .1, .003, 3), R.paint('#FFF0DE', .5); s = .30; G = []; rn = random.Random(4)
    for j, t in enumerate(rows):
        g = []
        for i, c in enumerate(t):
            x, y = (i - 3) * .372, (1 - j) * .46; tn = rn.uniform(-3.5, 3.5); new = j > 0 and i == 4; b = P.box(R, (s, s, s), (x, y, s / 2), og if new else ok, .022, turn=tn)
            q = R.text(c, (x, y, s + .0008), .235, cr if new else dk, font='/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', depth=.001); q.rotation_euler = (0, 0, math.radians(tn)); q.location.y -= .083; q2 = R.text(c, (x, y - s / 2 - .0008, s / 2 - .083), .235, cr if new else dk, font='/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', depth=.001); q2.rotation_euler.z = math.radians(tn); g += [b, q, q2]
        G.append(g)
    warm(R, .95, (0, 0, .1)); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((0, -5.4, 4.5), aim=(0, -.06, .10), lens=88); where(R, 'letters', [(-1.3, .46, .3), (-1.3, 0, .3), (-1.3, -.46, .3), (4 * .372 - 3 * .372, -.46, .3)]); return states([G[0], G[0] + G[1], G[0] + G[1] + G[2]])


# ---------- samples ----------
def tube(R, at, cap, fill=None, h=.46, r=.052):
    """a sample tube with a screw cap"""
    g = R._add('tube', None, at); gl = R.__dict__.setdefault('_gl', P.clear(R, '#EFF6F2', .03, 1.45)); o = R.lathe(P.crisp([(0, .004, 0), (.022, .008, 0), (r * .8, .035, 0), (r, .075, 0), (r, h, 0), (r - .007, h, 0), (r - .007, .078, 0), (r * .72, .042, 0), (0, .014, 0)]), [gl], seg=64); o.parent = g
    if fill: q = R.lathe([(0, .016, 0), (r * .70, .044, 0), (r - .0085, .080, 0), (r - .0085, h * .46, 0), (0, h * .46, 0)], [fill], seg=48); q.parent = g
    c = R.lathe(P.crisp([(0, h + .085, 0), (r + .006, h + .085, 0), (r + .012, h + .076, 0), (r + .012, h - .02, 0), (r + .002, h - .02, 0)]), [cap], seg=48); c.parent = g
    lb = R.lathe([(r + .0012, h * .52, 0), (r + .0012, h * .86, 0)], [R.__dict__.setdefault('_lb', R.paint('#F8F0E2', .7))], seg=48); lb.parent = g; return g


def tubes(R):
    """KIND many = a wooden rack full of samples, empty = one empty tube alone"""
    R.sc.cycles.transmission_bounces = R.sc.cycles.max_bounces = 16; cw, co = R.paint('#F4EBDC', .35, coat=.3), R.paint(OR, .35, coat=.3); am = R.paint('#E9A65A', .15, Transmission_Weight=.55, IOR=1.33); rn = random.Random(3)
    if KIND == 'many':
        ok = oak(R, .8, '#E3B27C'); NX, NY, px, py = 9, 4, .172, .215; W, D = NX * px + .09, NY * py + .05
        for z, t in ((.022, .044), (.215, .036)): P.box(R, (W, D, t), (0, 0, z), ok, .012)
        for s in (1, -1): P.box(R, (.045, D, .30), (s * (W / 2 - .0225), 0, .15), ok, .012)
        for j in range(NY):
            for i in range(NX): k = rn.random(); tube(R, ((i - (NX - 1) / 2) * px, (j - (NY - 1) / 2) * py, .046), co if (i, j) in ((6, 0), (2, 1), (4, 2), (7, 3)) else cw, am)
        R.cam((-2.6, -6.6, 2.9), aim=(0, 0, .28), lens=112)
    else:
        wal = walnut(R, .7); P.box(R, (.44, .30, .10), (0, 0, .05), wal, .02); tube(R, (0, 0, .085), R.paint('#2E1A16', .35, coat=.3), None, h=.62, r=.078); R.cam((-.9, -6.4, 1.25), aim=(0, 0, .42), lens=170)
    R.light('wooden_studio_15', power=.75, turn=60, tint='#FFF3E8'); R.soft((-3.2, -2.6, 3.4), size=2.4, power=230, color='#FFF1E0', aim=(0, 0, .2)); R.soft((3.0, 2.4, 2.2), size=1.8, power=170, color='#FFD0A8', aim=(0, 0, .3)); R.ground('#8A4A30'); R.contrast('Medium High Contrast', -.05)


# ---------- the star ----------
def peg(R, p, r, mat):
    o = R.mesh('uv_sphere', mat, segments=40, ring_count=20, radius=r); o.location = (p[0], p[1], r * .92); o.scale.z = .94; return o


def star(R):
    """frame 0 = the same little balls for everybody, 1 = one family lights up and its threads make a star"""
    rn = random.Random(11); Rr = 1.62; d = R.lathe(P.crisp([(0, 0, 0), (Rr, 0, 0), (Rr + .02, -.02, 0), (Rr + .02, -.10, 0), (Rr - .02, -.14, 0), (0, -.14, 0)], .012), [walnut(R, 1.5, '#8F6248')], seg=200); d.scale.y = 1
    cream, og, cord = P.bumpy(R.paint('#EADBC2', .55, coat=.1), 40, .1, .003, 3), P.bumpy(R.paint(OR, .40, coat=.25), 40, .1, .003, 3), P.wool(R, '#FF7A42'); C = (.06, .02); pts = [(C, .135, None)]; arms = 13
    for k in range(arms):
        a = 2 * math.pi * k / arms + rn.uniform(-.13, .13); q = (C, 0); n = rn.choice((1, 2, 2, 3)); r = .135
        for m in range(n): r += rn.uniform(.30, .42); a2 = a + rn.uniform(-.10, .10); p = (C[0] + r * math.cos(a2), C[1] + r * math.sin(a2)); pts.append((p, rn.uniform(.040, .064), q[1])); q = (p, len(pts) - 1)
    A, B = [], []
    for p, r, f in pts: A.append(peg(R, p, r if f is not None else .075, cream)); B.append(peg(R, p, r, og))
    for p, r, f in pts[1:]: q = pts[f][0]; B.append(P.line(R, [(q[0], q[1], .05), ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, .035), (p[0], p[1], .04)], .0095, cord))
    far = []
    while len(far) < 62:
        a, r = rn.uniform(0, 6.283), Rr * math.sqrt(rn.uniform(.02, .90)); p = (r * math.cos(a), r * math.sin(a))
        if all(math.hypot(p[0] - q[0][0], p[1] - q[0][1]) > .135 + q[1] for q in pts) and all(math.hypot(p[0] - q[0], p[1] - q[1]) > .15 for q in far): far.append(p); peg(R, p, rn.uniform(.034, .056), cream)
    warm(R, .95, (0, 0, 0)); R.ground(GROUND).location.z = -.14; R.contrast('Medium High Contrast', -.05); R.cam((0, -5.4, 5.6), aim=(0, -.05, -.05), lens=84); return states([A, B])


# ---------- the slice of a tree ----------
def rings(R):
    """a slice of an old tree, its years lie round each other: the middle = the oldest"""
    import numpy as np
    n = 1800; Rr = 1.34; y, x = np.mgrid[0:n, 0:n].astype('f'); x = (x / (n - 1) - .5) * 2 * 1.06; y = (y / (n - 1) - .5) * 2 * 1.06; a = np.arctan2(y, x); r = np.hypot(x, y); rn = np.random.default_rng(5); w = np.ones_like(r)
    for k, am in ((2, .020), (3, .016), (5, .008), (7, .006), (11, .003)): w += am * np.cos(k * a + rn.uniform(0, 6.28)) * np.clip(r, .15, 1)
    wob = lambda ang: sum(am * math.cos(k * ang + p) for k, am, p in WOB); WOB = []; rn = np.random.default_rng(5); w = np.ones_like(r)
    for k, am in ((2, .020), (3, .016), (5, .008), (7, .006), (11, .003)): p = rn.uniform(0, 6.28); WOB.append((k, am, p)); w += am * np.cos(k * a + p) * np.clip(r * 1.2, .15, 1)
    q = r / w; B = np.cumsum(rn.uniform(.55, 1.5, 74)); B = np.r_[0, B / B[-1]]; i = np.clip(np.searchsorted(B, q.ravel()).reshape(q.shape) - 1, 0, 73); f = np.clip((q - B[i]) / (B[i + 1] - B[i]), 0, 1)                         # f runs 0…1 inside each year: light early wood, dark late wood
    late = np.clip((f - .58) / .36, 0, 1) ** 1.6 * (1 - np.clip((f - .965) / .035, 0, 1)); tone = rn.uniform(-.06, .06, 74)[i]; gr = rn.normal(0, 1, (n // 2, n // 2)); gr = np.repeat(np.repeat(gr, 2, 0), 2, 1)[:n, :n] * .012; ray = np.sin(a * 190 + 3 * np.sin(q * 23)) * .012
    heart = np.clip(1 - (q - .10) / .62, 0, 1); c0, c1, ch, cl = (np.array(v) / 255. for v in ((226, 182, 124), (150, 92, 48), (172, 104, 58), (240, 208, 158))); base = c0 * (1 - heart[..., None] * .75) + ch * heart[..., None] * .75; base = base * (1 - np.clip((q - .90) / .08, 0, 1)[..., None] * .35) + cl * np.clip((q - .90) / .08, 0, 1)[..., None] * .35
    col = base * (1 - late[..., None] * .62) + c1 * .72 * late[..., None] * .62; col = col * (1 + tone + gr + ray)[..., None]; hgt = .55 - late * .35 + gr * 3
    for ang, l0, l1, wd in ((1.12, .05, .99, .013), (3.9, .40, .78, .005), (4.75, .52, .95, .006)):                                                  # cracks that run from the heart outwards
        d = np.abs(np.angle(np.exp(1j * (a - ang - .05 * np.sin(q * 9))))) * r; k = np.clip(1 - d / (wd * np.clip((q - l0) / (l1 - l0), 0, 1) ** .7 + 1e-5), 0, 1) * (q > l0) * (q < l1); col *= (1 - np.clip(k * 2.2, 0, 1) * .86)[..., None]; hgt -= np.clip(k * 2, 0, 1) * 1.0
    def img(name, A, space): im = bpy.data.images.new(name, n, n, float_buffer=True); im.colorspace_settings.name = space; im.pixels.foreach_set(np.concatenate([np.clip(A, 0, 1), np.ones((n, n, 1))], 2).astype('f').ravel()); im.update(); return im
    lin_ = np.where(np.clip(col, 0, 1) <= .04045, np.clip(col, 0, 1) / 12.92, ((np.clip(col, 0, 1) + .055) / 1.055) ** 2.4)
    top = R.paint('#FFFFFF', .62); t = top.node_tree; N, L = t.nodes.new, t.links.new; b = t.nodes['Principled BSDF']; i1, i2 = N('ShaderNodeTexImage'), N('ShaderNodeTexImage'); i1.image, i2.image = img('rings', lin_, 'Linear Rec.709'), img('ringh', np.repeat(hgt[..., None], 3, 2), 'Non-Color'); L(i1.outputs[0], b.inputs['Base Color']); bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = .55, .012; L(i2.outputs[0], bp.inputs['Height']); L(bp.outputs['Normal'], b.inputs['Normal'])
    bark = P.bumpy(P.bumpy(R.paint('#5A3A26', .95), 9, 1, .05, 8, (1, 1, .22)), 40, .6, .008, 5); M, K = 260, 9; V, F, W, U = [], [], [], []; T = .27
    rad = lambda ang: Rr * (1 + wob(ang))
    V.append((0, 0, 0)); U.append((.5, .5))
    for m in (.5, .97, 1): 
        for k in range(M): g = 2 * math.pi * k / M; q_ = rad(g) * m; V.append((q_ * math.cos(g), q_ * math.sin(g), 0 if m < 1 else -.006)); U.append((.5 + m * (1 + wob(g)) * math.cos(g) / 2.12, .5 + m * (1 + wob(g)) * math.sin(g) / 2.12))
    for k in range(M): F.append((0, 1 + k, 1 + (k + 1) % M)); W.append(0)
    for s in range(2):
        for k in range(M): F.append((1 + s * M + k, 1 + (s + 1) * M + k, 1 + (s + 1) * M + (k + 1) % M, 1 + s * M + (k + 1) % M)); W.append(0)
    for s in range(1, K + 1):
        for k in range(M): g = 2 * math.pi * k / M; d = .035 * noise.fractal(Vector((math.cos(g) * 9, math.sin(g) * 9, s * .35)), .9, 2.1, 4) + .028; q_ = rad(g) * 1.0 + d * (1 if 0 < s < K else .4); V.append((q_ * math.cos(g), q_ * math.sin(g), -.006 - T * s / K)); U.append((0, 0))
    for s in range(K):
        for k in range(M): a_ = 1 + (2 + s) * M; F.append((a_ + k, a_ + M + k, a_ + M + (k + 1) % M, a_ + (k + 1) % M)); W.append(1)
    R.grid('slice', V, F, uv=U, mat=[top, bark], which=W)
    og, wh, bl = P.bumpy(R.paint(OR, .40, coat=.3), 40, .1, .003, 3), R.paint('#F4EADB', .4, coat=.3), R.paint('#2F5E8C', .4, coat=.3); ps = [((.035, -.020), og), ((.665 * Rr * math.cos(-.62), .665 * Rr * math.sin(-.62)), bl), ((.985 * Rr * math.cos(-.62), .985 * Rr * math.sin(-.62)), wh)]; st = R.paint('#D8D8DC', .22, metal=1)
    for (x_, y_), m in ps: q = R.lathe([(0, -.05, 0), (.010, -.05, 0), (.010, .25, 0), (0, .25, 0)], [st], seg=20); q.location = (x_, y_, 0); o = R.mesh('uv_sphere', m, segments=40, ring_count=20, radius=.060); o.location = (x_, y_, .29)
    warm(R, .95, (0, 0, 0)); R.ground(GROUND).location.z = -T; R.contrast('Medium High Contrast', -.05); R.cam((0, -5.6, 4.7), aim=(0, -.04, -.04), lens=78); where(R, 'rings', [(*p, .29) for p, _ in ps])


# ---------- maps ----------
def geo(): return json.load(open(os.path.join(GEO, 'asia.json')))


def cord(R, L, f, r, mat, up=.012, closed=False):
    """a cord that lies on the land along points in km"""
    V = []
    for p, q in zip(L, L[1:] + ([L[0]] if closed else [])):
        n = max(1, int(math.dist(p, q) / 40))
        for k in range(n): x, y = p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n; V.append([*f(x, y)])
    if not closed: V.append([*f(*L[-1])])
    z = [v[2] for v in V]; n = len(V)
    for i in range(n): V[i][2] = max(z[max(0, i - 2):i + 3]) + up
    return P.line(R, [tuple(v) for v in V], r, mat, closed=closed)


def pin(R, p, h=.24, r=.040, mat=None, st=None):
    q = R.lathe([(0, -.03, 0), (.0075, -.03, 0), (.0075, h, 0), (0, h, 0)], [st or R.paint('#D8D8DC', .22, metal=1)], seg=20); q.location = p; o = R.mesh('uv_sphere', mat or P.bumpy(R.paint(OR, .40, coat=.3), 40, .1, .003, 3), segments=40, ring_count=20, radius=r); o.location = (p[0], p[1], p[2] + h); return o


def slab(w, h, r, n=14): return [(cx + r * math.cos(math.radians(a0 + 90 * i / n)), cy + r * math.sin(math.radians(a0 + 90 * i / n))) for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)) for i in range(n + 1)]


def sunny(R, s=1):
    R.light('wooden_studio_15', power=.55, turn=60, tint='#FFF3E8'); R.sun(turn=-62, height=36, power=3.6, color='#FFE6CC', soft=1.6); R.soft((-3.4, -4, 4), size=3, power=120, color='#FFF1E0', aim=(0, 0, 0), shine=False); R.ground(GROUND); R.contrast('Medium High Contrast', -.05)


def asia(R):
    """KIND range = from the Pacific to the Caspian Sea, emp = the empire, about 1294"""
    import numpy as np
    A = geo(); E = np.array(A['empire']); W, H = 9600, 5500; k = 3.5 / 10197; emp = KIND == 'emp'

    def inside(X, Y):
        ins = np.zeros(X.shape, bool)
        for (x0, y0), (x1, y1) in zip(E, np.roll(E, -1, 0)): c = (y0 > Y) != (y1 > Y); ins ^= c & (X < (x1 - x0) * (Y - y0) / (y1 - y0 + 1e-9) + x0)
        return ins

    def paint(z, sl, X, Y):
        c = np.stack([np.interp(z, (0, 300, 1500, 3500, 5200, 6500), v) for v in ((222, 212, 196, 168, 236, 255), (200, 184, 158, 130, 226, 250), (162, 142, 112, 96, 214, 244))], -1) / 255.
        if emp: m = inside(X, Y)[..., None] * .80; g = c.mean(-1, keepdims=True); c = c * (1 - m) + m * np.array([.97, .40, .19]) * (.55 + .72 * g)
        return c
    R.cam((0, -5.2, 5.0), aim=(0, -.05, .06), lens=67)
    o, f = P.relief(R, os.path.join(GEO, 'asia.npz'), 3.5, lift=46, lo=0, hi=6500, cut=[[slab(W, H, 520)]], base=.07, paint=paint, water='#1F5068', side='#6A3A26')
    if KIND != '0':
        og = P.wool(R, '#FF6A32')
        if emp: cord(R, [tuple(p) for p in E], f, .012, P.wool(R, '#FFE3C4'), closed=True, up=.008)
        else:
            a, b = (Vector(f(*A['places'][n])) for n in ('pacific', 'caspian')); tops = []
            for p in (a, b): pin(R, p, .26, .050); tops.append(p + Vector((0, 0, .26)))
            P.line(R, [tuple(tops[0].lerp(tops[1], i / 60) + Vector((0, 0, .30 * 4 * (i / 60) * (1 - i / 60)))) for i in range(61)], .011, og); where(R, 'asia', [tops[0], tops[1], tops[0].lerp(tops[1], .5) + Vector((0, 0, .30))])
    sunny(R)


def europe(R):
    """one man of a thousand years ago and his threads to everybody"""
    import numpy as np
    paint = lambda z, sl, X, Y: np.stack([np.interp(z, (0, 200, 900, 2000, 3200), v) for v in ((222, 210, 190, 170, 250), (200, 182, 150, 134, 246), (162, 140, 108, 100, 240))], -1) / 255.
    o, f = P.relief(R, os.path.join(GEO, 'europe.npz'), 3.1, lift=26, lo=0, hi=3200, cut=[[slab(4150, 3700, 260)]], base=.07, paint=paint, water='#1F5068', side='#6A3A26'); pr = ll((13., 51.)); og, cr, st, wl = P.bumpy(R.paint(OR, .40, coat=.3), 40, .1, .003, 3), R.paint('#FFF0DC', .4, coat=.3), R.paint('#D8D8DC', .22, metal=1), P.wool(R, '#FF6A32')
    c = Vector(f(*pr(12.5, 48.2))); pin(R, c, .50, .085, og, st); top = c + Vector((0, 0, .50))
    for lo, la in ((-8, 53), (-2, 53), (-4, 57), (2.3, 48.8), (-3.7, 40.4), (-8.6, 39.5), (-5.5, 37.6), (2.5, 42.3), (9.2, 45.4), (12.5, 42), (16.5, 40.8), (14.5, 37.6), (21.7, 38.6), (23.5, 42.7), (26, 44.5), (19, 47.5), (21, 52.2), (16.5, 50), (24.5, 56.5), (30.4, 50.4), (34, 46.9), (25.5, 62), (16, 59.5), (10.5, 61), (9.5, 55.8), (10, 52.4), (4.9, 52)):
        p = Vector(f(*pr(lo, la))); pin(R, p, .09, .030, cr, st); e = p + Vector((0, 0, .09)); d = (e - top).length; P.line(R, [tuple(top.lerp(e, i / 24) + Vector((0, 0, .16 * d * 4 * (i / 24) * (1 - i / 24)))) for i in range(25)], .0075, wl)
    sunny(R); R.cam((0, -5.0, 4.6), aim=(0, -.02, .12), lens=66); where(R, 'europe', [top])


def ll(mid):
    """lon, lat -> km round mid (the same equal-area projection as engine/relief.py)"""
    a, b = math.radians(mid[0]), math.radians(mid[1])
    def f(lo, la): lo, la = math.radians(lo) - a, math.radians(la); k = math.sqrt(2 / (1 + math.sin(b) * math.sin(la) + math.cos(b) * math.cos(la) * math.cos(lo))) * 6371.007; return k * math.cos(la) * math.sin(lo), k * (math.cos(b) * math.sin(la) - math.sin(b) * math.cos(la) * math.cos(lo))
    return f


def khentii(R):
    """the mountains round Burkhan Khaldun and a question mark"""
    import numpy as np
    def paint(z, sl, X, Y):
        gy, gx = np.gradient(z, 90.); n = np.random.default_rng(3).normal(0, 1, z.shape); c = np.stack([np.interp(z, (1450, 1700, 1950, 2200, 2450), v) for v in ((196, 176, 150, 150, 214), (168, 150, 130, 138, 206), (104, 92, 88, 120, 198))], -1) / 255.
        wood = np.clip((gy * 2.4 + .10 + .05 * n), 0, 1) * np.clip((2050 - z) / 200, 0, 1) * np.clip((z - 1480) / 90, 0, 1); c = c * (1 - .82 * wood[..., None]) + np.array([.24, .31, .21]) * .82 * wood[..., None]; snow = np.clip((z - 2120 + 260 * (gy + .15 * n)) / 130, 0, 1)[..., None]; return c * (1 - snow) + np.array([.97, .97, .99]) * snow
    o, f = P.relief(R, os.path.join(GEO, 'khentii.npz'), 3.3, lift=2.3, cut=[[slab(44.5, 28.5, 3)]], base=.16, paint=paint, side='#6A4228'); d = np.load(os.path.join(GEO, 'khentii.npz')); z = d['z'].astype('f'); ny, nx = z.shape; c = z[ny // 2 - 60:ny // 2 + 60, nx // 2 - 60:nx // 2 + 60]; j, i = np.unravel_index(c.argmax(), c.shape); X, Y = (i - 60) * .09, (j - 60) * .09; og = P.bumpy(R.paint(OR, .40, coat=.3), 40, .1, .003, 3); print('peak', float(c.max()), X, Y)
    for (x, y), s in (((X, Y), .92), ((-15.5, -6.0), .46), ((13.5, 7.5), .46), ((14.5, -8.0), .46)):
        p = f(x, y); q = R.text('?', (p[0], p[1], p[2] - .01), s, og, font='/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', depth=.055 * s); q.data.bevel_depth, q.data.bevel_resolution = .016 * s, 4; q.rotation_euler.z = math.radians(-8)
    R.light('plains_sunset', power=.55, turn=205, tint='#EFEAF0'); R.sun(turn=-68, height=27, power=4.6, color='#FFE0BE', soft=1.6); R.soft((1.2, -4.6, 2.6), size=3, power=70, color='#FFE2C8', aim=(0, 0, 0), shine=False); R.ground(GROUND); R.contrast('Medium High Contrast', -.02); R.cam((-.7, -5.6, 3.1), aim=(0, -.02, .26), lens=56)


# ---------- reading the letters ----------
def read(R):
    """a long strip of letters under the magnifying glass"""
    rn = random.Random(9); mono = '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf'; mono = mono if os.path.exists(mono) else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'; pa = P.bumpy(R.paint('#F3E6CF', .8), 60, .2, .003, 5); ink, og = R.paint('#3A241C', .7), R.paint('#E9451B', .5); C, Rw = 26, 11; m1, m2 = (R.text(t, (0, 0, 0), 1, ink, font=mono, depth=0, center=False) for t in ('GG', 'GGG')); bpy.context.view_layer.update(); adv = m2.dimensions.x - m1.dimensions.x; [bpy.data.objects.remove(o, do_unlink=True) for o in (m1, m2)]; dx = .092; s = dx / adv; dy = dx * 1.95; W, H = C * dx + .34, Rw * dy + .30
    n = 40; V, F = [], []
    for j in range(2):
        for i in range(n + 1): u = i / n * 2 - 1; V.append((u * W / 2, (j - .5) * H, .004 + .16 * max(0, abs(u) - .92) ** 2 * 60))                                                                              # the sheet curls up a little at both ends
    for i in range(n): F.append((i, i + 1, n + 2 + i, n + 1 + i))
    o = R.grid('sheet', V, F, mat=[pa]); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .004
    hit = (15, 4); rows = [''.join(rn.choice('GATC') for _ in range(C)) for _ in range(Rw)]; gx = lambda i: (i - (C - 1) / 2) * dx; gy = lambda j: ((Rw - 1) / 2 - j) * dy
    for j, t in enumerate(rows):
        t = ''.join(' ' if (i, j) == hit else c for i, c in enumerate(t)); q = R.text(t.replace(' ', ' '), (gx(0) - dx / 2, gy(j) - dx * .60, .0052), s, ink, font=mono, depth=.0003, center=False); q.rotation_euler.x = 0
    q = R.text('T', (gx(hit[0]) - dx / 2, gy(hit[1]) - dx * .60, .0054), s, og, font=mono, depth=.0003, center=False); q.rotation_euler.x = 0
    R.sc.cycles.transmission_bounces = R.sc.cycles.max_bounces = 16; g = R._add('glass', None); r, C_ = .46, 1.05; sag = lambda q: math.sqrt(C_ * C_ - q * q) - math.sqrt(C_ * C_ - r * r); wal, br = walnut(R), brass(R)
    q = R.lathe([(r * i / 24, -sag(r * i / 24), 0) for i in range(25)] + [(r * i / 24, sag(r * i / 24), 0) for i in range(24, -1, -1)], [P.clear(R, '#FFFFFF', 0, 1.46)], seg=160); q.parent = g
    P.line(R, [((r + .016) * math.cos(a), (r + .016) * math.sin(a), 0) for a in [2 * math.pi * i / 120 for i in range(120)]], .034, br, closed=True).parent = g
    h = R.lathe(P.crisp([(0, 0, 0), (.040, 0, 0), (.052, .03, 0), (.046, .12, 0), (.060, .46, 0), (.052, .64, 0), (.030, .68, 0), (0, .68, 0)]), [wal]); nk = R.lathe(P.crisp([(0, 0, 0), (.032, 0, 0), (.032, .10, 0), (0, .10, 0)]), [br])
    for o, z in ((h, -.56), (nk, -.47)): o.rotation_euler.x = math.pi / 2; o.location = (0, z, 0); o.parent = g
    g.location = (gx(hit[0]) + .005, gy(hit[1]) - .275, .36); g.rotation_euler = (math.radians(5), 0, math.radians(38)); R.cam((0, -4.3, 5.7), aim=(.02, -.06, .05), lens=85)
    warm(R, .9, (0, 0, 0)); R.ground(GROUND); R.contrast('Medium High Contrast', -.05)


# ---------- on the steppe ----------
def ep(name):
    """the scene file of another film, for its helpers"""
    import importlib.util as u
    q = u.spec_from_file_location(name.replace('-', '_'), os.path.join(HERE, '..', name, 'real.py')); m = u.module_from_spec(q); q.loader.exec_module(m); return m


def herd(R):
    """KIND sheep = an ordinary family of long ago, horses = the khan's horse herder"""
    L = ep('L048-gazar-hudlult'); sheep = KIND != 'horses'; gx, gy = -.80, .38; feet = []
    if sheep:
        ppl = [((.10, -.34), .56, -74, 0), ((-.22, -.16), .53, -62, 2)]; an = [('sheep', .55, -.62, .42, 200), ('sheep', .98, -.34, .40, -30), ('lamb', .46, -.24, .30, 160), ('sheep', .72, .05, .40, 30), ('sheep', 1.22, .02, .40, 190), ('goat', 1.00, .42, .38, 10), ('sheep', .34, .40, .38, 170)]
    else:
        ppl = [((-.98, -.42), .84, -62, 1)]; an = [('horse', .02, -.30, .84, -24), ('horse', .74, .18, .82, 196), ('horse', -.34, .50, .80, 12), ('horse', 1.06, -.46, .76, -150)]
    hill = L.turf(R, 1.72, .30, seed=6, n=8000, keep=lambda x, y: (not sheep or math.hypot(x - gx, y - gy) > .66) and all(math.hypot(x - p[0][0], y - p[0][1]) > .07 for p in ppl), flat=.70)
    if sheep: P.ger(R, at=(gx, gy, hill(gx, gy) - .01), size=1.18, turn=14)
    for (x, y), s, t, k in ppl: one(R, k, at=(x, y), size=s, turn=t).location.z = hill(x, y)
    C = {'sheep': (('#F0E6D4', '#4A3A30'), ('#E8DCC6', '#2E221C'), ('#D9C9AE', '#3A2B22')), 'lamb': (('#F4ECDD', '#5A463A'),), 'goat': (('#C9B79C', '#6B5A4C'),), 'horse': (('#E6DAC8', '#6B5A4C'), ('#8C5636', '#2A1A14'), ('#C99C64', '#3A261C'), ('#5A3A2A', '#1E1410'))}
    for i, (k, x, y, s, t) in enumerate(an): c = C[k][i % len(C[k])]; P.beast(R, k, at=(x, y), size=s, turn=t, coat=c[0], dark=c[1], fine=.6, graze=(.75 if i % 2 else 0) if k != 'lamb' else 0).location.z = hill(x, y)
    if not sheep:                                                          # the long pole with the loop
        (x, y), sz = ppl[0][0], ppl[0][1]; z = hill(x, y); h = Vector((x + .165 * sz, y - .085 * sz, z + .385 * sz)); d = Vector((.62, .10, .90)).normalized(); w = R.paint('#B98A55', .6); tip = h + d * 1.18; P.line(R, [tuple(h - d * .36), tuple(h), tuple(h + d * .6), tuple(tip)], .0095, w); hang = tip + d * -.16
        loop = [tuple(tip.lerp(hang, u) + Vector((.30 * math.sin(math.pi * u) ** .8, -.02, -.24 * math.sin(math.pi * u * .9)))) for u in [k / 30 for k in range(31)]]; P.line(R, loop, .0055, R.paint('#E8D2AE', .8))
    L.outdoor(R); R.ground(GROUND).location.z = -.30; R.cam((0, -7.2, 2.7), aim=(0, -.02, .16), lens=71)


def brick(R, c1='#BE7449', c2='#A9613C', mortar='#8E6A52', rows=30):
    """bricks along the uv of a wall (uv in units)"""
    m = R.paint('#FFFFFF', .92); t = m.node_tree; N, L = t.nodes.new, t.links.new; b = t.nodes['Principled BSDF']; u, k = N('ShaderNodeTexCoord'), N('ShaderNodeTexBrick'); L(u.outputs['UV'], k.inputs['Vector']); k.inputs['Scale'].default_value = rows / 4.; k.inputs['Color1'].default_value, k.inputs['Color2'].default_value, k.inputs['Mortar'].default_value = P.lin(c1), P.lin(c2), P.lin(mortar); k.inputs['Mortar Size'].default_value = .016; k.inputs['Mortar Smooth'].default_value = .3; L(k.outputs['Color'], b.inputs['Base Color']); bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = .6, .008; bp.invert = True; L(k.outputs['Fac'], bp.inputs['Height']); L(bp.outputs['Normal'], b.inputs['Normal']); return m



def tiles(R):
    """glazed turquoise tiles round an upright axis"""
    m = R.paint('#1F93A6', .18, coat=.8); t = m.node_tree; N, L = t.nodes.new, t.links.new; b = t.nodes['Principled BSDF']; u, sp, at, cb, k = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeMath'), N('ShaderNodeCombineXYZ'), N('ShaderNodeTexBrick'); at.operation = 'ARCTAN2'; L(u.outputs['Object'], sp.inputs[0]); L(sp.outputs['Y'], at.inputs[0]); L(sp.outputs['X'], at.inputs[1]); mu = N('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = .42; L(at.outputs[0], mu.inputs[0]); L(mu.outputs[0], cb.inputs[0]); L(sp.outputs['Z'], cb.inputs[1]); L(cb.outputs[0], k.inputs['Vector'])
    k.offset = 0; k.inputs['Scale'].default_value = 1; k.inputs['Brick Width'].default_value = k.inputs['Row Height'].default_value = .075; k.inputs['Mortar Size'].default_value = .0035; k.inputs['Mortar Smooth'].default_value = .2; k.inputs['Color1'].default_value, k.inputs['Color2'].default_value, k.inputs['Mortar'].default_value = P.lin('#1C8EA3'), P.lin('#38B3BF'), P.lin('#0E4A58'); L(k.outputs['Color'], b.inputs['Base Color']); bp = N('ShaderNodeBump'); bp.invert = True; bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = .7, .006; L(k.outputs['Fac'], bp.inputs['Height']); L(bp.outputs['Normal'], b.inputs['Normal']); return m


def tomb(R, at, size, turn, z=0):
    """a small brick mausoleum with a high gate and a blue dome"""
    B = R.__dict__.setdefault('_brick', brick(R)); g = R._add('tomb', None, (at[0], at[1], z)); g.scale = (size,) * 3; g.rotation_euler.z = math.radians(turn); L = []

    def wall(P4):                                                          # four corners, anticlockwise from outside
        a, b, c, d = (Vector(p) for p in P4); w, h = (b - a).length, (d - a).length; L.append(R.grid('w', P4, [(0, 1, 2, 3)], uv=[(0, 0), (w, 0), (w, h), (0, h)], mat=[B], smooth=False))

    def block(x0, x1, y0, y1, h, z0=0, front=True):
        c = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
        for i in range(0 if front else 1, 4): (a, b), (c_, d) = c[i], c[(i + 1) % 4]; wall([(a, b, z0), (c_, d, z0), (c_, d, h), (a, b, h)])
        wall([(x0, y0, h), (x1, y0, h), (x1, y1, h), (x0, y1, h)])
    block(-.50, .50, -.40, .60, .66); w, H, aw, ah = .40, 1.02, .215, .50; arch = [(-aw, 0)] + [(-aw + (aw + .03) * (1 - math.cos(t)) - 0, ah + .30 * math.sin(t)) for t in [math.pi / 2 * i / 12 for i in range(12)]]; arch = [(min(x, 0), y) for x, y in arch] + [(0, ah + .30)]; arch += [(-x, y) for x, y in reversed(arch[:-1])]
    V = [(-w, -.66, 0), (-w, -.66, H), (w, -.66, H), (w, -.66, 0)] + [(x, -.66, y) for x, y in reversed(arch)]; n = len(arch); F = []; top = [V[4 + i] for i in range(n)]
    me = [(-w, 0), (-w, H)] + [(0, H)]; half = lambda s: [(s * x, y) for x, y in ([(w, 0), (w, H), (0, H)] + [(-p, q) for p, q in arch[:len(arch) // 2 + 1]][::-1])]
    for s in (1, -1):                                                      # the two halves of the front, with the arched opening between them
        pts = half(s); pts = pts if s > 0 else pts[::-1]; pts = pts if s < 0 else pts; L.append(R.grid('f', [(x, -.66, y) for x, y in pts], [tuple(range(len(pts)))], uv=[(x, y) for x, y in pts], mat=[B], smooth=False))
    for i in range(n - 1): (a, b), (c, d) = arch[i], arch[i + 1]; L.append(R.grid('i', [(a, -.66, b), (c, -.66, d), (c, -.44, d), (a, -.44, b)], [(0, 1, 2, 3)], uv=[(b, 0), (d, 0), (d, .22), (b, .22)], mat=[B], smooth=False))
    L.append(R.grid('dark', [(x, -.44, y) for x, y in arch], [tuple(range(n))], mat=[R.paint('#2A1712', .9)], smooth=False)); block(-w, w, -.66, -.38, H, 0, False)
    tq = R.__dict__.setdefault('_tq', tiles(R)); band = P.box(R, (.60, .012, .055), (0, -.664, .90), tq, .004); L.append(band)
    prof = [(.37, .655, 0), (.37, .76, 0), (.355, .765, 0)] + [(.335 * math.cos(t) ** .82 * (1 + .10 * math.sin(2 * t)), .765 + .43 * math.sin(t), 0) for t in [math.pi / 2 * i / 26 for i in range(26)]] + [(.018, 1.20, 0), (.026, 1.225, 0), (.010, 1.25, 0), (.018, 1.27, 0), (0, 1.31, 0)]; d = R.lathe(prof[::-1], [tq], seg=96); d.location = (0, .10, 0); L.append(d)
    for o in L: o.parent = g
    return g


def tombs(R):
    """three mausoleums, three cords, one father"""
    L = ep('L048-gazar-hudlult'); T = [(-.92, .10, .66, 16), (.02, .40, .72, 0), (.96, .08, .66, -16)]; hub = (.02, -.74); y_ = P.bumpy(R.paint('#EFB23E', .40, coat=.3), 40, .1, .003, 3)
    hill = L.turf(R, 1.78, .30, seed=9, n=8000, keep=lambda x, y: all(max(abs(x - t[0]), abs(y - t[1])) > t[2] * .66 for t in T) and math.hypot(x - hub[0], y - hub[1]) > .12 and abs(x - hub[0]) > .03, flat=.66, hgt=(.02, .05))
    o = R.mesh('uv_sphere', y_, segments=48, ring_count=24, radius=.105); o.location = (*hub, hill(*hub) + .095); c = P.wool(R, '#F2B84A')
    for x, y, s, t in T:
        z = hill(x, y); tomb(R, (x, y), s, t, z - .01); a = math.radians(t); q = (x + .70 * s * math.sin(a), y - .70 * s * math.cos(a)); pts = []
        for i in range(31): u = i / 30; X = q[0] + (hub[0] - q[0]) * u; Y = q[1] + (hub[1] - q[1]) * u - .10 * math.sin(math.pi * u) * (1 if x else 0); pts.append((X, Y, hill(X, Y) + .030 + .05 * u))
        P.line(R, pts, .015, c)
    L.outdoor(R); R.ground(GROUND).location.z = -.30; R.cam((0, -7.2, 2.9), aim=(0, -.06, .22), lens=69)


# ---------- books and boards ----------
def sudar(R):
    """the old chronicle: loose long leaves between two boards, held by two bands"""
    g = R._add('book', None); rn = random.Random(3); Lx, W = 1.84, .60; wal = walnut(R, .9, '#9C6A50'); pap = [P.bumpy(R.paint(c, .85), 50, .2, .002, 4) for c in ('#F0E2C6', '#E8D6B4', '#F4E9D2')]; br = brass(R, '#C59A4C'); t, n = .0062, 44; z = .062; L = [P.box(R, (Lx + .07, W + .06, .055), (0, 0, .030), wal, .018)]
    for i in range(n): L.append(P.box(R, (Lx - .02 + rn.uniform(-.012, .012), W - .02 + rn.uniform(-.010, .010), t * .86), (rn.uniform(-.007, .007), rn.uniform(-.006, .006), z + t * (i + .5)), rn.choice(pap), .0012, turn=rn.uniform(-.25, .25)))
    top = z + t * n; L.append(P.box(R, (Lx + .07, W + .06, .060), (0, 0, top + .031), wal, .020)); zt = top + .061
    for s in (1, -1):
        L += [P.box(R, (Lx - .20, .010, .010), (0, s * (W / 2 - .07), zt), br, .003), P.box(R, (.010, W - .13, .010), (s * (Lx / 2 - .095), 0, zt), br, .003)]
    for o_ in ('АЛТАН ТОВЧ',): q = R.text(o_, (0, -.060, zt + .002), .185, R.paint('#F0C978', .45, metal=.25, Emission_Color=P.lin('#F0C978'), Emission_Strength=.10), font='/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf', depth=.005); q.rotation_euler.x = 0; L.append(q)
    cl = P.bumpy(R.paint('#D9551F', .55, Sheen_Weight=.5), 120, .3, .002, 3)
    for x in (-.66, .66):
        b = .10; L += [P.box(R, (b, W + .10, .010), (x, 0, zt + .008), cl, .004), P.box(R, (b, .010, zt + .006), (x, -W / 2 - .045, zt / 2 + .004), cl, .004), P.box(R, (b, .010, zt + .006), (x, W / 2 + .045, zt / 2 + .004), cl, .004)]
    V = [((i / 90 - .5) * 2.42, (j / 60 - .5) * 1.34, .022 + .018 * noise.fractal(Vector((i * .05, j * .05, 2)), .9, 2.1, 3) * (1 if max(abs(i / 90 - .5) * 2.42 / .96, abs(j / 60 - .5) * 1.34 / .34) > 1 else .0) + .010 * max(0, math.sin((i + j * .6) * .42)) * (1 if max(abs(i / 90 - .5) * 2.42 / 1.02, abs(j / 60 - .5) * 1.34 / .40) > 1 else 0)) for j in range(61) for i in range(91)]
    si = P.bumpy(R.paint('#E0A23A', .34, Sheen_Weight=.6, Anisotropic=.5), 160, .15, .0015, 2); o = R.grid('silk', V, [(j * 91 + i, j * 91 + i + 1, (j + 1) * 91 + i + 1, (j + 1) * 91 + i) for j in range(60) for i in range(90)], mat=[si]); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .006; L.append(o)
    for o in L: o.parent = g
    g.rotation_euler.z = math.radians(-13); warm(R, .95, (0, 0, .1)); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((-.03, -5.6, 3.9), aim=(-.03, -.02, .10), lens=82)


def two(R):
    """frame 0 = the line that is written in the books (blue), 1 = and the star of the sixteen million (orange): they are two different lines"""
    wal = walnut(R, 1.5, '#8F6248'); ol = slab(3.7, 2.16, .22); P.piece(R, [[ol]], 1, .12, wal, .02, (0, 0, -.12)); bl, og = P.bumpy(R.paint('#3F83C4', .38, coat=.3), 40, .1, .003, 3), P.bumpy(R.paint(OR, .40, coat=.3), 40, .1, .003, 3); cb, co = P.wool(R, '#5A9AD6'), P.wool(R, '#FF7A42'); A, B = [], []
    th = lambda p, q, c, r=.0105: P.line(R, [(p[0], p[1], .05), ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, .036), (q[0], q[1], .04)], r, c); T = (-.92, .70); mid = [(-1.36, .10), (-.92, .06), (-.48, .10)]; low = [(-1.62 + .2333 * i, -.66 + .03 * math.cos(i * 2.1)) for i in range(7)]
    A += [peg(R, T, .135, bl)] + [peg(R, p, .075, bl) for p in mid] + [peg(R, p, .075, bl) for p in low] + [th(T, p, cb) for p in mid] + [th(mid[min(2, i * 3 // 7)], p, cb) for i, p in enumerate(low)]
    rn = random.Random(5); C = (.93, .0); B.append(peg(R, C, .125, og)); arms = 12
    for k in range(arms):
        a = 2 * math.pi * k / arms + rn.uniform(-.12, .12); q, r = C, .125
        for m in range(rn.choice((1, 2, 2))): r += rn.uniform(.30, .38); p = (C[0] + r * math.cos(a), C[1] + r * .96 * math.sin(a)); B += [peg(R, p, rn.uniform(.042, .060), og), th(q, p, co, .009)]; q = p
    warm(R, .95, (0, 0, 0)); R.ground(GROUND).location.z = -.12; R.contrast('Medium High Contrast', -.05); R.cam((0, -5.4, 5.6), aim=(0, -.07, -.04), lens=63); where(R, 'two', [(*T, .1), (*C, .1)]); return states([A, A + B])


def doubt(R):
    """three lines lead towards him, which one is his?"""
    w = .98; o, h = photo(R, 'chinggis.jpg', w, (0, 0, 0)); g, t = frame(R, w, h, at=(0, .62, 0)); o.parent = g; o.location = (0, -.004, t + h / 2); f = '/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'; cream = P.bumpy(R.paint('#FFF0DC', .4, coat=.3), 40, .1, .003, 3)
    for (x, y), c, cc in (((-1.42, -.80), OR, '#FF7A42'), ((0, -1.34), '#3F83C4', '#5A9AD6'), ((1.42, -.80), '#EFB23E', '#F2B84A')):
        b = R.mesh('uv_sphere', P.bumpy(R.paint(c, .40, coat=.3), 40, .1, .003, 3), segments=48, ring_count=24, radius=.155); b.location = (x, y, .15); e = Vector((x * .46, -.46 if x else -.62, 0)); a = Vector((x, y, 0)); pts = []
        for i in range(41): u = i / 40; v = a.lerp(e, u); n = Vector((-(e - a).y, (e - a).x, 0)).normalized() * .055 * math.sin(u * 8.5) * math.sin(math.pi * u); pts.append((v.x + n.x, v.y + n.y, .024 + .10 * max(0, 1 - u * 7)))
        P.line(R, pts, .021, P.wool(R, cc)); d = (e - a).normalized(); q = R.text('?', (e.x + d.x * .15, e.y + d.y * .15, -.01), .36, cream, font=f, depth=.026); q.data.bevel_depth, q.data.bevel_resolution = .009, 4
    R.light('wooden_studio_15', power=.60, turn=60, tint='#FFF3E8'); R.soft((-3.4, -3.4, 3.6), size=2.2, power=330, color='#FFF1E0', aim=(0, -.2, .4)); R.soft((3.0, 1.6, 2.6), size=1.4, power=170, color='#FFB98A', aim=(0, 0, .5)); R.ground(GROUND); R.contrast('Medium High Contrast', -.06); R.cam((0, -7.2, 3.9), aim=(0, -.08, .42), lens=80)


# ---------- mothers, and everybody before you ----------
def parents(R):
    """KIND grey = the mother and the daughter are not counted, all = everybody counts"""
    G = dict(top='#8D7F76', pants='#7A6E66', hair='#5E544E', shoes='#8D7F76', skin='#A89A90'); grey = KIND == 'grey'
    P.figure(R, 'stand', at=(-1.12, .02), size=1.16, turn=-76, top='#3D5A78', pants='#3B2F2A', hair='#2A1A14', shoes='#2A1A14'); P.figure(R, 'stand', at=(-.38, .02), size=1.06, turn=-84, long=True, **(G if grey else dict(top=OR, pants='#5A3428', hair='#3A2018', shoes='#F0E4D2')))
    P.figure(R, 'stand', at=(.34, -.06), size=.66, turn=-94, top='#5B8A6A', pants='#3A4766', hair='#2A1A14', shoes='#F0E4D2'); P.figure(R, 'stand', at=(.94, -.04), size=.72, turn=-100, long=True, **(G if grey else dict(top='#F2B84A', pants='#7A3A4E', hair='#3A2018', shoes='#F0E4D2')))
    warm(R); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((0, -7.6, 1.75), aim=(-.06, 0, .54), lens=86)


def pyramid(R):
    """KIND r0…r4 = you, 2 parents, 4 grandparents, 8, 16 (each row alone with its own shadow), all = together"""
    sp = (0, .86, .78, .62, .47); yy = (-1.1, -.12, .92, 2.02, 3.18); C = [('#3D5A78', '#C9472B'), ('#8F7558', '#5B8A6A'), ('#CDB898', '#B4623C'), ('#5E6B73', '#E6B24E')]
    for r in range(5):
        if KIND not in ('all', f'r{r}'): continue
        n = 2 ** r
        for i in range(n):
            x, y = (i - (n - 1) / 2) * sp[r], yy[r]; tn = -90 + (4 if i % 2 else -4)
            if r == 0: P.figure(R, 'stand', at=(0, y), size=1.0, turn=-90, **ME)
            elif r == 1: P.figure(R, 'stand', at=(x, y), size=1.02 - .06 * (i % 2), turn=tn, long=bool(i % 2), top=C[0][i % 2], pants='#3B2F2A', hair='#2A1A14', shoes='#F0E4D2')
            elif r == 2: P.figure(R, 'stand', at=(x, y), size=1.0 - .05 * (i % 2), turn=tn, long=bool(i % 2), top=C[1][i % 2], pants='#4A4038', hair='#8A8078', shoes='#3B2418')
            else: k = (i % 2); P.person(R, at=(x, y), size=1.04 - .06 * k, turn=tn, deel=C[r - 1][k], sash=('#E2CFAE', '#7A4E38')[k], fur=('#3B2418', '#8A6A50')[k], fine=.6)
    R.light('wooden_studio_15', power=.70, turn=60, tint='#FFF3E8'); R.soft((-6, -4.5, 6.5), size=3.6, power=1150, color='#FFF1E0', aim=(0, .8, 0)); R.soft((6, 6, 4.5), size=3, power=700, color='#FFB98A', aim=(0, 1, 0)); R.ground(GROUND, 60); R.contrast('Medium High Contrast', -.05); R.cam((0, -10.4, 5.6), aim=(0, .92, .36), lens=66); where(R, 'pyramid', [((i * 2 - 1) * ((2 ** r - 1) / 2 * sp[r] + .3) if r else .4, yy[r], .5) for r in range(5) for i in (0, 1)])


def spiral(R):
    """thirty generations on a round piece of steppe: from the one in the middle out to you"""
    L = ep('L048-gazar-hudlult'); n = 30; a0, turns, r0, r1 = .9, 2.55, .0, 1.50; at = lambda u: (lambda r, g: (r * math.cos(g), r * math.sin(g)))(r0 + (r1 - r0) * u ** .62, a0 - 2 * math.pi * turns * u ** .72); D = [(0, 0)]; U = [i / 600 for i in range(601)]; Q = [at(u) for u in U]
    for a, b in zip(Q, Q[1:]): D.append((D[-1][0] + math.dist(a, b), 0))
    tot = D[-1][0]; spots = [Q[min(range(601), key=lambda i: abs(D[i][0] - tot * k / (n - 1)))] for k in range(n)]; hill = L.turf(R, 1.78, .30, seed=11, n=7000, keep=lambda x, y: min(math.hypot(x - p[0], y - p[1]) for p in Q[::6]) > .065, flat=.94, hgt=(.018, .042)); og = P.wool(R, '#FF6A32')
    P.line(R, [(x, y, hill(x, y) + .012) for x, y in Q[::3]], .012, og); S = .36
    for k, (x, y) in enumerate(spots):
        z = hill(x, y); tn = -90 + (x * 16)
        if k == n - 1: P.figure(R, 'stand', at=(x, y), size=S * 1.22, turn=tn, **ME).location.z = z
        elif k >= n - 3: P.figure(R, 'stand', at=(x, y), size=S * 1.1, turn=tn, top=('#F0E4D2', '#3D5A78')[k % 2], pants='#3B2F2A', hair='#2A1A14', shoes='#2A1A14').location.z = z
        else: c = ('#E0A23A', '#B4361C', '#3B2418') if k == 0 else OLD[k % len(OLD)]; P.person(R, at=(x, y), size=S * (1.35 if k == 0 else 1.0), turn=tn, deel=c[0], sash=c[1], fur=c[2], fine=.6).location.z = z
    L.outdoor(R); R.ground(GROUND).location.z = -.30; R.cam((0, -6.4, 4.7), aim=(0, -.06, .05), lens=69); where(R, 'spiral', [(*spots[0], .5), (*spots[-1], .5), (*spots[-1], 0)])


def hello(R):
    """a boy of today and his grandfather wave"""
    P.figure(R, 'wave', at=(.36, -.06), size=.92, turn=-96, **ME); one(R, 1, at=(-.40, .02), size=1.16, turn=-84); warm(R); R.ground(GROUND); R.contrast('Medium High Contrast', -.05); R.cam((0, -7.6, 1.75), aim=(0, 0, .56), lens=128)


def jars(R):
    """one bead = one million people: 400 lived then, 1 074 would be needed"""
    q = json.load(open(os.path.join(GEO, 'beads.json'))); R.sc.cycles.transmission_bounces = R.sc.cycles.max_bounces = 20; gl = P.clear(R, '#F2FAF6', 0, 1.45); wal = walnut(R, .8); r, Rr = .040, .30; X = (-.50, .50)
    for x, k, c, H in ((X[0], 'low', '#EAD9BC', .98), (X[1], 'high', OR, 1.90)):
        m = P.bumpy(R.paint(c, .42, coat=.25), 60, .08, .002, 3); b = R.mesh('uv_sphere', m, segments=24, ring_count=14, radius=r * .985); zz = .085; b.location = (x + q[k][0][0], q[k][0][1], q[k][0][2] + zz)
        for p in q[k][1:]: o = b.copy(); R.sc.collection.objects.link(o); o.location = (x + p[0], p[1], p[2] + zz)
        g = R.lathe(P.crisp([(0, .055, 0), (Rr + .016, .055, 0), (Rr + .016, H, 0), (Rr + .003, H, 0), (Rr + .003, .082, 0), (0, .082, 0)], .004), [gl], seg=160); g.location = (x, 0, 0); f = R.lathe(P.crisp([(0, 0, 0), (Rr + .07, 0, 0), (Rr + .07, .052, 0), (0, .052, 0)], .010), [wal], seg=120); f.location = (x, 0, 0)
    cd = R.mesh('plane', R.paint('#000000', 1, Emission_Color=P.lin('#8A2F20'), Emission_Strength=.62), smooth=False, size=14); cd.rotation_euler.x = math.pi / 2; cd.location = (0, 4, 1); cd.visible_camera = cd.visible_diffuse = cd.visible_glossy = cd.visible_shadow = False                       # what is seen through the empty glass
    R.light('wooden_studio_15', power=.80, turn=60, tint='#FFF3E8'); R.soft((-3.4, -3.2, 3.8), size=2.4, power=320, color='#FFF1E0', aim=(0, 0, .8)); R.soft((3.2, 2.0, 2.6), size=1.8, power=210, color='#FFD0A8', aim=(0, 0, .8)); R.ground('#8A4A30'); R.contrast('Medium High Contrast', -.05); R.cam((-.7, -8.2, 2.5), aim=(0, 0, .93), lens=92); where(R, 'jars', [(X[0], 0, .98), (X[1], 0, 1.90), (X[0], -.3, 0), (X[1], -.3, 0)])


def net(R):
    """a board of generations, everybody has two threads up; frame 0 = all threads, 1 = one man of long ago lights up and reaches everybody below by many ways"""
    wal = walnut(R, 1.5, '#8F6248'); NX, NY = 9, 7; dx, dy = .395, .325; P.piece(R, [[slab(NX * dx + .28, NY * dy + .22, .20)]], 1, .12, wal, .02, (0, 0, -.12)); cream, og, cr, co = P.bumpy(R.paint('#EADBC2', .55, coat=.1), 40, .1, .003, 3), P.bumpy(R.paint(OR, .40, coat=.3), 40, .1, .003, 3), P.wool(R, '#CDB898'), P.wool(R, '#FF7A42'); rn = random.Random(3432)
    p = lambda i, j: ((i - (NX - 1) / 2) * dx, (j - (NY - 1) / 2) * dy); up = {}
    for j in range(NY - 1):
        for i in range(NX): a = min(NX - 2, max(0, i - rn.choice((0, 1, 1)))); up[i, j] = ((a, j + 1), (min(NX - 1, max(a + 1, i + rn.choice((1, 1, 2)))), j + 1))
    hit = (4, NY - 1); lit = {hit}
    for j in range(NY - 2, -1, -1):
        for i in range(NX):
            if any(u in lit for u in up[i, j]): lit.add((i, j))
    A, B = [], []; th = lambda a, b, c, r, z: P.line(R, [(*p(*a), z + .018), (*[(m + n) / 2 for m, n in zip(p(*a), p(*b))], z + .004), (*p(*b), z + .018)], r, c)
    for a, us in up.items():
        for u in us: A.append(th(a, u, cr, .0062, .012)) if not (a in lit and u in lit) else (A.append(th(a, u, cr, .0062, .012)), B.append(th(a, u, co, .0105, .016)))
    for j in range(NY):
        for i in range(NX): r = .056 if (i, j) != hit else .095; A.append(peg(R, p(i, j), .056, cream)); B.append(peg(R, p(i, j), r, og if (i, j) in lit else cream))
    print('reached below:', sum((i, 0) in lit for i in range(NX)), 'of', NX); rest = [o for o in A if o.name.startswith('line')]
    warm(R, .95, (0, 0, 0)); R.ground(GROUND).location.z = -.12; R.contrast('Medium High Contrast', -.05); R.cam((0, -5.0, 6.2), aim=(0, -.06, -.04), lens=64.5); where(R, 'net', [(*p(*hit), .1), (*p(0, 0), .05), (*p(NX - 1, 0), .05)]); return states([A, rest + B])


def chart(R):
    """the family paper: you, and the circles above you wait for their names"""
    pa = P.bumpy(P.bumpy(R.paint('#F0E0C4', .85), 50, .25, .003, 5), 2.2, .25, .05, 3); W, H = 2.35, 1.72; n, m = 60, 44; V = [((i / n - .5) * W, (j / m - .5) * H, .006 + .010 * noise.fractal(Vector((i * .06, j * .06, 1)), .9, 2.1, 3) + .10 * max(0, i / n - .955) ** 2 * 200 * (.5 + .5 * j / m)) for j in range(m + 1) for i in range(n + 1)]; zz = lambda x, y: .006 + .010 * noise.fractal(Vector(((x / W + .5) * n * .06, (y / H + .5) * m * .06, 1)), .9, 2.1, 3)
    o = R.grid('paper', V, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)], mat=[pa]); k = o.modifiers.new('t', 'SOLIDIFY'); k.thickness = .005; k.offset = -1; ink, red = R.paint('#2A1A16', .6), R.paint('#C9351A', .6); f = '/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf'
    rows = [[(0, -.64)], [(-.50, -.24), (.50, -.24)], [(-.78, .16), (-.26, .16), (.26, .16), (.78, .16)], [(-.875 + .25 * i, .57) for i in range(8)]]; rr = (.165, .150, .135, .100); nm = [['Та'], ['Аав', 'Ээж'], ['Өвөө', 'Эмээ', 'Өвөө', 'Эмээ'], [''] * 8]
    for r, row_ in enumerate(rows):
        for i, (x, y) in enumerate(row_):
            z = zz(x, y) + .004; P.line(R, [(x + rr[r] * math.cos(a), y + rr[r] * math.sin(a), zz(x + rr[r] * math.cos(a), y + rr[r] * math.sin(a)) + .003) for a in [2 * math.pi * q / 60 for q in range(60)]], .0065 if r else .009, red if r == 0 else ink, closed=True)
            if nm[r][i]: t = R.text(nm[r][i], (x, y - .032 - .01 * (r == 0), z), .100 if r else .125, red if r == 0 else ink, font=f, depth=.0008); t.rotation_euler.x = 0
            if r:
                px, py = rows[r - 1][i // 2]; d = Vector((px - x, py - y)); L = d.length; d /= L; a, b = Vector((x, y)) + d * (rr[r] + .008), Vector((px, py)) - d * (rr[r - 1] + .010); P.line(R, [(*(a.lerp(b, q / 12)), zz(*a.lerp(b, q / 12)) + .003) for q in range(13)], .0050, red)
    bam = P.bumpy(R.paint('#C79A5A', .45, coat=.2), 30, .2, .004, 3); g = R._add('brush', None, (.63, -.62, .040)); hd = R.lathe(P.crisp([(0, 0, 0), (.022, 0, 0), (.026, .10, 0), (.026, .92, 0), (.018, .94, 0), (0, .94, 0)]), [bam]); hd.parent = g; tp = R.lathe([(0, -.20, 0), (.010, -.16, 0), (.026, -.09, 0), (.027, -.03, 0), (.020, .01, 0), (0, .01, 0)], [P.bumpy(R.paint('#1A1210', .5), 90, .5, .004, 2)]); tp.parent = g
    g.rotation_euler = (math.radians(-88), 0, math.radians(-52)); 
    warm(R, .95, (0, 0, 0)); R.ground(GROUND).location.z = -.004; R.contrast('Medium High Contrast', -.05); R.cam((0, -4.7, 4.9), aim=(0, -.03, .0), lens=83); where(R, 'chart', [(*rows[3][0], .02), (*rows[3][7], .02), (0, -.64, .02)])


SC = {k: v for k, v in list(globals().items()) if callable(v)}
def scene(R): return SC[PART](R)
