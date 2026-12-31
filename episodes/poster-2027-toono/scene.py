# New Year poster 2027 «Шинэ оны мэнд хүргэе»: the 0 of 2027 is the toono (crown) of a ger, seen from inside, straight up.
# The painted roof poles (uni) are the rays. Everything is modelled here, no photo.
#   python textures.py  (once: uni.png, sky.png)
#   python scene.py <feed|story> <out.exr> [--scale 100] [--samples 48] [--mask] [--crop x0,y0,x1,y1]      final: --scale 200, mask at the same scale
#   python comp.py ... , node shot.js ...      needs: pip install bpy==5.3.1 shapely fonttools mapbox_earcut numpy scipy pillow OpenEXR
# Space: camera at the origin looking along -Z (= up to the sky), picture plane = XY. d = distance from the camera, so z = -d.
# Layout numbers are pixels on a 1080 px wide canvas; PX() turns them into metres at a given d.
import bpy, os, sys, math, numpy as np
from shapely.geometry import Polygon, LineString, MultiPolygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

HERE = os.path.dirname(os.path.abspath(__file__)); A = sys.argv[1:]
FMT, OUT = A[0], A[1]
opt = lambda k, d: type(d)(A[A.index(k) + 1]) if k in A else d
SCALE, SAMPLES, MASK = opt('--scale', 100), opt('--samples', 48), '--mask' in A
FONT = '/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'
W = 1080
#            canvas   toono centre  focal  digits: (glyph, centre x, baseline y), cap height
LAY = {'feed':  dict(H=1350, c=(724, 384), f=632, cap=362, dg=[('2', 312, 565), ('2', 312, 989), ('7', 724, 989)]),
       'story': dict(H=1920, c=(738, 660), f=690, cap=397, dg=[('2', 296, 858), ('2', 296, 1322), ('7', 738, 1322)])}[FMT]
H, (CX, CY), F = LAY['H'], LAY['c'], LAY['f']
PX = lambda x, y, d: ((x - CX) * d / F, -(y - CY) * d / F)
rng = np.random.default_rng(2027)
TAU = math.tau

# ---------- Blender helpers ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
def add(ob): sc.collection.objects.link(ob); return ob
def mesh(name, V, Fc, mat=None, smooth=None, uv=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, v)) for v in V], [], [tuple(map(int, f)) for f in Fc]); me.update()
    if uv is not None:
        l = me.uv_layers.new(name='UVMap'); idx = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', idx); l.data.foreach_set('uv', np.asarray(uv, float)[idx].ravel())
    if smooth is not None:
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(smooth))
    if mat: me.materials.append(mat)
    return add(bpy.data.objects.new(name, me))
