"""Outlines of letters for the 3D objects: python3 glyph.py "OK#" [weight] -> JSON {char:{d: svg path (1 em = 1000, y down, baseline 0), w: advance}}  (Inter Display, OFL)"""
import sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f = TTFont(f"/usr/share/fonts/opentype/inter/InterDisplay-{sys.argv[2] if len(sys.argv) > 2 else 'ExtraBold'}.otf"); g = f.getGlyphSet(); c = f.getBestCmap(); k = 1000 / f['head'].unitsPerEm
out = {}
for ch in sys.argv[1]:
    p = SVGPathPen(g, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.')); g[c[ord(ch)]].draw(TransformPen(p, (k, 0, 0, -k, 0, 0))); out[ch] = {'d': p.getCommands(), 'w': round(g[c[ord(ch)]].width * k, 1)}
print(json.dumps(out, ensure_ascii=False))
