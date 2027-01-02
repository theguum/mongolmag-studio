# 089 «Энэ бичлэгийг үзэх 25 секундэд Монголд юу болох вэ?»   PART=watch | hand | lamb (KIND 0..2) | coin (KIND 0 = lies on the table, 1, 2 = lie on another coin) | wagon (frames 0-10) | chunk (KIND 0, 1) | baby
import math, os, random, sys
import bpy
sys.path.insert(0, 'engine')
import props3d as P
PART, KIND = os.environ.get('PART', 'watch'), int(os.environ.get('KIND', 0))
OAK = lambda R: P.bumpy(R.skin('oak_veneer_03', tile=.9, tint='#E8BF86', bump=1.4), 14, .06, .004, 3)
WAL = lambda R: R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74')
BRASS = lambda R: P.bumpy(R.paint('#B88A3E', .30, metal=1), 30, .10, .004, 3)


def warm(R, k=1, aim=.4):
    R.light('wooden_studio_15', power=.8 * k, turn=60, tint='#FFF3E8')
    R.soft((-3.2, -3.0, 3.8), size=2.4, power=280 * k, color='#FFF1E0', aim=(0, 0, aim)); R.soft((3.4, 2.2, 2.6), size=1.6, power=190 * k, color='#FFB98A', aim=(0, 0, aim)); R.contrast('Medium High Contrast', -.05)


def flat(R, width, z):
    """seen from the front without perspective: the point (0, 0, 0) lands z / width below the middle"""
    o = R.cam((0, -12, z), aim=(0, 0, z)); o.data.type, o.data.ortho_scale = 'ORTHO', width; r = R.sc.render
    if r.resolution_y > r.resolution_x: o.data.ortho_scale = width * r.resolution_y / r.resolution_x


def facing(o):
    o.rotation_euler.x = math.radians(90); return o                      # a turned shape looks at the camera


def watch(R):
    """a stopwatch, the middle of its dial at (0, 0, 0), its dial 2 x .86 wide"""
    R.light('wooden_studio_15', power=.85, turn=60, tint='#FFF3E8'); R.soft((-4, -5, 5), size=3.4, power=820, color='#FFF4E6', aim=(0, 0, 0)); R.soft((4.5, -3, 1), size=3, power=300, color='#FFC79C', aim=(0, 0, 0)); R.soft((0, -9, 2.5), size=5, power=420, color='#FFFFFF', aim=(0, 0, 0)); R.contrast('Medium High Contrast', -.05)
    br, ink, red = BRASS(R), R.paint('#2B1410', .5), R.paint('#E8552B', .4, coat=.2); dial = P.bumpy(R.paint('#F3E6CF', .55), 60, .05, .003, 3)
    facing(R.lathe([(r, z, m) for r, z, m in [(0, -.20, 0), (.86, -.20, 0), (.98, -.14, 0), (1.03, -.02, 0), (1.03, .08, 0), (.99, .17, 0), (.94, .205, 0), (.90, .205, 0), (.875, .17, 0), (.865, .06, 0), (.86, .02, 0)]], [br], seg=256))
    facing(R.lathe([(0, .02, 0), (.87, .02, 0)], [dial], seg=128))
    for i in range(60):
        a = math.radians(6 * i); L, w = (.12, .022) if i % 5 == 0 else (.055, .010); r = .80 - L / 2
        o = P.box(R, (w, .008, L), (r * math.sin(a), -.024, r * math.cos(a)), ink, bevel=0); o.rotation_euler.y = a
    for n in range(5, 61, 5):
        a = math.radians(6 * n); r = .565; s = .165 if n % 15 == 0 else .105; R.text(str(n), (r * math.sin(a), -.024, r * math.cos(a) - s * .36), s, red if n % 15 == 0 else ink, depth=.002)
    def up(prof, x, z, turn, mats):
        o = R.lathe(P.crisp(prof, .008), mats, seg=128); o.location = (x, 0, z); o.rotation_euler.y = math.radians(turn); return o
    up([(0, 0, 0), (.10, 0, 0), (.10, .16, 0), (.075, .17, 0), (.075, .20, 0), (.17, .20, 1), (.17, .36, 1), (.14, .39, 1), (0, .39, 1)], 0, 1.00, 0, [br, br])
    for s in (-1, 1): up([(0, 0, 0), (.06, 0, 0), (.06, .14, 0), (.11, .14, 1), (.11, .24, 1), (0, .25, 1)], s * 1.0 * math.sin(math.radians(33)), 1.0 * math.cos(math.radians(33)), s * 33, [br, red])
    R.ground('#7A3018').location.z = -1.03; flat(R, 2.7, .17)


