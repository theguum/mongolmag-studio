# 093 «Хэд гарах вэ?»: a sum with felt animals.   PART=sheep | horse | camel
import os, sys
sys.path.insert(0, 'engine')
import props3d as P
PART = os.environ.get('PART', 'sheep')
LOOK = dict(sheep=dict(size=1.56, coat='#EFE3CF', dark='#2E1C14', turn=-24, lens=92, z=.50), horse=dict(size=1.52, coat='#8A4A28', dark='#1D120E', turn=-24, lens=92, z=.72), camel=dict(size=1.50, coat='#C08A4E', dark='#54321C', turn=-24, lens=92, z=.80))


def scene(R):
    l = LOOK[PART]; R.light('wooden_studio_15', power=.78, turn=60, tint='#FFF3E8'); R.soft((-3.2, -3.4, 4.2), size=2.6, power=450, color='#FFF1E0', aim=(0, 0, .6)); R.soft((3.6, 2.6, 2.8), size=2.0, power=320, color='#FFB98A', aim=(0, 0, .7))
    P.beast(R, PART, at=(0, 0), size=l['size'], turn=l['turn'], coat=l['coat'], dark=l['dark']); R.ground('#7A3018'); R.contrast('Medium High Contrast', .02); R.cam((0, -8.2, 2.5), aim=(0, 0, l['z']), lens=l['lens'])
