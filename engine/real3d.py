#!/usr/bin/env python3
"""Objects with real light and shadow: Blender's renderer (Cycles) + Poly Haven light, surfaces and models (engine/polyhaven.py).
  bash engine/real3d.sh <scene.py> <out.png> [--size 1000x600] [--samples 96] [--draft]      one picture, see-through background (RGBA)
  bash engine/real3d.sh <scene.py> <out folder> --frames 0-59 [--size 640x640]                a moving object: 0000.png, 0001.png, ...
scene.py:
  def scene(R):
      R.light('studio_small_09', power=1, turn=40)          the light of a real place (HDRI)
      R.soft((-2,-2,3), size=2, power=200, color='#FFD9C0') one more soft lamp; aims at the middle
      a = R.obj('ceramic_vase_03', at=(0,0), size=1, turn=20)   a model, standing on the floor, biggest side = size
      R.ground('#E4552F')                                   only the shadow is drawn; its colour shines back on the object
      R.floor('oak_veneer_01', size=6, tile=1.5)            or a real surface to stand on
      R.cam((0,-4.5,1.6), aim=(0,0,.45), lens=70, blur=0)   blur = lens opening (f-number), 0 = all sharp
      def frame(f): a.rotation_euler.z = f*.05              optional: where things are in frame f
      return frame
Units: 1 = about 1 m, z up, the camera looks from -y."""
import argparse, importlib.util, json, math, os, sys, time
import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
PH = os.path.join(HERE, 'assets', 'polyhaven')


