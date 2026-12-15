// №005 Тэмээний бөхөнд юу байдаг вэ?  — design v3 (engine/short3.html; "engine":"v3" in script.json)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F';
// sound cue: a pop when k crosses 0 (uses the ap() recorder), draws nothing
const POP=k=>(ap(k,0),'');
// the 3D camel (faces left; flip = faces right).  In the emoji box: hump tops at (.537,.254) and (.752,.254), nostril at (.10,.26)
const CAM=(x,y,s,k,flip=false,bob=1)=>`<div class="a" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;${ap(k,40)}"><div style="position:absolute;inset:-16%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,176,60,.2),transparent)"></div><div style="width:100%;height:100%;font-size:${s}px;line-height:1;transform:${flip?'scaleX(-1) ':''}translateY(${(Math.sin(GT*1.2)*s*.012*bob).toFixed(1)}px);filter:drop-shadow(0 ${(s*.05).toFixed(0)}px ${(s*.08).toFixed(0)}px rgba(0,0,0,.5))">🐫</div></div>`;
// close-up of the camel's back with two humps (inside a 912x480 card). fat 0..1 = how full, sag 0..1 = flopped over
const HUMPS=(fat,sag)=>{
  const hump=cx=>{const by=318,H=lerp(78,205,fat)*(1-.08*sag),ln=sag*84,top=by-H+sag*14;
    const d=`M${cx-152},${by} C${cx-112},${by} ${(cx-118+ln*.45).toFixed(1)},${top.toFixed(1)} ${(cx+ln).toFixed(1)},${top.toFixed(1)} C${(cx+118+ln*1.35).toFixed(1)},${top.toFixed(1)} ${(cx+112+ln*.5).toFixed(1)},${by} ${cx+152},${by}Z`;
    const fh=H*.7*lerp(.3,1,fat),ft=by-12-fh+sag*12;
    const f=`M${cx-108},${by-6} C${cx-80},${by-6} ${(cx-80+ln*.45).toFixed(1)},${ft.toFixed(1)} ${(cx+ln*.9).toFixed(1)},${ft.toFixed(1)} C${(cx+80+ln*1.25).toFixed(1)},${ft.toFixed(1)} ${(cx+80+ln*.45).toFixed(1)},${by-6} ${cx+108},${by-6}Z`;
    return `<path d="${d}" fill="url(#hg)"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="3"/><path d="${f}" fill="url(#fg)" opacity="${(.3+.7*fat).toFixed(2)}" style="filter:drop-shadow(0 0 ${(28*fat).toFixed(0)}px rgba(255,214,70,.85))"/>`;};
  return `<svg viewBox="0 0 912 400" width="912" height="400" style="position:absolute;left:0;top:70px;overflow:visible">
    <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8CB92"/><stop offset=".55" stop-color="#E2A268"/><stop offset="1" stop-color="#C27456"/></linearGradient>
    <radialGradient id="fg" cx=".42" cy=".3" r=".9"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".45" stop-color="#FFD84A"/><stop offset="1" stop-color="#E89A10"/></radialGradient></defs>
    <path d="M70,470 L70,352 C70,322 96,306 130,306 L782,306 C816,306 842,322 842,352 L842,470Z" fill="url(#hg)"/>
    ${hump(300)+hump(612)}</svg>`;};
// glossy red blood cell (inside a card): centre, radii, swell 0.., opacity
const RBC=(cx,cy,rx,ry,sw=0,op=1)=>`<div style="position:absolute;left:${cx-rx}px;top:${cy-ry}px;width:${2*rx}px;height:${2*ry}px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FF9A8A,#E0241A 48%,#8E0A06);box-shadow:0 0 34px rgba(255,40,30,.55),inset 0 0 0 3px rgba(255,255,255,.35),inset 0 -14px 26px rgba(90,0,0,.45);transform:scale(${(1+sw).toFixed(3)});opacity:${clamp(op).toFixed(3)}"><div style="position:absolute;left:28%;top:30%;width:44%;height:40%;border-radius:50%;background:radial-gradient(closest-side,rgba(110,0,0,.55),transparent)"></div></div>`;
// soft vapour puff
const VAP=(x,y,s,op)=>`<div class="a" style="left:${(x-s/2).toFixed(1)}px;top:${(y-s/2).toFixed(1)}px;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;border-radius:50%;background:radial-gradient(circle,rgba(200,230,255,.8),rgba(170,215,255,.28) 45%,rgba(170,215,255,0) 70%);opacity:${clamp(op).toFixed(3)}"></div>`;
const BADGE=(k,col,ch)=>`<div style="position:absolute;right:24px;top:20px;width:72px;height:72px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:800;opacity:${eo(k).toFixed(3)};transform:scale(${lerp(.5,1,eo(k)).toFixed(3)});box-shadow:0 0 26px ${col}88">${ch}</div>`;

