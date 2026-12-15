// L006 — Монгол төгрөг яагаад сулардаг вэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A';
// ring chart: frac of the ring filled (grows with k), optional centre html
const DONUT=(cx,cy,r,sw,frac,k,col,app)=>{const C=2*Math.PI*r,f=frac*eo(clamp(k)),S=2*(r+sw);
  return `<svg class="a" style="left:${cx-r-sw}px;top:${cy-r-sw}px;overflow:visible;${ap(app)}" width="${S}" height="${S}"><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${sw}"/><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${r+sw} ${r+sw})" style="filter:drop-shadow(0 0 18px ${col})"/></svg>`};
// centred glass label
const NODE=(x,y,txt,k,col,fs=36,on=1)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;${on?`box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col}`:''};${ap(k)}"><i style="width:${fs*.4}px;height:${fs*.4}px;background:${col};box-shadow:0 0 ${fs*.5}px ${col}"></i>${txt}</div></div>`;
const RATE=[[1992,40],[1994,420],[1997,794],[2008,1166],[2009,1437],[2013,1818],[2014,1970],[2017,2378],[2025,3545]];
// four pillars (chapter 7): lit = which are active, at = cue times
const PILLARS=(t,at,lit)=>[['1','🌐','Экспортоо төрөлжүүлэх','мах · ноолуур · аялал · IT',GREEN],['2','🏭','Импортоо орлуулах','шатахуун · хүнс',BLU],['3','🏦','Сайн жилд хуримтлуулах','валютын нөөц · сан',GOLD],['4','🎯','Инфляцаа барих','итгэл → төгрөгийн хадгаламж',RED]]
  .map(([n,e,l,s,c],i)=>{const on=lit[i];return V.card(110+i*432,410,410,440,(t-at[i])/0.45,`<div class="bd" style="position:absolute;left:30px;top:22px;font-size:64px;${V.grad(c)}">${n}</div><div style="position:absolute;right:28px;top:30px;font-size:120px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:30px;right:24px;top:190px;font-size:42px;line-height:1.12;white-space:normal">${l}</div><div class="lt" style="position:absolute;left:30px;right:24px;bottom:30px;font-size:28px;line-height:1.2;opacity:.8">${s}</div>`,34,on?`box-shadow:0 0 50px ${c}44,inset 0 0 0 2px ${c}aa`:'filter:saturate(.35) brightness(.7)')}).join('');

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tn=W(si,'өнөөдөр'),tx=W(si,'наян');
  const k=eio(clamp((t-tn-0.1)/2.4)),v=lerp(40,3545,k);
  let h=HEAD(t,110,186,[['1 ам.доллар =','lt',64,'',0]]);
  h+=V.txt(104,292,V.num(v)+' ₮',(t-0.3)/0.5,{col:k>0.01?RED:GREEN,fs:220});
  h+=V.chip(114,560,k<0.5?'1992 оны дунд · албан ханш':'Өнөөдөр · 2025 оны дундаж',(t-0.6)/0.4,k<0.5?GREEN:RED,36);
  h+=V.emo(1200,150,440,'💵',(t-0.2)/0.6,{glow:'rgba(60,200,110,.28)'});
  h+=V.stat(1200,640,(t-tx)/0.5,{v:'×88',col:RED,fs:170,label:'гучаад жилийн дотор'});
  return h;
},
c0b1(t,d,si){
  const tq=W(si,'яагаад'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  let h=HEAD(t,110,186,[['Ханш өсөх бүрд','lt',56,'',0],['ҮНЭ ӨСНӨ','bd',130,`color:${RED}`,0.3]]);
  [['⛽','Шатахуун','шатахуун'],['📱','Гар утас','утас'],['🚗','Машин','машин'],['💊','Эм','эм']].forEach(([e,l,w],i)=>{const at=W(si,w);
    h+=V.card(110+i*432,430,410,250,(t-at)/0.4,`<div style="position:absolute;left:30px;top:34px;font-size:120px;line-height:1">${e}</div><div class="bd" style="position:absolute;right:34px;top:40px;font-size:90px;line-height:1;${V.grad(RED)}">↑</div><div class="bd" style="position:absolute;left:34px;bottom:30px;font-size:44px">${l}</div>`);});
  const out=1-eo((t-tl+0.5)/0.3);
  h+=`<div class="a" style="inset:0;opacity:${out}">`+V.chip(114,740,'Яагаад? Зогсоох арга бий юу?',(t-tq)/0.4,GOLD,38)+'</div>';
  h+=V.likesub(t,tl,tsb,114,740,44);
  return h;
},
c0b2(t,d){return STING(t,d);},

// ---------------- 1. History ----------------
c1b0(t,d,si){
  const tz=W(si,'зөвлөлтийн'),tm=W(si,'мөнгөн');
  let h=HEAD(t,110,186,[['Анхны төгрөг','lt',56,'',0],['1925','bd',220,`color:${GOLD}`,0.3]]);
  h+=V.chip(114,500,'12-р сар · Монголын анхны үндэсний мөнгө',(t-0.9)/0.4,GOLD,34);
  h+=V.card(1040,200,780,250,(t-tz)/0.45,`<div class="meta" style="position:absolute;left:38px;top:30px;font-size:25px">Тэр үед</div><div class="bd" style="position:absolute;left:38px;top:84px;font-size:72px;white-space:nowrap">1 төгрөг = 1 рубль</div><div class="lt" style="position:absolute;left:40px;bottom:26px;font-size:34px">Зөвлөлтийн рубльтэй тэнцүү</div>`);
  h+=V.card(1040,480,780,250,(t-tm)/0.45,`<div style="position:absolute;left:34px;top:46px;font-size:150px;line-height:1">🪙</div><div class="bd" style="position:absolute;left:230px;top:58px;font-size:110px;white-space:nowrap;${V.grad('#D8DDE6')}">18 г</div><div class="lt" style="position:absolute;left:236px;bottom:30px;font-size:36px">мөнгөн металл</div>`);
  return h;
},
c1b1(t,d,si){
  const tz=W(si,'зах'),t1=W(si,'дөчин'),t2=W(si,'дөрвөн'),t3=W(si,'долоон');
  const lock=1-eo((t-tz)/0.5);
  let h=HEAD(t,110,186,[['Социализмын үед','lt',56,'',0],['ХАНШИЙГ','bd',120,'',0.3],['ТӨР ТОГТООНО','bd',120,`color:${BLU}`,0.6]]);
  h+=`<div class="a" style="inset:0;opacity:${lock}">`+V.emo(1260,230,420,'🔒',(t-0.6)/0.5,{glow:'rgba(60,140,255,.3)'})+'</div>';
  h+=V.chip(114,580,'Зах зээлд шилжмэгц бодит байдал ил гарав',(t-tz)/0.4,RED,34);
  h+=`<div class="meta a" style="left:1060px;top:170px;font-size:27px;${ap((t-t1+0.2)/0.4)}">1 ам.доллар · төгрөгөөр</div>`;
  h+=V.vbars(t,1080,290,480,[['1992',40,'40₮',GREEN,t1],['1994',420,'420₮',GOLD,t2],['1997',794,'794₮',RED,t3]],850,{bw:200,gap:80});
  return h;
},

// ---------------- 2. What is an exchange rate ----------------
c2b0(t,d,si){
  const te=W(si,'эрэлт'),tc=W(si,'хямдарна'),tu=W(si,'үнэтэй');
  const tilt=lerp(0,-9,eo((t-tc)/0.6))+lerp(0,18,eo((t-tu)/0.6));
  let h=HEAD(t,110,186,[['Ханш гэдэг бол','lt',56,'',0],['ДОЛЛАРЫН','bd',140,`color:${GREEN}`,0.4],['ҮНЭ','bd',140,'',0.7]]);
  h+=`<div class="a" style="left:1080px;top:160px;width:700px;height:520px;${ap((t-te)/0.5)}">
    <div class="a" style="left:340px;top:150px;width:20px;height:330px;border-radius:10px;background:linear-gradient(180deg,#fff,#9a9aa2)"></div>
    <div class="a" style="left:230px;top:466px;width:240px;height:26px;border-radius:13px;background:#c9c9d0"></div>
    <div class="a" style="left:20px;top:140px;width:660px;height:300px;transform:rotate(${tilt}deg);transform-origin:350px 18px">
      <div class="a" style="left:0;top:8px;width:660px;height:18px;border-radius:9px;background:linear-gradient(90deg,${GREEN},#fff,${RED})"></div>
      <div class="a" style="left:-20px;top:26px;width:200px;height:200px;font-size:150px;line-height:1;text-align:center">💵</div>
      <div class="a bd" style="left:-40px;top:220px;width:240px;text-align:center;font-size:38px">ЭРЭЛТ</div>
      <div class="a" style="left:480px;top:26px;width:200px;height:200px;font-size:150px;line-height:1;text-align:center">🛒</div>
      <div class="a bd" style="left:440px;top:220px;width:280px;text-align:center;font-size:38px">НИЙЛҮҮЛЭЛТ</div></div></div>`;
  h+=V.chip(114,610,'Доллар их орж ирвэл → хямдарна',(t-tc)/0.4,GREEN,34);
  h+=V.chip(114,700,'Доллар их гарч явбал → үнэтэй',(t-tu)/0.4,RED,34);
  return h;
},
c2b1(t,d,si){
  const ti=[W(si,'экспорт'),W(si,'гадаадын'),W(si,'зээл'),W(si,'жуулчдаар')],to=[W(si,'импорт'),W(si,'өрийн'),W(si,'хуримтлал')],tb=W(si,'тэнцвэр');
  let h=`<div class="bd a" style="left:110px;top:160px;font-size:64px;${V.grad(GREEN)};${ap(t/0.4)}">ОРЖ ИРДЭГ ↓</div>`;
  h+=`<div class="bd a" style="left:1240px;top:160px;font-size:64px;${V.grad(RED)};${ap((to[0]-0.2>0?t-to[0]+0.2:t)/0.4)}">ГАРЧ ЯВДАГ ↑</div>`;
  ['📦 Экспорт','🏗️ Хөрөнгө оруулалт','🏦 Зээл','🧳 Жуулчид'].forEach((l,i)=>h+=V.chip(114,290+i*104,l,(t-ti[i])/0.4,GREEN,38));
  ['🛒 Импорт','📄 Гадаад өрийн төлбөр','💵 Долларын хадгаламж'].forEach((l,i)=>h+=V.chip(1244,290+i*104,l,(t-to[i])/0.4,RED,38));
  h+=V.emo(810,300,300,'🇲🇳',(t-0.3)/0.5,{bob:6});
  h+=NODE(960,760,'Энэ хоёрын тэнцвэр = ханш',(t-tb)/0.4,GOLD,44);
  return h;
},

c2b2(t,d,si){
  const tm=W(si,'арван'),ta=W(si,'нэг'),tb=W(si,'харин'),tc=W(si,'машин',3);
  const k=eio(clamp((t-tb-0.2)/1.6)),rate=lerp(2000,3500,k),mnt=10000*rate/1e6;
  let h=HEAD(t,110,186,[['Энгийн жишээ','lt',56,'',0],['ИЖИЛ МАШИН','bd',130,'',0.3]]);
  h+=V.emo(1120,150,330,'🚗',(t-0.3)/0.5,{glow:'rgba(255,255,255,.14)'});
  h+=V.stat(1100,500,(t-tm)/0.5,{meta:'Машины үнэ',v:'10 000 $',col:GREEN,fs:120});
  h+=V.card(110,470,880,300,(t-ta)/0.45,`<div class="meta" style="position:absolute;left:40px;top:34px;font-size:26px">Ханш · 1 $ =</div><div class="bd" style="position:absolute;left:38px;top:84px;font-size:96px;white-space:nowrap;${V.grad(k>0.02?RED:GREEN)}">${V.num(rate)} ₮</div><div class="lt" style="position:absolute;left:42px;bottom:34px;font-size:40px">→ машин <b style="font-weight:800">${mnt.toFixed(0)} сая ₮</b></div>`);
  h+=V.chip(114,800,'Машин өөрчлөгдөөгүй — төгрөг суларсан',(t-tc)/0.4,RED,34);
  return h;
},

// ---------------- 3. Coal & copper ----------------
c3b0(t,d,si){
  const tc=W(si,'хятад'),tn=W(si,'ганцхан');
  let h=HEAD(t,110,186,[['Экспортын','lt',56,'',0],['93%','bd',230,`color:${RED}`,0.4],['ЭРДЭС БҮТЭЭГДЭХҮҮН','bd',62,'',0.8]]);
  h+=`<div class="meta a" style="left:114px;top:560px;font-size:25px;${ap((t-1)/0.4)}">2024 оны эхний 8 сар</div>`;
  h+=DONUT(1400,440,230,64,0.933,(t-0.4)/1.6,RED,(t-0.3)/0.5)+V.emo(1290,330,220,'⛏️',(t-0.6)/0.5,{bob:0});
  h+=V.chip(114,640,'🇨🇳 Тэдний ~92% нь Хятад руу',(t-tc)/0.4,RED,36);
  h+=V.chip(114,736,'Нүүрс ганцаараа · экспортын 58% (2023)',(t-tn)/0.4,GOLD,36);
  return h;
},
c3b1(t,d,si){
  const tm=W(si,'хоёр'),th=W(si,'харин');
  let h=HEAD(t,110,186,[['Нүүрс, зэсийн үнэ','lt',56,'',0],['= ТӨГРӨГИЙН','bd',112,'',0.3],['ХУВЬ ЗАЯА','bd',112,`color:${GOLD}`,0.6]]);
  const draw=eio(clamp((t-0.4)/(Math.max(2,d-1.5)))),X0=1000,X1=1820,pts=n=>[...Array(61)].map((_,i)=>{const x=X0+(X1-X0)*i/60,y=430-Math.sin(i/60*Math.PI*2.6+0.4)*120-(i/60)*30;return `${i?'L':'M'}${x.toFixed(1)},${(y+n).toFixed(1)}`}).join('');
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;${ap((t-0.3)/0.5)}" width="1920" height="1080">
    <line x1="${X0}" x2="${X1}" y1="640" y2="640" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
    <path d="${pts(0)}" pathLength="1" fill="none" stroke="${GOLD}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${draw} 1" style="filter:drop-shadow(0 0 14px ${GOLD})"/>
    <path d="${pts(34)}" pathLength="1" fill="none" stroke="${GREEN}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${Math.max(0,draw-0.04)} 1" opacity=".9"/></svg>`;
  h+=pill(1004,680,'Нүүрс, зэсийн үнэ',(t-0.6)/0.4,GOLD,28)+pill(1420,680,'Төгрөг',(t-0.9)/0.4,GREEN,28);
  h+=V.chip(114,600,'📈 2010 онд төгрөг +15%',(t-tm)/0.4,GREEN,36);
  h+=V.chip(114,700,'📉 Үнэ унах · хил хаагдах → суларна',(t-th)/0.4,RED,36);
  return h;
},
c3b2(t,d,si){
  const tk=W(si,'ковидын'),ta=W(si,'арван'),tg=W(si,'гэтэл'),tn=W(si,'наян');
  let h=HEAD(t,110,186,[['Нүүрсний экспорт','lt',56,'',0],['САВЛАГАА','bd',150,`color:${RED}`,0.3]]);
  h+=V.chip(114,450,'🚧 Ковид · Хятад хилээ удаа дараа хаасан',(t-tk)/0.4,RED,34);
  h+=V.chip(114,546,'🏆 2024 · дээд амжилт',(t-tn-0.6)/0.4,GOLD,34);
  h+=`<div class="meta a" style="left:1110px;top:170px;font-size:27px;${ap((t-ta+0.2)/0.4)}">Нүүрсний экспорт · сая тонн</div>`;
  h+=V.vbars(t,1150,280,500,[['2021',16,'~16','rgba(255,255,255,.55)',ta],['2024',83.7,'83.7',GOLD,tn]],90,{bw:250,gap:130});
  return h;
},

// ---------------- 4. Import dependence ----------------
c4b0(t,d,si){
  const ts=W(si,'шатахууны'),tr=W(si,'оросоос'),tm=W(si,'машин');
  let h=HEAD(t,110,186,[['Өдөр бүр хэрэглэдэг зүйлээ','lt',50,'',0],['ГАДНААС','bd',150,'',0.3],['АВДАГ','bd',150,`color:${RED}`,0.6]]);
  h+=V.emo(1000,190,280,'⛽',(t-ts)/0.5,{glow:'rgba(255,200,40,.25)'});
  h+=V.stat(1320,180,(t-tr)/0.5,{meta:'Шатахууны бүтээгдэхүүн',v:'~95%',col:RED,fs:170,label:'🇷🇺 Оросоос'});
  ['🚗','📱','💊','🧱','🍞'].forEach((e,i)=>h+=V.emo(1060+i*150,600,120,e,(t-tm-i*0.25)/0.4));
  h+=`<div class="lt a" style="left:1064px;top:752px;font-size:34px;${ap((t-tm-1.2)/0.4)}">…бас гаднаас ирнэ</div>`;
  return h;
},
c4b1(t,d,si){
  const tl=W(si,'түлш'),td=W(si,'доллараар'),te=W(si,'эрэлт');
  let h=HEAD(t,110,186,[['Нийт импортын','lt',56,'',0],['~1/3 НЬ ТҮЛШ','bd',130,`color:${GOLD}`,tl||0.4]]);
  h+=DONUT(1420,430,220,60,1/3,(t-tl)/1.2,GOLD,(t-tl+0.2)/0.5)+V.emo(1325,335,190,'⛽',(t-tl)/0.5,{bob:0});
  h+=V.chip(114,520,'💵 Бүгдийг доллараар төлнө',(t-td)/0.4,GREEN,38);
  h+=V.chip(114,620,'Хэрэглээ ↑ → долларын эрэлт ↑',(t-te)/0.4,RED,38);
  return h;
},
c4b2(t,d,si){
  const cues=[W(si,'суларвал'),W(si,'импортын'),W(si,'инфляц'),W(si,'итгэх'),W(si,'доллар')],tu=W(si,'улам');
  const L=['₮ сулрах','Импорт үнэтэй','Инфляц ↑','Итгэл алдрах','$ худалдаж авна'],C=[RED,GOLD,RED,BLU,GREEN];
  let h=`<div class="bd a" style="left:0;right:0;top:150px;text-align:center;font-size:84px;${V.grad(RED)};${ap(t/0.4)}">ХОРТОЙ ТОЙРОГ</div>`;
  const cx=960,cy=620,R=262,spin=t*12;
  h+=`<svg class="a" style="left:${cx-R}px;top:${cy-R}px;overflow:visible;${ap((t-0.3)/0.5)}" width="${2*R}" height="${2*R}"><circle cx="${R}" cy="${R}" r="${R}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="4" stroke-dasharray="14 18" transform="rotate(${spin} ${R} ${R})"/></svg>`;
  h+=V.emo(cx-90,cy-90,180,'🔄',(t-tu)/0.4,{bob:0,extra:`transform:rotate(${t*40}deg)`});
  L.forEach((l,i)=>{const a=-Math.PI/2+i*2*Math.PI/5,on=t>cues[i]&&(i==4||t<cues[i+1]+0.6||t>tu);
    h+=NODE(cx+Math.cos(a)*R*1.18,cy+Math.sin(a)*R*0.98,l,(t-cues[i])/0.4,C[i],40,on);});
  return h;
},

// ---------------- 5. 2016 crisis ----------------
c5b0(t,d,si){
  const tc=W(si,'нүүрс'),th=W(si,'хорин'),tr=W(si,'хоёр',1),tw=W(si,'дэлхийн');
  let h=HEAD(t,110,186,[['2016 оны','lt',60,'',0],['ХЯМРАЛ','bd',190,`color:${RED}`,0.3]]);
  h+=V.chip(114,470,'📉 Нүүрс, зэсийн үнэ унав',(t-tc)/0.4,GOLD,32);
  h+=V.chip(114,560,'🌍 Тэр сард дэлхийн хамгийн их суларсан валют',(t-tw)/0.4,RED,32);
  h+=`<div class="meta a" style="left:1060px;top:170px;font-size:27px;${ap((t-th+0.2)/0.4)}">2016 оны 8-р сар · 23 өдөр дараалан</div>`;
  for(let i=0;i<23;i++)h+=`<div class="a" style="left:${1060+(i%8)*92}px;top:${226+Math.floor(i/8)*92}px;width:76px;height:76px;border-radius:16px;background:linear-gradient(180deg,#ff6a5a,${RED});box-shadow:0 0 22px ${RED}66;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;${ap((t-th-i*0.06)/0.25,10)}">↓</div>`;
  h+=V.stat(1060,520,(t-tr)/0.5,{meta:'18-ны өдөр',v:'2 272 ₮',col:RED,fs:150,label:'= 1 ам.доллар'});
  return h;
},
c5b1(t,d,si){
  const tb=W(si,'бодлогын'),ta=W(si,'арван'),tg=W(si,'гэвч'),tn=W(si,'арваннэг');
  let h=HEAD(t,110,186,[['Монголбанк','lt',56,'',0],['БОДЛОГЫН ХҮҮ','bd',110,'',0.3],['+4.5 НЭГЖ','bd',110,`color:${GOLD}`,ta||0.8]]);
  h+=V.vbars(t,1120,290,470,[['Өмнө',10.5,'10.5%','rgba(255,255,255,.55)',tb],['Шинэ',15,'15%',GOLD,ta]],16,{bw:240,gap:130});
  h+=V.chip(114,540,'…гэвч уналт зогссонгүй',(t-tg)/0.4,RED,36);
  h+=V.stat(114,640,(t-tn)/0.5,{meta:'11-р сар',v:'2 400+ ₮',col:RED,fs:120});
  return h;
},
c5b2(t,d,si){
  const tz=W(si,'засгийн'),te=W(si,'ерэн'),tf=W(si,'эцэст'),tv=W(si,'таван');
  let h=HEAD(t,110,186,[['Доллараар авсан өр','lt',56,'',0],['ОГЦОМ ӨСӨВ','bd',130,`color:${RED}`,0.4]]);
  h+=V.stat(1140,190,(t-te)/0.5,{meta:'Засгийн газрын өр · ДНБ-ий',v:'≈90%',col:RED,fs:200});
  h+=V.card(110,470,860,330,(t-tf)/0.5,`<div class="meta" style="position:absolute;left:40px;top:34px;font-size:26px">2017 · ОУВС тэргүүтэй түншүүд</div><div style="position:absolute;left:36px;top:92px;display:flow-root"><div class="bd" style="font-size:112px;line-height:1;white-space:nowrap;${V.grad(GOLD)};${ap((t-tv)/0.4,0)}">5.5 тэрбум $</div></div><div class="lt" style="position:absolute;left:42px;bottom:30px;font-size:36px">санхүүжилтийн багц</div>`);
  h+=V.emo(1420,520,280,'🏦',(t-tz)/0.5,{glow:'rgba(255,210,40,.22)'});
  return h;
},

// ---------------- 6. Inflation gap ----------------
c6b0(t,d,si){
  const tm=W(si,'монголбанк'),ta=W(si,'америкийн');
  let h=HEAD(t,110,186,[['Хямралгүй жилүүдэд ч','lt',56,'',0],['ИНФЛЯЦЫН','bd',130,'',0.3],['ЗӨРҮҮ','bd',130,`color:${GOLD}`,0.6]]);
  h+=V.card(1040,200,780,260,(t-tm)/0.45,`<div style="position:absolute;left:34px;top:56px;font-size:140px;line-height:1">🇲🇳</div><div class="meta" style="position:absolute;left:230px;top:44px;font-size:25px">Монголбанкны зорилт</div><div class="bd" style="position:absolute;left:226px;top:94px;font-size:120px;white-space:nowrap;${V.grad(RED)}">6 ± 2%</div>`);
  h+=V.card(1040,500,780,260,(t-ta)/0.45,`<div style="position:absolute;left:34px;top:56px;font-size:140px;line-height:1">🇺🇸</div><div class="meta" style="position:absolute;left:230px;top:44px;font-size:25px">Америкийн төв банкны зорилт</div><div class="bd" style="position:absolute;left:226px;top:94px;font-size:120px;white-space:nowrap;${V.grad(BLU)}">2%</div>`);
  return h;
},
c6b1(t,d,si){
  const ta=W(si,'америкт'),tv=W(si,'тэгвэл'),te=W(si,'энэ');
  const y=lerp(0,10,eio(clamp((t-ta-0.3)/3))),m=100*Math.pow(1.07,y),u=100*Math.pow(1.025,y);
  let h=HEAD(t,110,186,[['Жишээ нь','lt',56,'',0],['🍞 ТАЛХ','bd',140,'',0.3]]);
  h+=`<div class="meta a" style="left:114px;top:400px;font-size:26px;${ap((t-0.4)/0.4)}">Таамаг · 100-гаас эхэлбэл · ${Math.round(y)} жилийн дараа</div>`;
  h+=V.vbars(t,1120,300,440,[['🇲🇳 +7%/жил',m,Math.round(m)+'',RED,0.5],['🇺🇸 +2.5%/жил',u,Math.round(u)+'',BLU,ta]],210,{bw:240,gap:140});
  h+=V.chip(114,470,'Төгрөгийн худалдан авах чадвар илүү хурдан буурна',(t-tv)/0.4,RED,32);
  h+=V.chip(114,566,'Зөрүүг ханш нөхнө → доллар үнэтэй болно',(t-te)/0.4,GOLD,32);
  return h;
},
c6b2(t,d,si){
  const tg=W(si,'гадаадад'),tj=W(si,'жуулчдыг'),th=W(si,'харин'),tc=W(si,'хүүхдээ'),td=W(si,'доллараар');
  let h=HEAD(t,110,150,[['Сул төгрөг бүх хүнд муу биш','bd',72,'',0]]);
  h+=`<div class="bd a" style="left:110px;top:300px;font-size:52px;${V.grad(GREEN)};${ap((t-tg+0.2)/0.4)}">АШИГТАЙ ✓</div>`;
  h+=`<div class="bd a" style="left:1010px;top:300px;font-size:52px;${V.grad(RED)};${ap((t-th+0.2)/0.4)}">ХОХИРОЛТОЙ ✗</div>`;
  h+=V.chip(114,400,'🏭 Гадаадад бараа зардаг компани',(t-tg)/0.4,GREEN,36)+V.chip(114,500,'🧳 Аялал жуулчлал',(t-tj)/0.4,GREEN,36);
  h+=V.chip(1014,400,'🛒 Гадаадын бараа',(t-th)/0.4,RED,36)+V.chip(1014,500,'🎓 Гадаадад сургах',(t-tc)/0.4,RED,36)+V.chip(1014,600,'💵 Доллараар зээл авсан',(t-td)/0.4,RED,36);
  return h;
},

// ---------------- 7. How to strengthen ----------------
c7b0(t,d,si){
  const t1=W(si,'нэгдүгээрт'),t2=W(si,'хоёрдугаарт');
  let h=HEAD(t,110,186,[['Төгрөгийг бэхжүүлэх','lt',56,'',0],['4 АЛХАМ','bd',120,`color:${GREEN}`,0.3]]);
  h+=PILLARS(t,[t1,t2,0.8,0.9],[t>t1&&t<t2+0.3,t>t2,0,0]);
  return h;
},
c7b1(t,d,si){
  const t3=W(si,'гуравдугаарт'),t4=W(si,'дөрөвдүгээрт');
  let h=HEAD(t,110,186,[['Төгрөгийг бэхжүүлэх','lt',56,'',-1],['4 АЛХАМ','bd',120,`color:${GREEN}`,-1]]);
  h+=PILLARS(t,[-1,-1,-1,-1],[0,0,t>t3-0.2&&t<t4+0.3,t>t4]);
  return h;
},

// ---------------- 8. What we can do ----------------
c8b0(t,d,si){
  const to=W(si,'орлого'),tj=W(si,'жишээ'),td=W(si,'дотоодын');
  let h=HEAD(t,110,186,[['Иргэний хувьд','lt',56,'',0],['ЮУ ХИЙЖ','bd',130,'',0.3],['БОЛОХ ВЭ?','bd',130,`color:${GREEN}`,0.6]]);
  h+=V.card(1040,190,780,250,(t-to)/0.45,`<div style="position:absolute;left:34px;top:50px;font-size:140px;line-height:1">⚖️</div><div class="bd" style="position:absolute;left:220px;top:58px;right:30px;font-size:46px;line-height:1.12;white-space:normal">Орлого, зээлээ нэг валютаар</div>`);
  h+=V.card(1040,470,780,250,(t-tj)/0.45,`<div style="position:absolute;left:34px;top:50px;font-size:140px;line-height:1">⚠️</div><div class="bd" style="position:absolute;left:220px;top:52px;right:30px;font-size:40px;line-height:1.15;white-space:normal">Төгрөгийн цалин + долларын зээл = эрсдэл</div>`);
  h+=V.chip(114,640,'🇲🇳 Дотоодын бүтээгдэхүүн сонгох',(t-td)/0.4,GREEN,38);
  return h;
},

// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const tm=W(si,'манай'),th=W(si,'харин'),td=W(si,'дээр'),tt=W(si,'толь');
  let h=HEAD(t,110,186,[['Төгрөг яагаад сулардаг вэ?','lt',60,'',0]]);
  h+=V.chip(114,320,'💵 Доллар олох эх үүсвэр цөөхөн, хэлбэлзэлтэй',(t-tm)/0.4,GOLD,36);
  h+=V.chip(114,416,'🛒 Доллар зарцуулах хэрэгцээ байнга өндөр',(t-th)/0.4,RED,36);
  h+=V.chip(114,512,'📈 Үнийн өсөлт түншүүдээсээ өндөр',(t-td)/0.4,RED,36);
  h+=V.txt(110,640,'ХАНШ = ТОЛЬ',(t-tt)/0.5,{col:GOLD,fs:150});
  h+=V.emo(1330,200,440,'🪞',(t-tt)/0.6,{glow:'rgba(255,210,60,.25)'});
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Төгрөгийг юу хамгийн их бэхжүүлэх вэ? 💬',tq:0,next:['Хүн яагаад ажлаа','хойшлуулдаг',' вэ?']});},
});
SC.c0b2.sting=true;SC.c9b1.nocap=false;
SC.c5b0.mood=SC.c5b1.mood=SC.c5b2.mood='#C00000';SC.c5b0.moodOp=SC.c5b1.moodOp=SC.c5b2.moodOp=.22;
SC.c3b0.mood=SC.c3b1.mood=SC.c3b2.mood='#B8860B';SC.c3b0.moodOp=SC.c3b1.moodOp=SC.c3b2.moodOp=.14;
SC.c7b0.mood=SC.c7b1.mood='#1f9a50';SC.c7b0.moodOp=SC.c7b1.moodOp=.1;
