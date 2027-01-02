# the layers under a foot for 069: cracked ice and snow, the leather sole, a thick felt sock; sole and sock come down one after the other
# bash engine/real3d.sh episodes/069-deel/real.py <folder> --frames 0-23 --size 480x590 --samples 40   (surfaces: fabric_leather_02, curly_teddy_natural; light: wooden_studio_15, CC0)
import props3d as P

fall = lambda q: 0 if q <= 0 else min(1, q * q * 1.02)                     # it drops, lands, gives a little


def scene(R):
    R.light('wooden_studio_15', power=.75, turn=70)
    R.soft((-4, -4, 5), size=2.5, power=430, color='#FFF1E2', aim=(0, 0, .6))
    cold = P.box(R, (1.62, 1.62, .62), (0, 0, .31), P.ice(R, 4, deep='#1B6C93'), .05)
    s = P.snow(R, (1.66, 1.66), .1); s.location.z = .6
    leather = P.box(R, (1.46, 1.46, .11), (0, 0, 0), R.skin('fabric_leather_02', .9, tint='#C98248', bump=1), .045, seg=4)
    felt = P.box(R, (1.46, 1.46, .46), (0, 0, 0), R.skin('curly_teddy_natural', 1.5, tint='#FFF6EA', bump=.9), .17, seg=7)
    R.soft((3.4, .8, 3.4), size=2, power=330, color='#FF9050', aim=(0, 0, .8), only=[leather, felt])      # warmth stays above, cold below
    R.soft((3.6, -1.6, 1.2), size=2, power=170, color='#9FDCFF', aim=(0, 0, .3), only=[cold, s])
    R.ground('#5A2018')
    R.cam((3.3, -5.4, 4.0), aim=(0, 0, 1.02), lens=78)

    def frame(f):
        a, b = fall(f / 9), fall((f - 12) / 9)
        leather.location.z = .745 + 1.9 * (1 - a) - .012 * (f == 9)
        felt.location.z = 1.035 + 1.9 * (1 - b) - .03 * {21: 1, 22: .6, 23: .15}.get(f, 0)
        felt.scale = (1 + .02 * (f in (21, 22)),) * 2 + (1 - {21: .13, 22: .08, 23: .02}.get(f, 0),)
    return frame
