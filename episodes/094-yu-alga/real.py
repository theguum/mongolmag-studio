# 094 «Юу алга болсон бэ?»: nine things on a walnut table.   PART=table KIND=0 (all nine) | 1 (the apple is gone) | 2 (duck and snuff bottle have changed places) | 3 (the camel looks the other way)
import json, math, os, random, sys
import bpy
sys.path.insert(0, 'engine')
import props3d as P
PART, KIND = os.environ.get('PART', 'table'), int(os.environ.get('KIND', 0))


def where(R, name, pts):
    """where points of the scene land in the picture, as parts of its width and height from the top left"""
    from bpy_extras.object_utils import world_to_camera_view as w
    from mathutils import Vector
    bpy.context.view_layer.update(); print('WHERE', name, json.dumps([[round(c.x, 5), round(1 - c.y, 5)] for c in (w(R.sc, R.sc.camera, Vector(p)) for p in pts)]))


def agate():
    """polished agate: thin wandering bands of honey, brown and cream"""
    m = bpy.data.materials.new('agate'); t = m.node_tree; N, L, b = t.nodes.new, t.links.new, t.nodes['Principled BSDF']; c, w, r = N('ShaderNodeTexCoord'), N('ShaderNodeTexWave'), N('ShaderNodeValToRGB')
    w.inputs['Scale'].default_value, w.inputs['Distortion'].default_value, w.inputs['Detail'].default_value, w.inputs['Detail Scale'].default_value = .85, 9, 5, 1.6; L(c.outputs['Object'], w.inputs['Vector']); L(w.outputs['Fac'], r.inputs['Fac']); e = r.color_ramp.elements
    from real3d import lin
    e[0].position, e[0].color = 0, lin('#8A4724'); e[1].position, e[1].color = 1, lin('#D9A874')
    for at, k in ((.25, '#B0642F'), (.45, '#C98A50'), (.58, '#9C5229'), (.78, '#C07A40')):
        x = e.new(at); x.color = lin(k)
    L(r.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value, b.inputs['Coat Weight'].default_value, b.inputs['Subsurface Weight'].default_value, b.inputs['Subsurface Scale'].default_value = .16, .7, .2, .08
    return m


def snuff(R, at, size=1, turn=0):
    """a snuff bottle of agate with a coral stopper"""
    stone, silver, coral = agate(), P.bumpy(R.paint('#D8D5CE', .28, metal=1), 40, .2, .004, 3), R.paint('#D2321F', .22, coat=.5, Subsurface_Weight=.2, Subsurface_Scale=.05)
    body = R.lathe([(0, 0, 0), (.20, 0, 0), (.215, .012, 0), (.215, .045, 0), (.20, .06, 0), (.26, .09, 0), (.345, .18, 0), (.385, .32, 0), (.375, .46, 0), (.315, .59, 0), (.215, .665, 0), (.15, .69, 0), (.145, .735, 0), (.165, .75, 0), (.165, .765, 0), (0, .765, 0)], [stone], 128); body.scale.y = .52
    cap = R.lathe([(0, .765, 0), (.15, .765, 0), (.165, .775, 0), (.165, .80, 0), (.145, .815, 0), (0, .815, 0)], [silver], 96); top = R.lathe([(0, .81, 0), (.115, .81, 0), (.135, .83, 0), (.14, .87, 0), (.115, .935, 0), (.06, .97, 0), (0, .98, 0)], [coral], 96)
    return R.put([body, cap, top], at=at, size=size, turn=turn)


def bowl(R, at, size=1, turn=0):
    """a silver bowl of milk"""
    s, m = P.bumpy(R.paint('#DAD8D3', .20, metal=1), 26, .35, .006, 3), R.paint('#FFFBF2', .30, coat=.2, Subsurface_Weight=.3, Subsurface_Scale=.06)
    b = R.lathe([(0, .02, 0), (.20, .02, 0), (.205, 0, 0), (.235, 0, 0), (.235, .05, 0), (.22, .065, 0), (.33, .10, 0), (.45, .20, 0), (.515, .33, 0), (.535, .42, 0), (.53, .43, 0), (.515, .425, 0), (.495, .33, 0), (.43, .205, 0), (.30, .115, 0), (0, .10, 0)], [s], 192); k = R.lathe([(0, .335, 0), (.47, .335, 0), (.497, .342, 0), (.497, .33, 0), (0, .30, 0)], [m], 128)
    return R.put([b, k], at=at, size=size, turn=turn)


def scarf(R, at, size=1, turn=0):
    """a blue silk scarf (khadag), folded, one end lies on the table with its fringe"""
    silk = P.bumpy(R.paint('#2C6FC9', .48, Sheen_Weight=.5, Sheen_Roughness=.4), 140, .25, .002, 2); path, r, L, g = [], .030, .52, .058
    for k in range(6):
        a, b = (-L, L) if k % 2 == 0 else (L, -L); path += [(a + (b - a) * i / 24, .012 + k * g + .006 * math.sin(i * .7 + k * 2)) for i in range(25)]
        if k < 5:
            path += [(b + math.copysign(1, b) * math.cos(u) * r, .012 + (k + .5) * g + math.sin(u) * g / 2) for u in (-1.2, -.6, 0, .6, 1.2)]
    x, z = path[-1]; path += [(x - .05 - .42 * i / 16, .010 + (z - .010) * (1 - (i / 16)) ** 2.2) for i in range(1, 17)]
    V, F, m = [], [], 13
    for i, (x, z) in enumerate(path):
        w = .33 + .010 * math.sin(i * .13)
        for j in range(m):
            v = j / (m - 1) * 2 - 1; V.append((x + .012 * math.sin(v * 5 + i * .05), v * w + .014 * math.sin(i * .19), z + .008 * math.sin(v * 6 + i * .21) * (1 if z > .03 else .3) + .004))
    for i in range(len(path) - 1):
        for j in range(m - 1):
            a = i * m + j; F.append((a, a + 1, a + m + 1, a + m))
    o = R.grid('scarf', V, F, mat=[silk]); s = o.modifiers.new('thick', 'SOLIDIFY'); s.thickness = .012; parts, rnd, x = [o], random.Random(4), path[-1][0]
    for i in range(46):
        y = -.32 + .64 * i / 45; parts.append(P.line(R, [(x + .01, y, .012), (x - .07, y + rnd.uniform(-.008, .008), .010), (x - .14 - rnd.uniform(0, .03), y + rnd.uniform(-.018, .018), .008)], .0042, silk))
    return R.put(parts, at=at, size=size, turn=turn)


THINGS = {
    'glasses': lambda R, at: R.obj('vintage_binocular', size=1.25, turn=24, at=at), 'ger': lambda R, at: P.ger(R, at=at, size=1.72, turn=0), 'camel': lambda R, at: P.beast(R, 'camel', at=at, size=1.36, turn=(-22, -22, -22, 202)[KIND], coat='#D9A868', dark='#6A3F22'),
    'boot': lambda R, at: P.boot(R, at=at, size=1.14, turn=-20, felt='#2F6B4F', trim='#EAD7AC', hide='#2A1712'), 'apple': lambda R, at: R.obj('food_apple_01', size=.74, turn=20, at=at), 'duck': lambda R, at: R.obj('rubber_duck_toy', size=.92, turn=-60, at=at),
    'bowl': lambda R, at: bowl(R, at, 1.12), 'snuff': lambda R, at: snuff(R, at, 1.0, -14), 'scarf': lambda R, at: scarf(R, at, 1.45, 14)}
PLACE = dict(glasses=(-1.90, 1.98), ger=(0, 1.75), camel=(1.96, 1.55), boot=(-2.02, -.02), apple=(0, .10), duck=(1.95, -.02), bowl=(-1.85, -1.42), snuff=(0, -1.35), scarf=(1.95, -1.50))


def table(R):
    R.light('wooden_studio_15', power=.62, turn=60, tint='#FFF3E8'); R.soft((-4.6, -2.2, 5.2), size=2.2, power=760, color='#FFE9D2', aim=(0, 0, .3)); R.soft((4.4, 4.2, 4.2), size=2.6, power=360, color='#FFC7A2', aim=(0, 0, .3)); R.contrast('Medium High Contrast', .02)
    R.floor('black_walnut_veneer_02', tile=3.6, tint='#86695A', bump=1.2, size=22); R.cam((0, -8.6, 7.4), aim=(0, .02, .22), lens=63); place = dict(PLACE)
    if KIND == 2:
        place['duck'], place['snuff'] = PLACE['snuff'], PLACE['duck']
    for n, at in place.items():
        if KIND == 1 and n == 'apple':
            continue
        THINGS[n](R, at)
    for n, (x, y) in PLACE.items():
        where(R, n, [(x, y, .42)])


def one(R):
    R.light('wooden_studio_15', power=.9, turn=60); R.soft((-3, -4, 4), size=2, power=400); R.floor('black_walnut_veneer_02', tile=3.6, tint='#86695A', size=22); THINGS[os.environ['NAME']](R, (0, 0)); R.cam((0, -5.2, 3.4), aim=(0, 0, .36), lens=85)


def scene(R):
    return globals()[PART](R)
