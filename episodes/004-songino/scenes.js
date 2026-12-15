// №004 Сонгино хэрчихэд яагаад нулимс гардаг вэ?  — design v3 (engine/short3.html; "engine":"v3" in script.json)
const RED='#FF1F1F',YEL='#FFD23F',ENZ='#FF5A4A',GRN='#B6F36A',BLU='#4FB6FF';
// soft gas cloud (rgb triplet, core alpha)
const PUFF=(x,y,s,op,col='182,243,106',al=.6)=>`<div class="a" style="left:${(x-s/2).toFixed(1)}px;top:${(y-s/2).toFixed(1)}px;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;border-radius:50%;background:radial-gradient(circle,rgba(${col},${al}),rgba(${col},${(al/3).toFixed(2)}) 45%,rgba(${col},0) 70%);opacity:${clamp(op).toFixed(3)}"></div>`;
// small glossy particle
const DOT=(x,y,r,col,op=1)=>`<div style="position:absolute;left:${(x-r).toFixed(1)}px;top:${(y-r).toFixed(1)}px;width:${2*r}px;height:${2*r}px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#fff,${col} 45%,color-mix(in srgb,${col} 55%,#000));box-shadow:0 0 ${r}px ${col};opacity:${clamp(op).toFixed(3)}"></div>`;
// plain 3D emoji box (no hover), tr = transform
const OBJ=(x,y,s,e,k=1,tr='none',op=1)=>`<div class="a" style="left:${(+x).toFixed(1)}px;top:${(+y).toFixed(1)}px;width:${s}px;height:${s}px;${ap(k,30)}"><div style="width:100%;height:100%;font-size:${s}px;line-height:1;opacity:${op};transform:${tr};filter:drop-shadow(0 ${s*.06}px ${s*.09}px rgba(0,0,0,.5))">${e}</div></div>`;
// inside of the "onion cell" card (912x480): two rooms, a wall with a lock, the two kinds of particles.
// o: kl/kr = room contents appear, wall 0..1, lit 0..1, lockK appear, lockDrop 0..1, mix 0..1, dim 0..1
const CELL=(t,o)=>{
  const wx=456;let c=`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">Сонгины эс</div>`;
  [[40,o.kl,'🧪','Хүхрийн бодис',YEL],[476,o.kr,'✂️','Фермент',ENZ]].forEach(([x,k,e,lab,col])=>{
    c+=`<div style="position:absolute;left:${x}px;top:78px;width:396px;height:366px;border-radius:30px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.14);opacity:${(1-o.mix).toFixed(3)}"></div>
     <div style="position:absolute;left:${x+133}px;top:98px;width:130px;height:130px;${ap(k,24)}"><div style="font-size:130px;line-height:1;opacity:${o.dim};filter:drop-shadow(0 10px 14px rgba(0,0,0,.45))">${e}</div></div>
     <div class="bd" style="position:absolute;left:${x}px;top:376px;width:396px;text-align:center;font-size:38px;color:${col};opacity:${(eo(k-.4)*(1-.8*o.mix)).toFixed(3)}">${lab}</div>`;});
  // once the wall is gone the two rooms are one
  if(o.mix>0)c+=`<div style="position:absolute;left:40px;top:78px;width:832px;height:366px;border-radius:30px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.14);opacity:${o.mix.toFixed(3)}"></div>`;
  for(let i=0;i<18;i++){const L=i<9,kk=L?o.kl:o.kr;
    const hx=(L?66:502)+rnd(i*3+1)*344,hy=250+rnd(i*3+2)*104,mx=80+rnd(i*5+7)*752,my=112+rnd(i*5+8)*226;
    const x=lerp(hx,mx,o.mix)+Math.sin(t*1.3+i*1.7)*10+Math.cos(t*2.1+i)*26*o.mix,y=lerp(hy,my,o.mix)+Math.cos(t*1.1+i*2.3)*8+Math.sin(t*2.3+i)*20*o.mix;
    c+=DOT(x,y,13+3*o.mix,L?YEL:ENZ,eo(kk-.3-(i%9)*.07));}
  c+=`<div style="position:absolute;left:${wx-8}px;top:70px;width:16px;height:382px;border-radius:8px;background:linear-gradient(180deg,rgba(255,255,255,${.28+.62*o.lit}),rgba(255,255,255,${.12+.4*o.lit}));box-shadow:0 0 ${(34*o.lit).toFixed(0)}px rgba(255,255,255,${(.6*o.lit).toFixed(2)});opacity:${o.wall.toFixed(3)}"></div>
   <div style="position:absolute;left:${wx-46}px;top:${(212+o.lockDrop*190).toFixed(1)}px;width:92px;height:92px;${ap(o.lockK,0)}"><div style="font-size:92px;line-height:1;opacity:${(1-o.lockDrop).toFixed(3)};transform:scale(${lerp(.4,1,eo(o.lockK)).toFixed(3)}) rotate(${(o.lockDrop*60).toFixed(1)}deg);filter:drop-shadow(0 8px 12px rgba(0,0,0,.5))">🔒</div></div>`;
  return c;
};

