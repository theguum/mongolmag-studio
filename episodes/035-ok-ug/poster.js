// 035 OK: a newspaper joke of 1839 (design v8 "улбар шар"): real diver photo, 3D newspaper, wooden type, campaign button, map, globe
const GLY={"O": {"d": "M373.5 11.7C569.8 11.7 721.2 -126.5 721.2 -363.3C721.2 -600.6 569.8 -739.3 373.5 -739.3C176.3 -739.3 25.4 -600.6 25.4 -363.3C25.4 -127.4 176.3 11.7 373.5 11.7ZM373.5 -141.6C269 -141.6 202.1 -222.7 202.1 -363.3C202.1 -504.4 269 -585.9 373.5 -585.9C477.5 -585.9 544.4 -504.4 544.4 -363.3C544.4 -222.7 477.5 -141.6 373.5 -141.6Z", "w": 746.6}, "K": {"d": "M46.9 0H222.7V-185.1L314.9 -295.4L502 0H703.1L429.7 -414.1L692.9 -727.5H486.3L323.7 -528.3C290 -486.3 256.3 -444.8 222.7 -402.8V-727.5H46.9Z", "w": 706.1}, "A": {"d": "M2.4 0H193.4L237.8 -140.1H496.1L539.1 0H735.4L483.9 -727.5H252.4ZM281.7 -277.3 294.9 -319.8C320.3 -400.9 343.8 -480.5 368.7 -569.8C393.1 -480.5 416.5 -400.9 440.4 -319.8L453.6 -277.3Z", "w": 737.8}, "L": {"d": "M46.9 0H544.9V-149.4H222.7V-727.5H46.9Z", "w": 565.4}, "C": {"d": "M375 11.7C552.7 11.7 681.6 -97.2 703.6 -264.2H526.9C511.2 -187 456.1 -141.6 377.9 -141.6C265.6 -141.6 202.1 -225.1 202.1 -363.3C202.1 -502 266.1 -585.9 377.9 -585.9C456.1 -585.9 511.7 -540 526.4 -462.4H703.6C682.1 -629.4 552.7 -739.3 375 -739.3C175.3 -739.3 25.4 -601.1 25.4 -363.3C25.4 -127.4 175.3 11.7 375 11.7Z", "w": 727.5}, "R": {"d": "M46.9 0H222.7V-241.7H335.9L454.6 0H640.1L500.5 -277.3C576.7 -316.9 621.1 -388.2 621.1 -481.4C621.1 -632.3 515.1 -727.5 346.7 -727.5H46.9ZM222.7 -379.9V-583.5H334.5C405.3 -583.5 449.2 -543.5 449.2 -481.4C449.2 -419.9 405.3 -379.9 335 -379.9Z", "w": 657.7}, "E": {"d": "M46.9 0H588.9V-149.4H222.7V-293H561V-438H222.7V-578.1H588.9V-727.5H46.9Z", "w": 619.1}, "T": {"d": "M20.5 -578.1H234.9V0H410.6V-578.1H624.5V-727.5H20.5Z", "w": 645.0}};