def nodes(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; return m, t, t.nodes['Principled BSDF']
def pbr(name, col, rough=.4, metal=0., coat=0., coat_r=.12, bump=0., bscale=60., var=0., **k):
    m, t, b = nodes(name); b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = coat_r
    for q, v in k.items(): b.inputs[q.replace('_', ' ')].default_value = v
    if bump or var:
        tc = t.nodes.new('ShaderNodeTexCoord'); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bscale; n.inputs['Detail'].default_value = 6; t.links.new(tc.outputs['Object'], n.inputs['Vector'])
        if bump: q = t.nodes.new('ShaderNodeBump'); q.inputs['Strength'].default_value = bump; q.inputs['Distance'].default_value = .004; t.links.new(n.outputs['Fac'], q.inputs['Height']); t.links.new(q.outputs['Normal'], b.inputs['Normal'])
        if var: r = t.nodes.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = max(.05, rough - var); r.inputs['To Max'].default_value = rough + var; t.links.new(n.outputs['Fac'], r.inputs['Value']); t.links.new(r.outputs['Result'], b.inputs['Roughness'])
    return m
IVORY = pbr('ivory', (.93, .85, .76), .36, coat=.30, coat_r=.20, bump=.08, bscale=38, var=.08)
GOLD = pbr('gold', (1.0, .60, .19), .28, .85, bump=.05, bscale=90, var=.07)
COPPER = pbr('copper', (.98, .40, .11), .26, .9, bump=.03, bscale=60)
RED = pbr('red', (.78, .085, .018), .30, coat=.5)
BLUE = pbr('blue', (.012, .07, .27), .32, coat=.5)
FACE = pbr('face', (1, 1, 1), .34, coat=.35, coat_r=.16, bump=.05, bscale=30, var=.07)       # white to peach from top to bottom, like the letters of the channel
_t = FACE.node_tree; _r, _x, _s = _t.nodes.new('ShaderNodeValToRGB'), _t.nodes.new('ShaderNodeTexCoord'), _t.nodes.new('ShaderNodeSeparateXYZ'); _e = _r.color_ramp.elements
_e[0].position, _e[0].color = .02, (.94, .50, .32, 1); _e[1].position, _e[1].color = .86, (.96, .94, .91, 1); _m = _e.new(.45); _m.color = (.96, .80, .68, 1)
_t.links.new(_x.outputs['Generated'], _s.inputs[0]); _t.links.new(_s.outputs['Y'], _r.inputs['Fac']); _t.links.new(_r.outputs['Color'], _t.nodes['Principled BSDF'].inputs['Base Color'])
CLOTH = pbr('cloth', (.17, .022, .018), .92, bump=.5, bscale=240, Sheen_Weight=.35, Sheen_Roughness=.5)

# ---------- flat shapes with a rounded edge ----------
def rings(p): p = orient(p, 1.0); return [np.array(p.exterior.coords)[:-1]] + [np.array(i.coords)[:-1] for i in p.interiors]
def relief(name, polys, thick, bev, mat, place, seg=3):      # mat: one material or (wall, edge, face)
    """polygons (metres) -> solid with a rounded front edge. place(x, y, h) puts a flat point that is h in front of the base into space."""
    V, Fc, Mi = [], [], []; mats = mat if isinstance(mat, tuple) else (mat,)
    for p in (g for q in polys for g in (q.geoms if isinstance(q, MultiPolygon) else [q])):
        if p.is_empty or p.area < 1e-7: continue
        import mapbox_earcut as ec
        inner = p.buffer(-bev, join_style=2) if bev else p
        R0 = rings(p)
        # walls + bevel: every ring is moved inwards along its own normals
        lay = [(0, 0)] + [(bev * (1 - math.cos(a)), thick - bev + bev * math.sin(a)) for a in np.linspace(0, math.pi / 2, seg + 1)] if bev else [(0, 0), (0, thick)]
        front, starts = [], []
        for r in R0:
            n = len(r); e1 = r - np.roll(r, 1, 0); e2 = np.roll(r, -1, 0) - r; e1 /= np.linalg.norm(e1, axis=1)[:, None] + 1e-12; e2 /= np.linalg.norm(e2, axis=1)[:, None] + 1e-12
            nr = np.stack([-(e1[:, 1] + e2[:, 1]), e1[:, 0] + e2[:, 0]], 1); L = np.linalg.norm(nr, axis=1); nr /= L[:, None] + 1e-9; nr /= np.clip(L / 2, .45, 1)[:, None]
            base = len(V)
            for off, h in lay: V += [place(x, y, h) for x, y in r + nr * off]
            for k in range(len(lay) - 1):
                for i in range(n): j = (i + 1) % n; a = base + k * n; Fc.append((a + i, a + j, a + n + j, a + n + i)); Mi.append(min(k, 1))
            starts.append((base + (len(lay) - 1) * n, n)); front.append(r + nr * lay[-1][0])
        ends = np.cumsum([len(r) for r in front]).astype(np.uint32); T = ec.triangulate_float64(np.vstack(front), ends).reshape(-1, 3)
        ix = np.concatenate([np.arange(s, s + n) for s, n in starts]); Fc += [tuple(ix[t]) for t in T]; Mi += [2] * len(T)
    o = mesh(name, V, Fc, mats[0], 32)
    if len(mats) > 1: [o.data.materials.append(q) for q in mats[1:]]; o.data.polygons.foreach_set('material_index', Mi)
    return o
def lathe(name, prof, mat, n=256, smooth=38):
    prof = np.array(prof); m = len(prof); V, Fc = [], []
    for i in range(n):
        a = i / n * TAU; V += [(r * math.cos(a), r * math.sin(a), -d) for r, d in prof]
    for i in range(n):
        for j in range(m - 1): p, q = i * m + j, (i + 1) % n * m + j; Fc.append((p, q, q + 1, p + 1))
    return mesh(name, V, Fc, mat, smooth)
def tube(name, pts, r, mat, closed=True, res=3):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = res
    for P in pts:
        s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.points.foreach_set('co', np.c_[np.asarray(P, float), np.ones(len(P))].ravel()); s.use_cyclic_u = closed
    cu.materials.append(mat); return add(bpy.data.objects.new(name, cu))

# ---------- the digits: Inter Display, white to peach face, rounded copper edge, a thin red line let into the face ----------
_f = TTFont(FONT); _gs, _cm, UPM, CAP = _f.getGlyphSet(), _f.getBestCmap(), _f['head'].unitsPerEm, _f['OS/2'].sCapHeight
def glyph(ch, n=26):
    pen = DecomposingRecordingPen(_gs); _gs[_cm[ord(ch)]].draw(pen); out, cur, p0 = [], [], None
    for op, a in pen.value:
        if op == 'moveTo': cur = [a[0]]
        elif op == 'lineTo': cur.append(a[0])
        elif op == 'curveTo':
            p = np.array([cur[-1], *a], float)
            for t in np.linspace(0, 1, n + 1)[1:]: cur.append(tuple((1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]))
        elif op in ('closePath', 'endPath'): out.append(Polygon(cur).buffer(0))
    g = unary_union(out); return Polygon(g.exterior) if g.geom_type == 'Polygon' and not g.interiors else g
D1, D2 = 1.46, 1.63                                   # front and back of the digits
DIG = []
for i, (ch, cx, by) in enumerate(LAY['dg']):
    from shapely import affinity as AF
    k = LAY['cap'] / CAP * D1 / F; g = AF.scale(glyph(ch), k, k, origin=(0, 0)); b = g.bounds; x0, y0 = PX(cx, by, D1); g = AF.translate(g, x0 - (b[0] + b[2]) / 2, y0); g = g.buffer(.012, quad_segs=12).buffer(-.012, quad_segs=12).simplify(3e-5)   # a small fillet in the sharp inner corners, or the rounded edge folds over itself there
    DIG.append(relief('digit%d' % i, [g], D2 - D1, .015, (RED, COPPER, FACE), lambda x, y, h: (x, y, -D2 + h), 5))
    ln = g.buffer(-.041, join_style=1); DIG.append(tube('digit-line%d' % i, [[(x, y, -D1 - .0004) for x, y in r] for r in rings(ln)], .0030, RED))

# ---------- the toono ----------
D0, RO, RI = 2.40, .800, .515                         # face of the ring, outer and inner radius
TOO = [lathe('ring', [(RI, D0 + .16), (RI, D0 + .022), (RI + .006, D0 + .008), (RI + .020, D0), (RO - .020, D0), (RO - .006, D0 + .008), (RO, D0 + .022), (RO, D0 + .16)], IVORY)]
circ = lambda r, d, n=360: [[(r * math.cos(a), r * math.sin(a), -d) for a in np.linspace(0, TAU, n, endpoint=False)]]
for r, q in ((RI + .036, .0062), (RI + .056, .0030), (RO - .036, .0062), (RO - .056, .0030)): TOO.append(tube('bead', circ(r, D0), q, GOLD))
# алхан хээ (hammer meander) round the ring, let into the wood in red
KEY = [(0, 0), (0, 3), (3, 3), (3, 1), (2, 1), (2, 2), (1, 2), (1, 0), (4, 0)]
def meander(r0, r1, n, w):
    pts = [(u + 4 * i, v) for i in range(-1, n + 1) for u, v in KEY[:-1]] + [(4 * n + 4, 0)]; fine = []
    for (a, b), (c, e) in zip(pts, pts[1:]): m = max(1, int(abs(c - a) * 5)); fine += [(a + (c - a) * j / m, b + (e - b) * j / m) for j in range(m)]
    fine.append(pts[-1]); L = LineString(fine).buffer(w / 2, cap_style=2, join_style=2).intersection(box(2.5, -1, 4 * n + 2.5, 4))      # exactly one turn, cut across straight pieces: no seam
    to = lambda x, y: ((r0 + (r1 - r0) * y / 3) * math.sin(x / (4 * n) * TAU), (r0 + (r1 - r0) * y / 3) * math.cos(x / (4 * n) * TAU))
    return L, to
L, to = meander(RI + .082, RO - .082, 36, .44)
def polar(L, to, thick, mat, name, d):               # the meander is cut in strip space, then bent round the ring
    import mapbox_earcut as ec
    V, Fc = [], []; g = L.segmentize(.25)
    for p in (g.geoms if isinstance(g, MultiPolygon) else [g]):
        R = rings(p); P = np.vstack(R); e = np.cumsum([len(r) for r in R]).astype(np.uint32); T = ec.triangulate_float64(P, e).reshape(-1, 3); b, n = len(V), len(P)
        V += [(*to(x, y), -d) for x, y in P] + [(*to(x, y), -d + thick) for x, y in P]; Fc += [tuple(b + n + t) for t in T]; s = 0
        for r in R:
            m = len(r); Fc += [(b + s + i, b + s + (i + 1) % m, b + n + s + (i + 1) % m, b + n + s + i) for i in range(m)]; s += m
    return mesh(name, V, Fc, mat)
TOO.append(polar(L, to, .0035, RED, 'meander', D0 + .0005))
# eight arched spokes (даага)
HUB, RISE = .118, .20
dome = lambda r: D0 + .035 + RISE * math.cos(min(1, r / (RI + .02)) * math.pi / 2)
prof = np.array([(.06, .024), (.16, .021), (.20, .025), (.235, .037), (.262, .041), (.290, .037), (.325, .025), (.360, .022), (.405, .024), (.440, .034), (.468, .040), (.488, .038), (.505, .050), (.535, .068), (.565, .076), (.60, .078)])
prof[:, 0] *= (RI + .02) / .595; rr = np.linspace(.055, RI + .012, 90); ww = np.interp(rr, prof[:, 0], prof[:, 1]); ww = np.convolve(np.pad(ww, 4, 'edge'), np.hanning(11)[1:-1] / np.hanning(11).sum(), 'valid')
def spoke(a):
    c, s = math.cos(a), math.sin(a); pl = lambda r, w, h: (r * c - w * s, r * s + w * c, -(dome(r)) + h)
    V, Fc = [], []; cs = [(-1, -.036), (-1, -.004), (-.93, 0), (.93, 0), (1, -.004), (1, -.036)]; m = len(cs)
    for r, w in zip(rr, ww): V += [pl(r, u * w, h) for u, h in cs]
    for i in range(len(rr) - 1):
        for j in range(m - 1): p = i * m + j; Fc.append((p, p + m, p + m + 1, p + 1))
    TOO.append(mesh('spoke', V, Fc, IVORY, 35))
    i0, i1 = 14, len(rr) - 5; side = [pl(r, w - .0085, .0004) for r, w in list(zip(rr, ww))[i0:i1]]; other = [pl(r, -(w - .0085), .0004) for r, w in list(zip(rr, ww))[i0:i1]][::-1]
    TOO.append(tube('spoke-line', [side + other], .0021, GOLD))
    for r, q in ((.262 * .9, .016), (.468 * .9, .014), (.545 * .9, .022)): TOO.append(relief('boss', [Polygon([(r + q * math.cos(t) * (1.25 if r < .5 else 1), q * math.sin(t)) for t in np.linspace(0, TAU, 28, endpoint=False)])], .006, .004, RED, lambda x, y, h: pl(x, y, h - .001), 3))
for i in range(8): spoke(i / 8 * TAU)
hd = dome(0) - .012
TOO.append(lathe('hub', [(0, hd), (HUB - .022, hd), (HUB - .008, hd + .006), (HUB, hd + .020), (HUB, hd + .07)], IVORY, 128)); TOO.append(tube('hub-line', circ(HUB - .022, hd, 160), .0036, GOLD))
def star(R, e=.55): return Polygon([(R * k * math.cos(t), R * k * math.sin(t)) for t in np.linspace(0, TAU, 240, endpoint=False) for k in [(abs(math.cos(t)) ** e + abs(math.sin(t)) ** e) ** (-1 / e)]])
TOO.append(relief('star', [star(.082)], .010, .003, RED, lambda x, y, h: (x, y, -(hd + .001) + h), 3))     # the star of the logo sits in the o, here it sits in the 0

# ---------- the roof: painted poles in front of a dark cloth ----------
SL = .38; roof = lambda r: D0 + .055 - SL * (r - RO)
NP, R1 = 72, 4.9
rp = np.r_[np.linspace(RO - .01, 1.75, 60), np.linspace(1.8, R1, 40)]
wp = np.interp(rp, [RO, 1.0, 1.5, 2.2, 3.5, R1], [.0245, .029, .038, .047, .052, .052])     # half width
hp = np.interp(rp, [RO, 1.5, R1], [.024, .030, .036])
img = bpy.data.images.load(HERE + '/uni.png') if not MASK else None
def pole_mat():
    m, t, b = nodes('uni'); b.inputs['Roughness'].default_value = .33; b.inputs['Coat Weight'].default_value = .45; b.inputs['Coat Roughness'].default_value = .16
    if img: x = t.nodes.new('ShaderNodeTexImage'); x.image = img; x.extension = 'EXTEND'; x.interpolation = 'Cubic'; t.links.new(x.outputs['Color'], b.inputs['Base Color'])
    tc = t.nodes.new('ShaderNodeTexCoord'); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 26; n.inputs['Detail'].default_value = 5; q = t.nodes.new('ShaderNodeBump'); q.inputs['Strength'].default_value = .16; q.inputs['Distance'].default_value = .004
    t.links.new(tc.outputs['Object'], n.inputs['Vector']); t.links.new(n.outputs['Fac'], q.inputs['Height']); t.links.new(q.outputs['Normal'], b.inputs['Normal']); return m
PM = pole_mat(); V, Fc, UV = [], [], []
cs = [(-1, -1), (-1, .25), (-.94, .62), (-.74, .88), (-.42, 1), (.42, 1), (.74, .88), (.94, .62), (1, .25), (1, -1)]; m = len(cs)
for i in range(NP):
    a = (i + .5) / NP * TAU + rng.normal(0, .0016); c, s = math.cos(a), math.sin(a); b = len(V); tw = 1 + rng.normal(0, .03); dz = rng.normal(0, .0025)
    for r, w, h in zip(rp, wp, hp):
        for u, q in cs: V.append((r * c - u * w * tw * s, r * s + u * w * tw * c, -(roof(r) + dz) + q * h)); UV.append(((r - RO) / (1.75 - RO), u * .5 + .5))
    for k in range(len(rp) - 1):
        for j in range(m - 1): p = b + k * m + j; Fc.append((p, p + m, p + m + 1, p + 1))
ROOF = [mesh('uni', V, Fc, PM, 50, UV)]
na, nr = 1440, 60; V, Fc = [], []                     # the cloth sags a little between the poles
for r in np.linspace(RO - .03, R1, nr):
    for i in range(na): a = i / na * TAU; V.append((r * math.cos(a), r * math.sin(a), -(roof(r) + .040 - .012 * abs(math.sin(a * NP / 2)) * min(1, r / 1.5) + .004 * math.sin(a * 211 + r * 9))))
for k in range(nr - 1):
    for i in range(na): j = (i + 1) % na; Fc.append((k * na + i, k * na + j, (k + 1) * na + j, (k + 1) * na + i))
ROOF.append(mesh('cloth', V, Fc, CLOTH, 60))

# ---------- the sky behind the crown ----------
def emit(name, col, st, img=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); e = t.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*col, 1); e.inputs['Strength'].default_value = st; t.links.new(e.outputs[0], o.inputs[0])
    if img: x = t.nodes.new('ShaderNodeTexImage'); x.image = img; t.links.new(x.outputs['Color'], e.inputs['Color'])
    return m
