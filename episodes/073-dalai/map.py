# Relief map for 073, the 056 map with a real sea (depth colours) and 200 px more of it on the right; img/sea.webp = where the sea is (mask for the moving light). SHTOOLS srtmp300 relief (BSD-3), Natural Earth borders (public domain, engine/long/geo.js). usage: python3 map.py
import re,json,base64,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import map_coordinates as mc,gaussian_filter as gf
R='engine/';src=open(R+'assets/relief.js').read()
g=lambda k:np.frombuffer(base64.b64decode(re.search(k+r':"([^"]+)"',src).group(1)),'<i2').astype(float)
Wd=g('W').reshape(360,720);M=g('M').reshape(101,281)
WX,HY=3600,2200;L0,P0,K,CX,CY=102.5,45.5,4500,1600,1050   # 2x of the stage picture (k=2250)
r=np.pi/180;s0,c0=np.sin(P0*r),np.cos(P0*r)
yy,xx=np.mgrid[0:HY,0:WX].astype(float);X=(xx-CX)/K;Y=-(yy-CY)/K
rho=np.hypot(X,Y)+1e-9;c=2*np.arcsin(rho/2);lat=np.arcsin(np.cos(c)*s0+Y*np.sin(c)*c0/rho)/r;lon=L0+np.arctan2(X*np.sin(c),rho*c0*np.cos(c)-Y*s0*np.sin(c))/r
hw=mc(gf(Wd,.4),[(89.75-lat)/.5,(lon+179.75)/.5],order=3);hm=mc(M,[(53-lat)/.125,(lon-86)/.125],order=3,mode='nearest')
b=np.clip(np.minimum.reduce([lon-86,121-lon,lat-40.5,53-lat])/2,0,1);b=b*b*(3-2*b);h=hw*(1-b)+hm*b
gy,gx=np.gradient(gf(h,2));sh=np.clip(.5+(-gx-gy)*.013,0,1)
def P(q):
    l,p=(q[0]-L0)*r,q[1]*r;m=np.sqrt(2/(1+s0*np.sin(p)+c0*np.cos(p)*np.cos(l)));return (CX+K*m*np.cos(p)*np.sin(l),CY-K*m*(c0*np.sin(p)-s0*np.cos(p)*np.cos(l)))
geo=open(R+'long/geo.js').read();i=geo.index('C50=')+4;F=json.JSONDecoder().raw_decode(geo[i:])[0]
def polys(f):
    t=f['geometry'];return [t['coordinates']] if t['type']=='Polygon' else t['coordinates']
land=Image.new('L',(WX,HY));mn=Image.new('L',(WX,HY));bd=Image.new('L',(WX,HY));D=lambda im:ImageDraw.Draw(im)
for f in F:
    for p in polys(f):
        o=p[0]
        if not any(60<a[0]<145 and 25<a[1]<65 for a in o):continue
        if any(a[0]<0 for a in o):o=[a for a in o if a[0]>=0]
        q=[P(a) for a in o];D(land).polygon(q,fill=255);D(bd).line(q+q[:1],fill=255,width=3)
        if f['properties']['name']=='Mongolia':D(mn).polygon(q,fill=255);mq=q
a=lambda im,s=.8:np.asarray(im.filter(ImageFilter.GaussianBlur(s)),float)[...,None]/255
lv=np.clip(h/4200,0,1)[...,None];S=sh[...,None]
hexc=lambda s:np.array([int(s[i:i+2],16) for i in (0,2,4)],float)
base=hexc('4A1F26')*(1-lv)+hexc('7A3A36')*lv;base=base*(.45+1.1*S)
dp=np.clip(-hw/3200,0,1)[...,None]**.55;sw=np.asarray(land.filter(ImageFilter.GaussianBlur(26)),float)[...,None]/255   # depth; shallow water along the coast
sea=hexc('2E8A93')*(1-dp)+hexc('0C3A4C')*dp;sea=sea*(1-.0*sw)+hexc('7FD0CC')*(np.clip(sw-.1,0,1)*.55)
img=sea*(1-a(land))+base*a(land)
mg=(hexc('F04A1E')*(1-lv)+hexc('FFB489')*lv)*(.5+1.0*S)
sd=np.asarray(mn.filter(ImageFilter.GaussianBlur(34)),float)[...,None]/255;sd=np.roll(sd,22,0)
img=img*(1-.62*sd*(1-a(mn)));img=img*(1-a(bd)*.28)+hexc('FFD9C4')*a(bd)*.28
img=img*(1-a(mn))+mg*a(mn);e=Image.new('L',(WX,HY));D(e).line(mq+mq[:1],fill=255,width=6,joint='curve');img=img*(1-a(e)*.9)+hexc('FFF1E6')*a(e)*.9
O='episodes/073-dalai/img/';cl=Image.new('L',(WX,HY));E=Image.fromarray(255-np.asarray(land));cst=np.asarray(land.filter(ImageFilter.GaussianBlur(1.2)),float);cst=np.clip(1-np.abs(cst-127)/127,0,1)[...,None]
img=img*(1-cst*.75)+hexc('FFE9D6')*cst*.75
Image.fromarray(np.clip(img,0,255).astype('uint8')).save(O+'map.webp',quality=92)
m=np.asarray(E.filter(ImageFilter.GaussianBlur(3)).resize((WX//2,HY//2),Image.LANCZOS));Image.merge('RGBA',[Image.new('L',(WX//2,HY//2),255)]*3+[Image.fromarray(m)]).save(O+'sea.webp',quality=80)
