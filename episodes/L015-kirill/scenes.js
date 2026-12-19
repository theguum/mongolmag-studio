// L015 — Монголчууд яагаад кирилл үсгээр бичдэг болсон бэ?  (16:9, engine/long/long.html — v3 kit)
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
const ZONE=(P,p,t,k,col=GOLD,r=74)=>PT(P,p,r*eo(clamp(k))*(1+.04*Math.sin(t*2.4)),col,30,.3*clamp(k))+PT(P,p,9,'#fff',14,clamp(k));
const SITE=(P,p,t,k,name,col=GOLD,dy=-56)=>ZONE(P,p,t,k,col,36)+LBL(P,p,name,0,dy,30,'#fff',clamp(k*1.6),'middle',800);
const DOTS=(x,y,n,cols,gap,r,col,t,at)=>{let h='';for(let i=0;i<n;i++)h+=`<div class="a" style="left:${x+(i%cols)*gap}px;top:${y+Math.floor(i/cols)*gap}px;width:${r}px;height:${r}px;border-radius:50%;background:${col};box-shadow:0 0 18px ${col}88;${ap((t-at-i*0.03)/0.3)}"></div>`;return h};
const LETTER=(x,y,ch,k,col,fs=150,w=200)=>`<div class="a bd" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;border-radius:40px;display:flex;align-items:center;justify-content:center;font-size:${fs}px;line-height:1;text-transform:none;color:${col};background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 3px ${col},0 0 50px ${col}44;${ap(k)}">${ch}</div>`;
const VLINES=(x,y,k,col='#fff')=>{let h='';for(let i=0;i<5;i++){const kk=eo(clamp(k-i*0.25));h+=`<div class="a" style="left:${x+i*70}px;top:${y}px;width:14px;height:${(380-(i%2)*70)*kk}px;border-radius:7px;background:${i==0?GOLD:col};opacity:${i==0?1:.55};box-shadow:0 0 24px ${i==0?GOLD:col}66"></div>`;}return h;};