def hand(R):
    """the watch's hand, it points up; its axis is the middle of the picture"""
    R.light('wooden_studio_15', power=.85, turn=60, tint='#FFF3E8'); R.soft((-4, -5, 5), size=3.4, power=820, color='#FFF4E6', aim=(0, 0, 0)); R.soft((0, -9, 2.5), size=5, power=300, color='#FFFFFF', aim=(0, 0, 0)); R.contrast('Medium High Contrast', -.05)
    red = R.paint('#E8552B', .34, coat=.3); V, F = [], []; out = [(-.030, -.22), (-.012, .70), (0, .745), (.012, .70), (.030, -.22)]
    for y in (-.012, .012): V += [(x, y, z) for x, z in out]
    n = len(out); F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]; o = R.grid('needle', V, F, mat=[red], smooth=False); b = o.modifiers.new('b', 'BEVEL'); b.width, b.segments = .004, 2
    facing(R.lathe(P.crisp([(0, -.03, 0), (.075, -.03, 0), (.075, .03, 0), (.045, .045, 1), (0, .045, 1)], .006), [red, BRASS(R)], seg=128)); flat(R, 1.7, 0)


def lamb(R):
    warm(R, 1, .45); coat, dark = [('#F4EADB', '#33201A'), ('#F0E2CC', '#B98054'), ('#6A4838', '#33211A')][KIND]
    P.beast(R, 'lamb', at=(0, 0), size=1.15, turn=(-32, 28, -148)[KIND], coat=coat, dark=dark, step=(.06, None, .55)[KIND]); R.ground('#7A3018'); R.cam((0, -5.2, 1.5), aim=(0, 0, .50), lens=112)


def coin(R):
    """a brass coin that lies flat, seen from above the front edge; width 2 x .5"""
    R.light('wooden_studio_15', power=.95, turn=60, tint='#FFF3E8'); R.soft((-2.6, -2.2, 3.4), size=2.4, power=150, color='#FFF1E0', aim=(0, 0, 0)); R.soft((2.6, 1.4, 1.8), size=1.8, power=90, color='#FFC08C', aim=(0, 0, 0)); R.soft((0, -4, 2.2), size=3, power=90, color='#FFFFFF', aim=(0, 0, 0)); R.soft((-.6, 6, 3.1), size=4.6, power=330, color='#FFF0DA', aim=(0, 0, 0)).visible_camera = False; R.contrast('Medium High Contrast', -.05)
    c = P.coin(R, '₮', size=1, metal='#E0A948', dark='#5A3312', rough=.27, thin=.014)
    a = math.radians((8, -14, 20)[KIND]); c.rotation_euler = (math.radians(-90), 0, a); c.scale.y *= 1.7; T = .066 * 1.7
    c.location = (.5 * math.sin(a), -.5 * math.cos(a), T / 2)
    if KIND:
        m = R.lathe(P.crisp([(0, -T, 0), (.5, -T, 0), (.5, 0, 0), (0, 0, 0)], .006), [R.paint('#B8863A', .5)], seg=128); m.is_shadow_catcher = True
    else: R.ground('#7A3018')
    R.cam((0, -7.2, 3.3), aim=(0, 0, 0), lens=185)


