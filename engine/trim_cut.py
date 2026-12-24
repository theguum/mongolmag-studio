#!/usr/bin/env python3
"""Cut-outs (PNG with alpha) -> cropped .webp for an episode, plus their height/width ratios.
   python3 engine/trim_cut.py <episode img dir> <in.png>[:name[:fade]] …     fade = share of the height that melts away at the bottom (busts, cropped legs)"""
import sys,os,json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
O=sys.argv[1];AR={}
for a in sys.argv[2:]:
    f,n,fd=(a.split(':')+['',''])[:3];n=n or os.path.basename(f)[:-4];im=Image.open(f).convert('RGBA');al=np.asarray(im)[...,3].astype(float)
    l,c=nd.label(al>40);s=nd.sum(al>40,l,range(1,c+1));m=np.isin(l,1+np.where(s>=.12*s.max())[0]);al=np.where(nd.binary_dilation(m,iterations=3),al,0);ys,xs=np.where(al>30);b=(int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1)
    if fd:al=al*np.clip((b[3]-np.arange(al.shape[0])[:,None])/(float(fd)*(b[3]-b[1])),0,1)
    im.putalpha(Image.fromarray(al.astype('uint8')));im=im.crop(b);AR[n]=round(im.height/im.width,4);w=min(1300,im.width);im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(os.path.join(O,n+'.webp'),quality=90,method=4)
print(json.dumps(AR))