q = 1.25; SKYD = 4.2
SKY = mesh('sky', [(-q, -q, -SKYD), (q, -q, -SKYD), (q, q, -SKYD), (-q, q, -SKYD)], [(0, 1, 2, 3)], emit('sky', (.05, .14, .42), 1.45, None if MASK else bpy.data.images.load(HERE + '/sky.png')), None, [(0, 0), (1, 0), (1, 1), (0, 1)])

SKY.visible_diffuse = SKY.visible_glossy = False       # a picture of the sky; its light comes from lamps

# ---------- light ----------
def area(name, loc, to, size, power, col, cam=False, spread=180):
    from mathutils import Vector
    l = bpy.data.lights.new(name, 'AREA'); l.shape = 'DISK'; l.size = size; l.energy = power; l.color = col; l.spread = math.radians(spread); o = add(bpy.data.objects.new(name, l)); o.location = loc
    o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = cam; return o
def point(name, loc, size, power, col):
    l = bpy.data.lights.new(name, 'POINT'); l.shadow_soft_size = size; l.energy = power; l.color = col; o = add(bpy.data.objects.new(name, l)); o.location = loc; o.visible_camera = False; return o
def only(light, obs):                                # light linking: this lamp reaches only these objects
    k = bpy.data.collections.new(light.name + '-to'); [k.objects.link(o) for o in obs]; light.light_linking.receiver_collection = k; return light