window.EPGL=()=>{const T3=THREE;
 // ---------- the page of a newspaper of 1839 (our own drawing; only the name, the date and the joke are quoted) ----------
 const PAGE=(kind)=>(x,W,H)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#FBF1DF');g.addColorStop(.6,'#F3E4CB');g.addColorStop(1,'#E3CDAA');x.fillStyle=g;x.fillRect(0,0,W,H);
  const ink='#2B1712',ln=(y,h=3,a=1)=>{x.globalAlpha=a;x.fillStyle=ink;x.fillRect(70,y,W-140,h);x.globalAlpha=1;};x.fillStyle=ink;x.textAlign='center';x.textBaseline='alphabetic';
  x.font="700 158px Unifraktur";x.fillText('Boston Morning Post',W/2,230,W-150);ln(272,8);ln(288,2);x.font="400 46px 'Old Standard'";x.fillText('SATURDAY,  MARCH 23,  1839',W/2,342);ln(366,2);ln(374,6);
  const cols=4,cw=(W-140)/cols;for(let c=0;c<cols;c++){const X=70+c*cw;if(c){x.globalAlpha=.6;x.fillRect(X-1,392,2,H-470);x.globalAlpha=1;}
   let y=412,i=c*97;while(y<H-90){const skip=kind==='joke'&&y>690&&y<1210;if(!skip){const head=(i%23===7);x.globalAlpha=head?.8:.30;const ww=(cw-44)*(head?.7:(i%9===8?.35+rnd(i,5)*.4:1));x.fillRect(X+22+(head?(cw-44-ww)/2:0),y,ww,head?13:7);x.globalAlpha=1;}y+=(i%9===8)?30:21;i++;}}
  if(kind==='joke'){x.fillStyle='#FBF1DF';x.fillRect(74,690,W-148,520);x.fillStyle='#FF8A5C';x.globalAlpha=.55;x.beginPath();x.roundRect(120,760,W-240,390,40);x.fill();x.globalAlpha=1;x.fillStyle=ink;x.font="700 300px 'Old Standard'";x.fillText('o. k.',W/2,960);x.font="400 128px 'Old Standard'";x.fillText('— all correct',W/2,1100);ln(690,3);ln(1210,3);}};
 const tx=TEXC(T3,1400,1840,PAGE('joke')),tx2=TEXC(T3,1400,1840,PAGE(''));
 GL.obj('paper',T=>SHEET(T,700,920,tx));for(let i=0;i<4;i++)GL.obj('ps'+i,T=>SHEET(T,700,920,tx2));
 // ---------- slips of paper with a joke abbreviation ----------
 const SLIP=(a,b)=>(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FFF8EA');g.addColorStop(1,'#EBD8B8');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#2B1712';x.textAlign='center';x.textBaseline='alphabetic';x.font="700 330px 'Old Standard'";x.fillText(a,W/2,350);x.font="400 118px 'Old Standard'";x.fillText(b,W/2,520);};
 [['O. W.','“oll wright”'],['K. G.','“know go”'],['S. P.','“small potatoes”']].forEach(([a,b],i)=>GL.obj('slip'+i,T=>SHEET(T,470,300,TEXC(T,940,600,SLIP(a,b)))));
 // ---------- wooden printing type ----------
 const wood=TEXC(T3,512,512,(x,W,H)=>{const g=x.createLinearGradient(0,0,W,0);[['#E9BE86',0],['#F3CF9C',.3],['#E2B274',.55],['#F0C993',.8],['#DDAA6B',1]].forEach(([c,p])=>g.addColorStop(p,c));x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(150,84,34,.22)';for(let i=0;i<13;i++){x.lineWidth=1.5+rnd(i,3)*3;x.beginPath();const X=rnd(i,1)*W;x.moveTo(X,0);x.bezierCurveTo(X+30*rnd(i,4),H*.3,X-34*rnd(i,5),H*.6,X+16,H);x.stroke();}});
 const body=new T3.MeshPhysicalMaterial({map:wood,roughness:.42,clearcoat:.55,clearcoatRoughness:.25,envMapIntensity:.85}),ink=MAT.plum(T3,{color:0x23100f}),hot=MAT.orange(T3,{color:0xe5310c,envMapIntensity:.5,clearcoat:.6}),bg=new T3.RoundedBoxGeometry(100,118,84,6,10),lg={};
 const LT=c=>lg[c]||(lg[c]=SOLID(T3,PATHS(T3,GLY[c].d),{cx:GLY[c].w/2,cy:-363,depth:70,bevel:16,seg:5,curve:16,dome:.2}));
 const BLOCK=(a,b)=>T=>{const g=new T.Group();g.add(new T.Mesh(bg,body));const f=new T.Mesh(LT(a),b?ink:ink);f.scale.setScalar(.098);f.position.z=43;g.add(f);if(b){const k=new T.Mesh(LT(b),hot);k.scale.setScalar(.098);k.position.z=-43;k.rotation.y=Math.PI;g.add(k);}return g;};
 [...'ALL'].forEach((c,i)=>GL.obj('a'+i,BLOCK(c,i?'':'O')));[...'CORRECT'].forEach((c,i)=>GL.obj('c'+i,BLOCK(c,i?'':'K')));
 // ---------- big glossy letters: ivory in front, orange at the sides ----------
 const iv=MAT.ivory(T3,{color:0xffffff,vertexColors:true,roughness:.26,envMapIntensity:.62}),si=MAT.orange(T3,{color:0xe8421f});
 ['O','K'].forEach(c=>GL.obj('L'+c,T=>new T.Mesh(TINT(T,LETTER3(T,GLY[c].d,GLY[c].w,{depth:170,bevel:24,dome:.5}),[[0,'#FFFFFF'],[.42,'#FFE7D8'],[1,'#FF8F66']]),[iv,si])));
 // ---------- a counter with drums: the years run back ----------
 const drum=TEXC(T3,2560,256,(x,W,H)=>{x.fillStyle='#FFF1E0';x.fillRect(0,0,W,H);x.fillStyle='#2A1614';x.font="800 236px 'Inter Display'";x.textAlign='center';x.textBaseline='middle';for(let i=0;i<10;i++){x.save();x.translate(W*(i+.5)/10,H/2);x.rotate(Math.PI/2);x.fillText(String(i),0,12);x.restore();x.fillStyle='rgba(90,40,20,.22)';x.fillRect(W*i/10-2,0,4,H);x.fillStyle='#2A1614';}});
 for(let i=0;i<4;i++)GL.obj('d'+i,T=>{const g=new T.Group(),R=250,m=new T.Mesh(new T.CylinderGeometry(R,R,206,120,1,true),new T.MeshPhysicalMaterial({map:drum,roughness:.34,clearcoat:.7,clearcoatRoughness:.2,envMapIntensity:.72}));m.rotation.z=Math.PI/2;g.add(m);g.userData.m=m;return g;});
 for(let i=0;i<5;i++)GL.obj('dr'+i,T=>{const m=new T.Mesh(new T.TorusGeometry(251,9,16,120),MAT.gold(T));m.rotation.y=Math.PI/2;const g=new T.Group();g.add(m);return g;});
 // ---------- campaign button ----------
 const face=TEXC(T3,1024,1024,(x,W,H)=>{const g=x.createRadialGradient(W/2,H*.42,40,W/2,H/2,W/2);g.addColorStop(0,'#FF7A4C');g.addColorStop(1,'#D93A17');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='#FFE9D6';x.lineWidth=12;x.beginPath();x.arc(W/2,H/2,W*.40,0,7);x.stroke();x.fillStyle='#FFF3E6';x.textAlign='center';x.textBaseline='middle';x.font="800 340px 'Inter Display'";x.fillText('O.K.',W/2+14,H/2-10);x.font="700 96px 'Inter Display'";x.fillText('1840',W/2,H*.745);});
 const fm=new T3.MeshPhysicalMaterial({map:face,roughness:.25,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.7}),gold=MAT.gold(T3);
 GL.obj('pin',T=>PIN3(T,fm,gold,100));const PG=GL.get('pin');for(let i=0;i<15;i++)GL.obj('p'+i,()=>PG.clone());
 // ---------- the United States of 1840: the land border of today cut along the western line of that time ----------
 const us=(window.C50||window.C110).find(f=>/United States of Am/.test(f.properties.name)).geometry.coordinates.map(p=>p[0]).sort((a,b)=>b.length-a.length).find(r=>r.some(([a,b])=>a>-83&&b<30&&b>24)),near=(lo,la)=>us.reduce((m,p,i)=>{const d=(p[0]-lo)**2+(p[1]-la)**2;return d<m[0]?[d,i]:m;},[1e9,0])[1];
 const i1=near(-93.9,29.7),i2=near(-113.9,49),n=us.length,arc=(a,b)=>{const r=[];for(let i=a;;i=(i+1)%n){r.push(us[i]);if(i===b)break;}return r;},A1=arc(i1,i2),A2=arc(i2,i1),hasE=r=>r.some(([a,b])=>a>-72),west=[[-113.9,48.6],[-112.8,46.6],[-113.4,45.1],[-111.1,44.6],[-109.6,43],[-106.6,42],[-106.4,39.3],[-104.2,38.1],[-100,37.7],[-100,34.6],[-97.2,33.8],[-94.5,33.6],[-94.0,31.4]];
 const east=hasE(A1)?[...A1,...west]:[...A2,...west.slice().reverse()];
 window.ALB=(lo,la)=>{const r=Math.PI/180,p1=29.5*r,p2=45.5*r,p0=39*r,l0=-90*r,k=(Math.sin(p1)+Math.sin(p2))/2,C=Math.cos(p1)**2+2*k*Math.sin(p1),q=a=>Math.sqrt(C-2*k*Math.sin(a))/k,th=k*(lo*r-l0),R=q(la*r);return [R*Math.sin(th)*1500,-(q(p0)-R*Math.cos(th))*1500];};
 const dens=[];east.forEach((p,i)=>{const q=east[(i+1)%east.length],d=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.max(1,Math.ceil(d/1.5));for(let j=0;j<m;j++)dens.push([p[0]+(q[0]-p[0])*j/m,p[1]+(q[1]-p[1])*j/m]);});
 GL.obj('usa',T=>new T.Mesh(TINT(T,SOLID(T,POLY(T,dens.map(p=>ALB(...p))),{depth:46,bevel:4,seg:4,dome:.4}),[[0,'#FFF6EE'],[.5,'#FFDCC4'],[1,'#FF9B6E']]),[MAT.ivory(T,{color:0xffffff,vertexColors:true,roughness:.34,envMapIntensity:.62}),MAT.orange(T,{color:0xd8401d})]));
 GL.obj('earth',T=>{const g=new T.Group();g.add(GLOBE3(T,300));return g;});
};
window.EP=()=>{
const YS=420,YH=512,sw=(t,a=.7,f=.8,p=0)=>Math.sin(t*f+p)*a,w1=(k,w,b,n=0)=>W(k,w,n)-W(k,b);
const SH='filter:drop-shadow(0 34px 40px rgba(20,4,8,.55));',SHL='filter:drop-shadow(0 20px 26px rgba(20,4,8,.5));';
const RING=(x,y,q,R=430)=>q<=0||q>=.55?'':`<div class="a" style="left:${f1(x-R*eo(q/.5))}px;top:${f1(y-R*eo(q/.5))}px;width:${f1(2*R*eo(q/.5))}px;height:${f1(2*R*eo(q/.5))}px;border-radius:50%;box-shadow:inset 0 0 0 ${f1(12*(1-q/.55))}px rgba(255,226,210,${f3(.8*(1-q/.55))})"></div>`;
const RAYS=(x,y,t,o,n=6)=>Array.from({length:n},(_,i)=>RAY(x,y,1700,10+i%3*3,i*180/n+t*9,.34*o)).join('');
const Q0='Энэ үг онигооноос гарсан';
// the diver: moves like someone floating
const DIV={x:566,y:872,w:1444};
const DIVER=(t,o={})=>THING('diver-cut.webp',(o.x??DIV.x)+sw(t,9,.8),(o.y??DIV.y)+sw(t,13,1.25),(o.w??DIV.w)*(1+.008*Math.sin(t*1.25)),.75,{tf:`rotate(${f3(sw(t,1.1,.95)+(o.r||0))}deg)`,to:'52% 100%',...o,sh:.9});
// air bubbles: glass balls that rise and wobble
const BUB=(t,n,o={})=>{let h='';for(let i=0;i<n;i++){const life=2.2+rnd(i,2)*2.2,a=((t+rnd(i,1)*life*3)/life)%1,sx=o.x??770,x=sx+(rnd(i,3)-.5)*(o.w??240)+Math.sin(a*8+i)*24*(1+a),y=(o.y??1560)-a*(o.h??1300)*(.55+.6*rnd(i,4)),r=(7+rnd(i,5)*24)*(.5+.6*a)*(o.r??1),op=clamp(a/.12)*clamp((1-a)/.22)*(o.o??1);h+=`<div class="a" style="left:${f1(x-r)}px;top:${f1(y-r)}px;width:${f1(2*r)}px;height:${f1(2*r)}px;border-radius:50%;opacity:${f3(op)};background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.95) 0 9%,rgba(255,255,255,.25) 16%,rgba(255,226,210,.06) 46%,rgba(255,214,194,.42) 88%,rgba(255,240,230,.75) 97%,transparent 100%)"></div>`;}return h;};
const TAGS0=(t,o={})=>TG('1839 он',190,948,54,'o',t,0,{st0:1,ph:1,...o})+TG(ARR+'Сонины<br>онигоо',884,962,46,'d',t,0,{st0:1,ph:2.2,...o})+TD('2 ҮСЭГ','дэлхий даяар',540,1610,54,t,0,{st0:1,ph:3.1,...o});
const FK=FITW('OK',980,700);
// chat bubbles: rounded rectangles with a small corner; they rise like the air bubbles
const CH=[['OK',760,852,142,'o',0],['ок',250,916,118,'i',.18],['За, OK',724,1042,102,'d',.34],['okay',292,1112,110,'o',.5],['OK!',800,1238,128,'i',.66],['окэй',330,1312,114,'d',.8]];
const CHAT=(t,j,o={})=>{const [s,x,y,fs,c,dl]=CH[j],a=t-dl;if(a<=0)return '';const k=spr(a,.6,8.5),bg={o:'linear-gradient(180deg,#FF7650,#E4482A)',i:'linear-gradient(180deg,#FFFAF5,#FFE2D2)',d:'linear-gradient(180deg,#33161d,#1F0D13)'}[c],L=x<540;
 return `<div class="a n" style="left:${f1(x+sw(t,7,1.2,j))}px;top:${f1(lerp(1800,y,k)+sw(t,9,1.4,j*1.7))}px;transform:translate(-50%,-50%) rotate(${f1((1-k)*(L?-16:16)+sw(t,1.2,1.1,j))}deg) scale(${f3(.6+.4*k)});opacity:${f3(clamp(a/.12))};font-size:${fs}px;font-weight:700;line-height:1;padding:.36em .56em .42em;border-radius:.62em .62em ${L?'.62em .16em':'.16em .62em'};background:${bg};color:${c==='i'?'#2A1216':'#fff'};box-shadow:0 26px 60px rgba(20,4,6,.5),inset 0 2px 0 rgba(255,240,230,.4)">${s}</div>`;};
// ---------- times ----------
const h1=W('hook','үгийн'),te=W('hook','онигоо')-W('hook','анх'),sb=w1('s1','буруу','үгийг'),st=w1('s1','товчилдог','үгийг'),sg=w1('s1','тоглоом','үгийг'),sd=w1('s1','дэгдээжээ','үгийг');
const b0=W('s2','бүгд'),tw=W('s2','буруу'),tb=W('s2','бичээд'),tf=W('s2','эхний'),tc=W('s2','товчлов'),to=W('s2','оу'),tk=W('s2','кэй');
const k0=W('s3','хоч'),kh=W('s3','энэ')-k0,ke=W('s3','эхэлж')-k0,ud=W('s3','улс'),tb2=W('s4','өдгөө'),tl=W('s4','бүх'),tp=W('s4','хэлэнд'),tap=W('cta','дагаарай')+.14;
// one block of wooden type; q = 0..1 turned round to the other letter
const BP=(n,t)=>{const row=n[0]==='a'?0:1,i=+n[1],x=row?540+(i-3)*138:540+(i-1)*138,y=row?1222:1040;return {x,y};};
const BLK=(G,t,d)=>{const T0=.12,all=['a0','a1','a2','c0','c1','c2','c3','c4','c5','c6'];all.forEach((n,i)=>{const {x,y}=BP(n),k=spr(t-T0-i*.045,.62,9),fl=n==='a0'?t-tw+.04:n==='c0'?t-tb+.06:-1,f=spr(fl,.6,9),hot=n==='a0'||n==='c0',j=n==='a0'?0:1;let p={x,y:lerp(-260-i*30,y,k),z:0,s:1.34,rx:10+(1-k)*80,ry:sw(t,10,.9)+180*f,rz:(1-k)*(i%2?40:-40),};
  if(fl>0&&fl<.7)p.z=260*Math.sin(Math.PI*clamp(fl/.6));
  const q=t-tf+.06-(hot?0:rnd(i,7)*.12);
  if(q>0&&!hot){p.x+=(rnd(i,1)-.5)*700*q;p.y+=-560*q+3300*q*q;p.rz+=(rnd(i,2)-.5)*620*q;p.rx+=420*q*(rnd(i,3)-.3);p.z+=300*q;if(p.y>2200)return;}
  if(hot&&q>0){const g=spr(t-tf-.02-j*.08,.7,6.5),hit=t-(j?tk:to)+.03,h=spr(hit,.5,10);p.x=lerp(p.x,j?776:304,g);p.y=lerp(p.y,1090,g)+sw(t,8,1.3,j*2)*g;p.s=lerp(1.34,3.55,g)*(1+.12*bump(t,(j?tk:to)-.03,.5));p.rx=lerp(p.rx,4,g);p.ry=180+sw(t,14*g+4,.9,j)+360*eio((hit+.1)/.55)*(hit>-.1?1:0);p.z=lerp(p.z,120,g);}
  G.put(n,p);});};
// the counter
const YR=t=>eio((t-.12)/1.05);
const DRUMS=(G,t)=>{const v=lerp(2026,1839,YR(t)),R=1,sc=.94;for(let i=0;i<4;i++){const pw=[1000,100,10,1][i],q=v/pw,fr=i===3?q%10:Math.floor(q)%10+clamp(((v%pw)/pw-(1-1/ (i===2?10:pw)))*(i===2?10:pw)),x=540+(i-1.5)*224*sc;const o=G.put('d'+i,{x,y:1080,z:-250*sc,s:sc,rx:0,ry:0});if(o)o.userData.m.rotation.set(0,0,0);if(o){const m=o.userData.m;m.rotation.order='XYZ';m.rotation.set((fr+.5)/10*Math.PI*2*DS+DO,0,Math.PI/2);}}
 for(let i=0;i<5;i++)G.put('dr'+i,{x:540+(i-2)*224*sc,y:1080,z:-250*sc,s:sc});};
const DS=1,DO=0;
return [
// ---------- cover: complete at t = 0 ----------
{k:'hook',nocap:true,x:'none',L:{x:0,y:0,k:1},l:t=>RAY(930,560+sw(t,14),900,16,-24+sw(t,2),.5),pop:[.95],
 c:(t,d)=>TX(Q0,540,YS,58,'sm')+BIG('OK',540,YH-8,FK)+BUB(t+30,14)+DIVER(t)+BUB(t+60,6,{x:800,w:180,r:.8})+TAGS0(t)},
// the word everybody writes: the diver sinks, chat bubbles rise
{k:'hook',w:'хэрэглэгддэг',off:-.05,nocap:false,x:'up',xd:.28,fd:.7,L:{x:.04,y:-.03,k:1},pop:CH.map(c=>c[5]+.06),l:t=>RAY(930,560,900,16,-24,.4),
 c:(t,d)=>{const k=ei(t/.5),tt=t+W('hook','хэрэглэгддэг')-.05;return (t<.3?`<div style="opacity:${f3(1-clamp(t/.2))}">${TX(Q0,540,YS,58,'sm')}${TAGS0(tt)}</div>`+BIG('OK',540,YH-8,FK,{f:SINK(t,0,.05)}):'')+SMALL('Хамгийн их хэрэглэгддэг',540,YS,58,t,.16)+BIG('Үгийн нэг',540,YH,FITW('Үгийн нэг',960),{f:RISE(t,.2,.03)})+BUB(tt+30,14,{x:540,w:900})+(k<1?DIVER(tt,{y:DIV.y+1200*k}):'')+CH.map((_,j)=>CHAT(t-.02,j)).join('');}},
// ---------- O + K ----------
{k:'hook',w:'окэй',off:-.10,x:'zoom',xd:.24,nocap:false,L:{x:0,y:-.06,k:1.12},hit:[.16],fast:[[.0,.5]],l:t=>blob(540,1000,1200,1100,'#F9572F',.9)+RAYS(540,980,t,eo((t-.1)/.3),7),
 c:(t,d)=>GLS(G=>{const k=spr(t+.02,.8,14),e=eo((t+.02)/.5),j=bump(t,.16,.4);G.put('LO',{x:lerp(-420,312,k),y:950+sw(t,6,1.4),z:60*j,s:.62*(1+.05*j),rx:6,ry:-150+166*e+sw(t,3,2),rz:-6+6*k});G.put('LK',{x:lerp(1500,796,k),y:950+sw(t,6,1.4,1),z:60*j,s:.62*(1+.05*j),rx:6,ry:150-166*e-sw(t,3,2),rz:6-6*k});},SH)+RING(540,950,t-.16,520)},
// ---------- the joke in the paper ----------
{k:'hook',w:'анх',off:-.05,x:'up',xd:.28,L:{x:-.05,y:.02,k:1},pop:[te+.02,te+.5],fast:[[0,.6]],l:t=>RAY(180,1240+sw(t,20),1100,18,-24+sw(t,2),.5),
 c:(t,d)=>SMALL('Анх сонины',540,YS,58,t,.06)+BIG('Онигоо',540,YH,FITW('Онигоо',960),{f:MIXF(RISE(t,te-.12,.035),i=>{const q=t-te-.5;return q>0?{y:-.055*Math.abs(Math.sin(q*13-i*.9))*Math.exp(-q*1.6),r:3*Math.sin(q*13-i*.9)*Math.exp(-q*1.6)}:{};})})
  +GLS(G=>{const k=spr(t-.02,.7,6.5),o=G.put('paper',{x:lerp(1500,540,k),y:lerp(1900,1050,k)+sw(t,8,1.2),z:40,s:.83+.03*t/d,rx:-24+6*k,ry:lerp(-70,-20,k)+sw(t,9,.9)+10*t/d,rz:lerp(40,-5,k)});o.userData.bend((u,v)=>[0,0,46*Math.sin(u*3.1+t*2.2)*(1-.5*k)+22*Math.sin(v*4-t*2)]);},SH)+TG('Boston Morning Post',540,1398,46,'o',t,te+.44,{ph:1})},
// ---------- back to 1839 ----------
{k:'s1',off:-.05,x:'zoom',xd:.26,L:{x:.05,y:.03,k:1.04},ding:[1.2],keys:Array.from({length:9},(_,i)=>.2+i*.11),pop:[1.24],fast:[[.15,1.2]],l:t=>RAY(900,520,1000,16,-24,.45)+blob(540,1080,1100,800,'#F9572F',.6),
 c:(t,d)=>SMALL('Цагийг ухраавал',540,YS+60,64,t,.04)+GLS(G=>DRUMS(G,t),SH)+`<div class="a" style="left:72px;top:996px;width:936px;height:168px;border-radius:44px;opacity:${f3(eo((t-1.0)/.25))};box-shadow:inset 0 0 0 7px #FF6A3D,0 0 60px rgba(255,120,70,.75),0 18px 40px rgba(20,4,6,.35)"></div>`+TG('187 жилийн өмнө',540,1390,56,'o',t,1.22,{ph:1})},
// ---------- Boston ----------
{k:'s1',w:'бостоны',off:-.05,x:'up',xd:.28,L:{x:-.06,y:.02,k:1},pop:[.1,.28,.46,.64],clank:[],l:t=>RAY(200,1180+sw(t,20),1100,18,-24,.5),
 c:(t,d)=>SMALL('1839 оны',540,YS,58,t,.03)+BIG('Бостон',540,YH,FITW('Бостон',960),{f:RISE(t,.06,.03)})
  +GLS(G=>{[0,1,2,3].forEach(i=>{const q=t-.02-i*.18,k=spr(q,.72,9);if(q<=0)return;const n=i===3?'paper':'ps'+i,o=G.put(n,{x:lerp([-500,1600,-500,1500][i],[490,600,470,548][i],k),y:lerp([600,700,1700,1500][i],[1086,1070,1064,1064][i],k)-i*8,z:-120+i*60,s:.76+.03*t/d,rx:-46,ry:sw(t,4,.9),rz:lerp([60,-70,-50,40][i],[14,-17,-5,6][i],k)});o.userData.bend((u,v)=>[0,0,40*(1-clamp(k))*Math.sin(u*4+t*6)+10*Math.sin(u*3+i)]);});},SH)},
// ---------- wrong on purpose, then only the first letters ----------
{k:'s1',w:'үгийг',off:-.06,x:'left',xd:.26,L:{x:.06,y:-.03,k:1.02},pop:[sb,st,st+.2,sg],hit:[sb],fast:[[st-.05,st+.5],[sg-.1,sg+.6]],l:t=>RAY(900,560,1000,16,-24,.45),
 c:(t,d)=>{const a=t<st-.05,q=t-st+.05,g=t-sg+.05,wr=(s,on,css='')=>`<span style="${css}${on?'color:#E8421F;':''}">${s}</span>`,k=eo((t-sb+.05)/.22),L=(x)=>`<div class="a n" style="left:540px;top:${x.y}px;transform:translateX(-50%) rotate(${x.r}deg) translateX(${f1((1-spr(t-x.at,.7,8))*x.dx)}px);opacity:${f3(clamp((t-x.at)/.1)*(1-clamp(q/.18)))};font-family:'Old Standard';font-weight:700;font-size:${x.fs}px;letter-spacing:-.01em;line-height:1;color:#2B1712;padding:.16em .42em .28em;border-radius:14px;background:linear-gradient(180deg,#FFF8EA,#EBD8B8);box-shadow:0 34px 60px rgba(20,4,8,.55)">${x.h}</div>`;
  const sw1=(from,to)=>`<span style="display:inline-block;position:relative"><span style="display:inline-block;opacity:${f3(1-k)};transform:translateY(${f1(-60*k)}px)">${from}</span><span style="display:inline-block;position:absolute;left:0;top:0;color:#E8421F;opacity:${f3(k)};transform:translateY(${f1(80*(1-spr(t-sb+.05,.5,12)))}px)">${to}</span></span>`,ins=s=>`<span style="display:inline-block;color:#E8421F;overflow:visible;width:${f3((s==='k'?.575:.72)*spr(t-sb+.05,.7,11))}em;opacity:${f3(k)}">${s}</span>`;
  return SMALL(a?'Үгийг зориуд':g<0?'Ингээд':'Моодонд орсон',540,YS,58,a?t:g<0?q:g,.03)+(t<st+.3?BIG('Буруу',540,YH,FITW('Буруу',960),{f:t<st-.05?MIXF(RISE(t,.3,.035),i=>{const z=t-sb;return z>0?{r:[-7,9,-6,8,-9][i]*spr(z,.4,10),y:[.03,-.04,.05,-.03,.04][i]*spr(z,.4,10)}:{};}):MIXF(i=>({r:[-7,9,-6,8,-9][i],y:[.03,-.04,.05,-.03,.04][i]}),SINK(q,0,.012))}):'')
   +(q>0&&g<.3?BIG('Товчилдог',540,YH,FITW('Товчилдог',960),{f:g<0?RISE(q,.05,.02):SINK(g,0,.01)}):'')+(g>0?BIG('Тоглоом',540,YH,FITW('Тоглоом',960),{f:MIXF(RISE(g,.05,.025),i=>({y:.035*Math.sin(g*5-i*.8)*clamp(g-.4),r:2.4*Math.sin(g*5-i*.8+1)*clamp(g-.4)}))}):'')
   +L({y:884,r:-3,at:.1,dx:-900,fs:168,h:sw1('a','o')+'ll '+ins('w')+'right'})+L({y:1136,r:2.5,at:.26,dx:900,fs:168,h:ins('k')+'no'+ins('w')+' go'})
   +(q>-.02?GLS(G=>{[[330,1010,-9,-14,0],[742,1190,8,14,.12],[420,1270,-5,-10,sg-st+.12]].forEach(([x,y,rz,ry,dl],i)=>{const z=q-dl,k2=spr(z,.62,8);if(z<=0)return;const f=clamp(g/.4),o=G.put('slip'+i,{x:lerp(x,[296,784,392][i],f)+sw(t,16*f,1.3,i*2),y:lerp(i===2?1900:y+160,[926,1048,1244][i],k2)-0*f+sw(t,14,1.5,i*1.7),z:60+i*50,s:(i===2?1:1.12)*(.55+.45*k2)*lerp(1,.98,f),rx:-8+sw(t,10*f+3,1.7,i),ry:ry+(1-k2)*120+sw(t,16*f+4,1.2,i),rz:rz+(1-k2)*-30+sw(t,7*f,1.4,i)});o.userData.bend((u,v)=>[0,0,26*Math.sin(u*3.4+t*3+i)]);});},SHL):'');}},
// ---------- ALL CORRECT -> OLL KORRECT -> O, K ----------
{k:'s2',off:-.05,x:'zoom',xd:.26,L:{x:-.04,y:.02,k:1.02},pop:[tw,tb],clank:[tf+.12,tf+.24],hit:[to+.02,tk+.02],fast:[[tw-.05,tw+.5],[tb-.05,tb+.5],[tf-.05,tf+.8],[to-.1,to+.5],[tk-.1,tk+.5]],l:t=>RAY(200,560,1000,16,24,.42)+(t>to?blob(304,1100,900,900,'#F9572F',.9*eo((t-to)/.2)):'')+(t>tk?blob(776,1100,900,900,'#FF7A4C',.8*eo((t-tk)/.2)):''),
 c:(t,d)=>{const q=t-tf+.04;return SMALL(q<0?'All correct гэдэг нь':'Эхний үсгүүд нь',540,YS,58,q<0?t:q,.03)+(q<.3?BIG('Бүгд зөв',540,YH,FITW('Бүгд зөв',960),{f:q<0?RISE(t,.06,.03):SINK(q,0,.012)}):'')+(q>0?BIG('2 үсэг',540,YH,FITW('2 үсэг',900,330),{f:RISE(q,.06,.04)}):'')
  +GLS(G=>BLK(G,t,d),SH)+(t<tf+.3?`<div style="opacity:${f3(1-clamp(q/.15))}">${TG('A → O',246,872,52,'o',t,tw+.02,{ph:1})}${TG('C → K',170,1386,52,'o',t,tb+.02,{ph:2})}</div>`:'')+RING(304,1090,t-to,420)+RING(776,1090,t-tk,420);}},
// ---------- the candidate ----------
{k:'s3',off:-.05,x:'none',L:{x:.05,y:.02,k:1},pop:[W('s3','ерөнхийлөгчид'),W('s3','дэвшигчийн')],l:t=>RAY(930,560,900,16,-24,.5)+blob(560,1000,900,900,'#F9572F',.55),
 c:(t,d)=>SMALL('1840 оны сонгууль',540,YS,58,t,.06)+BIG('Ван Бюрен',540,YH,FITW('Ван Бюрен',960),{f:RISE(t,.1,.03)})+PRES(t,0)+TG('Мартин Ван Бюрен',312,1362,46,'o',t,W('s3','нэр'),{ph:1})+TG(ARR+'АНУ-ын 8 дахь<br>ерөнхийлөгч',838,1218,42,'d',t,W('s3','ерөнхийлөгчид'),{ph:2.2})},
{k:'s3',w:'хоч',off:-.06,x:'up',xd:.28,fd:.7,L:{x:-.04,y:.05,k:1},pop:[.1,.3,ke],hit:[ke],fast:[[ke-.05,ke+.45]],l:t=>RAY(180,1240,1100,18,-24,.5)+blob(560,1000,900,900,'#F9572F',.55),
 c:(t,d)=>{const e=spr(t-ke+.03,.55,9),dm=1-.72*clamp((t-ke+.05)/.25),f2=FITW('Kinderhook',930),W2=HL('Kinderhook').w*f2,x0=540-W2/2,f1s=f2*1.0,W1=HL('Old').w*f1s,OR='background-image:linear-gradient(180deg,#FFD9C6 8%,#FF7A4C 46%,#F0441F 92%);',one=(tx,x,y,fs,at)=>BIG(tx,x,y,fs,{f:(i)=>i?{o:0}:{...RISE(t,at,.03)(0),s:1+.16*e},lc:OR})+BIG(tx,x,y,fs,{f:i=>i?{...RISE(t,at,.03)(i),o:(RISE(t,at,.03)(i).o)*dm}:{o:0}});
  return (t<.3?BIG('Ван Бюрен',540,YH,FITW('Ван Бюрен',960),{f:SINK(t,0,.012)}):'')+SMALL('Хоч нь',540,YS,58,t,.05)+PRES(t+W('s3','хоч')-.01,eio(t/.5))+one('Old',x0+W1/2,494,f1s,.1)+one('Kinderhook',540,494+f2*.86,f2,.24)+TG('Төрсөн нутгийнх нь нэр',540,1392,48,'d',t,.62,{ph:1});}},
// ---------- slogan ----------
{k:'s3',w:'сонгуулийн',off:-.06,x:'none',L:{x:0,y:-.04,k:1.08},pop:[.12],ding:[.42],fast:[[0,.8]],l:t=>blob(540,1060,1100,1000,'#F9572F',.8)+RAYS(540,1060,t,eo(t/.4),7),
 c:(t,d)=>SMALL('Сонгуулийн',540,YS,58,t,.04)+BIG('Уриа',540,YH,FITW('Уриа',900,360),{f:RISE(t,.1,.05)})+GLS(G=>{const k=spr(t-.02,.62,6.5);G.put('pin',{x:540,y:lerp(2100,1110,k)+sw(t,7,1.4),z:80,s:3.35,rx:4+sw(t,5,1.3),ry:-560*(1-eo((t-.02)/1.0))+sw(t,16,1.5),rz:-7});},SH)},
// it spreads over the country of that time
{k:'s3',w:'улс',off:-.08,x:'up',xd:.28,fd:.7,L:{x:.06,y:.03,k:1},pop:Array.from({length:14},(_,i)=>.34+i*.055),fast:[[.2,1.2]],l:t=>RAY(900,520,1000,16,-24,.45),
 c:(t,d)=>(t<.3?BIG('Уриа',540,YH,FITW('Уриа',900,360),{f:SINK(t,0,.03)}):'')+SMALL('Удалгүй',540,YS,58,t,.05)+BIG('Улс даяар',540,YH,FITW('Улс даяар',960),{f:RISE(t,.1,.025)})+GLS(G=>MAP(G,t,d),SH)},
// ---------- one joke wraps itself round the Earth ----------
{k:'s4',off:-.05,x:'none',L:{x:0,y:.02,k:1},pop:[.1],fast:[[tb2-.3,tb2+.9]],l:t=>RAY(180,1240,1100,18,-24,.5)+blob(540,1120,1100,1000,'#F9572F',.6),
 c:(t,d)=>SMALL('Нэг сонины',540,YS,58,t,.05)+BIG('Онигоо',540,YH,FITW('Онигоо',960),{f:RISE(t,.1,.03)})+GLS(G=>WRAP(G,t),SH)},
{k:'s4',w:'бараг',off:-.05,x:'down',xd:.3,fd:.6,L:{x:.05,y:.04,k:1.04},pop:WL.map(w=>w[4]),l:t=>RAY(930,560,900,16,-24,.5)+blob(540,1120,1200,1100,'#F9572F',.7),
 c:(t,d)=>(t<.3?BIG('Онигоо',540,YH,FITW('Онигоо',960),{f:SINK(t,0,.012)}):'')+SMALL('Одоо бараг',540,YS,58,t,.05)+BIG('Бүх хэлэнд',540,YH,FITW('Бүх хэлэнд',960),{f:RISE(t,.1,.025)})+GLS(G=>WRAP(G,t+W('s4','бараг')),SH)+WL.map(([s,x,y,c,at,z],i)=>TG(s,x,y,z||(i%3===0?64:58),c,t,at,{ph:i*1.7,css:"font-family:'Inter Display','World',Inter;font-weight:700;letter-spacing:0;"})).join('')},
// ---------- follow: the diver is back ----------
{k:'cta',off:-.05,cta:true,nocap:true,L:{x:0,y:0,k:1},fast:[[0,.8],[3.1,3.75]],pop:[.95],l:(t,d)=>RAY(930,560,900,16,-24,.5),
 c:(t,d)=>{const k=spr(t-.02,.72,6.8),out=t>d-.8,on=t>tap,pr=bump(t,tap-.1,.26),cl=.985;
  return (out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.2))}">`:'')+SMALL('Өдөр бүр нэг шинэ түүх',540,YS,58,t,.05)+(out?'</div>'+`<div style="opacity:${f3(clamp((t-d+.6)/.25))}">${TX(Q0,540,YS,58,'sm')}</div>`:'')
  +(t<d-.2?BIG('Дагаарай',540,YH,FITW('Дагаарай',960),{f:out?SINK(t,d-.8,.02):RISE(t,.08,.03)}):'')+(out?BIG('OK',540,YH-8,FK,{f:RISE(t,d-.6,.05)}):'')+BUB(t+30-d,14)+DIVER(t-d,{y:lerp(DIV.y+1150,DIV.y,k)})+BUB(t+60-d,6,{x:800,w:180,r:.8})
  +(out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.15))}">`:'')+TG(on?'Дагалаа <svg width=".8em" height=".8em" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5.5 5.5L20 7"/></svg>':'+ Дагах',540,1610,68,on?'d':'o',t,.95,{ph:1,r:0,css:`scale:${f3(1-.1*pr)};`})+(out?'</div>':'')+(on?RING(540,1610,t-tap,300):'')
  +(t>d-.6?TG('1839 он',190,948,54,'o',t,d-.6,{ph:1})+TG(ARR+'Сонины<br>онигоо',884,962,46,'d',t,d-.56,{ph:2.2})+TD('2 ҮСЭГ','дэлхий даяар',540,1610,54,t,d-.52,{ph:3.1}):'');}},
];
// the president stands in the light; k = 0 middle, 1 = behind the nickname, lower and larger
function PRES(t,k){const a=spr(t-.05,.72,7),w=lerp(930,900,k),y=lerp(606,744,k);return `<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(180deg,#000 1230px,transparent 1440px);mask-image:linear-gradient(180deg,#000 1230px,transparent 1440px)">${THING('vanburen-cut.webp',540+lerp(0,0,k)+sw(t,4,.7),lerp(1700,y,a)+sw(t,4,1),w*(1+.012*t),900/740,{to:'50% 60%',sh:.8,glint:clamp((t-.7)/1.1)})}</div>`;}
};
const CITY=[[-71.06,42.36],[-74,40.71],[-75.16,39.95],[-76.6,39.0],[-78.9,42.9],[-79.93,32.78],[-81.1,32.1],[-83.05,42.33],[-84.5,39.1],[-86.78,36.16],[-88.0,30.7],[-90.07,29.95],[-90.2,38.63],[-92.3,34.7]];
function MAP(G,t,d){const T=G.T,k=spr(t-.02,.74,7),r={x:560,y:lerp(2300,1110,k),z:0,s:1.05,rx:-38,ry:-10+14*t/d,rz:-3},o=G.put('usa',r),D=Math.PI/180,eu=new T.Euler(r.rx*D,r.ry*D,-r.rz*D,'YXZ');
 CITY.forEach((c,i)=>{const q=t-.3-i*.055;if(q<=0&&i)return;const [X,Y]=ALB(...c),kk=i?spr(q,.55,11):1,v=new T.Vector3(X*r.s,-Y*r.s,46+(1-kk)*420).applyEuler(eu);if(!i){const e=eio((t-.03)/.52),g=(a,b)=>lerp(a,b,e);G.put('pin',{x:g(540,r.x+v.x),y:g(1110,r.y-v.y)-160*Math.sin(Math.PI*e),z:g(80,v.z),s:g(3.35,.62),rx:g(4,r.rx+14),ry:g(8,r.ry)+360*e,rz:g(-7,r.rz)});return;}G.put('p'+i,{x:r.x+v.x,y:r.y-v.y,z:v.z,s:(i?.46:.62)*(.4+.6*kk),rx:r.rx+14,ry:r.ry,rz:r.rz-8+16*rnd(i,3)});});}
