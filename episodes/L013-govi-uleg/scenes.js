// L013 — Говь яагаад үлэг гүрвэлийн эрдэнэсийн сан бэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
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

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tu=W(si,'өндөг'),tv=W(si,'велоцираптор'),ta=W(si,'аварга'),tn=W(si,'нэг'),tg=W(si,'говиос');
  let h=HEAD(t,110,150,[['Гурван алдартай олдвор','lt',54,'',-0.6]]);
  h+=ROW3([['🥚','Анхны өндөг','Дэлхийд анх олдсон',GOLD,tu-0.6],['🦖','Велоцираптор','Кинонд гардаг',RED,tv-0.5],['🦴','Аварга гар','50 жил гайхшруулсан',VIO,ta-0.3]],t,250,540,340);
  h+=V.chip(114,625,'📍 Гурвуулаа нэг газраас олдсон',(t-tn)/0.4,BLU,44);
  h+=V.txt(110,745,'МОНГОЛЫН ГОВЬ',(t-tg+0.4)/0.45,{col:GOLD,fs:110});
  return h;
},
c0b1(t,d,si){
  const tb=W(si,'баялаг'),ty=W(si,'яагаад');
  let h=MNMAP(MNV,(P)=>GOBI(P,t,(t+0.2)/1.2)+LBL(P,GV,'ГОВЬ',0,10,44,'#fff',clamp((t-0.6)/0.5),'middle',800));
  h+=HEAD(t,110,150,[['Говь бол','lt',50,'',-0.6]]);
  h+=V.txt(110,222,'ДЭЛХИЙН ХАМГИЙН',(t-tb+0.6)/0.45,{fs:72})+V.txt(110,310,'БАЯЛАГ ОЛДВОРТ',(t-tb+0.3)/0.45,{col:GOLD,fs:72})+V.txt(110,398,'ГАЗРУУДЫН НЭГ',(t-tb)/0.45,{fs:72});
  h+=V.chip(114,640,'❓ Яагаад яг энд ийм их олддог вэ?',(t-ty)/0.4,RED,42);
  return h;
},
c0b2(t,d){return STING(t,d);},
// ---------------- 1. Expedition ----------------
c1b0(t,d,si){
  const tr=W(si,'рой'),tm=W(si,'машинаар'),tt=W(si,'тэмээн');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'АМЕРИКИЙН БАЙГАЛИЙН ТҮҮХИЙН МУЗЕЙ',v:'1922',unit:'он',col:GOLD,fs:170});
  h+=V.chip(114,470,'🧭 Рой Чапмэн Эндрюс говьд ирсэн',(t-tr)/0.4,BLU,44);
  h+=V.emo(1100,300,240,'🚗',(t-tm)/0.5,{glow:'rgba(80,170,255,.2)'})+V.emo(1450,300,240,'🐪',(t-tt)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,600,'🚗 Машинаар явсан — тэр үед шинэ зүйл',(t-tm)/0.4,GOLD,42);
  h+=V.chip(114,730,'🐪 Шатахуун, хүнсээ тэмээн жингээр зөөсөн',(t-tt)/0.4,SAND,42);
  return h;
},
c1b1(t,d,si){
  const tx=W(si,'хүний'),to=W(si,'олоогүй'),th=W(si,'харин');
  let h=HEAD(t,110,150,[['Тэд үлэг гүрвэл хайж ирээгүй','lt',54,'',-0.6]]);
  h+=ICARD(110,280,820,420,(t-tx)/0.4,'🧬','Хайсан нь','Хүний эртний өвөг дээдсийн ул мөр',BLU,150);
  h+=ICARD(990,280,820,420,(t-th)/0.4,'🦕','Олсон нь','Шинжлэх ухааныг өөрчилсөн олдвор',GOLD,150);
  h+=V.chip(330,740,'❌ Олоогүй',(t-to)/0.4,RED,44)+ARR(880,480,1030,480,(t-th+0.3)/0.5,GOLD,8);
  return h;
},
c1b2(t,d,si){
  const tn=W(si,'найман'),tv=W(si,'таван'),tj=W(si,'жижигхэн'),tb=W(si,'бидний');
  let h=HEAD(t,110,150,[['Эндрюсийн баг','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-tn)/0.45,{meta:'ХУГАЦАА',v:'8',unit:'жил',col:BLU,fs:170});
  h+=V.stat(700,240,(t-tv)/0.45,{meta:'ГОВЬД ИРСЭН',v:'5',unit:'удаа',col:GOLD,fs:170});
  h+=V.emo(1420,260,240,'🐭',(t-tj)/0.5,{glow:'rgba(167,123,255,.2)'});
  h+=V.chip(114,620,'💀 Жижигхэн хөхтөн амьтдын гавлын яс олсон',(t-tj)/0.4,VIO,42);
  h+=V.chip(114,750,'👥 Бидний алс холын төрлүүд',(t-tb)/0.4,GREEN,42);
  return h;
},
// ---------------- 2. Bayanzag ----------------
c2b0(t,d,si){
  const tb=W(si,'баянзаг'),tn=W(si,'нар'),td=W(si,'дүрэлзсэн');
  let h=MNMAP(MNV,(P)=>SITE(P,BZ,t,(t-tb)/0.8,'БАЯНЗАГ',RED));
  h+=HEAD(t,110,150,[['Өмнөговь аймаг','lt',50,'',-0.6]]);
  h+=V.txt(110,222,'БАЯНЗАГ',(t-tb)/0.45,{col:RED,fs:120});
  h+=V.chip(114,470,'🌅 Нар жаргахад улаан хад шатаж буй мэт',(t-tn)/0.4,ORA,40);
  h+=V.chip(114,600,'🔥 «Дүрэлзсэн хад» · Flaming Cliffs',(t-td)/0.4,RED,44);
  return h;
},
c2b1(t,d,si){
  const tz=W(si,'зууван'),tu=W(si,'өндөг'),tx=W(si,'хорь'),te=W(si,'эгнэж');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'БАЯНЗАГ',v:'1923',unit:'он',col:GOLD,fs:170});
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;h+=V.emo(1330+210*Math.cos(a),370+150*Math.sin(a),150,'🥚',(t-te-i*0.1)/0.4,{bob:5})}
  h+=V.chip(114,470,'🪨 Зууван хэлбэртэй «чулуунууд»',(t-tz)/0.4,COAL,42);
  h+=V.txt(110,580,'ӨНДӨГ БАЙВ',(t-tu)/0.45,{col:GOLD,fs:104});
  h+=V.chip(114,740,'📏 ≈20 см урт · үүрэндээ эгнэж өрөгдсөн',(t-tx)/0.4,BLU,42);
  return h;
},
c2b2(t,d,si){
  const tt=W(si,'таамагладаг'),ta=W(si,'анхны'),td=W(si,'дэлхий');
  let h=HEAD(t,110,150,[['Үлэг гүрвэл өндөглөдөг үү?','lt',54,'',-0.6]]);
  h+=V.chip(114,260,'🤔 Өмнө нь: зөвхөн таамаг',(t-tt)/0.4,COAL,44);
  h+=V.txt(110,400,'ХҮЛЭЭН ЗӨВШӨӨРӨГДСӨН',(t-ta+0.5)/0.45,{fs:84})+V.txt(110,500,'АНХНЫ НОТОЛГОО',(t-ta)/0.45,{col:GOLD,fs:110});
  h+=V.emo(1450,330,280,'🥚',(t-ta)/0.5,{glow:'rgba(255,210,26,.25)'});
  h+=V.chip(114,720,'🌍 Мэдээ дэлхий даяар тарсан',(t-td)/0.4,BLU,44);
  return h;
},
// ---------------- 3. Velociraptor ----------------
c3b0(t,d,si){
  const tg=W(si,'гавлын'),tx=W(si,'хумс'),tv=W(si,'велоцираптор'),tm=W(si,'хурдан');
  let h=HEAD(t,110,150,[['Баянзагаас бас нэг олдвор — 1923','lt',54,'',-0.6]]);
  h+=V.chip(114,260,'💀 Жижиг гавлын яс',(t-tg)/0.4,COAL,44)+V.chip(720,260,'🪝 Муруй хурц хумс',(t-tx)/0.4,RED,44);
  h+=V.txt(110,410,'ВЕЛОЦИРАПТОР',(t-tv)/0.45,{col:RED,fs:130});
  h+=V.chip(114,620,'⚡ «Хурдан дээрэмчин» гэсэн утгатай',(t-tm)/0.4,GOLD,46);
  h+=V.emo(1480,360,260,'🦖',(t-tv)/0.5,{glow:'rgba(255,40,30,.2)'});
  return h;
},
c3b1(t,d,si){
  const tk=W(si,'кинон'),tb=W(si,'бодит'),tc=W(si,'цацагт'),ta=W(si,'арван'),tu=W(si,'өдтэй'),t2=W(si,'хоёр');
  let h=HEAD(t,110,150,[['Кино ба бодит байдал','lt',54,'',-0.6]]);
  h+=ICARD(110,250,820,400,(t-tk)/0.4,'🎬','Кинон дээр','Хүнээс өндөр · хайрстай',RED,150);
  h+=ICARD(990,250,820,400,(t-tb)/0.4,'🦃','Бодит байдал','Цацагт хяруулын хэртэй · ≈15 кг',GREEN,150);
  h+=V.chip(114,700,'🪶 Өдтэй байсан',(t-tu)/0.4,GOLD,46);
  h+=V.chip(114,815,'🦴 2007: ясан дээр өд бэхлэгдсэн ул мөр илэрсэн',(t-t2)/0.4,BLU,40);
  return h;
},
c3b2(t,d,si){
  const tl=W(si,'лайк'),tsb=W(si,'бүртгүүл');
  let h=HEAD(t,110,200,[['Ийм түүх сонирхолтой байна уу?','lt',60,'',-0.5]]);
  h+=V.likesub(t,tl,tsb,114,460,56);
  return h;
},
// ---------------- 4. Oviraptor ----------------
c4b0(t,d,si){
  const tu=W(si,'үүрэн'),tx=W(si,'хулгайлж'),to=W(si,'овираптор');
  let h=HEAD(t,110,150,[['Говийн хамгийн шударга бус түүх','lt',54,'',-0.6]]);
  h+=V.emo(1200,280,220,'🥚',(t-tu)/0.5)+V.emo(1440,240,260,'🦕',(t-tu-0.3)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,260,'🪺 Өндөгний үүрэн дээр хэвтсэн яс',(t-tu)/0.4,GOLD,42);
  h+=V.chip(114,390,'🤔 «Өндөг хулгайлж яваад үхсэн»',(t-tx)/0.4,RED,42);
  h+=V.txt(110,540,'ОВИРАПТОР',(t-to)/0.45,{col:RED,fs:130});
  h+=V.chip(114,740,'= «Өндөгний хулгайч»',(t-to-0.9)/0.4,GOLD,48);
  return h;
},
c4b1(t,d,si){
  const tm=W(si,'мянга'),tu=W(si,'үр'),tx=W(si,'хулгай'),te=W(si,'эцэг');
  let h=MNMAP(MNV,(P)=>SITE(P,UT,t,(t-tm)/0.8,'УХАА ТОЛГОД',GREEN));
  h+=V.stat(110,150,(t-tm)/0.45,{meta:'70 ЖИЛИЙН ДАРАА',v:'1993',unit:'он',col:GREEN,fs:160});
  h+=V.chip(114,470,'🐣 Өндөг дотор үр хөврөл байв',(t-tu)/0.4,GOLD,42);
  h+=V.chip(114,600,'❌ Хулгай хийгээгүй',(t-tx)/0.4,RED,42);
  h+=V.txt(110,720,'ЭЦЭГ ЭХ БАЙСАН',(t-te)/0.45,{col:GREEN,fs:92});
  return h;
},
c4b2(t,d,si){
  const ts=W(si,'шувуу'),td=W(si,'дүрмээр'),tn=W(si,'өнөөдөр');
  let h=HEAD(t,110,150,[['Үүрээ биеэрээ халхалсан','lt',54,'',-0.6]]);
  h+=V.emo(1420,260,280,'🐦',(t-ts)/0.5,{glow:'rgba(59,209,111,.2)'});
  h+=V.chip(114,280,'🐦 Яг шувуу шиг үүрээ дарж хэвтсэн яс олдсон',(t-ts)/0.4,GREEN,42);
  h+=V.chip(114,420,'📘 Дүрэм: нэгэнт өгсөн нэрийг өөрчилдөггүй',(t-td)/0.4,BLU,42);
  h+=V.txt(110,580,'ӨНӨӨДӨР Ч',(t-tn)/0.45,{fs:84})+V.txt(110,680,'«ӨНДӨГНИЙ ХУЛГАЙЧ»',(t-tn-0.4)/0.45,{col:RED,fs:104});
  return h;
},
// ---------------- 5. Fighting dinosaurs ----------------
c5b0(t,d,si){
  const tz=W(si,'зууралдсан'),tv=W(si,'велоцираптор'),tp=W(si,'протоцератопс',1);
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'МОНГОЛ · ПОЛЬШИЙН ЭКСПЕДИЦ',v:'1971',unit:'он',col:GOLD,fs:160});
  h+=V.emo(1080,300,260,'🦖',(t-tz)/0.5,{glow:'rgba(255,40,30,.2)'})+V.emo(1440,300,260,'🦕',(t-tz-0.2)/0.5,{glow:'rgba(80,170,255,.2)'});
  h+=`<div class="a bd" style="left:1340px;top:380px;font-size:90px;${ap((t-tz-0.4)/0.4)}">⚔️</div>`;
  h+=V.txt(110,440,'ТУЛАЛДАЖ БУЙ ХОЁР',(t-tz)/0.45,{col:RED,fs:84});
  h+=V.chip(114,600,'🦖 Велоцираптор: хумсаа хүзүүнд нь шаасан',(t-tv)/0.4,RED,42);
  h+=V.chip(114,730,'🦕 Протоцератопс: гарыг нь хазсан',(t-tp)/0.4,BLU,42);
  return h;
},
c5b1(t,d,si){
  const te=W(si,'элсэн'),tn=W(si,'нэг'),tz=W(si,'зан'),tx=W(si,'ховор');
  let h=HEAD(t,110,150,[['Юу болсон бэ?','lt',54,'',-0.6]]);
  h+=V.emo(1400,260,300,'🏜️',(t-te)/0.5,{glow:'rgba(224,164,88,.25)'});
  h+=V.txt(110,240,'ЭЛСЭН МАНХАН НУРСАН',(t-te)/0.45,{col:SAND,fs:88});
  h+=V.chip(114,420,'⏱️ Хоёуланг нь нэг агшинд дарсан гэж үздэг',(t-tn)/0.4,GOLD,42);
  h+=V.chip(114,560,'👀 Амьтдын зан авирыг шууд харуулсан олдвор',(t-tz)/0.4,BLU,42);
  h+=V.chip(114,700,'💎 Дэлхийд тун ховор',(t-tx)/0.4,VIO,46);
  return h;
},
c5b2(t,d,si){
  const tn=W(si,'наян'),tu=W(si,'үнэлж'),tg=W(si,'гадаадын');
  let h=HEAD(t,110,150,[['Нэг агшин бидэнд хүрч ирсэн','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-tn)/0.45,{meta:'ӨМНӨ',v:'≈80',unit:'сая жил',col:GOLD,fs:190});
  h+=V.chip(114,620,'🏛️ Монголын үнэлж баршгүй үзмэрүүдийн нэг',(t-tu)/0.4,BLU,44);
  h+=V.chip(114,750,'🌍 Гадаадын үзэсгэлэнд олны анхаарал татдаг',(t-tg)/0.4,GREEN,44);
  return h;
},
// ---------------- 6. Deinocheirus ----------------
c6b0(t,d,si){
  const tn=W(si,'нэмэгтээс'),t2=W(si,'тус'),tb=W(si,'биеийн'),td=W(si,'дейнохейрус');
  let h=MNMAP(MNV,(P)=>SITE(P,NM,t,(t-tn)/0.8,'НЭМЭГТ',VIO));
  h+=V.stat(110,140,(t+0.3)/0.45,{meta:'ӨМНӨГОВЬ · НЭМЭГТ',v:'1965',unit:'он',col:GOLD,fs:150});
  h+=V.stat(110,420,(t-t2)/0.45,{meta:'ХОЁР ГАР · ТУС БҮР',v:'2.4',unit:'метр',col:VIO,fs:130});
  h+=V.chip(114,690,'❓ Биеийн бусад хэсэг байхгүй',(t-tb)/0.4,RED,40);
  h+=V.chip(114,800,'«Дейнохейрус» = аймшигт гар',(t-td)/0.4,VIO,42);
  return h;
},
c6b1(t,d,si){
  const tt=W(si,'тавин'),t2=W(si,'хоёр'),ta=W(si,'арван',1),tb=W(si,'бөгтөр'),tn=W(si,'нугасных');
  let h=HEAD(t,110,150,[['Ийм гартай амьтан ямар байсан бэ?','lt',54,'',-0.6]]);
  h+=TL(t,160,400,1000,[[0.08,'1965','Хоёр гар олдсон',VIO,-0.2],[0.92,'2014','Хариу гарсан',GREEN,t2]],84);
  h+=`<div class="a bd" style="left:470px;top:320px;font-size:44px;white-space:nowrap;${ap((t-tt)/0.4)}">≈50 жил нууц</div>`;
  h+=V.emo(1440,220,280,'🦕',(t-t2-0.4)/0.5,{glow:'rgba(167,123,255,.25)'});
  h+=V.chip(114,600,'📏 11 метр урт',(t-ta)/0.4,GOLD,44)+V.chip(545,600,'🐫 Бөгтөр нуруутай',(t-tb)/0.4,SAND,44)+V.chip(1075,600,'🦆 Нугасных шиг хошуутай',(t-tn)/0.4,BLU,44);
  h+=V.txt(110,730,'ХЭНИЙ Ч ТӨСӨӨЛӨӨГҮЙ ДҮР',(t-tn-1.8)/0.45,{col:VIO,fs:84});
  return h;
},
c6b2(t,d,si){
  const tx=W(si,'хулгайчид'),te=W(si,'европын'),tm=W(si,'монголд');
  let h=HEAD(t,110,150,[['Бас нэг эргэлт','lt',54,'',-0.6]]);
  h+=V.chip(114,270,'⛏️ Гавал, хөлийн ясыг хулгайчид түрүүлж ухсан',(t-tx)/0.4,RED,42);
  h+=V.chip(114,400,'💰 Гадаадад зарчихсан байв',(t-tx-1.6)/0.4,GOLD,42);
  h+=V.chip(114,530,'🔎 Европын нэг цуглуулгаас олсон',(t-te)/0.4,BLU,42);
  h+=V.stat(110,660,(t-tm+0.8)/0.45,{meta:'МОНГОЛД БУЦААН АВЧИРСАН',v:'2014',unit:'он',col:GREEN,fs:130});
  h+=V.emo(1440,300,280,'🇲🇳',(t-tm)/0.5);
  return h;
},
// ---------------- 7. Tarbosaurus ----------------
c7b0(t,d,si){
  const tt=W(si,'тарбозавр'),tr=W(si,'тираннозаврын'),ta=W(si,'арав'),tx=W(si,'хулгайчдын');
  let h=HEAD(t,110,150,[['Говийн хамгийн том махчин','lt',54,'',-0.6]]);
  h+=V.txt(110,222,'ТАРБОЗАВР',(t-tt)/0.45,{col:RED,fs:130});
  h+=V.emo(1400,240,320,'🦖',(t-tt)/0.5,{glow:'rgba(255,40,30,.25)'});
  h+=V.chip(114,460,'🦖 Тираннозаврын ойрын төрөл',(t-tr)/0.4,GOLD,44);
  h+=V.chip(114,590,'📏 10 гаруй метр урт',(t-ta)/0.4,BLU,44);
  h+=V.chip(114,740,'⚠️ Хулгайчдын анхаарлыг бас татсан',(t-tx)/0.4,RED,44);
  return h;
},
c7b1(t,d,si){
  const tn=W(si,'нью'),ts=W(si,'сая'),tm=W(si,'монгол'),tx=W(si,'шүүх'),tb=W(si,'буцааж');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'НЬЮ-ЙОРК · ДУУДЛАГА ХУДАЛДАА',v:'2012',unit:'он',col:GOLD,fs:150});
  h+=V.stat(1000,150,(t-ts)/0.45,{meta:'ЗАРАГДСАН ҮНЭ',v:'$1 сая+',col:RED,fs:150});
  h+=V.chip(114,500,'🇲🇳 Монгол: «Манайхаас хууль бусаар гаргасан»',(t-tm)/0.4,BLU,42);
  h+=V.chip(114,630,'⚖️ Америкийн шүүх үүнийг баталсан',(t-tx)/0.4,GOLD,42);
  h+=V.chip(114,760,'✅ 2013 онд Монголд буцааж өгсөн',(t-tb)/0.4,GREEN,46);
  return h;
},
c7b2(t,d,si){
  const tt=W(si,'төрийн'),to=W(si,'олон');
  let h=HEAD(t,110,150,[['Монголын хуулиар','lt',54,'',-0.6]]);
  h+=V.txt(110,240,'ОЛДВОР БҮР',(t-tt+1.2)/0.45,{fs:96})+V.txt(110,350,'ТӨРИЙН ӨМЧ',(t-tt)/0.45,{col:GOLD,fs:130});
  h+=V.emo(1420,240,300,'🏛️',(t-tt)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,620,'↩️ Олон арван олдворыг гадаадаас буцааж авчирсан',(t-to)/0.4,GREEN,44);
  return h;
},
// ---------------- 8. Why the Gobi ----------------
c8b0(t,d,si){
  const tn=W(si,'нэгдүгээрт'),tg=W(si,'гол',1),tu=W(si,'нуур'),tb=W(si,'баянбүрд'),te=W(si,'элсэн');
  let h=BIGN(110,150,'1',(t-tn)/0.4,GOLD)+HEAD(t,320,150,[['Яагаад говь вэ?','lt',46,'',-0.4]]);
  h+=V.txt(320,212,'ОЛОН АМЬТАН АМЬДАРЧ БАЙСАН',(t-tn-0.5)/0.45,{col:GOLD,fs:78});
  h+=V.chip(114,400,'⏳ 70–80 сая жилийн өмнө · хоосон байгаагүй',(t-tn-3.2)/0.4,BLU,42);
  h+=ROW4([['🏞️','Гол','',BLU,tg],['💧','Нуур','',GREEN,tu],['🌴','Баянбүрд','',GOLD,tb],['🏜️','Элсэн манхан','',SAND,te]],t,530,400,270);
  return h;
},
c8b1(t,d,si){
  const tn=W(si,'хоёрдугаарт'),te=W(si,'элсэн'),ts=W(si,'шуурга'),tu=W(si,'үер'),tb=W(si,'бүтнээрээ'),ta=W(si,'амьд');
  let h=BIGN(110,150,'2',(t-tn)/0.4,BLU)+HEAD(t,320,150,[['Хоёрдугаар шалтгаан','lt',46,'',-0.4]]);
  h+=V.txt(320,212,'МАШ ХУРДАН БУЛАГДСАН',(t-tn-0.5)/0.45,{col:BLU,fs:84});
  h+=V.chip(114,420,'🏜️ Манхан нурах',(t-te)/0.4,SAND,44)+V.chip(630,420,'🌪️ Шуурга',(t-ts)/0.4,COAL,44)+V.chip(1000,420,'🌊 Гэнэтийн үер',(t-tu)/0.4,BLU,44);
  h+=V.chip(114,570,'🦴 Яс нь тарж бутраагүй — бүтнээрээ үлдсэн',(t-tb)/0.4,GREEN,44);
  h+=V.chip(114,720,'📸 Амьд байрлалаараа хадгалагдсан',(t-ta)/0.4,GOLD,44);
  return h;
},
c8b2(t,d,si){
  const tn=W(si,'гуравдугаарт'),to=W(si,'ой'),ts=W(si,'салхи'),ti=W(si,'ил');
  let h=BIGN(110,150,'3',(t-tn)/0.4,RED)+HEAD(t,320,150,[['Гуравдугаар шалтгаан','lt',46,'',-0.4]]);
  h+=V.txt(320,212,'ГОВЬ ӨӨРӨӨ ТУСАЛДАГ',(t-tn-0.5)/0.45,{col:RED,fs:84});
  h+=V.chip(114,420,'🌲 Ой мод, зузаан хөрс байхгүй',(t-to)/0.4,GREEN,44);
  h+=V.chip(114,570,'💨 Салхи, бороо хадыг элээж, шинэ яс гаргадаг',(t-ts)/0.4,BLU,44);
  h+=V.chip(114,720,'🦴 Заримдаа яс газар дээр ил хэвтдэг',(t-ti)/0.4,GOLD,44);
  h+=V.emo(1480,380,260,'🦴',(t-ti)/0.5,{glow:'rgba(255,210,26,.2)'});
  return h;
},
// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const a=[W(si,'эрт'),W(si,'тэд'),W(si,'өнөөдөр')],tm=W(si,'наяас');
  let h=HEAD(t,110,150,[['Үлэг гүрвэлийн эрдэнэсийн сан','lt',54,'',-0.6]]);
  h+=V.txt(110,222,'ГУРВАН ШАЛТГААН',(t-1.6)/0.45,{col:GOLD,fs:96});
  h+=ROW3([['🦕','Амьтан элбэг байсан','Гол, нуур, баянбүрд',GOLD,a[0]],['🏜️','Хурдан булагдсан','Бүтнээрээ хадгалагдсан',BLU,a[1]],['💨','Говь ил гаргадаг','Салхи, бороо элээдэг',RED,a[2]]],t,350,540,330);
  h+=`<div class="a bd" style="left:110px;top:730px;font-size:50px;white-space:nowrap;${ap((t-tm)/0.45)}">Монголоос <span style="${V.grad(GOLD)}">80+ төрлийн</span> үлэг гүрвэл олдсон</div>`;
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Аль үлэг гүрвэл таалагддаг вэ? 💬',tq:0,next:['Чингис хааны','булш',' яагаад олдохгүй байна вэ?']});},
});