if not MASK:
    only(point('burst', (0, 0, -(D0 - .20)), .12, 50, (1, .74, .48)), ROOF)               # the light of the new year, just under the crown
    only(point('burst-digits', (0, 0, -(D0 - .30)), .20, 9, (1, .74, .50)), DIG)
    only(point('burst-crown', (-.35, .45, -(D0 - .85)), .22, 21, (1, .94, .86)), TOO)
    only(area('sky-in', (0, 0, -(D0 + .9)), (0, 0, 0), 1.0, 5, (.70, .82, 1)), TOO + ROOF)   # daylight from above: rims of ring and spokes
    k = PX(120, 300, .35); only(area('key', (k[0] - .55, k[1] + .75, -.05), (*PX(470, 640, 1.5), -1.5), 1.4, 34, (1, .97, .94)), DIG + TOO)   # soft key from the upper left
    k = PX(60, 160, .35); only(area('key-roof', (k[0] - .5, k[1] + .7, -.05), (*PX(430, 640, 1.5), -1.5), 1.2, 17, (1, .90, .80)), ROOF)
    k = PX(300, 1500, .5); only(area('hearth', (k[0], k[1] - .4, -.25), (*PX(400, 900, 1.6), -1.6), .8, 18, (1, .40, .16)), ROOF)           # the glow of the hearth from below
    k = PX(420, 1260, .5); only(area('fill-digits', (k[0], k[1] - .25, -.02), (*PX(500, 830, 1.5), -1.5), 1.1, 22, (1, .90, .82)), DIG)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; t = w.node_tree; bg = t.nodes['Background']; bg.inputs['Strength'].default_value = 0
