# 071: the lens of the shark's eye, cut open (frames 0-11: closed -> open), and a ger
# PART=lens bash engine/real3d.sh episodes/071-akul/real.py <folder> --frames 0-11 --size 460x460 --samples 40
# PART=ger  bash engine/real3d.sh episodes/071-akul/real.py <out.png> --size 760x440 --samples 48        (light: Poly Haven wooden_studio_15, CC0)
import math, os
import bpy
import props3d as P

C = ['#2E6E86', '#9ED2E0', '#3F8AA3', '#B4DFE9', '#5BA3B8', '#CBEBF2', '#86C4D4']
E = [.30, .42, .54, .66, .78, .90, 1.0]


def lens(R):
    R.light('wooden_studio_15', power=.9, turn=20, tint='#CFE8FF')
    R.soft((-3, -4, 3.5), size=2, power=420, color='#F2FBFF', aim=(0, 0, 0))
    R.soft((4, -1, 1), size=1.4, power=260, color='#FF9A5A', aim=(0, 0, 0))
    wet = R.paint(C[-1], .1, coat=.8, Subsurface_Weight=.55, Subsurface_Scale=.25)
    cut = [R.paint(c, .34, coat=.12, Subsurface_Weight=.5, Subsurface_Scale=.22) for c in C]
    core = R.paint('#FF5A2C', .1, coat=1, Subsurface_Weight=.4, Subsurface_Scale=.1, Emission_Strength=.75)
    core.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, .12, .02, 1)
    R.mesh('uv_sphere', core, segments=96, ring_count=48, radius=.25)
    d = bpy.data.lights.new('c', 'POINT'); d.energy, d.color, d.shadow_soft_size = 0, (1, .25, .06), .25
    glow, old = R._add('c', d), []
    R.cam((0, -7, 1.6), aim=(0, 0, 0), lens=108)

    def frame(f):
        while old:
            bpy.data.objects.remove(old.pop())
        q = f / 11; w = 104 * (q * q * (3 - 2 * q))
        A, B, n, m = math.radians(-78 - w / 2), math.radians(-78 + w / 2), 200, 120      # the opening looks at the camera, a little to the right
        V, F = [], []
        for j in range(m + 1):
            th = math.pi * j / m
            V += [(math.sin(th) * math.cos(a), math.sin(th) * math.sin(a), math.cos(th)) for a in (B + (A + 2 * math.pi - B) * k / n for k in range(n + 1))]
        for j in range(m):
            F += [(a, a + n + 1, a + n + 2, a + 1) for a in range(j * (n + 1), j * (n + 1) + n)]
        old.append(R.grid('skin', V, F, mat=[wet]))
        for a in (A, B) if f else ():                                      # two cut faces; every second layer stands a little deeper
            r0 = .25
            for i, r1 in enumerate(E):
                d_ = (.012 if i % 2 else 0) * (1 if a == B else -1)
                V = [(r * math.sin(th) * math.cos(a) - d_ * math.sin(a), r * math.sin(th) * math.sin(a) + d_ * math.cos(a), r * math.cos(th)) for r in (r0, r1) for th in (math.pi * j / m for j in range(m + 1))]
                old.append(R.grid('cut', V, [(j, j + 1, j + m + 2, j + m + 1) for j in range(m)], mat=[cut[i]], smooth=False)); r0 = r1
        d.energy, glow.location = 9 * q, (.33 * math.cos((A + B) / 2), .33 * math.sin((A + B) / 2), 0)
    return frame


def scene(R):
    if os.environ.get('PART') == 'lens':
        return lens(R)
    R.light('wooden_studio_15', power=.55, turn=70, tint='#D6C4FF')
    R.contrast('Medium High Contrast', .1)
    R.soft((-7, -8, 7), size=4, power=1500, color='#FFEEDC', aim=(0, 0, 1))
    R.soft((8, 1, 4), size=3, power=1100, color='#FF8A4A', aim=(0, 0, 1))
    P.ger(R, turn=-14, glow=160)
    R.ground('#3A1420')
    R.cam((0, -17, 2.5), aim=(0, 0, 1.45), lens=82)
