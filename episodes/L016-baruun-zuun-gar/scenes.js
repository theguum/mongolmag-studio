// L016 — Зүүнгар яагаад Монголын баруун талд байсан бэ?  (16:9, engine/long/long.html — v3 kit)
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

// --- L016 helpers ---
const AS={type:'merc',box:[[72,35],[128,55]],rect:[820,210,1040,620]};
const GH={type:'merc',box:[[30,36],[114,60]],rect:[780,210,1090,610]};
const IM={type:'merc',box:[[104,37],[124,47.5]],rect:[860,200,980,640]};
const XMAP=(v,extra,op=.34)=>MAP(v,{[MN]:{fill:'#3a56c8',op,stroke:'rgba(255,255,255,.6)',sw:1.5}},extra,50);
const WING=(P,ll,rx,ry,col,k,l1,l2='',fs=30)=>{const p=P(ll),a=clamp(k),e=eo(a);return `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${rx*e}" ry="${ry*e}" fill="${col}" fill-opacity="${.3*a}" stroke="${col}" stroke-width="3" opacity="${a}" style="filter:drop-shadow(0 0 14px ${col})"/>`+LBL(P,ll,l1,0,l2?-4:10,fs,'#fff',a,'middle',800)+(l2?LBL(P,ll,l2,0,fs*.95,fs*.8,col,a,'middle',700):'');};
const SVGF=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">${inner}</svg>`;
const ST=(x,y,tx,fs,col,op=1,anc='middle',w=800)=>`<text x="${x}" y="${y}" fill="${col}" opacity="${clamp(op)}" font-size="${fs}" font-weight="${w}" text-anchor="${anc}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${tx}</text>`;
const COMPASS=(cx,cy,R,t,ks,kn,ke,kw)=>{const a=k=>clamp(k);let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.35)" stroke-width="3"/>`;
  s+=`<line x1="${cx-R}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="rgba(255,255,255,.18)" stroke-width="2"/><line x1="${cx}" y1="${cy-R}" x2="${cx}" y2="${cy+R}" stroke="rgba(255,255,255,.18)" stroke-width="2"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="26" fill="#fff"/><path d="M${cx} ${cy+30}V${cy+R-40}M${cx-22} ${cy+R-66}L${cx} ${cy+R-38}L${cx+22} ${cy+R-66}" stroke="${GOLD}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=ST(cx,cy+R+62,'ӨМНӨ · урд',40,GOLD,a(ks))+ST(cx,cy-R-28,'ХОЙД · ар',40,'#fff',a(kn));
  s+=`<g opacity="${a(ke)}"><circle cx="${cx+R}" cy="${cy}" r="16" fill="${BLU}"/></g>`+ST(cx+R+30,cy-6,'ЗҮҮН ГАР',40,BLU,a(ke),'start')+ST(cx+R+30,cy+36,'нар мандах',28,'#fff',a(ke),'start',500);
  s+=`<g opacity="${a(kw)}"><circle cx="${cx-R}" cy="${cy}" r="16" fill="${GREEN}"/></g>`+ST(cx-R-30,cy-6,'БАРУУН ГАР',40,GREEN,a(kw),'end')+ST(cx-R-30,cy+36,'нар жаргах',28,'#fff',a(kw),'end',500);
  return SVGF(s);};
const BATTLE=(t,kw,kr=0)=>{const k=eo(clamp(kw)),r=clamp(kr);const blk=(x,y,w,h,col,tx,tc='#0b0d14')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}"/>`+ST(x+w/2,y+h/2+14,tx,38,tc,1);
  let s=blk(1210,300,300,96,r>0?'#8a8a96':COAL,'ДАЙСАН')+blk(1210,590,300,96,RED,'ГОЛ','#fff');
  s+=`<rect x="1202" y="292" width="316" height="112" rx="22" fill="none" stroke="${RED}" stroke-width="6" opacity="${r}"/>`;
  s+=`<path d="M1190 640C940 610 930 250 1290 200" pathLength="1" stroke="${BLU}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${k} 2" style="filter:drop-shadow(0 0 12px ${BLU})"/>`;
  s+=`<path d="M1530 640C1780 610 1790 250 1430 200" pathLength="1" stroke="${GREEN}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${k} 2" style="filter:drop-shadow(0 0 12px ${GREEN})"/>`;
  s+=ST(1170,740,'ЗҮҮН ГАР',36,BLU,kw*2,'end')+ST(1550,740,'БАРУУН ГАР',36,GREEN,kw*2,'start');
  s+=`<g opacity="${r}"><path d="M1300 205V280M1420 205V280" stroke="${GOLD}" stroke-width="10" stroke-linecap="round"/><path d="M1282 262L1300 284L1318 262M1402 262L1420 284L1438 262" stroke="${GOLD}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return SVGF(s);};
const HUNT=(t,k)=>{const R=lerp(300,180,eo(clamp(k)));let s=`<circle cx="1380" cy="520" r="${R}" fill="rgba(255,210,26,.06)" stroke="rgba(255,255,255,.2)" stroke-width="2" stroke-dasharray="6 12"/>`;
  for(let i=0;i<28;i++){const a=i/28*2*Math.PI+t*.12;s+=`<circle cx="${(1380+R*Math.cos(a)).toFixed(1)}" cy="${(520+R*Math.sin(a)).toFixed(1)}" r="13" fill="${i%2?RED:GOLD}" style="filter:drop-shadow(0 0 8px ${RED})"/>`;}
  return SVGF(s);};
const GER=(cx,cy,k)=>SVGF(`<g opacity="${clamp(k)}" style="filter:drop-shadow(0 0 40px rgba(255,210,26,.25))"><path d="M${cx-190} ${cy}Q${cx-150} ${cy-150} ${cx} ${cy-190}Q${cx+150} ${cy-150} ${cx+190} ${cy}Z" fill="#f4f1ea"/><rect x="${cx-190}" y="${cy}" width="380" height="130" rx="10" fill="#e4dfd3"/><path d="M${cx-190} ${cy+20}H${cx+190}M${cx-190} ${cy+60}H${cx+190}" stroke="#c9a35a" stroke-width="8"/><rect x="${cx-26}" y="${cy-204}" width="52" height="22" rx="6" fill="#b8442a"/><rect x="${cx-44}" y="${cy+18}" width="88" height="112" rx="6" fill="#b8442a" stroke="${GOLD}" stroke-width="5"/></g>`);
const COLT=(x,y,title,col,items,t,ats)=>{let h=`<div class="a bd" style="left:${x}px;top:${y}px;width:780px;text-align:center;font-size:44px;white-space:nowrap;${V.grad(col)}">${title}</div>`;items.forEach((n,i)=>{h+=NODE(x+390,y+140+i*120,n,(t-ats[i])/0.4,col,46);});return h;};

Object.assign(SC,{
// 0 Intro
c0b0(t,d,si){
  const k=(t-0.5)/0.5;
  let h=HEAD(t,110,150,[['Үзэгчийн хүсэлт','lt',54,'',-0.6]]);
  h+=V.card(260,330,1400,380,k,`<div class="a" style="left:60px;top:64px;width:150px;height:150px;border-radius:50%;background:linear-gradient(135deg,${VIO},${BLU});display:flex;align-items:center;justify-content:center;font:800 80px Inter,sans-serif;color:#fff;text-transform:none">S</div>
   <div class="a" style="left:250px;top:62px;font:700 42px Inter,sans-serif;color:#fff;text-transform:none;white-space:nowrap">@SugarBatolzii <span style="font-weight:500;font-size:32px;color:rgba(255,255,255,.5);margin-left:14px">YouTube сэтгэгдэл</span></div>
   <div class="a" style="left:250px;top:136px;width:1090px;font:500 50px/1.3 Inter,sans-serif;color:#fff;text-transform:none">Baruun bolon zuun gariin ulsiin tuxtai yraad ogooch bayrlaa</div>
   <div class="a" style="left:250px;top:296px;font:600 36px Inter,sans-serif;color:rgba(255,255,255,.7);text-transform:none;white-space:nowrap">👍 1</div>`,40);
  h+=V.txt(260,770,'ӨНӨӨДӨР ЯГ ЭНЭ ТУХАЙ',(t-W(si,'тэгэхээр'))/0.45,{col:GOLD,fs:84});
  return h;
},
c0b1(t,d,si){
  const tz=W(si,'задлавал'),te=W(si,'эсрэг');
  let h=XMAP(AS,(P)=>LBL(P,[104,46.4],'МОНГОЛ',0,0,30,'#fff',.9,'middle',800)+WING(P,[85,45],120,78,GOLD,(t-0.5)/0.6,'ЗҮҮНГАР','хаант улс',34));
  h+=HEAD(t,110,150,[['Зүүнгарын хаант улс','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'ЗҮҮН + ГАР',(t-tz)/0.45,{col:GOLD,fs:104});
  h+=V.chip(114,470,'Нэр нь «зүүн гар» гэсэн үг',(t-tz-0.5)/0.4,GOLD,42);
  h+=V.chip(114,600,'Гэтэл Монголын баруун хязгаарт',(t-te)/0.4,RED,42);
  h+=ARR(1560,330,1180,330,(t-te)/0.7,RED,8)+V.txt(1250,250,'БАРУУН ТАЛД',(t-te)/0.45,{col:RED,fs:44});
  return h;
},
c0b2(t,d,si){
  const ty=W(si,'яагаад'),tx=W(si,'хоёр');
  let h=HEAD(t,110,150,[['Зүүн гар нэртэй улс','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'ЯАГААД БАРУУН ТАЛД?',(t-ty)/0.45,{col:GOLD,fs:110});
  h+=V.stat(110,460,(t-tx)/0.45,{meta:'ХАРИУЛТ НЬ',v:'2000',unit:'жилийн настай',col:BLU,fs:160});
  h+=V.chip(114,760,'Нэгэн зохион байгуулалтад нуугдаж байгаа',(t-tx-1.2)/0.4,BLU,42);
  return h;
},
c0b3(t,d){return STING(t,d);},
// 1 Facing south
c1b0(t,d,si){
  const tg=W(si,'хаалга'),tn=W(si,'нар'),tt=W(si,'тогтоохдоо');
  let h=HEAD(t,110,150,[['Эхлээд зүг чигээ олъё','lt',54,'',-0.6]]);
  h+=GER(1400,440,(t-0.3)/0.5);
  h+=ARR(1400,590,1400,790,(t-tg)/0.6,GOLD,10)+V.txt(1440,680,'УРАГШАА',(t-tg)/0.45,{col:GOLD,fs:48});
  h+=V.chip(114,290,'Гэрийн хаалга үргэлж урагшаа',(t-tg)/0.4,GOLD,44);
  h+=V.chip(114,420,'☀️ Нар луу хардаг',(t-tn)/0.4,ORA,44);
  h+=V.chip(114,550,'Монгол хүн урагшаа харж зүгээ тогтооно',(t-tt)/0.4,BLU,44);
  return h;
},
c1b1(t,d,si){
  const to=W(si,'өмнө'),tx=W(si,'хойд'),tz=W(si,'зүүн'),tb=W(si,'баруун');
  let h=HEAD(t,110,150,[['Урагшаа хараад зогсоход','lt',54,'',-0.6]]);
  h+=COMPASS(1330,520,200,t,(t-to)/0.4,(t-tx)/0.4,(t-tz)/0.4,(t-tb)/0.4);
  h+=V.chip(114,290,'Өмнө = урд зүг',(t-to)/0.4,GOLD,44);
  h+=V.chip(114,420,'Хойд = ар тал',(t-tx)/0.4,COAL,44);
  h+=V.chip(114,550,'Зүүн гар тал = нар мандах зүг',(t-tz)/0.4,BLU,40);
  h+=V.chip(114,680,'Баруун гар тал = нар жаргах зүг',(t-tb)/0.4,GREEN,40);
  return h;
},
c1b2(t,d,si){
  const td=W(si,'дорно'),to=W(si,'өрнө'),tt=W(si,'төрийн');
  let h=HEAD(t,110,150,[['Өөрөөр хэлбэл','lt',54,'',-0.6]]);
  h+=ICARD(110,270,820,400,(t-to)/0.4,'🌇','Баруун гар = өрнө','нар жаргах тал',GREEN,150);
  h+=ICARD(990,270,820,400,(t-td)/0.4,'🌅','Зүүн гар = дорно','нар мандах тал',BLU,150);
  h+=V.txt(110,730,'ЭНЭ ХОЁР ҮГ ДЭЭР ТӨРИЙН БҮТЭЦ ТОГТСОН',(t-tt+0.6)/0.45,{col:GOLD,fs:62});
  return h;
},
c1b3(t,d,si){
  const tz=W(si,'зүүн'),to=W(si,'орос');
  let h=HEAD(t,110,150,[['Нэг үг — хоёр утга','lt',54,'',-0.6]]);
  h+=V.stat(110,260,(t-tz)/0.45,{meta:'МОНГОЛ ХЭЛ',v:'зүүн',unit:'= гар + зүг',col:GOLD,fs:170});
  h+=V.stat(110,560,(t-to)/0.45,{meta:'АНГЛИ ХЭЛ',v:'left ≠ east',col:BLU,fs:130});
  h+=V.chip(1100,640,'Орос: левый ≠ восток',(t-to-0.6)/0.4,COAL,42);
  h+=V.chip(1100,330,'Баруун ч мөн адил',(t-tz-2.5)/0.4,GREEN,42);
  return h;
},
// 2 Xiongnu
c2b0(t,d,si){
  const tg=W(si,'гурав'),ts=W(si,'сыма');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'ХҮННҮ ГҮРЭН · МОДУН ШАНЬЮЙ',v:'МЭӨ 209',unit:'он',col:GOLD,fs:160});
  h+=V.emo(1400,220,300,'🏹',(t-0.6)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,470,'Уудам нутгаа гурав хуваан захирсан',(t-tg)/0.4,BLU,44);
  h+=V.chip(114,600,'📜 Сыма Цянь «Түүхэн тэмдэглэл»',(t-ts)/0.4,COAL,44);
  return h;
},
c2b1(t,d,si){
  const tg=W(si,'голын'),td=W(si,'дорно'),to=W(si,'өрнө'),tz=W(si,'залгамжлах');
  let h=XMAP(AS,(P)=>WING(P,[104,46.3],105,80,RED,(t-tg)/0.5,'ШАНЬЮЙ','гол',30)+WING(P,[118,46],120,84,BLU,(t-td)/0.5,'ЗҮҮН','сэцэн ван',30)+WING(P,[89.5,46],120,84,GREEN,(t-to)/0.5,'БАРУУН','сэцэн ван',30),.16);
  h+=HEAD(t,110,150,[['Гурван хэсэг','lt',54,'',-0.6]]);
  h+=V.chip(114,270,'Гол: шаньюй өөрөө',(t-tg)/0.4,RED,42);
  h+=V.chip(114,395,'Дорно: зүүн сэцэн ван',(t-td)/0.4,BLU,42);
  h+=V.chip(114,520,'Өрнө: баруун сэцэн ван',(t-to)/0.4,GREEN,42);
  h+=V.chip(114,680,'Зүүн сэцэн ван = залгамжлагч',(t-tz)/0.4,GOLD,40);
  return h;
},
c2b2(t,d,si){
  const ta=W(si,'арав'),to=W(si,'өвлөгдөн');
  let h=HEAD(t,110,150,[['Аравтын тогтолцоо','lt',54,'',-0.6]]);
  h+=[['10','Арав',BLU],['100','Зуу',GREEN],['1 000','Мянга',GOLD],['10 000','Түм',RED]].map(([n,l,c],i)=>ICARD(110+i*425,270,400,300,(t-ta-i*0.55)/0.4,`<b style="font-weight:800;font-size:92px">${n}</b>`,l,'',c,120)).join('');
  h+=V.chip(114,640,'Хоёр жигүүр + аравтын тогтолцоо',(t-to+2.5)/0.4,BLU,44);
  h+=V.chip(114,770,'Дараа дараагийн нүүдэлчин гүрнүүдэд өвлөгдсөн',(t-to)/0.4,GREEN,42);
  return h;
},
// 3 Chinggis
c3b0(t,d,si){
  const te=W(si,'ерэн'),tn=W(si,'нууц');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'ИХ МОНГОЛ УЛС · ЧИНГИС ХААН',v:'1206',unit:'он',col:GOLD,fs:170});
  h+=V.stat(110,500,(t-te)/0.45,{meta:'АРД ИРГЭДЭЭ ХУВААСАН',v:'95',unit:'мянгат',col:BLU,fs:160});
  h+=V.emo(1400,240,300,'📜',(t-tn+0.5)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=SRC(1290,590,'«Монголын нууц товчоо»',(t-tn)/0.4,28);
  return h;
},
c3b1(t,d,si){
  const tb=W(si,'боорчи'),ta=W(si,'алтайн'),tm=W(si,'мухулай'),tx=W(si,'хянганы');
  let h=XMAP(AS,(P)=>WING(P,[93.5,47.6],120,84,GREEN,(t-tb)/0.5,'БАРУУН ГАР','Боорчи',30)+WING(P,[116.5,47.6],120,84,BLU,(t-tm)/0.5,'ЗҮҮН ГАР','Мухулай',30)+LBL(P,[88.5,51.3],'▲ АЛТАЙ',0,0,26,GREEN,clamp((t-ta)/0.4),'middle',800)+LBL(P,[121.5,51.3],'▲ ХЯНГАН',0,0,26,BLU,clamp((t-tx)/0.4),'middle',800),.2);
  h+=HEAD(t,110,150,[['Гурван том хэсэг','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'Баруун гарын түмэн — Боорчи',(t-tb)/0.4,GREEN,40);
  h+=V.chip(114,400,'Алтайн уулс хүртэл',(t-ta)/0.4,GREEN,38);
  h+=V.chip(114,560,'Зүүн гарын түмэн — Мухулай',(t-tm)/0.4,BLU,40);
  h+=V.chip(114,680,'Хянганы нуруу хүртэл',(t-tx)/0.4,BLU,38);
  return h;
},
c3b2(t,d,si){
  const tn=W(si,'наяа'),tz=W(si,'засаг'),td=W(si,'дайнд');
  let h=XMAP(AS,(P)=>WING(P,[93.5,47.6],120,84,GREEN,1,'БАРУУН ГАР','Боорчи',30)+WING(P,[116.5,47.6],120,84,BLU,1,'ЗҮҮН ГАР','Мухулай',30)+WING(P,[105,46.6],88,72,RED,(t-tn+0.4)/0.5,'ГОЛ','Наяа',30),.2);
  h+=HEAD(t,110,150,[['Голын түмэн — Наяа','lt',54,'',-0.6]]);
  h+=V.txt(110,260,'ТӨВ · БАРУУН · ЗҮҮН',(t-tn-1.5)/0.45,{col:GOLD,fs:66});
  h+=V.chip(114,470,'🏛️ Засаг захиргаа',(t-tz)/0.4,BLU,44);
  h+=V.chip(114,600,'⚔️ Дайнд хэзээд бэлэн цэрэг',(t-td)/0.4,RED,44);
  return h;
},
// 4 Battle and hunt
c4b0(t,d,si){
  const tu=W(si,'угтаж'),tx=W(si,'хоёр'),tb=W(si,'бүсэлдэг');
  let h=BATTLE(t,(t-tx)/2.2);
  h+=HEAD(t,110,150,[['Тулааны талбарт','lt',54,'',-0.6]]);
  h+=V.chip(114,290,'Гол: дайсныг угтаж тогтооно',(t-tu)/0.4,RED,42);
  h+=V.chip(114,420,'Хоёр гар: хоёр талаас тойрно',(t-tx)/0.4,BLU,42);
  h+=V.txt(110,600,'БҮСЭЛНЭ',(t-tb)/0.45,{col:GOLD,fs:110});
  return h;
},
c4b1(t,d,si){
  const ta=W(si,'ар'),to=W(si,'оройтсон'),tn=W(si,'нууц');
  let h=BATTLE(t,1,(t-ta)/0.6);
  h+=HEAD(t,110,150,[['Ар талаас нь цохино','lt',54,'',-0.6]]);
  h+=V.chip(114,290,'Жигүүрийг тойрч ар талаас',(t-ta)/0.4,GOLD,42);
  h+=V.chip(114,420,'Мэдэх үед аль хэдийн оройтсон',(t-to)/0.4,RED,42);
  h+=V.txt(110,600,'ОЛОН ЯЛАЛТЫН НУУЦ',(t-tn+0.8)/0.45,{col:GOLD,fs:64});
  return h;
},
c4b2(t,d,si){
  const tt=W(si,'тойрог'),tx=W(si,'хумина'),tf=W(si,'хоол');
  let h=HUNT(t,(t-tt)/(Math.max(1,tx-tt)+1.5));
  h+=V.emo(1290,430,180,'🦌',1,{bob:0});
  h+=HEAD(t,110,150,[['Их ав хомрого','lt',54,'',-0.6]]);
  h+=V.chip(114,290,'Олон мянган цэрэг — асар том тойрог',(t-tt)/0.4,GOLD,40);
  h+=V.chip(114,420,'Тойргоо аажмаар хумина',(t-tx)/0.4,RED,42);
  h+=V.chip(114,600,'🍖 Хоол хүнс',(t-tf)/0.4,GREEN,44);
  h+=V.chip(114,730,'⚔️ Цэргийн сургууль',(t-tf-1.6)/0.4,BLU,44);
  return h;
},
// 5 Golden Horde
c5b0(t,d,si){
  const tz=W(si,'зүчийн'),tx=W(si,'хоёр'),tn=W(si,'нутаг');
  let h=HEAD(t,110,150,[['Эзэнт гүрэн тэлэхэд ёс нь дагаж тэлсэн','lt',54,'',-0.6]]);
  h+=NODE(380,380,'Чингис хаан',(t-0.8)/0.4,GOLD,44)+ARR(580,380,720,380,(t-tz+0.6)/0.5,'#fff',7)+NODE(960,380,'Ууган хүү Зүчи',(t-tz+0.4)/0.4,BLU,44)+ARR(1200,380,1340,380,(t-tz)/0.5,'#fff',7)+NODE(1560,380,'Алтан Орд',(t-tz-0.6)/0.4,GOLD,48);
  h+=V.chip(114,540,'Мөн хоёр гарт хуваагдсан',(t-tx)/0.4,BLU,46);
  h+=V.txt(110,700,'НУТАГ ШИНЭ, ЁС ХУУЧНААРАА',(t-tn)/0.45,{col:GOLD,fs:72});
  return h;
},
c5b1(t,d,si){
  const tb=W(si,'бат'),to=W(si,'зүүн'),tm=W(si,'монгол'),tx=W(si,'хэвээрээ');
  let h=XMAP(GH,(P)=>WING(P,[47,49.5],135,92,GOLD,(t-tb)/0.5,'БАРУУН ГАР','Бат хан',30)+WING(P,[69,47.8],135,92,BLU,(t-to)/0.5,'ЗҮҮН ГАР','Орд',30)+LBL(P,[47,43.2],'Ижил мөрөн',0,0,24,'#fff',clamp((t-tb-0.8)/0.4),'middle',600)+LBL(P,[69,41.6],'Казахстаны тал',0,0,24,'#fff',clamp((t-to-0.8)/0.4),'middle',600)+LBL(P,[104,46.6],'МОНГОЛ',0,0,26,'#fff',.9,'middle',800));
  h+=HEAD(t,110,150,[['Алтан Ордын хоёр гар','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'Баруун гар — Бат хан',(t-tb)/0.4,GOLD,42);
  h+=V.chip(114,410,'Зүүн гар — ах Орд',(t-to)/0.4,BLU,42);
  h+=V.chip(114,570,'Хэдэн мянган км-ийн цаана ч',(t-tm)/0.4,COAL,40);
  h+=V.chip(114,700,'Дорно тал нь зүүн гар хэвээр',(t-tx-0.8)/0.4,GREEN,40);
  return h;
},
// 6 Dayan Khan
c6b0(t,d,si){
  const ta=W(si,'арван'),tb=W(si,'батмөнх'),tm=W(si,'мандухай'),tn=W(si,'нэгтгэжээ');
  let h=V.stat(110,150,(t-ta+0.4)/0.45,{meta:'ЭЗЭНТ ГҮРЭН ЗАДАРСНЫ ДАРАА',v:'XVI зуун',unit:'эхэн',col:GOLD,fs:150});
  h+=ICARD(1010,200,390,360,(t-tb)/0.4,'👑','Батмөнх','Даян хаан',GOLD,130);
  h+=ICARD(1430,200,390,360,(t-tm)/0.4,'👸','Мандухай','сэцэн хатан',VIO,130);
  h+=V.chip(114,470,'Олон жил хоорондоо тэмцэлдсэн',(t-1.5)/0.4,RED,44);
  h+=V.txt(110,680,'ДАХИН НЭГТГЭСЭН',(t-tn+0.6)/0.45,{col:GOLD,fs:90});
  return h;
},
c6b1(t,d,si){
  const a=['цахар','халх','урианхай'].map(w=>W(si,w)),b=['ордос','түмэд','юншээбүү'].map(w=>W(si,w)),ts=W(si,'сэргээсэн');
  let h=HEAD(t,110,150,[['Даян хааны зургаан түмэн','lt',54,'',-0.6]]);
  h+=FADE((t-b[0]+0.6)/0.4,COLT(110,250,'БАРУУН ГУРВАН ТҮМЭН',GREEN,['Ордос','Түмэд','Юншээбүү'],t,b));
  h+=FADE((t-a[0]+0.6)/0.4,COLT(1030,250,'ЗҮҮН ГУРВАН ТҮМЭН',BLU,['Цахар','Халх','Урианхай'],t,a));
  h+=V.chip(114,790,'Хуучин хоёр гарын ёсыг шинээр сэргээсэн',(t-ts+1.2)/0.4,GOLD,40);
  return h;
},
c6b2(t,d,si){
  const tb=W(si,'боссон'),ty=W(si,'ялж'),tn=W(si,'нэг');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'ДАЛАН ТЭРГҮҮНИЙ ТУЛАЛДААН',v:'1510',unit:'он',col:GOLD,fs:170});
  h+=V.emo(1400,220,300,'⚔️',(t-0.6)/0.5,{glow:'rgba(255,31,31,.2)'});
  h+=V.chip(114,470,'Баруун түмэн эсэргүүцэн боссон',(t-tb+0.8)/0.4,RED,44);
  h+=V.chip(114,600,'Даян хаан ялсан',(t-ty)/0.4,GREEN,44);
  h+=V.txt(110,740,'ЗУРГААН ТҮМЭН — НЭГ ТӨР',(t-tn)/0.45,{col:GOLD,fs:72});
  return h;
},
// 7 Dzungar
c7b0(t,d,si){
  const to=W(si,'ойрадууд'),td=W(si,'дөрвөн'),tx=W(si,'дотроо');
  let h=XMAP(AS,(P)=>LBL(P,[105,46.5],'ХАЛХ',0,0,30,'#fff',.9,'middle',800)+WING(P,[87,46.3],135,90,GOLD,(t-to)/0.5,'ОЙРАД','Дөрвөн Ойрад',34));
  h+=HEAD(t,110,150,[['Эхний асуултдаа эргэн оръё','lt',54,'',-0.6]]);
  h+=V.chip(114,290,'Монголын баруун талд: Ойрадууд',(t-to)/0.4,GOLD,40);
  h+=V.chip(114,420,'«Дөрвөн Ойрад» холбоо',(t-td)/0.4,BLU,42);
  h+=V.chip(114,550,'Дотроо зүүн, баруун гартай',(t-tx)/0.4,GREEN,42);
  return h;
},
c7b1(t,d,si){
  const tc=W(si,'цорос'),tz=W(si,'зүүнгар'),tg=W(si,'газрын'),tx=W(si,'байр');
  let h=HEAD(t,110,150,[['Нэрний учир','lt',54,'',-0.6]]);
  h+=NODE(960,290,'ДӨРВӨН ОЙРАД',(t-0.3)/0.4,GOLD,48);
  h+=ARR(860,345,560,440,(t-0.8)/0.5,'#fff',6)+ARR(1060,345,1360,440,(t-0.8)/0.5,'#fff',6);
  h+=NODE(500,500,'Баруун гар',(t-1.0)/0.4,GREEN,44)+NODE(1420,500,'Зүүн гар · Цорос',(t-tc)/0.4,BLU,44);
  h+=ARR(1420,560,1420,640,(t-tz)/0.5,GOLD,7)+V.txt(1180,650,'ЗҮҮНГАР',(t-tz)/0.45,{col:GOLD,fs:104});
  h+=V.chip(114,640,'Газрын зураг дээрх байрлал БИШ',(t-tg)/0.4,RED,40);
  h+=V.chip(114,770,'Холбоон доторх байр суурь',(t-tx)/0.4,GREEN,40);
  return h;
},
c7b2(t,d,si){
  const to=W(si,'өөрсдөө'),tx=W(si,'халхаас'),ti=W(si,'ийнхүү');
  let h=XMAP(AS,(P)=>LBL(P,[106,46.5],'ХАЛХ',0,0,30,'#fff',.9,'middle',800)+WING(P,[87,46.3],150,96,'#8a8a96',(t-to)/0.5,'','',30)+LBL(P,[87,51.6],'ОЙРАД',0,0,30,'#fff',clamp((t-to)/0.4),'middle',800)+WING(P,[83.6,46.3],56,62,GREEN,(t-tx+0.6)/0.5,'баруун','гар',22)+WING(P,[90.4,46.3],56,62,GOLD,(t-tx+0.3)/0.5,'ЗҮҮН','ГАР',24));
  h+=ARR(1500,600,1260,600,(t-tx)/0.7,RED,8)+V.txt(1290,640,'БАРУУН ТИЙШ',(t-tx)/0.45,{col:RED,fs:36});
  h+=HEAD(t,110,150,[['Нууц тайлагдлаа','lt',54,'',-0.6]]);
  h+=V.chip(114,290,'Ойрадууд өөрсдөө баруун талд',(t-to)/0.4,COAL,40);
  h+=V.chip(114,420,'Зүүн гар нь ч Халхаас баруун талд',(t-tx)/0.4,GOLD,38);
  h+=V.txt(110,600,'ЗҮҮН ГАР —',(t-ti)/0.45,{col:GOLD,fs:84})+V.txt(110,700,'БАРУУН ТАЛД',(t-ti-0.4)/0.45,{col:RED,fs:84});
  return h;
},
c7b3(t,d,si){
  const t2=W(si,'мянга',1),tc=W(si,'цааз');
  let h=V.stat(110,150,(t+0.3)/0.45,{meta:'ЭРДЭНЭБААТАР ХУНТАЙЖ · ЗҮҮНГАРЫН ХААНТ УЛС',v:'1635',unit:'он орчим',col:GOLD,fs:160});
  h+=V.stat(110,480,(t-t2+0.3)/0.45,{meta:'ХАЛХ, ОЙРАДЫН НОЁДЫН ЧУУЛГАН',v:'1640',unit:'он',col:BLU,fs:160});
  h+=V.emo(1420,240,280,'📜',(t-tc+0.8)/0.5,{glow:'rgba(79,182,255,.2)'});
  h+=V.chip(1100,600,'«Дөчин дөрвөн хоёрын их цааз»',(t-tc+0.8)/0.4,BLU,40);
  return h;
},
c7b4(t,d,si){
  const tx=W(si,'хүчирхэг'),tm=W(si,'мянга'),te=W(si,'хэрэв'),tl=W(si,'лайк'),tsb=W(si,'сувагт');
  let a=HEAD(t,110,150,[['Галдан бошигт хааны үед','lt',54,'',-0.6]]);
  a+=V.chip(114,260,'Төв Азийн хамгийн хүчирхэг гүрний нэг',(t-tx+0.8)/0.4,GOLD,44);
  a+=V.stat(110,420,(t-tm+0.3)/0.45,{meta:'ЧИН УЛСЫН ЦЭРЭГТ ЦОХИГДОН МӨХСӨН',v:'1755–1758',col:RED,fs:150});
  let h=FADE(1-(t-te+0.5)/0.35,a);
  if(t>te-0.2){h+=HEAD(t-te+0.2,110,200,[['Ийм түүх сонирхолтой байна уу?','lt',60,'',0]]);h+=V.likesub(t,tl,tsb,114,460,56);}
  return h;
},
// 8 Names today
c8b0(t,d,si){
  const ts=W(si,'сөнөд'),tb=W(si,'баарин');
  const SL=[113.65,43.85],SR2=[112.65,42.75],BL=[119.4,43.98],BR=[118.67,43.53];
  let h=XMAP(IM,(P)=>{const a=clamp((t-ts)/0.4),b=clamp((t-tb)/0.4);return LBL(P,[112.5,45.9],'МОНГОЛ',0,0,28,'#fff',.9,'middle',800)+LBL(P,[111,40.9],'ӨВӨР МОНГОЛ',0,0,26,'rgba(255,255,255,.6)',1,'middle',700)+PT(P,SL,13,BLU,16,a)+LBL(P,SL,'Сөнөд зүүн',16,-12,26,'#fff',a,'start',800)+PT(P,SR2,13,GREEN,16,a)+LBL(P,SR2,'Сөнөд баруун',-16,34,26,'#fff',a,'end',800)+PT(P,BL,13,BLU,16,b)+LBL(P,BL,'Баарин зүүн',16,-12,26,'#fff',b,'start',800)+PT(P,BR,13,GREEN,16,b)+LBL(P,BR,'Баарин баруун',-16,36,26,'#fff',b,'end',800);},.2);
  h+=HEAD(t,110,150,[['Хаант улсууд мөхсөн ч','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'НЭР НЬ ҮЛДСЭН',(t-0.8)/0.45,{col:GOLD,fs:90});
  h+=V.chip(114,470,'Сөнөд зүүн, баруун хошуу',(t-ts)/0.4,BLU,42);
  h+=V.chip(114,600,'Баарин зүүн, баруун хошуу',(t-tb)/0.4,GREEN,42);
  return h;
},
c8b1(t,d,si){
  const to=W(si,'ордосын'),tx=W(si,'огт');
  const JB=[111.2,39.85];
  let h=XMAP(IM,(P)=>LBL(P,[112.5,45.9],'МОНГОЛ',0,0,28,'#fff',.9,'middle',800)+LBL(P,[108.6,38.6],'ОРДОС',0,0,26,'rgba(255,255,255,.7)',1,'middle',700)+ZONE(P,JB,t,(t-0.4)/0.5,GOLD,54)+LBL(P,JB,'ЗҮҮНГАР ХОШУУ',0,-74,30,GOLD,clamp((t-0.6)/0.4),'middle',800),.2);
  h+=HEAD(t,110,150,[['Ордост бүр','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'ЗҮҮНГАР ХОШУУ',(t-0.6)/0.45,{col:GOLD,fs:84});
  h+=V.chip(114,470,'= Ордосын зүүн гар',(t-to)/0.4,BLU,44);
  h+=V.chip(114,600,'Хаант улстай нэр нэгтэй',(t-to-1.8)/0.4,COAL,42);
  h+=V.chip(114,730,'Гэхдээ огт өөр газар',(t-tx)/0.4,RED,42);
  return h;
},
c8b2(t,d,si){
  const tx=W(si,'хоёр'),tu=W(si,'уламжлалын');
  let h=HEAD(t,110,150,[['Хүннүгээс өнөөдрийг хүртэл','lt',54,'',-0.6]]);
  h+=TL(t,240,430,1440,[[0.0,'МЭӨ 209','Хүннү',GOLD,0.4],[0.27,'1206','Чингис хаан',RED,1.0],[0.5,'1510','Даян хаан',BLU,1.6],[0.72,'1635','Зүүнгар',GREEN,2.2],[1.0,'Өнөөдөр','Хошууны нэрс',GOLD,2.8]],56);
  h+=V.txt(110,640,'2000 ГАРУЙ ЖИЛ',(t-tx)/0.45,{col:GOLD,fs:100});
  h+=V.chip(114,800,'Нүүдэлчдийн төрийн хамгийн урт настай уламжлалын нэг',(t-tu+1.5)/0.4,BLU,40);
  return h;
},
// 9 Conclusion
c9b0(t,d,si){
  const tz=W(si,'зүүн'),tb=W(si,'баруун'),a=['хүннү','чингис','алтан','даян'].map(w=>W(si,w)),tx=W(si,'харин');
  let h=HEAD(t,110,150,[['Дүгнэвэл','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'🧭 Урагшаа харж зүгээ тогтооно',(t-0.8)/0.4,GOLD,42);
  h+=V.chip(114,370,'Зүүн гар = дорно',(t-tz)/0.4,BLU,42)+V.chip(640,370,'Баруун гар = өрнө',(t-tb)/0.4,GREEN,42);
  h+=['Хүннү','Чингис хаан','Алтан Орд','Даян хаан'].map((n,i)=>NODE(300+i*440,570,n,(t-a[i])/0.4,[GOLD,RED,ORA,BLU][i],42)).join('');
  h+=V.txt(110,700,'ЗҮҮНГАР = ОЙРАДЫН ЗҮҮН ГАР',(t-tx)/0.45,{col:GOLD,fs:78});
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чиний нутаг аль гарт багтах вэ? 💬',tq:W(si,'чиний'),next:['Монголын','эзэнт гүрэн',' яагаад задарсан бэ?']});},
});
SC.c0b1.sting=false;   // no brand sting: c0b1 is a normal beat with captions
