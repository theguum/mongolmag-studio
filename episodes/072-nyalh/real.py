# the library shelf of 072, made of real surfaces (Poly Haven, CC0: leather fabric_leather_02, wood black_walnut_veneer_02, light wooden_studio_15)
# PART=books: ten old leather books side by side, seen straight from the front, see-through background: --size 2000x420, then cut.py makes book0.webp … book9.webp
# PART=shelf: the empty shelf behind them: --size 1500x900
import math, os
PART = os.environ.get('PART', 'books')
# leather colour, width / height, raised bands, colour of the title patch
BOOKS = [('#B5502E', .34, 4, '#3A1512'), ('#7E2A1C', .30, 5, '#2A0E0E'), ('#E8C9A4', .36, 4, '#8E2F1C'), ('#4A1D1C', .40, 5, '#B5502E'), ('#D9733C', .29, 3, '#4A1D1C'),
         ('#9A6A45', .33, 4, '#3A1512'), ('#F0DCC0', .28, 5, '#B5502E'), ('#641F1A', .37, 4, '#D9A05C'), ('#C98A55', .41, 5, '#5A1E18'), ('#A83C22', .31, 3, '#F0DCC0')]


def book(R, x, color, w, bands, patch):
    """the back of an old bound book: rounded leather, raised bands with gold lines, a title patch"""
    H, n, m, D = 1, 260, 40, .5
    leather = R.skin('fabric_leather_02', tile=.55, tint=color, bump=.7)
    label, gold = R.skin('fabric_leather_02', tile=.4, tint=patch, bump=.4), R.paint('#E9B45C', .28, metal=1)
    Z = [.13 + .74 * i / (bands - 1) for i in range(bands)]
    V, F, M = [], [], []
    for j in range(n + 1):
        v = j / n
        bump = sum(math.exp(-((v - z) / .0125) ** 2) for z in Z)
        end = min(v, 1 - v)
        r = 1 - .10 * math.exp(-end / .012) + .0                          # head and tail turn in a little
        for i in range(m + 1):
            a = -math.pi / 2 + math.pi * i / m
            X, Y = math.sin(a), -math.cos(a) ** .8 if abs(math.cos(a)) > 1e-6 else 0
            V.append((x + X * (w / 2 * (1 - .05 * (1 - r) / .1)) , Y * (w * .30 * r + .018 * bump), v * H))
    for j in range(n):
        v = (j + .5) / n
        k = 0
        d = min(abs(v - z) for z in Z)
        if .0165 < d < .0215 or .022 < v < .030 or .970 < v < .978:
            k = 2
        hi, lo = Z[-1], Z[-2]
        if lo + .04 < v < hi - .04:
            k = 1
        if lo + .034 < v < lo + .040 or hi - .040 < v < hi - .034:
            k = 2
        for i in range(m):
            a = j * (m + 1) + i
            F.append((a, a + 1, a + m + 2, a + m + 1)); M.append(k)
    R.grid('book', V, F, mat=[leather, label, gold], which=M)
    # the block behind, so light does not fall through
    R.grid('back', [(x - w / 2, 0, 0), (x + w / 2, 0, 0), (x + w / 2, D, 0), (x - w / 2, D, 0), (x - w / 2, 0, H), (x + w / 2, 0, H), (x + w / 2, D, H), (x - w / 2, D, H)],
           [(0, 4, 7, 3), (1, 2, 6, 5), (4, 5, 6, 7)], mat=[leather], smooth=False)


def ortho(R, w, z):
    c = R.cam((0, -6, z), aim=(0, 0, z), lens=50)
    c.data.type, c.data.ortho_scale = 'ORTHO', w


def scene(R):
    R.light('wooden_studio_15', power=.55, turn=60, tint='#FFE6D6')
    if PART == 'books':
        R.soft((-3.2, -3.2, 3), size=1, power=330, color='#FFE9DA', aim=(0, 0, .5))
        R.soft((3.6, -1.6, 1), size=.7, power=70, color='#FF9A68', aim=(0, 0, .5))
        for i, b in enumerate(BOOKS):
            book(R, -2.25 + i * .5, *b)
        ortho(R, 5, .5)
    else:
        wood = R.skin('black_walnut_veneer_02', tile=1.6, tint='#B98868')
        def box(x, y, z, a, b, c):
            return R.grid('b', [(x + i * a / 2, y + j * b / 2, z + k * c / 2) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)],
                          [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat=[wood], smooth=False)
        box(0, .62, 1.5, 5.8, .06, 3.8)
        for i in range(4):
            m = box(0, .1, i - .05, 5.8, 1.1, .1).modifiers.new('r', 'BEVEL'); m.width, m.segments = .014, 3
        R.soft((-2.2, -5.5, 2.6), size=1.6, power=560, color='#FFE2CE', aim=(0, 0, 1.3))
        R.soft((3.4, -4.5, 1.2), size=1.2, power=70, color='#FF9A68', aim=(0, 0, 1.3))
        ortho(R, 5, 1.4)                                                  # 200 px of the 1000 px card = one shelf; boards at 180, 380, 580