Object.assign(scenes,{
hook(t,d,si){
  const tk=W(si,'хэрчихэд'),tz=W(si,'зэвсэг');
  const chop=t>tk&&t<tz-0.25?Math.max(0,Math.sin((t-tk)*9)):0;
  let h='';
  if(t>tk)for(let i=0;i<7;i++){const p=((t-tk)*0.42+i/7)%1;                 // the gas drifts from the cut to the eyes
    h+=PUFF(lerp(380,790,p),lerp(545,500,p)+Math.sin(i*2.1+t*2)*34,70+100*p,Math.sin(p*Math.PI)*clamp((t-tk)/0.5)*.85);}
  h+=V.emo(84,405,390,'🧅',(t+0.3)/0.4,{glow:'rgba(255,170,60,.22)',bob:5});
  h+=OBJ(354-chop*18,291+chop*40,210,'🔪',(t+0.25)/0.4,`scaleX(-1) rotate(${(chop*8).toFixed(1)}deg)`);
  h+=OBJ(686,392-Math.abs(Math.sin(t*5.5))*10,310,'😭',(t+0.2)/0.4,`rotate(${(Math.sin(t*5.5)*3).toFixed(1)}deg)`);
  h+=V.emo(318,640,170,'🛡️',(t-tz+0.12)/0.3,{bob:0,glow:'rgba(70,160,255,.45)',dy:40});
  h+=TITLE(t+0.4,84,862,[['Сонгино','lt',84,'',0.1],['Яагаад','bd',132,'',0.2],['уйлуулдаг вэ?','bd',96,`color:${RED}`,0.3]]);
  h+=V.chip(84,1262,'Сонгины хамгаалах зэвсэг',(t-tz+0.1)/0.4,RED,44);
  return h;
},
s1(t,d,si){
  const th=W(si,'хүхэр'),tz=W(si,'задлах'),tt=W(si,'тусдаа');
  let h=TITLE(t+0.25,84,330,[['Сонгины эс бүрт','lt',56,'',0.05],['Хоёр нууц','bd',124,'',0.15]]);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,CELL(t,{kl:(t-th+0.15)/0.4,kr:(t-tz+0.15)/0.4,wall:1,lit:eo((t-tt)/0.4),lockK:(t-tt)/0.35,lockDrop:0,mix:0,dim:1}),44);
  h+=V.chip(84,1388,'Тусдаа хадгалагддаг',(t-tt-0.2)/0.4,RED,38);
  return h;
},
s2(t,d,si){
  const th=W(si,'хэрчих'),tx=W(si,'хагарч'),tm=W(si,'холилдоно');
  const cut=eio((t-th+0.3)/0.6),mix=eio((t-tx+0.15)/1.7),fl=Math.exp(-Math.pow((t-th-0.12)*7,2));
  let h=TITLE(t+0.25,84,330,[['Хутга орох мөчид','lt',56,'',0.05],['Эс хагарна','bd',124,'',0.15]]);
  // same cell as the previous scene: the knife comes down the wall, the wall is gone, the two substances meet
  h+=V.card(84,600,912,480,1,CELL(t,{kl:9,kr:9,wall:1-eo((t-th-0.05)/0.35),lit:1,lockK:9,lockDrop:eo((t-th)/0.5),mix,dim:lerp(1,.35,mix)}),44);
  h+=`<div class="a" style="left:465px;top:630px;width:150px;height:440px;border-radius:75px;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,120,90,.5) 50%,transparent);opacity:${fl.toFixed(3)}"></div>`;
  const tipY=lerp(500,1050,cut)-eo((t-th-0.5)/0.5)*140,ko=clamp((t-th+0.45)/0.2)*(1-eo((t-th-0.55)/0.4));
  h+=`<div class="a" style="left:410px;top:${(tipY-283).toFixed(1)}px;width:260px;height:260px;font-size:260px;line-height:1;opacity:${ko.toFixed(3)};transform:rotate(45deg);filter:drop-shadow(0 16px 22px rgba(0,0,0,.55))">🔪</div>`;
  h+=V.chip(84,1388,'Бодисууд холилдоно',(t-tm+0.1)/0.4,RED,38);
  return h;
},
s3(t,d,si){
  const tg=W(si,'хий'),ta=W(si,'агаарт'),cx=540,cy=955,Z=380,ry=cy-150;
  const conv=eio((t-0.1)/1.3),burst=Math.exp(-Math.pow((t-1.45)*3.2,2)),gas=eo((t-tg+0.45)/0.6);
  let h=TITLE(t+0.25,84,330,[['Химийн урвалаар','lt',56,'',0.05],['Цочроох хий','bd',124,`color:${GRN}`,0.15]]);
  h+=`<div class="a meta" style="left:88px;top:548px;font-size:22px;letter-spacing:.1em;color:${GRN};${ap((t-tg-0.1)/0.4)}">syn-Propanethial-S-oxide</div>`;
  // green light of the reaction
  h+=`<div class="a" style="left:${cx-420}px;top:${ry-420}px;width:840px;height:840px;border-radius:50%;background:radial-gradient(closest-side,rgba(150,255,90,${(.2*gas).toFixed(3)}),transparent)"></div>`;
  // the cut onion: two halves leaning apart
  const half=(sd)=>`<div class="a" style="left:${cx-Z/2+sd*36}px;top:${cy-Z*.6}px;width:${Z}px;height:${Z}px;font-size:${Z}px;line-height:1;clip-path:inset(0 ${sd<0?50:0}% 0 ${sd<0?0:50}%);transform-origin:50% 92%;transform:rotate(${sd*10}deg);filter:drop-shadow(0 16px 22px rgba(0,0,0,.5));${ap((t+0.15)/0.45,30)}">🧅</div>`;
  h+=half(-1)+half(1);
  // the two substances spiral in and react
  for(let i=0;i<12;i++){const a=i*0.5236+t*3.2,r=lerp(170,0,conv)*(0.55+0.45*rnd(i+3));
    h+=`<div class="a" style="left:0;top:0">${DOT(cx+Math.cos(a)*r,ry+Math.sin(a)*r*.6,14,i%2?YEL:ENZ,(1-eo((t-1.25)/0.3))*eo(t/0.3))}</div>`;}
  h+=`<div class="a" style="left:${cx-210}px;top:${ry-210}px;width:420px;height:420px;border-radius:50%;background:radial-gradient(closest-side,#fff,rgba(190,255,120,.85) 30%,rgba(150,240,80,.3) 60%,transparent);opacity:${burst.toFixed(3)};transform:scale(${(.5+burst*.7).toFixed(3)})"></div>`;
  // the gas rises out of the cut and spreads
  if(gas>0){for(let i=0;i<18;i++){const p=((t-tg+0.45)*0.28+i/18)%1,s=90+250*p;
      h+=PUFF(cx+Math.sin(i*2.7+t*.8)*(26+215*p),ry+20-p*330,s,Math.sin(Math.min(1,p*1.25)*Math.PI)*gas*.95,'176,255,96',.8);}
    for(let i=0;i<10;i++){const p=((t-tg+0.45)*0.45+rnd(i+40))%1;
      h+=`<div class="a" style="left:0;top:0">${DOT(cx+Math.sin(i*1.9+t*1.4)*(20+190*p),ry-p*300,6,GRN,Math.sin(p*Math.PI)*gas*.9)}</div>`;}}
  h+=V.chip(84,1388,'Агаарт хөөрч, нүд рүү очно',(t-ta+0.1)/0.4,GRN,38);
  return h;
},
s4(t,d,si){
  const th=W(si,'хүрэхэд'),tm=W(si,'мэдрэл'),tn=W(si,'нулимсаараа');
  const cx=540,cy=840,hit=eo((t-th+0.1)/0.4),wash=eo((t-tn)/1.3),red=hit*(1-wash*.9);
  let h=TITLE(t+0.25,84,330,[['Нүдний хамгаалалт','lt',56,'',0.05],['Нулимс','bd',134,`color:${BLU}`,0.15]]);
  h+=`<div class="a" style="left:${cx-330}px;top:${cy-330}px;width:660px;height:660px;border-radius:50%;background:radial-gradient(closest-side,rgba(${Math.round(lerp(80,255,red))},${Math.round(lerp(160,60,red))},${Math.round(lerp(255,40,red))},${(.16+.14*Math.max(red,wash)).toFixed(2)}),transparent)"></div>`;
  // the gas reaches the eye, then is washed away
  for(let i=0;i<8;i++){const p=eo((t+0.25-i*0.07)/1.0),a=i*0.9;
    h+=PUFF(lerp(60+i*14,cx-150+Math.cos(a)*70,p)+Math.sin(t*1.7+i)*12,lerp(700+i*36,cy-40+Math.sin(a)*120,p)+wash*150,150+i*8,(.3+.6*p)*(1-wash));}
  const sh=Math.sin(t*42)*5*red;
  h+=`<div class="a" style="left:${cx-165}px;top:${cy-165}px;width:330px;height:330px;${ap((t+0.15)/0.45,40)}"><div style="position:relative;width:100%;height:100%;transform:translate(${sh.toFixed(1)}px,0)"><div style="font-size:330px;line-height:1;filter:drop-shadow(0 20px 28px rgba(0,0,0,.5))">👁️</div>
    <div style="position:absolute;inset:3%;border-radius:50%;background:radial-gradient(closest-side,transparent 52%,rgba(255,40,30,.5) 96%);opacity:${red.toFixed(3)}"></div></div></div>`;
  // nerve signal
  const sg=eo((t-tm)/0.5);
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${(sg*(1-wash*.6)).toFixed(3)}" width="1080" height="1920"><path d="M${cx+150} ${cy-70} L${cx+215} ${cy-150} L${cx+235} ${cy-105} L${cx+300} ${cy-190}" fill="none" stroke="#FFD23F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1-sg).toFixed(3)}" style="filter:drop-shadow(0 0 10px #FFB02E)"/></svg>`;
  h+=V.emo(cx+262,cy-330,130,'⚡',(t-tm+0.05)/0.3,{bob:0,glow:'rgba(255,190,40,.4)',extra:`transform:scale(${(1+.08*Math.sin(t*14)*(1-wash)).toFixed(3)})`});
  h+=`<div class="a meta" style="left:${cx+322}px;top:${cy-176}px;font-size:22px;color:#FFD23F;${ap((t-tm-0.15)/0.4)}">Мэдрэл</div>`;
  // tears
  if(t>tn)[[-78,0],[0,.36],[78,.7]].forEach(([dx,ph])=>{const f=((t-tn)*1.05+ph)%1;
    h+=`<div class="a" style="left:${cx+dx-34}px;top:${(cy+118+f*120).toFixed(1)}px;width:68px;height:68px;font-size:68px;line-height:1;opacity:${(clamp(f*6)*(1-eo((f-.62)/.38))*clamp((t-tn)/0.3)).toFixed(2)}">💧</div>`;});
  h+=V.chip(84,1388,'Мэдрэл дохио өгнө',(t-tm+0.1)/0.4,'#FFD23F',38);
  return h;
},
s5(t,d,si){
  const tk=W(si,'хөргөгчинд'),th=W(si,'хурц'),tb=W(si,'бага');
  let h=TITLE(t+0.25,84,330,[['Нулимс багасгах','lt',56,'',0.05],['2 зөвлөгөө','bd',124,`color:${RED}`,0.15]]);
  const tip=(y,e,a,b,at,col)=>V.card(84,y,912,224,(t-at+0.12)/0.45,`<div style="position:absolute;left:40px;top:37px;width:150px;height:150px;font-size:150px;line-height:1;filter:drop-shadow(0 12px 16px rgba(0,0,0,.45));transform:scale(${(1+.06*Math.sin(t*2.2+y)).toFixed(3)})">${e}</div>
    <div class="lt" style="position:absolute;left:236px;top:52px;font-size:36px;white-space:nowrap">${a}</div><div class="bd" style="position:absolute;left:236px;top:104px;display:flow-root"><div style="font-size:58px;line-height:1.05;white-space:nowrap;${V.grad(col,.6)}">${b}</div></div>`,40);
  h+=tip(592,'❄️','Хөргөгчинд хөргөөд','Хүйтэн сонгино',tk,BLU)+tip(842,'🔪','Хурц хутгаар','Цөөн эс хагарна',th,'#FFFFFF');
  h+=V.chip(84,1388,'Нулимс хамаагүй бага гарна',(t-tb+0.1)/0.4,BLU,38);
  return h;
},
cta(t,d,si){
  // teaser for the next video: what is inside the camel's hump?
  const tm=W(si,'биднийг'),tq=W(si,'юу'),o=1-eo((t-tm+0.55)/0.3);
  let h='';
  if(o>0&&t>tq-0.1)[[468,575,-12,0,118],[600,545,10,.18,96]].forEach(([x,y,r,dl,fs])=>{const k=eo((t-tq-dl+0.1)/0.25);
    h+=`<div class="a" style="left:${x}px;top:${(y-Math.abs(Math.sin((t-tq-dl)*5))*12).toFixed(1)}px;font-size:${fs}px;line-height:1;opacity:${(k*o).toFixed(3)};transform:rotate(${r}deg) scale(${lerp(.4,1,k).toFixed(3)})">❓</div>`;});
  return h+CTA(t,si,['Тэмээний бөхөнд','юу байдаг вэ?',null,'🐫']);
},
});
scenes.hook.mood='#FFB02E';scenes.hook.moodOp=.13;scenes.s1.mood='#FFB02E';scenes.s1.moodOp=.1;scenes.s2.mood='#FF2A1A';scenes.s3.mood='#9BE15D';scenes.s3.moodOp=.12;scenes.s4.mood='#2F8CFF';scenes.s4.moodOp=.13;scenes.s5.mood='#2F8CFF';scenes.s5.moodOp=.12;
