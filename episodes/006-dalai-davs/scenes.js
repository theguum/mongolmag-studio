// №006 Далай яагаад давстай вэ?  — design v3 (engine/short3.html; "engine":"v3" in script.json)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF';
// sound cue: a pop when k crosses 0 (uses the ap() recorder), draws nothing
const POP=k=>(ap(k,0),'');
// soft vapour puff (card coordinates)
const VAP=(x,y,s,op)=>`<div style="position:absolute;left:${(x-s/2).toFixed(1)}px;top:${(y-s/2).toFixed(1)}px;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;border-radius:50%;background:radial-gradient(circle,rgba(220,238,255,.85),rgba(170,215,255,.3) 45%,rgba(170,215,255,0) 70%);opacity:${clamp(op).toFixed(3)}"></div>`;
// a grain of salt (card coordinates)
const GRAIN=(x,y,s,op,col='#fff')=>`<div style="position:absolute;left:${(x-s/2).toFixed(1)}px;top:${(y-s/2).toFixed(1)}px;width:${s}px;height:${s}px;border-radius:${Math.max(2,s*.22).toFixed(0)}px;background:${col};box-shadow:0 0 ${s*1.2}px rgba(255,255,255,.7);opacity:${clamp(op).toFixed(3)}"></div>`;
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
// the sea inside a card: from x (left) and y (surface) to the card's right/bottom edge
const SEA=(x,y,t)=>`<div style="position:absolute;left:${x}px;right:0;top:${y}px;bottom:0;background:linear-gradient(180deg,#48A8FF,#1458C8 45%,#082A6E);box-shadow:0 0 60px rgba(60,160,255,.35)"><div style="position:absolute;left:-6%;right:-6%;top:-10px;height:22px;border-radius:50%;background:#9AD8FF;opacity:.8;transform:translateX(${(Math.sin(t*1.8)*14).toFixed(1)}px)"></div></div>`;

