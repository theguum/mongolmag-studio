"""Rebuild the mongolmag logo as clean vector SVG from the 2000px original.
python3 extract.py <original.jpg>
  -> logo-full.svg  (wordmark + star + "Gol" script + tagline)
     logo-mark.svg  (no tagline: for small sizes, where the tagline is unreadable)
     logo-white.svg (wordmark only, single colour)"""
import sys, time
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
import potrace

SRC = sys.argv[1]
X0, Y0, X1, Y1 = 380, 570, 1680, 1520      # logo area inside the original (without the ring)
S = 3                                       # supersample before thresholding
RED = "#FF1F1F"

im = Image.open(SRC).convert("RGB").crop((X0, Y0, X1, Y1))
im = im.resize((im.width * S, im.height * S), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2))
a = np.asarray(im).astype(np.float32) / 255
R, G, B = a[..., 0], a[..., 1], a[..., 2]
w = np.minimum(np.minimum(R, G), B)                      # whiteness
r = np.clip((R - np.maximum(G, B)) / 0.83, 0, 1)         # redness (pure logo red -> 1)
W = w > 0.5
Rm = r > 0.5
H, Wd = W.shape

def dilate(mask, rad): return ndi.distance_transform_edt(~mask) <= rad
def closing(mask, rad): return ndi.distance_transform_edt(dilate(mask, rad)) > rad

lab, n = ndi.label(Rm)
cy = ndi.center_of_mass(Rm, lab, range(1, n + 1))
tag_ids = [i + 1 for i, c in enumerate(cy) if c[0] / S + Y0 > 1340]
tagline = np.isin(lab, tag_ids)
script = Rm & ~tagline                                   # star + "Gol"
print("red components", n, "tagline parts", len(tag_ids))

# 1) white letters continue underneath the red script: fill only the slits the script cut into them
Wfill = W | (dilate(script, 4) & closing(W, 8 * S))

# 2) the tail of the "g" ends in a straight cut that the tagline ("...ds.") partly hides: rebuild it.
def loc(x, y): return int(round((x - X0) * S)), int(round((y - Y0) * S))
wx0, wy0 = loc(1215, 1345); wx1, wy1 = loc(1335, 1465)
pts = []
for y in range(wy0, wy1):
    xs = np.nonzero(W[y, wx0:wx1])[0]
    if not len(xs): continue
    x = wx0 + xs[0]
    if Rm[y, max(x - 14, 0):x].any() or tagline[max(y - 10, 0):y + 10, max(x - 14, 0):x + 4].any(): continue   # edge hidden by a red letter
    pts.append((x, y))
pts = np.array(pts, float)
# keep the straight run that starts at the inner corner (top) and the outer-corner points (bottom) -> robust line fit
top = pts[pts[:, 1] < pts[:, 1].min() + 16 * S]
k, b = np.polyfit(top[:, 1], top[:, 0], 1)               # x = k*y + b
res = np.abs(pts[:, 0] - (k * pts[:, 1] + b))
print("terminal line: x = %.4f*y + %.1f ; visible edge points %d, max residual of top run %.2f px(3x)" % (k, b, len(top), np.abs(top[:, 0] - (k * top[:, 1] + b)).max()))
# outer edge of the tail just below the hidden tip: extend it straight up to meet the terminal cut
op = []
for y in range(loc(0, 1423)[1], loc(0, 1447)[1]):
    xs = np.nonzero(W[y, wx0:wx1])[0]
    if len(xs): op.append((wx0 + xs[0], y))
op = np.array(op, float)
k2, b2 = np.polyfit(op[:, 1], op[:, 0], 1)              # x = k2*y + b2
yi = (b2 - b) / (k - k2); xi = k * yi + b
print("outer edge: x = %.4f*y + %.1f ; tail tip at original px (%.1f, %.1f)" % (k2, b2, xi / S + X0, yi / S + Y0))
yy, xx = np.mgrid[0:H, 0:Wd]
win = (xx >= wx0 - 30 * S) & (xx < wx1) & (yy >= wy0) & (yy < wy1)
tail_side = (xx >= k * yy + b) & (xx >= k2 * yy + b2)
Wfill = (Wfill | (dilate(tagline, 5) & tail_side & win)) & ~(win & ~tail_side & dilate(tagline, 8))

def trace(mask):
    t = time.time()
    bm = potrace.Bitmap(~mask)   # potracer treats dark (False) as ink
    pl = bm.trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.4)
    d = []
    for c in pl:
        s = c.start_point
        d.append(f"M{s.x/S:.2f} {s.y/S:.2f}")
        for seg in c.segments:
            if seg.is_corner:
                d.append(f"L{seg.c.x/S:.2f} {seg.c.y/S:.2f}L{seg.end_point.x/S:.2f} {seg.end_point.y/S:.2f}")
            else:
                d.append(f"C{seg.c1.x/S:.2f} {seg.c1.y/S:.2f} {seg.c2.x/S:.2f} {seg.c2.y/S:.2f} {seg.end_point.x/S:.2f} {seg.end_point.y/S:.2f}")
        d.append("Z")
    print("traced", len(pl), "curves in", round(time.time() - t, 1), "s")
    return "".join(d)

def bbox(*masks):
    m = np.zeros_like(masks[0])
    for q in masks: m |= q
    ys, xs = np.nonzero(m)
    return xs.min() / S, ys.min() / S, xs.max() / S, ys.max() / S

dW, dRall, dRmark = trace(Wfill), trace(Rm), trace(script)
star = lab == (1 + int(np.argmin([abs(c[1] / S + X0 - 1070) + abs(c[0] / S + Y0 - 775) if (i + 1) not in tag_ids else 1e9 for i, c in enumerate(cy)])))
sb = bbox(star)

def svg(name, layers, bb, pad=6):
    x0, y0, x1, y1 = bb
    vb = f"{x0-pad:.1f} {y0-pad:.1f} {x1-x0+2*pad:.1f} {y1-y0+2*pad:.1f}"
    body = "".join(f'<path fill="{c}" fill-rule="evenodd" d="{d}"/>' for c, d in layers)
    open(name, "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{body}</svg>')
    print(name, "viewBox", vb, "aspect", round((x1-x0+2*pad)/(y1-y0+2*pad), 4))

bb = bbox(Wfill, Rm)
svg("logo-full.svg", [("#fff", dW), (RED, dRall)], bb)
svg("logo-mark.svg", [("#fff", dW), (RED, dRmark)], bb)
svg("logo-white.svg", [("#fff", dW)], bb)
print("star centre in viewBox units: %.1f %.1f  size %.1f x %.1f" % ((sb[0]+sb[2])/2, (sb[1]+sb[3])/2, sb[2]-sb[0], sb[3]-sb[1]))