Object.assign(scenes,{
hook(t,d,si){
  const tu=W(si,'үгүй'),to=W(si,'өөх');
  const X=84,Y=404,Z=440,LX=800,LY=590,LR=150;                       // camel box, magnifier
  const no=eo((t-tu+0.05)/0.3),fat=eo((t-to+0.15)/0.5),A=1-eo((t-tu+0.4)/0.3);
  let h=CAM(X,Y,Z,(t+0.3)/0.45,false,0);
  // at "өөх" the fat lights up inside both humps
  [.537,.752].forEach(fx=>{h+=`<div class="a" style="left:${(X+fx*Z-40).toFixed(1)}px;top:${(Y+.365*Z-29).toFixed(1)}px;width:80px;height:58px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,238,130,.98),rgba(255,206,60,.9) 52%,rgba(255,170,20,0));opacity:${(fat*(.82+.12*Math.sin(t*5))).toFixed(3)};filter:drop-shadow(0 0 16px rgba(255,214,70,.95))"></div>`;});
  // magnifier: what is inside the hump?  water -> no -> fat
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${eo((t-0.1)/0.4).toFixed(3)}" width="1080" height="1920"><path d="M${X+.79*Z},${Y+.27*Z} Q${LX-LR-60},${LY-170} ${LX-LR+10},${LY-52}" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="3" stroke-dasharray="3 11" stroke-linecap="round"/></svg>`;
  let c=`<div style="position:absolute;left:62px;top:56px;width:176px;height:176px;font-size:176px;line-height:1;opacity:${(1-fat).toFixed(3)};filter:grayscale(${(no*.75).toFixed(2)})">💧</div>
    <div style="position:absolute;left:204px;top:36px;font-size:70px;line-height:1;opacity:${A.toFixed(3)};transform:rotate(12deg)">❓</div>
    <div style="position:absolute;left:92px;top:92px;width:116px;height:116px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:70px;font-weight:800;opacity:${(no*(1-fat)).toFixed(3)};transform:scale(${lerp(.4,1,no).toFixed(3)});box-shadow:0 0 40px rgba(255,31,31,.65)">✗</div>`;
  [[112,128,66,0],[196,136,56,.1],[150,196,60,.2]].forEach(([bx,by,r,dl])=>{const k=eo((t-to+0.15-dl)/0.4);
    c+=`<div style="position:absolute;left:${bx-r}px;top:${by-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FFFBE0,#FFD84A 46%,#E89A10);box-shadow:0 0 30px rgba(255,214,70,.7),inset 0 -8px 16px rgba(160,90,0,.35);opacity:${k.toFixed(3)};transform:scale(${lerp(.3,1,k).toFixed(3)})"></div>`;});
  h+=`<div class="a meta" style="left:${LX-LR}px;width:${2*LR}px;top:${LY-LR-46}px;text-align:center;font-size:22px;${ap((t+0.15)/0.4)}">Бөхний дотор</div>`;
  h+=`<div class="lg a" style="left:${LX-LR}px;top:${LY-LR}px;width:${2*LR}px;height:${2*LR}px;border-radius:50%;overflow:hidden;${ap((t+0.2)/0.45,30)}">${c}</div>`+POP((t-tu+0.05)/0.3)+POP((t-to+0.15)/0.4);
  h+=TITLE(t+0.4,84,862,[['Тэмээний бөхөнд','lt',84,'',0.1]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.4,84,944,[['Ус уу?','bd',132,`color:${BLU}`,0.2]])}</div>`;
  h+=TITLE(t-tu+0.2,84,944,[['Ус биш —','bd',132,'',0.3],['өөх!','bd',132,`color:${GOLD}`,to-tu+0.25]]);
  h+=V.chip(84,1262,'Бөх бол өөхний агуулах',(t-to-0.3)/0.4,GOLD,44);
  return h;
},
s1(t,d,si){
  const tk=W(si,'килограмм'),f=eo((t-0.25)/2.0),kg=Math.round(36*f);
  let h=TITLE(t+0.25,84,330,[['Бөхөндөө хадгалдаг','lt',56,'',0.05],[`${kg} кг өөх`,'bd',124,`color:${GOLD}`,0.15]]);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">Бөхний дотор</div>${HUMPS(lerp(.18,1,f),0)}`,44,'overflow:hidden');
  h+=V.chip(84,1388,'36 кг хүртэл өөх',(t-tk+0.1)/0.4,GOLD,38);
  return h;
},
s2(t,d,si){
  const te=W(si,'эрчим'),ts=W(si,'сулраад');
  const dr=eio((t-te+0.2)/1.9),sag=eio((t-ts+0.25)/1.1);
  let h=TITLE(t+0.25,84,330,[['Хоол олдохгүй үед','lt',56,'',0.05],['Өөх → эрчим хүч','bd',88,'',0.15]]);
  // same card as the previous scene: the fat is spent as energy, the humps go slack and flop over
  let c=`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">Бөхний дотор</div>${HUMPS(lerp(1,.26,dr),sag)}`;
  c+=`<div style="position:absolute;right:40px;top:22px;display:flex;align-items:center;gap:14px;opacity:${eo((t-te+0.3)/0.4).toFixed(3)}"><span style="font-size:40px;line-height:1">⚡</span><div style="width:250px;height:18px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden"><div style="width:${(dr*100).toFixed(1)}%;height:100%;border-radius:9px;background:linear-gradient(90deg,#FFD84A,#FF8A00);box-shadow:0 0 16px #FFB02E"></div></div></div>`;
  for(let i=0;i<8;i++){const p=((t-te)*0.8+i/8)%1,on=clamp((t-te)/0.3)*(1-eo((t-te-1.6)/0.4)),sx=i%2?612:300;
    c+=`<div style="position:absolute;left:${(lerp(sx,650,eio(p))-22).toFixed(1)}px;top:${(lerp(300,50,p)-22-Math.sin(p*Math.PI)*36).toFixed(1)}px;font-size:44px;line-height:1;opacity:${(Math.sin(p*Math.PI)*on).toFixed(3)}">⚡</div>`;}
  h+=V.card(84,600,912,480,1,c,44,'overflow:hidden')+POP((t-te+0.2)/0.4)+POP((t-ts+0.25)/0.4);
  h+=V.chip(84,1388,'Бөх нь сулраад хазайна',(t-ts+0.1)/0.4,RED,38);
  return h;
},
s3(t,d,si){
  const tc=W(si,'цусанд'),tt=W(si,'тэмээний'),tz=W(si,'зууван'),tw=W(si,'их'),th=W(si,'хагардаггүй'),tx=th-0.15;
  let h=TITLE(t+0.25,84,330,[['Усны нууц','lt',56,'',0.05],['Цусанд','bd',124,`color:${RED}`,tc+0.3]]);
  // intro: a drop of water turns into a drop of blood
  const io=eo((t+0.1)/0.4)*(1-eo((t-tt+0.4)/0.3)),bl=eo((t-tc+0.1)/0.35);
  h+=`<div class="a" style="left:400px;top:700px;width:280px;height:280px;opacity:${io.toFixed(3)}"><div style="position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(closest-side,rgba(${Math.round(lerp(80,255,bl))},${Math.round(lerp(170,50,bl))},${Math.round(lerp(255,40,bl))},.3),transparent)"></div>
    <div style="position:absolute;inset:0;font-size:280px;line-height:1;opacity:${(1-bl).toFixed(3)};transform:scale(${lerp(1,.8,bl).toFixed(3)})">💧</div><div style="position:absolute;inset:0;font-size:280px;line-height:1;opacity:${bl.toFixed(3)};transform:scale(${lerp(.8,1.06,bl).toFixed(3)})">🩸</div></div>`+POP((t-tc+0.1)/0.35);
  // two cells drink a lot of water: the round one bursts, the oval one holds
  const sw=eo((t-tw+0.2)/0.9),bu=eo((t-tx)/0.35),ok=eo((t-tx-0.1)/0.35);
  const drops=on=>[0,1,2].map(j=>{const p=((t-tw)*1.3+j/3)%1;return `<div style="position:absolute;left:${150+j*42}px;top:${(60+p*110).toFixed(1)}px;font-size:46px;line-height:1;opacity:${(Math.sin(p*Math.PI)*on).toFixed(3)}">💧</div>`;}).join('');
  let a=RBC(215,232,92,92,sw*.34+bu*.25,1-bu);
  for(let i=0;i<10;i++){const an=i*0.628+0.3,r=40+170*bu;
    a+=`<div style="position:absolute;left:${(215+Math.cos(an)*r-12).toFixed(1)}px;top:${(232+Math.sin(an)*r*.8-12).toFixed(1)}px;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF9A8A,#C81408);opacity:${(bu*(1-eo((t-tx-0.3)/0.5))).toFixed(3)}"></div>`;}
  a+=`<div style="position:absolute;left:135px;top:152px;width:160px;height:160px;font-size:160px;line-height:1;opacity:${(bu*(1-eo((t-tx-0.4)/0.4))).toFixed(3)};transform:scale(${lerp(.5,1.15,bu).toFixed(3)})">💥</div>`;
  a+=drops(clamp((t-tw)/0.3)*(1-bu))+`<div class="bd" style="position:absolute;left:0;right:0;top:392px;text-align:center;font-size:40px;line-height:1;color:${bu>.5?RED:'#fff'}">${bu>.5?'Хагарна':'Дугуй'}</div>`+BADGE((t-tx-0.05)/0.3,RED,'✗');
  let b=RBC(215,232,128,74,sw*.24,1)+drops(clamp((t-tw)/0.3)*(1-ok))+`<div class="bd" style="position:absolute;left:0;right:0;top:392px;text-align:center;font-size:40px;line-height:1;color:${ok>.5?GREEN:GOLD}">${ok>.5?'Хагардаггүй':'Зууван'}</div>`+BADGE((t-tx-0.2)/0.3,GREEN,'✓');
  const card=(x,cap,col,k,inner,on)=>V.card(x,610,430,470,k,`<div class="meta" style="position:absolute;left:30px;top:26px;font-size:22px;color:${col}">${cap}</div>${inner}`,40,on?`box-shadow:0 0 60px ${col}55,inset 0 0 0 2px ${col}`:'');
  h+=card(84,'Хүний эс','rgba(255,255,255,.75)',(t-tt+0.1)/0.45,a,false)+card(566,'Тэмээний эс',GOLD,(t-tt-0.25)/0.45,b,t>tz)+POP((t-tx)/0.35);
  h+=V.chip(84,1388,'Зууван эс их ус уухад хагардаггүй',(t-th+0.1)/0.4,RED,38);
  return h;
},
s4(t,d,si){
  const tl=W(si,'литр'),f=eo((t-0.35)/2.3),L=Math.round(100*f);
  let h=TITLE(t+0.25,84,330,[['Нэг уухдаа','lt',56,'',0.05],['~10 минутад','bd',118,'',0.15]]);
  h+=CAM(84,650,420,(t+0.1)/0.5,true);
  let c=`<div style="position:absolute;left:0;right:0;bottom:0;height:${(f*86).toFixed(1)}%;background:linear-gradient(180deg,#6FC3FF,#1F6FE0);box-shadow:0 0 60px rgba(60,160,255,.55)"><div style="position:absolute;left:-10%;right:-10%;top:-13px;height:26px;border-radius:50%;background:#9AD8FF;opacity:.85;transform:translateX(${(Math.sin(t*2.2)*12).toFixed(1)}px)"></div></div>`;
  for(let i=0;i<7;i++){const p=(t*0.5+rnd(i+11))%1;c+=`<div style="position:absolute;left:${(40+rnd(i+3)*320).toFixed(0)}px;bottom:${(p*f*80).toFixed(1)}%;width:${10+rnd(i+7)*14}px;height:${10+rnd(i+7)*14}px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6);opacity:${(Math.sin(p*Math.PI)*.7*clamp(f*3)).toFixed(3)}"></div>`;}
  c+=`<div class="meta" style="position:absolute;left:30px;top:26px;font-size:22px">Уусан ус</div>
    <div style="position:absolute;left:0;right:0;top:160px;text-align:center"><span class="bd" style="display:inline-block;font-size:128px;line-height:1;text-shadow:0 6px 26px rgba(0,30,90,.55)">${L}${f>=1?'+':''}</span><div class="bd" style="font-size:46px;line-height:1;margin-top:8px;text-shadow:0 4px 18px rgba(0,30,90,.55)">литр</div></div>`;
  h+=V.card(590,600,406,490,(t+0.15)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Нэг уухдаа 100 гаруй литр',(t-tl+0.2)/0.4,BLU,38);
  return h;
},
s5(t,d,si){
  const tg=W(si,'гаргахдаа'),tb=W(si,'буцааж'),th=W(si,'хэмнэдэг');
  const X=520,Y=600,Z=480,nx=X+.10*Z,ny=Y+.262*Z;                    // camel box and its nostril
  const out=eo((t-tg+0.2)/1.3),back=eio((t-tb+0.1)/1.2);
  let h=TITLE(t+0.25,84,330,[['Амьсгалаас ч','lt',56,'',0.05],['Ус хэмнэнэ','bd',124,`color:${BLU}`,0.15]]);
  h+=CAM(X,Y,Z,(t+0.1)/0.5,false,0);
  // the breath leaves the nose as vapour, then is drawn back in
  for(let i=0;i<9;i++){const fi=(i+1)/9,ds=(8+390*fi)*out*(1-back),sz=(46+112*fi)*lerp(1,.4,back);
    h+=VAP(nx-ds,ny-6-ds*.1+Math.sin(fi*5+t*1.6)*22*out*(1-back),sz,out*(1-.9*back)*(.55+.45*fi));}
  // what was saved
  const sv=eo((t-th+0.15)/0.35);
  h+=`<div class="a" style="left:150px;top:742px;width:190px;height:190px;opacity:${sv.toFixed(3)};transform:scale(${lerp(.5,1,sv).toFixed(3)})"><div style="position:absolute;inset:-25%;border-radius:50%;background:radial-gradient(closest-side,rgba(80,170,255,.3),transparent)"></div><div style="font-size:190px;line-height:1;filter:drop-shadow(0 12px 18px rgba(0,0,0,.45))">💧</div>
    <div style="position:absolute;right:-18px;top:-10px;width:72px;height:72px;border-radius:50%;background:${GREEN};display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:800;box-shadow:0 0 26px ${GREEN}88">✓</div></div>`+POP((t-th+0.15)/0.35);
  h+=V.chip(84,1388,'Хамраараа уурыг буцааж шингээнэ',(t-tb+0.1)/0.4,BLU,38);
  return h;
},
cta(t,d,si){
  // teaser for the next video: why is the sea salty?
  const tm=W(si,'биднийг'),tq=W(si,'яагаад'),o=1-eo((t-tm+0.55)/0.3);
  let h='';
  [[468,575,-12,0,118],[600,545,10,.18,96]].forEach(([x,y,r,dl,fs])=>{const k=eo((t-tq-dl+0.1)/0.25);
    h+=`<div class="a" style="left:${x}px;top:${(y-Math.abs(Math.sin((t-tq-dl)*5))*12).toFixed(1)}px;font-size:${fs}px;line-height:1;opacity:${(k*o).toFixed(3)};transform:rotate(${r}deg) scale(${lerp(.4,1,k).toFixed(3)})">❓</div>`;});
  return h+CTA(t,si,['Далай яагаад','давстай вэ?',null,'🌊']);
},
});
scenes.hook.mood='#FFB02E';scenes.hook.moodOp=.14;scenes.s1.mood='#FFB02E';scenes.s1.moodOp=.12;scenes.s2.mood='#FF2A1A';scenes.s2.moodOp=.12;scenes.s3.mood='#FF2A1A';scenes.s4.mood='#2F8CFF';scenes.s4.moodOp=.14;scenes.s5.mood='#2F8CFF';scenes.s5.moodOp=.12;
