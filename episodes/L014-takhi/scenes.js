// L014 — Тахь хэрхэн устаад, эргэж ирсэн бэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A',VIO='#A77BFF',ORA='#FF8A3D',CU='#FF8A4C',COAL='#B9B9C6',URN='#5BE36A';
const DONUT=(cx,cy,r,sw,frac,k,col,app,f0=0)=>{const C=2*Math.PI*r,f=frac*eo(clamp(k)),S=2*(r+sw);
  return `<svg class="a" style="left:${cx-r-sw}px;top:${cy-r-sw}px;overflow:visible;${ap(app)}" width="${S}" height="${S}">${f0?'':`<circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${sw}"/>`}<circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="${f0?'butt':'round'}" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(${-90+360*f0} ${r+sw} ${r+sw})" style="filter:drop-shadow(0 0 18px ${col})"/></svg>`};
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const FADE=(op,inner)=>`<div class="a" style="inset:0;opacity:${clamp(op)}">${inner}</div>`;
const SRC=(x,y,txt,k,fs=23)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=20;
  return `<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(k*4)}" width="1920" height="1080"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></svg>`};
const ICARD=(x,y,w,h,k,e,l,s,col,es=130)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.1+es+22}px;text-align:center;font-size:${Math.min(40,(w-40)/(l.length*.66)).toFixed(1)}px;white-space:nowrap;${V.grad(col)}">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.1+es+80}px;text-align:center;font-size:28px;white-space:nowrap;opacity:.85">${s}</div>`:''}`);
const ROW4=(items,t,y=440,w=400,h=300)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*425,y,w,h,(t-at)/0.4,e,l,s,col,120)).join('');
const ROW3=(items,t,y=400,w=540,h=340)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*580,y,w,h,(t-at)/0.4,e,l,s,col,130)).join('');
const TL=(t,x,y,w,items,fs=84)=>{const k=eo(clamp((t+0.3)/0.8));let h=`<div class="a" style="left:${x}px;top:${y}px;width:${w*k}px;height:6px;border-radius:3px;background:rgba(255,255,255,.28)"></div>`;
  items.forEach(([f,yr,lb,col,at])=>{const a=(t-at)/0.4,cx=x+w*f;h+=`<div class="a" style="left:${cx-16}px;top:${y-13}px;width:32px;height:32px;border-radius:50%;background:${col};box-shadow:0 0 28px ${col};${ap(a)}"></div><div class="a bd" style="left:${cx-220}px;top:${y-fs*1.5}px;width:440px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;${V.grad(col)};${ap(a)}">${yr}</div><div class="a lt" style="left:${cx-230}px;top:${y+42}px;width:460px;text-align:center;font-size:34px;line-height:1.2;${ap(a)}">${lb}</div>`});return h};
