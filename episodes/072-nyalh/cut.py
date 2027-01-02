# cut.py <books.png> <shelf.png> <out dir>: the ten rendered books (real.py, PART=books) as book0.webp … book9.webp, each cut to its edges, and the shelf as shelf.webp
import sys
from PIL import Image
src, shelf, out = sys.argv[1:4]
im = Image.open(src).convert('RGBA')
w = im.width // 10
for i in range(10):
    b = im.crop((i * w, 0, (i + 1) * w, im.height))
    b = b.crop(b.getchannel('A').point(lambda a: 255 if a > 90 else 0).getbbox())
    b.save(f'{out}/book{i}.webp', quality=88)
    print(i, b.size)
Image.open(shelf).convert('RGB').save(f'{out}/shelf.webp', quality=86)
