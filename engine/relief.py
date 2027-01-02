#!/usr/bin/env python3
"""Real heights for a piece of land: AWS Terrain Tiles (USGS SRTM / GMTED, Mapzen; credit «Өндөр: USGS, Mapzen»).
   python3 engine/relief.py <lon> <lat> <width km> <height km> <step km> <out.npz> [smallest lake, km²]
The middle of the picture is (lon, lat); equal-area (Lambert azimuthal) like engine/shapes.py, so outlines made with the same middle fit on it. out.npz: z (metres, row 0 = south), step, mid. P.relief (props3d) makes the land of it."""
import math, os, sys, time, urllib.request
import cv2, numpy as np
U = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png'


def back(x, y, lon0, lat0):
    """km round the middle -> lon, lat"""
    b = math.radians(lat0); r = np.hypot(x, y); c = 2 * np.arcsin(r / 2 / 6371.007); s, k = np.sin(c), np.cos(c); q = np.maximum(r, 1e-9)
    la = np.arcsin(k * math.sin(b) + y * s * math.cos(b) / q); lo = math.radians(lon0) + np.arctan2(x * s, q * math.cos(b) * k - y * math.sin(b) * s)
    return np.degrees(lo), np.degrees(la)


def main():
    lon, lat, w, h, step = map(float, sys.argv[1:6]); out = sys.argv[6]; nx, ny = int(w / step) + 1, int(h / step) + 1
    X, Y = np.meshgrid((np.arange(nx) - (nx - 1) / 2) * step, (np.arange(ny) - (ny - 1) / 2) * step); lo, la = back(X, Y, lon, lat)
    z = min(13, max(3, math.ceil(math.log2(40075 * math.cos(math.radians(lat)) / 256 / step)))); n = 256 * 2 ** z
    px = (lo + 180) / 360 * n; py = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n
    a, b, c, d = int(px.min() // 256), int(px.max() // 256), int(py.min() // 256), int(py.max() // 256); print(f'zoom {z}, {(b - a + 1) * (d - c + 1)} tiles, {nx} x {ny} points', flush=True)
    M = np.zeros(((d - c + 1) * 256, (b - a + 1) * 256), np.float32)
    for i in range(a, b + 1):
        for j in range(c, d + 1):
            for k in range(4):
                try: q = urllib.request.urlopen(urllib.request.Request(U % (z, i, j), headers={'User-Agent': 'VideoSceneKit/1.0 (video scene builder)'}), timeout=30).read(); break
                except Exception as e:
                    if k == 3: raise
                    time.sleep(2 + 3 * k)
            t = cv2.imdecode(np.frombuffer(q, np.uint8), cv2.IMREAD_COLOR).astype(np.float32); M[(j - c) * 256:(j - c + 1) * 256, (i - a) * 256:(i - a + 1) * 256] = t[..., 2] * 256 + t[..., 1] + t[..., 0] / 256 - 32768
    H = cv2.remap(M, (px - a * 256 - .5).astype(np.float32), (py - c * 256 - .5).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    more = {}
    if len(sys.argv) > 7:                                                  # still water is perfectly flat in these heights
        Z = np.round(H).astype(np.float32); k3 = np.ones((3, 3), np.uint8); flat = ((cv2.dilate(Z, k3) - cv2.erode(Z, k3)) < .5).astype(np.uint8); num, lab, st, _ = cv2.connectedComponentsWithStats(flat, connectivity=4)
        big = [i for i in range(1, num) if st[i, 4] * step * step >= float(sys.argv[7])]; W = np.isin(lab, big).astype(np.uint8)
        for i in big: m = cv2.dilate((lab == i).astype(np.uint8), k3, iterations=2); W |= (m > 0) & (np.abs(Z - np.median(Z[lab == i])) < .8)
        more['water'] = W.astype(bool); print('lakes', [(round(st[i, 4] * step * step, 1), int(np.median(Z[lab == i]))) for i in big])
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True); np.savez_compressed(out, z=np.round(H).astype(np.int16), step=step, mid=(lon, lat), **more); print(out, os.path.getsize(out) // 1024, 'KB', int(H.min()), '…', int(H.max()), 'm')


main()
