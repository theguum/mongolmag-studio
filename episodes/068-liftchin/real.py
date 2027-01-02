# 068: 270 little wooden people for the 270 jobs, one of them orange and falling over; and the empty cabin of an old lift
# PART=jobs bash engine/real3d.sh episodes/068-liftchin/real.py <out.png> --size 1200x720 --samples 48              the whole crowd, the orange one stands
# PART=near bash engine/real3d.sh episodes/068-liftchin/real.py <out.png> --size 2200x1320 --samples 44             the same view 2.2 x closer (1000x600 px round the orange one)
# PART=fall bash engine/real3d.sh episodes/068-liftchin/real.py <folder> --frames 1-12 --size 2200x1320 --samples 36  the orange one falls (400x400 px round it)
# PART=people bash engine/real3d.sh episodes/068-liftchin/real.py <folder> --frames 0-2 --size 300x500 --samples 48   three of them, close, in front of the lift
# PART=cabin bash engine/real3d.sh episodes/068-liftchin/real.py <out.png> --size 635x1100 --samples 48             (Poly Haven oak_veneer_03, black_walnut_veneer_02, wooden_studio_15, CC0)
import json, math, os, random
import bpy
from bpy_extras.object_utils import world_to_camera_view as see
from mathutils import Vector
import props3d as P

PART, DX, DY, ME = os.environ.get('PART', 'jobs'), .44, 1.05, (13, 4)
FALL = [0, 2, 6, 13, 24, 40, 62, 88, 90, 86, 89, 90, 90]                     # degrees


def jobs(R):
    R.light('wooden_studio_15', power=.42, turn=70, tint='#FFE4CC')
    R.soft((-10, 2, 7.5), size=2.6, power=3400, color='#FFEBD6', aim=(0, 4.2, 0), shine=False)
    R.soft((14, 13, 7), size=4, power=2300, color='#FF8A4A', aim=(0, 4, 0), shine=False)
    p, rn = P.peg(R, P.vary(R.skin('oak_veneer_03', .9, tint='#FFE3C2', bump=.5), .35), 40), random.Random(3)
    for j in range(10):
        for i in range(27):
            k = p.copy(); bpy.context.collection.objects.link(k)
            k.location = ((i - 13) * DX + rn.uniform(-.012, .012), j * DY + rn.uniform(-.012, .012), 0); k.rotation_euler.z = rn.uniform(0, 6)
            if (i, j) == ME:
                k.data = k.data.copy(); k.data.materials[0] = R.paint('#FF4A1C', .25, coat=.6); k.rotation_euler.z = 0; me = k
    bpy.data.objects.remove(p)
    R.grid('floor', [(-60, -20, 0), (60, -20, 0), (60, 80, 0), (-60, 80, 0)], [(0, 1, 2, 3)], mat=[R.paint('#3B120D', .28, coat=.25)], smooth=False)
    c = R.cam((0, -8.6, 12.4), aim=(0, 4.35, 0), lens=41.5)
    bpy.context.view_layer.update()
    base = me.location.copy()
    spot = [[round(v[0], 4), round(1 - v[1], 4)] for v in (see(R.sc, c, base + Vector(q)) for q in ((0, 0, .34), (0, 0, .68), (0, 0, 0)))]
    print('the orange one (middle, head, foot):', json.dumps(spot))
    if PART in ('near', 'fall'):
        x, y, r, (w, h) = .5, 1 - .4848, R.sc.render, (500, 300) if PART == 'near' else (200, 200)
        r.use_border = r.use_crop_to_border = True
        r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x - w / 2200, x + w / 2200, y - h / 1320, y + h / 1320

    def frame(f):
        a = math.radians(FALL[min(f, 12)])                                  # it turns over the front edge of its foot
        me.rotation_euler, me.location = (a, 0, 0), base + Vector((0, -.162 * (1 - math.cos(a)), .162 * math.sin(a)))
    return frame


