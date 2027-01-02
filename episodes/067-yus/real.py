# two silver bowls on the snow at sunset, just poured and frozen: [ONE=1] [ICE=1] bash engine/real3d.sh episodes/067-yus/real.py <out.png> --size 1274x630
# Poly Haven: light plains_sunset, snow snow_02 (CC0). The bowl is our own. ICE=1 in the environment: frozen
import math, os, random
import bpy
import numpy as np
FROZEN = os.environ.get('ICE') == '1'


def curve(P, n=9):
    """a smooth line through the points (Catmull-Rom)"""
    Q, out = [P[0]] + P + [P[-1]], []
    for a, b, c, d in zip(Q, Q[1:], Q[2:], Q[3:]):
        for i in range(n):
            t = i / n
            out.append(tuple(.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)))
    return out + [P[-1]]


def key_pattern():
    """the алхан хээ as a picture: white = raised"""
    n, w, h, q = 30, 176, 120, 8
    T = np.zeros((h, w), np.float32)
    P = [(6, 25), (6, 6), (37, 6), (37, 22), (15, 22), (15, 14), (28, 14)]
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        xa, xb, ya, yb = min(x0, x1) * 4 - q, max(x0, x1) * 4 + q, min(y0, y1) * 4 - q, max(y0, y1) * 4 + q
        T[max(ya, 0):yb, max(xa, 0):xb] = 1
    T[:7] = T[-7:] = 1
    for ax in (0, 1):                                                    # soft edges, so the bump has a slope
        T = (np.roll(T, 2, ax) + np.roll(T, 1, ax) + T + np.roll(T, -1, ax) + np.roll(T, -2, ax)) / 5
    A = np.ones((h, w * n, 4), np.float32); A[:, :, :3] = np.tile(T, (1, n))[::-1, :, None]
    im = bpy.data.images.new('alkhan', w * n, h, is_data=True)
    im.pixels.foreach_set(A.ravel())
    im.update(); im.pack()
    return im


