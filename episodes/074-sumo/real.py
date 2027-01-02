# 45 gold cups for the titles of 074, in rows on a dark polished floor (own shapes; light: Poly Haven wooden_studio_15, CC0)
# bash engine/real3d.sh episodes/074-sumo/real.py <out.png> --size 1200x720   (= the 1000x600 card x 1.2; the left part stays empty for the photo)
import math
import bpy

COLS, ROWS, PX, PY = 5, 9, 1.02, 1.0


def scene(R):
    R.light('wooden_studio_15', power=.9, turn=70, tint='#FFE4CC')
    R.soft((-5.5, -3.5, 4.2), size=4, power=1500, color='#FFEFD8', aim=(0, 2.5, .4))     # big light panels: metal shows what stands around it
    R.soft((6.5, 1.5, 2.4), size=2.6, power=620, color='#FFA466', aim=(0, 2.5, .4))
    R.soft((.6, -8, 5), size=3.4, power=900, color='#FFF1DF', aim=(0, 1, .5))
    R.soft((0, 13, 4.5), size=4, power=900, color='#FFB27A', aim=(0, 4, .5))
    gold, base = R.paint('#FFB54A', .2, metal=1), R.paint('#2B0F0C', .25, coat=.6)
    a = R.lathe([(0, 0, 1), (.235, 0, 1), (.245, .012, 1), (.245, .135, 1), (.235, .15, 1), (.0, .15, 1)], [gold, base], seg=72)
    P = [(.0, .15), (.19, .15), (.195, .165), (.19, .18), (.13, .21), (.075, .25), (.05, .30), (.046, .345), (.062, .36), (.074, .38), (.062, .40), (.05, .415), (.075, .435),
         (.16, .465), (.235, .52), (.29, .60), (.322, .70), (.335, .80), (.335, .90), (.345, .955), (.362, .985), (.362, 1.0), (.345, 1.0), (.322, .955), (.318, .88), (.31, .76), (.28, .63), (.21, .53), (.0, .48)]
    cup = [a, R.lathe([(r, z, 0) for r, z in P], [gold], seg=96)]
    for s in (-1, 1):                                                     # two handles
        c = bpy.data.curves.new('handle', 'CURVE'); c.dimensions, c.bevel_depth, c.bevel_resolution, c.resolution_u = '3D', .024, 5, 16
        sp = c.splines.new('BEZIER'); Q = [(.32, .90), (.475, .87), (.47, .68), (.25, .545)]; sp.bezier_points.add(len(Q) - 1)
        for b, (x, z) in zip(sp.bezier_points, Q):
            b.co, b.handle_left_type, b.handle_right_type = (s * x, 0, z), 'AUTO', 'AUTO'
        o = bpy.data.objects.new('handle', c); bpy.context.collection.objects.link(o); c.materials.append(gold); cup.append(o)
    for r in range(ROWS):
        for i in range(COLS):
            x, y = (i - (COLS - 1) / 2 + (.25 if r % 2 else -.25)) * PX, r * PY
            t = math.sin(r * 12.9 + i * 78.2) * .35                         # nobody sets 45 cups down exactly alike
            for o in cup:
                k = o.copy(); bpy.context.collection.objects.link(k); k.location, k.rotation_euler = (x, y, 0), (0, 0, t)
    for o in cup:
        bpy.data.objects.remove(o)
    R.grid('floor', [(-30, -12, 0), (30, -12, 0), (30, 40, 0), (-30, 40, 0)], [(0, 1, 2, 3)], mat=[R.paint('#3B120D', .16, coat=.4)], smooth=False)
    c = R.cam((0, -7.2, 4.1), aim=(0, 2.2, .35), lens=30, blur=.35)
    c.data.shift_x, c.data.shift_y = -.222, .07
