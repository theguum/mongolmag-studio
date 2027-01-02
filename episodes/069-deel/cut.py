# cuts a garment out of a museum picture: hand-made outline, edge refined with GrabCut. usage: python3 cut.py deel|boots <picture> <out.webp>
import sys,cv2,numpy as np
from PIL import Image,ImageFilter
B={'deel':((0,40,700,1560),[(262,240),(274,232),(300,227),(350,224),(400,226),(434,232),(456,240),(484,256),(512,262),(566,270),(584,304),(614,400),(634,500),(648,640),(647,744),(654,800),(642,910),(528,892),(545,900),(556,1020),(572,1150),(592,1290),(602,1380),(606,1470),(592,1502),(520,1532),(400,1528),(290,1512),(200,1520),(166,1502),(150,1440),(98,1420),(100,1330),(118,1200),(130,1060),(144,940),(162,902),(30,884),(28,768),(44,742),(60,620),(95,480),(115,380),(140,300),(200,275),(240,262)],
 [[(528,566),(556,588),(552,650),(541,752),(528,764),(515,742),(516,600)]]),   # the gap between the sleeve and the body
'boots':((180,120,1120,1640),[(285,280),(295,250),(360,232),(410,210),(442,168),(458,150),(480,162),(505,175),(560,167),(620,170),(675,198),(680,230),(710,232),(770,212),(820,175),(870,158),(920,158),(970,153),(1030,160),(1050,190),(1050,240),(1042,300),(1028,320),(1015,400),(1002,450),(985,540),(962,650),(945,720),(940,800),(922,890),(905,970),(902,1020),(895,1120),(890,1200),(925,1230),(965,1275),(995,1330),(1025,1410),(1028,1450),(1000,1472),(950,1485),(880,1505),(810,1505),(740,1495),(680,1455),(650,1430),(640,1465),(643,1505),(620,1545),(580,1560),(510,1570),(430,1575),(360,1565),(320,1530),(305,1510),(295,1420),(280,1360),(250,1280),(235,1190),(225,1100),(235,1000),(245,920),(252,820),(265,720),(268,620),(265,520),(275,440),(277,370),(280,320)],[])}
(x0,y0,x1,y1),P,GS=B[sys.argv[1]];im=cv2.imread(sys.argv[2])[y0:y1,x0:x1];o=np.array([x0,y0]);I=lambda p:(np.array(p)-o).astype(np.int32)
m=np.zeros(im.shape[:2],np.uint8);cv2.fillPoly(m,[I(P)],255)
for g in GS: cv2.fillPoly(m,[I(g)],0)
k=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
fg,bg=cv2.erode(m,k(15)),cv2.dilate(m,k(11));M=np.full(m.shape,cv2.GC_PR_FGD,np.uint8);M[m==0]=cv2.GC_PR_BGD;M[bg==0]=cv2.GC_BGD;M[fg>0]=cv2.GC_FGD
cv2.grabCut(im,M,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
a=np.where((M==1)|(M==3),255,0).astype(np.uint8);a=cv2.morphologyEx(a,cv2.MORPH_OPEN,k(3));n,l,s,_=cv2.connectedComponentsWithStats(a);a=np.where(l==1+np.argmax(s[1:,4]),255,0).astype(np.uint8);a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,k(3))
a=np.maximum(a,cv2.erode(m,k(4)));a=np.where(cv2.GaussianBlur(a,(0,0),4)>127,255,0).astype(np.uint8);a=cv2.erode(a,k(1));A=Image.fromarray(a).filter(ImageFilter.GaussianBlur(1.3))
r=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB)).convert('RGBA');r.putalpha(A);r=r.crop(r.getbbox());r.save(sys.argv[3],quality=90);print(sys.argv[1],r.size)