Object.assign(SC,{
// 0 Intro
c0b0(t,d,si){
  const td=W(si,'долоон'),tx=W(si,'хэдхэн'),ts=W(si,'сонин');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'МОНГОЛ УЛС',v:'1941',unit:'он',col:GOLD,fs:170});
  h+=VLINES(1380,220,(t-td)/0.5);
  h+=V.chip(114,470,'700 гаруй жил хэрэглэсэн бичгээ солив',(t-td)/0.4,GOLD,44);
  h+=V.chip(114,600,'Хэдхэн жилийн дотор',(t-tx)/0.4,BLU,44);
  h+=V.chip(114,730,'Сонин, сурах бичиг, албан бичиг — бүгд шинэ үсгээр',(t-ts)/0.4,GREEN,42);
  return h;
},
c0b1(t,d,si){
  const th=W(si,'хоёр'),ty=W(si,'яагаад');
  let h=HEAD(t,110,150,[['Гэтэл хоёр сарын өмнө','lt',54,'',-0.6]]);
  h+=LETTER(110,270,'Aa',(t-th)/0.4,BLU,130,260)+V.txt(420,340,'өөр үсэг сонгочихсон байсан',(t-th-0.4)/0.45,{fs:56});
  h+=LETTER(110,590,'Бб',(t-ty)/0.4,GOLD,130,260)+V.txt(420,640,'ЯАГААД КИРИЛЛ?',(t-ty)/0.45,{col:GOLD,fs:96});
  return h;
},
c0b2(t,d){return STING(t,d);},
// 1 Script of 800 years
c1b0(t,d,si){
  const tt=W(si,'тататунга'),tu=W(si,'уйгур'),tm=W(si,'монгол');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'ЧИНГИС ХААН · НАЙМАН',v:'1204',unit:'он',col:GOLD,fs:170});
  h+=V.emo(1400,220,300,'📜',(t-tt)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,470,'Тататунга гэдэг бичээчийг олзолсон',(t-tt)/0.4,BLU,44);
  h+=V.chip(114,600,'Хан хөвгүүдэд уйгур бичиг заалгасан',(t-tu)/0.4,GREEN,44);
  h+=V.txt(110,740,'МОНГОЛ БИЧГИЙН ЭХЛЭЛ',(t-tm)/0.45,{col:GOLD,fs:80});
  return h;
},
c1b1(t,d,si){
  const tz=W(si,'зүүнээс'),tc=W(si,'цөөхөн'),te=W(si,'эзэнт');
  let h=HEAD(t,110,150,[['Дээрээс доош бичдэг','lt',54,'',-0.6]]);
  h+=VLINES(1300,250,(t-0.2)/0.6);
  h+=ARR(1240,260,1240,620,(t-0.3)/0.6,GOLD,8)+ARR(1300,700,1620,700,(t-tz)/0.6,BLU,8);
  h+=V.chip(114,290,'⬇ Дээрээс доош',(t-0.3)/0.4,GOLD,46);
  h+=V.chip(114,420,'➡ Мөр нь зүүнээс баруун тийш',(t-tz)/0.4,BLU,46);
  h+=V.chip(114,550,'Дэлхийд ийм бичиг тун цөөхөн',(t-tc)/0.4,GREEN,46);
  h+=V.chip(114,720,'📜 Зарлиг, захидал, Монголын нууц товчоо',(t-te)/0.4,COAL,42);
  return h;
},
c1b2(t,d,si){
  const tm=W(si,'мянга'),tz=W(si,'зохиожээ'),tc=W(si,'чин');
  let h=HEAD(t,110,150,[['Бусдад ч үлгэр болсон','lt',54,'',-0.6]]);
  h+=V.stat(110,250,(t-tm+0.3)/0.45,{meta:'МАНЖ БИЧИГ',v:'1599',unit:'он',col:GOLD,fs:170});
  h+=NODE(1250,330,'Монгол бичиг',(t-tm)/0.4,GOLD,44)+ARR(1250,400,1250,520,(t-tz)/0.5,'#fff',7)+NODE(1250,590,'Манж бичиг',(t-tz)/0.4,BLU,44);
  h+=V.chip(114,640,'Монгол бичгээс авч зохиосон',(t-tz)/0.4,BLU,44);
  h+=V.chip(114,770,'Хожим Чин гүрний төрийн бичиг болсон',(t-tc)/0.4,GREEN,44);
  return h;
},
// 2 Not the only script
c2b0(t,d,si){
  const t1=W(si,'мянга'),t2=W(si,'мянга',1);
  let h=HEAD(t,110,150,[['Монголчууд ганц бичиг хэрэглээгүй','lt',54,'',-0.6]]);
  h+=ICARD(110,260,820,420,(t-t1+0.3)/0.4,'🔲','Дөрвөлжин үсэг','1269 · Пагва лам · Хубилай хааны зарлиг',GOLD,150);
  h+=ICARD(990,260,820,420,(t-t2+0.3)/0.4,'✒️','Тод үсэг','1648 · Зая бандида · ойрадуудад',BLU,150);
  h+=V.chip(114,740,'Бичиг бүр өөр зорилготой',(t-t2-1.5)/0.4,GREEN,44);
  return h;
},
c2b1(t,d,si){
  const tz=W(si,'занабазар'),td=W(si,'далбаан'),tg=W(si,'гэхдээ'),tb=W(si,'босоо');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'СОЁМБО ҮСЭГ',v:'1686',unit:'он',col:GOLD,fs:170});
  h+=V.emo(1400,220,300,'🇲🇳',(t-td)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,470,'Занабазар зохиосон',(t-tz)/0.4,GOLD,44);
  h+=V.chip(114,600,'Эхний тэмдэг нь төрийн далбаан дээр',(t-td)/0.4,RED,44);
  h+=V.txt(110,740,'ТАСРАЛТГҮЙ ХЭРЭГЛЭГДСЭН НЬ: БОСОО БИЧИГ',(t-tb)/0.45,{col:GOLD,fs:64});
  return h;
},
// 3 Written vs spoken
c3b0(t,d,si){
  const tb=W(si,'бичиг'),tz=W(si,'зуун',1)>0?W(si,'зуун',1):W(si,'зуун');
  let h=HEAD(t,110,150,[['Нэг том асуудал','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-0.6)/0.45,{meta:'БИЧИГ ҮСЭГТЭН МАШ ЦӨӨН',v:'1921',unit:'он',col:GOLD,fs:160});
  h+=DOTS(1100,260,100,10,62,40,'rgba(255,255,255,.18)',t,tz-1.2)+DOTS(1100,260,2,10,62,40,GOLD,t,tz);
  h+=V.chip(114,600,'100 хүн тутмын хэдхэн нь л уншиж, бичдэг',(t-tz)/0.4,GOLD,44);
  h+=SRC(114,720,'Ойролцоо тооцоо',(t-tz-0.5)/0.4);
  return h;
},
c3b1(t,d,si){
  const ta=W(si,'агула'),tu=W(si,'уул'),tn=W(si,'нэг'),ts=W(si,'сурахад');
  let h=HEAD(t,110,150,[['800 жилийн өмнөх дуудлагаар бичдэг','lt',54,'',-0.6]]);
  h+=V.stat(110,250,(t-ta)/0.45,{meta:'БИЧИХДЭЭ',v:'агула',col:BLU,fs:150});
  h+=ARR(820,380,960,380,(t-tu)/0.5,GOLD,8);
  h+=V.stat(1000,250,(t-tu)/0.45,{meta:'ХЭЛЭХДЭЭ',v:'уул',col:GOLD,fs:150});
  h+=V.chip(114,620,'Нэг үсэг эхэнд, дунд, адагт өөр хэлбэртэй',(t-tn)/0.4,GREEN,44);
  h+=V.chip(114,750,'⏳ Сурахад цаг их ордог',(t-ts)/0.4,RED,44);
  return h;
},
c3b2(t,d,si){
  const tx=W(si,'хялбарчлах'),ts=W(si,'солих');
  let h=HEAD(t,110,150,[['Зорилго: ард түмнээ хурдан бичиг үсэгтэй болгох','lt',50,'',-0.6]]);
  h+=ICARD(110,280,820,400,(t-tx)/0.4,'✂️','Хялбарчлах уу?','Хуучин бичгээ засах',BLU,150);
  h+=ICARD(990,280,820,400,(t-ts)/0.4,'🔁','Солих уу?','Шинэ үсэг авах',GOLD,150);
  h+=V.txt(110,750,'МАРГААН ЭХЭЛСЭН',(t-ts-0.6)/0.45,{col:GOLD,fs:80});
  return h;
},
// 4 Latin first
c4b0(t,d,si){
  const tt=W(si,'турк'),tz=W(si,'зөвлөлтийн');
  let h=HEAD(t,110,150,[['Дэлхий даяар латин үсгийн давалгаа','lt',54,'',-0.6]]);
  h+=V.stat(110,250,(t-tt+0.6)/0.45,{meta:'🇹🇷 ТУРК · АРАБ ҮСГЭЭС ЛАТИН РУУ',v:'1928',unit:'он',col:GOLD,fs:160});
  h+=LETTER(1300,260,'Aa',(t-tt)/0.4,BLU,170,340);
  h+=V.chip(114,620,'Зөвлөлтийн олон үндэстэн ч латин үсэг авсан',(t-tz)/0.4,BLU,44);
  return h;
},
c4b1(t,d,si){
  const tg=W(si,'гучаад'),ts=W(si,'сонин'),tx=W(si,'хоёрдугаар');
  let h=HEAD(t,110,150,[['Монгол ч энэ замаар явсан','lt',54,'',-0.6]]);
  h+=TL(t,260,470,1400,[[0.1,'1930-аад','Латинд шилжих шийдвэр',BLU,tg-0.6],[0.55,'📰','Зарим сонин латинаар',GREEN,ts],[0.95,'1941.02','Латин цагаан толгой батлагдсан',GOLD,tx-1.2]],80);
  h+=V.txt(110,760,'АЛБАН ЁСООР: ЛАТИН',(t-tx)/0.45,{col:GOLD,fs:80});
  return h;
},
// 5 Two months later
c5b0(t,d,si){
  const tm=W(si,'мянга'),tl=W(si,'латиныг'),tk=W(si,'кирилл');
  let h=HEAD(t,110,150,[['Хоёрхон сарын дараа','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tm+0.3)/0.45,{meta:'ШИЙДВЭР',v:'1941.03.25',col:GOLD,fs:150});
  h+=LETTER(1150,560,'Aa',(t-tl)/0.4,COAL,120,240)+ARR(1410,680,1500,680,(t-tk)/0.5,GOLD,8)+LETTER(1520,560,'Бб',(t-tk)/0.4,GOLD,120,240);
  h+=V.chip(114,560,'Латиныг орхисон',(t-tl)/0.4,RED,46);
  h+=V.chip(114,700,'Кирилл үсэгт шилжинэ',(t-tk)/0.4,GOLD,46);
  return h;
},
c5b1(t,d,si){
  const tg=W(si,'гучаад'),td=W(si,'дахин'),tm=W(si,'монгол');
  let h=HEAD(t,110,150,[['Учир нь: Зөвлөлт бодлогоо өөрчилсөн','lt',54,'',-0.6]]);
  h+=NODE(400,400,'Араб, бусад үсэг',(t-0.3)/0.4,COAL,40)+ARR(640,400,800,400,(t-0.6)/0.5,'#fff',7)+NODE(960,400,'Латин',(t-0.8)/0.4,BLU,44)+ARR(1090,400,1250,400,(t-td)/0.5,GOLD,7)+NODE(1420,400,'Кирилл',(t-td)/0.4,GOLD,48);
  h+=V.chip(114,560,'1930-аад оны сүүл: латинаас кирилл рүү',(t-tg)/0.4,GOLD,44);
  h+=V.chip(114,690,'🇲🇳 Хамгийн ойр холбоотой Монгол дагасан',(t-tm)/0.4,RED,44);
  return h;
},
c5b2(t,d,si){
  const tx=W(si,'хэвлэх'),ts=W(si,'сурах'),tb=W(si,'багш'),to=W(si,'орос');
  let h=HEAD(t,110,150,[['Бодит шалтгаан ч байв','lt',54,'',-0.6]]);
  h+=ROW4([['🖨️','Хэвлэх үйлдвэр','',BLU,tx],['📚','Сурах бичиг','',GREEN,ts],['👩‍🏫','Багш','',GOLD,tb],['🧑‍🔧','Мэргэжилтэн','',ORA,tb+0.6]],t,270,400,300);
  h+=V.chip(114,640,'Бүгд хойд хөршөөс ирдэг байсан',(t-tb-1.2)/0.4,BLU,44);
  h+=V.chip(114,770,'Нэг үсэгтэй бол орос хэл сурахад хялбар',(t-to)/0.4,GREEN,44);
  return h;
},
c5b3(t,d,si){
  const tk=W(si,'казах'),tn=W(si,'нэг');
  let h=HEAD(t,110,150,[['Монгол ганцаараа биш','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-0.8)/0.45,{meta:'ЛАТИНААС КИРИЛЛ РҮҮ',v:'1940',unit:'он',col:GOLD,fs:150});
  h+=ROW4([['🇰🇿','Казах','',BLU,tk],['🇰🇬','Киргиз','',RED,tk+0.5],['🇺🇿','Узбек','',GREEN,tk+1.0],['🇹🇯','Тажик','',ORA,tk+1.5]],t,520,400,270);
  h+=V.chip(114,830,'1941: ээлж Монголд ирсэн',(t-tn)/0.4,GOLD,42);
  return h;
},
// 6 35 letters
c6b0(t,d,si){
  const td=W(si,'дамдинсүрэн'),tg=W(si,'гучин'),tx=W(si,'хоёр'),tn=W(si,'нийт');
  let h=HEAD(t,110,150,[['Шинэ үсгийн дүрэм','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'✍️ Цэндийн Дамдинсүрэн боловсруулсан',(t-td+0.6)/0.4,BLU,44);
  h+=V.stat(110,380,(t-tg)/0.45,{meta:'ОРОС ЦАГААН ТОЛГОЙ',v:'33',unit:'үсэг',col:BLU,fs:150});
  h+=V.txt(700,470,'+',(t-tx)/0.4,{fs:120});
  h+=LETTER(820,400,'Ө',(t-tx)/0.4,GOLD,150,220)+LETTER(1070,400,'Ү',(t-tx-0.3)/0.4,GOLD,150,220);
  h+=V.txt(1340,470,'=',(t-tn)/0.4,{fs:120})+V.stat(1460,380,(t-tn)/0.45,{meta:'НИЙТ',v:'35',col:GOLD,fs:170});
  h+=V.chip(114,730,'Монгол хэлэнд хэрэгтэй хоёр үсэг нэмсэн',(t-tx)/0.4,GOLD,44);
  return h;
},
c6b1(t,d,si){
  const tm=W(si,'мянга'),tb=W(si,'бүх'),te=W(si,'хэрэв'),tl=W(si,'лайк'),tsb=W(si,'сувагт');
  let a=HEAD(t,110,150,[['Дайны жилүүдэд удааширсан','lt',54,'',-0.6]]);
  a+=V.stat(110,230,(t-tm+0.3)/0.45,{meta:'БҮРЭН ШИЛЖСЭН',v:'1946.01.01',col:GOLD,fs:150});
  a+=V.chip(114,560,'📰 Бүх сонин хэвлэл кирилл үсгээр',(t-tb)/0.4,BLU,44);
  a+=V.chip(114,690,'🏛️ Бүх албан хэрэг кирилл үсгээр',(t-tb-0.8)/0.4,GREEN,44);
  let h=FADE(1-(t-te+0.5)/0.35,a);
  if(t>te-0.2){h+=HEAD(t-te+0.2,110,200,[['Ийм түүх сонирхолтой байна уу?','lt',60,'',0]]);h+=V.likesub(t,tl,tsb,114,460,56);}
  return h;
},
// 7 Gains and losses
c7b0(t,d,si){
  const ts=W(si,'сурахад'),td=W(si,'дугуйлан'),tj=W(si,'жараад'),tn=W(si,'дийлэнх');
  let h=HEAD(t,110,150,[['Юу хожив?','lt',60,'',-0.6]]);
  h+=V.chip(114,270,'🗣️ Хэлдгээрээ бичдэг — сурахад амар',(t-ts+0.8)/0.4,GREEN,46);
  h+=V.chip(114,400,'🏫 Улс даяар бичиг үсгийн дугуйлан',(t-td)/0.4,BLU,46);
  h+=V.stat(110,540,(t-tj)/0.45,{meta:'1960-ААД ОН ГЭХЭД',v:'Дийлэнх нь',unit:'бичиг үсэгтэй',col:GOLD,fs:120});
  h+=V.emo(1420,260,300,'📖',(t-ts)/0.5,{glow:'rgba(59,209,111,.2)'});
  return h;
},
c7b1(t,d,si){
  const tn=W(si,'нэг'),tu=W(si,'угийн'),tt=W(si,'тавиур');
  let h=HEAD(t,110,150,[['Юу алдав?','lt',60,'',-0.6]]);
  h+=ROW3([['📚','Өвөг дээдсийн ном','',BLU,tn],['✉️','Захидал','',GOLD,tn+0.9],['🌳','Угийн бичиг','',GREEN,tu]],t,270,540,320);
  h+=V.chip(114,660,'Нэг үеийн дотор уншиж чадахаа больсон',(t-tu-0.8)/0.4,RED,44);
  h+=V.chip(114,790,'800 жилийн өв номын сангийн тавиур дээр үлдсэн',(t-tt)/0.4,COAL,42);
  return h;
},
c7b2(t,d,si){
  const tx=W(si,'халх'),tk=W(si,'кирилл'),tg=W(si,'гүүр');
  let h=HEAD(t,110,150,[['Аялгуу өөр ч нэг бичиг','lt',54,'',-0.6]]);
  h+=NODE(420,360,'Халх',(t-tx)/0.4,BLU,44)+NODE(960,360,'Буриад',(t-tx-0.4)/0.4,GREEN,44)+NODE(1500,360,'Өвөр монгол',(t-tx-0.8)/0.4,ORA,44);
  h+=NODE(960,560,'Босоо бичиг',(t-tx-1.4)/0.4,GOLD,50)+ARR(420,410,860,520,(t-tx-1.6)/0.5,GOLD,6)+ARR(960,410,960,500,(t-tx-1.6)/0.5,GOLD,6)+ARR(1500,410,1060,520,(t-tx-1.6)/0.5,GOLD,6);
  h+=V.chip(114,700,'Кирилл нь халх аялгуунд тулгуурласан',(t-tk)/0.4,BLU,44);
  h+=V.chip(114,820,'Энэ гүүр суларсан',(t-tg)/0.4,RED,44);
  return h;
},
// 8 Return attempt
c8b0(t,d,si){
  const tm=W(si,'мянга'),td=W(si,'дөрвөн'),tg=W(si,'гэвч');
  let h=HEAD(t,110,150,[['Үндэсний бичгээ сэргээх хөдөлгөөн','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tm+0.3)/0.45,{meta:'ШИЙДВЭР ГАРСАН',v:'1991',unit:'он',col:GOLD,fs:150});
  h+=V.chip(114,540,'«1994 оноос монгол бичигт шилжинэ»',(t-td)/0.4,BLU,46);
  h+=[['👩‍🏫','Багш'],['📚','Сурах бичиг'],['💰','Мөнгө']].map(([e,l],n)=>ICARD(960+n*290,250,270,250,(t-tg-0.4-n*0.6)/0.4,e,l,'',RED,100)).join('');
  h+=V.txt(110,720,'ХОЙШЛОГДСОН',(t-tg-2.2)/0.45,{col:RED,fs:90});
  return h;
},
c8b1(t,d,si){
  const tz=W(si,'зургаадугаар'),tx=W(si,'хоёр'),tk=W(si,'кирилл');
  let h=HEAD(t,110,150,[['Өнөөдөр','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'🏫 Сурагчид 6-р ангиас монгол бичиг үздэг',(t-tz+0.6)/0.4,BLU,46);
  h+=V.stat(110,400,(t-tx+0.3)/0.45,{meta:'ХУУЛИЙН ДАГУУ',v:'2025.01.01',col:GOLD,fs:150});
  h+=V.chip(114,740,'Төрийн албан бичиг: кирилл + монгол хос бичгээр',(t-tk)/0.4,GREEN,44);
  return h;
},
c8b2(t,d,si){
  const tg=W(si,'гудамжны');
  let h=MNMAP(MNV,(P)=>PT(P,[111.7,41.6],120*eo(clamp((t-0.3)/0.8)),GOLD,40,.3)+LBL(P,[111.7,41.9],'ӨВӨР МОНГОЛ',0,0,30,'#fff',clamp((t-0.5)*2),'middle',800));
  h+=HEAD(t,110,150,[['Өвөр Монголд','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'ОГТ ОРХИОГҮЙ',(t-0.8)/0.45,{col:GOLD,fs:90});
  h+=V.chip(114,470,'Гудамжны хаяг, ном, сонин',(t-tg)/0.4,BLU,44);
  h+=V.chip(114,600,'Өнөөг хүртэл босоо бичгээр',(t-tg-1.2)/0.4,GREEN,44);
  return h;
},
c8b3(t,d,si){
  const tu=W(si,'узбекистан'),tk=W(si,'казахстан'),tm=W(si,'монгол');
  let h=HEAD(t,110,150,[['Бусад улс өөр зам сонгож байна','lt',54,'',-0.6]]);
  h+=ICARD(110,260,540,330,(t-tu)/0.4,'🇺🇿','Узбекистан','Кириллээс латин руу',GREEN,120);
  h+=ICARD(690,260,540,330,(t-tk)/0.4,'🇰🇿','Казахстан','Латин руу шилжиж байна',BLU,120);
  h+=ICARD(1270,260,540,330,(t-tm)/0.4,'🇲🇳','Монгол','Кирилл + үндэсний бичиг',GOLD,120);
  h+=V.txt(110,690,'КИРИЛЛЭЭ ХАДГАЛЖ, БИЧГЭЭ СЭРГЭЭХ',(t-tm-1.5)/0.45,{col:GOLD,fs:70});
  return h;
},
// 9 Conclusion
c9b0(t,d,si){
  const t1=W(si,'мянга'),t2=W(si,'эхлээд'),t3=W(si,'кирилл'),t4=W(si,'бүрэн'),t5=W(si,'одоо');
  let h=HEAD(t,110,150,[['Монгол бичгийн туулсан зам','lt',54,'',-0.6]]);
  h+=TL(t,180,440,1560,[[0.03,'1204','Монгол бичиг',GOLD,t1-0.3],[0.3,'1941.02','Латин',BLU,t2-0.4],[0.55,'1941.03','Кирилл',RED,t3-0.4],[0.78,'1946','Бүрэн шилжсэн',GREEN,t4-1.5],[0.99,'2025','Хос бичиг',GOLD,t5]],66);
  h+=V.txt(110,720,'ХОС БИЧГИЙН ҮЕ ЭХЭЛЖ БАЙНА',(t-t5)/0.45,{col:GOLD,fs:78});
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чи монгол бичгээр уншиж чадах уу? 💬',tq:0,next:['Монголын','эзэнт гүрэн',' яагаад задарсан бэ?']});},
});
