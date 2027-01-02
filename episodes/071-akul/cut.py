# 071: pictures. side.webp = the NOAA shark cut out of its dark water (grabCut), dark.jpg = the head under the ice without the film edge.
# usage: python3 -I cut.py <okeanos.jpg> <shark.jpg> <out dir>
import sys,cv2,numpy as np
ok,sh,out=sys.argv[1:4]
a=cv2.imread(ok);h,w=a.shape[:2]                                  # 1280x720
P=np.array([[30,140],[86,128],[150,196],[222,236],[300,252],[352,186],[420,196],[500,190],[600,172],[616,130],[690,108],[800,150],[1000,180],[1150,216],[1256,256],[1256,282],[1180,320],[1030,360],[1010,400],[940,436],[880,400],[800,380],[640,345],[520,345],[470,378],[400,366],[372,300],[300,296],[252,330],[180,412],[140,396],[120,330],[70,268],[30,246]],np.int32)
m=np.full((h,w),cv2.GC_BGD,np.uint8);big=np.zeros((h,w),np.uint8);cv2.fillPoly(big,[P],1)
m[cv2.dilate(big,np.ones((21,21)))>0]=cv2.GC_PR_BGD;m[big>0]=cv2.GC_PR_FGD;m[cv2.erode(big,np.ones((45,45)))>0]=cv2.GC_FGD
g=cv2.addWeighted(a,1.9,a,0,18)                                   # lift the shadows so the edge can be found
cv2.grabCut(g,m,None,np.zeros((1,65)),np.zeros((1,65)),7,cv2.GC_INIT_WITH_MASK)
k=((m==1)|(m==3)).astype(np.uint8);k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((5,5)));k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((15,15)))
n,l,s,_=cv2.connectedComponentsWithStats(k);k=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
al=cv2.GaussianBlur(cv2.erode(k,np.ones((3,3)))*255,(0,0),1.6)
c=a.astype(np.float32);gr=c.mean(2,keepdims=True);c=gr*.8+c*.2;c=c*np.array([1.16,1.03,.9])*1.25+10                   # grey skin, cool
o=np.dstack([np.clip(c,0,255).astype(np.uint8),al]);ys,xs=np.where(al>8);o=o[max(0,ys.min()-6):ys.max()+6,max(0,xs.min()-6):xs.max()+6]
cv2.imwrite(out+'/side.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]);print('side',o.shape)
b=cv2.imread(sh);q=b.shape[1]/960;b=b[round(8*q):round(622*q),round(12*q):round(952*q)];b=cv2.resize(b,(1598,1044),interpolation=cv2.INTER_LANCZOS4);cv2.imwrite(out+'/dark.jpg',b,[cv2.IMWRITE_JPEG_QUALITY,88]);print('dark',b.shape)
hsv=cv2.cvtColor(a,cv2.COLOR_BGR2HSV).astype(np.float32);hsv[...,0]=np.where(hsv[...,0]<100,(hsv[...,0]+58)%180,hsv[...,0]);hsv[...,1]*=.72;c=cv2.cvtColor(np.clip(hsv,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
cv2.imwrite(out+'/side.jpg',c,[cv2.IMWRITE_JPEG_QUALITY,88])
