// L004 — Сингапур хэрхэн баян улс болсон бэ?  (16:9 scenes for engine/long/long.html)
const GREEN='#3BD16F',GOLD='#FFD21A',SG='702',MY='458',ID='360';
const CARD=(x,y,w,h,k,inner,r=30,extra='')=>`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;${extra};${ap(k)}">${inner}</div>`;
const EMO=(x,y,s,e,k=1,extra='')=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1;${extra};${ap(k)}">${e}</div>`;
const LIKESUB=(t,tl,tsb,x,y)=>{const pl=1+0.12*Math.exp(-Math.pow((t-tl-0.25)*7,2)),ps=1+0.12*Math.exp(-Math.pow((t-tsb-0.3)*7,2)),sub=t>tsb+0.3;
  return `<div class="a" style="left:${x}px;top:${y}px;display:flex;gap:24px;${ap((t-tl+0.3)/0.4)}">
   <div class="lg" style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;transform:scale(${pl});${t>tl+0.25?'background:rgba(255,255,255,.22)':''}">👍 ЛАЙК</div>
   <div style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;transform:scale(${ps});background:${sub?'#2a2a2a':'radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%)'};box-shadow:${sub?'inset 0 0 0 1.5px rgba(255,255,255,.4)':'0 0 40px rgba(255,30,20,.55)'}">${sub?'🔔 SUBSCRIBED':'SUBSCRIBE'}</div></div>`;};
