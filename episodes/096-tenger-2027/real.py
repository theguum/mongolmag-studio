# The sky of 2027 for 096 «2027 онд тэнгэрт юу болох вэ?»: a full moon behind a felt ger, two moons in their true proportion, turning Mars, the Moon beside Jupiter,
# the shadow of the Moon crossing Egypt on a globe (true proportions of Moon, Earth and shadow), a ger in a summer night.
# PART=hook|moons|jup|night bash engine/real3d.sh episodes/096-tenger-2027/real.py <out.png> --size WxH --samples N;  PART=mars ... <folder> --frames 0-47;  PART=eclipse ... --frames 0-15 (the globe with the running shadow; the Moon itself is not in it);  PART=emoon ... <out.png> (the Moon of that scene alone: the page moves it)
# Surfaces of Moon, Mars, Jupiter: Solar System Scope (CC BY 4.0); Earth: NASA Blue Marble (public domain); light and materials: Poly Haven (CC0)
import bpy, math, os
import props3d as P
from mathutils import Matrix, Vector
PART = os.environ.get('PART', 'hook'); HERE = os.path.dirname(os.path.abspath(__file__)); AS = os.path.join(HERE, '..', '..', 'engine', 'assets')


def ep(name):
    """the scene file of another film, for its helpers"""
    import importlib.util as u
    q = u.spec_from_file_location(name.replace('-', '_'), os.path.join(HERE, '..', name, 'real.py')); m = u.module_from_spec(q); q.loader.exec_module(m); return m


D = lambda lo, la: Vector((math.cos(math.radians(la)) * math.cos(math.radians(lo)), math.cos(math.radians(la)) * math.sin(math.radians(lo)), math.sin(math.radians(la))))


def ball(R, tex, r=1, rough=.92, bump=.0, bright=0, contrast=0, sat=1, n=256, m=128):
    """a globe with a map of the whole surface: longitude 0 looks to +x, north is up"""
    V, uv, F = [], [], []
    for j in range(m + 1):
        for i in range(n + 1): lo, la = -180 + 360 * i / n, -90 + 180 * j / m; V.append(tuple(D(lo, la) * r)); uv.append((i / n, j / m))
    F = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]
    c = R.paint('#FFFFFF', rough); t = c.node_tree; b = t.nodes['Principled BSDF']; a, g, h = t.nodes.new('ShaderNodeTexImage'), t.nodes.new('ShaderNodeBrightContrast'), t.nodes.new('ShaderNodeHueSaturation')
    a.image = bpy.data.images.load(os.path.join(AS, tex)); g.inputs['Bright'].default_value, g.inputs['Contrast'].default_value, h.inputs['Saturation'].default_value = bright, contrast, sat
    t.links.new(a.outputs['Color'], g.inputs['Color']); t.links.new(g.outputs['Color'], h.inputs['Color']); t.links.new(h.outputs['Color'], b.inputs['Base Color'])
    if bump: k = t.nodes.new('ShaderNodeBump'); k.inputs['Distance'].default_value, k.inputs['Strength'].default_value = bump * r, .9; t.links.new(a.outputs['Color'], k.inputs['Height']); t.links.new(k.outputs['Normal'], b.inputs['Normal'])
    return R.grid('ball', V, F, uv=uv, mat=[c])


def face(o, lo=0, la=0, at=(0, 0, 0), roll=0):
    """the point (lo, la) of the globe looks at the camera, which stands at -y"""
    o.matrix_world = Matrix.Translation(at) @ Matrix.Rotation(math.radians(roll), 4, 'Y') @ Matrix.Rotation(math.radians(la), 4, 'X') @ Matrix.Rotation(math.radians(-90 - lo), 4, 'Z'); return o


def spot(R, p):
    """where a point stands in the picture (left, top, 0…1) and how large one unit is there (part of the picture's width)"""
    from bpy_extras.object_utils import world_to_camera_view as see
    c = R.sc.camera; a = see(R.sc, c, Vector(p)); b = see(R.sc, c, Vector(p) + c.matrix_world.to_3x3() @ Vector((1, 0, 0))); return a.x, 1 - a.y, b.x - a.x


