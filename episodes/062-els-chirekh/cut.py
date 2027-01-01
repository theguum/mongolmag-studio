# 062: the row of pullers of the Djehutihotep colossus (J. G. Wilkinson, 1854, public domain) cut out of the engraving as cream paper figures, and the scene around the man who pours water
# python3 -I cut.py <engraving.jpg> <img folder>
import sys
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
src,out=sys.argv[1:3];im=Image.open(src).convert('L')
x0,x1,y0,y1=712,1262,536,676;Z=4
c=im.crop((x0,y0,x1,y1)).resize(((x1-x0)*Z,(y1-y0)*Z),Image.LANCZOS);a=np.asarray(c).astype(float)
ink=a<162;disk=lambda r:np.hypot(*np.mgrid[-r:r+1,-r:r+1])<=r+.3
shut=nd.binary_closing(np.pad(ink,20),disk(8))[20:-20,20:-20]|ink
lab,n=nd.label(~shut);bg=np.zeros(n+1,bool);H,W=a.shape
for i,s in enumerate(nd.find_objects(lab),1):
    m=lab[s]==i;edge=s[0].start==0 or s[0].stop==H or s[1].start==0 or s[1].stop==W
    th=nd.distance_transform_edt(np.pad(m,1)).max();bg[i]=edge or (s[0].start>300 and th>21)
back=nd.binary_dilation(bg[lab]&(lab>0),disk(3))&~ink
fig=~back;thin=nd.binary_opening(fig,disk(6));fig&=nd.binary_dilation(thin,disk(4))
lb,k=nd.label(fig);sz=nd.sum(fig,lb,range(1,k+1));fig=np.isin(lb,[i+1 for i,v in enumerate(sz) if v>9000])
al=nd.gaussian_filter(fig.astype(float),1.3);al=np.clip((al-.35)/.4,0,1)
v=np.clip((a-70)/120,0,1)[...,None];yy=np.linspace(0,1,H)[:,None,None]
pap=np.array([250,232,206])*(1-yy*.16);dark=np.array([44,18,14]);rgb=dark*(1-v)+pap*v
o=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype('uint8'),'RGBA')
cols=np.where(al.max(0)>.5)[0];rows=np.where(al.max(1)>.5)[0];o=o.crop((cols[0],rows[0],cols[-1]+1,rows[-1]+1));o=o.resize((o.width//2,o.height//2),Image.LANCZOS);o=o.crop((204,0,o.width,o.height));o.save(out+'/men.webp',quality=92);print('men',o.size)
# the man who pours water: his outline traced by hand (x4 pixels of the crop)
from PIL import ImageDraw
px0,px1,py0,py1=574,718,444,674;pc=im.crop((px0,py0,px1,py1)).resize(((px1-px0)*Z,(py1-py0)*Z),Image.LANCZOS);pa=np.asarray(pc).astype(float)
OUT=[(332,31),(300,40),(282,66),(279,104),(286,124),(240,166),(164,238),(128,266),(111,330),(102,408),(74,480),(54,560),(36,640),(30,672),(108,672),(262,672),(262,662),(214,640),(200,600),(199,540),(211,470),(210,424),(203,340),(204,298),(222,298),(230,276),(318,222),(322,262),(330,322),(352,372),(392,418),(440,452),(474,462),(492,480),(514,440),(512,430),(488,420),(478,372),(470,330),(444,272),(404,226),(360,192),(342,160),(334,142),(350,142),(372,128),(372,112),(381,104),(378,70),(362,42)]
GAP=[[(144,432),(166,432),(169,560),(181,640),(178,661),(112,661),(76,646),(74,606),(92,546),(122,480)],[(364,252),(390,262),(424,302),(444,350),(416,352),(398,368),(382,350),(369,318)]]
pm=Image.new('L',pc.size,0);dr=ImageDraw.Draw(pm);dr.polygon(OUT,fill=255)
for g in GAP: dr.polygon(g,fill=0)
pl=np.clip((nd.gaussian_filter(np.asarray(pm).astype(float)/255,1.8)-.3)/.4,0,1);v=np.clip((pa-70)/120,0,1)[...,None];yy=np.linspace(0,1,pa.shape[0])[:,None,None];rgb=dark*(1-v)+np.array([250,232,206])*(1-yy*.16)*v
q=Image.fromarray(np.dstack([rgb,pl*255]).clip(0,255).astype('uint8'),'RGBA');q=q.crop(q.getbbox());q.save(out+'/pour.webp',quality=92);print('pour',q.size)
# the sledge's front, the man pouring water and the first pairs of men
b=im.crop((430,170,1290,805)).resize((1720,1270),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2));g=np.asarray(b).astype(float);g=np.clip((g-60)/(205-60),0,1)[...,None]
t=np.array([58,24,16])*(1-g)+np.array([250,233,207])*g;Image.fromarray(t.clip(0,255).astype('uint8')).save(out+'/tomb.jpg',quality=90);print('tomb',b.size)
