"""098 «Монголын хамгийн халуун газар хаана вэ?» The whole of Mongolia with its real heights; the camera flies to the answer.
PART = bare, high (Khuiten peak), cold (Zuungovi, Uvs), low (Nomin Gobi, Govi-Altai: 526.7 m, measured in 2019), hot (Khongor, Darkhan-Uul); KIND = '' three pale pins from above, 'fly' frames 0-25 towards the orange pin, 'end' = the last place.
Heights: USGS, Mapzen (engine/relief.py); border: Natural Earth (public domain). Prints WHERE <part> [[left, top] of the pin heads, 0…1] (fly: of the first and the last picture)."""
import json, math, os
import numpy as np
import bpy
from mathutils import Vector
import props3d as P
PART, KIND = os.environ.get('PART', 'high'), os.environ.get('KIND', ''); KIND = '' if KIND == '0' else KIND; GEO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'geo'); N = 26
# the three places of a question, the number of the answer, and the last place of the camera: turn round the pin, height over the horizon (degrees), distance, how far the pin stands left of the middle
PLACES = {'high': (((87.8192, 49.1458), (97.553, 47.609), (100.60, 51.72)), 0, (-58, 25, 2.5, .15)), 'cold': (((93.7875, 49.9056), (100.16, 50.45), (106.9177, 47.9188)), 0, (34, 31, 2.5, 0)),
          'low': (((115.576, 49.499), (110.11, 44.89), (95.6434, 43.7994)), 2, (-34, 20, 2.4, 0)), 'hot': (((104.43, 43.57), (110.11, 44.89), (105.9364, 49.3072)), 2, (24, 30, 2.5, 0))}


def ll(lo, la, m=(103.8, 46.8)):
    a, b, b0 = math.radians(lo - m[0]), math.radians(la), math.radians(m[1]); q = math.sqrt(2 / (1 + math.sin(b0) * math.sin(b) + math.cos(b0) * math.cos(b) * math.cos(a))); return 6371.007 * q * math.cos(b) * math.sin(a), 6371.007 * q * (math.cos(b0) * math.sin(b) - math.sin(b0) * math.cos(b) * math.cos(a))


def scene(R):
    from bpy_extras.object_utils import world_to_camera_view
    R.light('wooden_studio_15', power=.50, turn=60, tint='#FFF3E8'); R.sun(turn=-62, height=24, power=3.4, color='#FFE0BE', soft=3); R.soft((-3.6, -3.4, 3.2), size=2.4, power=90, color='#FFF0DE', aim=(0, 0, 0), shine=False)
    G = json.load(open(os.path.join(GEO, 'mn.json'))); k = 3.4 / 2560; wal = R.skin('black_walnut_veneer_02', tile=1.4, tint='#8A6450'); P.piece(R, G['plate']['parts'], k, .07, wal, .018, (0, 0, -.07))
    def paint(z, slope, X, Y):
        h = np.clip((z - 500) / 3300, 0, 1); S = ((0, '#EFC581'), (.22, '#DDA05C'), (.45, '#B96E3F'), (.66, '#8C513A'), (.80, '#A98873'), (.90, '#F0E8DE'), (1, '#FFFFFF')); c = np.array([[int(s[i:i + 2], 16) / 255 for i in (1, 3, 5)] for _, s in S]); p = [a for a, _ in S]
        return np.stack([np.interp(h, p, c[:, j]) for j in range(3)], -1) * (1 - np.clip(slope * 1.6, 0, .20))[..., None]
    o, f = P.relief(R, os.path.join(GEO, 'mn.npz'), 3.4, lift=30, lo=500, hi=3800, cut=G['mn']['parts'], base=.045, paint=paint, sm=.6, side='#9A6238', water='#3C6E84')
    pts, ans, last = PLACES.get(PART, ((), 0, (0, 30, 2.5, 0))); heads = []; foot = None
    for i, q in enumerate(pts):
        p = f(*ll(*q)); hit = KIND and i == ans; r = .040; h = .20; P.line(R, [(p[0], p[1], p[2] - .02), (p[0], p[1], p[2] + h)], .0075, R.paint('#F4EDE2', .35, coat=.4)); b = R.mesh('uv_sphere', R.paint('#F2461E' if hit else '#F6EBDA', .20, coat=.7), segments=56, ring_count=28, radius=r); b.location = (p[0], p[1], p[2] + h); heads.append((p[0], p[1], p[2] + h))
        if i == ans: foot = Vector(p)
    R.ground('#7A3018').location.z = -.07; R.contrast('Medium High Contrast', -.05); A0, C0 = Vector((0, -.02, .04)), Vector((0, -5.6, 6.4)); R.cam(tuple(C0), aim=tuple(A0), lens=80); cam = R.sc.camera; cam.data.shift_y = -.20
    d0 = C0 - A0; D0, E0 = d0.length, math.degrees(math.asin(d0.z / d0.length))

    def see(u):
        """u = 0 the whole country … 1 the answer"""
        s = u * u * u * (u * (6 * u - 15) + 10); aim = A0.lerp(foot + Vector((0, 0, .09)), s ** .8 if s else 0); D = math.exp(math.log(D0) + (math.log(last[2]) - math.log(D0)) * s); e = math.radians(E0 + (last[1] - E0) * s); t = math.radians(last[0] * s)
        cam.data.shift_x = last[3] * s; cam.location = aim + D * Vector((math.sin(t) * math.cos(e), -math.cos(t) * math.cos(e), math.sin(e))); cam.rotation_euler = (aim - cam.location).to_track_quat('-Z', 'Y').to_euler()

    def where(name): bpy.context.view_layer.update(); print('WHERE', name, json.dumps([[round(v.x, 4), round(1 - v.y, 4)] for v in (world_to_camera_view(R.sc, cam, Vector(p)) for p in heads)]), flush=True)
    if KIND in ('fly', 'end'): see(1); where(PART + ' end'); see(0); where(PART + ' start')
    if KIND == 'end': see(1)
    elif KIND != 'fly': where(PART)
    return (lambda n: see(min(1, n / (N - 1)))) if KIND == 'fly' else None