// item card: emoji + label + status
const ITEM=(x,y,e,l,st,stc,k,w=300,h=300)=>CARD(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:46px;text-align:center;font-size:110px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:70px;text-align:center;font-size:36px">${l}</div><div style="position:absolute;left:0;right:0;bottom:26px;text-align:center;font-size:26px;font-weight:700;color:${stc}">${st}</div>`,30);
// horizontal bars: rows [[label,value,display,color,appearAt]]
function HBARS(t,x,y,w,rows,max,rowH=110){
  return rows.map(([l,v,disp,col,at],i)=>{const k=eo((t-at)/1.2),bw=Math.max(6,(w-560)*v/max*k);
    return `<div class="a" style="left:${x}px;top:${y+i*rowH}px;width:${w}px;height:${rowH-24}px;${ap((t-at+0.2)/0.4)}">
     <div class="bd" style="position:absolute;left:0;top:50%;transform:translateY(-50%);width:300px;font-size:34px;white-space:nowrap">${l}</div>
     <div style="position:absolute;left:310px;top:8px;bottom:8px;width:${bw}px;border-radius:14px;background:${col};box-shadow:0 0 30px ${col}66"></div>
     <div class="bd" style="position:absolute;left:${330+bw}px;top:50%;transform:translateY(-50%);font-size:40px;white-space:nowrap">${disp(k)}</div></div>`;}).join('');
}
// city skyline of blocks rising
function BLOCKS(t,x,y,w,h,n,k0,col='rgba(255,255,255,.10)'){
  let s=`<svg class="a" style="left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${h}">`;const bw=w/n;
  for(let i=0;i<n;i++){const hh=h*(0.45+0.55*rnd(i+3)),k=eo((t-k0-i*0.06)/0.8),H=hh*k,bx=i*bw+6;
    s+=`<rect x="${bx}" y="${h-H}" width="${bw-12}" height="${H}" rx="6" fill="${col}" stroke="rgba(255,255,255,.25)"/>`;
    for(let r=0;r<Math.floor(H/34);r++)for(let c=0;c<3;c++)s+=`<rect x="${bx+10+c*(bw-32)/3}" y="${h-H+14+r*34}" width="${(bw-52)/3}" height="14" rx="2" fill="${rnd(i*50+r*3+c)>0.45?'rgba(255,210,120,.55)':'rgba(255,255,255,.08)'}"/>`;}
  return s+'</svg>';
}
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const NUM=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,' ');

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tl=W(si,'ли'),tc=W(si,'уйлжээ'),tt=W(si,'түүний'),tu=W(si,'ус'),tb=W(si,'баялаг'),ta=W(si,'арми'),to=W(si,'олон');
  let h=HEAD(t,120,200,[['1965 · 8-р сарын 9','lt',56,'',0.2],['ЖИЖИГХЭН','bd',130,'',0.8],['АРАЛ','bd',130,`color:${RED}`,1.2]]);
  // retro TV
  const noise=0.05+0.04*Math.sin(t*40);
  h+=`<div class="a" style="left:1080px;top:170px;width:700px;height:500px;border-radius:44px;background:#1a1612;box-shadow:inset 0 0 0 10px #2b241d,0 30px 80px rgba(0,0,0,.6);${ap((t-0.3)/0.6,30)}">
   <div style="position:absolute;left:40px;top:40px;right:40px;bottom:40px;border-radius:30px;overflow:hidden;background:radial-gradient(circle at 50% 45%,#5a5a5a,#1b1b1b 75%);filter:grayscale(1) contrast(1.1)">
    <div style="position:absolute;left:0;right:0;top:44px;text-align:center;font-size:150px;line-height:1">${t>tc?'😢':'🎙️'}</div>
    <div class="bd" style="position:absolute;left:0;right:0;bottom:56px;text-align:center;font-size:34px;letter-spacing:.12em;opacity:${eo((t-tl)/0.5)}">LEE KUAN YEW</div>
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,${noise}) 0 2px,transparent 2px 5px)"></div></div>
   <div class="meta" style="position:absolute;right:46px;top:-40px;font-size:22px;opacity:${eo((t-tl)/0.5)}">ШУУД ДАМЖУУЛАЛТ · 1965</div></div>`;
  [['💧','УС',tu],['⛏️','БАЯЛАГ',tb],['🪖','АРМИ',ta]].forEach(([e,l,at],i)=>{if(tt)h+=CARD(120+i*270,560,240,190,(t-at)/0.4,`<div style="position:absolute;left:0;right:0;top:26px;text-align:center;font-size:70px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:30px">${l}</div><div style="position:absolute;right:16px;top:12px;font-size:34px;font-weight:800;color:${RED}">✗</div>`,26);});
  if(to)h+=pill(1100,740,'«Энэ улс удаан тогтохгүй»',(t-to)/0.5);
  return h;
},
c0b1(t,d,si){
  const ta=W(si,'америкаас'),ty=W(si,'яаж'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  let h=HEAD(t,120,190,[['Нэг хүнд ногдох ДНБ','lt',52,'',0],['60 ЖИЛД ~175×','bd',110,`color:${RED}`,0.5]]);
  h+=HBARS(t,120,470,1680,[['Сингапур 1965',516,k=>'$'+NUM(516*k),'rgba(255,255,255,.5)',0.6],['Сингапур 2024',90700,k=>'$'+NUM(90700*k),RED,1.2],['АНУ 2024',85800,k=>'$'+NUM(85800*k),'#4FB6FF',ta||3]],92000);
  if(ty&&!tl)h+=pill(124,820,'Яаж?',(t-ty)/0.5);
  if(tl)h+=LIKESUB(t,tl,tsb,124,810);
  return h;
},
c0b2(t,d){ // brand sting
  const s=lerp(200,520,eo(t/1.2)),o=1-eo((t-d+0.5)/0.5);
  return `<div class="a" style="inset:0;opacity:${o}"><div class="a" style="left:${960-s/2}px;top:${470-s/2}px;width:${s}px;height:${s}px">${STAR(1.3)}</div>
   <img src="../../brand/v2/logo.jpg" class="a logo" style="left:${960-150}px;top:760px;height:110px;${ap((t-0.6)/0.6)}">
   <div class="meta a" style="left:0;right:0;top:900px;text-align:center;font-size:22px;${ap((t-1.1)/0.6)}">Сониуч занг тэтгэж, оюун ухааныг сэргээнэ</div></div>`;
},
// ---------------- 1. Abandoned island ----------------
c1b0(t,d,si){
  const th=W(si,'харин'),tg=W(si,'газар');
  const v={type:'merc',box:[[99,-1.5],[106,7.5]],rect:[880,150,920,760]};
  const sep=eo((t-th-1)/1.5);
  let h=MAP(v,{[MY]:{fill:'#ffffff',op:0.22*(1-sep)+0.06,stroke:'rgba(255,255,255,.5)',sw:1},[SG]:{fill:RED,op:1,glow:24,stroke:'#fff',sw:2}},(P)=>LBL(P,[101.8,4.3],'МАЛАЙЗ',0,0,30,'#fff',0.85,'middle')+PT(P,[103.82,1.35],14,RED,24)+LBL(P,[103.82,1.35],'СИНГАПУР',22,40,30,'#fff',1),50,{land:'rgba(255,255,255,.10)'});
  h+=HEAD(t,120,200,[['1963 → 1965','lt',56,'',0.2],['МАЛАЙЗААС','bd',110,'',0.6],['ХАСАГДСАН','bd',110,`color:${RED}`,th||2]]);
  if(tg){const k=eo((t-tg)/0.8),ub=Math.sqrt(4704)*4.2,sg=Math.sqrt(735)*4.2;
    h+=`<div class="a" style="left:120px;top:560px;display:flex;align-items:flex-end;gap:40px;${ap((t-tg)/0.5)}">
     <div style="text-align:center"><div style="width:${ub*k}px;height:${ub*k}px;border-radius:12px;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 2px rgba(255,255,255,.5)"></div><div class="bd" style="font-size:26px;margin-top:10px">УЛААНБААТАР</div></div>
     <div style="text-align:center"><div style="width:${sg*k}px;height:${sg*k}px;border-radius:8px;background:${RED};box-shadow:0 0 30px ${RED}"></div><div class="bd" style="font-size:26px;margin-top:10px">СИНГАПУР</div></div></div>`;
    h+=`<div class="meta a" style="left:620px;top:600px;font-size:22px;${ap((t-tg-0.5)/0.5)}">4 704 км² · 735 км²</div>`;}
  return h;
},
c1b1(t,d,si){
  const tn=W(si,'нүүрс'),to=W(si,'нэг'),tq=W(si,'тэгвэл');
  let h=HEAD(t,120,190,[['Сингапур · 1965','lt',56,'',0]]);
  h+=ITEM(120,320,'💧','УС','Хөршөөс худалдаж авна',RED,(t-0.2)/0.5,420,360);
  h+=ITEM(580,320,'⛏️','ГАЗРЫН БАЯЛАГ','Огт байхгүй',RED,(t-tn)/0.5,420,360);
  h+=CARD(1040,320,760,360,(t-to)/0.5,`<div class="meta" style="position:absolute;left:34px;top:28px;font-size:22px">НЭГ ХҮНД НОГДОХ ОРЛОГО / ЖИЛ</div><div class="bd" style="position:absolute;left:34px;top:90px;font-size:170px;line-height:1">$${NUM(516*eo((t-to-0.3)/1.2))}</div><div class="lt" style="position:absolute;left:38px;bottom:34px;font-size:34px;opacity:.75">≈ өдөрт 1.4 доллар</div>`,30);
  if(tq)h+=`<div class="a" style="left:0;right:0;top:760px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;font-size:36px;${ap((t-tq)/0.5)}"><i></i>Тэгвэл юуны ачаар баяжсан бэ?</div></div>`;
  return h;
},
// ---------------- 2. Location & port ----------------
c2b0(t,d,si){
  const tb=W(si,'байршил'),te=W(si,'энэтхэгийн'),tm=W(si,'малаккын'),tw=W(si,'дэлхийн');
  const v={type:'merc',box:[[62,-14],[142,32]],rect:[700,140,1120,800]};
  const k=eo((t-tw)/3);
  let h=MAP(v,{[SG]:{fill:RED,op:1,glow:30,stroke:'#fff',sw:2}},(P,path)=>{
    let s=LBL(P,[78,-6],'ЭНЭТХЭГИЙН ДАЛАЙ',0,0,26,'#8FD3FF',eo((t-te)/0.5),'middle')+LBL(P,[132,12],'НОМХОН ДАЛАЙ',0,0,26,'#8FD3FF',eo((t-te-0.6)/0.5),'middle');
    s+=LINE(path,[[70,8],[80,5.8],[95,5.6],[100.5,3.2],[103.8,1.2],[107,4],[114,12],[121,22],[128,30]],k,GOLD,5,'2 12');
    s+=LINE(path,[[62,12],[80,5.5],[95,5.4],[100.5,3],[103.8,1.2],[108,2],[113,4],[118,8]],eo((t-tw-0.8)/3),'#fff',3,'2 12');
    s+=PT(P,[103.82,1.35],12,RED,30)+LBL(P,[99.5,4.5],'МАЛАККЫН ХООЛОЙ',-16,-10,24,'#fff',eo((t-tm)/0.5),'end');
    for(let i=0;i<5;i++){const u=((t*0.12+i/5)%1);if(t>tw){const ip=d3.geoInterpolate([95,5.5],[118,18])(u),p=P(ip);s+=`<text x="${p[0]}" y="${p[1]}" font-size="34" text-anchor="middle">🚢</text>`;}}
    return s;},50,{land:'rgba(255,255,255,.10)'});
  h+=HEAD(t,120,200,[['Ганц том давуу тал','lt',52,'',0],['БАЙРШИЛ','bd',130,`color:${RED}`,tb||1]]);
  if(tm)h+=pill(124,470,'Энэтхэгийн далай ↔ Номхон далай',(t-tm)/0.5,'#4FB6FF');
  if(tw)h+=pill(124,550,'Дэлхийн далайн худалдааны гол зам',(t-tw)/0.5,GOLD);
  return h;
},
c2b1(t,d,si){
  const tc=W(si,'2024'),tr=W(si,'ерэн');
  let h=HEAD(t,120,190,[['Дэлхийн хамгийн том','lt',52,'',0],['ДАМЖИН ӨНГӨРӨХ БООМТ','bd',90,'',0.4]]);
  // container stacks
  const C=['#FF1F1F','#4FB6FF','#FFD21A','#3BD16F','#ff8a3d','#ffffff'];let s=`<svg class="a" style="left:120px;top:440px;overflow:visible" width="900" height="400">`;
  for(let i=0;i<60;i++){const col=i%12,row=Math.floor(i/12),k=eo((t-0.5-i*0.05)/0.4);s+=`<rect x="${col*72}" y="${330-row*70-(1-k)*60}" width="66" height="62" rx="5" fill="${C[(i*7)%6]}" opacity="${0.85*k}" stroke="rgba(0,0,0,.35)" stroke-width="2"/><line x1="${col*72+12}" y1="${336-row*70-(1-k)*60}" x2="${col*72+12}" y2="${386-row*70-(1-k)*60}" stroke="rgba(0,0,0,.25)" stroke-width="3" opacity="${k}"/>`;}
  h+=s+'</svg>';
  if(tc){const n=41.1*eo((t-tc)/1.6);h+=CARD(1120,400,680,250,(t-tc)/0.5,`<div class="meta" style="position:absolute;left:34px;top:26px;font-size:22px">2024 ОНЫ КОНТЕЙНЕР ЭРГЭЛТ</div><div class="bd" style="position:absolute;left:34px;top:76px;font-size:130px;line-height:1;color:${RED}">${n.toFixed(1)}</div><div class="lt" style="position:absolute;left:360px;top:120px;font-size:44px">сая TEU</div>`,30);}
  if(tr){const k=eo((t-tr)/1.2),R=70,c=2*Math.PI*R;h+=CARD(1120,680,680,200,(t-tr)/0.5,`<svg style="position:absolute;left:34px;top:22px" width="160" height="160"><circle cx="80" cy="80" r="${R}" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="22"/><circle cx="80" cy="80" r="${R}" fill="none" stroke="${GOLD}" stroke-width="22" stroke-dasharray="${c*0.9*k} ${c}" transform="rotate(-90 80 80)"/></svg><div class="bd" style="position:absolute;left:230px;top:40px;font-size:70px;color:${GOLD}">~90%</div><div class="lt" style="position:absolute;left:232px;top:124px;font-size:30px">өөр улс руу дамжин явна</div>`,30);}
  return h;
},
// ---------------- 3. Inviting the world ----------------
c3b0(t,d,si){
  const ts=W(si,'сингапур'),tc=W(si,'компаниудыг'),tx=W(si,'татварын'),tg=W(si,'бэлэн'),te=W(si,'цахилгаан'),tu=W(si,'удалгүй');
  let h=HEAD(t,120,200,[['Бусад нь айж байхад','lt',52,'',0],['ДЭЛХИЙГ','bd',120,'',ts||1],['УРЬСАН','bd',120,`color:${RED}`,(ts||1)+0.3]]);
  [['🇺🇸',0],['🇯🇵',1],['🇩🇪',2],['🇬🇧',3],['🇳🇱',4]].forEach(([f,i])=>{const k=eo((t-tc-i*0.15)/0.6),x=lerp(1780,1180+i*0,k),y=230+i*110;h+=`<div class="a" style="left:${lerp(1800,1240,k)}px;top:${y}px;font-size:72px;opacity:${k}">${f}</div><div class="a" style="left:${lerp(1890,1340,k)}px;top:${y+22}px;font-size:40px;color:${GOLD};opacity:${k}">→</div>`;});
  h+=`<div class="a" style="left:1460px;top:300px;font-size:200px;line-height:1;${ap((t-tc-0.4)/0.5)};filter:drop-shadow(0 0 40px rgba(255,31,31,.5))">🏝️</div>`;
  h+=`<div class="a" style="left:124px;top:560px;display:flex;gap:16px">`+[['💸 Татварын хөнгөлөлт',tx],['🏗️ Бэлэн газар',tg],['⚡ Цахилгаан, зам',te]].map(([l,at])=>`<div class="lg pg" style="position:relative;font-size:28px;${ap((t-at)/0.4)}"><i style="background:${GOLD};box-shadow:0 0 12px ${GOLD}"></i>${l}</div>`).join('')+`</div>`;
  if(tu){h+=`<div class="a" style="left:120px;top:700px;display:flex;gap:18px;${ap((t-tu)/0.5)}">`+Array.from({length:12},(_,i)=>`<div style="font-size:64px;opacity:${eo((t-tu-0.1*i)/0.3)}">🏭</div>`).join('')+`</div>`;
    h+=`<div class="meta a" style="left:1460px;top:560px;font-size:24px;${ap((t-tu-0.5)/0.5)}">ЭЛЕКТРОНИК · ХИМИ</div>`;}
  return h;
},
c3b1(t,d,si){
  const ti=W(si,'ингэснээр'),tb=W(si,'боловсролд'),to=W(si,'олон');
  let h=HEAD(t,120,200,[['Нэг гол шийдвэр','lt',52,'',0]]);
  h+=CARD(120,320,820,360,(t-0.6)/0.5,`<div class="meta" style="position:absolute;left:34px;top:28px;font-size:22px">АЖЛЫН ХЭЛ</div><div class="bd" style="position:absolute;left:34px;top:90px;font-size:140px;line-height:1">ENGLISH</div><div class="lt" style="position:absolute;left:38px;bottom:34px;font-size:32px;opacity:${eo((t-ti)/0.5)}">= дэлхийн хөрөнгө оруулагчидтай нэг хэлээр</div>`,30);
  if(tb)h+=CARD(1000,320,800,360,(t-tb)/0.5,`<div class="meta" style="position:absolute;left:34px;top:28px;font-size:22px">PISA 2022 · ОЛОН УЛСЫН ШАЛГАЛТ</div><div style="position:absolute;left:34px;top:84px;font-size:110px;line-height:1">🎓🥇</div><div class="bd" style="position:absolute;left:250px;top:100px;font-size:80px;line-height:1;color:${GOLD};opacity:${eo((t-to)/0.5)}">1-Р БАЙР</div><div class="lt" style="position:absolute;left:38px;bottom:34px;font-size:30px;opacity:${eo((t-to-0.3)/0.5)}">Математик · Уншлага · Шинжлэх ухаан</div>`,30);
  return h;
},
// ---------------- 4. Clean government ----------------
c4b0(t,d,si){
  const ts=W(si,'сингапур'),ta=W(si,'авлигын'),tm=W(si,'сайд');
  let h=HEAD(t,120,200,[['Хөрөнгө оруулагч итгэлийг хайдаг','lt',50,'',0],['АВЛИГАГҮЙ','bd',130,'',ts||1],['ТӨР','bd',130,`color:${RED}`,(ts||1)+0.3]]);
  h+=`<div class="a" style="left:1300px;top:180px;font-size:300px;line-height:1;${ap((t-ts)/0.6)};filter:drop-shadow(0 0 50px rgba(47,140,255,.5))">🛡️</div>`;
  if(ta)h+=CARD(1080,560,720,200,(t-ta)/0.5,`<div class="meta" style="position:absolute;left:34px;top:26px;font-size:22px">АВЛИГЫН ХЭРГИЙГ ШАЛГАХ ТОВЧОО · CPIB</div><div class="bd" style="position:absolute;left:34px;top:76px;font-size:44px;line-height:1.25">Хэнийг ч шалгах эрхтэй</div>`,28);
  if(tm)h+=pill(124,640,'👔 Сайд ч бай — шалгана',(t-tm)/0.5);
  return h;
},
c4b1(t,d,si){
  const tz=W(si,'зарчим'),ts=W(si,'сайн'),tx=W(si,'хээл'),ty=W(si,'2024');
  let h=HEAD(t,120,190,[['Энгийн зарчим','lt',52,'',tz||0]]);
  h+=CARD(120,300,800,170,(t-0.3)/0.5,`<div style="position:absolute;left:34px;top:34px;font-size:90px;line-height:1">💼</div><div class="bd" style="position:absolute;left:170px;top:44px;font-size:44px">Өндөр цалин</div><div class="lt" style="position:absolute;left:172px;top:104px;font-size:26px;opacity:.75">хувийн хэвшилтэй өрсөлдөхүйц</div>`,28,t>ts?'box-shadow:inset 0 0 0 2px '+GREEN:'');
  h+=CARD(120,500,800,170,(t-tx)/0.5,`<div style="position:absolute;left:34px;top:34px;font-size:90px;line-height:1">⚖️</div><div class="bd" style="position:absolute;left:170px;top:44px;font-size:44px;color:${RED}">Хатуу шийтгэл</div><div class="lt" style="position:absolute;left:172px;top:104px;font-size:26px;opacity:.75">хээл хахууль авбал</div>`,28,'box-shadow:inset 0 0 0 2px '+RED);
  if(ty){h+=`<div class="meta a" style="left:1000px;top:300px;font-size:22px;${ap((t-ty)/0.5)}">АВЛИГЫН ИНДЕКС · CPI 2024 · 180 ОРОН</div>`;
    h+=HBARS(t,1000,350,800,[['1 · Дани',90,k=>Math.round(90*k),'rgba(255,255,255,.45)',ty+0.2],['2 · Финланд',88,k=>Math.round(88*k),'rgba(255,255,255,.45)',ty+0.4],['3 · Сингапур',84,k=>Math.round(84*k),RED,ty+0.6]],100,100);}
  return h;
},
// ---------------- 5. Housing & water ----------------
c5b0(t,d,si){
  const to=W(si,'өнөөдөр'),tt=W(si,'тэдний'),tw=W(si,'өөрийн');
  let h=BLOCKS(t,980,170,840,720,9,0.2);
  h+=HEAD(t,120,200,[['Хүн бүрт','lt',56,'',0],['ОРОН БАЙР','bd',120,'',0.5]]);
  if(to)h+=`<div class="a" style="left:120px;top:440px;${ap((t-to)/0.5)}"><div class="bd" style="font-size:170px;line-height:1;color:${RED}">${Math.round(76*eo((t-to)/1.4))}%</div><div class="lt" style="font-size:34px;margin-top:6px">иргэд төрийн барьсан орон сууцанд</div></div>`;
  if(tt)h+=pill(124,760,`🔑 ~90% нь өөрийн байрны эзэд`,(t-tw)/0.5,GREEN);
  return h;
},
c5b1(t,d,si){
  const tm=W(si,'малайзаас'),tb=W(si,'бохир'),td=W(si,'далайн');
  let h=HEAD(t,120,190,[['Хамгийн эмзэг асуудал','lt',52,'',0],['УС','bd',150,'color:#4FB6FF',0.4]]);
  h+=`<div class="a" style="left:1450px;top:170px;font-size:240px;line-height:1;${ap((t-0.3)/0.6)};filter:drop-shadow(0 0 40px rgba(79,182,255,.6))">💧</div>`;
  if(tm){const k=eo((t-tm-0.3)/2),x0=120,w=1680;
    h+=`<div class="a" style="left:${x0}px;top:520px;width:${w}px;height:120px;${ap((t-tm)/0.5)}">
     <div style="position:absolute;left:0;right:0;top:50px;height:12px;border-radius:6px;background:rgba(255,255,255,.15)"></div>
     <div style="position:absolute;left:0;width:${w*k}px;top:50px;height:12px;border-radius:6px;background:#4FB6FF;box-shadow:0 0 20px #4FB6FF"></div>
     <div class="bd" style="position:absolute;left:0;top:0;font-size:30px">1962 · гэрээ</div>
     <div class="bd" style="position:absolute;left:${w*0.6}px;top:76px;font-size:26px;opacity:.7;transform:translateX(-50%)">өнөөдөр</div>
     <div class="bd" style="position:absolute;right:0;top:0;font-size:30px;color:${RED}">2061 · дуусна</div></div>`;}
  if(tb)h+=CARD(120,700,800,170,(t-tb)/0.5,`<div style="position:absolute;left:34px;top:36px;font-size:90px;line-height:1">♻️</div><div class="bd" style="position:absolute;left:170px;top:44px;font-size:44px">NEWater</div><div class="lt" style="position:absolute;left:172px;top:104px;font-size:26px;opacity:.75">бохир усыг ундны ус болгоно</div>`,28);
  if(td)h+=CARD(1000,700,800,170,(t-td)/0.5,`<div style="position:absolute;left:34px;top:36px;font-size:90px;line-height:1">🌊</div><div class="bd" style="position:absolute;left:170px;top:44px;font-size:44px">Далайн ус</div><div class="lt" style="position:absolute;left:172px;top:104px;font-size:26px;opacity:.75">давсгүйжүүлэх үйлдвэр</div>`,28);
  return h;
},
// ---------------- 6. The price ----------------
c6b0(t,d,si){
  const tb=W(si,'бохь'),tg=W(si,'гудамжинд'),tn=W(si,'нэг'),tp=W(si,'хэвлэлийн');
  let h=HEAD(t,120,200,[['Амжилт үнэгүй ирээгүй','lt',52,'',0],['ХАТУУ ДҮРЭМ','bd',120,`color:${RED}`,0.8]]);
  [['🚫','Бохь худалдахыг хориглосон','1992 оноос',tb],['🗑️','Хог хаявал торгууль','их хэмжээний',tg],['🗳️','Нэг нам засаглана','1959 оноос',tn],['📰','Хэвлэлийн эрх чөлөө','хязгаарлагдмал',tp]].forEach(([e,l,s,at],i)=>{
    h+=CARD(120+i*430,460,400,340,(t-at)/0.5,`<div style="position:absolute;left:0;right:0;top:40px;text-align:center;font-size:110px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:20px;right:20px;bottom:76px;text-align:center;font-size:30px;line-height:1.2">${l}</div><div style="position:absolute;left:0;right:0;bottom:30px;text-align:center;font-size:24px;opacity:.7">${s}</div>`,28);});
  return h;
},
c6b1(t,d,si){
  const tm=W(si,'машин'),tz=W(si,'сингапурын');
  let h=HEAD(t,120,200,[['Амьжиргаа','lt',56,'',0],['МАШ ҮНЭТЭЙ','bd',120,'',0.5]]);
  [['🏠',0.6],['🍜',0.8],['🏥',1.0]].forEach(([e,at],i)=>h+=EMO(120+i*170,480,110,e,(t-at)/0.4)+`<div class="a bd" style="left:${190+i*170}px;top:470px;font-size:44px;color:${RED};${ap((t-at-0.2)/0.4)}">↑</div>`);
  if(tm)h+=CARD(1000,250,800,380,(t-tm)/0.5,`<div style="position:absolute;left:40px;top:40px;font-size:150px;line-height:1">🚗</div><div class="meta" style="position:absolute;left:260px;top:56px;font-size:22px">МАШИН ЭЗЭМШИХ ЭРХИЙН БИЧИГ</div><div class="bd" style="position:absolute;left:260px;top:100px;font-size:64px;line-height:1.1">хэдэн арван<br>мянган $</div><div class="lt" style="position:absolute;left:44px;bottom:34px;font-size:30px;opacity:.75">машины үнээс гадна</div>`,30);
  if(tz)h+=pill(124,760,'Загварыг шууд хуулбарлах боломжгүй',(t-tz)/0.5,GOLD);
  return h;
},
// ---------------- 7. Conclusion ----------------
c7b0(t,d,si){
  const tu=W(si,'улсыг'),ti=W(si,'итгэж'),tb=W(si,'боловсролтой'),td=W(si,'дэлхийд'),tm=W(si,'монгол'),tg=W(si,'гэвч');
  const A=1-eo((t-tm+0.3)/0.5);let h='';
  if(A>0.01){h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,120,200,[['Баян болгодог нь','lt',56,'',0],['<s style="opacity:.45">ГАЗРЫН БАЯЛАГ</s>','bd',100,'',tu||1],['БИШ','bd',100,`color:${RED}`,(tu||1)+0.4]]);
    [['🤝','Итгэж болох төр',ti],['🎓','Боловсролтой хүмүүс',tb],['🌍','Дэлхийд нээлттэй',td]].forEach(([e,l,at],i)=>h+=CARD(120+i*570,580,540,200,(t-at)/0.5,`<div style="position:absolute;left:30px;top:44px;font-size:100px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:160px;top:72px;font-size:38px">${l}</div>`,28));
    h+='</div>';}
  if(t>tm-0.3){const lt=t-tm;
    h+=HEAD(lt,120,200,[['Нэг хүнд ногдох ДНБ · 2024','lt',52,'',0],['~13 ДАХИН ЗӨРҮҮ','bd',100,`color:${RED}`,tg-tm]]);
    h+=HBARS(lt,120,480,1680,[['Сингапур',90700,k=>'$'+NUM(90700*k),RED,0.4],['Монгол',6750,k=>'$'+NUM(6750*k),'#4FB6FF',1.0]],92000,130);
    h+=pill(124,780,'⛏️ Баялаг: Монгол ≫ Сингапур',(lt-0.3)/0.5,GOLD);}
  return h;
},
c7b1(t,d,si){
  const tm=W(si,'биднийг'),tq=W(si,'тэгвэл'),END=T.duration-T.scenes[si].start;
  const s=320*eo((t-tm+0.3)/0.8);
  if(t<END+0.3)return `<div class="a bd" style="left:0;right:0;top:140px;text-align:center;font-size:64px;${ap((t-tq)/0.5)}">Бидэнд юу дутаад байна вэ? 💬</div>
    <div class="lg a" style="left:120px;top:300px;width:900px;padding:34px 40px;border-radius:30px;display:flex;align-items:center;gap:26px;${ap((t-W(si,'дараагийн'))/0.5)}">
      <div style="flex:1"><div class="meta" style="font-size:20px">Дараагийн бичлэг</div><div class="lt" style="font-size:40px;margin-top:12px;line-height:1.2;white-space:normal">Монголчууд яагаад <b style="font-weight:800">цөөхүүлээ</b> вэ?</div></div>
      <div style="width:84px;height:84px;flex:none;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;font-size:36px">→</div></div>
    <div class="a" style="left:${1400-s*0.35}px;top:${330-s*0.35}px;width:${s*0.7}px;height:${s*0.7}px">${STAR()}</div><img class="a" src="../../brand/logo/logo-full.svg" style="left:${1400-97}px;top:450px;height:140px;opacity:${eo((t-tm+0.3)/0.5)};transform:scale(${lerp(.85,1,eo((t-tm+0.3)/0.6))});filter:drop-shadow(0 0 30px rgba(255,40,30,.35))">
    <div class="a" style="left:1060px;top:680px;width:680px;height:110px;border-radius:999px;background:radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%);box-shadow:0 0 60px rgba(255,30,20,.6),inset 0 2px 0 rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:46px;${ap((t-tm)/0.5)}"><span style="font-weight:500;opacity:.9;text-transform:none">@mongolmag</span>&nbsp;·&nbsp;ДАГААРАЙ</div>`;
  const e=t-END-0.3;
  return `<div class="a" style="inset:0;${ap(e/0.6,0)}">
    <img src="../../brand/v2/logo.jpg" class="a logo" style="left:120px;top:110px;height:80px">
    <div class="bd a" style="left:120px;top:250px;font-size:72px">Үргэлжлүүлэн үзээрэй</div>
    <div class="a" style="left:120px;top:400px;width:840px;height:472px;border-radius:24px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25);background:rgba(255,255,255,.03)"></div>
    <div class="a" style="left:1060px;top:400px;width:740px;height:416px;border-radius:24px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.18);background:rgba(255,255,255,.03)"></div>
    <div class="a" style="left:1330px;top:850px;width:200px;height:200px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,31,31,.6)"></div>
    <div class="a" style="left:1340px;top:120px;width:300px;height:300px">${STAR(.8)}</div></div>`;
},
});
SC.c7b1.nocap=false;
