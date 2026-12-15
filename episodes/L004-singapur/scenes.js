// L004 — Сингапур хэрхэн баян улс болсон бэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A',SKY='#4FB6FF',SG='702',MY='458';
// red "no" badge that pops onto a card corner
const NOX=k=>`<div style="position:absolute;right:-18px;top:-18px;width:68px;height:68px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#FF7A66,#D00000 75%);box-shadow:0 0 26px rgba(255,30,20,.6),inset 0 2px 0 rgba(255,255,255,.4);transform:scale(${eo(k)})"><i style="position:absolute;left:16px;right:16px;top:30px;height:8px;border-radius:4px;background:#fff;transform:rotate(45deg)"></i><i style="position:absolute;left:16px;right:16px;top:30px;height:8px;border-radius:4px;background:#fff;transform:rotate(-45deg)"></i></div>`;
// icon card: big emoji on top, bold label, small status line
const ICARD=(x,y,w,h,k,e,l,st,stc,es=150,lf=38)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.11}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:18px;right:18px;top:${h*.11+es+22}px;text-align:center;font-size:${lf}px;line-height:1.12">${l}</div><div style="position:absolute;left:0;right:0;bottom:${h*.075}px;text-align:center;font-size:28px;font-weight:600;color:${stc}">${st}</div>`);
// wide row card: emoji at left, bold title + light subtitle
const RCARD=(x,y,w,h,k,e,ti,sub,tc='',extra='')=>V.card(x,y,w,h,k,`<div style="position:absolute;left:34px;top:50%;transform:translateY(-50%);font-size:${h*.62}px;line-height:1">${e}</div><div style="position:absolute;left:${h*.62+74}px;top:0;bottom:0;right:24px;display:flex;flex-direction:column;justify-content:center"><div class="bd" style="font-size:56px;line-height:1.05;white-space:nowrap;${tc?`color:${tc}`:''}">${ti}</div><div class="lt" style="font-size:31px;margin-top:10px;white-space:nowrap;opacity:.8">${sub}</div></div>`,34,extra);
// point at fraction u along a lon/lat polyline
const ALONG=(pts,u)=>{const n=pts.length-1,x=clamp(u)*n,i=Math.min(n-1,Math.floor(x));return d3.geoInterpolate(pts[i],pts[i+1])(x-i)};

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tl=W(si,'ли'),tc=W(si,'уйлжээ'),tt=W(si,'түүний'),tu=W(si,'ус'),tb=W(si,'баялаг'),ta=W(si,'арми'),to=W(si,'олон');
  let h=HEAD(t,110,186,[['1965 · 8-р сарын 9','lt',60,'',0.2],['ЖИЖИГХЭН','bd',134,'',0.8],['АРАЛ','bd',134,`color:${RED}`,1.2]]);
  // retro TV: the live broadcast
  const noise=0.05+0.04*Math.sin(t*40),cry=t>tc,kl=eo((t-tl)/0.5);
  h+=`<div class="a" style="left:1064px;top:220px;width:756px;height:500px;border-radius:52px;background:linear-gradient(160deg,#2c241c,#14100c);box-shadow:inset 0 0 0 10px #35291f,0 40px 90px rgba(0,0,0,.65);${ap((t-0.3)/0.6,30)}">
   <div style="position:absolute;left:42px;top:42px;right:42px;bottom:42px;border-radius:36px;overflow:hidden;background:radial-gradient(circle at 50% 42%,#707070,#1b1b1b 78%)">
    <div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:200px;line-height:1;filter:grayscale(.8) contrast(1.05)">${cry?'😢':'🎙️'}</div>
    <div class="bd" style="position:absolute;left:0;right:0;bottom:40px;text-align:center;font-size:44px;letter-spacing:.14em;opacity:${kl}">Lee Kuan Yew</div>
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,${noise}) 0 2px,transparent 2px 5px)"></div>
    <div style="position:absolute;inset:0;box-shadow:inset 0 0 90px rgba(0,0,0,.75)"></div></div>
   <div style="position:absolute;right:50px;top:-50px;display:flex;align-items:center;gap:14px;opacity:${kl}"><i style="width:16px;height:16px;border-radius:50%;background:${RED};box-shadow:0 0 14px ${RED};opacity:${Math.sin(t*5)>0?1:.35}"></i><span class="meta" style="font-size:26px;white-space:nowrap">Шууд дамжуулалт · 1965</span></div></div>`;
  if(tt)[['💧','Ус',tu],['⛏️','Баялаг',tb],['🪖','Арми',ta]].forEach(([e,l,at],i)=>{h+=V.card(110+i*296,616,272,266,(t-at)/0.4,`<div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:124px;line-height:1;filter:grayscale(${eo((t-at-0.3)/0.4)*.7})">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:28px;text-align:center;font-size:38px">${l}</div>${NOX((t-at-0.25)/0.3)}`,30);});
  if(to)h+=V.chip(1064,760,'«Энэ улс удаан тогтохгүй»',(t-to)/0.5,RED,40);
  return h;
},
c0b1(t,d,si){
  const ta=W(si,'америкаас'),ty=W(si,'яаж'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  let h=HEAD(t,110,186,[['Нэг хүнд ногдох ДНБ','lt',56,'',0],['60 ЖИЛД ~175×','bd',132,`color:${RED}`,0.5]]);
  h+=V.bars(t,110,440,1710,[['🇸🇬 Сингапур · 1965',516,k=>'$'+V.num(516*k),'#8f8f99',0.6],['🇸🇬 Сингапур · 2024',90700,k=>'$'+V.num(90700*k),RED,1.2],['🇺🇸 АНУ · 2024',85800,k=>'$'+V.num(85800*k),SKY,ta||3]],90700,{lw:480,rh:128,vw:300,lf:40,vf:58});
  const out=tl?1-eo((t-tl+0.5)/0.3):1;
  if(ty&&out>0.01)h+=`<div class="a" style="inset:0;opacity:${out}">`+V.chip(114,822,'Яаж?',(t-ty)/0.5,GOLD,42)+'</div>';
  if(tl)h+=V.likesub(t,tl,tsb,114,812,44);
  return h;
},
c0b2(t,d){return STING(t,d);},
// ---------------- 1. Abandoned island ----------------
c1b0(t,d,si){
  const th=W(si,'харин'),tg=W(si,'газар');
  const v={type:'merc',box:[[99.2,-0.6],[105.4,7.4]],rect:[980,170,840,740]};
  const sep=eo((t-th-1)/1.5);
  let h=MAP(v,{[MY]:{fill:'#ffffff',op:0.24*(1-sep)+0.07,stroke:'rgba(255,255,255,.5)',sw:1},[SG]:{fill:RED,op:1,glow:26,stroke:'#fff',sw:2}},(P)=>LBL(P,[101.9,4.4],'МАЛАЙЗ',0,0,44,'#fff',0.9-0.4*sep,'middle',800)+PT(P,[103.82,1.35],16*(1+.2*Math.sin(t*3)),RED,30)+LBL(P,[103.82,1.35],'СИНГАПУР',30,60,44,'#fff',1,'middle',800),50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,110,186,[['1963 → 1965','lt',60,'',0.2],['МАЛАЙЗААС','bd',124,'',0.6],['ХАСАГДСАН','bd',124,`color:${RED}`,th||2]]);
  if(tg){const k=eo((t-tg)/0.8),ub=Math.sqrt(4704)*4.1,sg=Math.sqrt(735)*4.1,x2=110+ub+50;
    h+=`<div class="a" style="left:110px;top:${846-ub}px;width:${ub}px;height:${ub}px;${ap((t-tg)/0.5)}"><div style="position:absolute;left:0;bottom:0;width:${ub*k}px;height:${ub*k}px;border-radius:18px;background:rgba(255,255,255,.10);box-shadow:inset 0 0 0 2px rgba(255,255,255,.5)"></div><div class="meta" style="position:absolute;left:22px;bottom:${ub*k-52}px;font-size:26px;white-space:nowrap;opacity:${k}">4 704 км²</div></div>
      <div class="a bd" style="left:110px;top:858px;font-size:32px;${ap((t-tg-0.1)/0.5)}">Улаанбаатар</div>
      <div class="a" style="left:${x2}px;top:${846-sg}px;width:${sg}px;height:${sg}px;${ap((t-tg-0.3)/0.5)}"><div style="position:absolute;left:0;bottom:0;width:${sg*k}px;height:${sg*k}px;border-radius:12px;background:linear-gradient(180deg,#FF6A55,${RED} 55%,#C01010);box-shadow:0 0 34px ${RED}"></div><div class="meta" style="position:absolute;left:0;bottom:${sg*k+12}px;font-size:26px;white-space:nowrap;opacity:${k}">735 км²</div></div>
      <div class="a bd" style="left:${x2}px;top:858px;font-size:32px;${ap((t-tg-0.4)/0.5)}">Сингапур</div>`;
    h+=V.chip(x2+sg+64,768,'~6 дахин жижиг',(t-tg-1.2)/0.4,RED,38);}
  return h;
},
c1b1(t,d,si){
  const tn=W(si,'нүүрс'),to=W(si,'нэг'),tq=W(si,'тэгвэл');
  let h=HEAD(t,110,186,[['Сингапур · 1965','lt',60,'',0],['ЯДУУ АРАЛ','bd',130,'',0.3]]);
  h+=ICARD(110,430,400,340,(t-0.2)/0.5,'💧','Ус','Хөршөөс худалдаж авна','#FF5A45');
  h+=ICARD(534,430,400,340,(t-tn)/0.5,'⛏️','Газрын баялаг','Огт байхгүй','#FF5A45');
  if(to)h+=V.card(958,430,862,340,(t-to)/0.5,`<div class="meta" style="position:absolute;left:40px;top:32px;font-size:26px">Нэг хүнд ногдох орлого / жил</div><div style="position:absolute;left:36px;top:84px;display:flow-root"><div class="bd" style="font-size:190px;line-height:1;white-space:nowrap;${V.white}">$${V.num(516*eo((t-to-0.3)/1.2))}</div></div><div class="lt" style="position:absolute;left:42px;bottom:30px;font-size:36px;opacity:.8">≈ өдөрт 1.4 доллар</div>`);
  if(tq)h+=`<div class="a" style="left:0;right:0;top:806px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;font-size:40px;font-weight:600;gap:18px;padding:20px 40px 20px 34px;${ap((t-tq)/0.5)}"><i style="width:17px;height:17px;background:${GOLD};box-shadow:0 0 18px ${GOLD}"></i>Тэгвэл юуны ачаар баяжсан бэ?</div></div>`;
  return h;
},
// ---------------- 2. Location & port ----------------
c2b0(t,d,si){
  const tb=W(si,'байршил'),te=W(si,'энэтхэгийн'),tm=W(si,'малаккын'),tw=W(si,'дэлхийн');
  const v={type:'merc',box:[[66,-13],[140,31]],rect:[760,150,1120,790]},PP=proj(v);
  const R1=[[66,9],[80,5.8],[95,5.6],[100.5,3.2],[103.8,1.2],[107,4],[114,12],[121,22],[128,30]],R2=[[66,13],[80,5.5],[95,5.4],[100.5,3],[103.8,1.2],[108,2],[113,4],[118,8]];
  const k=eo((t-tw)/3);
  let h=MAP(v,{[SG]:{fill:RED,op:1,glow:30,stroke:'#fff',sw:2}},(P,path)=>{
    let s=LBL(P,[79,-7],'ЭНЭТХЭГИЙН ДАЛАЙ',0,0,34,'#8FD3FF',eo((t-te)/0.5),'middle',700)+LBL(P,[126,3.5],'НОМХОН ДАЛАЙ',0,0,34,'#8FD3FF',eo((t-te-0.6)/0.5),'middle',700);
    s+=LINE(path,R1,k,GOLD,6,'2 14')+LINE(path,R2,eo((t-tw-0.8)/3),'#fff',4,'2 14');
    s+=PT(P,[103.82,1.35],15*(1+.25*Math.sin(t*3)),RED,34)+LBL(P,[103.82,1.35],'СИНГАПУР',0,62,34,'#fff',eo((t-tb)/0.5),'middle',800)+LBL(P,[100.4,6.6],'МАЛАККЫН ХООЛОЙ',-14,-30,30,'#fff',eo((t-tm)/0.5),'end',700);
    return s;},50,{land:'rgba(255,255,255,.07)'});
  // cargo ships sailing the gold route
  if(tw)for(let i=0;i<4;i++){const u=(t*0.04+i/4)%1,p=PP(ALONG(R1,u));h+=V.emo(p[0]-34,p[1]-46,68,'🚢',1,{bob:3,sp:2+i*.3,extra:`opacity:${(eo((t-tw-1.2)/1)*Math.sin(Math.PI*u)).toFixed(3)}`});}
  h+=HEAD(t,110,186,[['Ганц том давуу тал','lt',56,'',0],['БАЙРШИЛ','bd',150,`color:${RED}`,tb||1]]);
  if(tm)h+=V.chip(114,470,'Энэтхэгийн далай ↔ Номхон далай',(t-tm)/0.5,SKY,34);
  if(tw)h+=V.chip(114,560,'Дэлхийн далайн худалдааны гол зам',(t-tw)/0.5,GOLD,34);
  return h;
},
c2b1(t,d,si){
  const tc=W(si,'2024'),tr=W(si,'ерэн');
  let h=HEAD(t,110,186,[['Дэлхийн хамгийн том','lt',56,'',0],['ДАМЖИН ӨНГӨРӨХ БООМТ','bd',104,'',0.4]]);
  // container yard
  const C=[RED,SKY,GOLD,GREEN,'#ff8a3d','#e9e9ee'],cw=78,ch=70;let s=`<svg class="a" style="left:110px;top:440px;overflow:visible" width="940" height="430">`;
  for(let i=0;i<60;i++){const col=i%12,row=Math.floor(i/12),k=eo((t-0.5-i*0.05)/0.4),x=col*cw,y=350-row*ch-(1-k)*70,c=C[(i*7)%6];
    s+=`<g opacity="${k}"><rect x="${x}" y="${y}" width="${cw-6}" height="${ch-6}" rx="6" fill="${c}"/><rect x="${x}" y="${y}" width="${cw-6}" height="${(ch-6)*.42}" rx="6" fill="rgba(255,255,255,.22)"/>${[14,28,42,56].map(dx=>`<line x1="${x+dx}" y1="${y+8}" x2="${x+dx}" y2="${y+ch-14}" stroke="rgba(0,0,0,.22)" stroke-width="3"/>`).join('')}</g>`;}
  s+=`<rect x="-10" y="${350+ch-2}" width="960" height="5" rx="2.5" fill="rgba(255,255,255,.35)"/>`;
  h+=s+'</svg>';
  if(tc){const n=41.1*eo((t-tc)/1.6);h+=V.card(1110,396,710,270,(t-tc)/0.5,`<div class="meta" style="position:absolute;left:40px;top:30px;font-size:26px">2024 оны контейнер эргэлт</div><div style="position:absolute;left:36px;top:80px;display:flow-root"><div class="bd" style="font-size:168px;line-height:1;white-space:nowrap;${V.grad(RED)}">${n.toFixed(1)}</div></div><div class="lt" style="position:absolute;left:430px;top:106px;font-size:52px;line-height:1.05">сая<br>TEU</div>`);}
  if(tr){const k=eo((t-tr)/1.2),R=62,c=2*Math.PI*R;h+=V.card(1110,694,710,196,(t-tr)/0.5,`<svg style="position:absolute;left:36px;top:24px" width="148" height="148"><circle cx="74" cy="74" r="${R}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="22"/><circle cx="74" cy="74" r="${R}" fill="none" stroke="${GOLD}" stroke-width="22" stroke-linecap="round" stroke-dasharray="${c*0.9*k} ${c}" transform="rotate(-90 74 74)" style="filter:drop-shadow(0 0 10px ${GOLD})"/></svg><div class="bd" style="position:absolute;left:222px;top:34px;font-size:78px;line-height:1;color:${GOLD}">~90%</div><div class="lt" style="position:absolute;left:224px;top:124px;font-size:32px;white-space:nowrap">өөр улс руу дамжин явна</div>`);}
  return h;
},
// ---------------- 3. Inviting the world ----------------
c3b0(t,d,si){
  const ts=W(si,'сингапур'),tc=W(si,'компаниудыг'),tx=W(si,'татварын'),tg=W(si,'бэлэн'),te=W(si,'цахилгаан'),tu=W(si,'удалгүй');
  let h=HEAD(t,110,186,[['Бусад нь айж байхад','lt',56,'',0],['ДЭЛХИЙГ','bd',140,'',ts||1],['УРЬСАН','bd',140,`color:${RED}`,(ts||1)+0.3]]);
  // companies of the world arriving at the island
  const cx=1560,cy=474,R=300;let ln='';
  ['🇺🇸','🇯🇵','🇩🇪','🇬🇧','🇳🇱'].forEach((f,i)=>{const a=(118+i*31)*Math.PI/180,k=eo((t-tc-i*0.15)/0.7),r=lerp(R+210,R,k),x=cx+r*Math.cos(a),y=cy-r*Math.sin(a);
    ln+=`<line x1="${x+(cx-x)*.27}" y1="${y+(cy-y)*.27}" x2="${x+(cx-x)*.5}" y2="${y+(cy-y)*.5}" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12" stroke-dashoffset="${(-t*26).toFixed(1)}" opacity="${k*.9}"/>`;
    h+=`<div class="a" style="left:${x-60}px;top:${y-45}px;font-size:90px;line-height:1;opacity:${k}">${f}</div>`;});
  h+=`<svg class="a" style="left:0;top:0" width="1920" height="1080">${ln}</svg>`;
  h+=V.emo(cx-130,cy-170,320,'🏝️',(t-(tc||2)+0.3)/0.5,{glow:'rgba(255,60,40,.22)'});
  h+=V.chip(114,580,'💸 Татварын хөнгөлөлт',(t-tx)/0.4,GOLD,34)+V.chip(644,580,'🏗️ Бэлэн газар',(t-tg)/0.4,GOLD,34)+V.chip(114,668,'⚡ Цахилгаан, зам',(t-te)/0.4,GOLD,34);
  if(tu){for(let i=0;i<10;i++)h+=V.emo(110+i*88,764,78,'🏭',(t-tu-0.1*i)/0.3,{bob:0});
    h+=`<div class="meta a" style="left:114px;top:864px;font-size:26px;${ap((t-tu-0.6)/0.5)}">Электроник · химийн үйлдвэрүүд</div>`;}
  return h;
},
c3b1(t,d,si){
  const ta=W(si,'англи'),ti=W(si,'ингэснээр'),tb=W(si,'боловсролд'),to=W(si,'олон');
  let h=HEAD(t,110,186,[['Бас нэг гол шийдвэр','lt',56,'',0],['АНГЛИ ХЭЛ','bd',140,'',ta||1]]);
  h+=V.card(110,440,840,420,(t-(ta||1)-0.4)/0.5,`<div class="meta" style="position:absolute;left:40px;top:32px;font-size:26px">Ажлын хэл</div><div style="position:absolute;right:36px;top:26px;font-size:112px;line-height:1">🌐</div><div style="position:absolute;left:36px;top:138px;display:flow-root"><div class="bd" style="font-size:160px;line-height:1;white-space:nowrap;${V.white}">English</div></div><div class="lt" style="position:absolute;left:42px;right:30px;bottom:34px;font-size:34px;line-height:1.15;opacity:${eo((t-ti)/0.5)}">= хөрөнгө оруулагчидтай нэг хэлээр</div>`);
  if(tb)h+=V.card(980,440,840,420,(t-tb)/0.5,`<div class="meta" style="position:absolute;left:40px;top:32px;font-size:26px">PISA 2022 · олон улсын шалгалт</div><div style="position:absolute;left:36px;top:104px;font-size:170px;line-height:1">🎓</div><div style="position:absolute;left:232px;top:134px;display:flow-root;opacity:${eo((t-to)/0.5)}"><div class="bd" style="font-size:108px;line-height:1;white-space:nowrap;${V.grad(GOLD)}">1-р байр</div></div><div class="lt" style="position:absolute;left:42px;bottom:34px;font-size:34px;white-space:nowrap;opacity:${eo((t-to-0.3)/0.5)}">Математик · Уншлага · Шинжлэх ухаан</div>`);
  return h;
},
// ---------------- 4. Clean government ----------------
c4b0(t,d,si){
  const ti=W(si,'итгэж'),ts=W(si,'сингапур'),ta=W(si,'авлигын'),tm=W(si,'сайд');
  let h=HEAD(t,110,186,[['Хөрөнгө оруулагч итгэлийг хайдаг','lt',52,'',0],['АВЛИГАГҮЙ','bd',150,'',ts||1],['ТӨР','bd',150,`color:${RED}`,(ts||1)+0.3]]);
  h+=V.emo(1440,160,330,'🛡️',(t-(ts||1))/0.6,{glow:'rgba(47,140,255,.3)'});
  if(ta)h+=V.card(1010,560,810,270,(t-ta)/0.5,`<div class="meta" style="position:absolute;left:40px;top:32px;font-size:24px;white-space:nowrap">Авлигын хэргийг шалгах товчоо · CPIB</div><div class="bd" style="position:absolute;left:38px;top:96px;font-size:62px;line-height:1.12">Хэнийг ч<br>шалгах эрхтэй</div><div style="position:absolute;right:34px;top:88px;font-size:150px;line-height:1">🔍</div>`);
  if(ti)h+=V.chip(114,600,'🤝 Итгэл байвал хөрөнгө ирнэ',(t-ti)/0.5,GOLD,38);
  if(tm)h+=V.chip(114,696,'👔 Сайд ч бай — шалгана',(t-tm)/0.5,RED,38);
  return h;
},
c4b1(t,d,si){
  const tz=W(si,'зарчим'),ts=W(si,'сайн'),tx=W(si,'хээл'),ty=W(si,'2024');
  let h=HEAD(t,110,186,[['Төрийн албан хаагчдад','lt',56,'',0],['ЭНГИЙН ЗАРЧИМ','bd',120,'',tz||1]]);
  h+=RCARD(110,424,850,200,(t-0.6)/0.5,'💼','Өндөр цалин','хувийн хэвшилтэй өрсөлдөхүйц','',t>ts?`box-shadow:inset 0 0 0 3px ${GREEN},0 0 40px ${GREEN}33`:'');
  h+=RCARD(110,650,850,200,(t-tx)/0.5,'⚖️','Хатуу шийтгэл','хээл хахууль авбал','#FF5A45',`box-shadow:inset 0 0 0 3px ${RED},0 0 40px ${RED}33`);
  if(ty){h+=`<div class="meta a" style="left:1014px;top:424px;font-size:25px;white-space:nowrap;${ap((t-ty)/0.5)}">Авлигын индекс · CPI 2024 · 180 орон</div>`;
    h+=V.bars(t,1010,480,810,[['1 · Дани',90,k=>Math.round(90*k),'#8f8f99',ty+0.2],['2 · Финланд',88,k=>Math.round(88*k),'#8f8f99',ty+0.4],['3 · Сингапур',84,k=>Math.round(84*k),RED,ty+0.6]],100,{lw:340,rh:126,vw:110,lf:38,vf:54});}
  return h;
},
// ---------------- 5. Housing & water ----------------
c5b0(t,d,si){
  const to=W(si,'өнөөдөр'),tt=W(si,'тэдний'),tw=W(si,'өөрийн');
  let h=V.blocks(t,1000,190,826,706,9,0.2);
  h+=HEAD(t,110,186,[['Хүн бүрт','lt',60,'',0],['ОРОН БАЙР','bd',140,'',0.5]]);
  if(to)h+=V.txt(104,416,`${Math.round(76*eo((t-to)/1.4))}%`,(t-to)/0.4,{col:RED,fs:250})+`<div class="a lt" style="left:114px;top:676px;font-size:40px;line-height:1.15;${ap((t-to-0.4)/0.5)}">иргэд төрийн барьсан<br>орон сууцанд</div>`;
  if(tt)h+=V.chip(114,806,'🔑 ~90% нь өөрийн байрны эзэд',(t-tw)/0.5,GREEN,38);
  return h;
},
c5b1(t,d,si){
  const tm=W(si,'малайзаас'),tb=W(si,'бохир'),td=W(si,'далайн');
  let h=HEAD(t,110,186,[['Хамгийн эмзэг асуудал','lt',56,'',0],['УС','bd',190,`color:${SKY}`,0.4]]);
  h+=V.emo(1500,150,290,'💧',(t-0.3)/0.6,{glow:'rgba(79,182,255,.3)'});
  if(tm){const k=eo((t-tm-0.3)/2),w=1710,now=(2026-1962)/(2061-1962);
    h+=`<div class="a" style="left:110px;top:478px;width:${w}px;height:150px;${ap((t-tm)/0.5)}">
     <div class="bd" style="position:absolute;left:0;top:0;font-size:40px;white-space:nowrap">1962 · гэрээ</div>
     <div class="bd" style="position:absolute;right:0;top:0;font-size:40px;white-space:nowrap;color:#FF5A45">2061 · дуусна</div>
     <div style="position:absolute;left:0;right:0;top:70px;height:16px;border-radius:8px;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08)"></div>
     <div style="position:absolute;left:0;width:${w*now*k}px;top:70px;height:16px;border-radius:8px;background:linear-gradient(90deg,#8FD3FF,${SKY});box-shadow:0 0 24px ${SKY}"></div>
     <div style="position:absolute;left:${w*now*k-15}px;top:63px;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 0 20px ${SKY}"></div>
     <div style="position:absolute;right:-6px;top:62px;width:32px;height:32px;border-radius:50%;background:${RED};box-shadow:0 0 22px ${RED};transform:scale(${1+.15*Math.sin(t*4)})"></div>
     <div class="bd" style="position:absolute;left:${w*now}px;top:108px;font-size:30px;white-space:nowrap;transform:translateX(-50%);opacity:${eo((t-tm-2)/0.4)*.8}">өнөөдөр</div></div>`;}
  if(tb)h+=RCARD(110,672,840,200,(t-tb)/0.5,'♻️','<span style="text-transform:none">NEWater</span>','бохир усыг ундны ус болгоно');
  if(td)h+=RCARD(980,672,840,200,(t-td)/0.5,'🌊','Далайн ус','давсгүйжүүлэх үйлдвэр');
  return h;
},
// ---------------- 6. The price ----------------
c6b0(t,d,si){
  const th=W(si,'хууль'),tb=W(si,'бохь'),tg=W(si,'гудамжинд'),tn=W(si,'нэг'),tp=W(si,'хэвлэлийн');
  let h=HEAD(t,110,186,[['Амжилт үнэгүй ирээгүй','lt',56,'',0],['ХАТУУ ДҮРЭМ','bd',140,`color:${RED}`,th||0.8]]);
  [['🚫','Бохь худалдахыг хориглосон','1992 оноос',tb],['🗑️','Хог хаявал торгууль','өндөр хэмжээний',tg],['🗳️','Нэг нам засаглана','1959 оноос',tn],['📰','Хэвлэлийн эрх чөлөө','хязгаарлагдмал',tp]].forEach(([e,l,s,at],i)=>{
    h+=ICARD(110+i*433,446,410,420,(t-at)/0.5,e,l,s,'rgba(255,255,255,.72)',156,34);});
  return h;
},
c6b1(t,d,si){
  const tm=W(si,'машин'),tz=W(si,'сингапурын');
  let h=HEAD(t,110,186,[['Амьжиргаа','lt',60,'',0],['МАШ ҮНЭТЭЙ','bd',124,'',0.5]]);
  [['🏠',0.6],['🍜',0.8],['🏥',1.0]].forEach(([e,at],i)=>{const u=(t*0.7+i*.33)%1;
    h+=V.emo(110+i*260,476,160,e,(t-at)/0.4)+`<div class="a bd" style="left:${110+i*260+156}px;top:476px;font-size:88px;line-height:1;color:${RED};text-shadow:0 0 24px rgba(255,31,31,.6);opacity:${(eo((t-at-0.2)/0.4)*Math.sin(Math.PI*u)).toFixed(3)};transform:translateY(${(40-80*u).toFixed(1)}px)">↑</div>`;});
  if(tm)h+=V.card(1030,196,790,470,(t-tm)/0.5,`<div style="position:absolute;left:36px;top:60px;font-size:184px;line-height:1">🚗</div><div class="meta" style="position:absolute;left:250px;top:60px;right:26px;font-size:25px;line-height:1.4">Машин эзэмших эрхийн бичиг · COE</div><div class="bd" style="position:absolute;left:248px;top:156px;font-size:70px;line-height:1.06">хэдэн арван<br>мянган $</div><div class="lt" style="position:absolute;left:46px;bottom:36px;font-size:36px;opacity:.8">машины үнээс гадна</div>`);
  if(tz)h+=V.chip(114,800,'Загварыг шууд хуулбарлах боломжгүй',(t-tz)/0.5,GOLD,38);
  return h;
},
// ---------------- 7. Conclusion ----------------
c7b0(t,d,si){
  const tr=W(si,'газрын'),tn=W(si,'биш'),ti=W(si,'итгэж'),tb=W(si,'боловсролтой'),td=W(si,'дэлхийд'),tm=W(si,'монгол'),tg=W(si,'гэвч');
  const A=1-eo((t-tm+0.3)/0.5);let h='';
  if(A>0.01){const ks=eo((t-tn+0.1)/0.4);
    h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,110,186,[['Улсыг баян болгодог нь','lt',56,'',0]]);
    h+=V.txt(110,262,'Газрын баялаг',(t-tr)/0.45,{fs:120,extra:`opacity:${1-ks*.55}`})+`<div class="a" style="left:96px;top:${262+54}px;width:${1010*ks}px;height:13px;border-radius:7px;background:linear-gradient(90deg,#FF5A45,${RED});box-shadow:0 0 26px ${RED}"></div>`;
    h+=V.txt(110,394,'биш',(t-tn)/0.45,{fs:120,col:RED});
    [['🤝','Итгэж болох төр',ti],['🎓','Боловсролтой хүмүүс',tb],['🌍','Дэлхийд нээлттэй',td]].forEach(([e,l,at],i)=>h+=V.card(110+i*578,580,560,270,(t-at)/0.5,`<div style="position:absolute;left:30px;top:66px;font-size:138px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:196px;top:0;bottom:0;right:22px;display:flex;align-items:center;font-size:40px;line-height:1.1">${l}</div>`));
    h+='</div>';}
  if(t>tm-0.3){const lt=t-tm;
    h+=HEAD(lt,110,186,[['Нэг хүнд ногдох ДНБ · 2024','lt',56,'',0],['~13 ДАХИН ЗӨРҮҮ','bd',124,`color:${RED}`,tg-tm]]);
    h+=V.bars(lt,110,450,1710,[['🇸🇬 Сингапур',90700,k=>'$'+V.num(90700*k),RED,0.4],['🇲🇳 Монгол',6750,k=>'$'+V.num(6750*k),SKY,1.0]],90700,{lw:400,rh:156,vw:320,lf:46,vf:64});
    h+=V.chip(114,790,'⛏️ Газрын баялаг: Монгол ≫ Сингапур',(lt-0.3)/0.5,GOLD,38);}
  return h;
},
c7b1(t,d,si){return V.outro(t,si,{q:'Бидэнд юу дутаад байна вэ? 💬',tq:W(si,'тэгвэл'),next:['Монголчууд яагаад','цөөхүүлээ',' вэ?']});},
});
SC.c0b2.sting=true;SC.c7b1.nocap=false;
SC.c4b0.mood='#2F6FDF';SC.c4b0.moodOp=.14;SC.c5b1.mood='#2F6FDF';SC.c5b1.moodOp=.2;SC.c6b0.mood='#C00000';SC.c6b0.moodOp=.26;