const WL=[['OK',206,850,'o',.12],['오케이',874,880,'d',.3],['окей',160,1086,'d',.48],['オーケー',894,1112,'o',.66],['أوكي',216,1322,'o',.84],['ओके',862,1330,'d',1.02],['โอเค',540,1384,'o',1.2,46]];
// a page of the newspaper closes round a ball; the ball is the Earth
function WRAP(G,t){const T0=W('s4','өдгөө')-.35,k=clamp((t-T0)/1.0),R=300,s=1.04,y=1100,in0=spr(t-.02,.7,7),e=eio(k),spin=-16+376*eio((t-T0)/1.15)+Math.max(0,t-T0-1.0)*26;
 const cr=clamp((t-T0-.92)/.35);
 if(cr<1){const o=G.put('paper',{x:540,y:lerp(2100,lerp(1052,y,e),in0)+sw2(t,7,1.3),z:lerp(40,0,e),s:lerp(.80,s*1.012,e),rx:lerp(-14,8,e),ry:spin,rz:lerp(-6,0,e)});o.material.transparent=cr>0;o.material.opacity=1-cr;o.material.depthWrite=cr<=0;o.userData.bend((u,v)=>{const lon=(u-.5)*Math.PI*2,lat=(.5-v)*Math.PI,far=Math.abs(u-.5)*2,kk=eio((k*1.5-.5*(1-far)*0-.25*far)),X=(u-.5)*700,Y=(.5-v)*920,a=lon*kk,q=Math.max(.0001,a),rc=R;
   const px=kk<.001?X:rc*Math.sin(a)/1*1+0,cx=lerp(X,R*Math.sin(lon)*Math.cos(lat),kk),cy=lerp(Y,R*Math.sin(lat),kk),cz=lerp(30*Math.sin(u*3+t*2),R*Math.cos(lon)*Math.cos(lat),kk);return [cx-X,cy-Y,cz];});}
 if(t>T0+.86){const o=G.put('earth',{x:540,y:y+sw2(t,7,1.3),z:0,s,rx:14,ry:t*26+200,rz:0});}}
function sw2(t,a,f){return Math.sin(t*f)*a;}
