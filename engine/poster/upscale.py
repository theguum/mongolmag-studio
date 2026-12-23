#!/usr/bin/env python3
"""Зургийг 4× томруулж тод болгоно (Real-ESRGAN, BSD-3-Clause) — torch шаардлагагүй, onnxruntime дээр ажиллана.

  python3 engine/poster/upscale.py <weights.pth> <in.(jpg|png)> <out.png> [--box x0,y0,x1,y1] [--blend 0.7] [--tile 192] [--threads 4]

  --box    зөвхөн энэ хэсгийг томруулна (эх зургийн px)
  --blend  загварын үр дүн / энгийн Lanczos-ийн харьцаа (1 = бүтэн загвар). Хүний нүүрэнд 0.6–0.75: хэт гөлгөр болохоос сэргийлнэ
Альфа сувагтай (RGBA) зургийн альфаг мөн томруулна. Олон зургийг зэрэг: процесс бүрд --threads 1.

Жин (.pth), хадгалахгүй — scratchpad-д татна: github.com/xinntao/Real-ESRGAN/releases
  RealESRGAN_x4plus.pth (гэрэл зураг) · RealESRGAN_x4plus_anime_6B.pth (лого, зураас) · realesr-general-x4v3.pth (хурдан)
.pth-ийг зөвхөн тоон массив уншдаг хязгаарлагдмал unpickler-ээр нээнэ (дурын код ажиллуулахгүй).
"""
import io, os, pickle, sys, zipfile
import numpy as np
from PIL import Image
import onnx
from onnx import TensorProto, helper, numpy_helper
import onnxruntime as ort


# ---------- .pth унших ----------
class _Storage:
    def __init__(self, dtype, key):
        self.dtype, self.key = dtype, key


class _Dict(dict):   # OrderedDict-ийн оронд (state_dict дээр _metadata атрибут бичигддэг)
    pass


_DT = {'FloatStorage': np.float32, 'HalfStorage': np.float16, 'DoubleStorage': np.float64, 'LongStorage': np.int64}


def load_pth(path):
    z = zipfile.ZipFile(path)
    root = [n for n in z.namelist() if n.endswith('data.pkl')][0][:-len('data.pkl')]

    def rebuild(storage, offset, size, stride, *_):
        a = np.frombuffer(z.read(f'{root}data/{storage.key}'), dtype=storage.dtype)
        n = int(np.prod(size)) if size else 1
        want, s = [], 1
        for d in reversed(size):
            want.insert(0, s)
            s *= d
        if tuple(stride) != tuple(want):
            raise ValueError('non-contiguous tensor')
        return a[offset:offset + n].reshape(size).astype(np.float32)

    class U(pickle.Unpickler):
        def find_class(self, mod, name):
            if (mod, name) == ('collections', 'OrderedDict'):
                return _Dict
            if (mod, name) == ('torch._utils', '_rebuild_tensor_v2'):
                return rebuild
            if mod == 'torch' and name in _DT:
                return _DT[name]
            raise pickle.UnpicklingError(f'blocked: {mod}.{name}')

        def persistent_load(self, pid):
            return _Storage(pid[1], pid[2])   # ('storage', type, key, location, numel)

    sd = U(io.BytesIO(z.read(root + 'data.pkl'))).load()
    for k in ('params_ema', 'params'):
        if k in sd:
            return sd[k]
    return sd


