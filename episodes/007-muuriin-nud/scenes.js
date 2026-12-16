// №007 Муурын нүд харанхуйд яагаад гэрэлтдэг вэ?  — design v3 (engine/short3.html; "engine":"v3" in script.json)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF',LIME='#C6FF4D';
// sound cue: a pop when k crosses 0 (uses the ap() recorder), draws nothing
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
// "no" sign drawn in CSS (ring + diagonal bar), positioned inside a card; slams in as k goes 0..1
const NO=(x,y,s,k)=>{const e=eo(k),w=Math.round(s*.1);return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;box-shadow:inset 0 0 0 ${w}px ${RED},0 0 46px rgba(255,31,31,.6);opacity:${e.toFixed(3)};transform:scale(${lerp(1.7,1,e).toFixed(3)})"><div style="position:absolute;left:50%;top:5%;width:${w}px;height:90%;margin-left:-${w/2}px;border-radius:6px;background:${RED};transform:rotate(-45deg)"></div></div>`;};
// night inside a card, with a few faint stars
const NIGHT=()=>{let s=`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 125%,#1A2A5C,#070B1C 72%)"></div>`;
  for(let i=0;i<14;i++)s+=`<div style="position:absolute;left:${(30+rnd(i+3)*850).toFixed(0)}px;top:${(20+rnd(i+51)*130).toFixed(0)}px;width:4px;height:4px;border-radius:50%;background:#fff;opacity:${(.15+rnd(i+90)*.35).toFixed(2)}"></div>`;return s;};
// a black cat's head in the dark (card coordinates: centre cx,cy; scale s); eyes glow by g (0..1)
const CAT=(cx,cy,s,g)=>{const E=x=>{const r=40*s;return `<div style="position:absolute;left:${(cx+x*s-r).toFixed(1)}px;top:${(cy+6*s-r).toFixed(1)}px;width:${(2*r).toFixed(1)}px;height:${(2*r).toFixed(1)}px;border-radius:50%;background:radial-gradient(circle at 50% 42%,#F6FFC2,${LIME} 48%,#6DB000);box-shadow:0 0 ${((16+g*64)*s).toFixed(0)}px ${((3+g*22)*s).toFixed(0)}px rgba(198,255,77,${(.15+g*.6).toFixed(2)});opacity:${lerp(.3,1,g).toFixed(3)}"><div style="position:absolute;left:50%;top:10%;width:${(12*s).toFixed(1)}px;height:80%;margin-left:${(-6*s).toFixed(1)}px;border-radius:50%;background:#0A1400"></div></div>`;};
  return `<svg viewBox="-190 -200 380 400" width="${(380*s).toFixed(0)}" height="${(400*s).toFixed(0)}" style="position:absolute;left:${(cx-190*s).toFixed(1)}px;top:${(cy-200*s).toFixed(1)}px"><path d="M-170,40 C-180,-60 -150,-150 -150,-190 L-80,-120 C-40,-135 40,-135 80,-120 L150,-190 C150,-150 180,-60 170,40 C160,130 80,170 0,170 C-80,170 -160,130 -170,40Z" fill="#0D1330" stroke="rgba(150,180,255,.28)" stroke-width="3"/><path d="M-12,62 L12,62 L0,76Z" fill="#2A3566"/></svg>`+E(-72)+E(72);};
// a beam of light growing from (x1,y1) towards (x2,y2) with progress k
const BEAM=(x1,y1,x2,y2,k,col=GOLD,th=12)=>{const dx=(x2-x1)*clamp(k),dy=(y2-y1)*clamp(k),len=Math.hypot(dx,dy),ang=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
  return `<div style="position:absolute;left:${x1}px;top:${y1-th/2}px;width:${len.toFixed(1)}px;height:${th}px;border-radius:${th/2}px;background:linear-gradient(90deg,rgba(255,210,63,.3),${col});box-shadow:0 0 24px ${col};transform-origin:0 50%;transform:rotate(${ang.toFixed(2)}deg)"></div>`;};
// numbered badge that lights up
const NUM=(x,y,n,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x-34}px;top:${y-34}px;width:68px;height:68px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:40px;line-height:1;color:#1A1200;background:${GOLD};box-shadow:0 0 34px rgba(255,210,63,.8);opacity:${e.toFixed(3)};transform:scale(${lerp(.4,1,e).toFixed(3)})">${n}</div>`;};

Object.assign(scenes,{
hook(t,d,si){
  const tg=W(si,'гэрэлтэж'),tb=W(si,'гэхдээ'),tu=W(si,'өөрсдөө'),tx=W(si,'гаргадаггүй');
  const A=1-clamp((t-tb+0.3)/0.15);
  let h=TITLE(t+0.4,84,330,[['Харанхуйд муурын нүд','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.4,84,398,[['Гэрэлтдэг үү?','bd',100,`color:${LIME}`,0.2]])}</div>`;
  h+=TITLE(t-tb-0.12,84,402,[['Өөрөө гэрэлтдэггүй','bd',72,`color:${GOLD}`,0]]);
  // the cat sits in the dark; its eyes brighten on "гэрэлтэж", then it makes room for the crossed-out lamp
  const g=lerp(.3,1,eo((t-tg+0.25)/0.6))*(.93+.07*Math.sin(t*5)),sl=eo((t-tu+0.25)/0.5),kb=eo((t-tu+0.1)/0.35);
  let c=NIGHT()+LBL('Харанхуй өрөө')+CAT(lerp(456,286,sl),266,1,g);
  c+=EMO('💡',200,590,130,`opacity:${kb.toFixed(3)};transform:scale(${lerp(.6,1,kb).toFixed(3)})`)+NO(566,106,248,(t-tx+0.15)/0.35);
  h+=V.card(84,600,912,480,(t+0.15)/0.5,c,44,'overflow:hidden')+POP((t-tg+0.25)/0.3)+POP((t-tx+0.15)/0.35);
  h+=V.chip(84,1176,'Тэгвэл гэрэл хаанаас ирдэг вэ?',(t-tx-0.4)/0.4,GOLD,40);
  return h;
},
s1(t,d,si){
  const tr=W(si,'торлогийн'),ta=W(si,'ард'),tl=W(si,'толь'),tp=W(si,'тапетум');
  const A=1-clamp((t-tp+0.3)/0.15),B=clamp((t-tp+0.12)/0.2);
  let h=TITLE(t+0.25,84,330,[['Нүдний торлогийн ард','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,398,[['Толь шиг давхарга','bd',76,`color:${ICE}`,0.2]])}</div>`;
  h+=TITLE(t-tp-0.12,84,392,[['Тапетум','bd',124,`color:${GOLD}`,0]]);
  // cross-section of the eye: light comes in from the left; retina, then the mirror layer behind it
  const CX=330,P=(r,a)=>[CX+r*Math.cos(a*Math.PI/180),250+r*Math.sin(a*Math.PI/180)];
  const ARC=(r,a0,a1)=>{const p=P(r,a0),q=P(r,a1);return `M${p[0].toFixed(1)},${p[1].toFixed(1)} A${r},${r} 0 0 1 ${q[0].toFixed(1)},${q[1].toFixed(1)}`;};
  const kr=eo((t-tr+0.15)/0.4),kt=eo((t-ta+0.1)/0.5),kl=eo((t-tl+0.1)/0.4),gl=P(182,lerp(-60,60,(t*0.45)%1)),pr=P(164,-30),pt=P(182,30);
  let c=LBL('Нүдний зүсэлт')+`<svg viewBox="0 0 912 480" width="912" height="480" style="position:absolute;left:0;top:0">
    <defs><linearGradient id="tp7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C4"/><stop offset=".5" stop-color="${GOLD}"/><stop offset="1" stop-color="#C98A00"/></linearGradient></defs>
    <circle cx="${CX}" cy="250" r="200" fill="#0C1634" stroke="rgba(255,255,255,.45)" stroke-width="4"/>
    <path d="M${CX-172},150 Q${CX-238},250 ${CX-172},350" fill="none" stroke="rgba(170,220,255,.85)" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="${CX-140}" cy="250" rx="28" ry="64" fill="rgba(150,210,255,.35)" stroke="rgba(190,230,255,.85)" stroke-width="3"/>
    <path d="${ARC(182,-66,66)}" fill="none" stroke="url(#tp7)" stroke-width="16" stroke-linecap="round" opacity="${kt.toFixed(3)}"/>
    <path d="${ARC(164,-64,64)}" fill="none" stroke="#FF6B6B" stroke-width="14" stroke-linecap="round" opacity="${kr.toFixed(3)}"/>
    <circle cx="${gl[0].toFixed(1)}" cy="${gl[1].toFixed(1)}" r="13" fill="#fff" opacity="${(kt*.9).toFixed(3)}" style="filter:blur(4px)"/>
    <path d="M${pr[0].toFixed(0)},${pr[1].toFixed(0)} L584,146" stroke="rgba(255,255,255,.6)" stroke-width="3" opacity="${kr.toFixed(3)}"/>
    <path d="M${pt[0].toFixed(0)},${pt[1].toFixed(0)} L584,354" stroke="rgba(255,255,255,.6)" stroke-width="3" opacity="${kl.toFixed(3)}"/></svg>`;
  c+=BEAM(22,250,CX-170,250,(t-0.2)/0.5,GOLD,8)+`<div class="meta" style="position:absolute;left:22px;top:204px;font-size:21px">гэрэл</div>`;
  c+=`<div class="bd" style="position:absolute;left:600px;top:124px;font-size:42px;line-height:1;color:#FF8A8A;opacity:${kr.toFixed(3)}">Торлог</div>`;
  c+=`<div class="bd" style="position:absolute;left:600px;top:318px;font-size:38px;line-height:1.12;color:${GOLD};opacity:${(kl*A).toFixed(3)}">Толь шиг<br>давхарга</div>`;
  c+=`<div class="bd" style="position:absolute;left:600px;top:326px;font-size:58px;line-height:1;${V.grad(GOLD,.5)};opacity:${B.toFixed(3)}">Тапетум</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-ta+0.1)/0.35)+POP((t-tp+0.1)/0.35);
  h+=V.chip(84,1388,'Латинаар: tapetum lucidum',(t-tp-0.15)/0.4,GOLD,38);
  return h;
},
s2(t,d,si){
  const tn=W(si,'нэг'),td=W(si,'давхаргаас'),to=W(si,'ойж'),tb=W(si,'буцаж');
  const A=1-clamp((t-to+0.3)/0.15);
  let h=TITLE(t+0.25,84,330,[['Гэрэл торлогийг','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,398,[['Нэг нэвтэрнэ','bd',104,`color:${BLU}`,0.2]])}</div>`;
  h+=TITLE(t-to-0.12,84,404,[['Ойж, дахин нэвтэрнэ','bd',68,`color:${GOLD}`,0]]);
  // close-up: the beam crosses the retina (1), bounces off the mirror layer and crosses it again (2)
  const RX=560,MX=770,Y1=196,XB=130,YB=334,Y2=Y1+(MX-RX-20)*(YB-Y1)/(MX-XB);
  const t1=tn+0.15,t2=td+0.1,t3=tb+0.1;
  const k1=t<t1?lerp(0,(RX+20-40)/(MX-40),clamp((t-0.2)/(t1-0.2))):lerp((RX+20-40)/(MX-40),1,clamp((t-t1)/(t2-t1)));
  const f2=(MX-RX-20)/(MX-XB),k2=t<t3?lerp(0,f2,clamp((t-to)/(t3-to))):lerp(f2,1,clamp((t-t3)/1.1));
  const hit=Math.max(0,1-Math.abs(t-t2-0.1)/0.35),p1=Math.max(0,1-Math.abs(t-t1-0.05)/0.4),p2=Math.max(0,1-Math.abs(t-t3-0.05)/0.4);
  let c=LBL('Ойртуулж харвал');
  c+=`<div style="position:absolute;left:${RX}px;top:92px;width:40px;bottom:36px;border-radius:14px;background:linear-gradient(180deg,rgba(255,107,107,.7),rgba(255,107,107,.42));box-shadow:0 0 ${(18+Math.max(p1,p2)*50).toFixed(0)}px rgba(255,107,107,${(.3+Math.max(p1,p2)*.6).toFixed(2)})"></div>`;
  c+=`<div style="position:absolute;left:${MX}px;top:92px;width:34px;bottom:36px;border-radius:12px;background:linear-gradient(180deg,#FFF6C4,${GOLD} 45%,#C98A00);box-shadow:0 0 ${(22+hit*60).toFixed(0)}px rgba(255,210,63,${(.45+hit*.5).toFixed(2)})"></div>`;
  c+=`<div class="bd" style="position:absolute;left:${RX-60}px;width:160px;top:40px;text-align:center;font-size:30px;line-height:1;color:#FF8A8A">Торлог</div><div class="bd" style="position:absolute;left:${MX-63}px;width:160px;top:40px;text-align:center;font-size:30px;line-height:1;color:${GOLD}">Тапетум</div>`;
  c+=BEAM(40,Y1,MX,Y1,k1)+BEAM(MX,Y1,XB,YB,k2,LIME);
  c+=`<div style="position:absolute;left:${MX-46}px;top:${Y1-46}px;width:92px;height:92px;border-radius:50%;background:radial-gradient(circle,#fff,rgba(255,230,120,.7) 40%,rgba(255,210,63,0) 70%);opacity:${hit.toFixed(3)}"></div>`;
  c+=NUM(RX+20,Y1-62,1,(t-t1+0.05)/0.25)+NUM(RX+20,Y2+66,2,(t-t3+0.05)/0.25);
  c+=`<div class="meta" style="position:absolute;left:44px;top:${Y1-58}px;font-size:22px">гэрэл →</div><div class="meta" style="position:absolute;left:150px;top:${YB+26}px;font-size:22px;color:${LIME};opacity:${clamp((t-t3)/0.4).toFixed(3)}">← ойсон гэрэл</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-t1+0.05)/0.25)+POP((t-t2)/0.3)+POP((t-t3+0.05)/0.25);
  h+=V.chip(84,1388,'Нэг гэрэл · хоёр боломж',(t-tb-0.2)/0.4,GOLD,40);
  return h;
},
s3(t,d,si){
  const t2=W(si,'хоёр'),tm=W(si,'муурыг'),tz=W(si,'зургаа'),tb=W(si,'бага',1),th=W(si,'харахад');
  const A=1-clamp((t-tm+0.3)/0.15);
  let h=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,330,[['Бага гэрлийг','lt',58,'',0.05],['Хоёр удаа ашиглана','bd',72,`color:${BLU}`,0.2]])}</div>`;
  h+=TITLE(t-tm-0.12,84,330,[['Муурт хэрэгтэй гэрэл','lt',58,'',0],['6 дахин бага','bd',104,`color:${GOLD}`,tz-tm-0.2]]);
  // first: one small light, used twice
  const k2=eo((t-t2+0.1)/0.3),BIG=`position:absolute;left:430px;top:96px;width:440px;text-align:center;font-size:250px;line-height:1`;
  let c=LBL('Нэг л гэрэл')+EMO('💡',210,100,120)
    +`<div class="meta" style="position:absolute;left:60px;width:290px;top:362px;text-align:center;font-size:24px">бага гэрэл</div>`
    +`<div class="bd" style="${BIG};color:#fff;opacity:${((1-k2)*.5).toFixed(3)}">×1</div>`
    +`<div class="bd" style="${BIG};${V.grad(GOLD,.55)};opacity:${k2.toFixed(3)};transform:scale(${lerp(1.5,1,k2).toFixed(3)})">×2</div>`
    +`<div class="meta" style="position:absolute;left:430px;width:440px;top:362px;text-align:center;font-size:24px;color:${GOLD};opacity:${k2.toFixed(3)}">хоёр удаа ашиглана</div>`;
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${V.card(84,600,912,480,(t+0.1)/0.5,c,44)}</div>`+POP((t-t2+0.1)/0.3);
  // then: how much light each needs to see — six lamps for a human, one for a cat
  const LAMPS=(n,k0)=>{let s='';for(let i=0;i<6;i++){const on=i<n?eo((t-k0-i*0.08)/0.25):0;
    s+=`<div style="position:absolute;left:${39+i*62}px;top:300px;width:52px;height:52px;font-size:52px;line-height:1;opacity:${lerp(.22,1,on).toFixed(3)};filter:${on>.5?'drop-shadow(0 0 14px rgba(255,210,63,.85))':'grayscale(1) brightness(.75)'}">💡</div>`;}return s;};
  const TILE=(x,e,lbl,n,k0,col,k)=>{const on=eo((t-k0)/0.3);return V.card(x,600,440,470,k,LBL(lbl)+EMO(e,170,135,62)
    +`<div class="meta" style="position:absolute;left:0;right:0;top:254px;text-align:center;font-size:22px">Харахад хэрэгтэй гэрэл</div>`+LAMPS(n,k0)
    +`<div class="bd" style="position:absolute;left:0;right:0;top:378px;text-align:center;font-size:54px;line-height:1;color:${col};opacity:${lerp(.25,1,on).toFixed(3)}">${n} нэгж</div>`,40);};
  h+=TILE(84,'🧑','Хүн',6,tz-0.1,'#fff',(t-tm+0.2)/0.45)+TILE(556,'🐱','Муур',1,tb-0.05,GOLD,(t-tm+0.1)/0.45)+POP((t-tz+0.1)/0.3)+POP((t-tb+0.05)/0.3);
  h+=V.chip(84,1388,'Зургаа дахин бага гэрэл хангалттай',(t-th+0.1)/0.4,GOLD,36);
  return h;
},
s4(t,d,si){
  const tg=W(si,'гэрэл'),ty=W(si,'гялалздаг'),to=W(si,'ойсон');
  let h=TITLE(t+0.25,84,330,[['Машины гэрэл тусахад','lt',58,'',0.05],['Нүд гялалзана','bd',100,`color:${LIME}`,0.2]]);
  const on=eo((t-tg+0.2)/0.4),g=lerp(.25,1,eo((t-ty+0.25)/0.35))*(.92+.08*Math.sin(t*6)),back=eo((t-to+0.1)/0.5);
  let c=NIGHT()+LBL('Шөнийн зам');
  c+=`<div style="position:absolute;left:0;right:0;top:376px;bottom:0;background:linear-gradient(180deg,#1B2138,#0A0D1A)"></div><div style="position:absolute;left:0;right:0;top:424px;height:6px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.5) 0 46px,transparent 46px 92px)"></div>`;
  // headlights reach the cat; the eyes send part of that light straight back
  c+=`<div style="position:absolute;left:262px;top:150px;width:470px;height:250px;clip-path:polygon(0 56%,100% 4%,100% 100%,0 70%);background:linear-gradient(90deg,rgba(255,238,170,.8),rgba(255,238,170,.1));opacity:${on.toFixed(3)}"></div>`;
  c+=CAT(736,258,.66,g);
  for(let i=0;i<6;i++){const p=((t-to)*0.8+i/6)%1;
    c+=`<div style="position:absolute;left:${lerp(680,300,p).toFixed(1)}px;top:${(lerp(262,300,p)+(i%2?-10:10)).toFixed(1)}px;width:22px;height:8px;border-radius:4px;background:${LIME};box-shadow:0 0 14px ${LIME};opacity:${(Math.sin(p*Math.PI)*back).toFixed(3)}"></div>`;}
  c+=EMO('🚗',240,30,196,'transform:scaleX(-1)');
  c+=`<div class="bd" style="position:absolute;left:300px;top:112px;font-size:36px;line-height:1;color:${LIME};opacity:${back.toFixed(3)}">← ойсон гэрэл</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tg+0.2)/0.3)+POP((t-ty+0.25)/0.3)+POP((t-to+0.1)/0.35);
  h+=V.chip(84,1388,'Нүднээс ойсон гэрэл',(t-to-0.25)/0.4,LIME,40);
  return h;
},
s5(t,d,si){
  const t1=W(si,'нохой'),t2=W(si,'үхэр'),t3=W(si,'буга'),td=W(si,'давхаргатай'),th=W(si,'хүнд'),tx=W(si,'байдаггүй');
  const A=1-clamp((t-th+0.3)/0.15);
  let h=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,330,[['Нохой, үхэр, буга ч','lt',58,'',0.05],['Ийм давхаргатай','bd',86,`color:${GOLD}`,0.2]])}</div>`;
  h+=TITLE(t-th-0.12,84,330,[['Харин хүнд','lt',58,'',0],['Байдаггүй','bd',120,`color:${RED}`,0.12]]);
  const TILE=(i,e,lbl,hk,bk,ok)=>{const g=eo(hk),o=lerp(.32,1,g).toFixed(3),b=eo(bk);return V.card(84+i*234,610,210,440,(t+0.08-i*0.05)/0.4,
    EMO(e,150,30,54,`opacity:${o};transform:scale(${lerp(.84,1,g).toFixed(3)})`)
    +`<div class="bd" style="position:absolute;left:0;right:0;top:238px;text-align:center;font-size:36px;line-height:1;opacity:${o}">${lbl}</div>`
    +`<div class="bd" style="position:absolute;left:72px;top:320px;width:66px;height:66px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:42px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 30px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${b.toFixed(3)};transform:scale(${lerp(.4,1,b).toFixed(3)})">${ok?'✓':'✕'}</div>`,36);};
  h+=TILE(0,'🐕','Нохой',(t-t1+0.25)/0.3,(t-td+0.1)/0.3,1)+TILE(1,'🐄','Үхэр',(t-t2+0.1)/0.3,(t-td-0.02)/0.3,1)+TILE(2,'🦌','Буга',(t-t3+0.1)/0.3,(t-td-0.14)/0.3,1)+TILE(3,'🧑','Хүн',(t-th+0.1)/0.3,(t-tx+0.1)/0.3,0);
  h+=POP((t-td+0.1)/0.3)+POP((t-tx+0.1)/0.3);
  h+=V.chip(84,1388,'Олон амьтанд байдаг давхарга',(t-td-0.2)/0.4,GOLD,38);
  return h;
},
cta(t,d,si){
  // teaser for the next video: why does a tongue stick to cold metal?
  const tm=W(si,'биднийг'),tq=W(si,'яагаад'),o=1-eo((t-tm+0.55)/0.3);
  let h='';
  [[468,575,-12,0,118],[600,545,10,.18,96]].forEach(([x,y,r,dl,fs])=>{const k=eo((t-tq-dl+0.1)/0.25);
    h+=`<div class="a" style="left:${x}px;top:${(y-Math.abs(Math.sin((t-tq-dl)*5))*12).toFixed(1)}px;font-size:${fs}px;line-height:1;opacity:${(k*o).toFixed(3)};transform:rotate(${r}deg) scale(${lerp(.4,1,k).toFixed(3)})">❓</div>`;});
  return h+CTA(t,si,['Хүйтэнд хэл яагаад','төмөрт наалддаг вэ?',null,'🥶']);
},
});
scenes.hook.mood='#7CFF4D';scenes.hook.moodOp=.09;scenes.s1.mood='#FFD23F';scenes.s1.moodOp=.1;scenes.s2.mood='#FFD23F';scenes.s2.moodOp=.1;scenes.s3.mood='#2F8CFF';scenes.s3.moodOp=.12;scenes.s4.mood='#7CFF4D';scenes.s4.moodOp=.09;scenes.s5.mood='#FFD23F';scenes.s5.moodOp=.1;
