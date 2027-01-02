// 088 «Нүдэндээ итгэх үү?» A quiz without a narrator (engine/quizreel.js): four old tricks of the eye, built from real things in real light. Three times both are the same, once they are not.
// 1 Ebbinghaus' circles, 2 Shepard's tables (1990), 3 Müller-Lyer's arrows (here Б truly is 7 % longer), 4 Adelson's shadow (1995).
// Pictures: real.py. The places of the table tops (T1, T2) and of the two squares (QA, QB) are the WHERE lines that real.py prints; the proof in 4 uses the very same pixels of the picture.
{const IM=f=>'../episodes/088-nudend-itgeh/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,{PILL}=QUIZ,deg=Math.PI/180;
const SPR=(f,ar,x,y,w,rot=0,o=1,css='')=>o<=.004||w<=0?'':`<img src="${IM(f)}" style="position:absolute;left:${f1(x-w/2)}px;top:${f1(y-w*ar/2)}px;width:${f1(w)}px;opacity:${f3(o)};transform:rotate(${f1(rot)}deg);${css}">`;
const EQ=(r,y=1448)=>PILL('А = Б',540,y,76,spr(r-.85,.5,10),'o');
const DASH=(x1,y1,x2,y2,k)=>k<=0?'':`<svg class="a" style="left:0;top:0;overflow:visible" width="1080" height="1920"><line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(lerp(x1,x2,k))}" y2="${f1(lerp(y1,y2,k))}" stroke="#FFF3E6" stroke-width="5" stroke-dasharray="16 13" stroke-linecap="round"/></svg>`;
// 1: a ball whose visible width is d
const BALL=(f,x,y,d,o=1)=>{const w=d/.6897;return SPR(f,1,x,y+w*.058,w,0,o);};
const EBB=(t,r,e)=>{const D=150,G=[{x:302,n:6,d:188,R:186,s:.4},{x:832,n:8,d:54,R:113,s:0}],out=ei(clamp(r/.5)),z=spr(r-.22,.66,7);
 return G.map((g,j)=>{const k=spr(t-.02-j*.09,.72,7),x0=g.x+(1-k)*(j?700:-700),y0=1108,cx=lerp(x0,j?648:432,z),cy=lerp(y0,1120,z);
  return Array.from({length:g.n},(_,i)=>{const a=g.s+i/g.n*2*Math.PI+Math.sin(t*.9+j)*.05,R=g.R+out*620;return BALL('wood.webp',x0+Math.cos(a)*R,y0+Math.sin(a)*R,g.d,1-out);}).join('')+BALL('ball.webp',cx,cy,D*lerp(1,1.34,z));}).join('')
  +(r<0?G.map((g,j)=>PILL(j?'Б':'А',g.x,1462,58,spr(t-.25-j*.09,.58,10),'d')).join(''):DASH(300,1120-D*.67,780,1120-D*.67,eo(clamp((r-.7)/.3)))+DASH(300,1120+D*.67,780,1120+D*.67,eo(clamp((r-.7)/.3)))+EQ(r,1400));};
// 2: the two table tops; a light plate lifts off the first, turns by 65 degrees and lies down on the second
const TW=1060,TH=TW*760/1100,TX0=10,TY0=772,T1=[[.08192,.45075],[.39146,.49153],[.4451,.27823],[.13557,.23746]],T2=[[.8634,.56576],[.75761,.14277],[.60147,.16322],[.70726,.58621]];
const pt=p=>p.map(([u,v])=>[TX0+u*TW,TY0+v*TH]),mid=p=>[0,1].map(i=>p.reduce((s,q)=>s+q[i],0)/p.length);
const TABLES=(t,r)=>{const k=spr(t-.02,.72,7),A=pt(T1),B=pt(T2),a=mid(A),b=mid(B),lift=spr(r-.12,.7,9),q=eio(clamp((r-.45)/.85)),th=64.9*q,up=Math.sin(Math.PI*clamp((r-.15)/1.25))*70,x=lerp(a[0],b[0],q),y=lerp(a[1],b[1],q);
 return `<div style="position:absolute;left:0;top:0;transform:translateY(${f1((1-k)*1000)}px)">`+SPR('tables.webp',760/1100,TX0+TW/2,TY0+TH/2,TW)
  +(r<.12?'':`<svg class="a" style="left:0;top:0;overflow:visible" width="1080" height="1920"><g transform="translate(${f1(x)} ${f1(y-up)}) rotate(${f2(th)})"><polygon points="${A.map(p=>f1(p[0]-a[0])+','+f1(p[1]-a[1])).join(' ')}" fill="rgba(255,106,66,${f3(.80*clamp(lift))})" stroke="#FFF3E6" stroke-width="5" stroke-linejoin="round" style="filter:drop-shadow(0 ${f1(10+up*.5)}px ${f1(8+up*.3)}px rgba(20,4,8,.45))"/></g></svg>`)
  +'</div>'+[[a[0]-20,'А'],[b[0]+70,'Б']].map(([px,n],j)=>PILL(n,px,1412,58,r<0?spr(t-.3-j*.09,.58,10):1-clamp(r/.2),'d')).join('')+EQ(r-.75,1420);};
const f2=v=>v.toFixed(2);
// 3: two sticks between arrows; then the arrows fall off and the sticks lie down side by side
const LA=600,LB=644,STICK=(x,y,l)=>SPR('stick.webp',240/1400,x,y,l/.909);
const MULLER=(t,r)=>{const dz=spr(r-.4,.68,7),d=clamp(r/.62),xl=218;
 return [[LA,1000,1,'А',1072],[LB,1262,-1,'Б',1182]].map(([l,y0,s,n,y1],j)=>{const k=spr(t-.02-j*.1,.72,7),x=lerp(540,xl+l/2,dz)+(1-k)*(j?900:-900),y=lerp(y0,y1,dz),F=150;
  return [[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,v],i)=>{const a=(e>0?0:180)+(s>0?0:180),dir=(a+(Math.cos(a*deg)>0?1:-1)*v*38)*deg,px=x+e*(l/2-6),fx=px+Math.cos(dir)*F/2,fy=y+Math.sin(dir)*F/2;
    return SPR('fin.webp',.48,fx+e*d*80,fy+ei(d)*820,F/.71875,dir/deg+d*(40+i*17)*e,1-clamp((d-.55)/.45));}).join('')+STICK(x,y,l)
   +(r<0?PILL(n,540,y-88,54,spr(t-.3-j*.09,.58,10),'d'):PILL(n,118,y1,54,spr(r-.6-j*.07,.55,10),j?'o':'d'));}).join('')
  +DASH(xl+LA,990,xl+LA,1262,eo(clamp((r-.95)/.3)))+PILL('7 % урт',xl+LB-10,1340,62,spr(r-1.15,.5,10),'o');};