# ---------- ONNX граф ----------
def build(sd):
    nodes, inits, cnt = [], [], [0]

    def nid(p='t'):
        cnt[0] += 1
        return f'{p}{cnt[0]}'

    def const(a, name=None):
        name = name or nid('c')
        inits.append(numpy_helper.from_array(np.asarray(a), name))
        return name

    def op(t, xs, **kw):
        o = nid()
        nodes.append(helper.make_node(t, xs, [o], **kw))
        return o

    def conv(x, key):
        w = sd[key + '.weight']
        p = w.shape[2] // 2
        return op('Conv', [x, const(w), const(sd[key + '.bias'])], pads=[p] * 4, kernel_shape=list(w.shape[2:]))

    lr = lambda x: op('LeakyRelu', [x], alpha=0.2)
    up = lambda x, k=2: op('Resize', [x, '', const(np.array([1, 1, k, k], np.float32))], mode='nearest', nearest_mode='floor', coordinate_transformation_mode='asymmetric')
    if 'conv_first.weight' in sd:                                   # RRDBNet (x4plus, anime_6B)
        k02 = const(np.array(0.2, np.float32))
        f = conv('x', 'conv_first')
        n = 1 + max(int(k.split('.')[1]) for k in sd if k.startswith('body.'))
        y = f
        for i in range(n):
            r0 = y
            for j in (1, 2, 3):
                b, feats = f'body.{i}.rdb{j}', [y]
                for c in (1, 2, 3, 4):
                    feats.append(lr(conv(op('Concat', feats, axis=1) if len(feats) > 1 else y, f'{b}.conv{c}')))
                y = op('Add', [op('Mul', [conv(op('Concat', feats, axis=1), f'{b}.conv5'), k02]), y])
            y = op('Add', [op('Mul', [y, k02]), r0])
        y = op('Add', [f, conv(y, 'conv_body')])
        y = lr(conv(up(y), 'conv_up1'))
        y = lr(conv(up(y), 'conv_up2'))
        y = conv(lr(conv(y, 'conv_hr')), 'conv_last')
    else:                                                          # SRVGGNetCompact (realesr-general-x4v3)
        ids = sorted({int(k.split('.')[1]) for k in sd if k.startswith('body.')})
        y = 'x'
        for i in ids:
            w = sd[f'body.{i}.weight']
            y = conv(y, f'body.{i}') if w.ndim == 4 else op('PRelu', [y, const(w.reshape(-1, 1, 1))])
        y = op('DepthToSpace', [y], blocksize=4, mode='CRD')
        y = op('Add', [y, up('x', 4)])
    nodes.append(helper.make_node('Identity', [y], ['y']))
    g = helper.make_graph(nodes, 'esrgan', [helper.make_tensor_value_info('x', TensorProto.FLOAT, [1, 3, None, None])],
                          [helper.make_tensor_value_info('y', TensorProto.FLOAT, [1, 3, None, None])], inits)
    return helper.make_model(g, opset_imports=[helper.make_opsetid('', 17)], ir_version=9)


def session(weights, threads=0):
    cache = os.path.splitext(weights)[0] + '.onnx'
    if not os.path.exists(cache):
        onnx.save(build(load_pth(weights)), cache)
    so = ort.SessionOptions()
    so.intra_op_num_threads = threads or os.cpu_count() or 4
    return ort.InferenceSession(cache, so, providers=['CPUExecutionProvider'])


def run(sess, rgb, tile=192, pad=12):
    """rgb: HxWx3 float 0..1 → 4H×4W×3"""
    H, W, _ = rgb.shape
    out = np.zeros((H * 4, W * 4, 3), np.float32)
    src = np.pad(rgb, ((pad, pad), (pad, pad), (0, 0)), mode='reflect')
    for y in range(0, H, tile):
        for x in range(0, W, tile):
            h, w = min(tile, H - y), min(tile, W - x)
            t = src[y:y + h + 2 * pad, x:x + w + 2 * pad].transpose(2, 0, 1)[None].astype(np.float32)
            r = sess.run(None, {'x': t})[0][0].transpose(1, 2, 0)
            out[y * 4:(y + h) * 4, x * 4:(x + w) * 4] = r[pad * 4:(pad + h) * 4, pad * 4:(pad + w) * 4]
        print(f'  {min(y + tile, H)}/{H}', flush=True)
    return np.clip(out, 0, 1)


def main():
    a = sys.argv[1:]
    opt = lambda k, d: a[a.index('--' + k) + 1] if '--' + k in a else d
    weights, src, dst = a[:3]
    im = Image.open(src)
    box = opt('box', None)
    if box:
        im = im.crop(tuple(int(v) for v in box.split(',')))
    alpha = im.getchannel('A') if im.mode == 'RGBA' else None
    rgb = np.asarray(im.convert('RGB'), np.float32) / 255
    out = run(session(weights, int(opt('threads', 0))), rgb, int(opt('tile', 192)))
    k = float(opt('blend', 1))
    if k < 1:
        lz = np.asarray(im.convert('RGB').resize((im.width * 4, im.height * 4), Image.LANCZOS), np.float32) / 255
        out = out * k + lz * (1 - k)
    o = Image.fromarray((out * 255 + .5).astype(np.uint8))
    if alpha is not None:
        o.putalpha(alpha.resize(o.size, Image.LANCZOS))
    o.save(dst)
    print(f'{dst}: {im.size} -> {o.size}')


if __name__ == '__main__':
    main()