const BIGN=(x,y,n,k,col)=>`<div class="a bd" style="left:${x}px;top:${y}px;width:170px;height:170px;border-radius:44px;display:flex;align-items:center;justify-content:center;font-size:120px;line-height:1;color:#0b0d14;background:${col};box-shadow:0 0 60px ${col}88;${ap(k)}">${n}</div>`;
const MNV={type:'merc',box:[[87.5,41.3],[120,52.3]],rect:[960,220,860,540]};
const SAND='#E0A458';
const MNMAP=(v,extra)=>MAP(v,{[MN]:{fill:'#3a56c8',op:.42,stroke:'rgba(255,255,255,.75)',sw:2,glow:10}},extra,50);
const BZ=[103.73,44.14],UT=[100.6,43.5],NM=[101.05,43.48],TS=[103.3,44.23],GV=[103,43.6];
const ZONE=(P,p,t,k,col=GOLD,r=74)=>PT(P,p,r*eo(clamp(k))*(1+.04*Math.sin(t*2.4)),col,30,.3*clamp(k))+PT(P,p,9,'#fff',14,clamp(k));
const SITE=(P,p,t,k,name,col=GOLD,dy=-56)=>ZONE(P,p,t,k,col,36)+LBL(P,p,name,0,dy,30,'#fff',clamp(k*1.6),'middle',800);
const GOBI=(P,t,k)=>PT(P,GV,150*eo(clamp(k))*(1+.03*Math.sin(t*2)),SAND,40,.32*clamp(k))+PT(P,[107.5,44.2],100*eo(clamp(k)),SAND,40,.26*clamp(k))+PT(P,[98.5,44],90*eo(clamp(k)),SAND,40,.24*clamp(k));
const HU=[105.9,47.7],TT=[93.6,45.4],HT=[94.1,47.9],UBP=[106.9,47.9];
const DOTS=(x,y,n,cols,gap,r,col,t,at)=>{let h='';for(let i=0;i<n;i++)h+=`<div class="a" style="left:${x+(i%cols)*gap}px;top:${y+Math.floor(i/cols)*gap}px;width:${r}px;height:${r}px;border-radius:50%;background:${col};box-shadow:0 0 18px ${col}88;${ap((t-at-i*0.03)/0.3)}"></div>`;return h};

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const ts=W(si,'сүүлчийн'),tn=W(si,'түүнээс'),tx=W(si,'хашаанд');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'МОНГОЛЫН ГОВЬ',v:'1969',unit:'он',col:GOLD,fs:170});
  h+=V.emo(1380,230,320,'🐴',(t-ts)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,470,'👀 Сүүлчийн зэрлэг тахийг харжээ',(t-ts)/0.4,GOLD,44);
  h+=V.chip(114,600,'🌾 Байгальд нэг ч тахь үлдээгүй',(t-tn)/0.4,RED,44);
  h+=V.chip(114,730,'🚧 Зөвхөн амьтны хүрээлэнгийн хашаанд',(t-tx+0.8)/0.4,BLU,44);
  return h;
},
c0b1(t,d,si){
  const tm=W(si,'мянга'),tb=W(si,'байгальд');
  let h=MNMAP(MNV,(P)=>SITE(P,HU,t,(t-tm)/0.8,'ХУСТАЙ',GREEN)+SITE(P,TT,t,(t-tm-0.3)/0.8,'ТАХИЙН ТАЛ',GOLD,70)+SITE(P,HT,t,(t-tm-0.6)/0.8,'ХОМЫН ТАЛ',BLU));
  h+=HEAD(t,110,150,[['Харин өнөөдөр','lt',50,'',-0.6]]);
  h+=V.stat(110,230,(t-tm+0.3)/0.45,{meta:'МОНГОЛЫН ТАЛ НУТАГТ',v:'≈1000',unit:'тахь',col:GOLD,fs:150});
  h+=V.chip(114,560,'❓ Байгальд устсан амьтан',(t-tb)/0.4,RED,42);
  h+=V.txt(110,680,'ЯАЖ ЭРГЭЖ ИРСЭН БЭ?',(t-tb-0.8)/0.45,{col:GOLD,fs:72});
  return h;
},
c0b2(t,d){return STING(t,d);},
// ---------------- 1. True wild horse ----------------
c1b0(t,d,si){
  const tb=W(si,'биеэр'),ts=W(si,'шаргал'),td=W(si,'дэл'),tn=W(si,'нуруугаа');
  let h=HEAD(t,110,150,[['Тахь бол жирийн адуу биш','lt',54,'',-0.6]]);
  h+=V.emo(1340,260,380,'🐴',(t+0.2)/0.5,{glow:'rgba(255,210,26,.22)'});
  h+=V.chip(114,270,'📏 Биеэр намхан, бадриун',(t-tb)/0.4,BLU,44);
  h+=V.chip(114,400,'🟡 Шаргал зүстэй',(t-ts)/0.4,GOLD,44);
  h+=V.chip(114,530,'⬆️ Дэл нь богино, босоо',(t-td)/0.4,GREEN,44);
  h+=V.chip(114,660,'➖ Нуруугаа дагасан хар зураастай',(t-tn)/0.4,COAL,44);
  return h;
},
c1b1(t,d,si){
  const tg=W(si,'гэрийн'),tt=W(si,'тахь'),to=W(si,'өөрөөр');
  let h=HEAD(t,110,150,[['Гол ялгаа — биеийн эсэд','lt',54,'',-0.6]]);
  h+=V.stat(110,250,(t-tg)/0.45,{meta:'🐎 ГЭРИЙН АДУУ',v:'64',unit:'хромосом',col:BLU,fs:180});
  h+=V.stat(1000,250,(t-tt)/0.45,{meta:'🐴 ТАХЬ',v:'66',unit:'хромосом',col:GOLD,fs:180});
  h+=V.chip(114,700,'🧬 Ойр төрөл боловч өөр амьтан',(t-to)/0.4,GREEN,46);
  return h;
},
c1b2(t,d,si){
  const th=W(si,'харин'),ts=W(si,'сүүлчийн');
  let h=HEAD(t,110,150,[['Зэрлэг адуу бүр жинхэнэ зэрлэг биш','lt',54,'',-0.6]]);
  h+=ICARD(110,250,820,400,(t-0.4)/0.4,'🐎','Америкийн мустанг','Зэрлэгшсэн гэрийн адуу',BLU,150);
  h+=ICARD(990,250,820,400,(t-th)/0.4,'🐴','Тахь','Хэзээ ч бүрэн номхроогүй',GOLD,150);
  h+=V.txt(110,720,'СҮҮЛЧИЙН ЖИНХЭНЭ ЗЭРЛЭГ АДУУ',(t-ts)/0.45,{col:GOLD,fs:84});
  return h;
},
// ---------------- 2. To Europe ----------------
c2b0(t,d,si){
  const tn=W(si,'николай'),ta=W(si,'арьс'),tg=W(si,'гурван'),tp=W(si,'пржевальскийн');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'ТӨВ АЗИ',v:'1878',unit:'он',col:GOLD,fs:160});
  h+=V.emo(1420,220,280,'🧭',(t-tn)/0.5,{glow:'rgba(80,170,255,.2)'});
  h+=V.chip(114,460,'🧭 Оросын аялагч Николай Пржевальский',(t-tn)/0.4,BLU,42);
  h+=V.chip(114,570,'💀 Тахийн арьс, гавлын ясыг авч буцсан',(t-ta)/0.4,COAL,42);
  h+=V.chip(114,680,'📘 1881: шинэ зүйл гэж бүртгэсэн',(t-tg)/0.4,GREEN,42);
  h+=V.txt(110,790,'«ПРЖЕВАЛЬСКИЙН АДУУ»',(t-tp)/0.45,{col:GOLD,fs:76});
  return h;
},
c2b1(t,d,si){
  const tm=W(si,'мянга'),ta=W(si,'амьтны'),tt=W(si,'том'),tu=W(si,'унагыг');
  let h=HEAD(t,110,150,[['Европт их сонирхол төрсөн','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tm)/0.45,{meta:'ОРЧИМ',v:'1900',unit:'он',col:GOLD,fs:150});
  h+=V.emo(1400,240,300,'🐴',(t-tu)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,540,'🏛️ Амьтны хүрээлэн, цуглуулагчид хүн илгээв',(t-ta)/0.4,BLU,42);
  h+=V.chip(114,655,'❌ Том тахийг барих боломжгүй',(t-tt)/0.4,RED,42);
  h+=V.chip(114,770,'🐴 Тиймээс унагыг нь барьдаг байв',(t-tu)/0.4,GOLD,42);
  return h;
},
c2b2(t,d,si){
  const tk=W(si,'хэдэн'),to=W(si,'олонх'),tc=W(si,'цөөн'),ty=W(si,'яг');
  let h=HEAD(t,110,150,[['Говиос Европ хүртэл','lt',54,'',-0.6]]);
  h+=NODE(330,340,'🏜️ Говь',(t+0.2)/0.4,SAND,46)+ARR(520,340,1180,340,(t-tk)/0.9,'#fff',6)+NODE(1400,340,'🏰 Европ',(t-tk-0.6)/0.4,BLU,46);
  h+=`<div class="a lt" style="left:560px;top:262px;width:600px;text-align:center;font-size:36px;white-space:nowrap;${ap((t-tk)/0.4)}">хэдэн мянган километр</div>`;
  h+=V.chip(114,480,'💔 Олонх нь замдаа үхсэн',(t-to)/0.4,RED,44);
  h+=V.chip(114,600,'✅ Цөөн хэд нь л амьд хүрсэн',(t-tc)/0.4,GREEN,44);
  h+=V.txt(110,740,'ЭДГЭЭР УНАГА ХОЖИМ ТАХИЙГ АВАРНА',(t-ty)/0.45,{col:GOLD,fs:72});
  return h;
},
// ---------------- 3. Extinct in the wild ----------------
c3b0(t,d,si){
  const ta=W(si,'агнаж'),tm=W(si,'мал'),tx=W(si,'хатуу');
  let h=HEAD(t,110,150,[['XX зуун: зэрлэг тахь хурдан цөөрсөн','lt',54,'',-0.6]]);
  h+=ROW3([['🏹','Ан','Хүмүүс агнаж байв',RED,ta-0.4],['🐑','Мал олширсон','Бэлчээр, усыг эзэлсэн',GOLD,tm],['❄️','Хатуу өвөл','Хэд дараалан болсон',BLU,tx]],t,290,540,360);
  h+=V.chip(114,720,'📉 Тахийн тоо жилээс жилд буурсан',(t-tx-1.4)/0.4,RED,44);
  return h;
},
c3b1(t,d,si){
  const ta=W(si,'алслагдсан'),tb=W(si,'баруун'),tz=W(si,'зүүнгарын');
  let h=MNMAP(MNV,(P)=>SITE(P,TT,t,(t-tz)/0.8,'ЗҮҮНГАРЫН ГОВЬ',ORA,70));
  h+=HEAD(t,110,150,[['Тахь шахагдсаар…','lt',50,'',-0.6]]);
  h+=V.chip(114,250,'🏜️ Алслагдсан, хуурай газар руу',(t-ta)/0.4,SAND,42);
  h+=V.chip(114,380,'📍 Монголын баруун өмнөд зах',(t-tb)/0.4,BLU,42);
  h+=V.txt(110,530,'ЗҮҮНГАРЫН ГОВЬ',(t-tz)/0.45,{col:ORA,fs:88});
  h+=V.chip(114,680,'Сүүлчийн хоргодох газар',(t-tz-0.9)/0.4,GOLD,42);
  return h;
},
c3b2(t,d,si){
  const tg=W(si,'ганц'),td=W(si,'дараа'),tu=W(si,'устсан');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'ЗҮҮНГАРЫН ГОВЬ',v:'1969',unit:'он',col:GOLD,fs:160});
  h+=V.emo(1400,220,300,'🐴',(t-tg)/0.5,{glow:'rgba(255,40,30,.18)'});
  h+=V.chip(114,460,'👀 Монголын эрдэмтэн ганц азарга харсан',(t-tg)/0.4,BLU,42);
  h+=V.chip(114,575,'🔎 Олон удаа хайсан — дахин олоогүй',(t-td)/0.4,COAL,42);
  h+=V.txt(110,710,'БАЙГАЛЬД УСТСАН',(t-tu+0.6)/0.45,{col:RED,fs:110});
  return h;
},
// ---------------- 4. Twelve ----------------
c4b0(t,d,si){
  const td=W(si,'дэлхийн'),tg=W(si,'гуч');
  let h=HEAD(t,110,150,[['Амьтны хүрээлэнд ч хүнд байв','lt',54,'',-0.6]]);
  h+=V.chip(114,260,'💥 Дэлхийн II дайн: олон тахь үхсэн',(t-td)/0.4,RED,44);
  h+=V.stat(110,410,(t-tg+0.5)/0.45,{meta:'ДАЙНЫ ДАРАА · ДЭЛХИЙ ДАЯАР',v:'≈30',unit:'тахь',col:RED,fs:200});
  h+=DOTS(1060,440,30,10,72,44,GOLD,t,tg-0.3);
  return h;
},
c4b1(t,d,si){
  const ta=W(si,'арван'),tn=W(si,'нэг');
  let h=HEAD(t,110,150,[['Тэдний ч бүгд нь төл өгөөгүй','lt',54,'',-0.6]]);
  h+=V.stat(110,250,(t-ta+0.4)/0.45,{meta:'ӨНӨӨГИЙН БҮХ ТАХИЙН ӨВӨГ',v:'≈12',unit:'тахь',col:GOLD,fs:210});
  for(let i=0;i<12;i++)h+=V.emo(1010+(i%4)*200,230+Math.floor(i/4)*170,140,'🐴',(t-ta-i*0.07)/0.35);
  h+=V.chip(114,770,'⚠️ Нэг амьтны хувь заяа — 12-хон толгой',(t-tn)/0.4,RED,44);
  return h;
},
c4b2(t,d,si){
  const tm=W(si,'мянга'),tu=W(si,'угийн'),ts=W(si,'солилцдог'),te=W(si,'хэрэв'),tl=W(si,'лайк'),tsb=W(si,'бүртгүүл');
  let a=HEAD(t,110,150,[['Аюул: ойр төрлийн үржил','lt',54,'',-0.6]]);
  a+=V.stat(110,230,(t-tm)/0.45,{meta:'ПРАГИЙН АМЬТНЫ ХҮРЭЭЛЭН',v:'1959',unit:'оноос',col:GOLD,fs:150});
  a+=V.emo(1420,240,280,'📖',(t-tu)/0.5,{glow:'rgba(255,210,26,.2)'});
  a+=V.chip(114,550,'📖 Дэлхийн бүх тахийн угийн бичиг',(t-tu)/0.4,BLU,44);
  a+=V.chip(114,680,'🔁 Хүрээлэнгүүд тахиа солилцдог болсон',(t-ts)/0.4,GREEN,44);
  let h=FADE(1-(t-te+0.5)/0.35,a);
  if(t>te-0.2){h+=HEAD(t-te+0.2,110,200,[['Ийм түүх сонирхолтой байна уу?','lt',60,'',0]]);h+=V.likesub(t,tl,tsb,114,460,56);}
  return h;
},
// ---------------- 5. Plan ----------------
c5b0(t,d,si){
  const tm=W(si,'мянга',1),tx=W(si,'хашаанд'),tc=W(si,'чоно'),to=W(si,'өвөл');
  let h=HEAD(t,110,150,[['1980-аад он','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tm+0.3)/0.45,{meta:'ХҮРЭЭЛЭНГҮҮДЭД',v:'≈1000',unit:'тахь',col:GREEN,fs:150});
  h+=V.emo(1420,240,280,'🚧',(t-tx)/0.5);
  h+=V.chip(114,540,'🚧 Бүгд хашаанд төрж, хашаанд өссөн',(t-tx)/0.4,RED,42);
  h+=V.chip(114,655,'🐺 Чоно хараагүй',(t-tc)/0.4,COAL,42);
  h+=V.chip(114,770,'❄️ Өвөл хоолоо өөрөө олж үзээгүй',(t-to)/0.4,BLU,42);
  return h;
},
c5b1(t,d,si){
  const t2=W(si,'хоёр'),th=W(si,'хустайн'),tg=W(si,'говийн');
  let h=MNMAP(MNV,(P)=>PT(P,UBP,8,'#fff',12,clamp((t-th)/0.4))+LBL(P,UBP,'УБ',34,-18,26,'#fff',clamp((t-th)/0.4),'middle',700)+SITE(P,HU,t,(t-th)/0.8,'ХУСТАЙ',GREEN,62)+SITE(P,TT,t,(t-tg)/0.8,'ТАХИЙН ТАЛ',GOLD,70));
  h+=HEAD(t,110,150,[['Эх нутагт нь буцаах ажил','lt',50,'',-0.6]]);
  h+=V.chip(114,240,'🤝 Нидерланд · Герман · Монгол',(t-0.6)/0.4,BLU,40);
  h+=V.txt(110,380,'ХОЁР ГАЗАР',(t-t2)/0.45,{col:GOLD,fs:100});
  h+=V.chip(114,560,'⛰️ Хустайн нуруу · УБ-аас ≈100 км',(t-th)/0.4,GREEN,38);
  h+=V.chip(114,680,'🏜️ Говийн Тахийн тал',(t-tg)/0.4,GOLD,40);
  return h;
},
// ---------------- 6. 1992 ----------------
c6b0(t,d,si){
  const to=W(si,'онгоц'),ta=W(si,'арван'),tm=W(si,'мөн'),tx=W(si,'хорин');
  let h=V.stat(110,140,(t+0.3)/0.45,{meta:'6 ДУГААР САР · УЛААНБААТАР',v:'1992',unit:'он',col:GOLD,fs:150});
  h+=V.emo(1360,200,320,'✈️',(t-to)/0.5,{glow:'rgba(80,170,255,.22)'});
  h+=V.stat(110,420,(t-ta)/0.45,{meta:'ХУСТАЙН НУРУУНД',v:'16',unit:'тахь',col:GREEN,fs:130});
  h+=V.chip(114,700,'🏜️ Мөн зун: Говийн Тахийн талд анхны тахьнууд',(t-tm)/0.4,GOLD,40);
  h+=V.chip(114,805,'⏳ 23 жилийн дараа эх нутагтаа',(t-tx)/0.4,BLU,40);
  return h;
},
c6b1(t,d,si){
  const tn=W(si,'нэг'),tc=W(si,'цаг'),to=W(si,'өвс'),ts=W(si,'сүрэглэх');
  let h=HEAD(t,110,150,[['Шууд тавьж явуулаагүй','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-tn+0.3)/0.45,{meta:'ДАСГАХ ТОМ ХАШААНД',v:'1–2',unit:'жил',col:BLU,fs:170});
  h+=V.emo(1420,240,280,'🚧',(t-tn)/0.5);
  h+=V.chip(114,640,'🌦️ Цаг агаар',(t-tc)/0.4,BLU,44)+V.chip(560,640,'🌾 Өвс ус',(t-to)/0.4,GREEN,44)+V.chip(930,640,'🐎 Сүрэглэх зан',(t-ts)/0.4,GOLD,44);
  return h;
},
c6b2(t,d,si){
  const ta=W(si,'анхны'),tn=W(si,'наян'),tz=W(si,'аажмаар');
  let h=HEAD(t,110,150,[['Хашааны хаалга нээгдэв','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'АНХНЫ УНАГА ТӨРСӨН',(t-ta)/0.45,{col:GREEN,fs:88});
  h+=V.emo(1420,260,300,'🐴',(t-ta)/0.5,{glow:'rgba(59,209,111,.22)'});
  h+=V.stat(110,400,(t-tn+0.5)/0.45,{meta:'1992–2000 · ХУСТАЙД АВЧИРСАН',v:'84',unit:'тахь',col:GOLD,fs:160});
  h+=V.chip(114,760,'📈 Аажмаар өсөж эхэлсэн',(t-tz)/0.4,GREEN,44);
  return h;
},
// ---------------- 7. Gobi test ----------------
c7b0(t,d,si){
  const tz=W(si,'зуд'),t1=W(si,'зуун'),t2=W(si,'дөчин'),tn=W(si,'нэг');
  let h=HEAD(t,110,150,[['2009–2010 оны өвөл','lt',54,'',-0.6]]);
  h+=V.txt(110,222,'ХҮНД ЗУД',(t-tz+0.4)/0.45,{col:BLU,fs:120});
  h+=V.emo(1500,150,220,'❄️',(t-tz+0.4)/0.5,{glow:'rgba(80,170,255,.25)'});
  h+=V.stat(110,410,(t-t1)/0.45,{meta:'ГОВИЙН ТАХИЙН ТАЛД',v:'138',unit:'тахь',col:GOLD,fs:150});
  h+=ARR(700,570,860,570,(t-t2+0.3)/0.5,'#fff',8);
  h+=V.stat(930,410,(t-t2)/0.45,{meta:'АМЬД ҮЛДСЭН',v:'49',unit:'тахь',col:RED,fs:150});
  h+=V.chip(114,770,'💔 Нэг өвөл сүргийн гуравны хоёрыг авсан',(t-tn)/0.4,RED,44);
  return h;
},
c7b1(t,d,si){
  const tb=W(si,'бүх'),th=W(si,'хустайн'),tg=W(si,'говийн'),tx=W(si,'хомын');
  let h=MNMAP(MNV,(P)=>SITE(P,HU,t,(t-th)/0.8,'ХУСТАЙ',GREEN)+SITE(P,TT,t,(t-tg)/0.8,'ТАХИЙН ТАЛ',GOLD,70)+SITE(P,HT,t,(t-tx)/0.8,'ХОМЫН ТАЛ',BLU));
  h+=HEAD(t,110,150,[['Чухал сургамж','lt',50,'',-0.6]]);
  h+=V.txt(110,222,'НЭГ ГАЗАРТ',(t-tb)/0.45,{fs:72})+V.txt(110,310,'БАЙЛГАЖ БОЛОХГҮЙ',(t-tb-0.3)/0.45,{col:RED,fs:72});
  h+=V.chip(114,480,'⛰️ Хустайн нуруу',(t-th)/0.4,GREEN,40);
  h+=V.chip(114,595,'🏜️ Говийн Тахийн тал',(t-tg)/0.4,GOLD,40);
  h+=V.chip(114,710,'🇫🇷 Хомын тал · 2004 оноос',(t-tx)/0.4,BLU,40);
  return h;
},
c7b2(t,d,si){
  const tp=W(si,'прагийн'),t2=W(si,'хоёр'),tc=W(si,'цэргийн'),ts=W(si,'сүргийг');
  let h=HEAD(t,110,150,[['Тусламж зогсоогүй','lt',54,'',-0.6]]);
  h+=NODE(330,360,'🇨🇿 Прага',(t-tp)/0.4,BLU,46)+ARR(540,360,1160,360,(t-tc)/0.9,'#fff',6)+NODE(1380,360,'🏜️ Говь',(t-tc-0.6)/0.4,SAND,46);
  h+=V.emo(770,210,150,'✈️',(t-tc)/0.5);
  h+=V.chip(114,520,'📅 2011 оноос',(t-t2)/0.4,GOLD,44);
  h+=V.chip(114,640,'✈️ Цэргийн онгоцоор шинэ тахь зөөдөг',(t-tc)/0.4,BLU,44);
  h+=V.chip(114,760,'🐴 Сүргийг сэлбэсээр байна',(t-ts)/0.4,GREEN,44);
  return h;
},
// ---------------- 8. Today ----------------
c8b0(t,d,si){
  const tm=W(si,'мянга'),t4=W(si,'дөрвөн'),td=W(si,'дэлхий');
  let h=HEAD(t,110,150,[['Өнөөдөр','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tm+0.3)/0.45,{meta:'МОНГОЛД · БАЙГАЛЬД',v:'≈1000',unit:'тахь',col:GOLD,fs:170});
  h+=V.emo(1400,220,300,'🇲🇳',(t-tm)/0.5);
  h+=V.stat(110,590,(t-t4)/0.45,{meta:'ҮҮНЭЭС ХУСТАЙД',v:'400+',col:GREEN,fs:120});
  h+=V.stat(820,590,(t-td)/0.45,{meta:'ДЭЛХИЙ ДАЯАР · ХҮРЭЭЛЭНТЭЙ НИЙТ',v:'2500+',col:BLU,fs:120});
  return h;
},
c8b1(t,d,si){
  const tu=W(si,'урьд'),t2=W(si,'хоёр'),tn=W(si,'нэр'),tb=W(si,'буцаж');
  let h=HEAD(t,110,150,[['Олон улсын улаан ном','lt',54,'',-0.6]]);
  h+=ICARD(110,250,760,380,(t-tu)/0.4,'💀','Байгальд устсан','Урьд нь',RED,150);
  h+=ARR(895,440,1025,440,(t-t2)/0.5,GOLD,8);
  h+=ICARD(1050,250,760,380,(t-t2)/0.4,'🌱','Устах аюултай','2011 оноос',GOLD,150);
  h+=V.chip(114,680,'✅ Нэр нь аймаар ч — сайн мэдээ',(t-tn)/0.4,GREEN,44);
  h+=V.chip(114,795,'💎 Жагсаалтаас буцаж гарсан амьтан тун цөөн',(t-tb)/0.4,BLU,42);
  return h;
},
c8b2(t,d,si){
  const t2=W(si,'хоёр'),tk=W(si,'курт'),td=W(si,'дөчин'),ti=W(si,'ингэснээр');
  let h=V.stat(110,150,(t-t2+0.3)/0.45,{meta:'АМЕРИК · ШИНЭ АРГА',v:'2020',unit:'он',col:GOLD,fs:160});
  h+=V.emo(1400,230,300,'🧬',(t-tk)/0.5,{glow:'rgba(167,123,255,.25)'});
  h+=V.chip(114,470,'🐴 «Курт» гэдэг унага төрсөн',(t-tk)/0.4,GOLD,44);
  h+=V.chip(114,590,'🧊 40 жил хөлдөөсөн эсээс хувилсан',(t-td)/0.4,BLU,44);
  h+=V.chip(114,710,'🧬 Удамд шинэ цус нэмэх боломж',(t-ti)/0.4,VIO,44);
  return h;
},
// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const tu=W(si,'устсан'),ta=W(si,'арван'),tm=W(si,'мянга'),to=W(si,'өнөөдөр'),te=W(si,'энэ'),tx=W(si,'хамгийн');
  let h=HEAD(t,110,150,[['Тахийн туулсан зам','lt',54,'',-0.6]]);
  h+=TL(t,200,430,1500,[[0.05,'1969','Байгальд устсан',RED,tu-0.5],[0.35,'12','Өвгөөс дахин үржсэн',GOLD,ta],[0.65,'1992','Эх нутагтаа ирсэн',BLU,tm],[0.95,'≈1000','Өнөөдөр Монголд',GREEN,to]],84);
  h+=V.chip(114,640,'🌍 Устсан амьтныг эргүүлж авчирсан',(t-te)/0.4,BLU,44);
  h+=V.txt(110,760,'ХАМГИЙН АМЖИЛТТАЙ ЖИШЭЭНИЙ НЭГ',(t-tx)/0.45,{col:GOLD,fs:78});
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чи тахийг нүдээрээ харсан уу? 💬',tq:0,next:['Говь яагаад','үлэг гүрвэлийн',' эрдэнэсийн сан бэ?']});},
});
