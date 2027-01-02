# ballot box, wooden calendar, letter with a wax seal, flag of Mongolia for 082 «1945 онд бүх монголчуудаас юу асуусан бэ?»
# PART=box bash engine/real3d.sh episodes/082-sanal-huraalt/real.py <folder> --frames 0-17 --size 1000x680 --samples 32     a paper slip falls into the slot
# PART=dates ... <folder> --frames 0-24 --size 1000x420 --samples 32     1945 10 20 -> (0-12) -> 1946 01 05 -> (12-24) -> 1961 10 27: the blocks roll over
# PART=letter ... <out.png> --size 1000x680 --samples 48     a letter with a red seal
# PART=flag ... <folder> --frames 0-23 --size 760x640 --samples 24     the flag waves on its pole (one round = 24 pictures)
# The box, the letter and the calendar are own objects, not copies of real papers; flag: state symbol (public domain); wood, leather, light: Poly Haven (CC0)
import math, os
import bpy
import props3d as P
PART = os.environ.get('PART', 'box')
HERE = os.path.dirname(os.path.abspath(__file__))


def ease(q):
    q = max(0, min(1, q)); return q * q * (3 - 2 * q)


def scene(R):
    R.light('wooden_studio_15', power=.7, turn=60, tint='#FFF3E8'); R.soft((-3.4, -3.4, 3.8), size=2.4, power=210, color='#FFF1E0', aim=(0, 0, .4)); R.contrast('Medium High Contrast', -.05); R.soft((3.4, 2.2, 2.4), size=1.6, power=120, color='#FFB98A', aim=(0, 0, .4))
    oak, nut = R.skin('oak_veneer_03', tile=.9, tint='#E8BF86', bump=1.4), R.skin('black_walnut_veneer_02', tile=.9, tint='#B98E74'); brass = P.bumpy(R.paint('#B88A3E', .36, metal=1), 30, .12, .004, 3); paper = P.bumpy(R.paint('#F0E0C4', .85), 60, .10, .004, 3); ink = R.paint('#2A1712', .6)
    if PART == 'dates':
        faces = (('1945', '10', '20'), ('1946', '01', '05'), ('1961', '10', '27')); rolls = []
        for i, (x, w) in enumerate(((-.62, 1.30), (.46, .74), (1.24, .74))):
            b = P.box(R, (w, .74, .74), (0, 0, 0), P.vary(oak, .12), bevel=.045, seg=5); hub = bpy.data.objects.new('hub', None); R.sc.collection.objects.link(hub); b.parent = hub
            for k, row in enumerate(faces):                                  # front, top, back: a turn of 90° brings the next one to the front
                h = bpy.data.objects.new('face', None); R.sc.collection.objects.link(h); h.parent = hub; h.rotation_euler.x = -k * math.pi / 2
                o = R.text(row[i], (0, -.3715, -.175), .50, ink, depth=.0035); o.parent = h
            hub.location = (x, 0, .40); rolls.append(hub)
        P.box(R, (3.02, .98, .10), (.19, 0, -.035), nut, bevel=.03); P.box(R, (3.02, .07, .16), (.19, -.455, .05), nut, bevel=.025); P.box(R, (3.02, .07, .16), (.19, .455, .05), nut, bevel=.025)
        R.ground('#7A3018').location.z = -.085; R.cam((0.19, -9.2, 2.3), aim=(.19, 0, .36), lens=98)

        def roll(f):
            for i, h in enumerate(rolls):
                a = sum(ease((f - 12 * k - i * 1.6) / 8.5) for k in (0, 1)); h.rotation_euler.x = a * math.pi / 2
                u = a % 1; h.location.z = .40 + .155 * math.sin(math.pi * u)                  # a cube stands a little higher while it rolls over its edge
        return roll
    if PART == 'letter':
        R.soft((-3.6, 2.6, 1.5), size=.8, power=170, color='#FFE2BD', aim=(0, 0, 0), shine=False); paper = P.bumpy(R.paint('#D9B98A', .85), 46, .22, .005, 4)
        hub = bpy.data.objects.new('hub', None); R.sc.collection.objects.link(hub); W, H = 1.28, .82

        def leaf(pts, z, t=.016):                                            # one flap of the envelope
            n = len(pts); o = R.grid('leaf', [(x, y, z + (q if len(p) > 2 else 0)) for p in pts for x, y, q in [(*p, 0)[:3]]], [tuple(range(n))], mat=[paper], smooth=False)
            m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness, m.offset = t, 1; e = o.modifiers.new('e', 'BEVEL'); e.width, e.segments = .004, 2; o.parent = hub; return o
        b = P.box(R, (2 * W, 2 * H, .020), (0, 0, .012), paper, bevel=.006); b.parent = hub
        for s in (-1, 1): leaf([(s * W, -H), (s * W, H), (s * .10, .02)][::s], .024)
        leaf([(-W, -H), (W, -H), (.10, .10), (-.10, .10)], .036); leaf([(W, H), (-W, H), (-.13, -.16), (0, -.24), (.13, -.16)], .056, .022)
        wax = P.bumpy(R.paint('#9A1A12', .36, coat=.3, Subsurface_Weight=.12, Subsurface_Scale=.03), 7, .10, .01, 3)
        o = R.lathe([(0, .030, 0), (.10, .032, 0), (.165, .030, 0), (.180, .046, 0), (.205, .058, 0), (.250, .056, 0), (.290, .036, 0), (.305, .008, 0), (.300, 0, 0)], [wax], seg=160)
        for v in o.data.vertices:                                            # wax runs out unevenly round the stamp
            r, a = math.hypot(v.co.x, v.co.y), math.atan2(v.co.y, v.co.x); q = 1 + max(0, r - .18) / .12 * (.07 * math.sin(3 * a + 1) + .05 * math.sin(5 * a + .4) + .03 * math.sin(8 * a)); v.co.x *= q; v.co.y *= q
        o.location = (0, -.12, .078); o.parent = hub
        for k in range(8):                                                   # a plain eight-petal mark, no real coat of arms
            a = k * math.pi / 4; l = P.line(R, [(.030 * math.cos(a), .030 * math.sin(a), .034), (.075 * math.cos(a), .075 * math.sin(a), .040), (.130 * math.cos(a), .130 * math.sin(a), .034)], .013, wax); l.parent = o
        hub.rotation_euler.z = math.radians(-7); R.ground('#7A3018'); R.cam((0, -5.0, 7.2), aim=(0, -.02, 0), lens=98)
        return None
    if PART == 'flag':
        m = P.bumpy(R.paint('#FFFFFF', .72, Subsurface_Weight=.10, Subsurface_Scale=.05), 260, .10, .003, 2); t = m.node_tree; n = t.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(os.path.join(HERE, 'flag-mn.png'))
        uv = t.nodes.new('ShaderNodeTexCoord'); t.links.new(uv.outputs['UV'], n.inputs['Vector']); hs = t.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = 1.18; t.links.new(n.outputs['Color'], hs.inputs['Color']); t.links.new(hs.outputs['Color'], t.nodes['Principled BSDF'].inputs['Base Color'])
        R.soft((-3.2, -3.4, 3.4), size=1.4, power=170, color='#FFF6EA', aim=(1.1, 0, 2.0), shine=False); white = R.paint('#F1E7DA', .35, coat=.3)
        R.lathe([(0, 0, 0), (.034, 0, 0), (.030, 2.66, 0), (0, 2.66, 0)], [white], seg=48); R.lathe([(0, 2.64, 0), (.050, 2.64, 0), (.056, 2.68, 0), (.034, 2.71, 0), (.066, 2.76, 0), (.072, 2.80, 0), (.050, 2.86, 0), (.016, 2.92, 0), (0, 2.98, 0)], [brass], seg=64)
        nx, nz, held = 96, 48, []; L, D, top = 2.20, 1.10, 2.56

        def wave(f):
            for o in held: R.drop(o)
            held.clear(); w = 2 * math.pi * f / 24; V, F, UV = [], [], []
            for j in range(nz + 1):
                for i in range(nx + 1):
                    u, v = i / nx, j / nz; g = u ** .8
                    y = g * (.230 * math.sin(7.6 * u - w + 1.1 * v) + .085 * math.sin(13.4 * u - 2 * w + 2.4 * v)); x = .036 + L * (.90 * u) - .05 * g * math.sin(7.2 * u - w + 1.6)
                    V.append((x, y - .05 * u, top - D * v - .10 * u * u - .035 * g * math.sin(6.4 * u - w + .5))); UV.append((u, 1 - v))
            for j in range(nz):
                for i in range(nx):
                    a = j * (nx + 1) + i; F.append((a, a + nx + 1, a + nx + 2, a + 1))
            held.append(R.grid('flag', V, F, uv=UV, mat=[m]))
            for z in (.07, .55, 1.03): held.append(P.line(R, [(.036 * math.cos(q), .036 * math.sin(q), top - z) for q in [2 * math.pi * i / 16 for i in range(16)]], .007, brass, closed=True))
        R.cam((2.2, -9, 2.1), aim=(1.0, 0, 1.94), lens=116)
        return wave
    w, d, h = 1.50, 1.02, 1.02; t = .05                                      # the box: light wood, brass corners, a slot in the dark lid
    P.box(R, (w, d, h), (0, 0, h / 2), P.upright(oak), bevel=.03)
    for s in (-1, 1): P.box(R, (w + .16, d / 2 - .03, .09), (0, s * (d / 4 + .035), h + .045), nut, bevel=.022); P.box(R, ((w + .16 - .86) / 2, .075, .09), (s * (.43 + (w + .16 - .86) / 4), 0, h + .045), nut, bevel=.004)
    P.box(R, (.86, .09, .01), (0, 0, h + .006), R.paint('#120806', .9), bevel=0)
    for x in (-1, 1):
        for z in (.09, h - .09): P.box(R, (.20, .012, .20), (x * (w / 2 - .085), -d / 2 - .004, z), brass, bevel=.006)
    P.box(R, (.24, .05, .30), (0, -d / 2 - .02, h - .17), brass, bevel=.02); P.box(R, (.20, .07, .17), (0, -d / 2 - .045, h - .38), brass, bevel=.03)
    slip = P.box(R, (.62, .012, .84), (0, 0, 2), paper, bevel=.003); mark = R.text('?', (0, -.008, -.17), .50, R.paint('#C8321E', .55), depth=.002); mark.parent = slip
    R.ground('#7A3018'); R.cam((1.5, -7.6, 4.4), aim=(0, 0, .86), lens=72)

    def fall(f):
        q = ease(f / 17); slip.location = (0, 0, h + .09 + .42 + .40 - 1.34 * q * q); slip.rotation_euler = (math.radians(-7 * (1 - q)), math.radians(9 * (1 - q)), math.radians(6 * (1 - q)))
    return fall
