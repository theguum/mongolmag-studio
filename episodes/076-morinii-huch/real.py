# real-light objects for 076 «Нэг морь хэдэн морины хүчтэй вэ?» (horse_statue_01, oak_veneer_03, black_walnut_veneer_02, light: wooden_studio_15; Poly Haven, CC0)
# PART=horse  bash engine/real3d.sh episodes/076-morinii-huch/real.py <folder> --frames 0-23 --size 560x620 --samples 36      one horse, turns slowly to and fro (7-17 are the same pictures as 5-0 and 23-19)
# PART=dial   ... <out.png> --size 900x900 --samples 64      a brass gauge 0..16 without its needle;   PART=needle ... the same size, the needle alone, pointing straight up
# PART=steps  ... <folder> --frames 0-26 --size 620x600 --samples 36      a wooden person runs up the stairs (5 hops of 5 frames, then it stands)
import math, os
import bpy
import props3d as P
PART = os.environ.get('PART', 'horse')
INTER = '/usr/share/fonts/opentype/inter/InterDisplay-%s.otf'


def horse(R):
    R.light('wooden_studio_15', power=.55, turn=60, tint='#FFE6D2')
    R.soft((-3, -3.2, 3.2), size=1.8, power=170, color='#FFF1E2', aim=(0, 0, .5))
    R.soft((3, 1.2, 1.6), size=1.5, power=170, color='#FF8A4A', aim=(0, 0, .5))
    h = R.obj('horse_statue_01', at=(0, 0), size=1, turn=int(os.environ.get('TURN', 0)))
    R.ground('#5A2018')
    R.cam((0, -5, 1.05), aim=(0, 0, .485), lens=150)
    b = h.rotation_euler.z
    return lambda f: setattr(h, 'rotation_euler', (0, 0, b + math.radians(18 * math.sin(2 * math.pi * f / 24))))


def word(R, text, x, y, size, mat, font='Bold', z=.03, deep=.004, turn=0):
    c = bpy.data.curves.new('word', 'FONT'); c.body, c.font, c.size, c.align_x, c.align_y, c.extrude = text, bpy.data.fonts.load(INTER % font), size, 'CENTER', 'CENTER', deep
    o = R._add('word', c, (x, y, z)); o.rotation_euler.z = turn; c.materials.append(mat)
    return o


def dial(R):
    """lies on the table and is seen from straight above"""
    R.light('wooden_studio_15', power=.8, turn=60, tint='#FFEFE2')
    R.soft((-2.6, 2.6, 3.4), size=1.8, power=210, color='#FFF3E4', aim=(0, 0, 0)); R.soft((3, -2.2, 1.6), size=1.4, power=120, color='#FF8A4A', aim=(0, 0, 0))
    if PART == 'dial':
        brass, enamel, ink, red = R.paint('#E0A650', .22, metal=1), R.paint('#FBF1E2', .35, coat=.5), R.paint('#43160F', .5), R.paint('#F0532C', .4)
        P.bumpy(brass, 90, .06, .002, 3)
        R.lathe([(0, .0, 1), (.845, .0, 1), (.846, .0, 0), (.850, .045, 0), (.862, .085, 0), (.885, .110, 0), (.920, .120, 0), (.955, .112, 0), (.985, .085, 0), (1, .04, 0), (1, -.10, 0)], [brass, enamel], seg=256)
        at = lambda v, r: (-math.sin(math.radians(120 - 15 * v)) * r, math.cos(math.radians(120 - 15 * v)) * r)
        for i in range(0, 33):
            v, big = i / 2, i % 2 == 0
            a, b = at(v, .775), at(v, .665 if v in (1, 5, 10, 15) else .705 if big else .745)
            P.line(R, [(*a, .002), (*b, .002)], .0135 if v in (1, 5, 10, 15) else .008 if big else .005, red if v >= 14.5 else ink)
        for v in (1, 5, 10, 15):
            word(R, str(v), *at(v, .545), .175, red if v == 15 else ink, 'ExtraBold', .004)
        word(R, 'морины хүч', 0, -.40, .125, ink, 'Bold', .004)
    else:
        red, brass = R.paint('#F0532C', .32, coat=.4), R.paint('#E0A650', .2, metal=1)
        V = [(-.030, -.16, .06), (.030, -.16, .06), (.022, 0, .06), (.0035, .70, .06), (-.0035, .70, .06), (-.022, 0, .06)]
        o = R.grid('needle', V, [(0, 1, 2, 3, 4, 5)], mat=[red], smooth=False); m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = .018
        R.lathe([(0, .135, 0), (.045, .132, 0), (.075, .118, 0), (.090, .095, 0), (.094, .06, 0)], [brass], seg=96)
    R.cam((0, -.02, 7), aim=(0, 0, 0), lens=115)
    if PART == 'dial':
        R.ground('#5A2018').location.z = -.10


def steps(R):
    R.light('wooden_studio_15', power=.6, turn=70, tint='#FFE9DA')
    R.soft((-3.2, -3.4, 4.2), size=2, power=330, color='#FFF1E2', aim=(0, 0, .5)); R.soft((3.4, -.6, 1.8), size=1.6, power=160, color='#FF8A4A', aim=(0, 0, .5))
    oak, wal = R.skin('oak_veneer_03', .8, tint='#FFE7CC'), R.skin('black_walnut_veneer_02', .8, tint='#E8C2A4')
    N, RUN, UP = 6, .40, .27
    for i in range(N):
        P.box(R, (RUN * (N - i) + .02, 1.0, UP), (RUN * (N + i) / 2 - RUN * N / 2, 0, (i + .5) * UP - .03), oak, .004)
        P.box(R, (RUN + .07, 1.06, .05), (RUN * (i + .5) - RUN * N / 2 - .02, 0, (i + 1) * UP - .025), wal, .014)
    who = P.peg(R, R.paint('#F0532C', .38, coat=.35)); who.scale = (.92,) * 3
    R.ground('#5A2018')
    R.cam((-1.9, -6.2, 2.5), aim=(.02, 0, .98), lens=78)
    x = lambda i: RUN * (i + .5) - RUN * N / 2 - .02

    def frame(f):                                                          # 0-24: five hops of 5 frames; 25 lands on the top step, 26 stands there
        i, q = (f // 5, (f % 5) / 5) if f < 25 else (5, 0)
        j, go = math.sin(math.pi * q), min(1, q * 1.15)
        who.location = (x(i) + RUN * go, 0, (i + 1) * UP + (UP * min(1, q * 1.4) if f < 25 else 0) + .18 * j)
        s = 1 if f == 26 else 1 - .10 * (q == 0) + .07 * j
        who.scale, who.rotation_euler.y = (.92 / s ** .5, .92 / s ** .5, .92 * s), math.radians(13 * j)
    return frame


scene = dict(horse=horse, dial=dial, needle=dial, steps=steps)[PART]
