// 036 Ctrl + C / V (design v8 "улбар шар"): 3D keys, the Xerox Alto, Larry Tesler, scissors that cut the headline, a V that opens the line
const GLY={"V": {"d": "M252.4 0H481L724.6 -727.5H534.7L436.5 -407.7C414.1 -330.1 391.6 -248.5 368.2 -162.1C343.8 -248.5 320.3 -330.1 296.4 -407.7L194.3 -727.5H2.4Z", "w": 726.6}, "X": {"d": "M2.9 0H201.2L295.9 -140.1C317.9 -172.4 338.4 -204.1 358.9 -236.3C379.4 -204.1 399.9 -172.4 420.4 -140.1L511.7 0H715.3L458.5 -377L690.4 -727.5H497.1L426.3 -617.7C403.8 -583 382.3 -547.9 360.8 -513.2C340.3 -547.9 319.3 -583 297.4 -617.7L227.5 -727.5H28.8L264.6 -372.1Z", "w": 718.3}};
window.EPGL=()=>{const T3=THREE;
 [['C','o'],['X','p'],['V','i']].forEach(([c,m])=>GL.obj('k'+c,T=>KEY3(T,c,m,{px:1024})));
 GL.obj('kVo',T=>KEY3(T,'V','o',{px:1024}));GL.obj('kXo',T=>KEY3(T,'X','o',{px:1024}));
 'ABDEFGHIJKLMNOPQRSTUWYZ'.split('').forEach(c=>GL.obj('l'+c,T=>KEY3(T,c,'i',{px:256,n:64})));
 GL.obj('kb',T=>KEYBOARD(T,{X:'o',C:'o',V:'o',Ctrl:'p'}));
 // a page that is copied
 const doc=TEXC(T3,1000,1300,(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#F3E3D4');x.fillStyle=g;x.fillRect(0,0,W,H);const q=x.createLinearGradient(0,150,W,700);q.addColorStop(0,'#FF9B77');q.addColorStop(1,'#E5401A');x.fillStyle=q;x.beginPath();x.roundRect(90,250,W-180,440,46);x.fill();x.fillStyle='rgba(255,243,230,.95)';x.beginPath();x.arc(720,390,58,0,7);x.fill();x.beginPath();x.moveTo(130,690);x.lineTo(380,420);x.lineTo(560,610);x.lineTo(660,520);x.lineTo(860,690);x.closePath();x.fill();
  x.fillStyle='#2A1216';x.font="800 104px 'Inter Display'";x.textBaseline='alphabetic';x.fillText('Монгол',90,190);x.fillStyle='rgba(42,18,22,.30)';[0,1,2,3,4].forEach(i=>{x.beginPath();x.roundRect(90,780+i*86,[820,770,820,700,420][i],30,15);x.fill();});});
 GL.obj('docA',T=>SHEET(T,500,650,doc));GL.obj('docB',T=>SHEET(T,500,650,doc));
 // scissors: two equal halves, the second one turned round; blade up, ring handle down
 const steel=new T3.MeshPhysicalMaterial({color:0xf3e4da,metalness:1,roughness:.2,clearcoat:.4,envMapIntensity:1.25}),han=MAT.orange(T3,{color:0xee3f18}),gold=MAT.gold(T3);
 const HALF=()=>{const T=T3,g=new T.Group(),b=new T.Mesh(SOLID(T,POLY(T,[[-30,60],[-34,-40],[-26,-230],[-4,-452],[8,-440],[26,-220],[30,-30],[26,60]]),{depth:9,bevel:5,seg:5}),steel);b.position.z=8;g.add(b);
  const el=(cx,cy,a,c,n=56)=>Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2;return [cx+a*Math.cos(t),cy+c*Math.sin(t)];}),ring=new T.Mesh(SOLID(T,POLY(T,el(-52,268,84,112),[el(-52,268,50,76)]),{depth:22,bevel:12,seg:8}),han),sh=new T.Mesh(SOLID(T,POLY(T,[[-30,30],[28,30],[24,110],[-4,196],[-60,186],[-40,110]]),{depth:22,bevel:10,seg:7}),han);ring.position.z=sh.position.z=8;g.add(ring,sh);return g;};
 GL.obj('sci',T=>{const g=new T.Group(),a=HALF(),b0=HALF(),b=new T.Group();b0.rotation.y=Math.PI;b.add(b0);const s=new T.Mesh(new T.CylinderGeometry(17,17,58,40),gold);s.rotation.x=Math.PI/2;g.add(a,b,s);g.userData={a,b};return g;});
 // the insert mark
 GL.obj('vv',T=>new T.Mesh(LETTER3(T,GLY.V.d,GLY.V.w,{depth:190,bevel:30,dome:.5}),MAT.orange(T,{color:0xee3f18})));
 // a mouse
 GL.obj('mouse',T=>{const g=new T.Group(),s=new T.SphereGeometry(1,96,64),p=s.attributes.position,uv=s.attributes.uv,e=(v,k)=>Math.sign(v)*Math.pow(Math.abs(v),k);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),X=e(x,.8)*(66-7*z),Z=e(z,.86)*108,Y=y>0?e(y,.72)*(50+13*z*(1-z*.4)):y*9;p.setXYZ(i,X,Y,Z);uv.setXY(i,X/150+.5,.5-Z/230);}s.computeVertexNormals();
  const tx=TEXC(T,768,1178,(x,W,H)=>{x.fillStyle='#F0431C';x.fillRect(0,0,W,H);x.strokeStyle='rgba(70,14,10,.8)';x.lineWidth=7;x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H*.47);x.stroke();x.beginPath();x.moveTo(0,H*.42);x.quadraticCurveTo(W/2,H*.52,W,H*.42);x.stroke();});
  g.add(new T.Mesh(s,new T.MeshPhysicalMaterial({map:tx,roughness:.3,clearcoat:.9,clearcoatRoughness:.15,envMapIntensity:.62})));const wh=new T.Mesh(new T.TorusGeometry(15,7.5,20,48),MAT.ivory(T));wh.rotation.y=Math.PI/2;wh.position.set(0,45,-56);g.add(wh);
  const c=new T.CatmullRomCurve3([[0,8,-100],[0,10,-150],[50,8,-215],[170,8,-250],[380,8,-235],[900,8,-260]].map(q=>new T.Vector3(...q)));g.add(new T.Mesh(new T.TubeGeometry(c,80,6,12),MAT.plum(T)));return g;});
};
window.EP=()=>{
const YS=420,YH=512,sw=(t,a=.7,f=.8,p=0)=>Math.sin(t*f+p)*a,w1=(k,w,b,n=0)=>W(k,w,n)-W(k,b);
const SH='filter:drop-shadow(0 34px 40px rgba(20,4,8,.55));',OR='background-image:linear-gradient(180deg,#FFD9C6 8%,#FF7A4C 46%,#F0441F 92%);';
const RING=(x,y,q,R=430)=>q<=0||q>=.55?'':`<div class="a" style="left:${f1(x-R*eo(q/.5))}px;top:${f1(y-R*eo(q/.5))}px;width:${f1(2*R*eo(q/.5))}px;height:${f1(2*R*eo(q/.5))}px;border-radius:50%;box-shadow:inset 0 0 0 ${f1(12*(1-q/.55))}px rgba(255,226,210,${f3(.8*(1-q/.55))})"></div>`;
const RAYS=(x,y,t,o,n=6)=>Array.from({length:n},(_,i)=>RAY(x,y,1700,10+i%3*3,i*180/n+t*9,.34*o)).join('');
const PR=(t,at,w=.26)=>{const q=(t-at)/w;return q<=0||q>=1?0:Math.sin(Math.PI*Math.pow(q,.6));};
const Q0='Яагаад яг энэ үсгүүд вэ?',FC=FITW('Ctrl + C',980);
// ---------- cover: three keys ----------
const CV={X:{x:790,y:856,s:2.5,rx:54,ry:-16,rz:10},V:{x:752,y:1258,s:3.55,rx:56,ry:-12,rz:7},C:{x:330,y:1070,s:4.35,rx:54,ry:14,rz:-9}};
const KEYS=(G,t,o={})=>['X','V','C'].forEach((c,i)=>{const b=CV[c],p=(o.p||{})[c]||0,m=(o.m||{})[c]||{};G.put('k'+c,{x:b.x+sw(t,6,.9,i*2)+(m.x||0),y:b.y+sw(t,10,1.15,i*1.9)+34*p+(m.y||0),z:-70*p+(m.z||0),s:b.s*(1-.05*p)*(m.s??1),rx:b.rx+sw(t,2.4,1,i)+(m.rx||0),ry:b.ry+sw(t,3,.8,i*2)+(m.ry||0),rz:b.rz+sw(t,1.6,.7,i)+(m.rz||0)});});
const TAGS0=(t,o={})=>TG('Хуулах',206,1392,56,'o',t,0,{st0:1,ph:1,...o})+TG(ARR+'Буулгах',874,1486,50,'d',t,0,{st0:1,ph:2.2,...o})+TD('3 ТОВЧ','өдөр бүр дардаг',540,1622,50,t,0,{st0:1,ph:3.1,...o});
const tc=W('hook','си')+.02,tv=W('hook','ви')+.02,ts=W('hook','буулгах')+.02;
// "Ctrl + " stays, the last letter changes
const CTRL=(t,a,b,at)=>{const M=HL('Ctrl + C').L.length-1;return BIG('Ctrl + '+a,540,YH,FC,{f:i=>i<M?{}:SINK(t,at,0)(0)})+(t>at+.06?BIG('Ctrl + '+b,540+(HL('Ctrl + '+b).w-HL('Ctrl + '+a).w)*FC/2,YH,FC,{f:i=>i<M?{o:0}:DROP(t,at+.08,0)(0)}):'');};
// a picture laid on four points
const HOMO=(w,h,q)=>{const A=[],B=[];[[0,0],[w,0],[w,h],[0,h]].forEach(([x,y],i)=>{const [X,Y]=q[i];A.push([x,y,1,0,0,0,-x*X,-y*X]);B.push(X);A.push([0,0,0,x,y,1,-x*Y,-y*Y]);B.push(Y);});for(let i=0;i<8;i++){let p=i;for(let r=i;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[B[i],B[p]]=[B[p],B[i]];for(let r=0;r<8;r++)if(r!==i){const f=A[r][i]/A[i][i];for(let c=i;c<8;c++)A[r][c]-=f*A[i][c];B[r]-=f*B[i];}}const m=B.map((b,i)=>b/A[i][i]);return `matrix3d(${[m[0],m[3],0,m[6],m[1],m[4],0,m[7],0,0,1,0,m[2],m[5],0,1].map(v=>v.toFixed(7)).join(',')})`;};
// the screen of the Alto: a line is marked, copied and put in again and again
const PASTE=[.62,.86,1.1];
const SCREEN=t=>{const sel=clamp((t-.06)/.34),row=(y,o,hot)=>`<div class="a" style="left:26px;top:${y}px;font-family:'Old Standard';font-weight:700;font-size:47px;line-height:1.02;letter-spacing:0;color:${hot>.5?'#F6FFF4':'#0c1a12'};opacity:${f3(o)};padding:3px 8px 7px;background:linear-gradient(90deg,#0c1a12 ${f1(hot*100)}%,transparent ${f1(hot*100)}%);white-space:nowrap">Өдөр бүр</div>`;
 return `<div class="a" style="inset:0;background:radial-gradient(120% 100% at 50% 40%,#EAF7E6,#C2DCC2 70%,#8DAA90);overflow:hidden">${row(24,1,t<.5?sel:sel*(1-clamp((t-.5)/.08)))}${PASTE.map((a,i)=>t>a?row(24+(i+1)*78,1,1-clamp((t-a-.1)/.16)):'').join('')}<div class="a" style="left:36px;top:${344}px;width:22px;height:5px;background:#0c1a12;opacity:${Math.floor(t*3)%2?1:.1}"></div><div class="a" style="inset:0;background:repeating-linear-gradient(180deg,rgba(10,40,20,.10) 0 2px,transparent 2px 5px)"></div><div class="a" style="inset:0;background:linear-gradient(115deg,rgba(255,255,255,.35),transparent 34%);"></div></div>`;};
const ALTO=(t,x,y,w,sc=1)=>{const k=w/1410,qd=[[437,312],[1156,368],[1040,1134],[427,1094]].map(p=>[p[0]*k,p[1]*k]);return THING('alto-cut.webp',x,y,w,1730/1410,{tf:`scale(${f3(sc)}) rotate(${f3(sw(t,.5,.8)-1)}deg)`,to:'52% 42%',sh:.8,over:`<div class="a" style="left:0;top:0;width:300px;height:360px;transform-origin:0 0;transform:${HOMO(300,360,qd)};border-radius:16px;overflow:hidden">${SCREEN(t)}</div>`});};
// ---------- times ----------
const tn=W('s1','мянга')-.1,tx=W('s1','Зерокс')-.06,t2=W('s1','хамтрагчтайгаа')-W('s1','Ларри');
const cp=W('s2','копи')-.06,ch=W('s2','хуулах')-.04,ce=W('s2','эхний');
const xh=w1('s2','хайч','Икс'),xs=w1('s2','шиг','Икс'),xt=w1('s2','таслах','Икс')-.12,CUT=[xt+.12,xt+.92];
const vo=W('s3','оруул')-.04,vm=W('s3','засварын'),kz=w1('s3','зүүн','Гурвуулаа'),kd=w1('s3','доод','Гурвуулаа'),ku=w1('s3','буланд','Гурвуулаа'),ks=w1('s3','зэрэгцэнэ','Гурвуулаа');
const hl=W('s4','зүүн'),hp=W('s4','дарж'),hr=W('s4','баруун'),hm=W('s4','хулганаа'),hb=W('s4','барина'),tap=W('cta','дагаарай')+.14;
// the keyboard; cam = place of the lower left corner on the stage
const KB=(G,t,o)=>{const m=G.put('kb',{x:o.x,y:o.y,z:o.z||0,s:o.s,rx:o.rx,ry:o.ry,rz:o.rz}),k=m.userData.k;Object.entries(k).forEach(([n,q])=>{q.position.y=((o.up||{})[n]||0)-((o.dn||{})[n]||0)*20;q.position.x=q.userData.x0??(q.userData.x0=q.position.x);});return m;};
// place the keyboard so that the point (px,pz) of its plane (in keys units) lies at (X,Y) on the stage
const KBAT=(G,t,X,Y,px,pz,o)=>{const T=G.T,D=Math.PI/180,v=new T.Vector3(px*o.s,0,pz*o.s).applyEuler(new T.Euler(o.rx*D,o.ry*D,-o.rz*D,'YXZ'));return KB(G,t,{...o,x:X-v.x,y:Y+v.y,z:-v.z});};
return [
// ---------- cover: complete at t = 0 ----------
{k:'hook',nocap:true,x:'zoom',xd:.26,keys:[tc,tv],pop:[tc+.03,tv+.03],fast:[[tc-.05,tc+.3],[ts-.05,ts+.5],[tv-.05,tv+.3]],l:t=>RAY(930,560+sw(t,14),900,16,-24+sw(t,2),.5),
 c:(t,d)=>TX(Q0,540,YS,58,'sm')+CTRL(t,'C','V',ts)+GLS(G=>KEYS(G,t,{p:{C:PR(t,tc),V:PR(t,tv)}}),SH)+RING(330,1060,t-tc-.05,420)+RING(752,1240,t-tv-.05,380)+TAGS0(t)},
// ---------- every day: the headline itself is pasted again and again ----------
{k:'hook',w:'Өдөр',off:-.06,x:'up',xd:.26,L:{x:.05,y:-.03,k:1},keys:[.16,.32,.48,.64],pop:[.18,.34,.5,.66],fast:[[0,.9]],l:t=>blob(540,1200,1100,900,'#F9572F',.7),
 c:(t,d)=>{const fs=FITW('Өдөр бүр',960),n=[0,.16,.32,.48,.64];return n.map((a,i)=>t<a?'':`<div class="a" style="inset:0;opacity:${f3([1,.62,.4,.25,.14][i])}">${BIG('Өдөр бүр',540,430+i*fs*.88-(1-spr(t-a,.6,12))*fs*.88*(i?1:-.6),fs,i?{}:{f:RISE(t,0,.02)})}</div>`).reverse().join('')+GLS(G=>{const k=spr(t+.02,.7,9),p=n.slice(1).reduce((s,a)=>s+PR(t,a,.17),0);G.put('kVo',{x:540,y:lerp(2100,1235,k)+30*p,z:120-70*p,s:3.5*(1-.05*p),rx:54,ry:sw(t,6,2),rz:-5});},SH);}},
// ---------- why these three out of 26 ----------
{k:'hook',w:'энэ',off:-.06,x:'zoom',xd:.28,L:{x:-.04,y:.03,k:1.04},hit:[W('hook','яагаад')-W('hook','энэ')+.05],pop:[W('hook','сонгосон')-W('hook','энэ')],fast:[[0,.6]],l:t=>RAY(180,1240,1100,18,-24,.5)+RAYS(540,1100,t,.7*eo((t-.6)/.4),6),
 c:(t,d)=>{const ty=W('hook','яагаад')-W('hook','энэ'),q=t-ty+.02;return SMALL('26 үсгээс',540,YS,58,t,.06)+BIG('Яагаад?',540,YH,FITW('Яагаад?',960),{f:RISE(t,ty-.08,.035)})
  +GLS(G=>{'QWERTYUIOPASDFGHJKLZBNM'.split('').forEach((c,i)=>{const col=i%5,row=Math.floor(i/5),x=120+col*210+(row%2?40:-10)+sw(t,12,1.1,i),y=800+row*160+sw(t,14,1.3,i*1.7),a=t-i*.018,k=spr(a,.65,8),dm=eo(q/.4);G.put('l'+c,{x:lerp(540,x,k)+(x-540)*.16*dm,y:lerp(1100,y,k)+(y-1100)*.12*dm,z:lerp(-900,-160,k)-320*dm,s:1.25*k,rx:50+sw(t,12,.9,i),ry:sw(t,20,.8,i*2.1),rz:sw(t,14,.7,i*1.3)});});
   [['kC','C',250],['kXo','X',540],['kVo','V',830]].forEach(([n,c,x],i)=>{const k=spr(q-i*.10,.6,8);if(k<=0)return;G.put(n,{x:lerp(540,x,k)+sw(t,6,1,i),y:lerp(1100,[1130,1060,1130][i],k)+sw(t,12,1.3,i*2),z:lerp(-600,260,k),s:2.42*k,rx:54+sw(t,4,1.2,i),ry:(1-k)*200+sw(t,8,1,i),rz:[-7,0,7][i]});});},SH)+TD('3','сонгосон',540,1392,50,t,W('hook','сонгосон')-W('hook','энэ'),{ph:1});}},
// ---------- the old computer: first its screen, then the whole machine ----------
{k:'s1',off:-.05,x:'left',xd:.28,L:{x:.05,y:.02,k:1},keys:PASTE.map(a=>a+.02),pop:[tn+.3,tx+.1],fast:[[tn-.25,tn+.6]],l:t=>RAY(930,560,900,16,-24,.5)+blob(560,1050,1000,1000,'#F9572F',.6),
 c:(t,d)=>{const z=eio((t-tn+.3)/.75),b=t>tx;return (t<tn+.2?`<div style="opacity:${f3(1-clamp((t-tn+.25)/.2))}">${SMALL('Хуулж буулгах арга',540,YS,58,t,.04)}</div>`:'')+(t>tn-.05&&t<tx+.4?`<div style="opacity:${f3(1-clamp((t-tx)/.15))}">${SMALL('Анх зохиосон нь',540,YS,58,t,tn)}</div>`+BIG('1970-аад',540,YH,FITW('1970-аад',960),{f:b?SINK(t,tx,.012):RISE(t,tn+.05,.03)}):'')+(b?SMALL('Америкийн компани',540,YS,58,t,tx+.05)+BIG('Xerox',540,YH-8,FITW('Xerox',900,330),{f:RISE(t,tx+.08,.035)}):'')
  +`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(180deg,#000 1290px,transparent 1436px);mask-image:linear-gradient(180deg,#000 1290px,transparent 1436px)">${ALTO(t,lerp(520,556,z),lerp(700,690,z)+sw(t,4,1.1),lerp(640,640,z),lerp(2.15,1,z)*spr(t+.05,.8,9)*(1+.012*t))}</div>`+TG(ARR+'Xerox Alto',852,1300,48,'d',t,tn+.85,{ph:2});}},
// ---------- the engineer ----------
{k:'s1',w:'Ларри',off:-.06,x:'up',xd:.28,L:{x:-.04,y:.04,k:1},pop:[.4,t2],l:t=>blob(560,900,1050,1050,'#F9572F',.9)+blob(560,860,640,640,'#FF9B77',.7)+[0,1,2,3].map(i=>RAY(150+i*20,680+i*120,1100,14+i*3,-16+i*9+sw(t,3,.7,i)+t*1.6,.4*eo((t-i*.05)/.5))).join(''),
 c:(t,d)=>{const k=spr(t-.05,.72,8);return SMALL('Инженер Ларри',540,YS,58,t,.03)+BIG('Теслер',540,YH-10,FITW('Теслер',930),{f:RISE(t,.08,.035)})+`<div class="a" style="inset:0;transform:translateY(${f1(lerp(900,0,k)+sw(t,5,1.1))}px)">${OVAL('tesler.jpg',540,1072,560,700,{at:'52% 40%',ring:.5,ptf:`scale(${f3(1.04+.03*t/d)})`})}</div>`+TG('1945–2020',240,960,44,'d',t,.4,{ph:1})+TG('+ Тим Мотт',800,1310,52,'o',t,t2,{ph:2});}},
// ---------- C = Copy: the page doubles ----------
{k:'s2',off:-.05,x:'left',xd:.26,L:{x:.04,y:.02,k:1},keys:[.08,ch],pop:[ch+.05,ce],fast:[[ch-.05,ch+.5]],l:t=>RAY(900,560,1000,16,-24,.45)+blob(540,1080,1000,900,'#F9572F',.6),
 c:(t,d)=>{const fs=FITW('Copy',900,370),e=spr(t-ce+.03,.55,9),dm=1-.68*clamp((t-ce+.05)/.25),h=t-ch;return SMALL('Си нь',540,YS,58,t,.03)+BIG('Copy',540,YH-14,fs,{f:i=>i?{o:0}:{...RISE(t,.02,0)(0),s:1+.12*e},lc:OR})+BIG('Copy',540,YH-14,fs,{f:i=>{const r=RISE(t,cp,.05)(i);return i?{...r,o:r.o*dm}:{o:0};}})
  +GLS(G=>{const k=spr(t-.16,.72,7),c=spr(h,.62,7.5);['docA','docB'].forEach((n,i)=>{if(i&&h<=0)return;const s=i?1:-1,o=G.put(n,{x:540+s*lerp(0,215,c),y:lerp(2000,1106,k)+sw(t,8,1.2,i),z:i?30:0,s:.86+.02*t/d,rx:-10+sw(t,3,1,i),ry:lerp(-14,s*-14,c)+sw(t,4,.9,i),rz:lerp(-4,s*5,c)});o.userData.bend((u,v)=>[0,0,24*Math.sin(u*3.2+t*2+i)+(i?90*bump(t,ch,.6)*Math.sin(u*3.1):0)]);});
   const p=PR(t,.06)+PR(t,ch-.05),kk=spr(t+.02,.7,9);G.put('kC',{x:540,y:lerp(1900,1330,kk)+24*p,z:260-60*p,s:1.95*(1-.05*p),rx:54,ry:sw(t,6,1.4),rz:-5});},SH)+TG('Хуулах',850,1330,54,'o',t,ch+.05,{ph:1});}},
// ---------- X = scissors, and they cut the word ----------
{k:'s2',w:'Икс',off:-.06,x:'up',xd:.28,L:{x:-.05,y:.03,k:1.02},keys:[.06],clank:[xh+.12,xs+.1,CUT[0]+.05,CUT[0]+.32,CUT[0]+.6],hit:[CUT[1]],fast:[[xh-.2,xh+.6],[xt-.1,CUT[1]+.6]],l:t=>RAY(930,560,900,16,-24,.5)+blob(540,1080,1000,900,'#F9572F',.6),
 c:(t,d)=>{const fs=FITW('Таслах',960),cy=YH+.50*fs,b=t>xt,z=t-xt,p=clamp((t-CUT[0])/(CUT[1]-CUT[0])),xx=lerp(20,1120,p),op=p>=1?1+.7*eo((t-CUT[1])/.5):p>0?.5+.5*p:0,A=2.4*op,wd=BIG('Таслах',540,YH,fs,{f:RISE(t,xt-.1,.02)}),dr=p>=1?eo((t-CUT[1])/.6)*22:0;
  const clip=(x0,x1,y0,y1,tf='')=>`<div class="a" style="left:0;top:0;width:1080px;height:1920px;${tf}"><div class="a" style="left:0;top:0;width:1080px;height:1920px;clip-path:polygon(${f1(x0)}px ${f1(y0)}px,${f1(x1)}px ${f1(y0)}px,${f1(x1)}px ${f1(y1)}px,${f1(x0)}px ${f1(y1)}px)">${wd}</div></div>`;
  const m=clamp((t-xh+.22)/.26);
  return SMALL('Икс нь',540,YS,58,t,.03)+(t<xt+.3?BIG('Хайч',540,YH-8,FITW('Хайч',900,330),{f:b?SINK(t,xt-.02,.012):RISE(t,xh-.08,.04)}):'')
  +(b?(p<=0?wd:clip(-99,xx,0,cy,`transform-origin:${f1(xx)}px ${f1(cy)}px;transform:translateY(${f1(-dr)}px) rotate(${f3(A)}deg);`)+clip(-99,xx,cy,1920,`transform-origin:${f1(xx)}px ${f1(cy)}px;transform:translateY(${f1(dr)}px) rotate(${f3(-A)}deg);`)+(xx<1080?clip(xx,1180,0,1920):'')):'')
  +(m<1?`<div style="opacity:${f3(1-m)}">${GLS(G=>{const k=spr(t+.02,.66,9),q=PR(t,.05);G.put('kXo',{x:540,y:lerp(1900,1090,k)+26*q,z:100-60*q,s:4.3*(1-.05*q)*(1+.25*m),rx:56+30*m,ry:sw(t,8,1.4),rz:-6+6*m});},SH)}</div>`:'')
  +(m>0?`<div style="opacity:${f3(m)}">${GLS(G=>{const k=eio((t-xt+.12)/.32),sn=(at)=>PR(t,at,.3),an=t<xt?34-30*(sn(xh+.02)+sn(xs)):lerp(34,17+13*Math.cos((t-CUT[0])*Math.PI*2/.27),clamp((t-xt)/.2)),X=t<xt+.0?540:0,px=p>=1?lerp(1120-400,1700,ei((t-CUT[1])/.4)):xx-400,o=G.put('sci',{x:lerp(540,px,k),y:lerp(1090+sw(t,8,1.4),cy+(p>0?sw(t,5,22):0),k),z:lerp(120,220,k),s:lerp(1.02*(.7+.3*spr(t-xh+.22,.55,10)),.86,k),rx:lerp(sw(t,6,1.3),0,k),ry:lerp(sw(t,14,1.1),0,k),rz:lerp(0,90,k)});o.userData.a.rotation.z=-an*Math.PI/180*.9;o.userData.b.rotation.z=an*Math.PI/180*.9;},SH)}</div>`:'')+(b?TG('X = хайч',540,1130,64,'o',t,CUT[1]+.05,{ph:1}):'');}},
// ---------- V = the mark "insert here" ----------
{k:'s3',off:-.05,x:'left',xd:.26,L:{x:.05,y:-.02,k:1.02},hit:[W('s3','энд')-.06],pop:[vo+.05,vm],fast:[[.2,.9],[vo,vo+.5]],l:t=>RAY(900,560,1000,16,-24,.45)+blob(540,900,900,800,'#F9572F',.7),
 c:(t,d)=>{const at=W('s3','энд')-.06,q=t-at,g=q>0?spr(q,.55,9):0,n=spr(t-vo,.6,9),fs=116,w0=.55*n,k=spr(t-.02,.75,8),fall=eio(clamp((t-.05)/(at-.05))),up=eio((t-vo-.02)/.45);
  return SMALL('V нь «энд»',540,YS,58,t,.03)+BIG('Оруул',540,YH,FITW('Оруул',930),{f:RISE(t,vo-.16,.035)})
  +`<div class="a n" style="left:540px;top:${f1(lerp(1900,1180,k)+16*bump(t,at,.3))}px;transform:translateX(-50%) rotate(${f3(-2+sw(t,.6,1.2))}deg);font-family:'Old Standard';font-weight:700;font-size:${fs}px;letter-spacing:-.01em;line-height:1;color:#2B1712;padding:.42em .5em .52em;border-radius:18px;background:linear-gradient(180deg,#FFFDF8,#F1DFCB);box-shadow:0 34px 60px rgba(20,4,8,.55)">Нэг<span style="display:inline-block;text-align:center;width:${f3(.26+.5*g*(1-n)+2.62*n)}em;color:#E8421F;height:1em;vertical-align:baseline;position:relative"><span style="position:absolute;left:50%;top:0;white-space:nowrap;transform:translateX(-50%) translateY(${f1((1-n)*-150)}px);opacity:${f3(clamp((t-vo)/.12))}">шинэ</span></span>мэдлэг</div>`
  +GLS(G=>{const x=lerp(446,lerp(446,452,g),1);G.put('vv',{x:x+sw(t,5,1.2)*up,y:lerp(lerp(-300,1050,fall),935,up)-26*bump(t,at,.3)+sw(t,9,1.4)*up,z:160,s:lerp(.42,.40,up),rx:4,ry:lerp(-180,0,fall)+sw(t,14,1.2)*up,rz:0});},SH)+TG('засварын тэмдэг',770,1000,48,'d',t,vm,{ph:1});}},
// ---------- three neighbours in one corner ----------
{k:'s3',w:'Гурвуулаа',off:-.06,x:'none',L:{x:-.05,y:.04,k:1},keys:[kz,kd,ku],pop:[ks],fast:[[0,1.2]],l:t=>RAY(180,1240,1100,18,-24,.5)+blob(400,1100,1000,900,'#F9572F',.7),
 c:(t,d)=>SMALL('Гурвуулаа гарын',540,YS,58,t,.05)+BIG('Нэг буланд',540,YH,FITW('Нэг буланд',960),{f:RISE(t,.3,.025)})
  +GLS(G=>{const k=spr(t-.02,.8,7),z=eio((t-.35)/.95),u=(a,n)=>26*spr(t-a,.5,10);KBAT(G,t,lerp(540,430,z),lerp(2000,lerp(1080,1130,z),k)+sw(t,6,1.1),lerp(0,-430,z),lerp(0,90,z),{s:lerp(.62,1.62,z),rx:lerp(58,50,z),ry:lerp(-24,-14,z)+sw(t,2,.8),rz:lerp(-6,-7,z),up:{X:u(kz),C:u(kd),V:u(ku)}});},SH)
  +(t>ks?`<div style="opacity:1">${TD('X · C · V','зэрэгцээ',540,1392,50,t,ks,{ph:1})}</div>`:'')},
// ---------- two hands ----------
{k:'s4',off:-.05,x:'down',xd:.3,L:{x:.05,y:.02,k:1},keys:[hp,hp+.22,hm+.1,hb+.12],pop:[hp+.05,hm],fast:[[hr-.1,hr+.7]],l:t=>RAY(900,560,1000,16,-24,.45)+blob(lerp(320,760,eio((t-hr)/.5)),1100,1000,900,'#F9572F',.7),
 c:(t,d)=>{const b=t>hr-.06,z=eio((t-hr+.1)/.7),mk=spr(t-hr+.05,.75,7);return SMALL(b?'Хулгана барих нь':'Товч дарах нь',540,YS,58,b?t-hr+.06:t,.05)+(t<hr+.3?BIG('Зүүн гар',540,YH,FITW('Зүүн гар',960),{f:b?SINK(t,hr-.06,.012):RISE(t,hl-.16,.03)}):'')+(b?BIG('Баруун гар',540,YH,FITW('Баруун гар',960),{f:RISE(t,hr,.025)}):'')
  +GLS(G=>{const p={Ctrl:clamp((t-hp+.06)/.08)*(1-clamp((t-hp-.6)/.12)),C:PR(t,hp+.18,.3)};KBAT(G,t,lerp(430,190,z),1130+sw(t+2,6,1.1),lerp(-430,-520,z),90,{s:lerp(1.62,1.22,z),rx:50,ry:-14+sw(t+2,2,.8)+lerp(0,-4,z),rz:-7,up:{X:26,C:26*(1-p.C),V:26},dn:p});},SH)+(mk>0?GLS(G=>{G.put('mouse',{x:lerp(1500,812,mk)+34*Math.sin((t-hr)*2.4)*clamp((t-hr-.5)*2),y:1130+26*Math.sin((t-hr)*3.1)*clamp((t-hr-.5)*2),z:200,s:2.2*(1-.03*(PR(t,hm+.08)+PR(t,hb+.1))),rx:52,ry:lerp(-60,-14,mk)+sw(t,4,1.3),rz:8});},SH):'')+(t<hr+.2?`<div style="opacity:${f3(1-clamp((t-hr)/.15))}">${TG('Ctrl + C',300,1392,56,'o',t,hp+.05,{ph:1})}</div>`:'')+(b?RING(790,1040,t-hm-.12,260)+RING(790,1040,t-hb-.14,260):'');}},
// ---------- follow ----------
{k:'cta',off:-.05,cta:true,nocap:true,L:{x:0,y:0,k:1},fast:[[0,.8],[3.1,3.75]],keys:[.8,1.05,1.3],pop:[.95],l:(t,d)=>RAY(930,560,900,16,-24,.5),
 c:(t,d)=>{const out=t>d-.8,on=t>tap,pr=bump(t,tap-.1,.26),m={};['C','X','V'].forEach((c,i)=>{const k=spr(t-.04-i*.09,.68,6.8);m[c]={y:(1-k)*-1500,ry:(1-k)*(i%2?160:-160),rz:(1-k)*30};});
  return (out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.2))}">`:'')+SMALL('Өдөр бүр нэг шинэ нууц',540,YS,58,t,.05)+(out?'</div>'+`<div style="opacity:${f3(clamp((t-d+.6)/.25))}">${TX(Q0,540,YS,58,'sm')}</div>`:'')
  +(t<d-.2?BIG('Дагаарай',540,YH,FITW('Дагаарай',960),{f:out?SINK(t,d-.8,.02):RISE(t,.08,.03)}):'')+(out?BIG('Ctrl + C',540,YH,FC,{f:RISE(t,d-.6,.018)}):'')+GLS(G=>KEYS(G,t-d,{m,p:{C:PR(t,.8),X:PR(t,1.05),V:PR(t,1.3)}}),SH)
  +(out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.15))}">`:'')+TG(on?'Дагалаа <svg width=".8em" height=".8em" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5.5 5.5L20 7"/></svg>':'+ Дагах',540,1610,68,on?'d':'o',t,.95,{ph:1,r:0,css:`scale:${f3(1-.1*pr)};`})+(out?'</div>':'')+(on?RING(540,1610,t-tap,300):'')
  +(t>d-.6?TG('Хуулах',206,1392,56,'o',t,d-.6,{ph:1})+TG(ARR+'Буулгах',874,1486,50,'d',t,d-.56,{ph:2.2})+TD('3 ТОВЧ','өдөр бүр дардаг',540,1622,50,t,d-.52,{ph:3.1}):'');}},
];};
