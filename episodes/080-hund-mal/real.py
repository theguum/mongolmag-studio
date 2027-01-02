# felt animals and people for 080 «Нэг монгол хүнд хэдэн мал ногддог вэ?» (props3d: beast, person; light: wooden_studio_15, Poly Haven, CC0)
# PART=five|man|small|big bash engine/real3d.sh episodes/080-hund-mal/real.py <out.png> --size 1080x640 --samples 40      one place, one camera: man + small + big together are the whole herd of 16
# PART=seven ... --size 1080x640;  PART=gers ... --size 1080x640
# PART=walk KIND=sheep|goat|cow|horse|camel ... <folder> --frames 0-11 --size 300x260 --samples 28      one round of walking
import math, os, random
import props3d as P
PART, KIND = os.environ.get('PART', 'five'), os.environ.get('KIND', 'sheep')
SIZE = dict(sheep=.62, goat=.62, cow=1.02, horse=1.06, camel=1.16)
COATS = dict(sheep=['#DCCDB2', '#E4D9C4'], goat=['#EFE6DA', '#6E4B36', '#3B322E'], cow=['#7E3F22'], horse=['#5C301C', '#A9743F'], camel=['#A8743F'])
DEELS = [('#2F5E8C', '#E4642F'), ('#8C2F2A', '#E9B44C'), ('#3E6B4A', '#E4642F'), ('#5A3B73', '#E9B44C'), ('#B5652A', '#2F5E8C'), ('#27486B', '#E9B44C'), ('#7A2B45', '#E9B44C')]


def lamps(R, k=1):
    R.light('wooden_studio_15', power=.75 * k, turn=60, tint='#FFF3E8')
    R.soft((-3.4, -3.0, 3.6), size=2.6, power=300 * k, color='#FFF1E0', aim=(0, 0, .4))
    R.soft((3.4, 2.2, 2.6), size=1.6, power=190 * k, color='#FFB98A', aim=(0, 0, .5))


def put(R, k, x, y, turn, n=0, **kw):
    c = COATS[k][n % len(COATS[k])]
    dark = '#1E1512' if k == 'goat' and c != '#EFE6DA' else ('#F1E6CF' if c == '#A9743F' and k == 'horse' else None)
    return P.beast(R, k, at=(x, y), size=SIZE[k], turn=turn, coat=c, dark=dark, **kw)


# x, y, where it looks, colour, eats: 7 sheep, 6 goats | 2 head of cattle, 1 horse (13 + 3 = 16)
SMALL = [('sheep', -1.62, -.62, 18, 0, 0), ('sheep', -1.02, -1.02, 30, 1, 1), ('goat', -1.90, -.02, -8, 0, 0), ('sheep', -1.22, -.10, 6, 1, 0), ('goat', -.60, -.58, 40, 1, 0), ('sheep', -.46, -1.34, 62, 0, 0), ('goat', -2.05, .58, -12, 2, 0),
         ('goat', .34, -1.26, 128, 0, 0), ('sheep', .98, -1.12, 150, 0, 1), ('sheep', 1.56, -.74, 172, 1, 0), ('goat', .74, -.50, 158, 2, 0), ('goat', 1.36, -.14, 184, 0, 0), ('sheep', 2.06, -.18, 190, 0, 0)]
BIG = [('cow', -1.02, .86, -10, 0, 0), ('horse', .46, 1.02, 192, 0, 0), ('cow', 1.62, .74, 196, 0, .9)]


def scene(R):
    if PART == 'walk':
        lamps(R)
        h = [P.beast(R, KIND, at=(-.02, 0), size=1, turn=-10, step=f / 12) for f in range(12)]
        R.ground('#7A3018'); R.cam((0, -6.4, 1.5), aim=(.02, 0, .50 if KIND != 'camel' else .56), lens=132 if KIND in ('sheep', 'goat') else 116)
        return P.flip(h)
    lamps(R)
    if PART == 'five':                                                     # a person and the five kinds
        P.person(R, at=(0, -.52), size=1.02, turn=-88)
        put(R, 'camel', -.86, .78, -14); put(R, 'horse', 1.02, .66, 196); put(R, 'cow', -1.62, -.10, 4); put(R, 'sheep', -.84, -.92, 24); put(R, 'goat', .92, -.84, 158); put(R, 'goat', 1.72, -.34, 186, 1)
    if PART in ('man', 'all'):
        P.person(R, at=(0, -.52), size=1.02, turn=-88)
    if PART in ('small', 'all'):
        for k, x, y, t, c, g in SMALL: put(R, k, x, y, t, c, graze=g)
    if PART in ('big', 'all'):
        for k, x, y, t, c, g in BIG: put(R, k, x, y, t, c, graze=g)
    if PART == 'seven':                                                    # seven people, one camel
        put(R, 'camel', -.10, .95, -6).scale = (1.50,) * 3
        for i, (d, s) in enumerate(DEELS): P.person(R, at=((i - 3) * .58, -.62 - .10 * math.cos((i - 3) * .9)), size=.86 + .07 * (i * 5 % 3), turn=-90 - (i - 3) * 5, deel=d, sash=s)
    if PART == 'gers':                                                     # four homes, one of them with animals
        for i, (x, y) in enumerate(((-1.86, .62), (-.74, .98), (.38, .98), (1.30, .22))): P.ger(R, at=(x, y), size=1.0 if i < 3 else 1.22, turn=(-14, -4, 4, 10)[i])
        rn = random.Random(4)
        for i in range(15): put(R, ['sheep', 'goat', 'sheep', 'goat', 'sheep'][i % 5], .18 + (i % 5) * .39 + (i // 5) * .10 + rn.uniform(-.07, .07), -.62 - (i // 5) * .30 + rn.uniform(-.05, .05), rn.choice((0, 180)) + rn.uniform(-28, 28), i, fine=.6).scale = (.36,) * 3
        put(R, 'horse', .30, -.22, 12).scale = (.58,) * 3; put(R, 'cow', 1.90, -.42, 196).scale = (.55,) * 3; put(R, 'camel', 1.98, .62, 190).scale = (.72,) * 3
    R.ground('#7A3018')
    R.cam((0, -7.6, 2.75), aim=(0, -.02, .34 if PART != 'seven' else .56), lens=59 if PART != 'seven' else 56)