def lump(R, mat, seed, size):
    """a piece of coal"""
    o = R.mesh('ico_sphere', mat, smooth=False, subdivisions=3, radius=.5); r = random.Random(seed); cut = [(r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1), r.uniform(.22, .40)) for _ in range(13)]
    for v in o.data.vertices:
        for x, y, z, d in cut:                                             # broken along flat faces
            n = math.sqrt(x * x + y * y + z * z); q = (v.co.x * x + v.co.y * y + v.co.z * z) / n
            if q > d: v.co.x -= (q - d) * x / n; v.co.y -= (q - d) * y / n; v.co.z -= (q - d) * z / n
    o.scale = (size,) * 3; return o


COAL = lambda R: P.vary(P.bumpy(R.paint('#1B1614', .34, coat=.25), 9, .5, .03, 5), .5)
FILL = [0, .15, .30, .45, .58, .64, .70, .76, .82, .88, 1.17]


def wagon(R):
    """an open wooden wagon; frame f = how full it is (FILL, 1 = up to its edge)"""
    R.light('wooden_studio_15', power=.9, turn=60, tint='#FFF3E8'); R.soft((-2.6, -3.0, 3.6), size=2.0, power=260, color='#FFF1E0', aim=(0, 0, .5)); R.soft((3, 2, 2.6), size=1.6, power=190, color='#FFB98A', aim=(0, 0, .5)); R.contrast('Medium High Contrast', -.05)
    oak, wal, br, red, coal = OAK(R), WAL(R), BRASS(R), R.paint('#D9482A', .38, coat=.25), COAL(R)
    P.box(R, (1.62, .56, .10), (0, 0, .22), wal, .03); z0, H = .27, .46
    for s in (-1, 1):
        for i in range(3): P.box(R, (1.50, .05, H / 3 - .010), (0, s * .305, z0 + H / 3 * (i + .5)), oak, .012)
        for i in range(3): P.box(R, (.05, .56, H / 3 - .010), (s * .725, 0, z0 + H / 3 * (i + .5)), oak, .012)
        for x in (-.70, -.235, .235, .70): P.box(R, (.055, .03, H + .03), (x, s * .342, z0 + H / 2), red, .008)
        for x in (-.50, .50):
            o = R.lathe(P.crisp([(0, -.045, 0), (.16, -.045, 0), (.175, -.03, 0), (.175, .03, 0), (.16, .045, 0), (.08, .045, 0), (.075, .06, 1), (0, .06, 1)]), [wal, br], seg=96); o.rotation_euler = (math.radians(90 * (1 if s < 0 else -1)), 0, 0); o.location = (x, s * .33, .175)
        P.line(R, [(s * .80, 0, .22), (s * .90, 0, .22)], .024, br)
    L = [lump(R, coal, k, .088) for k in range(4)]; r = random.Random(5); all_ = []
    for k in range(12):
        for i in range(21):
            for j in range(8):
                x, y, z = (i - 10) * .066 + r.uniform(-.022, .022), (j - 3.5) * .066 + r.uniform(-.02, .02), z0 + .03 + k * .060 + r.uniform(-.015, .015)
                if abs(x) > .665 or abs(y) > .245: continue
                o = bpy.data.objects.new('c', L[(i * 7 + j * 3 + k) % 4].data); R.sc.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = [r.uniform(0, 6.3) for _ in range(3)]; s = r.uniform(.070, .118); o.scale = (s, s * r.uniform(.8, 1.1), s * r.uniform(.7, 1)); all_.append((o, x, y, z, r.uniform(-.012, .012)))
    for o in L: o.hide_render = True

    def go(f):
        q = FILL[min(f, len(FILL) - 1)]
        for o, x, y, z, n in all_: o.hide_render = q == 0 or z > z0 + .02 + q * (H - .03) * (1 if q <= 1 else .86) + (.03 + .17 * q) * (1 - (x / .70) ** 2) * (1 - (y / .27) ** 2) - .05 * q + n
    go(int(os.environ.get('F', 6))); R.ground('#7A3018'); R.cam((0, -5.9, 3.9), aim=(0, 0, .40), lens=112); return go