def metal(R, color, rough, hammer=0, pattern=None, dark='#2A1710', frost=0):
    m = R.paint(color, rough, metal=1)
    t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    N, L = t.nodes.new, t.links.new
    bp = N('ShaderNodeBump')
    if pattern:
        im = N('ShaderNodeTexImage'); im.image = pattern
        mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'
        from real3d import lin
        mx.inputs[6].default_value, mx.inputs[7].default_value = lin(dark), lin(color)
        L(im.outputs['Color'], mx.inputs[0]); L(mx.outputs[2], b.inputs['Base Color'])
        bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = .9, .012
        L(im.outputs['Color'], bp.inputs['Height'])
    else:
        v = N('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 26; v.feature = 'SMOOTH_F1'
        co = N('ShaderNodeTexCoord'); L(co.outputs['Object'], v.inputs['Vector'])
        bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = hammer, .01
        L(v.outputs['Distance'], bp.inputs['Height'])
    L(bp.outputs['Normal'], b.inputs['Normal'])
    if FROZEN and frost:
        w, no, co, mr, mx, out = R.paint('#F4FAFF', .8), N('ShaderNodeTexNoise'), N('ShaderNodeTexCoord'), N('ShaderNodeMapRange'), N('ShaderNodeMixShader'), t.nodes['Material Output']
        wh = N('ShaderNodeBsdfPrincipled'); wh.inputs['Base Color'].default_value, wh.inputs['Roughness'].default_value = (.84, .93, 1, 1), .7
        no.inputs['Scale'].default_value, no.inputs['Detail'].default_value, no.inputs['Roughness'].default_value = 11, 10, .72
        L(co.outputs['Object'], no.inputs['Vector']); L(no.outputs[0], mr.inputs[0])
        mr.inputs[1].default_value, mr.inputs[2].default_value = .62 - .3 * frost, .74 - .3 * frost
        b2 = N('ShaderNodeBump'); b2.inputs['Strength'].default_value, b2.inputs['Distance'].default_value = .8, .015
        L(no.outputs[0], b2.inputs['Height']); L(b2.outputs['Normal'], wh.inputs['Normal'])
        L(mr.outputs[0], mx.inputs[0]); L(b.outputs[0], mx.inputs[1]); L(wh.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs['Surface'])
    return m


def bowl(R, x, seed):
    silver, inner = metal(R, '#F3F0EA', .17, .28, frost=.25), metal(R, '#F5F2EC', .2, .1, frost=.95)
    gold, foot = metal(R, '#F2B65A', .24, pattern=key_pattern(), frost=.35), metal(R, '#EFB257', .2, .15)
    lipm = metal(R, '#F3F0EA', .17, .1, frost=.5)
    a = [(.0, .035), (.17, .03), (.205, .0), (.225, .0), (.232, .018), (.205, .05), (.182, .078)]
    body = curve([(.182, .078), (.27, .1), (.37, .165), (.436, .25), (.462, .318)])
    band = curve([(.470, .318), (.484, .36), (.494, .41)], 6)
    lip = [(.489, .412), (.5, .45), (.503, .462), (.499, .471), (.491, .473), (.484, .466)]
    ins = curve([(.484, .466), (.474, .40), (.446, .31), (.385, .215), (.28, .14), (.14, .112), (.0005, .108)])
    prof = [(*p, 0) for p in a[:-1]] + [(*p, 1) for p in body] + [(*p, 2) for p in band] + [(*p, 4) for p in lip[:-1]] + [(*p, 3) for p in ins]
    parts = [R.lathe(prof, [foot, silver, gold, inner, lipm])]
    z, r = .40, .4745
    if FROZEN:
        n, rn = 90, random.Random(seed)
        top = [(r * k / n, z + .012 + .022 * (1 - (k / n) ** 2) - (.016 if k == n else 0), 0) for k in range(n, -1, -1)]
        parts.append(R.lathe(top, [ice(R, seed)]))
    else:
        top = [(r, z + .006, 0), (r - .006, z + .002, 0), (r - .016, z, 0)] + [(r * (1 - k / 14), z, 0) for k in range(1, 14)] + [(.0005, z, 0)]
        parts.append(R.lathe(top, [drink(R)]))
    h = R._add('bowl', None, (x, 0, -.012))
    for o in parts:
        o.parent = h
    h.rotation_euler.z = seed * 1.3
    return h


def drink(R):
    """a clear drink: looks through, mirrors the sky at a flat angle"""
    m = bpy.data.materials.new('drink')
    t = m.node_tree
    t.nodes.clear()
    N, L = t.nodes.new, t.links.new
    tr, gl, fr, mx, out = N('ShaderNodeBsdfTransparent'), N('ShaderNodeBsdfGlossy'), N('ShaderNodeFresnel'), N('ShaderNodeMixShader'), N('ShaderNodeOutputMaterial')
    tr.inputs['Color'].default_value, gl.inputs['Roughness'].default_value, fr.inputs['IOR'].default_value = (.93, .95, .95, 1), .02, 1.5
    no, bp = N('ShaderNodeTexNoise'), N('ShaderNodeBump')
    no.inputs['Scale'].default_value, bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = 7, .12, .02
    L(no.outputs[0], bp.inputs['Height']); L(bp.outputs['Normal'], gl.inputs['Normal']); L(bp.outputs['Normal'], fr.inputs['Normal'])
    L(fr.outputs[0], mx.inputs[0]); L(tr.outputs[0], mx.inputs[1]); L(gl.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs['Surface'])
    return m


def ice(R, seed):
    m = R.paint('#CFE6F0', .38, Subsurface_Weight=.12, Subsurface_Scale=.03, Specular_IOR_Level=.22)
    t, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    b.inputs['Subsurface Radius'].default_value = (.4, .8, 1)
    N, L = t.nodes.new, t.links.new
    co, mp = N('ShaderNodeTexCoord'), N('ShaderNodeMapping')
    mp.inputs['Location'].default_value = (seed * 3.7, seed * 1.9, 0)
    L(co.outputs['Object'], mp.inputs['Vector'])
    wob = N('ShaderNodeTexNoise'); wob.inputs['Scale'].default_value = 5; L(mp.outputs['Vector'], wob.inputs['Vector'])
    add = N('ShaderNodeMix'); add.data_type, add.blend_type = 'RGBA', 'ADD'; add.inputs[0].default_value = .16
    L(mp.outputs['Vector'], add.inputs[6]); L(wob.outputs['Color'], add.inputs[7])
    cr = N('ShaderNodeTexVoronoi'); cr.feature, cr.inputs['Scale'].default_value = 'DISTANCE_TO_EDGE', 4.2; L(add.outputs[2], cr.inputs['Vector'])
    ln = N('ShaderNodeMapRange'); ln.inputs[1].default_value, ln.inputs[2].default_value, ln.inputs[3].default_value, ln.inputs[4].default_value = 0, .03, 1, 0
    L(cr.outputs['Distance'], ln.inputs[0])
    cl = N('ShaderNodeTexNoise'); cl.inputs['Scale'].default_value, cl.inputs['Detail'].default_value = 9, 8; L(mp.outputs['Vector'], cl.inputs['Vector'])
    c1, c2 = N('ShaderNodeMix'), N('ShaderNodeMix')
    c1.data_type = c2.data_type = 'RGBA'
    c1.inputs[6].default_value, c1.inputs[7].default_value, c2.inputs[7].default_value = (.07, .30, .44, 1), (.42, .74, .88, 1), (1, 1, 1, 1)
    L(cl.outputs[0], c1.inputs[0]); L(ln.outputs[0], c2.inputs[0]); L(c1.outputs[2], c2.inputs[6]); L(c2.outputs[2], b.inputs['Base Color'])
    bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = .5, .02
    hs = N('ShaderNodeMath'); hs.operation = 'ADD'; L(ln.outputs[0], hs.inputs[0]); L(cl.outputs[0], hs.inputs[1])
    L(hs.outputs[0], bp.inputs['Height']); L(bp.outputs['Normal'], b.inputs['Normal'])
    return m


def snow(R, X):
    """snow with its real relief (height picture of snow_02), pressed down under the bowls"""
    import real3d as real
    im = bpy.data.images.load(next(p for e in ('jpg', 'png') if os.path.exists(p := os.path.join(real.PH, 'snow_02', 'height.' + e))))
    w, h = im.size
    H = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(H); H = H.reshape(h, w, 4)[:, :, 0]; H -= H.mean()
    n = 620
    xs = np.linspace(-4.2, 4.2, n); ys = np.linspace(-2.6, 7.5, n)
    gx, gy = np.meshgrid(xs, ys)
    at = lambda s: H[((gy / s + 7.3) * h % h).astype(int), ((gx / s + 7.1) * w % w).astype(int)]
    z = .11 * at(4.3) + .035 * at(1.1)
    for x in X:
        d = np.hypot(gx - x, gy)
        k = np.clip((d - .22) / .26, 0, 1); k = k * k * (3 - 2 * k)
        z = z * k + .030 * np.exp(-((d - .285) / .05) ** 2) - .004 * (1 - k)
    V = np.stack([gx, gy, z], -1).reshape(-1, 3).tolist()
    F = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(n - 1) for i in range(n - 1)]
    m = R.skin('snow_02', tile=.8, bump=.5)
    t = m.node_tree
    b = t.nodes['Principled BSDF'].inputs
    t.links.remove(b['Base Color'].links[0]); b['Base Color'].default_value = (.86, .89, .94, 1)   # clean snow
    b['Subsurface Weight'].default_value, b['Subsurface Scale'].default_value = .25, .05
    b['Subsurface Radius'].default_value = (.5, .8, 1)
    return R.grid('snow', V, F, mat=[m])


def scene(R):
    import sys
    sys.modules['real'] = sys.modules['__main__']
    R.light('plains_sunset', power=.62, turn=150, tint='#A9C8FF', show=True)
    R.sun(turn=128, height=12, power=8.5, color='#FFB584', soft=1.2)
    X = (0,) if os.environ.get('ONE') else (-.684, .684)                  # ONE=1: a single bowl for the tall card, --size 636x940
    for i, x in enumerate(X):
        bowl(R, x, i + 1)
    snow(R, X)
    R.contrast('High Contrast', -.15)
    if len(X) == 1:
        R.cam((0, -5.4, 2.35), aim=(0, 0, .10), lens=110, blur=.5)
    else:
        R.cam((0, -5.4, 2.05), aim=(0, 0, .215), lens=69, blur=.55)
