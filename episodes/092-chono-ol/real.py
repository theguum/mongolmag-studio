# 092 «Чоныг ол»: a felt flock on the autumn steppe, one of them is no sheep.   PART=herd KIND=0 (a wolf) | 1 (a goat) | 2 (a wolf in a sheepskin) ;  PART=one KIND=0-2: that animal alone
import json, math, os, random, sys
import bpy
sys.path.insert(0, 'engine')
import props3d as P
PART, KIND = os.environ.get('PART', 'one'), int(os.environ.get('KIND', 0))


def where(R, name, pts):
    """where points of the scene land in the picture, as parts of its width and height from the top left"""
    from bpy_extras.object_utils import world_to_camera_view as w
    from mathutils import Vector
    bpy.context.view_layer.update(); print('WHERE', name, json.dumps([[round(c.x, 5), round(1 - c.y, 5)] for c in (w(R.sc, R.sc.camera, Vector(p)) for p in pts)]))


def steppe(R, w=16, n=60000, seed=1):
    """dry autumn ground and grass under a low sun from the left"""
    R.light('plains_sunset', power=.62, turn=200, tint='#F4EEE8'); R.sun(turn=-62, height=33, power=4.4, color='#FFE0BE', soft=1.6); R.contrast('Medium High Contrast', .10)
    R.floor('dry_ground_01', tile=7, tint='#F3D7A0', bump=.35, size=60); P.grass(R, n, lambda r: (r.uniform(-w / 2, w / 2), r.uniform(-7, 9), 0), h=(.04, .17), colors=('#EBCF90', '#D6B26C', '#BD975A'), seed=seed, r=.006)


COATS = [('#EADDC8', '#2E1C14'), ('#E3D2B6', '#6B4A34'), ('#EFE6D6', '#8F8578'), ('#CDAE84', '#4A2E1E')]
ODD = [dict(kind='wolf', coat='#9A8D7E', dark='#5A4C43'), dict(kind='goat', coat='#EFE4D2', dark='#6B5344'), dict(kind='wolfsheep', coat='#E8DBC4', dark='#7B6E62')]


SPOT = [(2, 7), (5, 8), (4, 4)]                                               # column and row (0 = the nearest) of the odd one


def herd(R):
    rnd = random.Random(40 + KIND); steppe(R, seed=KIND + 1); cols, rows = (7, 7, 7)[KIND], 13; dx, dy, n = 1.20, 1.10, 0
    R.cam((0, -11.6, 11.0), aim=(0, 0, .25), lens=(66, 66, 74)[KIND])
    for j in range(rows):
        for i in range(-1, cols + 2):
            x, y = (i - cols / 2 + (j % 2) * .5 - .25) * dx * (1 + .018 * (j - 6)) + rnd.uniform(-.20, .20), (j - 5.6) * dy + rnd.uniform(-.27, .27); turn = (0 if rnd.random() < .55 else 180) + rnd.uniform(-1, 1) * (70 if rnd.random() < .22 else 36); c, d = rnd.choice(COATS[:3] * 2 + COATS[3:]); g = rnd.choice([0, 0, 1, .55]); size = rnd.uniform(.97, 1.10)
            if (i, j) == SPOT[KIND]:
                o = ODD[KIND]; P.beast(R, o['kind'], at=(x, y), size=(1.10, 1.02, 1.06)[KIND], turn=(-20, 200, 16)[KIND], coat=o['coat'], dark=o['dark'], fine=.5); where(R, 'odd%d' % KIND, [(x, y, .50)]); R.odd = (x, y, .55); continue
            P.beast(R, 'sheep', at=(x, y), size=size, turn=turn, coat=c, dark=d, fine=.32, graze=g); n += 1
    print('WHERE sheep', n)


def near(R):
    """the same picture, only the part round the odd one, much larger (the page zooms into it)"""
    from bpy_extras.object_utils import world_to_camera_view as w
    from mathutils import Vector
    herd(R); bpy.context.view_layer.update(); c, r, k = w(R.sc, R.sc.camera, Vector(R.odd)), R.sc.render, .23; x, y = max(k, min(1 - k, c.x)), max(k, min(1 - k, c.y))
    r.resolution_x, r.resolution_y, r.use_border, r.use_crop_to_border, r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = 2400, 1824, True, True, x - k, x + k, y - k, y + k
    print('WHERE near%d' % KIND, [round(x - k, 5), round(1 - y - k, 5), 2 * k])


def one(R):
    o = ODD[KIND]; steppe(R, 6, 5600); P.beast(R, o['kind'], at=(-.05, 0), size=1.5, turn=-24, coat=o['coat'], dark=o['dark']); R.cam((0, -7.6, 3.2), aim=(.04, 0, .58), lens=118)


def scene(R):
    return globals()[PART](R)
