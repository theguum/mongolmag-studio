# Lake Khuvsgul as a small real model for 075 «Хөвсгөлийн ус дэлхийн бүх хүнд хэдэн жил хүрэх вэ?»: real heights (SRTM, USGS; Mapzen terrain tiles) x6, the shore of the height data.
# The depth is a drawing: shores -> middle, much deeper than it is. khuv.npz = heights, lake, depth, colours. Light: plains_sunset (Poly Haven, CC0)
# PART=lake bash engine/real3d.sh episodes/075-khuvsgul-us/real.py <folder> --frames 0-23 --size 1000x600 --samples 32      the lake runs dry: 0 full, 23 empty
# PART=cups, pails or jar bash engine/real3d.sh episodes/075-khuvsgul-us/real.py <out.png> --size 1000x600 --samples 64      8 glasses = 2 litres, 10 buckets = 100 litres, the glass that is 70 % full
import math, os
import numpy as np, bpy
import props3d as P
from real3d import lin
PART, HERE = os.environ.get('PART', 'lake'), os.path.dirname(os.path.abspath(__file__))
UP, DEEP, BASE = 6, .10, .15                                               # heights x6; deepest point and thickness of the block (block width = 1)


def sheet(name, X, Y, Z, keep=None):
    """points of a grid -> faces; keep = which cells"""
    n, m = Z.shape
    i = np.arange(n * m).reshape(n, m)
    q = np.stack([i[1:, :-1], i[1:, 1:], i[:-1, 1:], i[:-1, :-1]], -1).reshape(-1, 4)
    if keep is not None:
        q = q[keep.reshape(-1)]
        u, q = np.unique(q, return_inverse=True); q = q.reshape(-1, 4)
    else:
        u = np.arange(n * m)
    V = np.stack([X, Y, Z], -1).reshape(-1, 3)[u]
    me = bpy.data.meshes.new(name)
    me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype(np.float32).ravel())
    me.loops.add(q.size); me.loops.foreach_set('vertex_index', q.astype(np.int32).ravel())
    me.polygons.add(len(q)); me.polygons.foreach_set('loop_start', np.arange(0, q.size, 4, dtype=np.int32)); me.polygons.foreach_set('use_smooth', np.ones(len(q), bool))
    me.update(calc_edges=True); me.validate()
    return me, u


