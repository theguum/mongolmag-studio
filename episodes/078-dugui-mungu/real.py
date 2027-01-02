# old silver coins for 078 «Төгрөг, иен, юань, вон. Дөрвүүлээ яагаад нэг утгатай вэ?»: our own design, no real coin is copied. Light: wooden_studio_15 (Poly Haven, CC0)
# SIGN=mnt|jpy|cny|krw|yuan bash engine/real3d.sh episodes/078-dugui-mungu/real.py <folder> --frames 0-15 --size 420x440 --samples 36      one coin rocks slowly on its edge (5-11 are the same pictures as 3-0 and 15-13)
import math, os
import props3d as P
HAN = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
SIGNS = {'mnt': ('₮', {}), 'jpy': ('¥', {}), 'cny': ('元', dict(font=HAN)), 'krw': ('₩', dict(fit=1.02, thin=.015, font='/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf')), 'yuan': ('圓', dict(font=HAN, fit=1.02, thin=.008))}
SIGN = os.environ.get('SIGN', 'mnt')


def scene(R):
    R.light('wooden_studio_15', power=.9, turn=60, tint='#FFEFE2')
    R.soft((-2.6, -2.6, 2.6), size=1.6, power=120, color='#FFF6EC', aim=(0, 0, .5))                  # metal shows what stands round it: big soft panels
    R.soft((2.8, -1.4, .9), size=1.4, power=90, color='#FF8A4A', aim=(0, 0, .5))
    R.soft((-1.5, -7.4, 2.3), size=4.2, power=330, color='#F4F6FF', aim=(0, 0, .5))                  # stands behind the camera: the flat field mirrors it
    s, kw = SIGNS[SIGN]
    c = P.coin(R, s, size=1, **kw)
    R.ground('#5A2018')
    R.cam((0, -5, 1.0), aim=(0, 0, .5), lens=122)
    return lambda f: setattr(c, 'rotation_euler', (0, 0, math.radians(26 * math.sin(2 * math.pi * f / 16))))
