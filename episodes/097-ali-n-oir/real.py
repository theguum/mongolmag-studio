"""097 «Аль нь ойр вэ?» Round maps with their real heights: the city one stands in is the middle, two other cities are pins, orange threads show the straight way.
PART = r1 Zamyn-Uud, r2 Murun, r3 Dalanzadgad, r4 Choibalsan; KIND = '' pins only, 'thread' with the threads.
Heights: USGS, Mapzen (engine/relief.py); border of Mongolia: Natural Earth (public domain). Prints WHERE <part> [[left, top] of the pin heads and of their feet, 0…1]."""
import json, math, os
import numpy as np
import bpy
import props3d as P
PART, KIND = os.environ.get('PART', 'r1'), os.environ.get('KIND', ''); GEO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'geo')
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
# middle, radius of the round map (km), height of the pins' feet stretched how much, the two other cities
MAPS = {'r1': ((111.9013, 43.7158), 760, 26, ((106.9177, 47.9188), (116.3972, 39.9075))), 'r2': ((100.16, 49.63), 675, 24, ((106.9177, 47.9188), (104.2810, 52.2864))),
        'r3': ((104.43, 43.57), 850, 28, ((111.7490, 40.8426), (106.9177, 47.9188))), 'r4': ((114.53, 48.07), 2250, 62, ((89.9650, 48.9683), (126.9780, 37.5665)))}


def ll(mid):
    """lon, lat -> km round the middle of a map"""
    def f(lo, la):
        a, b, b0 = math.radians(lo - mid[0]), math.radians(la), math.radians(mid[1]); q = math.sqrt(2 / (1 + math.sin(b0) * math.sin(b) + math.cos(b0) * math.cos(b) * math.cos(a))); return 6371.007 * q * math.cos(b) * math.sin(a), 6371.007 * q * (math.cos(b0) * math.sin(b) - math.sin(b0) * math.cos(b) * math.cos(a))
    return f


def inside(ring, X, Y):
    p = np.array(ring, 'f'); q = np.roll(p, -1, 0); s = np.zeros(X.shape, bool)
    for (x0, y0), (x1, y1) in zip(p, q): c = (y0 > Y) != (y1 > Y); s ^= c & (X < (x1 - x0) * (Y - y0) / (y1 - y0 + 1e-9) + x0)
    return s


def ramp(h, stops):
    c = np.array([[int(s[i:i + 2], 16) / 255 for i in (1, 3, 5)] for _, s in stops]); p = [a for a, _ in stops]; return np.stack([np.interp(h, p, c[:, j]) for j in range(3)], -1)


def scene(R):
    mid, rad, lift, far = MAPS[PART]; ring = json.load(open(os.path.join(GEO, 'mn.json')))[PART]['parts'][0][0]; W = 3.4; d = np.load(os.path.join(GEO, PART + '.npz')); wide = (d['z'].shape[1] - 1) * float(d['step']); k = W / (2 * rad)
    R.light('wooden_studio_15', power=.50, turn=60, tint='#FFF3E8'); R.sun(turn=-62, height=26, power=3.5, color='#FFE0BE', soft=3); R.soft((-3.6, -3.4, 3.2), size=2.4, power=90, color='#FFF0DE', aim=(0, 0, 0), shine=False)
    def paint(z, slope, X, Y):
        h = np.clip(z / 4200, 0, 1); own = ramp(h, ((0, '#E9B974'), (.20, '#E2A35C'), (.38, '#C9793F'), (.60, '#9C563A'), (.80, '#E9DCCB'), (1, '#FFFFFF'))); out = ramp(h, ((0, '#A79A86'), (.20, '#A08A74'), (.38, '#8A7263'), (.60, '#6F5A52'), (.80, '#D9D2CA'), (1, '#FFFFFF')))
        c = np.where(inside(ring, X, Y)[..., None], own, out); c = c * (1 - np.clip(slope * 2.2, 0, .22))[..., None]; return np.where((z <= 1)[..., None], np.array([.235, .43, .515]), c)
    edge = [[[(rad * .985 * math.cos(2 * math.pi * i / 480), rad * .985 * math.sin(2 * math.pi * i / 480)) for i in range(480)]]]
    o, f = P.relief(R, os.path.join(GEO, PART + '.npz'), wide * k, lift=lift, lo=0, hi=4200, cut=edge, base=.16, paint=paint, sm=.7, side='#7A4E34', water='#3C6E84'); L = ll(mid)
    # the border of Mongolia as a pale cord that follows the land
    run, runs = [], []
    for a, b in zip(ring, ring[1:] + ring[:1]):
        n = max(1, int(math.dist(a, b) / (rad * .008)))
        for t in range(n):
            p = (a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n)
            if math.hypot(*p) < rad * .968: run.append(p)
            elif run: runs.append(run); run = []
    if run: runs.append(run)
    if len(runs) > 1 and math.dist(runs[0][0], runs[-1][-1]) < rad * .05: runs[0] = runs.pop() + runs[0]
    cord = P.bumpy(R.paint('#FFF1DC', .7), 200, .4, .003, 3)
    for r in runs:
        if len(r) < 4: continue
        z = [f(*p)[2] for p in r]; z = [max(z[max(0, i - 2):i + 3]) for i in range(len(z))]; z = [sum(z[max(0, i - 3):i + 4]) / len(z[max(0, i - 3):i + 4]) for i in range(len(z))]; P.line(R, [(p[0] * k, p[1] * k, h + .007) for p, h in zip(r, z)], .0085, cord)
    feet = [f(0, 0)] + [f(*L(*q)) for q in far]; top = max(p[2] for p in feet) + .25; heads = []
    for i, p in enumerate(feet):
        r = .062 if i == 0 else .050; P.line(R, [(p[0], p[1], p[2] - .02), (p[0], p[1], top)], .0125, R.paint('#F4EDE2', .35, coat=.4)); b = R.mesh('uv_sphere', R.paint('#E8421E' if i == 0 else '#F6EBDA', .20, coat=.7), segments=56, ring_count=28, radius=r); b.location = (p[0], p[1], top); heads.append((p[0], p[1], top))
    if KIND == 'thread':
        wool = P.bumpy(R.paint('#F2541F', .72, Sheen_Weight=.3), 240, .5, .004, 3)
        for q in heads[1:]: a = Vector(heads[0]); b = Vector(q); P.line(R, [tuple(a.lerp(b, t / 30) - Vector((0, 0, .020 * math.sin(math.pi * t / 30)))) for t in range(31)], .0125, wool)
    R.ground('#7A3018'); R.contrast('Medium High Contrast', -.04); R.cam((0, -6.9, 6.0), aim=(0, -.02, .10), lens=86)
    bpy.context.view_layer.update(); pts = [world_to_camera_view(R.sc, R.sc.camera, Vector(p)) for p in heads + [tuple(p) for p in feet]]; print('WHERE', PART, json.dumps([[round(v.x, 4), round(1 - v.y, 4)] for v in pts]))
