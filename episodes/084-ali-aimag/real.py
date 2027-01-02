# 084: the provinces of Mongolia as one wooden puzzle on a tray, and the four asked pieces by themselves, seen from above without perspective (so a piece fits anywhere).
#   PART=map  --frames 0-4     the puzzle with four empty places; frame n = the first n asked pieces are in
#   PART=piece N=0..3          one asked piece, as large as the picture allows
import json, os, sys
sys.path.insert(0, 'engine')
import props3d as P
G = json.load(open('episodes/084-ali-aimag/shapes.json')); K = 1 / 600; H = .075
ASK = ['Hovsgel', 'Ömnögovi', 'Dornod', 'Orkhon']; ONE = ASK[:3] + ['orkhon1']


def mats(R, t=.8, b=1.2):
    oak = P.vary(R.skin('oak_veneer_03', tile=.8, tint='#F0C994', bump=1.2), .16); hot = P.vary(R.skin('oak_veneer_03', tile=t, tint='#FF6434', bump=b), .08)
    return oak, hot, R.skin('black_walnut_veneer_02', tile=1.1, tint='#A57C66', bump=1), R.paint('#0F5FA0', .1, coat=1)


def look(R):
    R.light('wooden_studio_15', power=.5, turn=60, tint='#FFF1E2'); R.soft((-3.4, 2.4, 3.1), size=1.5, power=330, color='#FFE6CC', aim=(0, 0, 0)); R.soft((3.6, -2.6, 3.4), size=2.6, power=70, color='#FFB98A', aim=(0, 0, 0)); R.contrast('Medium High Contrast', -.05)


def span(n):
    X = [p for q in G[n]['parts'] for p in q[0]]; x, y = zip(*X); return (min(x) + max(x)) / 2, (min(y) + max(y)) / 2, max(x) - min(x), max(y) - min(y)


def scene(R):
    n = ONE[int(os.environ.get('N', 0))] if os.environ.get('PART') == 'piece' else ''
    oak, hot, tray, water = mats(R, *((.10, .5) if n == 'orkhon1' else ())); look(R)
    flat = {'orkhon1': .020}                                                # the smallest one by itself: thinner, so that its outline is seen
    put = lambda n, m, mid=(0, 0): [P.piece(R, G[n]['parts'], K, flat.get(n, H), m, .004 if n not in flat else .002, mid=mid)] + ([P.piece(R, G['nuur']['parts'], K, H - .022, water, .003, mid=mid)] if n == 'Hovsgel' else [])
    if os.environ.get('PART') == 'piece':
        cx, cy, w, h = span(n); put(n, hot, (cx, cy)); R.ground('#8E3A20')
        a = R.sc.render.resolution_x / R.sc.render.resolution_y; W = max(w * K * 1.24, (h * K * .883 + flat.get(n, H)) * (1.3 if n not in flat else 1.5) * a); P.fromabove(R, W); print('WIDTH', n, round(W, 4), 'middle km', round(cx, 1), round(cy, 1)); return
    b = P.piece(R, G['rim1']['parts'], K, .06, tray, .02, at=(0, 0, -.06)); ring = [[G['rim1']['parts'][0][0], G['rim0']['parts'][0][0]]]; P.piece(R, ring, K, .1, tray, .016); R.ground('#8E3A20').location.z = -.06
    for n in G:
        if n not in ASK + ['orkhon1', 'nuur', 'rim0', 'rim1']: put(n, oak)
    L = [put(n, hot) for n in ASK]; P.fromabove(R, 4.5, aim=(0, 0, 0))

    def frame(f):
        for i, o in enumerate(L):
            for x in o: x.hide_render = i >= f
    return frame