if not MASK:                                         # only reflections see this room: soft warm windows that run over gold and lacquer
    N = t.nodes.new; tc, dt, rp_, lp, mx = N('ShaderNodeTexCoord'), N('ShaderNodeVectorMath'), N('ShaderNodeValToRGB'), N('ShaderNodeLightPath'), N('ShaderNodeMapRange')
    dt.operation = 'DOT_PRODUCT'; dt.inputs[1].default_value = (-.36, .48, .30); t.links.new(tc.outputs['Generated'], dt.inputs[0]); ad = N('ShaderNodeMath'); ad.inputs[1].default_value = .5; t.links.new(dt.outputs['Value'], ad.inputs[0]); t.links.new(ad.outputs[0], rp_.inputs['Fac'])
    e = rp_.color_ramp.elements; e[0].position, e[0].color = 0, (.02, .006, .008, 1); e[1].position, e[1].color = 1, (.10, .03, .02, 1)
    for p_, c_ in ((.42, (.10, .028, .018, 1)), (.60, (.55, .20, .09, 1)), (.72, (1.5, 1.15, .85, 1)), (.80, (1.7, 1.45, 1.2, 1)), (.88, (.35, .14, .08, 1))): q_ = e.new(p_); q_.color = c_
    mx.inputs['To Min'].default_value = .06; mx.inputs['To Max'].default_value = 1; t.links.new(lp.outputs['Is Glossy Ray'], mx.inputs['Value']); t.links.new(rp_.outputs['Color'], bg.inputs['Color']); t.links.new(mx.outputs['Result'], bg.inputs['Strength'])

