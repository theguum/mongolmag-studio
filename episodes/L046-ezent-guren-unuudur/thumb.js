// L046 cover in the orange look: the empire standing up from the map, the question in huge letters, the main fact as the tag
window.ART=()=>{const W=1300,H=900,P2=LAEA9(82,44,1600,W,H+40),o={x:1290,y:640,rx:-36,rz:2,s:1.12};
 const land=IMG9('tland',W*2,H*2,(x,w,h)=>{x.fillStyle='#8a4034';LAND9(x,P2);x.fill('evenodd');x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.52);g.addColorStop(.7,'#000');g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(0,0,w,h);}),
  emp=IMG9('temp',W*2,H*2,(x,w,h)=>{ONLAND9(x,w,h,P2,[MGL1294],'#fff');x.globalCompositeOperation='source-in';const g=x.createLinearGradient(0,h*.15,0,h*.85);g.addColorStop(0,'#FFD0B2');g.addColorStop(.5,'#FF8250');g.addColorStop(1,'#F54A20');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';x.fillStyle='#3a1218';LAND9(x,P2,/^Mongolia$/);x.fill('evenodd');});
 const im=(u,c='')=>`<img src="${u}" class="a" style="left:0;top:0;width:${W}px;height:${H}px;${c}">`;
 return {light:blob(1300,620,1800,1100,'#F9572F',.75)+RAY(1500,300,1200,18,-22,.5),
 html:MAPT(o,W,H,im(land)+im(emp,'transform:translateY(-26px);filter:drop-shadow(0 13px 0 #a3301a) drop-shadow(0 13px 0 #7c2214) drop-shadow(0 26px 30px rgba(20,4,8,.6));'))
  +`<div class="a" style="inset:0;z-index:3">`+TX('Өнөөдөр байсан бол…',470,150,66,'sm')+BIG('Эзэнт',470,232,FITW('Эзэнт',800,300))+BIG('гүрэн',470,478,FITW('гүрэн',800,300))+TG('Дэлхийн 4 хүн тутмын 1',640,930,88,'o',9,0,{st0:1,r:-2})+'</div>'};};
