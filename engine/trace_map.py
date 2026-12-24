#!/usr/bin/env python3
"""Turn a flat political map picture into shapes for 3D maps (engine/map3d.js).
  aimags: python3 engine/trace_map.py aimags <locator.png> engine/assets/mn-aimags.js        (map by TUBS, CC BY-SA 3.0: always credit it)
  sums:   python3 engine/trace_map.py sums <sum-map.png> <out.js> <VARNAME> "Name:x,y" …     (map by Bogomolov.PL, CC BY-SA 3.0; x,y = any point inside the sum)"""
import sys,json
import numpy as np,cv2
from scipy import ndimage as nd
from PIL import Image
def polys(lab,ids,k=4,sm=5.0,eps=1.5,amin=60):
    """smooth outlines of every labelled area; k = enlargement while smoothing"""
    out={}
    for name,i in ids.items():
        m=(lab==i).astype(np.float32);m=cv2.resize(m,None,fx=k,fy=k,interpolation=cv2.INTER_LINEAR);m=cv2.GaussianBlur(m,(0,0),sm)
        cs,_=cv2.findContours((m>.5).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);P=[]
        for c in cs:
            if cv2.contourArea(c)<amin*k*k:continue
            P.append([[round(float(x)/k,2),round(float(y)/k,2)] for x,y in cv2.approxPolyDP(c,eps,True)[:,0]])
        a=max(P,key=lambda p:cv2.contourArea(np.float32(p)));d=cv2.distanceTransform((lab==i).astype(np.uint8),cv2.DIST_L2,5);y,x=np.unravel_index(d.argmax(),d.shape)
        out[name]={'p':sorted(P,key=lambda p:-cv2.contourArea(np.float32(p))),'c':[int(x),int(y)]}
    return out
def main():
    mode,src,dst=sys.argv[1:4];im=np.asarray(Image.open(src).convert('RGB')).astype(int);mx,mn=im.max(2),im.min(2)
    if mode=='aimags':
        seeds={'Баян-Өлгий':(60,190),'Ховд':(190,340),'Увс':(230,160),'Завхан':(330,270),'Говь-Алтай':(330,400),'Баянхонгор':(440,430),'Хөвсгөл':(450,120),'Архангай':(530,250),'Өвөрхангай':(590,370),'Булган':(620,200),'Сэлэнгэ':(700,190),'Төв':(720,280),'Дундговь':(730,380),'Өмнөговь':(640,510),'Дорноговь':(870,440),'Хэнтий':(890,260),'Дорнод':(1040,180),'Сүхбаатар':(1010,340),'Говьсүмбэр':(817,325),'Улаанбаатар':(755,246),'Орхон':(653,187),'Дархан-Уул':(733,168)}
        line=(mx<172)&(mx-mn<26);lab,n=nd.label(~line)
        ids={}
        for k,(x,y) in seeds.items():
            i=lab[y,x]
            if not i:
                w=lab[y-4:y+5,x-4:x+5];i=np.bincount(w[w>0]).argmax()
            assert i not in ids.values(),(k,'joined with',[q for q,v in ids.items() if v==i]);ids[k]=int(i)
        keep=np.isin(lab,list(ids.values()));inside=nd.binary_fill_holes(nd.binary_dilation(keep,iterations=2));gx=nd.distance_transform_edt(~keep,return_indices=True)[1];full=np.where(inside,lab[gx[0],gx[1]],0)
        out=polys(full,ids);json_=json.dumps(out,ensure_ascii=False,separators=(',',':'))
        open(dst,'w').write('// Aimag outlines traced from «Arkhangai in Mongolia.svg» by TUBS, CC BY-SA 3.0 (Wikimedia Commons). Made by engine/trace_map.py; x,y = pixels of the 1280x607 map\nwindow.AIMAGS='+json_+';\n')
    else:
        var=sys.argv[4];seeds={a.split(':')[0]:tuple(map(int,a.split(':')[1].split(','))) for a in sys.argv[5:]}
        cols=[im[y,x] for x,y in seeds.values()];U=[]
        for c in cols:
            if all(np.abs(c-u).sum()>40 for u in U):U.append(c)
        d=np.stack([np.abs(im-u).sum(2) for u in U]);best=d.argmin(0);ok=d.min(0)<40;lab=np.zeros(ok.shape,int);n0=0;ids={}
        for q in range(len(U)):
            l,n=nd.label((best==q)&ok,np.ones((3,3)));lab=np.where(l>0,l+n0,lab);n0+=n
        for k,(x,y) in seeds.items():
            assert lab[y,x] and lab[y,x] not in ids.values(),(k,lab[y,x]);ids[k]=int(lab[y,x])
        keep=np.isin(lab,list(ids.values()));inside=nd.binary_fill_holes(nd.binary_closing(np.pad(keep,20),iterations=8))[20:-20,20:-20];gx=nd.distance_transform_edt(~keep,return_indices=True)[1];full=np.where(inside,lab[gx[0],gx[1]],0)
        out=polys(full,ids);open(dst,'w').write('// Sum outlines traced from a map by Bogomolov.PL, CC BY-SA 3.0 (Wikimedia Commons). Made by engine/trace_map.py\nwindow.'+var+'='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
    h,w=im.shape[:2];v=np.full((h,w,3),40,np.uint8);rng=np.random.RandomState(3)
    for k,o in out.items():
        for p in o['p']:cv2.fillPoly(v,[np.int32(p)],[int(c) for c in rng.randint(90,240,3)])
        cv2.circle(v,tuple(o['c']),3,(255,255,255),-1)
    Image.fromarray(v).save(dst+'.png');print(len(out),{k:(len(o['p']),sum(map(len,o['p'])),o['c']) for k,o in out.items()})
main()