def table(R, k=1):
    R.light('wooden_studio_15', power=.34 * k, turn=60, tint='#FFF3E8'); R.soft((-4.2, -4.6, 3.4), size=1.5, power=900 * k, color='#FFF4E6', aim=(0, 0, .5), shine=False); R.soft((3.8, 2.6, 2.0), size=1.6, power=260 * k, color='#FF9A62', aim=(0, 0, .5), shine=False); R.contrast('Medium High Contrast', 0)


def hook(R):
    """the full moon stands behind a small felt ger on a round piece of the steppe"""
    L = ep('L048-gazar-hudlult'); R.light('plains_sunset', power=.46, turn=210, tint='#DCD6EE'); R.sun(turn=-58, height=24, power=3.0, color='#FFE0BC', soft=2); R.soft((-2.5, -5, 3), size=3, power=70, color='#FFE9DA', aim=(0, 0, .6), shine=False); R.soft((3.4, 2.0, 1.2), size=1.4, power=120, color='#FF8A55', aim=(0, 0, .6), shine=False); R.contrast('Medium High Contrast', .0)
    hill = L.turf(R, rad=1.35, H=.26, seed=4, n=9000, keep=lambda x, y: math.hypot(x + .44, y + .24) > .53, hgt=(.022, .060)); P.ger(R, at=(-.44, -.24, hill(-.44, -.24) - .012), size=1.0, turn=-16, glow=30)
    mo = face(ball(R, 'planets/moon.jpg', 1.06, bump=.020, bright=.16, contrast=.26, sat=.35), 0, 0, (.20, 1.20, 1.04)); R.soft((-3.2, -5.2, 2.6), size=1.8, power=900, color='#FFF6EA', aim=(.20, 1.20, 1.04), shine=False, only=[mo]); P.beast(R, 'horse', at=(.58, -.50), size=.56, turn=-30, coat='#E6DAC8', dark='#6B5A4C', graze=1); R.ground('#7A3018').location.z = -.26
    R.cam((0, -8.2, 2.05), aim=(0, 0, .78), lens=82)


def moons(R):
    """the nearest and the farthest full moon of the year in their true proportion: 405 979 : 357 644"""
    table(R); a, b = .88, .88 * 357644 / 405979
    for r, x in ((a, -.94), (b, 1.02)): face(ball(R, 'planets/moon.jpg', r, bump=.020, bright=.10, contrast=.22, sat=.35), 0, 0, (x, 0, r))
    R.ground('#7A3018'); R.cam((0, -8.2, 1.9), aim=(0, 0, .80), lens=78)


