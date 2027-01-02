# Window frost for 067: ferns of ice that grow from the edges (drawn, no photo). Writes img/frost.webp (white-blue with alpha, 1400x840).
import math,random
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
random.seed(11);np.random.seed(11)
W,H,S=1400,840,2
im=Image.new('L',(W*S,H*S),0);d=ImageDraw.Draw(im)
def fern(x,y,a,L,w,br,dep):
    n=max(3,int(L/9));bend=random.uniform(-.35,.35)/n;st=L/n
    for i in range(n):
        u=i/n;x2,y2=x+math.cos(a)*st,y+math.sin(a)*st
        d.line((x*S,y*S,x2*S,y2*S),fill=int(br*(1-.45*u)),width=max(1,round(w*S*(1-.6*u))))
        if dep and i>0:
            l=L*(.42 if dep==2 else .34)*(1-u)**.8*random.uniform(.55,1.05)
            if l>5:
                for s in (-1,1):
                    if random.random()<.93: fern(x2,y2,a+s*(1.02+random.uniform(-.09,.09)),l,w*.62,br*.86,dep-1)
        x,y=x2,y2;a+=bend+random.uniform(-.03,.03)
E=[]
for i in range(66):
    s=random.random()*2*(W+H)
    if s<W: p=(s,-6,math.pi/2)
    elif s<W+H: p=(W+6,s-W,math.pi)
    elif s<2*W+H: p=(s-W-H,H+6,-math.pi/2)
    else: p=(-6,s-2*W-H,0)
    fern(p[0],p[1],p[2]+random.uniform(-.75,.75),random.uniform(120,390),3.1,255,2)
for i in range(26): fern(random.uniform(150,W-150),random.uniform(120,H-120),random.uniform(0,6.28),random.uniform(60,150),2.2,225,2)
g=im.resize((W,H),Image.LANCZOS);a=np.asarray(g,float)/255
b1=np.asarray(g.filter(ImageFilter.GaussianBlur(3)),float)/255;b2=np.asarray(g.filter(ImageFilter.GaussianBlur(16)),float)/255
yy,xx=np.mgrid[0:H,0:W];ed=np.minimum(np.minimum(xx,W-1-xx)/(W*.5),np.minimum(yy,H-1-yy)/(H*.5))
nz=sum(np.asarray(Image.fromarray((np.random.rand(H//k+2,W//k+2)*255).astype('uint8')).resize((W,H),Image.BICUBIC),float)/255*w for k,w in ((160,.5),(60,.3),(18,.2)))
al=np.clip(a*.95+b1*.5+b2*.55+(1-ed)**2*.42*(.45+.9*nz)+.06,0,1)
# ferns catch the light from the upper left
gx=np.roll(a,1,1)-np.roll(a,-1,1)+np.roll(a,1,0)-np.roll(a,-1,0);sh=np.clip(.86-.3*gx,0,1)[...,None]
rgb=np.clip(np.array([236,248,253])*sh+np.array([90,140,165])*(1-sh),0,255)
Image.fromarray(np.dstack([rgb,al*255]).astype('uint8'),'RGBA').save('/home/user/mongolmag-studio/episodes/067-yus/img/frost.webp',quality=82,method=6)
