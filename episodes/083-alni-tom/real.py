# 083: two shapes in the same scale, cut from wood: light oak = Mongolia, dark walnut = the other one; the lake is blue resin. Seen from above without perspective.
#   PART=nuur|lux|khuvsgul|iceland|ub|london|mongolia|trio      prints how many units (and km) the picture is wide
import json, os, sys
sys.path.insert(0, 'engine')
import props3d as P
G = json.load(open('episodes/083-alni-tom/shapes.json'))
SC = {'nuur': 1 / 70, 'lux': 1 / 70, 'khuvsgul': 1 / 320, 'iceland': 1 / 320, 'ub': 1 / 100, 'london': 1 / 100, 'mongolia': 1 / 900, 'trio': 1 / 900}


def scene(R):
    oak = R.skin('oak_veneer_03', tile=.8, tint='#F2CC98', bump=1.2); dark = R.skin('black_walnut_veneer_02', tile=.9, tint='#C79A7E', bump=1); water = R.paint('#0F62A6', .1, coat=1)
    R.light('wooden_studio_15', power=.5, turn=60, tint='#FFF1E2'); R.soft((-3.4, 2.4, 3.1), size=1.5, power=330, color='#FFE6CC', aim=(0, 0, 0)); R.soft((3.6, -2.6, 3.4), size=2.6, power=70, color='#FFB98A', aim=(0, 0, 0)); R.contrast('Medium High Contrast', -.05); R.ground('#8E3A20')
    n = os.environ['PART']; k = SC[n]; names = ['france', 'germany', 'spain'] if n == 'trio' else [n]; X = [p for m in names for q in G[m]['parts'] for p in q[0]]; x, y = zip(*X); mid = (min(x) + max(x)) / 2, (min(y) + max(y)) / 2; w, h = max(x) - min(x), max(y) - min(y); T = .11
    for m in names:
        P.piece(R, G[m]['parts'], k, T, water if m == 'nuur' else dark if n in ('lux', 'iceland', 'london', 'trio') else oak, .01, mid=mid)
    if n == 'khuvsgul': P.piece(R, G['khuvsgulnuur']['parts'], k, T - .03, water, .005, mid=mid)
    a = R.sc.render.resolution_x / R.sc.render.resolution_y; W = max(w * k * 1.26, (h * k * .883 + T) * 1.3 * a); P.fromabove(R, W); print('WIDTH', n, round(W / k, 1), 'km')
