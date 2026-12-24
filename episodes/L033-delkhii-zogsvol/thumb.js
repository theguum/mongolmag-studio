// L033 cover in the v8 look. Earth: NASA Blue Marble (public domain), only cut out; the bright rim and the cracks of light are ours.
window.ART=()=>{const R=560,X=1430,Y=600;
 return {light:blob(1370,560,1700,1400,'#F9572F',.95)+RAY(1500,300,1200,18,-22,.5),
 html:`<div class="a" style="left:${X-R}px;top:${Y-R}px;width:${2*R}px;height:${2*R}px;border-radius:50%;box-shadow:0 0 90px rgba(255,170,110,.75),0 40px 90px rgba(20,4,8,.6)"></div><div class="a" style="left:${X-R}px;top:${Y-R}px;width:${2*R}px;height:${2*R}px;background:url('${PIC('earth.webp')}') center/100% 100% no-repeat;filter:brightness(1.28) contrast(1.05);transform:rotate(-8deg)"></div><div class="a" style="left:${X-R}px;top:${Y-R}px;width:${2*R}px;height:${2*R}px;border-radius:50%;background:linear-gradient(250deg,rgba(12,4,12,0) 44%,rgba(12,4,12,.82) 74%)"></div>`
  +[['Дэлхий',150,1000,280],['зогсвол?',440,1010,300]].map(([s,y,w,m])=>BIG(s,70+w/2,y,FITW(s,w,m))).join('')
  +TG('Улаанбаатар усан дор?',520,870,66,'o',9,0,{st0:1,r:-2})+CRED('NASA · нийтийн өмч')};};
