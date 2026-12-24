// 031 Соёмбо: the state-flag Soyombo as real 3D gold (design v8 "улбар шар")
// geometry in flag units (flag-icons mn.svg, MIT, after Flag_of_Mongolia.svg)
const FIRE='M109.7 76.4a9 9 0 0 0-5.2 7.5c-.2 2.5.9 5.3 1 7.7 0 4.2-4.3 5.6-4.3 11.5 0 2 1.9 4.3 1.9 9.6-.4 2.8-2 3.5-3.7 3.7a3.6 3.6 0 0 1-3.6-3.7 4 4 0 0 1 1-2.5l.4-.3c.8-.9 2-1.2 2-3.4 0-1.1-.8-2.2-1.5-4.2s-.2-5.2 1.4-7.1c-2.6 1-4.1 3.4-5 5.6-.8 2.7 0 4.2-1.2 6.5-.7 1.4-1.5 2-2.3 3.2-1 1.4-2 4.4-2 5.9a18.2 18.2 0 0 0 36.3 0c0-1.5-1.1-4.5-2-5.9-.9-1.2-1.7-1.8-2.4-3.2-1.2-2.3-.4-3.8-1.3-6.5-.8-2.2-2.3-4.6-4.9-5.6 1.6 2 2 5.2 1.4 7.1-.7 2-1.4 3-1.4 4.2 0 2.2 1.1 2.5 2 3.4l.3.3a4 4 0 0 1 1 2.5 3.6 3.6 0 0 1-3.6 3.7c-2-.3-3.5-1.2-3.7-3.7 0-7 3-7.4 3-12.6 0-7.4-6.6-10.9-6.6-16.3 0-1.8.4-5 3-7.4Z';
const C0=[106.7,240],PC={fire:[106.7,105.5],sun:[106.7,170.9],moon:[106.7,196],tri:[106.7,238],rect:[106.7,265.3],fa:[106.7,316.4],fb:[106.7,316.4],rect2:[106.7,367.2],tri2:[106.7,390.6],pl:[44.85,316.25],pr:[168.5,316.25]},PN=Object.keys(PC);
window.EPGL=()=>{const box=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],L=(x,y)=>[(x-200)*.72727+106.655,(y-390.1)*.72727+316.4],ar=(cx,cy,r,a,b,n)=>ARCP(cx,cy,r,a,b,n).map(p=>L(...p));
 // the two fish: the disc cut by the S-shaped gap of the flag drawing
 const ang=(cx,cy,x,y)=>Math.atan2(y-cy,x-cx)*180/Math.PI,ix=[176.44,434.24],
  FA=[...ar(200,390.1,50.05,-90,-360+ang(200,390.1,...ix),90),...ar(200,416.5,29.5,ang(200,416.5,...ix),270,48).slice(1),...ar(200,363.5,23.5,90,-90,48).slice(1,-1)],
  FB=FA.map(([x,y])=>[213.31-x,632.8-y]),hole=(x,y)=>ar(x,y,10,0,360,40).slice(0,-1);
 const SH0=T=>({fire:PATHS(T,FIRE),sun:POLY(T,ARCP(106.7,170.9,29.1,0,360,90).slice(0,-1)),moon:POLY(T,[...ARCP(106.7,181.8,40,-1.2,181.2,90),...ARCP(106.7,163.6,43.6,156.5,23.5,70)]),
  tri:POLY(T,[[70.3,229],[143,229],[106.7,250.8]]),rect:POLY(T,box(70.3,143,258,272.6)),rect2:POLY(T,box(70.3,143,359.9,374.5)),tri2:POLY(T,[[70.3,381.7],[143,381.7],[106.7,403.5]]),
  fa:POLY(T,FA,[hole(200,363.5)]),fb:POLY(T,FB,[hole(200,416.5)]),pl:POLY(T,box(26.7,63,229,403.5)),pr:POLY(T,box(150.3,186.7,229,403.5))});
 let gold;let sh;PN.forEach(n=>GL.obj(n,T=>{gold=gold||MAT.gold(T);sh=sh||SH0(T);return new T.Mesh(SOLID(T,sh[n],{dome:{sun:.55,moon:.4,fire:.34}[n]??.28,cx:PC[n][0],cy:PC[n][1],depth:13,bevel:2.3,seg:7,curve:24,...({fire:{bevel:1.5,out:1},moon:{bevel:1.5,out:1},fa:{bevel:1.2,out:1},fb:{bevel:1.2,out:1}}[n]||{})}),gold);}));
 for(let i=0;i<7;i++)GL.obj('w'+i,T=>new T.Mesh(GL.get('pl').geometry,gold));   // more pillars: they become a wall
 // a glossy eye that looks out of the eye-hole
 const iris=T=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#1d0a0c';x.fillRect(0,0,1024,512);const g=x.createRadialGradient(256,256,0,256,256,128);[[0,'#080203'],[.36,'#080203'],[.42,'#FFE3A6'],[.62,'#FFB24D'],[.84,'#F0641F'],[1,'#1d0a0c']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.beginPath();x.arc(256,256,128,0,7);x.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;};
 ['e1','e2'].forEach(n=>GL.obj(n,T=>new T.Mesh(new T.SphereGeometry(8.6,48,32),new T.MeshPhysicalMaterial({map:iris(T),roughness:.08,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.9}))));
 // spear and arrow: a golden tip on a dark lacquered shaft
 const wood=T=>MAT.plum(T,{color:0x3a1712,roughness:.38}),cyl=(T,r,h,m)=>new T.Mesh(new T.CylinderGeometry(r,r,h,40),m);
 GL.obj('spear',T=>{const g=new T.Group(),tip=new T.Mesh(SOLID(T,POLY(T,[[-52,-150],[-20,-190],[20,-190],[52,-150],[0,0]]),{depth:16,bevel:9,seg:8,crease:.4}),gold),s=cyl(T,17,900,wood(T));s.position.y=640;const r1=cyl(T,25,34,gold),r2=cyl(T,23,16,gold);r1.position.y=206;r2.position.y=252;tip.position.set(0,0,0);g.add(tip,s,r1,r2);return g;});
 GL.obj('arrow',T=>{const g=new T.Group(),tip=new T.Mesh(SOLID(T,POLY(T,[[-46,-96],[0,-78],[46,-96],[0,0]]),{depth:9,bevel:6,seg:6,crease:.4}),gold),s=cyl(T,9,640,wood(T));s.position.y=390;g.add(tip,s);const r=cyl(T,14,20,gold);r.position.y=92;g.add(r);
  for(let i=0;i<3;i++){const f=new T.Mesh(SOLID(T,POLY(T,[[0,0],[50,-34],[50,-150],[0,-176]]),{depth:2,bevel:1,seg:2}),MAT.orange(T,{side:2}));f.position.y=500;const h=new T.Group();h.add(f);h.rotation.y=i*2.094+.4;g.add(h);}return g;});
};
window.EP=()=>{
const YS=420,YH=512,sw=(t,a=.7,f=.8,p=0)=>Math.sin(t*f+p)*a;
// ---------- posing ----------
// the part n of a Soyombo standing at (x,y), s px per flag unit, turned by rx,ry,rz
const POSE=(G,n,r)=>{const T=G.T,k=Math.PI/180,v=new T.Vector3((PC[n][0]-C0[0])*r.s,-(PC[n][1]-C0[1])*r.s,0).applyEuler(new T.Euler((r.rx||0)*k,(r.ry||0)*k,-(r.rz||0)*k,'YXZ'));return {x:r.x+v.x,y:r.y-v.y,z:(r.z||0)+v.z,s:r.s,rx:r.rx||0,ry:r.ry||0,rz:r.rz||0};};
const MX=(a,b,k)=>{const o={};for(const q of ['x','y','z','s','rx','ry','rz'])o[q]=lerp(a[q]||0,b[q]||0,k);return o;};
// how the parts stand when the symbol is taken apart
const EXP={fire:[540,742,260,3.1,8,-24,-6],sun:[238,905,120,2.9,-10,26,0],moon:[800,948,300,3.0,14,-30,12],tri:[214,1168,220,3.0,20,24,-14],tri2:[850,1238,60,3.0,-16,-26,12],rect:[540,1010,-160,3.0,24,20,8],rect2:[534,1420,180,3.0,-20,-24,-8],fa:[486,1206,330,3.0,8,-20,0],fb:[590,1216,250,3.0,-8,24,0],pl:[106,1330,-60,2.9,0,34,-10],pr:[966,1420,-20,2.9,0,-34,8]};
const EX=(n,t=0,i=0)=>{const [x,y,z,s,rx,ry,rz]=EXP[n];return {x:x+sw(t,8,1.1,i),y:y+sw(t,10,1.3,i*2),z,s,rx:rx+sw(t,4,1,i),ry:ry+sw(t,7,.9,i*1.4),rz:rz+sw(t,2,1.2,i)};};
const COVER={x:540,y:1106,s:2.7,rx:5,ry:-24},SMALLP={y:1062,s:2.16};
const SH='filter:drop-shadow(0 34px 40px rgba(20,4,8,.55));';
const ALL=(G,f)=>PN.forEach((n,i)=>{const p=f(n,i);if(p)G.put(n,p);});
const TAGS0=(t,o={})=>TG('1686 он',186,950,54,'o',t,0,{st0:1,ph:1,...o})+TG(ARR+'Занабазарын<br>бүтээл',850,1160,43,'d',t,0,{st0:1,ph:2.2,...o})+TD('ХЭСЭГ БҮР','өөр утгатай',540,1604,52,t,0,{st0:1,ph:3.1,...o});
const Q0='Хэсэг бүр юу гэсэн үг вэ?';
// glowing sparks that rise (always the same ones)
const SPARK=(t,n,o={})=>{let h='';for(let i=0;i<n;i++){const life=1.5+rnd(i,2)*1.6,a=((t+rnd(i,1)*life*3)/life)%1,x=(o.x??540)+(rnd(i,3)-.5)*(o.w??620)+Math.sin(a*7+i)*26,y=(o.y??1400)-a*(o.h??820)*(.6+.6*rnd(i,4)),r=(3+rnd(i,5)*8)*(1-a*.6)*(o.r??1),op=Math.sin(Math.PI*a)*(o.o??1);h+=`<div class="a" style="left:${f1(x-r)}px;top:${f1(y-r)}px;width:${f1(r*2)}px;height:${f1(r*2)}px;border-radius:50%;opacity:${f3(op)};background:radial-gradient(circle,#FFF3E2,#FFB067 45%,rgba(249,87,47,.0) 100%);box-shadow:0 0 ${f1(r*3)}px rgba(255,150,80,.85)"></div>`;}return h;};
const GLOW=(x,y,r,o,c='255,170,90')=>o<=.01?'':`<div class="a" style="left:${f1(x-r)}px;top:${f1(y-r)}px;width:${f1(2*r)}px;height:${f1(2*r)}px;opacity:${f3(o)};mix-blend-mode:screen;background:radial-gradient(closest-side,rgba(${c},.95),rgba(${c},.35) 45%,transparent)"></div>`;
const STARS=(t,o=1)=>Array.from({length:46},(_,i)=>{const x=rnd(i,11)*1080,y=30+rnd(i,12)*760,r=1.2+rnd(i,13)*2.6;return `<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(2*r)}px;height:${f1(2*r)}px;border-radius:50%;background:#FFE9DA;opacity:${f3(o*clamp(1.15-y/800)*(.35+.65*Math.pow(Math.sin(t*1.7+i*2.4),2)))}"></div>`;}).join('');
const RAYS=(x,y,t,o,n=6)=>Array.from({length:n},(_,i)=>RAY(x,y,1700,10+i%3*3,i*180/n+t*9,.34*o)).join('');
const RING=(x,y,q,R=430)=>q<=0||q>=.55?'':`<div class="a" style="left:${f1(x-R*eo(q/.5))}px;top:${f1(y-R*eo(q/.5))}px;width:${f1(2*R*eo(q/.5))}px;height:${f1(2*R*eo(q/.5))}px;border-radius:50%;box-shadow:inset 0 0 0 ${f1(12*(1-q/.55))}px rgba(255,226,210,${f3(.8*(1-q/.55))})"></div>`;
const TWO=(a,b,t,at,b2)=>BIG(a,540,496,FITW(a,900,270),{f:RISE(t,at,.03)})+BIG(b,540,496+FITW(a,900,270)*.86,FITW(b,930,250),{f:RISE(t,b2,.03)});
// ---------- times ----------
const w1=(k,w,b,n=0)=>W(k,w,n)-W(k,b),tx=W('hook','хэсэг')-.06;
const t1=w1('s1','одоо','өнгөрсөн')+.02,t2=w1('s1','ирээдүй','өнгөрсөн')+.02;
const tn=W('s2','нар')-.03,ts=W('s2','сар')-.03,tu=w1('s2','үүрд','мөнх'),tsm=w1('s3','сумны','жад'),td=w1('s3','дарна','дайснаа')+.04,th1=w1('s3','шударга','хэвтээ'),th2=w1('s3','тэгш','хэвтээ',1);
const te=W('s4','нүдээ')-.02,ta=W('s4','анидаггүй')-.05,h2=W('s4','хоёр',1),tw=W('s4','хэрэм')-h2,tb=w1('s4','бат','нөхөрлөл'),tap=W('cta','дагаарай')+.16;
const FIRE0={x:540,y:1092,z:200,s:10.4,rx:4,ry:-16};
return [
// ---------- cover: complete at t = 0; then the symbol comes apart ----------
{k:'hook',nocap:true,x:'none',pop:[.02,tx+.1],fast:[[tx,tx+.75]],l:t=>RAY(930,560+sw(t,14),900,16,-24+sw(t,2),.5),
 c:(t,d)=>TX(Q0,540,YS,58,'sm')+BIG('Соёмбо',540,YH,FITW('Соёмбо',960))
  +GLS(G=>{const r={...COVER,ry:COVER.ry+30*eio(t/d)+0*t,y:COVER.y+sw(t,6,1.1)};ALL(G,(n,i)=>{const k=spr(t-tx-i*.022,.66,7.5);return MX(POSE(G,n,r),EX(n,t,i),k);});},SH)
  +(t<tx+.4?`<div style="opacity:${f3(1-clamp((t-tx)/.22))}">${TAGS0(t)}</div>`:'')},
// ---------- flame ----------
{k:'s1',off:-.04,x:'zoom',xd:.26,fd:.8,L:{x:.05,y:.03,k:1.05},pop:[W('s1','гурван')],l:t=>blob(540,1150,1000,1000,'#F9572F',.8*eo(t/.5)),
 c:(t,d)=>{const at=W('hook','хэсэг'),T0=t+99;return SMALL('Дээд талд нь',540,YS,58,t,.1)+BIG('Гал',540,YH-6,FITW('Гал',900,400),{f:RISE(t,.1,.05)})+SPARK(t+20,26,{o:eo((t-.3)/.6)})
  +GLS(G=>{ALL(G,(n,i)=>{const a=EX(n,T.scenes[1].start-.04,i);if(n==='fire')return MX(a,{...FIRE0,y:FIRE0.y+sw(t,8,1.4),ry:FIRE0.ry+sw(t,14,1.1)},spr(t-.02,.72,7));const q=ei(t/.42);return q<1?{...a,x:a.x+(a.x-540)*2.6*q+(n==='rect'?-1300*q:0),y:a.y+(a.y-1000)*1.6*q+500*q,z:a.z+900*q}:null;});},SH)
  +GLOW(540,1120,430,.26+.10*Math.sin(t*9)*Math.sin(t*5.3))+TG('гурван дөлтэй',770,1336,50,'o',t,W('s1','гурван'),{ph:1});}},
// ---------- past, now, future: one tongue after the other ----------
{k:'s1',w:'өнгөрсөн',off:-.07,x:'zoom',xd:.26,L:{x:-.05,y:.02,k:1.08},pop:[.05,t1,t2],fast:[[t1-.05,t1+.45],[t2-.05,t2+.45]],l:t=>blob(540,1150,1000,1000,'#F9572F',.85),
 c:(t,d)=>{const i=t<t1?0:t<t2?1:2,at=[0,t1,t2][i],wd=['Өнгөрсөн','Одоо','Ирээдүй'],q=t-at,fs=j=>FITW(wd[j],960,330),k1=spr(t-t1,.7,7),k2=spr(t-t2,.7,7),gx=[430,540,650],gy=[1000,890,1000];
  return SMALL('Гурван цаг',540,YS,58,t,.04)+(i&&q<.3?BIG(wd[i-1],540,YH,fs(i-1),{f:SINK(q,0,.012)}):'')+BIG(wd[i],540,YH,fs(i),{f:RISE(q,i?.06:.02,.03)})+SPARK(t+22,30)
  +GLS(G=>G.put('fire',{...FIRE0,y:1096+sw(t,8,1.4),s:10.9,ry:-34+34*k1+34*k2+sw(t,4,1.3),rx:4+4*bump(t,at,.4)}),SH)+GLOW(lerp(lerp(gx[0],gx[1],clamp(k1)),gx[2],clamp(k2)),lerp(lerp(gy[0],gy[1],clamp(k1)),gy[2],clamp(k2)),250,.75-.1*Math.sin(t*11));}},
{k:'s1',w:'мандан',off:-.07,nocap:true,x:'up',xd:.3,L:{x:0,y:-.10,k:1.12},hit:[.08],l:t=>blob(540,1250,1200,1200,'#F9572F',.95)+blob(540,1300,760,760,'#FF9B77',.8)+RAYS(540,1260,t,eo(t/.4),7),
 c:(t,d)=>SMALL('Гурван цагт',540,YS-14,58,t,.02)+TWO('Мандан','бадрах',t,.02,w1('s1','бадрахын','мандан')-.04)+SPARK(t*1.5+30,60,{y:1660,h:1150,w:820,r:1.3})
  +GLS(G=>G.put('fire',{x:540,y:1262+sw(t,8,1.6),z:260,s:12.4*(1+.10*spr(t-.02,.5,9)+.05*t/d),rx:4,ry:-16+34*eio(t/d)}),SH)+GLOW(540,1260,560,.42+.12*Math.sin(t*10)*Math.sin(t*6.1))},
// ---------- sun and moon ----------
{k:'s2',off:-.05,x:'zoom',xd:.26,L:{x:.08,y:0,k:1},pop:[tn,ts],l:t=>RAY(200,1180+sw(t,20),1100,18,-24+sw(t,2),.55)+blob(540,1080,900,900,'#F9572F',.6*eo((t-tn)/.4)),
 c:(t,d)=>{const a=spr(t-tn+.12,.62,8),b=spr(t-ts+.12,.62,8),r={x:540,y:1106+(181.8-240)*-7.2*0,s:7.2,rx:6,ry:-20+34*eio(t/d)},y0=1106+(240-181.8)*7.2;
  return SMALL('Доор нь',540,YS,58,t,.05)+BIG('Нар, сар',540,YH,FITW('Нар, сар',960),{f:(i,n)=>i<4?RISE(t,tn,.04)(i):RISE(t,ts-.2,.04)(i)})
  +GLOW(540,1040,360,.55*clamp(a)*(1-.35*clamp(b)))+GLS(G=>{const s=POSE(G,'sun',{...r,y:y0}),m=POSE(G,'moon',{...r,y:y0});G.put('sun',{...s,y:lerp(-300,s.y,a)+sw(t,6,1.3),ry:s.ry-120*(1-a),z:60});G.put('moon',{...m,x:lerp(-420,m.x,b),y:m.y+sw(t,6,1.1,1),rz:-60*(1-b)});},SH);}},
{k:'s2',w:'мөнх',off:-.07,x:'up',xd:.3,L:{x:.04,y:.12,k:.92},pop:[tu],hit:[tu],nowave:false,l:(t,d)=>STARS(t,eo(t/.6))+RAYS(540,1120,t,.9*eo(t/.8),8)+blob(540,1140,1100,900,'#F9572F',.8),
 c:(t,d)=>{const k=eio(t/1.5),r={x:540,s:6.4,rx:4,ry:18-36*eio(t/d)},y0=lerp(1700,1108,eo(t/1.25))+(240-181.8)*6.4;return SMALL('Мөнх тэнгэр шиг',540,YS,64,t,.05)+(t>tu-.1?BIG('Үүрд',540,YH-4,FITW('Үүрд',900,390),{f:RISE(t,tu-.04,.05)}):'')
  +GLOW(540,y0-(240-170.9)*6.4,420,.7)+GLS(G=>{G.put('sun',{...POSE(G,'sun',{...r,y:y0}),z:60});G.put('moon',POSE(G,'moon',{...r,y:y0}));},SH);}},
// ---------- triangles look down ----------
{k:'s3',off:-.05,x:'zoom',xd:.24,L:{x:.12,y:-.04,k:1},pop:[.3,.5],l:t=>RAY(900,520,1000,16,-24,.45),
 c:(t,d)=>SMALL('Доош харсан',540,YS,58,t,.03)+BIG('Гурвалжин',540,YH,FITW('Гурвалжин',960),{f:RISE(t,.06,.025)})
  +GLS(G=>[['tri',880,.12],['tri2',1190,.26]].forEach(([n,y,a],i)=>{const k=spr(t-a,.5,9);G.put(n,{x:540,y:lerp(-260,y,k)+sw(t,7,1.4,i),z:80,s:9.4,rx:-10+8*Math.sin(t*1.6+i),ry:(i?-1:1)*(26-40*eio(t/d))+(1-k)*200,rz:sw(t,1.5,1.1,i)});}),SH)},
// ---------- a spear, an arrow ----------
{k:'s3',w:'жад',off:-.07,x:'none',L:{x:.18,y:-.10,k:1.02},pop:[.05,tsm],fast:[[tsm-.05,tsm+.5]],l:t=>RAY(180,700,1100,14,22,.4)+blob(560,900,1000,1000,'#F9572F',.6),
 c:(t,d)=>{const k=spr(t-.02,.66,8),b=spr(t-tsm+.06,.68,8);return SMALL('Энэ бол',540,YS,58,t,.02)+BIG('Жад',540,YH-6,400,{f:t<tsm-.05?RISE(t,.02,.04):SINK(t,tsm-.05,.02)})+(t>tsm-.05?BIG('Сумны үзүүр',540,YH+30,FITW('Сумны үзүүр',980),{f:RISE(t,tsm,.022)}):'')
  +GLS(G=>{const o=ei((t-tsm+.1)/.34);if(o<1)G.put('spear',{x:lerp(960,470,k)-900*o,y:lerp(300,1326,k)+sw(t,8,1.3)+300*o,z:120,s:1.02,rz:lerp(60,27,k)-30*o+sw(t,.8),ry:-30+50*t,ord:'ZXY'});if(b>0)G.put('arrow',{x:lerp(-500,250,b),y:lerp(1900,1352,b)+sw(t,8,1.2,2),z:200,s:1.22,rz:lerp(70,50,b)+sw(t,1,1,2),ry:60+90*t,ord:'ZXY'});},SH);}},
{k:'s3',w:'дайснаа',off:-.07,x:'up',xd:.3,L:{x:.2,y:-.06,k:1.05},hit:[td],clank:[td],fast:[[td-.2,td+.5]],l:t=>RAYS(520,1372,t,.8*eo((t-td)/.2),6)+blob(540,1250,1100,900,'#F9572F',.8*eo((t-td)/.2)),
 c:(t,d)=>{const up=eo(t/(td-.2)),dn=ei((t-td+.14)/.14),q=t-td,v=q>0?Math.exp(-7*q)*Math.sin(q*55):0;return SMALL('Дайснаа',540,t<td?lerp(560,YS,0):lerp(560,YS,eo(q/.2)),lerp(110,64,t<td?0:eo(q/.2)),t,.0,'color:#FFF6F0;font-weight:700;')+(t>td-.05?BIG('дарна',540,YH-4,FITW('дарна',960,330),{f:DROP(t,td-.05,.03)}):'')
  +GLS(G=>{const L=lerp(lerp(-900,-330,up),0,dn),a=37*Math.PI/180;G.put('spear',{x:520-L*Math.sin(a)+6*v,y:1372+L*Math.cos(a),z:160,s:1.08,rz:37+2.4*v,ry:20+60*t,ord:'ZXY'});},SH)+RING(520,1372,q,520)+(q>0&&q<.9?SPARK(q*1.6+rnd(1)*0,34,{x:520,y:1430,w:760,h:420,o:1-q/.9}):'');}},
// ---------- two level bars ----------
{k:'s3',w:'хэвтээ',off:-.06,x:'up',xd:.3,L:{x:0,y:.02,k:1},pop:[th1,th2],clank:[th2+.04],l:t=>RAY(880,700,1000,15,-22,.45),
 c:(t,d)=>{const e=spr(t-.03,.66,7),lv=spr(t-th2+.1,.42,8.5),tilt=(13+sw(t,5,3.2))*(1-lv);return SMALL('Хэвтээ тэгш өнцөгт',540,YS,58,t,.03)+(t>th1-.06?BIG('Шударга',540,YH,FITW('Шударга',960),{f:RISE(t,th1-.04,.03)}):'')
  +GLS(G=>{G.put('rect',{x:540,y:lerp(-200,t>th1-.1?lerp(840,930,eo((t-th1+.1)/.4)):840,e)+sw(t,4,1.2),z:60,s:11.6,rz:-tilt,rx:16+sw(t,3),ry:-18+30*eio(t/d)});G.put('rect2',{x:540,y:lerp(2100,1210,spr(t-.13,.66,7))+sw(t,4,1.2,2),z:60,s:11.6,rz:tilt*.8,rx:12+sw(t,3,.8,2),ry:18-30*eio(t/d)});},SH)
  +TD('ТЭГШ','байдал',540,1392,50,t,th2,{ph:1});}},
// ---------- two fish that never close their eyes ----------
{k:'s4',off:-.05,x:'none',L:{x:.16,y:-.06,k:1.03},pop:[W('s4','загас')-.1,te,te+.12],hit:[ta],l:t=>blob(540,1090,1050,1050,'#F9572F',.85*eo(t/.4))+RAY(180,760,900,14,18,.4),
 c:(t,d)=>FISH(t,d,0)},
{k:'s4',w:'сонор',off:-.06,nocap:true,x:'left',xd:.3,L:{x:.16,y:-.14,k:1.06},pop:[.05],l:t=>blob(540,1200,1150,1150,'#F9572F',.95)+RAYS(540,1210,t,.8*eo(t/.4),6),
 c:(t,d)=>FISH(t+99,d,1)},
// ---------- pillars become a wall ----------
{k:'s4',w:'хоёр',n:1,off:-.07,x:'none',L:{x:-.04,y:.04,k:1},pop:[.1,.24,tw],keys:[],clank:[tw+.30],fast:[[tw-.05,tw+.6]],l:t=>RAY(930,560,900,16,-24,.5),
 c:(t,d)=>SMALL('Хоёр талын багана',540,YS,58,t,.03)+(t>tw-.06?BIG('Хэрэм',540,YH,FITW('Хэрэм',950,330),{f:RISE(t,tw-.04,.04)}):'')+WALL(t,d)},
// ---------- friendship: everything comes together ----------
{k:'s4',w:'нөхөрлөл',off:-.07,x:'none',L:{x:.10,y:-.06,k:1.05},hit:[tb+.02],fast:[[0,.7],[tb-.35,tb+.4]],pop:[.1,.4,.6,.8],l:t=>blob(540,1100,1050,1200,'#F9572F',.85*eo(t/.5))+RAYS(540,1100,t,.9*eo((t-tb)/.3),7),
 c:(t,d)=>SMALL('Хэрмээс ч бат',540,YS,58,t,tb-.1)+BIG('Нөхөрлөл',540,YH,FITW('Нөхөрлөл',960),{f:RISE(t,.05,.03)})+GLOW(540,1070,560,.7*bump(t,tb,.7))
  +GLS(G=>{const r={...COVER,...SMALLP,ry:COVER.ry+14+sw(t,10,1)};if(t<.5){const q=ei(t/.45);for(let i=1;i<6;i++)G.put('w'+i,{...WP(i,9,1),y:WP(i,9,1).y+1300*q});}
   ALL(G,(n,i)=>{const p=POSE(G,n,r);if(n==='pl'||n==='pr'){const a=WP(n==='pl'?0:6,9,1);return MX(a,p,spr(t-.12,.72,6.5));}const o=['fa','fb','rect','rect2','tri','tri2','moon','sun','fire'].indexOf(n),at=.32+o*(tb-.55)/8,k=spr(t-at,.74,8.5);return t<at?null:MX({...EX(n,0,i),x:540+(EXP[n][0]-540)*3.2,y:1100+(EXP[n][1]-1100)*3,z:900,s:5,ry:200},p,k);});},SH)+RING(540,1070,t-tb,560)},
// ---------- follow; the last frame is the first frame ----------
{k:'cta',off:-.05,cta:true,nocap:true,still:true,fd:.3,L:{x:0,y:0,k:1},fast:[[2.6,3.3]],pop:[.9],l:(t,d)=>RAY(930,560,900,16,-24,.5),
 c:(t,d)=>{const out=t>d-.8,e=eio((t-(d-.8))/.6),on=t>tap,pr=bump(t,tap-.1,.26),nb=T.scenes.length;
  return (out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.2))}">`:'')+SMALL('Өдөр бүр нэг шинэ нууц',540,YS,58,t,.05)+(out?'</div>'+`<div style="opacity:${f3(clamp((t-d+.6)/.25))}">${TX(Q0,540,YS,58,'sm')}</div>`:'')
  +(t<.35?BIG('Нөхөрлөл',540,YH,FITW('Нөхөрлөл',960),{f:SINK(t,0,.012)}):'')+(t<d-.2?BIG('Дагаарай',540,YH,FITW('Дагаарай',960),{f:out?SINK(t,d-.8,.02):RISE(t,.12,.03)}):'')+(out?BIG('Соёмбо',540,YH,FITW('Соёмбо',960),{f:RISE(t,d-.6,.018)}):'')
  +GLS(G=>{const t0=T.scenes[T.scenes.length-1].start-.05-(T.scenes[4].start+W('s4','нөхөрлөл')-.07),a=COVER.ry+14+sw(t0+t,10,1),r={...COVER,ry:lerp(a+46*Math.sin(t*1.15)*(1-e),COVER.ry,e),s:lerp(SMALLP.s,COVER.s,spr(t-.05,.72,7)),y:lerp(SMALLP.y,COVER.y,spr(t-.05,.72,7))+(1-e)*sw(t,6,1.1)};ALL(G,n=>POSE(G,n,r));},SH)
  +(out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.15))}">`:'')+TG(on?'Дагалаа <svg width=".8em" height=".8em" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5.5 5.5L20 7"/></svg>':'+ Дагах',540,1600,66,on?'d':'o',t,.9,{ph:1,r:0,css:`scale:${f3(1-.1*pr)};`})+(out?'</div>':'')+(on?RING(540,1600,t-tap,300):'')
  +(t>d-.6?TG('1686 он',186,950,54,'o',t,d-.6,{ph:1})+TG(ARR+'Занабазарын<br>бүтээл',850,1160,43,'d',t,d-.56,{ph:2.2})+TD('ХЭСЭГ БҮР','өөр утгатай',540,1604,52,t,d-.52,{ph:3.1}):'');}},
];
// ---------- fish: one continuous turn over two beats ----------
function FISH(t,d,two){const b0=T.scenes[4].start-.05,tt=two?t-99+W('s4','сонор')-.06+.05:t,g=tt+0,in0=spr(tt-.05,.68,7),kb=two?spr(t-99-.02,.7,7):0,S0=lerp(8.6,9.0,kb),y=lerp(1100,1256,kb),rz=lerp(-150,0,in0)+26*Math.sin(tt*.55),ry=lerp(40,0,in0)+sw(tt,16,1.1),rx=6,q=tt-te,look=two?Math.sin((t-99)*4.4)*30:tt>ta?sw(tt-ta,18,3.4):0,op=t99=>0;
 const tl=t-99;return (two?SMALL('Энэ бол',540,YS-14,58,tl,.02)+TWO('Сонор','сэрэмж',tl,.02,w1('s4','сэрэмжийн','сонор')-.05):SMALL(tt>ta-.1?'Хэзээ ч нүдээ':'Голын хоёр',540,YS,58,tt>ta-.1?tt-ta+.1:tt,.03)+(tt<ta+.4?BIG('Загас',540,YH,FITW('Загас',930,330),{f:tt<ta?RISE(tt,.08,.04):SINK(tt,ta,.02)}):'')+(tt>ta?BIG('Анидаггүй',540,YH,FITW('Анидаггүй',960),{f:RISE(tt,ta+.05,.025)}):''))
 +GLS(G=>{const T3=G.T,k=Math.PI/180,eu=new T3.Euler(rx*k,ry*k,-rz*k,'YXZ'),gap=(1-in0)*420;['fa','fb'].forEach((n,i)=>G.put(n,{x:540+(i?1:-1)*gap,y:y+(i?1:-1)*gap*.6,z:60,s:S0,rx,ry,rz}));
  if(q>0)[['e1',363.5],['e2',416.5]].forEach(([n,yy],i)=>{const kk=spr(q-i*.12,.5,10),v=new T3.Vector3(0,-(yy-390.1)*.72727*S0,3*S0).applyEuler(eu);G.put(n,{x:540+v.x,y:y-v.y,z:60+v.z,s:S0*Math.max(.01,kk),rx:sw(tt,6,1.7),ry:look});});},SH);}
// ---------- wall ----------
function WP(i,t,full){const e=spr(t-.06-(i?.12:0),.68,7);return {x:540+(i-3)*133,y:lerp(2100,1130,(i===0||i===6)?e:spr(t-tw-.02-Math.abs(i-3)*0-[0,.0,.09,.18,.09,.0][i%6]*1,.82,10)),z:(i===0||i===6)?60:-20,s:3.42,rx:3,ry:sw(t,7,1.1)-8};}
function WALL(t,d){return GLS(G=>{for(let i=0;i<7;i++){if(i>0&&i<6&&t<tw-.1)continue;G.put(i===0?'pl':i===6?'pr':'w'+i,WP(i,t));}},SH);}
};