Object.assign(scenes,{
hook(t,d,si){
  const tz=W(si,'зуун'),tm=W(si,'метрээс'),f=eo((t-tz+0.15)/1.7),m=Math.round(150*f);
  const A=1-eo((t-tz+0.5)/0.3);
  let h=TITLE(t+0.4,84,330,[['Далайн бүх давсыг тараавал','lt',56,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.4,84,396,[['Хэр зузаан вэ?','bd',112,'',0.2]])}</div>`;
  h+=TITLE(t-tz,84,396,[[`${m}${f>=1?'+':''} метр`,'bd',132,`color:${GOLD}`,0]]);
  // cross-section: salt is shaken over the land and piles up against a ruler
  const GY=404,H=300*f,SX=742;
  let c=LBL('Хуурай газар дээр');
  c+=`<div style="position:absolute;left:0;width:${SX}px;top:${(GY-H).toFixed(1)}px;height:${(H+2).toFixed(1)}px;background:linear-gradient(180deg,#FFFFFF,#D5E2F2);box-shadow:0 0 50px rgba(255,255,255,.45)"><div style="position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,rgba(150,175,205,.35) 0 2px,transparent 3px) 0 0/46px 40px,radial-gradient(circle at 70% 70%,rgba(150,175,205,.3) 0 2px,transparent 3px) 0 0/38px 52px"></div></div>`;
  for(let i=0;i<30;i++){const p=(t*0.85+rnd(i+1))%1,x=450+(rnd(i+40)-.5)*2*lerp(16,270,p),on=clamp((t-0.5)/0.4)*(1-clamp((f-.8)/.2));
    c+=GRAIN(x,lerp(150,Math.max(160,GY-H),p),7,on*(1-p*.25));}
  c+=`<div style="position:absolute;left:0;right:0;top:${GY}px;bottom:0;background:linear-gradient(180deg,#8E5C3C,#4A2C1E);box-shadow:inset 0 3px 0 rgba(255,255,255,.18)"></div>`;
  c+=`<div style="position:absolute;left:372px;top:4px;width:150px;height:150px;font-size:150px;line-height:1;transform:rotate(${(158+Math.sin(t*9)*5).toFixed(1)}deg);opacity:${(1-clamp((f-.8)/.2)).toFixed(3)};filter:drop-shadow(0 8px 14px rgba(0,0,0,.45))">🧂</div>`;
  c+=`<div style="position:absolute;left:${SX+34}px;top:${GY-300}px;width:3px;height:300px;background:rgba(255,255,255,.5)"></div>`;
  [0,50,100,150].forEach(v=>{const y=GY-v*2,on=f*150>=v-1;
    c+=`<div style="position:absolute;left:${SX+34}px;top:${y-1}px;width:${v?26:40}px;height:3px;background:${on?GOLD:'rgba(255,255,255,.5)'}"></div>`+(v?`<div class="bd" style="position:absolute;left:${SX+68}px;top:${y-15}px;font-size:28px;line-height:1;color:${on?GOLD:'rgba(255,255,255,.6)'}">${v} м</div>`:'');});
  h+=V.card(84,600,912,480,(t+0.15)/0.5,c,44,'overflow:hidden')+POP((t-tz+0.15)/0.3);
  h+=V.chip(84,1388,'150 метрээс зузаан давхарга',(t-tm+0.1)/0.4,GOLD,38);
  return h;
},
s1(t,d,si){
  const th=W(si,'хаанаас');
  let h=TITLE(t+0.25,84,330,[['Гэхдээ энэ бүх давс','lt',56,'',0.05],['Хаанаас ирсэн бэ?','bd',78,`color:${BLU}`,th-0.1]]);
  h+=V.emo(330,640,420,'🧂',(t+0.1)/0.45,{glow:'rgba(120,190,255,.3)'});
  [[196,640,-14,0,150],[770,610,12,.16,128],[760,900,8,.32,104]].forEach(([x,y,r,dl,fs])=>{const k=eo((t-th-dl+0.1)/0.28);
    h+=`<div class="a" style="left:${x}px;top:${(y-Math.abs(Math.sin((t-th-dl)*4.5))*12).toFixed(1)}px;font-size:${fs}px;line-height:1;opacity:${k.toFixed(3)};transform:rotate(${r}deg) scale(${lerp(.4,1,k).toFixed(3)})">❓</div>`;});
  h+=POP((t-th+0.1)/0.28);
  return h;
},
s2(t,d,si){
  const ta=W(si,'хүчиллэг'),tc=W(si,'чулуулгийг'),tu=W(si,'уусгадаг');
  const dis=eo((t-tc-0.1)/1.9);
  let h=TITLE(t+0.25,84,330,[['Борооны ус','lt',56,'',0.05],['Чулууг уусгана','bd',94,`color:${BLU}`,0.15]]);
  let c=LBL('Бороо → чулуулаг');
  // rain
  for(let i=0;i<16;i++){const p=(t*1.25+rnd(i+3))%1,x=250+rnd(i+20)*330;
    c+=`<div style="position:absolute;left:${x.toFixed(1)}px;top:${lerp(150,300,p).toFixed(1)}px;width:6px;height:26px;border-radius:3px;background:linear-gradient(180deg,rgba(150,210,255,0),#8FD3FF);opacity:${(Math.sin(p*Math.PI)*clamp((t-0.2)/0.4)).toFixed(3)}"></div>`;}
  // the rock slowly gives up its minerals
  c+=`<div style="position:absolute;left:300px;top:${(214+dis*14).toFixed(1)}px;width:250px;height:250px;font-size:250px;line-height:1;transform:scale(${lerp(1,.86,dis).toFixed(3)});transform-origin:50% 100%;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))">🪨</div>`;
  c+=`<div style="position:absolute;left:0;right:0;top:438px;bottom:0;background:linear-gradient(180deg,#6B4630,#3E2418)"></div>`;
  // a trickle carries the dissolved minerals away to the right
  c+=`<div style="position:absolute;left:520px;right:0;top:428px;height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(120,200,255,0),#6FC3FF 30%,#3FA0FF);opacity:${clamp((t-tc+0.2)/0.5).toFixed(3)}"></div>`;
  for(let i=0;i<10;i++){const p=((t-tc)*0.55+i/10)%1,on=clamp((t-tc)/0.4);
    c+=GRAIN(lerp(500,900,p),lerp(410,432,eo(p*3)),10,Math.sin(p*Math.PI)*on,GOLD);}
  c+=`<div style="position:absolute;left:40px;top:118px;width:190px;height:190px;font-size:190px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45))">🌧️</div>`;
  c+=`<div class="bd" style="position:absolute;right:44px;top:330px;font-size:36px;line-height:1;color:${GOLD};opacity:${eo((t-tu+0.1)/0.4).toFixed(3)}">эрдэс →</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tc+0.1)/0.35)+POP((t-tu+0.1)/0.35);
  h+=V.chip(84,1388,'Бороо бага зэрэг хүчиллэг',(t-ta+0.1)/0.4,BLU,38);
  return h;
},
s3(t,d,si){
  const tz=W(si,'зөөнө'),tb=W(si,'ёроолын')-0.36,th=W(si,'халуун'),tg=W(si,'галт');
  const A=1-eo((t-tb+0.35)/0.28);
  let h=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,330,[['Голууд эрдсийг','lt',56,'',0.05],['Далай руу зөөнө','bd',96,`color:${BLU}`,0.15]])}</div>`;
  h+=TITLE(t-tb-0.15,84,330,[['Далайн ёроолоос ч','lt',56,'',0],['Давс нэмэгдэнэ','bd',88,`color:${GOLD}`,0.12]]);
  let c=SEA(340,214,t);
  // salt gathering in the sea
  for(let i=0;i<26;i++){const on=clamp((t-0.9-i*0.2)/0.4);c+=GRAIN(470+rnd(i+5)*410,244+rnd(i+31)*70+Math.sin(t*1.3+i)*4,8,on*.9);}
  // hot spring and volcano on the sea floor add more
  const kh=eo((t-th+0.1)/0.4),kg=eo((t-tg+0.1)/0.4);
  for(let i=0;i<6;i++){const p=((t-th)*0.6+i/6)%1;c+=GRAIN(566+Math.sin(p*5+i)*16,lerp(372,250,p),9,Math.sin(p*Math.PI)*clamp((t-th)/0.3),GOLD);}
  for(let i=0;i<7;i++){const p=((t-tg)*0.6+i/7)%1;c+=GRAIN(782+Math.sin(p*5+i)*20,lerp(322,246,p),9,Math.sin(p*Math.PI)*clamp((t-tg)/0.3),GOLD);}
  c+=`<div style="position:absolute;left:506px;top:366px;width:118px;height:118px;font-size:118px;line-height:1;opacity:${kh.toFixed(3)};transform:scale(${lerp(.5,1,kh).toFixed(3)});transform-origin:50% 100%">♨️</div>`;
  c+=`<div style="position:absolute;left:692px;top:300px;width:180px;height:180px;font-size:180px;line-height:1;opacity:${kg.toFixed(3)};transform:scale(${lerp(.5,1,kg).toFixed(3)});transform-origin:50% 100%">🌋</div>`;
  // land with a river running down to the shore
  c+=`<svg viewBox="0 0 912 480" width="912" height="480" style="position:absolute;left:0;top:0"><defs><linearGradient id="ld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E5C3C"/><stop offset="1" stop-color="#402418"/></linearGradient></defs>
    <path d="M0,150 L120,150 C240,158 300,214 384,240 L452,480 L0,480Z" fill="url(#ld)"/><path d="M0,150 L120,150 C240,158 300,214 384,240" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="3"/>
    <path d="M150,152 Q290,170 400,236" fill="none" stroke="#6FC3FF" stroke-width="12" stroke-linecap="round" opacity=".95"/></svg>`;
  for(let i=0;i<8;i++){const p=(t*0.5+i/8)%1,q=1-p,x=q*q*150+2*q*p*290+p*p*400,y=q*q*152+2*q*p*170+p*p*236;
    c+=GRAIN(x,y-2,10,Math.sin(p*Math.PI)*clamp((t-0.3)/0.4),GOLD);}
  c+=`<div style="position:absolute;left:6px;top:-22px;width:190px;height:190px;font-size:190px;line-height:1;filter:drop-shadow(0 8px 14px rgba(0,0,0,.4))">⛰️</div>`;
  c+=`<div class="meta" style="position:absolute;right:36px;top:28px;font-size:22px">Гол → далай</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tz+0.1)/0.35)+POP((t-th+0.1)/0.4)+POP((t-tg+0.1)/0.4);
  h+=V.chip(84,1388,'Халуун рашаан · галт уул',(t-th-0.25)/0.4,GOLD,38);
  return h;
},
s4(t,d,si){
  const tu=W(si,'ууршуулахад'),ta=W(si,'агаарт'),td=W(si,'давс'),ts=W(si,'сая'),tx=W(si,'хуримтлагдсан');
  let h=TITLE(t+0.25,84,330,[['Ус нь ууршина','lt',56,'',0.05],['Давс нь үлдэнэ','bd',94,`color:${ICE}`,td-0.05]]);
  let c=SEA(0,250,t);
  // salt stays and keeps piling up over millions of years
  const N=58,grow=eo((t-ts+0.2)/2.6);
  for(let i=0;i<N;i++){const on=i<9?clamp((t-td+0.1-i*0.03)/0.3):clamp((grow*(N-9)-(i-9))/1.5);
    c+=GRAIN(40+rnd(i+7)*832,290+rnd(i+71)*160+Math.sin(t*1.2+i)*4,9,on*.95);}
  // water leaves as vapour
  for(let i=0;i<9;i++){const p=((t-tu)*0.42+i/9)%1,on=clamp((t-tu+0.1)/0.4);
    c+=VAP(110+rnd(i+13)*500+Math.sin(p*4+i)*18,lerp(240,70,p),lerp(60,120,p),Math.sin(p*Math.PI)*on*.85);}
  c+=`<div style="position:absolute;left:690px;top:14px;width:190px;height:190px"><div style="position:absolute;inset:-28%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,200,70,.4),transparent)"></div><div style="font-size:190px;line-height:1;transform:rotate(${(t*8).toFixed(1)}deg)">☀️</div></div>`;
  c+=`<div class="bd" style="position:absolute;left:44px;top:96px;font-size:38px;line-height:1;color:${BLU};opacity:${eo((t-ta+0.1)/0.4).toFixed(3)}">ус ↑</div>`;
  c+=`<div class="bd" style="position:absolute;left:44px;top:404px;font-size:36px;line-height:1;color:#fff;padding:12px 20px;margin:-12px -20px;border-radius:18px;background:rgba(4,22,66,.72);opacity:${eo((t-td-0.25)/0.4).toFixed(3)}">давс үлдэнэ</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-ta+0.1)/0.4)+POP((t-td-0.25)/0.4)+POP((t-tx+0.1)/0.4);
  h+=V.chip(84,1388,'Сая сая жил хуримтлагдсан',(t-ts+0.1)/0.4,ICE,38);
  return h;
},
s5(t,d,si){
  const tg=W(si,'гурав'),td=W(si,'давстай'),f=eo((t-tg+0.2)/0.9),v=(3.5*f).toFixed(1);
  let h=TITLE(t+0.25,84,330,[['Өнөөдөр далайн ус','lt',56,'',0.05],['Хэр давстай вэ?','bd',90,`color:${BLU}`,0.15]]);
  h+=V.txt(84,660,`${v}%`,(t-tg+0.25)/0.4,{fs:226,col:GOLD});
  h+=V.emo(736,640,260,'🌊',(t+0.1)/0.45,{glow:'rgba(60,150,255,.3)'});
  // share of salt in sea water
  const k=eo((t-tg-0.1)/0.5),w=912*.035*f;
  h+=`<div class="a" style="left:84px;top:960px;width:912px;height:74px;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#48A8FF,#1458C8);box-shadow:0 0 40px rgba(60,160,255,.35),inset 0 0 0 2px rgba(255,255,255,.25);${ap((t-tg+0.1)/0.45)}"><div style="position:absolute;left:0;top:0;bottom:0;width:${w.toFixed(1)}px;background:#fff;box-shadow:0 0 26px #fff"></div></div>`;
  h+=`<div class="a bd" style="left:84px;top:1052px;font-size:34px;line-height:1;color:#fff;opacity:${k.toFixed(3)}">↑ давс</div><div class="a bd" style="left:84px;width:912px;top:1052px;text-align:right;font-size:34px;line-height:1;color:${BLU};opacity:${k.toFixed(3)}">ус</div>`;
  h+=V.chip(84,1388,'Дунджаар 3.5% давстай',(t-td+0.1)/0.4,GOLD,38);
  return h;
},
cta(t,d,si){
  // teaser for the next video: why do cats' eyes shine in the dark?
  const tm=W(si,'биднийг'),tq=W(si,'яагаад'),o=1-eo((t-tm+0.55)/0.3);
  let h='';
  [[468,575,-12,0,118],[600,545,10,.18,96]].forEach(([x,y,r,dl,fs])=>{const k=eo((t-tq-dl+0.1)/0.25);
    h+=`<div class="a" style="left:${x}px;top:${(y-Math.abs(Math.sin((t-tq-dl)*5))*12).toFixed(1)}px;font-size:${fs}px;line-height:1;opacity:${(k*o).toFixed(3)};transform:rotate(${r}deg) scale(${lerp(.4,1,k).toFixed(3)})">❓</div>`;});
  return h+CTA(t,si,['Муурын нүд харанхуйд','яагаад гэрэлтдэг вэ?',null,'🐱']);
},
});
scenes.hook.mood='#BFD9FF';scenes.hook.moodOp=.12;scenes.s1.mood='#2F8CFF';scenes.s1.moodOp=.12;scenes.s2.mood='#2F8CFF';scenes.s2.moodOp=.12;scenes.s3.mood='#2F8CFF';scenes.s3.moodOp=.13;scenes.s4.mood='#FFB02E';scenes.s4.moodOp=.11;scenes.s5.mood='#2F8CFF';scenes.s5.moodOp=.14;