# ---------- camera, render ----------
cam = bpy.data.cameras.new('cam'); co = add(bpy.data.objects.new('cam', cam)); sc.camera = co
cam.sensor_fit = 'HORIZONTAL'; cam.sensor_width = 36; cam.lens = F / W * 36; cam.shift_x = (W / 2 - CX) / W; cam.shift_y = (CY - H / 2) / W; cam.clip_start = .01
if not MASK: cam.dof.use_dof = True; cam.dof.focus_distance = 1.85; cam.dof.aperture_fstop = 5.6
r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, SCALE; r.film_transparent = False
if '--crop' in A: x0, y0, x1, y1 = map(float, opt('--crop', '').split(',')); r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0, x1, 1 - y1, 1 - y0   # fractions, from the top left
c = sc.cycles; c.device = 'CPU'; c.samples = SAMPLES; c.use_adaptive_sampling = True; c.adaptive_threshold = .012; c.max_bounces = 7; c.diffuse_bounces = 4; c.glossy_bounces = 4; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 4
if MASK:                                             # R digits, G toono (ring, spokes, hub), B sky
    c.samples = 32; c.use_denoising = False
    for L_, col in ((DIG, (1, 0, 0)), (TOO, (0, 1, 0)), ([SKY], (0, 0, 1)), (ROOF, (0, 0, 0))):
        mm = emit('m%s' % (col,), col, 1)
        for o in L_: o.data.materials.clear(); o.data.materials.append(mm)
else: c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
sc.view_settings.view_transform = 'Raw' if MASK else 'Standard'
r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '16'; r.filepath = OUT
bpy.ops.render.render(write_still=True); print('done', OUT)
