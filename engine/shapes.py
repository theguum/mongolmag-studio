#!/usr/bin/env python3
"""True-to-size outlines of countries, provinces and lakes (Natural Earth 1:10m, public domain; provinces of Mongolia and Ulaanbaatar: OpenStreetMap through geoBoundaries, ODbL), for pieces cut from wood (engine/props3d.py: piece).
   python3 engine/shapes.py <folder with adm1.json, lakes.json> <out.json> <set>         sets are at the bottom of this file
Every outline is in kilometres around its own middle, equal-area (Lambert azimuthal), so sizes can be compared."""
import json, math, sys
import cv2, numpy as np

def laea(lon0, lat0):
    a, b = math.radians(lon0), math.radians(lat0)
    def f(P):
        lo, la = np.radians(P[:, 0]) - a, np.radians(P[:, 1]); k = np.sqrt(2 / (1 + math.sin(b) * np.sin(la) + math.cos(b) * np.cos(la) * np.cos(lo)))
        return np.stack([6371.007 * k * np.cos(la) * np.sin(lo), 6371.007 * k * (math.cos(b) * np.sin(la) - math.sin(b) * np.cos(la) * np.cos(lo))], 1)
    return f

def polys(g): return [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']

def outline(feats, res, eps=1., shrink=0, grow=0, mid=None, holes=True, least=.004, minus=(), soft=2):
    """feats melted into one; res = km a pixel, eps = how rough the line may be (pixels), shrink/grow in km; least = islands smaller than this share of the biggest part are left out"""
    pts = np.concatenate([np.array(p[0])[:, :2] for f in feats for p in polys(f['geometry'])])
    lon0, lat0 = mid or ((pts[:, 0].min() + pts[:, 0].max()) / 2, (pts[:, 1].min() + pts[:, 1].max()) / 2); pr = laea(lon0, lat0); q = pr(pts)
    lo = q.min(0) - 20 * res - grow * 1.5; W, H = ((q.max(0) + 20 * res + grow * 1.5 - lo) / res).astype(int) + 1; im = np.zeros((H, W), np.uint8)
    px = lambda r: np.round((pr(np.array(r)[:, :2]) - lo) / res * 16).astype(np.int32)
    for f in feats:
        for p in polys(f['geometry']):
            m = np.zeros_like(im); cv2.fillPoly(m, [px(r) for r in p], 255, shift=4); im |= m
    im = cv2.morphologyEx(im, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)); ar = (im > 0).sum() * res * res
    for f in minus:
        m = np.zeros_like(im)
        for p in polys(f['geometry']): cv2.fillPoly(m, [px(p[0])], 255, shift=4)
        im &= ~m
    if shrink or grow:
        r = int(round((shrink or grow) / res)); k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1,) * 2); im = (cv2.erode if shrink else cv2.dilate)(im, k)
    im = cv2.morphologyEx(im, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * soft + 1,) * 2)) if soft else im      # takes needles away: the round edge would make spikes of them
    im = (cv2.GaussianBlur(im, (0, 0), 1.2 + .5 * soft) > 127).astype(np.uint8) * 255
    C, h = cv2.findContours(im, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); big = max(cv2.contourArea(c) for c in C); out = []
    for i, c in enumerate(C):
        if h[0][i][3] >= 0 or cv2.contourArea(c) < big * least: continue
        part = [c] + ([C[j] for j in range(len(C)) if h[0][j][3] == i and cv2.contourArea(C[j]) > big * .0015] if holes else [])
        out.append([[[round(float(x), 2) for x in (p[0] * res + lo)] for p in cv2.approxPolyDP(r, eps, True)] for r in part])
    return {'mid': [round(lon0, 3), round(lat0, 3)], 'area': round(float(ar)), 'parts': out}

if __name__ == '__main__':
    d, out, what = sys.argv[1:4]; A = json.load(open(f'{d}/adm1.json'))['features']; L = json.load(open(f'{d}/lakes.json'))['features']; P = lambda f: f['properties']
    c = lambda a, **k: [f for f in A if P(f).get('adm0_a3') == a and all(P(f).get(x) not in v for x, v in k.items())]; lake = lambda n: [f for f in L if P(f).get('name') == n]
    mn = lambda n: [f for f in c('MNG') if P(f)['name'] == n]; kh = lake('Khövsgöl Nuur')
    if what == 'compare':      # reel 083: what is bigger?   shrink = the round edge of the piece (bevel .01) in km at that scale
        gb = [f for f in A if P(f).get('adm0_a3') == 'GBR' and 'Greater London' in str(P(f).get('region'))]; kv = mn('Hövsgöl')
        R = {'nuur': outline(kh, .1, shrink=.7), 'lux': outline(c('LUX'), .1, shrink=.7), 'khuvsgul': outline(kv, .5, shrink=3.2, minus=kh), 'iceland': outline(c('ISL'), .5, shrink=3.2, soft=5), 'ub': outline([f for f in json.load(open(f'{d}/gb/geoBoundaries-MNG-ADM1_simplified.geojson'))['features'] if P(f)['shapeName'] == 'Ulaanbaatar'], .15, shrink=1),
             'london': outline(gb, .15, shrink=1), 'mongolia': outline(c('MNG'), 1.5, shrink=9)}
        R['khuvsgulnuur'] = outline(kh, .4, mid=R['khuvsgul']['mid'], shrink=1.6)
        far = ('Guadeloupe', 'Guyane française', 'Martinique', 'Mayotte', 'Réunion'); m3 = (4.5, 46.)
        R.update(france=outline(c('FRA', region=far), 1.5, shrink=15, mid=m3), germany=outline(c('DEU'), 1.5, shrink=15, mid=m3), spain=outline(c('ESP', region=('Canary Is.', 'Ceuta', 'Melilla')), 1.5, shrink=15, mid=m3))
    elif what == 'puzzle':     # reel 084: the provinces of Mongolia as pieces of one puzzle; outlines: OpenStreetMap through geoBoundaries (ODbL: credit «© OpenStreetMap»)
        m0 = (103.8, 46.8); O = json.load(open(f'{d}/gb/geoBoundaries-MNG-ADM1_simplified.geojson'))['features']; N = lambda f: P(f)['shapeName']
        small = {'Orkhon': 2.6, 'Ulaanbaatar': 3.6, 'Darkhan-Uul': 4, 'Govisumber': 4}
        R = {N(f): outline([f], .5, shrink=small.get(N(f), 5.6), mid=m0, minus=kh if N(f) == 'Hovsgel' else (), least=.01) for f in O}
        R['orkhon1'] = outline([f for f in O if N(f) == 'Orkhon'], .1, shrink=1, mid=m0, soft=3)                       # the smallest one alone, seen from close
        R['nuur'] = outline(kh, .5, mid=m0, shrink=2); R['rim0'] = outline(c('MNG'), 1.6, grow=9, mid=m0, holes=False); R['rim1'] = outline(c('MNG'), 1.6, grow=52, mid=m0, holes=False)
    json.dump(R, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
    for k, v in R.items(): X = [p for q in v['parts'] for p in q[0]]; print(f"{k:14} {v['area']:>9} km²  {len(v['parts'])} part(s), {sum(len(r) for q in v['parts'] for r in q)} points, {max(x for x, _ in X) - min(x for x, _ in X):.0f} x {max(y for _, y in X) - min(y for _, y in X):.0f} km")