def cabin(R):
    """the opening (front of the cabin) is the picture itself: 1.27 x 2.2"""
    R.fill('#FFD9B0', .05)
    wood, dark = R.skin('black_walnut_veneer_02', 1.1, tint='#FFD9B8', bump=.5), R.skin('black_walnut_veneer_02', 1.1, tint='#B08D74', bump=.5)
    P.upright(wood); P.upright(dark)
    brass, lamp = R.paint('#E8B25E', .22, metal=1), R.paint('#FFF3DC', .4, Emission_Strength=9)
    lamp.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, .84, .62, 1)
    W, D, H = 1.56, 1.45, 2.34
    P.box(R, (W, .04, H), (0, D, H / 2), dark, 0); P.box(R, (.04, D, H), (-W / 2, D / 2, H / 2), dark, 0); P.box(R, (.04, D, H), (W / 2, D / 2, H / 2), dark, 0)
    P.box(R, (W, D, .04), (0, D / 2, H), R.paint('#F3E2C8', .6), 0); P.box(R, (W, D, .04), (0, D / 2, 0), R.paint('#4A1A14', .5), 0)
    for i in range(3):                                                     # raised wooden fields with a thin brass frame: back wall, then the side walls
        for z, h in ((1.60, 1.02), (.56, .72)):
            x = (i - 1) * .49
            P.box(R, (.43, .02, h + .04), (x, D - .026, z), brass, .004); P.box(R, (.41, .05, h + .02), (x, D - .032, z), wood, .022)
    for s in (-1, 1):
        for y in (.40, 1.02):
            for z, h in ((1.60, 1.02), (.56, .72)):
                P.box(R, (.02, .55, h + .04), (s * (W / 2 - .026), y, z), brass, .004); P.box(R, (.05, .53, h + .02), (s * (W / 2 - .032), y, z), wood, .022)
    rail = [(-W / 2 + .08, .12, 1.0), (-W / 2 + .08, D - .16, 1.0), (-W / 2 + .11, D - .1, 1.0), (-W / 2 + .17, D - .08, 1.0), (W / 2 - .17, D - .08, 1.0), (W / 2 - .11, D - .1, 1.0), (W / 2 - .08, D - .16, 1.0), (W / 2 - .08, .12, 1.0)]
    P.line(R, rail, .024, brass)
    for x in (-.5, 0, .5):
        P.line(R, [(x, D - .08, 1.0), (x, D - .02, 1.0)], .014, brass)
    P.box(R, (.20, .03, .46), (.49, D - .075, 1.66), brass, .012)            # the buttons nobody presses
    for i in range(8):
        on = i == 3
        b = R.mesh('cylinder', R.paint('#FF5A24', .3, Emission_Strength=6) if on else R.paint('#FFF4E0', .25, coat=.5), vertices=48, radius=.027, depth=.03, location=(.49 + (.045 if i % 2 else -.045), D - .1, 1.82 - (i // 2) * .1), rotation=(math.pi / 2, 0, 0))
        if on:
            b.data.materials[0].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, .16, .03, 1)
    R.mesh('cylinder', brass, vertices=96, radius=.33, depth=.05, location=(0, D / 2, H - .04)); R.mesh('cylinder', lamp, vertices=96, radius=.28, depth=.06, location=(0, D / 2, H - .055))
    R.soft((0, D / 2, H - .1), size=.55, power=34, color='#FFE3C4', aim=(0, D / 2, 0))
    R.soft((0, -1.6, 2.6), size=1.2, power=20, color='#FFEBD8', aim=(0, D, 1))
    c = R.cam((0, -3.0, 1.35), aim=(0, 0, 1.35), lens=50)
    c.data.sensor_fit, c.data.sensor_height = 'VERTICAL', 2.2 / 3.0 * 50; c.data.shift_y = (1.10 - 1.35) / 2.2


def people(R):
    """frame 0 a man with a hat, 1 a woman with a round hat, 2 bare head; the light of the cabin comes from behind them"""
    R.light('wooden_studio_15', power=.5, turn=70, tint='#FFE0C4')
    R.soft((0, 4, 2.2), size=2.2, power=300, color='#FFC68A', aim=(0, 0, .5))
    R.soft((-2.4, -2.6, 2.6), size=1.6, power=95, color='#FFE9D4', aim=(0, 0, .4))
    R.soft((3, -.5, .9), size=1.2, power=45, color='#FF8A4A', aim=(0, 0, .4))
    P.peg(R, P.upright(R.skin('oak_veneer_03', .55, tint='#F2CFA6', bump=.5)), 128)
    h = [P.hat(R), P.hat(R, 'round', '#7A2A1E', '#F0C48A')]
    R.cam((0, -9, 1.5), aim=(0, 0, .40), lens=36 * 9.06 / .87)

    def frame(f):
        for i, o in enumerate(h):
            o.hide_render = i != f
    return frame


def scene(R):
    return {'cabin': cabin, 'people': people}.get(PART, jobs)(R)