def mars(R):
    R.fill('#4A5E96', .05); R.soft((-4.6, -4.4, 2.6), size=1.3, power=1150, color='#FFF1E2', aim=(0, 0, 0), shine=False); R.soft((3.6, 3.2, 1.4), size=1.4, power=240, color='#FF8E58', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', .1)
    o = ball(R, 'planets/mars.jpg', .95, bump=.012, bright=.05, contrast=.12, sat=.88); R.cam((0, -8.2, .4), aim=(0, 0, 0), lens=132)
    return lambda f: face(o, 62 - f * 1.7, 10, (0, 0, 0), roll=-25)


def jup(R):
    """the Moon and Jupiter beside each other"""
    R.fill('#4A5E96', .05); R.soft((-4.8, -3.2, 2.2), size=1.2, power=1250, color='#FFF6EA', aim=(0, 0, 0), shine=False); R.soft((3.8, 3.2, 1.4), size=1.4, power=150, color='#8FB2FF', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', .1)
    face(ball(R, 'planets/moon.jpg', .92, bump=.020, bright=.12, contrast=.24, sat=.35), 0, 0, (-.66, 0, 0)); face(ball(R, 'planets/jupiter.jpg', .42, bright=.05, contrast=.08, sat=.85), -120, 3, (1.12, -.20, -.16), roll=-14); R.cam((0, -8.2, .3), aim=(0, 0, 0), lens=84)


def eclipse(R):
    """2 August 2027: the sun stands over 30 E, 17.8 N; the shadow of the Moon runs from Spain over Egypt to Somalia. Moon .2725 of the Earth, shadow: dark core and wide half-shadow"""
    R.fill('#FFD9C4', .10); s = D(30, 17.8); e = Vector((-s.y, s.x, 0)).normalized(); n = s.cross(e); d = bpy.data.lights.new('sun', 'SUN'); d.energy, d.angle, d.color = 5.2, math.radians(15), (1, .95, .86); o = R._add('sun', d); o.rotation_euler = s.to_track_quat('Z', 'Y').to_euler()
    g = ball(R, 'earth.jpg', 1, rough=.62, bright=.08, contrast=.10, sat=.82); m = ball(R, 'planets/moon.jpg', .2725, bump=.020, bright=.10, contrast=.2, sat=.35); c = D(66, 20); R.soft(tuple(c * 5 + Vector((0, 0, 2.5))), size=3, power=12, color='#FFE4D4', aim=(0, 0, 0), shine=False); R.contrast('Medium High Contrast', .05)
    R.cam(tuple(c * 9), aim=tuple(D(66 - 90, 0) * .50), lens=88); way = ((-9, 36.5), (33.2, 25.5), (54, 9.5))                                # Gibraltar, Luxor, the sea off Somalia

    W_ = []

    def go(f):
        q = f / 15; w = ((1 - q) * (1 - 2 * q), 4 * q * (1 - q), q * (2 * q - 1)); p = D(sum(a * b[0] for a, b in zip(w, way)), sum(a * b[1] for a, b in zip(w, way))); m.matrix_world = Matrix.Translation(p + s * 1.62) @ Matrix.Rotation(math.radians(210), 4, 'Z')
    for f in range(16): go(f); bpy.context.view_layer.update(); W_.append(tuple(round(v, 4) for v in spot(R, m.matrix_world.translation)))
    print('WHERE moon', [list(v) for v in W_]); print('WHERE places', [[round(v, 4) for v in spot(R, D(*q))[:2]] for q in ((32.6, 25.7), (106.9, 47.9), (-5.6, 36.0))])
    if os.environ.get('MOON'): g.hide_render = True; go(8); return None
    m.visible_camera = False; return go


def night(R):
    """a ger in the steppe in a summer night; the page draws stars and meteors behind it"""
    R.light('wooden_studio_15', power=.045, turn=60, tint='#6E93D8'); R.soft((-5, -3, 7), size=5, power=900, color='#8FB2FF', aim=(0, 0, 0), shine=False); R.soft((6, 4, 3), size=3, power=300, color='#5E86E0', aim=(0, 0, .5), shine=False); R.contrast('Medium High Contrast', .1)
    P.ger(R, at=(-.9, 0), size=2.5, turn=-14, glow=230); R.floor('dry_ground_01', tile=6, tint='#8E9A78', bump=.5, size=90)

    def place(r): x, y = r.uniform(-7, 7), r.uniform(-5.5, 9); return None if math.hypot(x + .9, y) < 1.42 else (x, y, 0)
    P.grass(R, 52000, place, h=(.05, .17), colors=('#93A06A', '#7D8C5C', '#A6A470'), r=.006)
    for k, (x, y, a) in enumerate(((1.75, .6, -150), (2.65, 1.5, -25))): P.beast(R, 'horse', at=(x, y), size=1.02, turn=a, coat='#CDBFAE' if k else '#8A5A3A', dark='#4A382E', graze=1)
    R.cam((0, -11, 1.15), aim=(0, 0, 1.72), lens=60)


def emoon(R): os.environ['MOON'] = '1'; return eclipse(R)
def scene(R): return globals()[PART](R)
