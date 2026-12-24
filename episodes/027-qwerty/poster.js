// 027 QWERTY: beats of the orange poster film (design v8)
window.EP=()=>{
const YS=420,YH=512,MA=1.0892;   // small line, headline, height/width of the typewriter picture
const MACH=(x,y,w,o)=>THING('machine.webp',x,y,w,MA,o);
const sw=(t,a=.7,f=.8,p=0)=>Math.sin(t*f+p)*a;
// ---------- cover ----------
const COVER={x:548,y:690,w:800};
const TAGS0=(t,o={})=>TG('1873 он',190,966,54,'o',t,0,{st0:1,ph:1,...o})+TG(ARR+'Анхны арилжааны<br>бичгийн машин',800,1190,43,'d',t,0,{st0:1,ph:2.2,...o})+TD('150 ЖИЛ','хэвээрээ',540,1604,52,t,0,{st0:1,ph:3.1,...o});
const TICK=(t,at,st)=>i=>{const q=(t-at-i*st)/.24;return q<=0||q>=1?{}:{y:.17*Math.sin(Math.PI*Math.pow(q,.6)),s:1-.05*Math.sin(Math.PI*q)};};
const QLINE=hl=>`Гарын үсгүүд яагаад <span style="color:color-mix(in srgb,#FF7E4F ${f1(hl*100)}%,#FFE2D2);font-weight:${hl>.5?800:600}">ABC</span> биш вэ?`;
const ha=W('hook','цагаан')-.05,hb=W('hook','байдаггүй')-.02;
// ---------- 150 ----------
const N150={fs:560,y:586},M150=HL('150');
const zx=540-M150.w*N150.fs/2+(M150.L[2].x+M150.L[2].w/2)*N150.fs,zy=N150.y+.49*N150.fs;   // centre of the zero
const DIG=t=>{let h='';[1,5,0].forEach((d,i)=>{const l=M150.L[i],end=d+10*(i+1),p=1-Math.pow(1-clamp((t-.05-i*.10)/1.35),3.4),v=end*p,c=Math.floor(v+1e-4),fr=clamp(v-c),sp=Math.min(1,(1-p)*2.2),q=n=>{const g=String(((n%10)+10)%10);return [g,(l.w-HL(g).w)/2];};
  const [a,ax]=q(c),[b,bx]=q(c+1),fs=N150.fs;h+=`<div class="a" style="left:${f1(l.x*fs-40)}px;top:0;width:${f1(l.w*fs+80)}px;height:${f1(fs*1.02)}px;overflow:hidden;${p<1?'-webkit-mask-image:linear-gradient(180deg,transparent 2%,#000 16%,#000 84%,transparent 98%);':''}">`+LTR(a,40+ax*fs,fs,{y:-fr*.96,b:.012*sp})+(fr>.002?LTR(b,40+bx*fs,fs,{y:.96-fr*.96,b:.012*sp}):'')+'</div>';});
  return `<div class="a" style="left:${f1(540-M150.w*N150.fs/2)}px;top:${N150.y}px;width:${f1(M150.w*N150.fs)}px;height:${N150.fs}px">${h}</div>`;};
const CARD150=(t,late)=>SMALL('Хариулт нь',540,482,76,t,.0)+`<div class="a" style="inset:0;transform:scale(${f3(lerp(.86,1,spr(t,.7,9))*(1+.02*clamp(t/2)))});transform-origin:540px 860px">${DIG(t)}</div>`+SMALL('жилийн өмнө',540,1100,110,t,late,'color:#FFF6F0;font-weight:700;');
const tY=W('s1','жилийн')-.08;
// ---------- type bars: steel arms with a type block on the end (letters are mirrored, as on real type) ----------
const STEEL=`<defs><linearGradient id="bar" x1="0" x2="1"><stop offset="0" stop-color="#241815"/><stop offset=".2" stop-color="#7d6b61"/><stop offset=".4" stop-color="#FFF4EA"/><stop offset=".55" stop-color="#b5a295"/><stop offset=".8" stop-color="#5b4a43"/><stop offset="1" stop-color="#1d1210"/></linearGradient>
 <linearGradient id="slug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFAF3"/><stop offset=".3" stop-color="#C9B8AB"/><stop offset=".62" stop-color="#64544c"/><stop offset=".82" stop-color="#9f8d82"/><stop offset="1" stop-color="#F0DFD0"/></linearGradient>
 <linearGradient id="slug2" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#7f6e64"/><stop offset=".3" stop-color="#b9a799"/><stop offset=".5" stop-color="#efe1d4"/><stop offset=".68" stop-color="#a49185"/><stop offset="1" stop-color="#5d4d45"/></linearGradient>
 <linearGradient id="let" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#EBDCCF"/><stop offset="1" stop-color="#AE9B8E"/></linearGradient>
 <linearGradient id="barD" x1="0" x2="1"><stop offset="0" stop-color="#1c0f10"/><stop offset=".4" stop-color="#8e6457"/><stop offset="1" stop-color="#1c0f10"/></linearGradient><linearGradient id="slugD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c08e7c"/><stop offset=".45" stop-color="#6b463d"/><stop offset="1" stop-color="#3a2220"/></linearGradient></defs>`;
const ARM=(px,py,L,deg,ch,o={})=>`<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f3(deg)}) scale(${f3(o.s??1)})"><path d="M-19 0L-12 ${-L+120}H12L19 0Z" fill="url(#bar)"/><rect x="-22" y="${-L+92}" width="44" height="74" rx="9" fill="url(#bar)"/>
  <g transform="translate(0 ${-L})"><rect x="-78" y="-70" width="156" height="206" rx="20" fill="#120808"/><rect x="-78" y="-82" width="156" height="206" rx="20" fill="url(#slug)"/><rect x="-62" y="-66" width="124" height="174" rx="13" fill="url(#slug2)"/><path d="M-62 -40L62 -66V-20L-62 30Z" fill="#fff" opacity=".16"/>
  <g font-family="'Inter Display',Inter,sans-serif" font-weight="800" font-size="156" text-anchor="middle" transform="scale(-1 1)"><text x="5" y="82" fill="#0e0605" opacity=".85">${ch}</text><text x="0" y="75" fill="#4a3932">${ch}</text><text x="-3" y="71" fill="url(#let)">${ch}</text></g></g></g>`;
// the other arms resting in the basket
const FAN=(a,dy=0,jit=0)=>a<=0?'':`<g opacity="${f3(clamp(a*1.6))}">`+Array.from({length:13},(_,i)=>{const k=eo(clamp(a*1.5-Math.abs(i-6)*.05)),g=(i-6)*12.6;return `<g transform="translate(540 ${f1(1696+dy)}) rotate(${f1(g*k+(jit?jit*Math.sin(i*2.3):0))})"><rect x="-7" y="-800" width="14" height="700" rx="5" fill="url(#barD)"/><rect x="-31" y="-862" width="62" height="96" rx="9" fill="#120808"/><rect x="-31" y="-868" width="62" height="96" rx="9" fill="url(#slugD)"/><text transform="scale(-1 1)" x="0" y="-798" text-anchor="middle" font-family="'Inter Display',Inter,sans-serif" font-weight="800" font-size="62" fill="#e0b3a0" opacity=".75">${'BCDEFGHKLMPRS'[i]}</text></g>`;}).join('')+'</g>';
const ARMS=(l,r,o={})=>`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(180deg,#000 1290px,transparent 1440px)"><svg class="a" width="1080" height="1920" viewBox="0 0 1080 1920" style="left:0;top:0;overflow:visible">${STEEL}<g style="filter:drop-shadow(0 18px 22px rgba(20,4,8,.5))">${FAN(o.fan??1,o.fy||0,o.jit||0)}</g><g style="filter:drop-shadow(0 30px 30px rgba(20,4,8,.65)) drop-shadow(-2px 0 0 rgba(255,150,110,.45))">${ARM(-60+(o.lx||0),1552+(o.ly||0),880,l,'A')}${ARM(1140+(o.rx||0),1552+(o.ry||0),880,r,'N')}</g></svg></div>`;
const HL_=36.2,HR=-34.2;   // the angles at which the two arms meet
const tj=W('s1','гацдаг')-W('s1','хоорондоо')+.14;
const RATTLE=(t,at,a=1)=>i=>{const q=t-at;if(q<=0)return {};const e=Math.exp(-7*q);return {r:a*((rnd(i,5)-.5)*13*(1-Math.exp(-18*q))+e*Math.sin(q*70+i*2)*7),y:a*((rnd(i,6)-.5)*.10*(1-Math.exp(-18*q))+e*Math.cos(q*64+i)*.05)};};
// ---------- two keys that belong together ----------
const ts=W('s2','холдуулж')-W('s2','ойр')-.02,PRESS=[.34,.5,.92,1.08,1.5,1.66,2.08,2.24],KB={x:540,y:1010,s:100};
const prs=(t,at)=>{const q=t-at;return q<=0||q>.2?0:Math.sin(Math.PI*Math.min(1,q/.2));};
const kpos=(c,b=KB)=>{const p=KP(c);return {x:b.x+p.x*b.s,y:b.y+p.y*b.s*1.06};};
// ---------- phone ----------
const PKEY=(c,w,l,h=84)=>`<div style="width:${w}px;height:${h}px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:600;letter-spacing:0;color:#fff;background:${l>0?`color-mix(in srgb,#F9572F ${f1(l*100)}%,#5a4146)`:'#5a4146'};box-shadow:0 3px 0 rgba(0,0,0,.35)${l>.3?`,0 0 ${f1(34*l)}px rgba(255,120,70,.8)`:''}">${c}</div>`;
const PHONE=(t,lit)=>`<div class="a" style="inset:0;border-radius:92px;background:linear-gradient(135deg,#8d7468,#2c1c20 30%,#160c10 70%,#7a5c50);box-shadow:0 60px 90px rgba(20,4,8,.7),inset 0 0 0 3px rgba(255,220,200,.35)"><div class="a" style="inset:16px;border-radius:78px;overflow:hidden;background:linear-gradient(180deg,#2b1820,#1d1015)">
  <div class="a" style="left:50%;top:26px;width:190px;height:52px;margin-left:-95px;border-radius:30px;background:#0b0608"></div>
  <div class="a" style="left:44px;top:430px;padding:26px 40px;border-radius:44px 44px 44px 12px;background:#4a3339;font-size:46px;font-weight:600">Гар чинь ямар вэ?</div>
  <div class="a" style="right:44px;top:560px;padding:26px 44px;border-radius:44px 44px 12px 44px;background:linear-gradient(180deg,#FF7650,#E4482A);font-size:52px;font-weight:700;letter-spacing:0">${'QWERTY'.slice(0,Math.max(0,Math.min(6,Math.floor((t-.35)/.09))))||'&nbsp;'}</div>
  <div class="a" style="left:0;right:0;bottom:0;height:480px;background:#33202a;padding:24px 14px 0;display:flex;flex-direction:column;gap:18px;align-items:center">${ROWS.map((r,j)=>`<div style="display:flex;gap:9px">${j==2?PKEY('⇧',74,0):''}${r.split('').map((c,i)=>PKEY(c,59,j==0&&i<6?clamp(lit*7-i):0)).join('')}${j==2?PKEY('⌫',74,0):''}</div>`).join('')}<div style="display:flex;gap:9px">${PKEY('123',120,0)}${PKEY('',380,0)}${PKEY('↵',130,0)}</div></div></div></div>`;
// a device rides in from the right and out to the left
const RIDE=(t,a,e)=>{const i=spr(t-a,.78,8.5),o=e==null?0:ei((t-e)/.34);return {x:lerp(1150,0,i)-1250*o,r:lerp(16,0,i)-12*o,on:t>a&&(e==null||t<e+.36)};};
// ---------- the secret word ----------
const WORD='TYPEWRITER',wa=W('s4','бичгийн')-W('s4','англиар')+.08,wb=W('s4','үсгээр')-W('s4','англиар')+.3,wz=W('s4','болно')-W('s4','англиар')+.08,wt=i=>lerp(wa,wb,i/9);
// ---------- closing ----------
const tap=W('cta','дагаарай')+.16,PAPER='@mongolmag';
return [
// ---------- cover: complete at t = 0 ----------
{k:'hook',nocap:true,x:'zoom',xd:.26,hit:[hb+.1],keys:[0,1,2,3,4,5].map(i=>.16+i*.11).concat([0,1,2,3,4,5].map(i=>ha+.08+i*.05)).concat([0,1,2,3,4,5].map(i=>hb+.1+i*.045)),fast:[[.1,.95],[ha-.05,ha+.8],[hb-.05,hb+1]],
 l:t=>RAY(930,560+sw(t,14),900,16,-24+sw(t,2),.5),
 c:(t,d)=>{const hl=clamp((t-ha)/.2)*(1-clamp((t-hb)/.2)),j=t-hb-.1,kick=j>0?Math.exp(-6*j)*Math.sin(j*34):0,z=1+.04*eo(t/d);
  return TX(QLINE(hl),540,YS,58,'sm')+(t<ha+.75?BIG('QWERTY',540,YH,246,{f:MIXF(SINK(t,ha,.045),TICK(t,.16,.11))}):'')+(t>ha&&t<hb+.9?BIG('ABCDEF',540,YH,246,{f:t<hb?MIXF(RISE(t,ha+.07,.05),TICK(t,W('hook','дарааллаар')-.02,.08)):FALL(t,hb)}):'')+(t>hb?BIG('QWERTY',540,YH,246,{f:DROP(t,hb+.02,.045)}):'')
  +MACH(COVER.x,COVER.y+sw(t,5,1.1)+10*kick,COVER.w,{tf:`rotate(${f3(-5+1.3*eio(t/d)+sw(t,.35,.9)+1.2*kick)}deg) scale(${f3(z)})`,to:'50% 60%',glint:clamp((t-.25)/1.1)})+TAGS0(t);}},
// ---------- 150 years ago ----------
{k:'s1',L:{x:.05,y:.02,k:1},x:'none',l:t=>RAY(200,1180+sw(t,20),1100,18,-24+sw(t,2),.6),keys:[.35,.6,.95,1.25],c:t=>CARD150(t,tY)},
// ---------- through the zero to the machine ----------
{k:'s1',w:'бичгийн',off:-.34,nocap:true,x:'none',fd:.75,L:{x:.12,y:-.05,k:1.05},pop:[.95],l:t=>RAY(900,520,1000,16,-24,.45),
 c:(t,d)=>{const Z=.62,F={x:540,y:745,w:880},S0=F.w/128,k=eio(t/Z),s=Math.exp(Math.log(S0)*k),p=(1-1/s)/(1-1/S0),fy=F.y+F.w*MA/2,cx=lerp(zx,F.x,p),cy=lerp(zy,fy,p),w=128*s*(1+.03*clamp((t-Z)/1.2)),t0=t-Z*.72;
  return (t0>0?SMALL('Бичгийн машинд бий',540,YS,58,t0,.1)+BIG('1873',540,YH,FITW('1873',960),{f:RISE(t0,0,.05)}):'')
  +MACH(cx,cy-w*MA/2+(t>Z?sw(t,4,1.2):0),w,{o:clamp((t-.02)/.12),sh:clamp(s/S0),glint:clamp((t-.6)/.9)})
  +(s<S0*.98?`<div class="a" style="inset:0;transform-origin:${f1(zx)}px ${f1(zy)}px;transform:translate(${f1(cx-zx)}px,${f1(cy-zy)}px) scale(${f3(s)});opacity:${f3(1-clamp((s-3)/2.6))}">${CARD150(t+2.2,0)}</div>`:'')
  +TG('Sholes &amp; Glidden',806,1330,46,'o',t,.95);}},
// ---------- the lens dives into the machine ----------
{k:'s1',w:'хурдан',off:-.06,x:'down',xd:.3,fd:.7,L:{x:.0,y:.04,k:.95},pop:[W('s1','төмөр')-W('s1','хурдан')],keys:[.42,.78,1.06,1.28,1.45,1.58,1.69,1.79],l:t=>RAY(180,760,900,14,18,.4),
 c:(t,d)=>{const k=spr(t,.78,8.5),r=lerp(16,356,k),cy=lerp(1008,1084,clamp(k)),e=eio(t/.5),ks=[.42,.78,1.06,1.28,1.45,1.58,1.69,1.79];
  const fl=ks.map((a,i)=>{const q=t-a;if(q<0||q>.22)return '';const x=[50,72,30,60,40,80,22,54][i];return `<div class="a" style="left:${x-9}%;top:${[52,40,55,48,54,36,56,52][i]}%;width:18%;height:26%;transform:rotate(${[0,-24,8,-14,4,-30,10,-6][i]}deg);opacity:${f3(1-q/.22)};mix-blend-mode:color-dodge;background:radial-gradient(closest-side,rgba(255,190,140,.95),rgba(255,120,60,.35) 60%,transparent)"></div>`;}).join('');
  const jit=ks.reduce((s,a)=>s+(t>a&&t<a+.15?Math.sin((t-a)/.15*Math.PI):0),0);
  return (t<.3?SMALL('Бичгийн машинд бий',540,YS,58,9,0,`opacity:${f3(1-clamp(t/.18))};`)+BIG('1873',540,YH,FITW('1873',960),{f:SINK(t,0,.03)})+`<div style="opacity:${f3(1-clamp(t/.16))}">${TG('Sholes &amp; Glidden',806,1330,46,'o',t,0,{st0:1})}</div>`:'')+(t<.5?MACH(540,745,880*1.03,{tf:`scale(${f3(1+1.1*e)})`,to:'49.7% 27.5%',o:1-clamp((t-.08)/.24),b:14*e,sh:0}):'')
  +(t>.16?SMALL('Товч бүр нэг төмөр',540,YS,58,t,.2)+BIG('Хөшүүрэг',540,YH,FITW('Хөшүүрэг',950),{f:RISE(t,.2,.03)}):'')
  +OVAL('typebars.jpg',540,cy,r*2,r*2,{at:'58% 50%',ring:.55,ptf:`translate(${f1(lerp(60,-70,t/d))}px,${f1(-10-6*jit)}px) scale(${f3(lerp(1.42,1.6,t/d)+.02*jit)})`,po:'56% 46%',over:fl})
  +TG(ARR+'үсэг нь үзүүрт нь',764,1352,44,'d',t,W('s1','төмөр')-W('s1','хурдан')+.06);}},
// ---------- two arms jam ----------
{k:'s1',w:'хоорондоо',off:-.09,x:'zoom',xd:.28,L:{x:.16,y:-.10,k:1.05},hit:[tj],clank:[tj,tj+.52],fast:[[.1,tj+.45],[tj+.48,tj+.8]],l:t=>blob(540,800,1100,1000,'#F9572F',.75*eo(t/.4)),
 c:(t,d)=>{const a=Math.pow(clamp((t-.06)/(tj-.06)),2.4),q=t-tj,v=q>0?Math.exp(-6.5*q)*Math.sin(q*62):0,q2=t-tj-.5,v2=q2>0?Math.exp(-6*q2)*Math.sin(q2*58)*.7:0;
  return SMALL('Хурдан бичвэл',540,YS,58,t,.02)+BIG('Гацдаг',540,YH,FITW('Гацдаг',960),{f:MIXF(RISE(t,.02,.03),RATTLE(t,tj))})
  +ARMS(lerp(-34,HL_,a)+4.5*v+3*v2,lerp(40,HR,clamp(a*1.02))-3.8*v+3.4*v2,{fan:clamp(t/.45),jit:2.2*(v+v2)})
  +(q>0&&q<.5?`<div class="a" style="left:${f1(545-420*eo(q/.45))}px;top:${f1(850-420*eo(q/.45))}px;width:${f1(840*eo(q/.45))}px;height:${f1(840*eo(q/.45))}px;border-radius:50%;box-shadow:inset 0 0 0 ${f1(12*(1-q/.5))}px rgba(255,226,210,${f3(.8*(1-q/.5))})"></div>`:'');}},
// ---------- the inventor ----------
{k:'s2',off:-.04,x:'left',xd:.3,L:{x:.22,y:-.08,k:1},pop:[W('s2','Шоулз')-.5,W('s2','Шоулз')+.1],
 l:t=>blob(560,900,1050,1050,'#F9572F',.9)+blob(560,860,640,640,'#FF9B77',.8)+[0,1,2,3,4].map(i=>RAY(150+i*20,680+i*120,1100,14+i*3,-16+i*9+sw(t,3,.7,i)+t*1.6,.42*eo((t-i*.05)/.5))).join(''),
 c:(t,d)=>{const k=spr(t-.05,.72,8);return SMALL('Зохион бүтээгч',540,YS,58,t,.02)+BIG('Шоулз',540,YH-22,296,{f:RISE(t,.06,.05)})
  +`<div class="a" style="left:255px;top:${f1(lerp(1500,724,k)+sw(t,5,1.1))}px;width:570px;height:712px;filter:drop-shadow(0 40px 60px rgba(20,4,8,.6));transform:rotate(${f3(lerp(9,0,k)+sw(t,.4))}deg) scale(${f3(1+.025*t/d)})"><img src="${PIC('sholes.webp')}" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%;transform:scale(1.04);clip-path:ellipse(46% 47% at 50% 49%)"></div>`
  +TG('1819–1890',262,1000,42,'d',t,W('s2','Шоулз')-.5,{ph:1})+TG('Кристофер Шоулз',756,1236,48,'o',t,W('s2','Шоулз')+.1,{ph:2});}},
// ---------- letters that often come together were moved apart ----------
{k:'s2',w:'ойр',off:-.08,x:'down',xd:.3,L:{x:-.02,y:.03,k:1},keys:PRESS.filter(x=>x<ts-.05),hit:[ts+.1],pop:[.56,1.14,1.72,ts+.75],fast:[[ts-.05,ts+1]],l:t=>RAY(880,700,1000,15,-22,.45),
 c:(t,d)=>{const k=spr(t-ts,.74,7),m=clamp(k),e1=spr(t-.06,.62,9),e2=spr(t-.16,.62,9),b=t>ts,pa=kpos('A'),pn=kpos('N'),pA=PRESS.filter((_,i)=>i%2==0).reduce((s,a)=>s+prs(t,a),0),pN=PRESS.filter((_,i)=>i%2).reduce((s,a)=>s+prs(t,a),0);
  const key=(c,x0,to,e,p)=>RK(c,lerp(x0,to.x,k),lerp(lerp(1700,1010,e),to.y,k)+(b?0:sw(t,5,1.3,x0)),lerp(310,92,m),{p:b?0:p,l:b?1:clamp(p*1.4),tf:`rotate(${f1((1-e)*(c=='A'?-20:20))}deg)`});
  let kb='';if(b)ROWS.join('').split('').forEach((c,i)=>{if(c=='A'||c=='N')return;const p=kpos(c),a=t-ts-.1-Math.hypot(p.x-540,p.y-1010)/2600,q=spr(a,.6,11);if(a>0)kb+=RK(c,p.x,p.y+(1-q)*90,92,{o:clamp(a/.12),dim:.35,tf:`scale(${f3(.5+.5*q)})`});});
  const al=eo((t-ts-.5)/.5),A=`M${pa.x} ${pa.y+52}C${pa.x-10} ${pa.y+330} ${pn.x-20} ${pn.y+290} ${pn.x} ${pn.y+58}`;
  const word=(w,x,y,at,ph)=>b&&t>ts+.3?'':`<div style="opacity:${f3(b?1-clamp((t-ts)/.25):1)}">${TG('<span>'+w.replace('an','<b style="color:#FF8A5E;font-weight:800">an</b>')+'</span>',x,y,62,'d',t,at,{ph})}</div>`;
  return SMALL(b?'Ойрхон дараалдаг үсгүүдийг':'Ойр ойрхон',540,YS,58,b?t-ts:t,.02)
  +(t<ts+.5?BIG('Дараалдаг',540,YH,FITW('Дараалдаг',950),{f:b?SINK(t,ts):RISE(t,.05,.03)}):'')
  +(b?BIG('Салгажээ',540,YH,FITW('Салгажээ',880),{f:MIXF(RISE(t,ts+.08,.03),(i,n)=>({x:(i-(n-1)/2)*lerp(-.03,.045,eo((t-ts-.1)/.9))}))}):'')
  +kb+(al>0?`<svg class="a" width="1080" height="1920" style="left:0;top:0"><path d="${A}" fill="none" stroke="#FFE2D2" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="${f1(al*100)} 200" opacity=".9"/></svg>`:'')
  +key('A',362,pa,e1,pA)+key('N',718,pn,e2,pN)
  +word('and',215,840,.56,1)+word('can',868,1190,1.14,2)+word('hand',250,1232,1.72,3)
  +TG('холдуулсан',372,1330,46,'o',t,ts+.75,{ph:2});}},
// ---------- the arms are gone ----------
{k:'s3',off:-.05,x:'up',xd:.28,L:{x:.10,y:-.02,k:1.02},hit:[W('s3','алга')+.05],fast:[[W('s3','алга'),W('s3','алга')+.9]],l:t=>RAY(200,1180,1100,18,-24,.55),
 c:(t,d)=>{const ta=W('s3','алга')+.05,q=Math.max(0,t-ta),e=spr(t-.05,.7,8.5),g=5200*q*q-300*q,late=t>ta+.18;
  return SMALL(t<ta?'Гацдаг төмөр':'аль эрт',540,t<ta?YS:486,t<ta?58:76,t<ta?t:q,t<ta?.02:.16)+(t<ta+.95?BIG('Хөшүүрэг',540,YH,FITW('Хөшүүрэг',950),{f:t<ta?RISE(t,.05,.03):FALL(t,ta)}):'')
  +(late?BIG('Алга',540,592,FITW('Алга',900,440),{f:RISE(t,ta+.2,.045)})+SMALL('болсон',540,1040,120,t,ta+.3,'color:#FFF6F0;font-weight:700;'):'')
  +(q<.9?ARMS(HL_+sw(t,.5,9)-70*q*q,HR-sw(t,.5,11)+95*q*q,{ly:lerp(900,0,e)+g,ry:lerp(1100,0,e)+g*1.12,lx:-160*q,rx:200*q,fan:clamp(t/.5)*(1-clamp((q-.1)/.3)),fy:g*.7}):'');}},
// ---------- the devices change, the word stays ----------
{k:'s3',w:'гэхдээ',off:-.06,x:'zoom',xd:.3,L:{x:0,y:0,k:1},fast:[[0,.6],[.98,1.75],[2.02,2.8]],pop:[.3,1.32,2.4,W('s3','хэвээрээ')-W('s3','гэхдээ')+.1],keys:[2.5,2.59,2.68,2.77,2.86,2.95],l:t=>RAY(930,560+sw(t,14),900,16,-24+sw(t,2),.5),
 c:(t,d)=>{const A=RIDE(t,.0,1.02),B=RIDE(t,1.02,2.06),C=RIDE(t,2.06,null),kw=W('s3','хэвээрээ')-W('s3','гэхдээ')+.04,lit=clamp((t-kw)/.5),pul=bump(t,1.06,.4)+bump(t,2.1,.4)+bump(t,kw,.5);
  return SMALL('Төхөөрөмж өөрчлөгдсөн ч',540,YS,58,t,.05)+BIG('QWERTY',540,YH,246,{f:RISE(t,.02,.035),css:`transform:scale(${f3(1+.035*pul)});transform-origin:50% 40%`})
  +(A.on?MACH(548+A.x,712+sw(t,5,1.1),640,{tf:`rotate(${f3(-4+A.r)}deg)`})+TG('1873',210,930,54,'o',t,.3,{css:`margin-left:${f1(A.x*1.05)}px;`}):'')
  +(B.on?THING('c64.webp',540+B.x,790+sw(t,6,1.2),980,.5079,{tf:`rotate(${f3(-3+B.r)}deg)`,glint:clamp((t-1.35)/.8)})+TG('1982',222,1296,54,'o',t,1.32,{css:`margin-left:${f1(B.x*1.05)}px;`}):'')
  +(C.on?`<div class="a" style="left:0;top:0;width:1080px;height:1920px;perspective:1500px;perspective-origin:50% 46%;-webkit-mask-image:linear-gradient(180deg,#000 1300px,transparent 1432px)"><div class="a" style="left:${f1(210+C.x)}px;top:${f1(392+sw(t,6,1.1))}px;width:660px;height:1340px;transform:rotateX(${f1(52-6*eo((t-2.06)/1.6))}deg) rotateZ(${f1(-9+C.r*.6+3*eo((t-2.06)/1.8))}deg)">${PHONE(t-2.1,lit)}</div></div>`+TG('Өнөөдөр',880,812,50,'o',t,2.4,{css:`margin-left:${f1(C.x*1.05)}px;`}):'')
  +TD('150 ЖИЛ','хэвээрээ',540,1392,48,t,kw+.06,{ph:1});}},
// ---------- one secret ----------
{k:'s4',off:-.05,nocap:true,x:'zoom',xd:.26,L:{x:.18,y:-.12,k:.9},pop:[.3],l:t=>blob(560,860,1000,1000,'#F9572F',.75)+[0,1,2,3,4,5].map(i=>RAY(540,860,1700,10+i*2,i*30+t*9,.34*eo(t/.4))).join(''),
 c:(t,d)=>{const k=spr(t-.12,.6,8);return SMALL('Нэг',540,500,76,t,0)+BIG('нууц',540,590,FITW('нууц',900,430),{f:RISE(t,.03,.05)})+SMALL('бий',540,1130,120,t,.3,'color:#FFF6F0;font-weight:700;')
  +THING('key.webp',lerp(1500,560,k),850+sw(t,6,1.3),860,.2922,{tf:`rotate(${f3(lerp(70,-24,k)+sw(t,1,1.2)+4*t)}deg)`,glint:clamp((t-.35)/.7)});}},
// ---------- TYPEWRITER, typed with the top row only ----------
{k:'s4',w:'англиар',off:-.09,x:'down',xd:.3,L:{x:0,y:.02,k:1},keys:[0,1,2,3,4,5,6,7,8,9].map(wt),ding:[wz],hit:[wz],pop:[wz+.05],fast:[[wa-.05,wb+.4]],l:t=>RAY(880,700,1000,15,-22,.45),
 c:(t,d)=>{const fs=FITW(WORD,1000),M=HL(WORD),x0=540-M.w*fs/2,B={x:540,y:1050,s:101},lit=c=>{let l=0,p=0;for(let i=0;i<10;i++)if(WORD[i]===c){const q=t-wt(i);if(q>-.06&&q<.16)p=Math.max(p,Math.sin(Math.PI*(q+.06)/.22));if(q>-.02)l=Math.max(l,1-.62*clamp((q-.1)/.5));}return [t>wz?Math.max(l,.95*eo((t-wz)/.2)*('TYPEWRI'.includes(c)?1:0)):l,p];};
  let kb='';ROWS.join('').split('').forEach((c,i)=>{const p=kpos(c,B),top=i<10,a=t-.05-Math.abs(p.x-540)/3200-(p.y-B.y+110)/2400,q=spr(a,.62,10),[l,pr]=top?lit(c):[0,0];if(a>0)kb+=RK(c,p.x,p.y+(1-q)*160,92,{o:clamp(a/.12),dim:top?0:.75*eo((t-.5)/.5),l,p:pr,tf:`scale(${f3(.6+.4*q)})`});});
  let wd='';M.L.forEach((l,i)=>{const q=t-wt(i),sx=x0+l.x*fs;if(q<=0){wd+=`<div class="a" style="left:${f1(sx+fs*.05)}px;top:${f1(YH+fs*.93)}px;width:${f1(l.w*fs-fs*.12)}px;height:7px;border-radius:4px;background:rgba(255,226,210,${f3(.35*eo((t-.2-i*.02)/.3))})"></div>`;return;}
   const p=kpos(WORD[i],B),k=eo(q/.26),fx=(p.x-(sx+l.w*fs/2))/fs,fy=(p.y-(YH+fs*.49))/fs,z=t-wz-i*.018;wd+=`<div class="a" style="left:0;top:${YH}px">${LTR(l.c,sx,fs,{x:fx*(1-k),y:fy*(1-k)-.10*bump(z,0,.35),s:lerp(.32,1,k)})}</div>`;});
  return SMALL('Зөвхөн дээд эгнээгээр',540,YS,58,t,.05)+kb+wd+TD('10 ҮСЭГ','нэг эгнээ',540,806,46,t,wz+.05,{ph:1});}},
// ---------- follow; the last frame is the first frame, so the reel loops without a cut ----------
{k:'cta',off:-.05,cta:true,nocap:true,L:{x:0,y:0,k:1},fast:[[3.1,3.75]],keys:[...PAPER].map((_,i)=>.75+i*.085),pop:[1.35],l:(t,d)=>RAY(930,560,900,16,-24,.5),
 c:(t,d)=>{const k=spr(t-.05,.74,7.5),e=eio((t-(d-.8))/.55),Y=lerp(lerp(1900,900,k),COVER.y,e),w=COVER.w,sc=w/947,n=Math.max(0,Math.min(PAPER.length,Math.floor((t-.75)/.085)+1)),ph=lerp(0,250,eo((t-.5)/.9))*(1-eo((t-(d-.9))/.3)),on=t>tap,pr=bump(t,tap-.1,.26);
  const paper=ph>2?`<div class="a" style="left:${f1(262*sc)}px;top:${f1(112*sc-ph)}px;width:${f1(424*sc)}px;height:${f1(ph)}px;overflow:hidden;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#FFFDF8,#F6E9D8 70%,#CDB79C);box-shadow:0 -8px 30px rgba(20,4,8,.35)"><div class="a" style="left:0;right:0;top:${f1(82*sc+12)}px;text-align:center;font-family:'Special Elite';font-size:${f1(62*sc)}px;font-weight:400;letter-spacing:-.01em;color:#2A1614;white-space:nowrap">${PAPER.slice(0,n)}<span style="opacity:${n<PAPER.length?1:0}">|</span></div></div>`:'';
  const out=t>d-.8;
  return (out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.2))}">`:'')+SMALL('Өдөр бүр нэг шинэ нууц',540,YS,58,t,.05)+(out?'</div>'+`<div style="opacity:${f3(clamp((t-d+.6)/.25))}">${TX(QLINE(0),540,YS,58,'sm')}</div>`:'')
  +(t<d-.2?BIG('Дагаарай',540,YH,FITW('Дагаарай',960),{f:out?SINK(t,d-.8,.02):RISE(t,.08,.03)}):'')+(out?BIG('QWERTY',540,YH,246,{f:RISE(t,d-.6,.018)}):'')
  +MACH(COVER.x,Y+(1-e)*sw(t,5,1.1),w,{tf:`rotate(${f3(lerp(lerp(8,0,k),-5,e))}deg)`,to:'50% 60%',over:paper,glint:clamp((t-1.6)/1)})
  +(out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.15))}">`:'')+TG(on?'Дагалаа <svg width=".8em" height=".8em" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5.5 5.5L20 7"/></svg>':'+ Дагах',540,1420,66,on?'d':'o',t,1.35,{ph:1,r:0,css:`scale:${f3(1-.1*pr)};`})+(out?'</div>':'')
  +(t>tap&&t<tap+.5?`<div class="a" style="left:${f1(540-330*eo((t-tap)/.45))}px;top:${f1(1420-110*eo((t-tap)/.45)-20)}px;width:${f1(660*eo((t-tap)/.45))}px;height:${f1(220*eo((t-tap)/.45)+40)}px;border-radius:120px;box-shadow:inset 0 0 0 6px rgba(255,226,210,${f3(.8*(1-(t-tap)/.5))})"></div>`:'')
  +(t>d-.6?`<div style="opacity:1">${TG('1873 он',190,966,54,'o',t,d-.6,{ph:1})+TG(ARR+'Анхны арилжааны<br>бичгийн машин',800,1190,43,'d',t,d-.56,{ph:2.2})+TD('150 ЖИЛ','хэвээрээ',540,1604,52,t,d-.52,{ph:3.1})}</div>`:'');}},
];};
