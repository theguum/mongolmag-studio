# golden stake with a tethered felt horse, the turning Earth with its axis, a ger at night for 081 «Алтан гадас яагаад байрнаасаа хөдөлдөггүй вэ?»
# PART=stake bash engine/real3d.sh episodes/081-altan-gadas/real.py <folder> --frames 0-59 --size 760x456 --samples 24      the horse walks once round the stake
# PART=globe ... <folder> --frames 0-29 --size 560x760 --samples 28      one turn of the Earth, its axis upright (the page leans it)
# PART=night ... <out.png> --size 1000x600 --samples 48      a ger under the night sky (see-through: the stars are drawn behind it)
# Earth: NASA Blue Marble (public domain); light and materials: Poly Haven (CC0)
import math, os
import props3d as P
PART, GLOW = os.environ.get('PART', 'stake'), float(os.environ.get('GLOW', 260))


def gold(R):
    return P.bumpy(R.paint('#F0B444', .34, metal=1), 9, .22, .02, 4)


def scene(R):
    if PART == 'globe':
        R.light('wooden_studio_15', power=.7, turn=60, tint='#FFF3E8'); R.soft((-4.6, -5.4, 3.0), size=2.6, power=1500, color='#FFF6EA', aim=(0, 0, 0), shine=False); R.soft((4.0, 2.4, .6), size=1.6, power=380, color='#FF9A62', aim=(0, 0, 0)); R.soft((-3, -3, 4.5), size=1.2, power=90, color='#FFF1E0', aim=(0, 0, 1))
        m = R.paint('#FFFFFF', .6); t = m.node_tree; n = t.nodes.new('ShaderNodeTexImage'); n.image = __import__('bpy').data.images.load(os.path.join(os.path.dirname(os.path.abspath(P.__file__)), 'assets', 'earth.jpg')); uv = t.nodes.new('ShaderNodeTexCoord'); t.links.new(uv.outputs['UV'], n.inputs['Vector'])
        g = t.nodes.new('ShaderNodeBrightContrast'); g.inputs['Bright'].default_value, g.inputs['Contrast'].default_value = .06, .10; t.links.new(n.outputs['Color'], g.inputs['Color']); t.links.new(g.outputs['Color'], t.nodes['Principled BSDF'].inputs['Base Color'])
        e = R.mesh('uv_sphere', m, segments=128, ring_count=64, radius=1); au = gold(R)
        R.lathe([(0, -1.42, 0), (.030, -1.42, 0), (.034, -1.38, 0), (.034, 1.50, 0), (.030, 1.55, 0), (0, 1.56, 0)], [au], seg=48)
        for z, s in ((1.0, 1), (-1.0, -1)): R.lathe([(0, z + .035 * s, 0), (.090, z + .030 * s, 0), (.110, z + .008 * s, 0), (.110, z - .03 * s, 0), (0, z - .03 * s, 0)], [au], seg=64)
        R.cam((0, -9, 1.1), aim=(0, 0, .07), lens=98)
        return lambda f: setattr(e, 'rotation_euler', (0, 0, math.radians(-10 + 12 * f)))
    if PART == 'night':
        R.light('wooden_studio_15', power=.05, turn=60, tint='#6E93D8'); R.soft((-5, -3, 7), size=5, power=420, color='#8FB2FF', aim=(0, 0, 0), shine=False); R.soft((6, 4, 3), size=3, power=160, color='#5E86E0', aim=(0, 0, .5), shine=False)
        P.ger(R, at=(0, 0), size=3.0, turn=-16, glow=GLOW); sn = P.bumpy(P.bumpy(R.paint('#E8EEF6', .8, Subsurface_Weight=.15, Subsurface_Scale=.05), 1.4, .8, .12, 4), 26, .4, .012, 6)
        R.floor(size=60, mat=sn); R.cam((0, -11, 1.25), aim=(0, 0, 1.55), lens=62)
        return None
    R.light('wooden_studio_15', power=.75, turn=60, tint='#FFF3E8'); R.soft((-3.4, -3.0, 3.8), size=2.4, power=300, color='#FFF1E0', aim=(0, 0, .4)); R.soft((3.4, 2.2, 2.6), size=1.6, power=190, color='#FFB98A', aim=(0, 0, .5))
    R.soft((-.8, -4.5, 1.6), size=1.6, power=90, color='#FFE2B0', aim=(0, 0, .6)); au = gold(R); r, n = 1.42, 10                                          # one round = 10 strides of 6 pictures
    R.lathe([(0, 0, 0), (.060, 0, 0), (.066, .30, 0), (.072, .78, 0), (.100, .80, 0), (.108, .84, 0), (.104, .90, 0), (.072, .93, 0), (.060, .97, 0), (.085, 1.02, 0), (.088, 1.08, 0), (.050, 1.14, 0), (0, 1.16, 0)], [au], seg=72)
    for k in range(3): P.line(R, [(.098 * math.cos(a), .098 * math.sin(a), .60 + k * .034) for a in [2 * math.pi * i / 24 for i in range(24)]], .018, R.paint('#C9A46B', .8), closed=True)
    walk = [P.beast(R, 'horse', size=1.06, coat='#E6DAC8', dark='#6B5A4C', step=k / 6) for k in range(6)]; rope = P.bumpy(R.paint('#C9A46B', .8), 120, .6, .004, 2); held = []

    def go(f):
        a = 2 * math.pi * f / (6 * n) - math.pi / 2                        # in front of the stake it goes to the right, as the stars below the pole do
        x, y, turn = r * math.cos(a), r * math.sin(a), math.degrees(a) + 90
        for k, h in enumerate(walk):
            h.location = (x, y, 0) if k == f % 6 else (0, 90, 0); h.rotation_euler.z = math.radians(turn)
        for o in held: R.drop(o)
        held.clear(); c, s = math.cos(math.radians(turn)), math.sin(math.radians(turn)); hx, hy, hz = x + .36 * c, y + .36 * s, .84     # the rope hangs a little between the stake and the neck
        p0 = (.10 * hx / math.hypot(hx, hy), .10 * hy / math.hypot(hx, hy), .63); held.append(P.line(R, [(p0[0] + (hx - p0[0]) * q, p0[1] + (hy - p0[1]) * q, p0[2] + (hz - p0[2]) * q - .22 * math.sin(math.pi * q)) for q in [i / 14 for i in range(15)]], .014, rope))
    go(0); R.ground('#7A3018'); R.cam((0, -8.2, 3.5), aim=(0, 0, .42), lens=72)
    return go