def lin(h):
    """#RRGGBB -> the renderer's linear colour"""
    c = [int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


def asset(slug, name=''):
    p = os.path.join(PH, slug, name)
    if not os.path.exists(p):
        sys.exit(f'{slug}: first run  python3 engine/polyhaven.py get {slug}')
    return p


class R:
    def __init__(s, size, samples, draft):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        s.sc = bpy.context.scene
        r, c = s.sc.render, s.sc.cycles
        r.engine, c.device, c.samples = 'CYCLES', 'CPU', 24 if draft else samples
        c.use_denoising, c.use_adaptive_sampling, c.adaptive_threshold = True, True, .05 if draft else .02
        c.max_bounces, c.caustics_reflective, c.caustics_refractive = 8, False, False
        c.sample_clamp_indirect = 6
        r.use_persistent_data, r.film_transparent = True, True
        k = .5 if draft else 1
        r.resolution_x, r.resolution_y = round(size[0] * k), round(size[1] * k)
        r.image_settings.file_format, r.image_settings.color_mode = 'PNG', 'RGBA'
        s.sc.view_settings.view_transform = 'AgX'
        s.contrast('Medium High Contrast')
        s.sc.world = bpy.data.worlds.new('w')

    def contrast(s, name, exposure=0):
        for n in ('AgX - ' + name, name):
            try:
                s.sc.view_settings.look = n
                break
            except TypeError:
                pass
        s.sc.view_settings.exposure = exposure

    def light(s, slug, power=1, turn=0, tint=None, show=False):
        t = s.sc.world.node_tree
        t.nodes.clear()
        N, L = t.nodes.new, t.links.new
        co, mp, en, bg, out = N('ShaderNodeTexCoord'), N('ShaderNodeMapping'), N('ShaderNodeTexEnvironment'), N('ShaderNodeBackground'), N('ShaderNodeOutputWorld')
        en.image = bpy.data.images.load(asset(slug, 'light.hdr'))
        mp.inputs['Rotation'].default_value[2] = math.radians(turn)
        bg.inputs['Strength'].default_value = power
        L(co.outputs['Generated'], mp.inputs['Vector']); L(mp.outputs['Vector'], en.inputs['Vector'])
        src = en.outputs['Color']
        if tint:
            mx = N('ShaderNodeMix'); mx.data_type, mx.blend_type = 'RGBA', 'MULTIPLY'
            mx.inputs[0].default_value = 1
            L(src, mx.inputs[6]); mx.inputs[7].default_value = lin(tint); src = mx.outputs[2]
        L(src, bg.inputs['Color']); L(bg.outputs['Background'], out.inputs['Surface'])
        s.sc.render.film_transparent = not show
        return mp

    def fill(s, color='#FFE9DC', power=.6):
        """an even light from everywhere, when no HDRI is wanted"""
        t = s.sc.world.node_tree
        t.nodes.clear()
        bg, out = t.nodes.new('ShaderNodeBackground'), t.nodes.new('ShaderNodeOutputWorld')
        bg.inputs['Color'].default_value, bg.inputs['Strength'].default_value = lin(color), power
        t.links.new(bg.outputs['Background'], out.inputs['Surface'])

    def soft(s, at, size=2, power=200, color='#FFFFFF', aim=(0, 0, .4), shine=True, only=None):
        """a soft lamp; shine=False: it lights, but is not mirrored on shiny things; only=[objects]: it lights just these"""
        d = bpy.data.lights.new('soft', 'AREA')
        d.shape, d.size, d.energy, d.color = 'DISK', size, power, lin(color)[:3]
        o = s._aim(s._add('soft', d, at), aim)
        o.visible_glossy = shine
        if only:
            c = bpy.data.collections.new('only')
            for x in only:
                c.objects.link(x)
            o.light_linking.receiver_collection = c
        return o

    def sun(s, turn=-60, height=14, power=4, color='#FFB37A', soft=1.5):
        """the sun: turn = where it stands (0 = behind the camera, 90 = right, 180 = behind the object), height in degrees above the ground"""
        d = bpy.data.lights.new('sun', 'SUN')
        d.energy, d.color, d.angle = power, lin(color)[:3], math.radians(soft)
        a, h = math.radians(turn), math.radians(height)
        return s._aim(s._add('sun', d, (math.sin(a) * math.cos(h) * 9, -math.cos(a) * math.cos(h) * 9, math.sin(h) * 9)), (0, 0, 0))

    def cam(s, at=(0, -4.5, 1.6), aim=(0, 0, .45), lens=70, blur=0):
        d = bpy.data.cameras.new('cam')
        d.lens = lens
        if blur:
            d.dof.use_dof, d.dof.aperture_fstop, d.dof.focus_distance = True, blur, (Vector(aim) - Vector(at)).length
        s.sc.camera = s._aim(s._add('cam', d, at), aim)
        return s.sc.camera

    def _add(s, name, data, at=(0, 0, 0)):
        o = bpy.data.objects.new(name, data)
        o.location = at
        s.sc.collection.objects.link(o)
        return o

    def _aim(s, o, aim):
        o.rotation_euler = (Vector(aim) - o.location).to_track_quat('-Z', 'Y').to_euler()
        return o

    def drop(s, o):
        """takes an object away again (for frames that build something new)"""
        d = o.data; bpy.data.objects.remove(o)
        if d is not None and not d.users and isinstance(d, bpy.types.Mesh):
            bpy.data.meshes.remove(d)

    def text(s, words, at, size, mat, font='/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf', depth=.004, center=True):
        """letters standing upright, they look at the camera (-y)"""
        c = bpy.data.curves.new('text', 'FONT'); c.body, c.size, c.extrude, c.font = words, size, depth, bpy.data.fonts.load(font)
        c.align_x = 'CENTER' if center else 'LEFT'; c.materials.append(mat); o = s._add('text', c, at); o.rotation_euler.x = math.pi / 2
        return o

    def put(s, objs, at=(0, 0), size=1, turn=0, z=0):
        """gather objects under one handle, scale the biggest side to size, stand them on the floor"""
        bpy.context.view_layer.update()
        P = [o.matrix_world @ Vector(c) for o in objs if o.type == 'MESH' for c in o.bound_box]
        lo, hi = Vector(map(min, zip(*P))), Vector(map(max, zip(*P)))
        k = size / max(hi - lo)
        a, b = s._add('h', None, (at[0], at[1], z)), s._add('c', None)
        b.parent, b.scale, b.location = a, (k,) * 3, Vector((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z)) * k
        for o in objs:
            if o.parent is None or o.parent not in objs:
                o.parent = b
        a.rotation_euler.z = math.radians(turn)
        a['box'] = list((hi - lo) * k)
        return a

    def obj(s, slug, pick=None, **kw):
        """a model; pick = keep only the parts whose name holds this text (some models come as a set)"""
        old = set(bpy.data.objects)
        b = os.path.join(asset(slug), 'model.blend')
        if os.path.exists(b):
            with bpy.data.libraries.load(b) as (src, dst):
                dst.objects = src.objects
            for o in dst.objects:
                s.sc.collection.objects.link(o)
        else:
            bpy.ops.import_scene.gltf(filepath=asset(slug, 'model.gltf'))
        new = [o for o in bpy.data.objects if o not in old]
        if pick:
            for o in [o for o in new if o.type == 'MESH' and pick not in o.name]:
                new.remove(o); bpy.data.objects.remove(o)
        return s.put(new, **kw)

    def mesh(s, kind, mat=None, smooth=True, mods=(), **kw):
        """a plain shape: R.mesh('uv_sphere', mat, segments=64, ring_count=32, radius=.5)"""
        getattr(bpy.ops.mesh, f'primitive_{kind}_add')(**kw)
        o = bpy.context.object
        if smooth:
            bpy.ops.object.shade_smooth()
        if mat:
            o.data.materials.append(mat)
        return o

    def grid(s, name, V, F, uv=None, mat=(), which=None, smooth=True):
        """a shape from points and faces; which = number of the material for each face"""
        m = bpy.data.meshes.new(name)
        m.from_pydata(V, [], F)
        if uv:
            m.uv_layers.new().data.foreach_set('uv', [c for f in F for i in f for c in uv[i]])
        for x in mat:
            m.materials.append(x)
        if which:
            m.polygons.foreach_set('material_index', which)
        m.polygons.foreach_set('use_smooth', [smooth] * len(F))
        m.validate(); m.update()
        return s._add(name, m)

    def lathe(s, prof, mat, seg=192):
        """a turned shape (bowl, cup): prof = [(radius, height, material number), ...] from the foot outside to the middle inside;
        pictures in the materials run once round (u) and once along each material's strip (v)"""
        V, F, uv, w, run, n = [], [], [], [], [], len(prof)
        i = 0
        while i < n:                                                     # v runs 0..1 along every strip of one material
            j = i
            while j + 1 < n and prof[j][2] == prof[i][2]:
                j += 1
            d = [0]
            for a, b in zip(prof[i:j], prof[i + 1:j + 1]):
                d.append(d[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
            run.append((i, j, [x / (d[-1] or 1) for x in d]))
            i = max(j, i + 1)
        for i, j, d in run:
            base = len(V)
            for (r, z, _), v in zip(prof[i:j + 1], d):
                for k in range(seg + 1):
                    a = 2 * math.pi * k / seg
                    V.append((r * math.cos(a), r * math.sin(a), z)); uv.append((k / seg, v))
            for q in range(j - i):
                for k in range(seg):
                    a = base + q * (seg + 1) + k
                    F.append((a, a + 1, a + seg + 2, a + seg + 1)); w.append(prof[i][2])
        o = s.grid('lathe', V, F, uv, mat, w)
        md = o.modifiers.new('w', 'WELD'); md.merge_threshold = 1e-5
        return o

    def paint(s, color='#F4512C', rough=.4, metal=0, coat=0, **more):
        m = bpy.data.materials.new('paint')
        b = m.node_tree.nodes['Principled BSDF'].inputs
        b['Base Color'].default_value, b['Roughness'].default_value, b['Metallic'].default_value, b['Coat Weight'].default_value = lin(color), rough, metal, coat
        for k, v in more.items():
            b[k.replace('_', ' ')].default_value = v
        return m

    def skin(s, slug, tile=1, tint=None, bump=1, box=True):
        """a real surface (texture set) as a material; tile = how many metres one picture covers"""
        m = bpy.data.materials.new(slug)
        t = m.node_tree
        N, L, b = t.nodes.new, t.links.new, t.nodes['Principled BSDF']
        co, mp = N('ShaderNodeTexCoord'), N('ShaderNodeMapping')
        mp.inputs['Scale'].default_value = (1 / tile,) * 3
        L(co.outputs['Object'], mp.inputs['Vector'])

        def pic(name, colour=False):
            f = next((p for e in ('.jpg', '.png') if os.path.exists(p := os.path.join(asset(slug), name + e))), None)
            if not f:
                return None
            n = N('ShaderNodeTexImage')
            n.image = bpy.data.images.load(f)
            n.image.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'
            if box:
                n.projection, n.projection_blend = 'BOX', .2
            L(mp.outputs['Vector'], n.inputs['Vector'])
            return n.outputs['Color']
        c = pic('color', True)
        if c and tint:
            mx = N('ShaderNodeMix'); mx.data_type, mx.blend_type = 'RGBA', 'MULTIPLY'
            mx.inputs[0].default_value = 1
            L(c, mx.inputs[6]); mx.inputs[7].default_value = lin(tint); c = mx.outputs[2]
        if c:
            L(c, b.inputs['Base Color'])
        for name, slot in (('rough', 'Roughness'), ('metal', 'Metallic')):
            x = pic(name)
            if x:
                L(x, b.inputs[slot])
        h = pic('height')
        if h:
            bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = min(1, .6 * bump); bp.inputs['Distance'].default_value = .02 * bump
            L(h, bp.inputs['Height']); L(bp.outputs['Normal'], b.inputs['Normal'])
        return m

    def floor(s, slug=None, size=8, tile=1.5, mat=None, **kw):
        return s.mesh('plane', mat or s.skin(slug, tile, **kw), smooth=False, size=size)

    def ground(s, color='#E4552F', size=30):
        o = s.mesh('plane', s.paint(color, rough=.9), smooth=False, size=size)
        o.is_shadow_catcher = True
        return o


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('scene'); p.add_argument('out')
    p.add_argument('--size', default='1000x600'); p.add_argument('--samples', type=int, default=96)
    p.add_argument('--frames'); p.add_argument('--draft', action='store_true')
    a = p.parse_args()
    sp = importlib.util.spec_from_file_location('scene', os.path.abspath(a.scene))
    m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    t, r = time.time(), R([int(x) for x in a.size.split('x')], a.samples, a.draft)
    frame = m.scene(r)
    if a.frames:
        lo, _, hi = a.frames.partition('-')
        os.makedirs(a.out, exist_ok=True)
        todo = [(f, os.path.join(a.out, f'{f:04}.png')) for f in range(int(lo), int(hi or lo) + 1)]
        todo = [(f, o) for f, o in todo if not os.path.exists(o)]
    else:
        todo = [(0, a.out)]
    for f, o in todo:
        if frame:
            frame(f)
        r.sc.render.filepath = os.path.abspath(o)
        bpy.ops.render.render(write_still=True)
    print(f'{len(todo)} picture(s), {time.time() - t:.0f} s')
