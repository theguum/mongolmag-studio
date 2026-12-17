#!/usr/bin/env python3
"""Хүний зургийг дэвсгэрээс нь салгана (BiRefNet ONNX, MIT).

  python3 engine/poster/cutout.py <model.onnx> <out_dir> <photo> [<photo> ...]

Гаралт: <out_dir>/<name>.png (RGBA, эх хэмжээгээр).
Загвар: github.com/danielgatis/rembg releases -> BiRefNet-general-epoch_244.onnx
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
import onnxruntime as ort

MEAN = np.array([0.485, 0.456, 0.406], np.float32)
STD = np.array([0.229, 0.224, 0.225], np.float32)


def matte(sess, im, size=1024):
    x = np.asarray(im.convert('RGB').resize((size, size), Image.LANCZOS), np.float32) / 255.0
    x = ((x - MEAN) / STD).transpose(2, 0, 1)[None]
    out = sess.run(None, {sess.get_inputs()[0].name: x})[-1]
    p = 1.0 / (1.0 + np.exp(-out[0, 0]))
    p = (p - p.min()) / max(1e-6, p.max() - p.min())
    return Image.fromarray((p * 255).astype(np.uint8)).resize(im.size, Image.LANCZOS)


def main():
    model, out_dir, files = sys.argv[1], sys.argv[2], sys.argv[3:]
    os.makedirs(out_dir, exist_ok=True)
    so = ort.SessionOptions()
    so.intra_op_num_threads = os.cpu_count() or 4
    so.enable_cpu_mem_arena = False   # санах ой бага зарцуулна (загвар ≈1 GB)
    so.enable_mem_pattern = False
    sess = ort.InferenceSession(model, so, providers=['CPUExecutionProvider'])
    for f in files:
        im = Image.open(f).convert('RGB')
        a = matte(sess, im)
        rgba = im.copy()
        rgba.putalpha(a)
        name = os.path.splitext(os.path.basename(f))[0]
        rgba.save(os.path.join(out_dir, name + '.png'))
        cov = np.asarray(a, np.float32).mean() / 255
        print(f'{name}: {im.size} alpha-coverage {cov:.2f}', flush=True)


if __name__ == '__main__':
    main()
