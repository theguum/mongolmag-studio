from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import numpy as np,sys
im=Image.open(sys.argv[1]).convert('RGB').crop((0,250,1280,1500)); w,h=im.size
a=np.asarray(im).astype(float)/255; b=np.clip(a/.72,0,1)**1.08
def poly(p,bl):
    m=Image.new('L',(w,h));ImageDraw.Draw(m).polygon(p,fill=255);return np.asarray(m.filter(ImageFilter.GaussianBlur(bl))).astype(float)/255
tree=poly([(640,112),(612,200),(588,300),(560,400),(500,560),(452,740),(872,740),(800,560),(730,400),(694,300),(672,200)],5)
tent=poly([(640,120),(585,235),(550,315),(470,415),(370,470),(0,470),(0,h),(w,h),(w,540),(1030,515),(900,455),(800,365),(735,290),(695,235)],14)
lum=np.clip((b.max(2)-.16)*2.0,0,1)
y=np.arange(h)[:,None]
low=np.clip((y-560)/170,0,1)*np.ones((1,w))
al=np.maximum.reduce([tree,lum,tent*.38,low])
al*=np.clip(y/12,0,1)
# warm grade, blue cable and lamps pulled toward the brand's warm light
g=b.mean(2,keepdims=True); warm=np.array([1.08,.93,.80]); c=(b*.92+g*.08)*warm
blue=np.clip((b[...,2:3]-b[...,0:1])*2.2,0,1); c=c*(1-blue)+g*np.array([1.25,.80,.58])*blue
out=np.dstack([np.clip(c,0,1),al]); Image.fromarray((out*255).astype('uint8'),'RGBA').save(sys.argv[2],quality=93)
