// L007 — Хүн яагаад ажлаа хойшлуулдаг вэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A',PINK='#FF7AB8',VIO='#A77BFF';
// ring chart: frac of the ring filled (grows with k)
const DONUT=(cx,cy,r,sw,frac,k,col,app)=>{const C=2*Math.PI*r,f=frac*eo(clamp(k)),S=2*(r+sw);
  return `<svg class="a" style="left:${cx-r-sw}px;top:${cy-r-sw}px;overflow:visible;${ap(app)}" width="${S}" height="${S}"><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${sw}"/><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${r+sw} ${r+sw})" style="filter:drop-shadow(0 0 18px ${col})"/></svg>`};
// centred glass label
const NODE=(x,y,txt,k,col,fs=36,on=1)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;${on?`box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col}`:''};${ap(k)}"><i style="width:${fs*.4}px;height:${fs*.4}px;background:${col};box-shadow:0 0 ${fs*.5}px ${col}"></i>${txt}</div></div>`;
// card content: emoji at left, bold label at right (vertically centred)
const ROW=(e,l,fs=52,es=120)=>`<div style="position:absolute;left:32px;top:50%;transform:translateY(-50%);font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:${es+64}px;right:28px;top:50%;transform:translateY(-50%);font-size:${fs}px;line-height:1.12;white-space:normal">${l}</div>`;
const FADE=(op,inner)=>`<div class="a" style="inset:0;opacity:${clamp(op)}">${inner}</div>`;
const SRC=(x,y,txt,k,fs=23)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
// "method n of 3" scenes share one headline block
const METHOD=(t,n,a,b,col,at=0)=>HEAD(t,110,186,[[`Батлагдсан арга · ${n} / 3`,'lt',52,'',at],[a,'bd',130,'',at+0.3],[b,'bd',130,`color:${col}`,at+0.6]]);

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const t1=W(si,'өрөөгөө'),t2=W(si,'хөргөгчөө'),t3=W(si,'утсаа'),tk=W(si,'хийх'),te=W(si,'эхэлж'),tq=W(si,'танил');
  const dim=eo((t-t1)/0.6);
  let h=HEAD(t,110,186,[['Маргааш','lt',64,'',0],['ШАЛГАЛТТАЙ','bd',120,`color:${RED}`,0.3]]);
  h+=`<div class="a" style="inset:0;opacity:${1-.35*dim};filter:saturate(${1-.6*dim})">`+V.emo(120,420,230,'📚',(t-0.5)/0.5,{glow:'rgba(255,60,40,.22)'})+'</div>';
  [['🧹','Өрөөгөө цэвэрлэнэ',t1],['🧊','Хөргөгчөө шалгана',t2],['📱','Утсаа гүйлгэнэ',t3]].forEach(([e,l,at],i)=>h+=V.card(1040,180+i*204,780,180,(t-at)/0.4,ROW(e,l,46,116)));
  h+=V.chip(400,440,'Хийхээ мэдэж байгаа…',(t-tk)/0.4,GOLD,38);
  h+=V.chip(400,540,'…хэрнээ эхэлж чаддаггүй',(t-te)/0.4,RED,38);
  h+=V.txt(110,720,'Танил уу?',(t-tq)/0.5,{fs:120});
  return h;
},
c0b1(t,d,si){
  const t1=W(si,'наяас'),t2=W(si,'насанд'),tz=W(si,'залхуу'),tn=W(si,'үгүй'),tb=W(si,'тархи'),ts=W(si,'сэтгэл'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  const x=eo((t-tn)/0.35),out=1-eo((t-tl+0.5)/0.3);
  let h=HEAD(t,110,186,[['Ажлаа хойшлуулдаг хүмүүс','lt',56,'',0]]);
  h+=V.stat(110,280,(t-t1)/0.5,{meta:'Оюутнуудын',v:'80–95%',col:RED,fs:180});
  h+=V.stat(1040,280,(t-t2)/0.5,{meta:'Насанд хүрэгчдийн · архаг',v:'15–20%',col:GOLD,fs:180});
  h+=SRC(114,530,'Steel · Psychological Bulletin · 2007',(t-t2-0.6)/0.4,22);
  h+=FADE(out,V.txt(110,610,'ЗАЛХУУРАЛ УУ?',(t-tz)/0.4,{fs:96})
    +`<div class="a" style="left:100px;top:662px;width:${860*x}px;height:10px;border-radius:5px;background:${RED};box-shadow:0 0 22px ${RED}"></div>`
    +V.chip(1044,596,'🧠 Тархи',(t-tb)/0.4,BLU,40)+V.chip(1330,596,'💓 Сэтгэл хөдлөл',(t-ts)/0.4,RED,40));
  h+=V.likesub(t,tl,tsb,114,620,46);
  return h;
},
c0b2(t,d){return STING(t,d);},

// ---------------- 1. An ancient trouble ----------------
c1b0(t,d,si){
  const to=W(si,'одоогоос'),tg=W(si,'грекийн'),th=W(si,'хесиод'),tq=W(si,'ажлаа');
  let h=HEAD(t,110,186,[['Шинэ асуудал биш','lt',56,'',0],['~2 700 ЖИЛ','bd',150,`color:${GOLD}`,to]]);
  h+=V.emo(1330,150,360,'🏛️',(t-tg)/0.6,{glow:'rgba(255,210,60,.22)'});
  h+=V.chip(114,470,'Грекийн яруу найрагч Хесиод',(t-th)/0.4,GOLD,36);
  h+=V.card(110,590,1700,250,(t-tq)/0.5,`<div class="bd" style="position:absolute;left:44px;top:26px;font-size:130px;line-height:1;${V.grad(GOLD)}">“</div><div class="bd" style="position:absolute;left:150px;top:62px;font-size:54px;white-space:nowrap">Ажлаа маргааш, нөгөөдөр гэж бүү хойшлуул</div><div class="meta" style="position:absolute;left:154px;bottom:36px;font-size:24px">Хесиод · «Ажил ба өдрүүд» · МЭӨ 700 орчим он</div>`);
  return h;
},
c1b1(t,d,si){
  const tl=W(si,'латин'),t1=W(si,'урагш'),t2=W(si,'маргаашийн'),t3=W(si,'бүтсэн'),tm=W(si,'маргааш',1),th=W(si,'төрөлхтөн');
  const WORD=(x,w,lat,mn,col,at)=>V.card(x,300,w,280,(t-at)/0.45,`<div class="bd" style="position:absolute;left:40px;top:42px;font-size:118px;line-height:1;white-space:nowrap;${V.grad(col)}">${lat}</div><div class="lt" style="position:absolute;left:44px;bottom:34px;font-size:46px;white-space:nowrap">«${mn}»</div>`);
  let h=HEAD(t,110,170,[['Нэр томьёо нь латин хэлнээс','lt',56,'',0]]);
  h+=WORD(110,480,'PRO','урагш',BLU,t1);
  h+=`<div class="bd a" style="left:616px;top:372px;font-size:110px;line-height:1;${ap((t-t2+0.1)/0.4)}">+</div>`;
  h+=WORD(720,820,'CRASTINUS','маргаашийн',GOLD,t2);
  h+=V.emo(1600,300,250,'📜',(t-tl)/0.5,{glow:'rgba(255,210,60,.18)'});
  h+=V.txt(110,630,'PROCRASTINARE',(t-t3)/0.5,{col:RED,fs:112});
  h+=V.chip(1130,650,'= «маргааш руу түлхэх»',(t-tm)/0.4,GOLD,40);
  h+=V.chip(114,800,'⏳ Хүн төрөлхтөн ажлаа хойшлуулж эхлээд тун удаж байна',(t-th)/0.4,RED,34);
  return h;
},

// ---------------- 2. Not laziness ----------------
c2b0(t,d,si){
  const tz=W(si,'залхуу',1),ts=W(si,'санаа'),th=W(si,'харин'),tx=W(si,'хүсэж'),e1=W(si,'аяга'),e2=W(si,'ширээгээ'),e3=W(si,'имэйлээ'),tv=W(si,'зөвхөн');
  const LINE=(y,txt,k,col)=>`<div class="lt" style="position:absolute;left:44px;top:${y}px;font-size:42px;white-space:nowrap;${ap(k)}"><b style="font-weight:800;color:${col}">${txt[0]}</b>${txt.slice(1)}</div>`;
  let h=HEAD(t,110,150,[['Хойшлуулах ≠ залхуурах','bd',84,'',0]]);
  h+=V.card(110,290,800,540,(t-tz+0.3)/0.45,`<div style="position:absolute;left:40px;top:36px;font-size:150px;line-height:1">😴</div><div class="bd" style="position:absolute;left:226px;top:74px;font-size:66px;white-space:nowrap">ЗАЛХУУРАЛ</div>`
    +LINE(250,'✗ Юу ч хийхийг хүсдэггүй',(t-tz)/0.4,RED)+LINE(330,'✗ Түүндээ санаа ч зовдоггүй',(t-ts)/0.4,RED));
  h+=V.card(1010,290,800,540,(t-th+0.3)/0.45,`<div style="position:absolute;left:40px;top:36px;font-size:150px;line-height:1">😰</div><div class="bd" style="position:absolute;left:226px;top:74px;font-size:66px;white-space:nowrap;${V.grad(GOLD)}">ХОЙШЛУУЛАЛТ</div>`
    +LINE(250,'✓ Хийхийг үнэхээр хүсдэг',(t-tx)/0.4,GREEN)
    +[['🍽️',e1],['🗂️',e2],['📧',e3]].map(([e,at],i)=>`<div style="position:absolute;left:${44+i*150}px;top:326px;font-size:110px;line-height:1;${ap((t-at)/0.35)}">${e}</div>`).join('')
    +`<div class="bd" style="position:absolute;left:44px;top:464px;font-size:42px;white-space:nowrap;color:${RED};${ap((t-tv)/0.4)}">✗ Гол ажлаа л хийдэггүй</div>`);
  return h;
},
c2b1(t,d,si){
  const tp=W(si,'пирс'),t1=W(si,'өөртөө'),t2=W(si,'төлөвлөсөн'),t3=W(si,'сайн'),tu=W(si,'утгагүй'),ty=W(si,'яагаад');
  let h=HEAD(t,110,170,[['Тодорхойлолт','lt',56,'',0]]);
  h+=SRC(114,256,'Пирс Стил · Калгарийн их сургууль · 2007',(t-tp)/0.4,25);
  h+=V.card(110,320,1700,330,(t-t1+0.2)/0.5,`<div class="lt" style="position:absolute;left:54px;top:42px;font-size:64px;white-space:nowrap;${ap((t-t1)/0.4)}">Өөртөө муу болно гэдгийг <b style="font-weight:800;color:${RED}">мэдсээр байж</b>,</div>
    <div class="lt" style="position:absolute;left:54px;top:130px;font-size:64px;white-space:nowrap;${ap((t-t2)/0.4)}">төлөвлөсөн ажлаа</div>
    <div class="bd" style="position:absolute;left:54px;top:216px;font-size:76px;white-space:nowrap;${V.grad(GOLD)};${ap((t-t3)/0.4)}">сайн дураараа хойшлуулах</div>`);
  h+=V.chip(114,710,'🤷 Утгагүй мэт… гэвч бид өдөр бүр хийдэг',(t-tu)/0.4,GOLD,38);
  h+=V.txt(1220,676,'ЯАГААД?',(t-ty)/0.4,{col:RED,fs:136});
  return h;
},

// ---------------- 3. An emotional problem ----------------
c3b0(t,d,si){
  const tp=W(si,'тимоти'),tc=W(si,'цагаа'),ts=W(si,'сэтгэл'),f1=W(si,'уйтгартай'),f2=W(si,'хэцүү'),f3=W(si,'чадахгүй'),tb=W(si,'тархи');
  const off=eo((t-ts)/0.5);
  let h=HEAD(t,110,186,[['Асуудал нь','lt',56,'',0],['ЦАГ БИШ','bd',124,'',tc],['СЭТГЭЛ ХӨДЛӨЛ','bd',98,`color:${RED}`,ts]]);
  h+=SRC(114,530,'Тимоти Пичил · Карлтоны их сургууль, Канад',(t-tp)/0.4,23);
  h+=`<div class="a" style="inset:0;opacity:${1-.6*off};filter:saturate(${1-.8*off})">`+V.emo(1090,160,230,'⏰',(t-tc)/0.5)+'</div>';
  h+=V.emo(1470,150,260,'💓',(t-ts)/0.5,{glow:'rgba(255,60,60,.3)'});
  [['😩','Уйтгартай',f1],['😣','Хэцүү',f2],['😰','Айдас',f3]].forEach(([e,l,at],i)=>h+=V.card(1040+i*266,470,250,270,(t-at)/0.4,`<div style="position:absolute;left:0;right:0;top:30px;text-align:center;font-size:130px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:28px;text-align:center;font-size:${l.length>10?27:34}px;white-space:nowrap">${l}</div>`));
  h+=V.chip(114,620,'🧠 Тархи үүнээс даруй салахыг хүснэ',(t-tb)/0.4,RED,36);
  return h;
},
c3b1(t,d,si){
  const c=[0.2,W(si,'утсаа'),W(si,'сайхан'),W(si,'шагнал')],tg=W(si,'гэхдээ'),tx=W(si,'хугацаа'),tm=W(si,'гэмших'),tz=W(si,'зуршил');
  const L=['😣 Таагүй мэдрэмж','📱 Утсаа авна','😌 Түр тайвшрал','🎁 Тархи: «шагнал!»'],C=[RED,BLU,GREEN,GOLD];
  const PX=[320,850,850,320],PY=[350,350,690,690],AR=[['→',592,350],['↓',850,520],['←',592,690],['↑',320,520]];
  let h=HEAD(t,110,150,[['Зугтах гогцоо','bd',84,'',0]]);
  const hab=eo((t-tz)/0.4);
  L.forEach((l,i)=>{const on=t>c[i]&&(i==3||t<c[i+1]+0.5||t>tz);h+=NODE(PX[i],PY[i],l,(t-c[i])/0.4,C[i],34,on);});
  AR.forEach(([a,x,y],i)=>{const at=i<3?c[i+1]:c[3]+1.2;h+=`<div class="bd a" style="left:${x-40}px;top:${y-40}px;width:80px;height:80px;text-align:center;font-size:64px;line-height:80px;opacity:${.75*eo((t-at+0.25)/0.3)}">${a}</div>`;});
  h+=FADE(1-hab,V.emo(585-75,520-75,150,'🔄',(t-c[3])/0.4,{bob:0,extra:`transform:rotate(${t*40}deg)`}));
  h+=`<div class="bd a" style="left:${585-170}px;top:${520-36}px;width:340px;text-align:center;font-size:66px;line-height:1;${V.grad(GOLD)};${ap((t-tz)/0.4)}">ЗУРШИЛ</div>`;
  [['📄','Ажил хаашаа ч алга болоогүй',tg],['⏳','Хугацаа нь ойртоно',tx],['😔','Гэмших сэтгэл нэмэгдэнэ',tm]].forEach(([e,l,at],i)=>h+=V.card(1190,290+i*186,630,164,(t-at)/0.4,ROW(e,l,38,96)));
  return h;
},

// ---------------- 4. Traces in the brain ----------------
c4b0(t,d,si){
  const ty=W(si,'2018'),tn=W(si,'хоёр'),tm=W(si,'соронзон'),ta=W(si,'амигдала'),tf=W(si,'айдас'),tb=W(si,'том');
  const g=eo((t-tb)/0.6),pu=1+.18*Math.sin(t*4),r=lerp(26,40,g)*pu;
  let h=HEAD(t,110,186,[['Тархин дахь','lt',56,'',0],['УЛ МӨР','bd',150,`color:${BLU}`,0.3]]);
  h+=V.chip(114,452,'🇩🇪 2018 · Германы судлаачид',(t-ty)/0.4,BLU,36);
  h+=V.stat(110,560,(t-tn)/0.5,{meta:'Соронзон резонансын шинжилгээ',v:'264',col:BLU,fs:170,unit:'хүн'});
  h+=V.emo(1170,150,470,'🧠',(t-tm+0.6)/0.6,{glow:'rgba(60,140,255,.25)',bob:0});
  h+=`<div class="a" style="left:${1420-r}px;top:${452-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;background:radial-gradient(circle,#fff 0,${RED} 45%,rgba(255,31,31,0) 72%);box-shadow:0 0 ${40+30*g}px ${RED};${ap((t-ta)/0.4,0)}"></div>`;
  h+=V.chip(1060,670,'🔴 Амигдала · айдас, түгшүүр',(t-tf+0.6)/0.4,RED,36);
  h+=V.chip(1060,766,'Ажлаа тааруу эхлүүлдэг хүмүүст арай том',(t-tb)/0.4,GOLD,32);
  return h;
},
c4b1(t,d,si){
  const tk=W(si,'хянадаг'),ts=W(si,'сул'),tt=W(si,'таамаглаж'),c1=W(si,'санаа'),c2=W(si,'эргэлзэж'),c3=W(si,'хойшлуулдаг'),tg=W(si,'гэхдээ'),ti=W(si,'ихрүүдийн'),tb=W(si,'бараг'),tu=W(si,'үлдсэн');
  const p2=eo((t-tg)/0.5),fl=.35+.3*Math.sin(t*9)*Math.sin(t*2.3);
  let a=HEAD(t,110,186,[['Амигдала ↔ үйлдлээ хянах хэсэг','lt',44,'',0],['ХОЛБОО','bd',130,'',ts-0.3],['СУЛ','bd',130,`color:${RED}`,ts]]);
  a+=`<svg class="a" style="left:0;top:0;overflow:visible;${ap((t-0.3)/0.5)}" width="1920" height="1080"><line x1="1310" y1="380" x2="1560" y2="380" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 28" opacity="${t>ts?fl:.9}"/></svg>`;
  a+=`<div class="a" style="left:1080px;top:270px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a7a,${RED} 70%);box-shadow:0 0 70px ${RED}88;${ap((t-0.4)/0.4)}"></div><div class="bd a" style="left:1040px;top:516px;width:300px;text-align:center;font-size:40px;${ap((t-0.4)/0.4)}">Амигдала</div>`;
  a+=`<div class="a" style="left:1570px;top:270px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#9fd0ff,${BLU} 70%);box-shadow:0 0 70px ${BLU}88;${ap((t-tk)/0.4)}"></div><div class="bd a" style="left:1490px;top:516px;width:380px;text-align:center;font-size:40px;line-height:1.1;${ap((t-tk)/0.4)}">Үйлдлээ хянах хэсэг</div>`;
  a+=`<div class="bd a" style="left:1305px;top:300px;width:260px;text-align:center;font-size:32px;white-space:nowrap;color:${RED};${ap((t-ts)/0.4)}">сул холбоо</div>`;
  a+=SRC(114,540,'Судлаачдын таамаглал',(t-tt)/0.4,24);
  a+=V.chip(114,590,'😟 Муу үр дагаварт илүү санаа зовно',(t-c1)/0.4,RED,36)+V.chip(114,684,'🤔 Эргэлзэнэ',(t-c2)/0.4,GOLD,36)+V.chip(114,778,'⏳ Хойшлуулна',(t-c3)/0.4,RED,36);
  let b=HEAD(t,110,186,[['Гэхдээ энэ бол','lt',56,'',tg],['ХУВЬ ТАВИЛАН','bd',108,'',tg+0.3],['БИШ','bd',108,`color:${GREEN}`,tg+0.6]]);
  b+=SRC(114,540,'Ихрүүдийн судалгаа · Gustavson нар · 2014',(t-ti)/0.4,23);
  b+=V.emo(1030,176,130,'🧒',(t-ti)/0.5)+V.emo(1140,176,130,'🧒',(t-ti-0.15)/0.5);
  b+=DONUT(1440,420,196,58,0.46,(t-tb)/1.2,GOLD,(t-tb+0.3)/0.5);
  b+=`<div class="bd a" style="left:1290px;top:366px;width:300px;text-align:center;font-size:104px;line-height:1;${V.grad(GOLD)};${ap((t-tb)/0.4)}">46%</div>`;
  b+=V.chip(1100,706,'🧬 Удамшил ≈ 46%',(t-tb)/0.4,GOLD,38)+V.chip(1100,802,'🌱 Үлдсэн нь — орчин, зуршил',(t-tu)/0.4,GREEN,38);
  return FADE(1-p2,a)+FADE(p2,b);
},

// ---------------- 5. Present me, future me ----------------
c5b0(t,d,si){
  const tr=W(si,'ричард'),a1=W(si,'өнөөдөр'),a2=W(si,'маргааш'),ap1=W(si,'нэгийг'),b1=W(si,'харин'),b2=W(si,'жил',1),bp=W(si,'сонгохгүй'),tw=W(si,'хүлээх'),tn=W(si,'яг');
  const OPT=(x,y,lbl,n,at,pick,col)=>V.card(x,y,520,230,(t-at)/0.4,`<div class="meta" style="position:absolute;left:34px;top:26px;font-size:26px;white-space:nowrap">${lbl}</div><div style="position:absolute;left:30px;top:78px;font-size:112px;line-height:1;white-space:nowrap">${'🍎'.repeat(n)}</div>`,34,pick?`box-shadow:0 0 50px ${col}55,inset 0 0 0 3px ${col}`:'');
  let h=HEAD(t,110,150,[['Алимны жишээ','bd',84,'',0]]);
  h+=SRC(940,196,'Ричард Талер · 1981',(t-tr)/0.4,25);
  h+=OPT(110,290,'Өнөөдөр',1,a1,t>ap1,GOLD)+OPT(660,290,'Маргааш',2,a2,0,GOLD);
  h+=OPT(110,550,'1 жилийн дараа',1,b1,0,GREEN)+OPT(660,550,'1 жил + 1 өдрийн дараа',2,b2,t>bp,GREEN);
  h+=V.chip(1230,368,'← зарим нь үүнийг сонгоно',(t-ap1)/0.4,GOLD,31);
  h+=V.chip(1230,628,'← бараг бүгд 2 алимыг',(t-bp)/0.4,GREEN,31);
  h+=V.chip(114,806,'⏱ Хүлээх хугацаа хоёуланд нь адилхан — 1 өдөр',(t-tw)/0.4,BLU,34);
  h+=V.txt(1230,740,'«ЯГ ОДОО»',(t-tn)/0.4,{col:RED,fs:100});
  return h;
},
c5b1(t,d,si){
  const ti=W(si,'ирээдүйн'),to=W(si,'өөр',1),tt=W(si,'тиймээс'),ta=W(si,'ачаа');
  const mv=eio(clamp((t-ta)/1.1));
  const WHO=(x,e,l,at,col)=>V.emo(x,200,200,e,(t-at)/0.5,{glow:col})+`<div class="bd a" style="left:${x-50}px;top:420px;width:300px;text-align:center;font-size:34px;${ap((t-at)/0.4)}">${l}</div>`;
  let h=HEAD(t,110,186,[['Тархинд','lt',56,'',0],['ИРЭЭДҮЙН БИ','bd',116,'',ti],['≈ ӨӨР ХҮН','bd',116,`color:${BLU}`,to]]);
  h+=SRC(114,560,'Ersner-Hershfield нар · 2009 · тархины зураглал',(t-to-0.8)/0.4,23);
  h+=WHO(1040,'🙂','Одоогийн би',0.4,'rgba(255,210,60,.2)')+WHO(1330,'🧓','Ирээдүйн би',ti,'rgba(60,140,255,.25)')+WHO(1620,'🧑','Өөр хүн',to,'rgba(60,140,255,.25)');
  h+=`<div class="bd a" style="left:1540px;top:250px;font-size:96px;line-height:1;${V.grad(BLU)};${ap((t-to)/0.4)}">≈</div>`;
  h+=V.emo(lerp(1080,1370,mv),530,130,'📦',(t-tt)/0.4,{bob:0});
  h+=`<div class="bd a" style="left:1232px;top:560px;font-size:70px;line-height:1;opacity:${.85*eo((t-tt)/0.4)*(1-mv)}">→</div>`;
  h+=V.chip(114,640,'📦 Ажлаа «маргаашийн би»-д үлдээх',(t-tt)/0.4,GOLD,36);
  h+=V.chip(114,736,'= өөр хүнд ачаа үүрүүлэхтэй адил амархан',(t-ta)/0.4,BLU,36);
  return h;
},

// ---------------- 6. The price ----------------
c6b0(t,d,si){
  const tu=W(si,'америкийн'),t1=W(si,'эхэнд'),tg=W(si,'гэвч'),t2=W(si,'стресстэй',1),t3=W(si,'өвдсөн'),t4=W(si,'дүн');
  const X0=1070,X1=1790,dr=clamp((t-t1+0.4)/1.2)*0.42+eio(clamp((t-tg)/2.2))*0.58;
  const P=f=>{const N=50;return [...Array(N+1)].map((_,i)=>{const u=i/N;return `${i?'L':'M'}${(X0+(X1-X0)*u).toFixed(1)},${f(u).toFixed(1)}`}).join('')};
  let h=HEAD(t,110,186,[['Хойшлуулалтын','lt',56,'',0],['ҮНЭ','bd',180,`color:${RED}`,0.3]]);
  h+=SRC(114,480,'АНУ · Tice & Baumeister · 1997',(t-tu)/0.4,23);
  h+=`<div class="meta a" style="left:${X0}px;top:170px;font-size:25px;${ap((t-t1+0.5)/0.4)}">Стрессийн түвшин · бүдүүвч</div>`;
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;${ap((t-t1+0.5)/0.5)}" width="1920" height="1080">
    <line x1="${X0}" x2="${X1}" y1="690" y2="690" stroke="rgba(255,255,255,.25)" stroke-width="2"/><line x1="${X0}" x2="${X0}" y1="220" y2="690" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
    <path d="${P(u=>520-40*u)}" pathLength="1" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${dr} 1"/>
    <path d="${P(u=>610-330*Math.pow(u,2.6))}" pathLength="1" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${dr} 1" style="filter:drop-shadow(0 0 16px ${RED})"/>
    <text x="${X0}" y="738" fill="rgba(255,255,255,.7)" font-size="28" font-weight="600">Улирлын эхэн</text><text x="${X1}" y="738" fill="rgba(255,255,255,.7)" font-size="28" font-weight="600" text-anchor="end">Төгсгөл</text></svg>`;
  h+=pill(1420,236,'Хойшлуулдаг оюутнууд',(t-t2)/0.4,RED,26)+pill(1560,524,'Бусад',(t-t1)/0.4,'#c8c8d0',26);
  h+=V.chip(114,540,'😌 Улирлын эхэнд — бага стресс',(t-t1)/0.4,GREEN,32);
  h+=V.chip(114,630,'😫 Төгсгөлд — илүү их стресс',(t-t2)/0.4,RED,32);
  h+=V.chip(114,720,'🤒 Илүү олон удаа өвдсөн',(t-t3)/0.4,RED,32);
  h+=V.chip(114,810,'📉 Дүн нь доогуур',(t-t4)/0.4,RED,32);
  return h;
},
c6b1(t,d,si){
  const tn=W(si,'найман'),tg=W(si,'гурван'),t9=W(si,'есөн'),c=[W(si,'сэтгэл'),W(si,'түгшүүр'),W(si,'нойр'),W(si,'ганцаардах')],th=W(si,'холбоо');
  let h=HEAD(t,110,186,[['🇸🇪 Швед · 2023','lt',56,'',0]]);
  h+=V.stat(110,290,(t-tg)/0.5,{meta:'8 их сургууль',v:'3 525',col:BLU,fs:180,unit:'оюутан'});
  h+=V.chip(114,580,'🗓️ 9 сарын дараа',(t-t9)/0.4,GOLD,38);
  h+=SRC(114,690,'Johansson нар · JAMA Network Open',(t-tg-0.8)/0.4,23);
  [['😞','Сэтгэл гутрал'],['😰','Түгшүүр'],['🥱','Нойр муудах'],['😔','Ганцаардах']].forEach(([e,l],i)=>h+=V.card(1040+(i%2)*400,190+Math.floor(i/2)*236,380,214,(t-c[i])/0.4,`<div style="position:absolute;left:28px;top:30px;font-size:104px;line-height:1">${e}</div><div class="bd" style="position:absolute;right:30px;top:34px;font-size:76px;line-height:1;${V.grad(RED)}">↑</div><div class="bd" style="position:absolute;left:30px;bottom:24px;font-size:36px;white-space:nowrap">${l}</div>`));
  h+=V.chip(1044,690,'Холбоо нь сул ч тогтвортой ажиглагдсан',(t-th)/0.4,GOLD,32);
  return h;
},

// ---------------- 7. Hugo's method ----------------
c7b0(t,d,si){
  const ty=W(si,'мянга'),tv=W(si,'виктор'),tj=W(si,'жил'),tp=W(si,'хэвлэгч',1),tw=W(si,'долоо'),tm=W(si,'мянган');
  let h=FADE(1-eo((t-ty+0.35)/0.3),V.txt(110,300,'Тэгвэл яах вэ?',t/0.4,{fs:130}));
  h+=HEAD(t,110,186,[['Парис','lt',60,'',ty],['1830','bd',230,`color:${GOLD}`,ty+0.2]]);
  h+=V.chip(114,540,'✍️ Виктор Гюго · Францын зохиолч',(t-tv)/0.4,GOLD,36);
  h+=V.chip(114,636,'⏳ Амласан романаа жил гаруй хойшлуулсан',(t-tj)/0.4,RED,36);
  h+=V.card(1040,190,780,480,(t-tp)/0.5,`<div style="position:absolute;left:40px;top:36px;font-size:150px;line-height:1">📜</div><div class="meta" style="position:absolute;left:230px;top:64px;font-size:26px">Хэвлэгчийн шинэ болзол</div><div class="bd" style="position:absolute;left:226px;top:110px;font-size:46px;white-space:nowrap">Хоцорвол торгууль</div>
    <div class="lt" style="position:absolute;left:44px;top:266px;font-size:40px;white-space:nowrap;${ap((t-tw)/0.4)}">Хоцорсон долоо хоног бүрд</div>
    <div style="position:absolute;left:40px;top:330px;display:flow-root;${ap((t-tm)/0.4)}"><div class="bd" style="font-size:98px;line-height:1;white-space:nowrap;${V.grad(RED)}">1 000 франк</div></div>`);
  return h;
},
c7b1(t,d,si){
  const t1=W(si,'нэг'),t2=W(si,'саарал'),t3=W(si,'гадуур'),tl=W(si,'цоожилж'),tg=W(si,'гарах'),td=W(si,'дөрвөн'),tp=W(si,'парисын'),tu=W(si,'уруу');
  const lk=eo((t-tl)/0.4);
  const IT=(i,e,l,at,extra='')=>V.card(110+i*590,270,520,300,(t-at)/0.45,`<div style="position:absolute;left:36px;top:30px;font-size:140px;line-height:1">${e}</div>${extra}<div class="bd" style="position:absolute;left:38px;right:24px;top:184px;font-size:42px;line-height:1.12;white-space:normal">${l}</div>`);
  let h=HEAD(t,110,160,[['Гюгогийн арга','bd',84,'',0]]);
  h+=SRC(890,206,'Намтар судлаачдын бичсэнээр',t/0.4,25);
  h+=IT(0,'🖋️','Нэг лонх бэх',t1)+IT(1,'🧶','Саарал ноосон хувцас',t2);
  h+=IT(2,'👔','Гадуур хувцсаа цоожилсон',t3,`<div style="position:absolute;left:200px;top:36px;font-size:124px;line-height:1;opacity:${lk};transform:scale(${lerp(1.6,1,lk)})">🔒</div>`);
  h+=V.chip(114,626,'🏠 Гарах хувцасгүй → гэртээ суугаад бичнэ',(t-tg)/0.4,GOLD,34);
  h+=V.card(1000,606,810,170,(t-td)/0.45,`<div style="position:absolute;left:30px;top:26px;font-size:112px;line-height:1">📖</div><div class="meta" style="position:absolute;left:176px;top:30px;font-size:25px;white-space:nowrap">4 сар хагасын дараа · 1831</div><div class="bd" style="position:absolute;left:172px;top:76px;font-size:38px;white-space:nowrap;${V.grad(GOLD)};${ap((t-tp)/0.4,0)}">«Парисын Дарь эхийн сүм»</div>`);
  h+=V.chip(114,800,'🔑 Уруу татах зүйлээ урьдаас холдуул — хүсэл зоригоо шавхах хэрэггүй',(t-tu)/0.4,GREEN,34);
  return h;
},

// ---------------- 8. How to stop ----------------
c8b0(t,d,si){
  const tn=W(si,'нэгдүгээрт'),tb=W(si,'маргааш'),tg=W(si,'өглөөний'),w1=W(si,'хэзээ'),w2=W(si,'хаана'),w3=W(si,'юу'),te=W(si,'ерэн');
  const off=eo((t-tg)/0.5),TAG=(x,l,col,at)=>`<div style="position:absolute;left:${x}px;bottom:26px;padding:8px 22px;border-radius:999px;font-size:27px;font-weight:800;letter-spacing:.06em;color:${t>at?'#0a0a0a':col};background:${t>at?col:'transparent'};box-shadow:inset 0 0 0 2px ${col}">${l}</div>`;
  let h=METHOD(t,1,'ТОДОРХОЙ','ТӨЛӨВЛӨ',GREEN,tn-0.3);
  h+=`<div class="a" style="inset:0;opacity:${1-.42*off};filter:saturate(${1-.7*off})">`+V.card(1040,180,780,170,(t-tb)/0.4,`<div class="bd" style="position:absolute;left:36px;top:40px;font-size:84px;line-height:1;color:${RED}">✗</div><div class="lt" style="position:absolute;left:150px;top:62px;font-size:36px;white-space:nowrap">«Маргааш тайлангаа бичнэ»</div>`)+'</div>';
  h+=V.card(1040,380,780,400,(t-tg)/0.45,`<div class="bd" style="position:absolute;left:36px;top:34px;font-size:84px;line-height:1;color:${GREEN}">✓</div>
    <div class="bd" style="position:absolute;left:150px;right:30px;top:40px;font-size:46px;line-height:1.24;white-space:normal"><span style="color:${GOLD}">Өглөөний цайгаа уусны дараа</span> <span style="color:#8FD3FF">ширээндээ суугаад</span> <span style="color:${GREEN}">эхний хуудсаа бичнэ</span></div>`
    +TAG(150,'ХЭЗЭЭ',GOLD,w1)+TAG(330,'ХААНА','#8FD3FF',w2)+TAG(510,'ЮУ',GREEN,w3),34,`box-shadow:0 0 50px ${GREEN}33,inset 0 0 0 2px ${GREEN}88`);
  h+=V.stat(110,610,(t-te)/0.5,{meta:'Нэгдсэн дүн · Gollwitzer & Sheeran · 2006',v:'94',col:GREEN,fs:150,unit:'туршилт',ms:23});
  return h;
},
c8b1(t,d,si){
  const tb=W(si,'тайлан'),tf=W(si,'файлаа'),t5=W(si,'таван'),te=W(si,'эхлэх'),tx=W(si,'эхэлчихвэл');
  const off=eo((t-tf)/0.5);
  let h=METHOD(t,2,'ЖИЖИГХЭН','ЭХЭЛ',GOLD,0);
  h+=`<div class="a" style="inset:0;opacity:${1-.42*off};filter:saturate(${1-.7*off})">`+V.card(1040,180,780,230,(t-tb)/0.4,`<div style="position:absolute;left:34px;top:36px;font-size:150px;line-height:1">🏔️</div><div class="bd" style="position:absolute;left:230px;top:52px;font-size:56px;white-space:nowrap">«Тайлан бичих»</div><div class="lt" style="position:absolute;left:234px;top:132px;font-size:38px;white-space:nowrap;color:${RED}">аймшигтай том ажил</div>`)+'</div>';
  h+=V.card(1040,440,780,250,(t-tf)/0.45,`<div style="position:absolute;left:34px;top:46px;font-size:150px;line-height:1">👟</div><div class="bd" style="position:absolute;left:230px;right:24px;top:36px;font-size:44px;line-height:1.15;white-space:normal">«Файлаа нээгээд гарчгаа бичих»</div><div style="position:absolute;left:230px;bottom:30px;padding:8px 26px;border-radius:999px;font-size:34px;font-weight:800;color:#0a0a0a;background:${GOLD};box-shadow:0 0 30px ${GOLD}66;${ap((t-t5)/0.4,0)}">5 минут</div>`,34,`box-shadow:0 0 50px ${GOLD}33,inset 0 0 0 2px ${GOLD}88`);
  h+=V.chip(114,620,'🚀 Хамгийн хэцүү нь — эхлэх мөч',(t-te)/0.4,RED,36);
  h+=V.chip(114,716,'Эхэлчихвэл үргэлжлүүлэхэд амар',(t-tx)/0.4,GREEN,36);
  return h;
},
c8b2(t,d,si){
  const tk=W(si,'канадын'),tz=W(si,'зуун'),t1=W(si,'эхний'),t2=W(si,'уучилсан'),t3=W(si,'бага'),tb=W(si,'өөрийгөө',1),tu=W(si,'уучлах');
  let h=METHOD(t,3,'ӨӨРИЙГӨӨ','УУЧИЛ',PINK,0);
  h+=V.stat(1040,170,(t-tz)/0.5,{meta:'Канад · Wohl, Pychyl & Bennett · 2010',v:'119',col:BLU,fs:150,unit:'оюутан',ms:23});
  h+=V.chip(1044,420,'📝 1-р шалгалт: хойшлуулсан',(t-t1)/0.4,RED,35);
  h+=V.chip(1044,514,'🤍 Түүнийгээ өөртөө уучилсан',(t-t2)/0.4,PINK,35);
  h+=V.chip(1044,608,'📗 2-р шалгалт: бага хойшлуулсан',(t-t3)/0.4,GREEN,35);
  h+=V.chip(114,636,'😠 Зэмлэх → таагүй мэдрэмж ↑ → дахин зугтах',(t-tb)/0.4,RED,32);
  h+=V.chip(114,728,'🤍 Уучлах → тойрог тасарна',(t-tu)/0.4,GREEN,36);
  return h;
},

// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const tz=W(si,'залхуудаа'),tb=W(si,'тархи'),th=W(si,'харин'),tc=W(si,'цагаа'),tm=W(si,'мэдрэмжтэйгээ'),c=[W(si,'уруу'),W(si,'тодорхой'),W(si,'жижигхэн'),W(si,'алдсан')],tf=W(si,'тэгээд');
  const p2=eo((t-c[0]+0.35)/0.4),st=eo((t-tm+0.3)/0.4);
  let h=HEAD(t,110,160,[['Хүн яагаад ажлаа хойшлуулдаг вэ?','lt',60,'',0]]);
  let a=V.chip(114,280,'✗ Залхуудаа биш',(t-tz)/0.4,RED,38);
  a+=V.chip(114,378,'🧠 Тархи таагүй мэдрэмжээс яг одоо зугтахыг хүсдэг',(t-tb)/0.4,GOLD,36);
  a+=V.chip(114,474,'🧓 Төлбөрийг нь ирээдүйн өөртөө үлдээдэг',(t-th)/0.4,BLU,36);
  a+=V.txt(110,630,'ЦАГ',(t-tc)/0.4,{fs:150})+`<div class="a" style="left:96px;top:700px;width:${330*st}px;height:12px;border-radius:6px;background:${RED};box-shadow:0 0 22px ${RED}"></div>`;
  a+=V.txt(500,630,'→ МЭДРЭМЖ',(t-tm)/0.4,{col:GREEN,fs:150});
  a+=V.emo(1530,250,300,'💗',(t-tm)/0.5,{glow:'rgba(60,210,110,.25)'});
  let b=[['1','🔒','Холдуул','уруу татах зүйлээ',BLU],['2','🗓️','Төлөвлө','хэзээ · хаана · юу',GREEN],['3','👟','Жижигхэн эхэл','эхний 5 минут',GOLD],['4','🤍','Уучил','алдсан бол өөрийгөө',PINK]]
    .map(([n,e,l,s,col],i)=>V.card(110+i*432,290,410,400,(t-c[i])/0.45,`<div class="bd" style="position:absolute;left:30px;top:22px;font-size:64px;${V.grad(col)}">${n}</div><div style="position:absolute;right:28px;top:30px;font-size:130px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:30px;right:20px;top:208px;font-size:${l.length>9?35:52}px;line-height:1.1;white-space:nowrap">${l}</div><div class="lt" style="position:absolute;left:30px;right:20px;bottom:34px;font-size:29px;line-height:1.2;opacity:.85">${s}</div>`,34,`box-shadow:0 0 44px ${col}33,inset 0 0 0 2px ${col}88`)).join('');
  b+=V.chip(114,740,'⏱ Энэ бичлэг дуусмагц — таван минут л хийгээд үз',(t-tf)/0.4,GOLD,40);
  return h+FADE(1-p2,a)+FADE(p2,b);
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чи яг одоо юугаа хойшлуулж байна? 💬',tq:0,next:['Дубай хэрхэн','цөлөөс хот',' болсон бэ?']});},
});
SC.c0b2.sting=true;SC.c9b1.nocap=false;
SC.c3b0.mood=SC.c3b1.mood='#C00000';SC.c3b0.moodOp=SC.c3b1.moodOp=.18;
SC.c4b0.mood=SC.c4b1.mood='#1E5BFF';SC.c4b0.moodOp=SC.c4b1.moodOp=.16;
SC.c5b0.mood=SC.c5b1.mood='#7B4DFF';SC.c5b0.moodOp=SC.c5b1.moodOp=.13;
SC.c6b0.mood=SC.c6b1.mood='#C00000';SC.c6b0.moodOp=SC.c6b1.moodOp=.2;
SC.c7b0.mood=SC.c7b1.mood='#B8860B';SC.c7b0.moodOp=SC.c7b1.moodOp=.16;
SC.c8b0.mood=SC.c8b1.mood=SC.c8b2.mood='#1f9a50';SC.c8b0.moodOp=SC.c8b1.moodOp=SC.c8b2.moodOp=.1;