// 4: the stone board; the proof keeps only the two squares and slides the first to the second
const QA=[[.27376,.37277],[.37718,.42343],[.44181,.34236],[.33839,.2917]],QB=[[.41598,.55516],[.5194,.60582],[.58402,.52475],[.4806,.47409]],BW=960,BH=BW*820/1000,BX=60,BY=716;
const clipp=p=>`clip-path:polygon(${p.map(([u,v])=>(u*100).toFixed(3)+'% '+(v*100).toFixed(3)+'%').join(',')});`;
const BOARD=(t,r,st)=>{const k=st?1:spr(t-.02,.72,7),dk=clamp(r/.45),q=eio(clamp((r-.55)/.8)),e=[QA[1][0]-QA[0][0],QA[1][1]-QA[0][1]],dx=(QB[0][0]-QA[0][0]-e[0])*BW*q,dy=(QB[0][1]-QA[0][1]-e[1])*BH*q,zk=eio(clamp((r-1.15)/.8)),z=1+.36*zk,ca=mid(QA),cb=mid(QB),ox=(QB[0][0]+QB[3][0])/2*BW,oy=(QB[0][1]+QB[3][1])/2*BH;
 const im=css=>`<img src="${IM('board.webp')}" style="position:absolute;left:0;top:0;width:${BW}px;${css}">`,LT=(c,n,x,y)=>`<div class="a" style="left:${f1(c[0]*BW+x)}px;top:${f1(c[1]*BH+y)}px;font-size:${r<0?62:56}px;font-weight:800;letter-spacing:0;color:#FFFFFF;transform:translate(-50%,-50%);text-shadow:0 2px 10px rgba(30,8,10,.45)">${n}</div>`;
 return `<div style="position:absolute;left:${BX}px;top:${f1(BY+(1-k)*1100)}px;width:${BW}px;height:${f1(BH)}px;transform-origin:${f1(ox)}px ${f1(oy)}px;transform:translate(${f1((540-BX-ox)*zk)}px,${f1(52*zk)}px) scale(${f3(z)})">`
  +im(r<0?'':`filter:brightness(${f3(1-.80*dk)}) saturate(${f3(1-.5*dk)});opacity:${f3(1-.72*zk)}`)+(r<0?'':im(clipp(QB))+im(clipp(QA)+`transform:translate(${f1(dx)}px,${f1(dy)}px)`))+LT(ca,'А',dx,dy)+LT(cb,'Б',0,0)+'</div>'+EQ(r-.9,1440);};
window.EP=()=>QUIZREEL({ask:[['А уу, Б үү?'],['Аль нь бараан бэ?',1]],hs:200,cy:1590,under:1,tease:'Нүдэндээ итгэх үү?',max:200,
hero:a=>(t,st)=>{const g=st?t:t-CD();return BOARD(g,-1,1);},
hook:{pop:[],hit:[]},
rounds:a=>[
 {q:['Аль нь том бэ?','Дундах хоёр бөмбөгийг хараарай'],a:['Адилхан','Хажуугийн бөмбөгнүүд нүд хуурчээ'],c:(t,r)=>EBB(t,r)},
 {q:['Аль ширээ урт вэ?','Ширээний тавцанг хараарай'],a:['Адилхан','Хоёр тавцан яг давхцаж байна'],c:(t,r)=>TABLES(t,r)},
 {q:['Аль саваа урт вэ?','Улаан үзүүрийг нь тооцохгүй'],a:['Б урт','Энэ удаа адилхан биш'],c:(t,r)=>MULLER(t,r)},
 {q:['Аль нь бараан бэ?','А уу, Б үү?'],a:['Адилхан','Тархи сүүдрийг хасаж хардаг'],c:(t,r)=>BOARD(t,r)}]})();}