def chunk(R):
    """one falling piece"""
    R.light('wooden_studio_15', power=.4, turn=60, tint='#FFF3E8'); R.soft((-2, -3, 3.0), size=1.0, power=60, color='#FFF1E0', aim=(0, 0, 0)); R.soft((3, 1, 1), size=1.2, power=60, color='#FFB98A', aim=(0, 0, 0))
    o = lump(R, COAL(R), KIND + 1, 1); o.rotation_euler = (.5, .3 + KIND, .9); R.cam((0, -5, 1.2), aim=(0, 0, 0), lens=150)


def baby(R):
    """a sleeping baby wrapped up in felt and tied with a ribbon (nobody in particular)"""
    warm(R, .95, .6); w = P.wool; cream, red, skin = w(R, '#F1E6D6'), w(R, '#D9482A'), w(R, '#E8B692'); hp = lambda c: R.paint(c, .6, Sheen_Weight=.15)
    ring = lambda rx, ry, z, r, tilt=0: [(rx * math.cos(a), ry * math.sin(a), z + tilt * math.cos(a), r) for a in [2 * math.pi * i / 36 for i in range(37)]]
    hood = [(.158 * math.cos(a), -.085, .945 + .158 * math.sin(a), .046) for a in [2 * math.pi * i / 36 for i in range(37)]]      # the cloth round the face
    b = P.felted(R, [[(0, 0, .150, .130, .9), (0, 0, .33, .190, .88), (0, 0, .54, .215, .86), (0, 0, .72, .180, .90)], [(0, .030, .78, .150), (0, .035, .945, .185), (0, .035, .965, .180)], hood], cream, .0095, 4, 'wrap'); P.fuzz(R, b, hp('#F1E6D6'), 17000, .013, .0006, (0, 0, -.3), .5)
    for z, rx, ry, t in ((.245, .182, .164, .050), (.245, .182, .164, -.050), (.455, .212, .186, .055), (.455, .212, .186, -.055), (.665, .207, .186, .045), (.665, .207, .186, -.045)):
        o = P.felted(R, [ring(rx, ry, z, .0165, t)], red, .006, 2, 'ribbon'); P.fuzz(R, o, hp('#D9482A'), 1400, .006, .0005, (0, 0, 0), .5)
    h = P.felted(R, [[(0, -.030, .935, .150, 1), (0, -.032, .955, .150, 1)], [(.060, -.150, .905, .040), (-.060, -.150, .905, .040)], [(0, -.186, .925, .015)]], skin, .0060, 4, 'head'); P.fuzz(R, h, hp('#E8B692'), 5000, .0045, .0004, (0, 0, 0), .5)
    k, cz = R.paint('#3A1D14', .6), .962

    def front(x, z):                                                       # the place on the face: from the eye of the camera, back to the first surface
        hit = h.ray_cast((x, -1, z), (0, 1, 0)); return (hit[1].y if hit[0] else -.17) - .0015
    bpy.context.view_layer.update()
    for s in (-1, 1):                                                      # closed eyes
        P.line(R, [(x, front(x, z), z) for x, z in [(s * .054 + .026 * math.cos(a), cz - .015 * math.sin(a)) for a in [math.pi * j / 12 for j in range(13)]]], .0040, k)
        q = R.mesh('uv_sphere', w(R, '#E08A6C'), segments=32, ring_count=16, radius=.021); q.scale.y = .25; q.location = (s * .072, front(s * .072, .912) + .001, .912)
    P.line(R, [(x, front(x, z), z) for x, z in [(.017 * math.cos(a), .893 - .008 * math.sin(a)) for a in [math.pi * j / 10 for j in range(11)]]], .0034, R.paint('#A0452F', .6))
    R.ground('#7A3018'); R.cam((0, -5.4, 1.35), aim=(0, 0, .58), lens=118)


def scene(R):
    return globals()[PART](R)
