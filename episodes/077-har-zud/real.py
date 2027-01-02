# three winters on one piece of steppe for 077 «Цас ороогүй байхад яагаад зуд болдог вэ?»: the same place, the same camera, so that one melts into the other
# PART=bare|white|iron bash engine/real3d.sh episodes/077-har-zud/real.py <out.png> --size 1000x600 --samples 40;  PART=eat ... <folder> --frames 0-4      (ground: dry_ground_01, light: plains_sunset; Poly Haven, CC0)
import math, os
from mathutils import noise, Vector
import props3d as P
PART = os.environ.get('PART', 'bare')
W, D, H = 2.9, 1.5, .34                                                   # the block
river = lambda y: .92 + .13 * math.sin(2.6 * y + .6)                      # a brook crosses it


def hill(x, y):
    d = abs(x - river(y)) / .20
    bank = max(0, 1 - d * d) ** .5 if d < 1 else 0
    return .055 * noise.noise(Vector((x * 1.3, y * 1.3, 3))) + .012 * noise.noise(Vector((x * 7, y * 7, 1))) - .12 * bank


def top(R, name, f, mat, side=None, low=-H, n=230):
    """a surface over the whole block, with cut sides"""
    m = round(n * D / W); V = [((i / n - .5) * W, (j / m - .5) * D, 0) for j in range(m + 1) for i in range(n + 1)]
    V = [(x, y, f(x, y)) for x, y, _ in V]
    F = [(a, a + 1, a + n + 2, a + n + 1) for j in range(m) for a in (j * (n + 1) + i for i in range(n))]
    o = R.grid(name, V, F, mat=[mat])
    if side:
        E = [i for i in range(n + 1)] + [j * (n + 1) + n for j in range(1, m + 1)] + [m * (n + 1) + i for i in range(n - 1, -1, -1)] + [j * (n + 1) for j in range(m - 1, 0, -1)]
        q, lo = len(E), (lambda x, y: low) if not callable(low) else low
        R.grid(name + ' side', [V[e] for e in E] + [(V[e][0], V[e][1], lo(V[e][0], V[e][1])) for e in E], [(i, (i + 1) % q + 0, (i + 1) % q + q, i + q) for i in range(q)], mat=[side], smooth=False)
    return o


def scene(R):
    R.light('plains_sunset', power=1.0, turn=210, tint='#B4CEFF')
    R.sun(turn=-64, height=20, power=4.2, color='#FFC79A', soft=2)
    R.soft((-2.5, -5, 4), size=3, power=90, color='#DDE9FF', aim=(0, 0, 0), shine=False)
    earth = P.bumpy(R.paint('#4B3023', .95), 16, .8, .03, 8)
    top(R, 'land', hill, R.skin('dry_ground_01', 1.1, tint='#D2B08C', bump=1.2), earth)
    snowy = PART in ('white', 'eat')
    ic = P.ice(R, 3, 3.4, deep='#4F93AE', light='#BFE2EC')
    P.box(R, (.62, D * .998, .16), (.92, 0, -.055 - .08), ic, 0)
    free = lambda rn: (lambda x, y: None if abs(x - river(y)) < .24 else (x, y, hill(x, y) - .005))(rn.uniform(-W / 2 + .03, W / 2 - .03), rn.uniform(-D / 2 + .03, D / 2 - .03))
    P.grass(R, dict(bare=900, eat=3600, white=300, iron=4200)[PART], free, h=dict(bare=(.03, .09), white=(.05, .1)).get(PART, (.07, .17)))
    lay, deep = 0, lambda x, y: 0
    sx, sy = -.42, -.02                                                   # where the sheep stands
    if snowy:
        sn = P.bumpy(R.paint('#EEF4FA', .72, Subsurface_Weight=.2, Subsurface_Scale=.04), 30, .45, .015, 8)
        t = dict(eat=.045, white=.36)[PART]
        def deep(x, y):
            g = hill(x, y); k = noise.fractal(Vector((x * 1.4, y * 1.4, 7)), .9, 2.1, 4)
            z = (g if PART != 'white' else -.02) + t * (1 + .28 * k)
            d = math.hypot((x - sx) / .62, (y - sy) / .34)
            return z - (.10 * max(0, 1 - d * d) if PART == 'white' else 0)
        top(R, 'snow', deep, sn, sn, lambda x, y: hill(x, y) - .002)
    if PART == 'iron':
        gl = P.frost(R, 4); P.bumpy(gl, 9, .2, .02, 6)
        top(R, 'ice', lambda x, y: .125 + .010 * noise.noise(Vector((x * 3, y * 3, 5))), gl, gl, lambda x, y: min(hill(x, y), .05) + .002)
    z, thin = dict(bare=-.008, eat=.004, white=.07, iron=.125)[PART], 1 if PART == 'eat' else .86
    G = [1 - .075 * (1 - math.cos(2 * math.pi * f / 8)) for f in range(5)] if PART == 'eat' else [dict(bare=.42, white=.10, iron=.92)[PART]]
    herd = [P.beast(R, 'sheep', at=(sx, sy, z), size=1.1, turn=-16, graze=g, thin=thin) for g in G]
    R.ground('#33262F').location.z = -H
    R.contrast('High Contrast', -.1)
    R.cam((-1.5, -6.0, 2.9), aim=(.13, -.02, .13), lens=69)
    if PART == 'eat':                                                      # frames 0-4: it takes a bite of snow; 5, 6, 7 are the same pictures as 3, 2, 1
        return P.flip(herd)
