# the CC0 reconstruction of the Fasti Antiates (Levaring, Wikimedia Commons): blue fragments become warm plaster, the white ground cream, the grey frame is cut off
# python3 -I recolour.py <fasti.png> <out.jpg>
import sys
import numpy as np
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');W,H=im.size;k=W/1280
im=im.crop((int(37*k),int(40*k),int(1245*k),int(633*k)));a=np.asarray(im).astype(float)
R,G,B=a[...,0],a[...,1],a[...,2];lum=a.mean(-1)
blue=np.clip((B-R)/46,0,1)[...,None];gray=1-np.clip((a.max(-1)-a.min(-1))/40,0,1)[...,None]
ink=np.array([70,26,16]);cream=np.array([252,240,222]);plaster=np.array([232,190,138])
v=np.clip(lum/250,0,1)[...,None];base=ink*(1-v)+cream*v
pl=ink*(1-np.clip(lum/205,0,1)[...,None])+plaster*np.clip(lum/205,0,1)[...,None]
red=np.clip((R-np.maximum(G,B))/70,0,1)[...,None];rr=np.array([196,52,22])*np.clip(.55+.45*v,0,1)
o=base*(1-blue)+pl*blue;o=o*(1-red)+rr*red
Image.fromarray(o.clip(0,255).astype('uint8')).save(sys.argv[2],quality=90);print(im.size)