def lake(R):
    D = np.load(os.path.join(HERE, 'khuv.npz'))
    h, l, d, c = D['h'].astype(float), D['l'] > 0, D['d'] / 255., D['c'] / 255.
    n, m = h.shape
    X, Y = np.meshgrid((np.arange(m) - (m - 1) / 2) / m, ((n - 1) / 2 - np.arange(n)) / m)
    z = np.where(l, -d * DEEP, h / 1000 / (float(D['km']) * m) * UP)
    z = np.maximum(z, np.where(l, -9, -.075))                                # far valleys lie lower than the lake: not through the floor
    me, _ = sheet('land', X, Y, z)
    a = me.color_attributes.new('col', 'FLOAT_COLOR', 'POINT')
    k = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    a.data.foreach_set('color', np.concatenate([k, np.ones((n, m, 1))], -1).astype(np.float32).ravel())
    g = R.paint('#888888', .92); t = g.node_tree; b = t.nodes['Principled BSDF']
    at = t.nodes.new('ShaderNodeVertexColor'); at.layer_name = 'col'; t.links.new(at.outputs[0], b.inputs['Base Color'])
    P.bumpy(g, 90, .35, .004, 5)
    me.materials.append(g); parts = [R._add('land', me)]
    E = [(j, 0) for j in range(n)] + [(n - 1, i) for i in range(1, m)] + [(j, m - 1) for j in range(n - 2, -1, -1)] + [(0, i) for i in range(m - 2, 0, -1)]   # the cut sides: walnut wood
    V = [(X[e], Y[e], z[e] + .0004) for e in E] + [(X[e], Y[e], -BASE) for e in E]
    q = len(E)
    so = R.skin('black_walnut_veneer_02', .9, tint='#8F7466')
    parts.append(R.grid('sides', V, [(i, (i + 1) % q, (i + 1) % q + q, i + q) for i in range(q)], mat=[so], smooth=False))
    wide = np.zeros((n + 4, m + 4), bool)
    for dy in range(5):
        for dx in range(5):
            wide[dy:dy + n, dx:dx + m] |= l
    wide = wide[2:-2, 2:-2]
    wm, u = sheet('water', X, Y, np.zeros_like(z) - .0012, wide[1:, :-1] & wide[:-1, 1:] & wide[1:, 1:] & wide[:-1, :-1])
    w = R.paint('#1C7FB0', .07, IOR=1.33, Specular_IOR_Level=.5); t = w.node_tree; N, L = t.nodes.new, t.links.new
    f = wm.attributes.new('dep', 'FLOAT', 'POINT'); f.data.foreach_set('value', (d * DEEP).reshape(-1)[u].astype(np.float32))
    at, sub, mr, cr, drop = N('ShaderNodeAttribute'), N('ShaderNodeMath'), N('ShaderNodeMapRange'), N('ShaderNodeValToRGB'), N('ShaderNodeValue')
    at.attribute_name, sub.operation = 'dep', 'SUBTRACT'
    L(at.outputs['Fac'], sub.inputs[0]); L(drop.outputs[0], sub.inputs[1]); L(sub.outputs[0], mr.inputs[0]); mr.inputs[1].default_value, mr.inputs[2].default_value = 0, .07
    L(mr.outputs[0], cr.inputs[0]); L(cr.outputs[0], t.nodes['Principled BSDF'].inputs['Base Color'])
    e = cr.color_ramp.elements
    e[0].position, e[0].color = 0, lin('#6CC2C0'); e[1].position, e[1].color = 1, lin('#0A3468')
    for q, k in ((.14, '#2A93B8'), (.5, '#125C97')):
        x = e.new(q); x.color = lin(k)
    P.bumpy(w, 120, .16, .002, 3)
    wm.materials.append(w); wa = R._add('water', wm); parts.append(wa)
    H = P._hold(R, 'khuvsgul', parts, (0, 0, BASE), 1, -62, 1)
    R.light('plains_sunset', power=.55, turn=200, tint='#CFE0FF')
    R.sun(turn=62, height=24, power=5.5, color='#FFC08A', soft=1.2)
    R.soft((-3, -3, 3.5), size=2.5, power=40, color='#DCEBFF', aim=(0, 0, 0))
    R.soft((1.65, 3.3, 3.1), size=1.3, power=12, color='#E6F3FF', aim=(.1, .1, .1))      # the sky shines on the water
    R.ground('#5A2018')
    R.contrast('High Contrast', -.1)
    R.cam((0, -3.9, 3.5), aim=(.02, -.03, .10), lens=74)
    dep = d[l] * DEEP
    lev = lambda q: 0 if q >= 1 else (lambda lo, hi: [([lo := (lo + hi) / 2] if np.maximum(0, dep - (lo + hi) / 2).sum() > q * dep.sum() else [hi := (lo + hi) / 2]) for _ in range(30)] and lo)(0, DEEP)

    def frame(k):
        s = lev(1 - k / 23)
        wa.location.z, drop.outputs[0].default_value = -s, s
        wa.hide_render = k >= 23
    return frame



def table(R):
    """a bright table: glass and water are clear only in front of something light; behind it the card's own cream colour"""
    R.fill('#FFEBD8', .85); R.sc.cycles.max_bounces = R.sc.cycles.transmission_bounces = 24
    R.floor(size=300, mat=R.paint('#F3D9C2', .42))
    R.sun(turn=-118, height=33, power=3.4, color='#FFE0BE', soft=5)
    R.soft((3.6, -2.5, 3.5), size=2, power=120, color='#FFB98A', aim=(0, 0, .3), shine=False)


def cups(R):
    table(R)
    for j, y in enumerate((.50, -.44)):
        for i in range(4):
            P.glass(R, at=((i - 1.5) * .98 + (.10 if j else -.14), y), size=.98, water=((.80, '#4FB4DC'),))
    R.cam((0, -6.6, 2.7), aim=(0, -.02, .42), lens=55)


def jar(R):
    table(R)
    P.glass(R, size=1.5, wide=1.3, water=((.70, '#1E86C4'), (.985, '#CDEAF3')))
    R.cam((0, -6.6, 1.9), aim=(0, 0, .72), lens=76); R.sc.camera.data.shift_x = .15                      # room for the words on the right


def pails(R):
    table(R)
    w = R.paint('#0F6FA6', .03, IOR=1.33, coat=.5); P.bumpy(w, 6, .25, .03, 3)
    for j, (y, n) in enumerate(((1.02, 3), (0, 4), (-1.02, 3))):
        for i in range(n):
            at, tn = ((i - (n - 1) / 2) * 1.06, y), (j * 5 + i) * 47 % 360
            b = R.obj('wooden_bucket_02', at=at, size=.94, turn=tn); H = b['box'][2]
            d = R.mesh('circle', w, radius=.5, vertices=96, fill_type='NGON', location=(*at, H * .80)); d.scale = (b['box'][1] * .90, b['box'][1] * .90, 1)
    R.cam((0, -5.9, 5.2), aim=(0, -.06, .18), lens=62)


scene = {'lake': lake, 'cups': cups, 'jar': jar, 'pails': pails}[PART]
