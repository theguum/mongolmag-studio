# makes img/thumb-galdan-cut.webp: cut-out + full photo -> throne hole closed, shadows lifted softly (statue only: it is backlit in the photo)
#   python3 thumb-cut.py <cut-out.png> <photo.jpg> <out.webp>      photo: File:Statue_of_Galdan_Boshughtu_Khan.jpg, 960 px, CC0
import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
cut, photo, out = sys.argv[1:4]
a = Image.open(cut).getchannel('A'); rgb = Image.open(photo).convert('RGB')
ImageDraw.Draw(a).polygon([(702, 604), (748, 600), (800, 616), (817, 640), (822, 1036), (704, 1036)], fill=255)
box, W, H = (60, 430, 900, 990), 1680, 1120
a = a.crop(box).resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(2)).point(lambda v: max(0, min(255, int((v - 110) * 2.1)))).filter(ImageFilter.GaussianBlur(.9))
rgb = rgb.crop(box).filter(ImageFilter.MedianFilter(3)).resize((W, H), Image.LANCZOS)
blur = lambda arr, r: np.asarray(Image.fromarray(np.uint8(np.clip(arr, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
x = np.asarray(rgb, np.float32) / 255; L = x @ np.array([.3, .59, .11], np.float32); base = blur(L, 16)
lift = (1 + 1.15 * np.clip(1 - base / .46, 0, 1))[..., None]                                  # by the blurred light, so no bands
w = blur(np.clip((x[..., 2] - x[..., 0] * .95) / (L + .06) * 1.3, 0, 1), 7)[..., None]         # bluish skylight in the shadows
bronze = (L[..., None] * lift) * np.array([1.14, .95, .74], np.float32)
y = np.clip(x * lift * (1 - w) + bronze * w, 0, 1); y = np.clip(y + (y - np.stack([blur(y[..., c], 2.2) for c in range(3)], -1)) * .55, 0, 1)
Y, X = np.mgrid[0:H, 0:W]; face = np.clip(1.5 - np.hypot((X - 973) / 135, (Y - 235) / 150) * 1.1, 0, 1)[..., None]      # the face sits in the hat's shadow
y = y * (1 - face) + np.power(np.clip(y, 0, 1), .66) * np.array([1.03, .99, .93], np.float32) * face; y = np.clip(y, 0, 1)
Image.fromarray(np.uint8(np.concatenate([y, np.asarray(a, np.float32)[..., None] / 255], 2) * 255), 'RGBA').save(out, quality=92, method=6)
