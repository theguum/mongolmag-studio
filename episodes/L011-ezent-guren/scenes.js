// L011 — Монголын эзэнт гүрэн яагаад задарсан бэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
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
// Eurasia view + empire geometry (stylised, lon/lat)
const EU={type:'merc',box:[[12,12],[150,60]],rect:[200,215,1520,665]};
const KK=[102.8,47.2],DD=[116.4,39.9],KP=[116.2,42.4],HU=[19.5,47.2],BG=[44.4,33.3],AJ=[35.4,32.5],DY=[106.3,30],SR=[46,48.5],TB=[46.3,38.1],AL=[80.6,44],CA=[48,42.3];
const Y_OUT=[[90,58],[105,57],[120,55],[135,54],[140,48],[135,44],[131,42.5],[129.5,41],[129,37],[129,35],[126,34.5],[126.5,37.5],[124.5,40],[121.5,39],[118,39],[119,37.5],[122.5,37],[119.5,35],[121.5,31.5],[122,30],[120,27],[119,25],[116,23],[113,22],[110,20.5],[108,21.5],[103,22.5],[98,25],[92,28],[86,29],[80,31]];
const YUAN=[...Y_OUT,[80,36],[90,40],[92,46],[88,50]];
const CHAG=[[80,36],[74,36.5],[68,36],[64,37.5],[61,41.5],[62,43.5],[68,45],[75,47],[82,48],[88,50],[92,46],[90,40]];
const ILKH=[[34,41.8],[40,41.3],[45,42],[49,41.5],[49.5,37.6],[54,37],[57,39.5],[61,41.5],[64,37.5],[68,36],[66,31],[62,29],[61,25.5],[57,27],[52,27.8],[49,30],[47,31.5],[44,33],[41,35],[39,36.5],[36,37],[32,37],[30,38.5],[31,40.5]];
const GOLDH=[[28.5,45.5],[27,48.5],[30,52],[31,56],[35,58.5],[45,60],[60,60],[75,59],[90,58],[88,50],[82,48],[75,47],[68,45],[62,43.5],[59,44],[55,45],[52,46.5],[49,46],[47,44.5],[48,42.5],[49,41.5],[45,42],[40,43.5],[37.5,45],[36,45.2],[33.5,44.6],[33,46],[30.5,46.3]];
const EMP=[...Y_OUT,[77,35],[74,36.5],[68,36],[66,31],[62,29],[61,25.5],[57,27],[52,27.8],[49,30],[47,31.5],[44,33],[41,35],[39,36.5],[36,37],[32,37],[30,38.5],[31,40.5],[34,41.8],[40,41.3],[45,42],[40,43.5],[37.5,45],[36,45.2],[33.5,44.6],[33,46],[30.5,46.3],[28.5,45.5],[27,48.5],[30,52],[31,56],[35,58.5],[45,60],[60,60],[75,59]];
const WHT='rgba(255,255,255,.85)';
const EPOLY=(P,op=.42)=>POLY(P,EMP,RED,WHT,op,2.5);
const FOUR=(P,k=[1,1,1,1],op=.5)=>POLY(P,YUAN,RED,WHT,op*clamp(k[0]),2)+POLY(P,GOLDH,GOLD,WHT,op*clamp(k[1]),2)+POLY(P,CHAG,GREEN,WHT,op*clamp(k[2]),2)+POLY(P,ILKH,VIO,WHT,op*clamp(k[3]),2);
const EMAP=(extra,v=EU)=>MAP(v,{},extra,110);
// horizontal timeline: items [frac, year, label, col, at]
const TL=(t,x,y,w,items,fs=84)=>{const k=eo(clamp((t+0.3)/0.8));let h=`<div class="a" style="left:${x}px;top:${y}px;width:${w*k}px;height:6px;border-radius:3px;background:rgba(255,255,255,.28)"></div>`;
  items.forEach(([f,yr,lb,col,at])=>{const a=(t-at)/0.4,cx=x+w*f;h+=`<div class="a" style="left:${cx-16}px;top:${y-13}px;width:32px;height:32px;border-radius:50%;background:${col};box-shadow:0 0 28px ${col};${ap(a)}"></div><div class="a bd" style="left:${cx-220}px;top:${y-fs*1.5}px;width:440px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;${V.grad(col)};${ap(a)}">${yr}</div><div class="a lt" style="left:${cx-230}px;top:${y+42}px;width:460px;text-align:center;font-size:34px;line-height:1.2;${ap(a)}">${lb}</div>`});return h};
const BIGN=(x,y,n,k,col)=>`<div class="a bd" style="left:${x}px;top:${y}px;width:170px;height:170px;border-radius:44px;display:flex;align-items:center;justify-content:center;font-size:120px;line-height:1;color:#0b0d14;background:${col};box-shadow:0 0 60px ${col}88;${ap(k)}">${n}</div>`;

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const th=W(si,'хүн'),t70=W(si,'далан');
  const g=eio(clamp((t+0.3)/7.5));
  let h=EMAP((P)=>{const c=P(KK);return `<defs><clipPath id="ec0"><circle cx="${c[0]}" cy="${c[1]}" r="${16+1180*g}"/></clipPath></defs><g clip-path="url(#ec0)">${EPOLY(P)}</g>`+PT(P,KK,10,'#fff',14,1)});
  h+=HEAD(t,110,150,[['Номхон далайгаас Европын зүрх хүртэл','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'ТҮҮХЭН ДЭХ ХАМГИЙН ТОМ',(t-th)/0.45,{col:GOLD,fs:92});
  h+=V.chip(114,790,'⏱️ Ердөө ≈70 жилд байгуулсан',(t-t70)/0.4,RED,42);
  return h;
},
c0b1(t,d,si){
  const t33=W(si,'гучин'),tg=W(si,'гадны'),to=W(si,'өөрсдөө'),tq=W(si,'яагаад'),t3=W(si,'гурван',1),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  const out=1-eo((t-tl+0.5)/0.3);
  let h=TL(t,160,330,1600,[[0.06,'1206','Их Монгол Улс',GOLD,-0.4],[0.42,'1227','Чингис хаан нас барав',BLU,0.2],[0.94,'1260','Дотроосоо хагарч эхлэв',RED,t33+0.6]]);
  h+=`<div class="a bd" style="left:1090px;top:250px;font-size:46px;white-space:nowrap;${ap((t-t33)/0.4)}">→ 33 жил →</div>`;
  h+=FADE(out,V.chip(114,520,'🛡️ Гадны дайсан ялаагүй',(t-tg)/0.4,BLU,42)+V.chip(760,520,'💔 Өөрсдөө хуваагдсан',(t-to)/0.4,RED,42)+V.txt(110,650,'ЯАГААД?',(t-tq)/0.45,{col:RED,fs:150})+V.chip(860,690,'3 гол шалтгаан',(t-t3)/0.4,GOLD,48));
  h+=V.likesub(t,tl,tsb,114,620,46);
  return h;
},
c0b2(t,d){return STING(t,d);},
// ---------------- 1. How big ----------------
c1b0(t,d,si){
  const t79=W(si,'мянга'),t24=W(si,'хорин'),t6=W(si,'зургааны'),tr=W(si,'оросоос');
  let h=EMAP((P)=>EPOLY(P)+PT(P,KK,9,'#fff',14,1)+LBL(P,KK,'ХАРХОРУМ',14,-14,24));
  h+=HEAD(t,110,150,[['Хамгийн өргөн хил','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'1279 ОН',(t-t79)/0.45,{col:GOLD,fs:100});
  h+=V.stat(1280,150,(t-t24)/0.45,{meta:'НУТАГ ДЭВСГЭР',v:'24',unit:'сая км²',col:RED,fs:150});
  h+=V.chip(114,790,'🌍 Дэлхийн хуурай газрын ≈1/6',(t-t6)/0.4,GOLD,40)+V.chip(900,790,'🇷🇺 Өнөөдрийн Оросоос (17 сая км²) том',(t-tr)/0.4,BLU,40);
  return h;
},
c1b1(t,d,si){
  const tb=W(si,'баруун'),t6=W(si,'зургаан'),tu=W(si,'өртөө'),t7=W(si,'долоо'),te=W(si,'ийм');
  const k=eio(clamp((t-tb+0.6)/3.2));
  let h=EMAP((P,path)=>{const pts=[KK,AL,[62,46],SR,[30,47],HU];let s=EPOLY(P,.28)+LINE(path,pts,k,GOLD,6,'2 14');
    s+=PT(P,KK,12,'#fff',16,1)+LBL(P,KK,'ХАРХОРУМ',16,-16,28,'#fff',1,'start',800)+PT(P,HU,12,GOLD,16,clamp((k-.95)*20))+LBL(P,HU,'БАРУУН ХИЛ',-6,44,26,GOLD,clamp((k-.95)*20),'start',800);
    const u=k*5,n=Math.min(4,Math.floor(u)),q=d3.geoInterpolate(pts[n],pts[n+1])(u-n),p=P(q);if(k>0&&k<1)s+=`<text x="${p[0]}" y="${p[1]+18}" font-size="56" text-anchor="middle">🐎</text>`;return s});
  h+=HEAD(t,110,150,[['Нийслэлээс баруун хил хүртэл','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'≈6 000 КМ',(t-t6)/0.45,{col:GOLD,fs:110});
  h+=V.chip(114,700,'🐎 Өртөө — шуудангийн сүлжээ',(t-tu)/0.4,BLU,40)+V.chip(114,790,'⏳ Хамгийн хурдан элч: долоо хоногоор',(t-t7)/0.4,RED,40);
  return h;
},
// ---------------- 2. Chinggis' legacy ----------------
c2b0(t,d,si){
  const a=[W(si,'зүчийн'),W(si,'цагадайд'),W(si,'өгөдэйд'),W(si,'тулуйд')],t4=W(si,'дөрвөн');
  let h=HEAD(t,110,150,[['Чингис хаан нас барав','lt',54,'',-0.6]]);
  h+=V.txt(110,225,'1227 ОН',(t+0.3)/0.45,{col:GOLD,fs:130});
  h+=V.chip(760,262,'🗺️ Нутгаа дөрвөн хүүдээ хуваарилсан',(t-t4)/0.4,GOLD,42);
  h+=ROW4([['🏹','Зүчи','Баруун талын нутаг',GOLD,a[0]],['🏜️','Цагадай','Дундад Ази',GREEN,a[1]],['👑','Өгөдэй','Их хааны суудал',RED,a[2]],['🔥','Тулуй','Голомт нутаг — Монгол',BLU,a[3]]],t,450,400,360);
  return h;
},
c2b1(t,d,si){
  const tn=W(si,'нэг'),ta=W(si,'ах'),tt=W(si,'татвар'),tg=W(si,'гэвч'),tc=W(si,'ан');
  const xs=[330,750,1170,1590],cols=[GOLD,GREEN,RED,BLU],ns=['Зүчийн улс','Цагадайн улс','Өгөдэйн улс','Тулуйн улс'];
  const ck=clamp((t-tg)/0.5);
  let h=HEAD(t,110,130,[['Тухайн үедээ ухаалаг шийдвэр','lt',54,'',-0.6]]);
  h+=NODE(960,300,'👑 Нэг их хаан',(t-tn)/0.4,GOLD,50);
  xs.forEach((x,i)=>{h+=ARR(960,360,x,520,(t-ta-i*0.15)/0.5,cols[i],5)+NODE(x,570,ns[i],(t-ta-i*0.15-0.2)/0.4,cols[i],38)});
  h+=V.chip(114,690,'🤝 Татвар, цэргийг хамтдаа хуваана',(t-tt)/0.4,GREEN,40);
  h+=`<svg class="a" style="left:0;top:0;opacity:${ck}" width="1920" height="1080"><polyline points="960,380 930,450 985,500 940,560 990,640 950,700" fill="none" stroke="${RED}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${(400*eo(ck)).toFixed(0)} 600" style="filter:drop-shadow(0 0 16px ${RED})"/></svg>`;
  h+=V.txt(1000,740,'АН ЦАВ',(t-tc)/0.45,{col:RED,fs:120});
  return h;
},
// ---------------- 3. Who becomes khan ----------------
c3b0(t,d,si){
  const td=W(si,'хаан'),th=W(si,'их'),tn=W(si,'нас'),tb=W(si,'бүх'),tt=W(si,'тохиролцох');
  let h=BIGN(110,150,'1',(t+0.4)/0.4,RED)+HEAD(t,320,150,[['Нэгдүгээр шалтгаан','lt',50,'',-0.4]]);
  h+=V.txt(320,215,'ЗАЛГАМЖЛАХ ДҮРЭМГҮЙ',(t-td)/0.45,{col:RED,fs:100});
  h+=V.chip(114,390,'📜 Шинэ хааныг их хуралдайгаар сонгоно',(t-th)/0.4,GOLD,42);
  h+=ICARD(110,520,500,330,(t-tn)/0.4,'⚰️','Хаан нас барна','',RED,130)+ARR(630,685,700,685,(t-tb+0.2)/0.4)+ICARD(720,520,500,330,(t-tb)/0.4,'🐎','Бүх ноёд цуглана','хэдэн мянган км-ээс',GOLD,130)+ARR(1240,685,1310,685,(t-tt+0.2)/0.4)+ICARD(1330,520,480,330,(t-tt)/0.4,'🤝','Тохиролцоно','эсвэл маргана',BLU,130);
  return h;
},
c3b1(t,d,si){
  const t41=W(si,'мянга'),tu=W(si,'унгарт'),tb=W(si,'дараа'),t5=W(si,'таван'),tgu=W(si,'гүюг'),t51=W(si,'мянга',1),th=W(si,'гүн');
  const sw=eo((t-t5+0.6)/0.5),k=eio(clamp((t-tb)/2.4));
  let h=FADE(1-sw,EMAP((P,path)=>EPOLY(P,.28)+PT(P,KK,11,'#fff',16,1)+LBL(P,KK,'ХАРХОРУМ · Өгөдэй хаан †',16,-16,26,'#fff',1,'start',800)+PT(P,HU,14,GOLD,18,clamp((t-tu+0.3)/0.4))+LBL(P,HU,'УНГАР · Бат хааны цэрэг',-10,-34,26,GOLD,clamp((t-tu+0.3)/0.4),'start',800)+LINE(path,[HU,[30,47],SR],k,GOLD,7))+V.txt(110,212,'1241 ОН',(t-t41)/0.45,{col:GOLD,fs:100})+V.chip(114,790,'↩️ 1242 он: цэрэг буцав',(t-tb)/0.4,GOLD,42));
  h+=HEAD(t,110,150,[['Үнэ нь өндөр байсан','lt',50,'',-0.6]]);
  h+=FADE(sw,TL(t-t5+0.6,160,420,1600,[[0.08,'1241','Өгөдэй хаан нас барав',GOLD,0],[0.36,'5 жил','хаан сонгох маргаан',RED,0.6],[0.64,'1246–48','Гүюг хаан — хоёрхон жил',BLU,tgu-t5+0.6],[0.92,'1251','Мөнх хаан — Тулуйн удам',GREEN,t51-t5+0.6]],70)+V.chip(114,620,'⚡ Өгөдэйн удам ↔ Тулуйн удам: гүн хагарал',(t-th)/0.4,RED,44));
  return h;
},
// ---------------- 4. Möngke's death ----------------
c4b0(t,d,si){
  const t59=W(si,'мянга'),tm=W(si,'мөнх'),tz=W(si,'залгамжлагчаа'),th=W(si,'хүлэгү'),tk=W(si,'хубилай');
  let h=EMAP((P)=>EPOLY(P,.3)+PT(P,KK,9,'#fff',14,1)+LBL(P,KK,'ХАРХОРУМ',14,-14,24)+PT(P,DY,(16+10*Math.sin(t*3))*clamp((t-tm)/0.4),RED,26,.5*clamp((t-tm)/0.4))+PT(P,DY,10,'#fff',14,clamp((t-tm)/0.4))+LBL(P,DY,'Мөнх хаан † 1259',18,36,28,'#fff',clamp((t-tm)/0.4),'start',800)+PT(P,BG,12,VIO,18,clamp((t-th)/0.4))+LBL(P,BG,'БАГДАД · Хүлэгү',16,36,26,VIO,clamp((t-th)/0.4),'start',800)+PT(P,DD,12,GOLD,18,clamp((t-tk)/0.4))+LBL(P,DD,'ХЯТАД · Хубилай',18,-14,26,GOLD,clamp((t-tk)/0.4),'start',800));
  h+=HEAD(t,110,150,[['Хамгийн том цохилт','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'1259 ОН',(t-t59)/0.45,{col:RED,fs:100});
  h+=V.chip(114,790,'❓ Залгамжлагчаа тодорхой нэрлээгүй',(t-tz)/0.4,RED,42);
  return h;
},
c4b1(t,d,si){
  const tk=W(si,'хубилай'),ta=W(si,'аригбөх'),tt=W(si,'хоёулаа');
  let h=HEAD(t,110,140,[['Ширээнд хоёр дүү нэр дэвшив','lt',54,'',-0.6]]);
  h+=ICARD(150,270,680,430,(t-tk)/0.4,'⚔️','Хубилай','Хятадад · их цэрэгтэй',GOLD,170);
  h+=V.txt(880,410,'VS',(t-ta+0.2)/0.4,{col:RED,fs:120});
  h+=ICARD(1090,270,680,430,(t-ta)/0.4,'🏰','Аригбөх','Хархорумд · нийслэлийг сахисан',BLU,170);
  h+=V.chip(560,760,'👨‍👦‍👦 Хоёулаа Тулуйн хүү — төрсөн ах дүүс',(t-tt)/0.4,RED,42);
  return h;
},
// ---------------- 5. Civil war ----------------
c5b0(t,d,si){
  const t60=W(si,'мянга'),t2=W(si,'хоёр',1),tk=W(si,'хубилай'),ta=W(si,'аригбөх'),tj=W(si,'айн'),th=W(si,'хүлэгү');
  let h=EMAP((P)=>{const a=clamp((t-tk)/0.4),b=clamp((t-ta)/0.4),c=clamp((t-tj)/0.4);const pk=P(KP),pa=P(KK);
    return EPOLY(P,.28)+PT(P,KP,14,GOLD,20,a)+`<text x="${pk[0]}" y="${pk[1]-22}" font-size="64" text-anchor="middle" opacity="${a}">👑</text>`+LBL(P,KP,'Хубилай хаан',34,10,28,GOLD,a,'start',800)+PT(P,KK,14,BLU,20,b)+`<text x="${pa[0]}" y="${pa[1]-22}" font-size="64" text-anchor="middle" opacity="${b}">👑</text>`+LBL(P,KK,'Аригбөх хаан',-34,10,28,'#8fc0ff',b,'end',800)+PT(P,AJ,(16+10*Math.sin(t*3))*c,RED,26,.5*c)+PT(P,AJ,10,'#fff',14,c)+LBL(P,AJ,'АЙН ЖАЛУТ · ялагдал',-10,44,28,'#fff',c,'start',800)});
  h+=HEAD(t,110,150,[['Урьд өмнө болж байгаагүй зүйл','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'1260 ОН',(t-t60)/0.45,{col:RED,fs:100});
  h+=V.chip(700,232,'2 хуралдай · 2 хаан',(t-t2)/0.4,GOLD,46);
  h+=V.chip(114,790,'↩️ Хүлэгү гол хүчээ дагуулан буцсан байв',(t-th)/0.4,VIO,40);
  return h;
},
c5b1(t,d,si){
  const td=W(si,'дөрвөн'),tx=W(si,'хүнсний'),ts=W(si,'мянга');
  const V2={type:'merc',box:[[88,26],[128,54]],rect:[900,170,920,700]};
  const k=clamp((t-tx)/0.5),pu=.5+.5*Math.sin(t*4);
  let h=MAP(V2,{[MN]:{fill:'#3a56c8',op:.4,stroke:WHT,sw:2},[CN]:{fill:'#C28A3A',op:.3,stroke:'rgba(255,230,180,.6)',sw:1.5}},(P,path)=>{const m=P([109.5,44.6]);
    return LINE(path,[DD,[113,42],[109.5,44.6],KK],eio(clamp((t+0.2)/1.6)),GREEN,7,'4 16')+PT(P,KK,13,BLU,18,1)+LBL(P,KK,'ХАРХОРУМ · Аригбөх',-18,-18,26,'#8fc0ff',1,'end',800)+PT(P,DD,13,GOLD,18,1)+LBL(P,DD,'Хубилай',20,34,28,GOLD,1,'start',800)+`<g opacity="${k}" transform="translate(${m[0]},${m[1]}) scale(${1+.08*pu})"><circle r="44" fill="#0b0d14" stroke="${RED}" stroke-width="8"/><path d="M-20,-20 L20,20 M20,-20 L-20,20" stroke="${RED}" stroke-width="10" stroke-linecap="round"/></g>`},50);
  h+=HEAD(t,110,150,[['Ах дүү хоёр байлдав','lt',54,'',-0.6]]);
  h+=V.txt(110,225,'1260–1264',(t-td+0.4)/0.45,{col:RED,fs:120});
  h+=V.chip(114,420,'🌾 Хархорум руу очих хүнсний зам',(t-tx+0.6)/0.4,GREEN,40)+V.chip(114,530,'🚫 Хубилай замыг хаасан',(t-tx)/0.4,RED,40);
  h+=V.chip(114,690,'🏳️ 1264 он: Аригбөх бууж өгөв',(t-ts)/0.4,GOLD,44);
  return h;
},
c5b2(t,d,si){
  const tb=W(si,'баруун'),t62=W(si,'мянга'),tbe=W(si,'бэрх'),thu=W(si,'хүлэгү'),tm=W(si,'монгол');
  const V3={type:'merc',box:[[22,22],[80,58]],rect:[860,170,980,700]};
  const c=clamp((t-thu-0.3)/0.4);
  let h=MAP(V3,{},(P)=>{const m=P(CA);return POLY(P,GOLDH,GOLD,WHT,.45*clamp((t-tbe)/0.4),2)+POLY(P,ILKH,VIO,WHT,.5*clamp((t-thu)/0.4),2)+LBL(P,[52,52],'АЛТАН ОРД · Бэрх',0,0,30,GOLD,clamp((t-tbe)/0.4),'middle',800)+LBL(P,[53,32.5],'ИЛ ХААНТ УЛС · Хүлэгү',0,0,28,'#d9c8ff',clamp((t-thu)/0.4),'middle',800)+`<text x="${m[0]}" y="${m[1]+24}" font-size="${70+8*Math.sin(t*5)}" text-anchor="middle" opacity="${c}">⚔️</text>`},110);
  h+=HEAD(t,110,150,[['Баруун талд ч мөн адил','lt',54,'',-0.6]]);
  h+=V.txt(110,225,'1262 ОН',(t-t62)/0.45,{col:RED,fs:120});
  h+=V.chip(114,420,'🤷 Хубилайг бүрэн хүлээн зөвшөөрөөгүй',(t-tb)/0.4,GOLD,38);
  h+=`<div class="a bd" style="left:110px;top:560px;font-size:62px;line-height:1.15;white-space:nowrap;${ap((t-tm)/0.45)}">Монгол цэрэг<br><span style="${V.grad(RED)}">Монгол цэрэгтэйгээ</span><br>тулалдав</div>`;
  return h;
},
// ---------------- 6. Four states ----------------
c6b0(t,d,si){
  const a=[W(si,'юань'),W(si,'алтан'),W(si,'дундад'),W(si,'ил')],t4=W(si,'дөрвөн');
  const k=a.map(x=>(t-x)/0.5),o=k.map(clamp);
  let h=EMAP((P)=>EPOLY(P,.18*(1-clamp((t-a[3])/0.5)))+FOUR(P,k,.55)+LBL(P,[108,36],'ЮАНЬ УЛС',0,0,34,'#fff',o[0],'middle',800)+LBL(P,[58,53],'АЛТАН ОРД',0,0,34,'#fff',o[1],'middle',800)+LBL(P,[77,42.5],'ЦАГАДАЙН УЛС',0,0,26,'#fff',o[2],'middle',800)+LBL(P,[53,32.5],'ИЛ ХААНТ УЛС',0,0,28,'#fff',o[3],'middle',800));
  h+=HEAD(t,110,150,[['Нэг эзэнт гүрэн →','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'ДӨРВӨН ТУСДАА УЛС',(t-t4)/0.45,{fs:96});
  h+=V.chip(114,800,'Юань улс',k[0],RED,36)+V.chip(420,800,'Алтан орд',k[1],GOLD,36)+V.chip(750,800,'Цагадайн улс',k[2],GREEN,36)+V.chip(1130,800,'Ил хаант улс',k[3],VIO,36);
  return h;
},
c6b1(t,d,si){
  const tc=W(si,'цаасан'),tb=W(si,'бодит'),td=W(si,'дайсан'),th=W(si,'хайду'),tg=W(si,'гуч');
  let h=HEAD(t,110,140,[['Нэр төдий их хаан','lt',54,'',-0.6]]);
  h+=ICARD(110,250,800,360,(t-tc)/0.4,'📜','Цаасан дээр','Бүгд их хааныг хүндэтгэнэ',GOLD,140);
  h+=ICARD(1010,250,800,360,(t-tb)/0.4,'⚔️','Бодит байдал дээр','Тус бүр өөрийн бодлого, өөрийн дайн',RED,140);
  h+=V.chip(114,660,'😠 Заримдаа бие биенийхээ дайсан',(t-td)/0.4,RED,40);
  h+=V.chip(114,770,'🏹 Хайду (Өгөдэйн ач) — Хубилайн эсрэг',(t-th)/0.4,GREEN,40)+V.txt(1130,738,'30+ ЖИЛ',(t-tg)/0.45,{col:GOLD,fs:110});
  return h;
},
// ---------------- 7. Too big, different cultures ----------------
c7b0(t,d,si){
  const tx=W(si,'хэмжээ'),tm=W(si,'монголчууд'),th=W(si,'харьяат'),tu=W(si,'захирагчид');
  let h=BIGN(110,150,'2',(t+0.4)/0.4,GOLD)+HEAD(t,320,150,[['Хоёрдугаар шалтгаан','lt',50,'',-0.4]]);
  h+=V.txt(320,215,'ХЭТ ТОМ',(t-tx)/0.45,{col:GOLD,fs:110});
  h+=V.people(t,110,410,40,5,30,12,i=>(i==47||i==101||i==163)&&t>tm?GOLD:(t>th?'rgba(255,255,255,.32)':'rgba(255,255,255,.12)'),0.2,0.003);
  h+=V.chip(114,770,'🟡 Цөөн Монгол',(t-tm)/0.4,GOLD,40)+V.chip(570,770,'⚪ Хэдэн арван сая харьяат',(t-th)/0.4,'#cfd3e0',40)+V.chip(1250,770,'🌊 Нутгийн соёлд ууссан',(t-tu)/0.4,BLU,40);
  return h;
},
c7b1(t,d,si){
  const a=[W(si,'ил'),W(si,'алтан'),W(si,'харин')],tn=W(si,'нэг'),tx=W(si,'хол');
  let h=HEAD(t,110,130,[['Хэдхэн үеийн дотор','lt',54,'',-0.6]]);
  h+=ROW3([['🕌','Ил хаант улс','Ислам · 1295 · Газан хаан',VIO,a[0]],['🕌','Алтан орд','Ислам · Өзбэг хаан',GOLD,a[1]],['🛕','Юань улс','Буддизм · Хятад маягийн төр',RED,a[2]]],t,240,540,370);
  h+=V.chip(114,670,'Өөр шашин',(t-tn-0.2)/0.4,VIO,42)+V.chip(480,670,'Өөр хэл',(t-tn-0.9)/0.4,GOLD,42)+V.chip(790,670,'Өөр ашиг сонирхол',(t-tn-1.6)/0.4,RED,42);
  h+=V.chip(114,780,'👋 Хол байгаа ах дүүс уулзахаа ч больсон',(t-tx)/0.4,BLU,40);
  return h;
},
// ---------------- 8. The end ----------------
c8b0(t,d,si){
  const tg=W(si,'гаднаас'),t40=W(si,'мянга'),tt=W(si,'тахал'),th=W(si,'худалдаа',1),tv=W(si,'татварын');
  const route=[DD,[103.8,36],[94.7,40.1],[76,39.5],[66.9,39.6],[51.4,35.7],TB,[36.2,36.2]],k=eio(clamp((t-tt)/4));
  let h=EMAP((P,path)=>{let s=FOUR(P,[1,1,1,1],.26)+LINE(path,route,1,'rgba(255,255,255,.55)',4,'3 12')+LINE(path,[...route].reverse().slice(0),0,RED,0);
    route.forEach((p,i)=>{const o=clamp((k*9-i)/1.2);s+=PT(P,p,(12+7*Math.sin(t*3+i))*o,RED,24,.75*o)});
    [[46,48.5],[35,45],[31.2,30],[44.4,33.3],[113,34.7],[118.8,32]].forEach((p,i)=>{const o=clamp((k*9-3-i)/1.2);s+=PT(P,p,(10+6*Math.sin(t*3+i*2))*o,RED,22,.7*o)});return s});
  h+=BIGN(110,150,'3',(t+0.4)/0.4,RED)+HEAD(t,320,150,[['Гуравдугаар шалтгаан — гаднаас','lt',46,'',-0.4]]);
  h+=V.txt(320,212,'ТАХАЛ',(t-tt)/0.45,{col:RED,fs:104})+V.chip(760,236,'1340-өөд он',(t-t40)/0.4,GOLD,44);
  h+=V.chip(114,790,'📉 Худалдаа суларсан',(t-th)/0.4,GOLD,42)+V.chip(700,790,'💰 Татварын орлого буурсан',(t-tv)/0.4,RED,42);
  return h;
},
c8b1(t,d,si){
  const t35=W(si,'мянга'),t68=W(si,'мянга',1),tm=W(si,'гэхдээ'),t02=W(si,'мянга',2);
  let h=HEAD(t,110,130,[['Улсууд ээлж дараалан унав','lt',54,'',-0.6]]);
  h+=TL(t,160,440,1600,[[0.1,'1335','Ил хаант улс задрав',VIO,t35],[0.42,'1368','Юань улсын хаан<br>Монгол руугаа буцав',RED,t68],[0.9,'1502','Алтан орд төгсөв',GOLD,t02]],96);
  h+=V.chip(114,700,'🇲🇳 Монголчууд алга болоогүй — эх нутагтаа төрөө үргэлжлүүлсэн',(t-tm)/0.4,BLU,40);
  return h;
},
// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const tg=W(si,'гадны'),a=[W(si,'хаан'),W(si,'нутаг'),W(si,'тэгээд')],tb=W(si,'байгуулахаас');
  let h=HEAD(t,110,130,[['Гадны дайсан ялаагүй','lt',54,'',-0.6]]);
  h+=V.txt(110,200,'ГУРВАН ШАЛТГААН',(t-tg-0.8)/0.45,{col:GOLD,fs:100});
  h+=ROW3([['👑','Дүрэм байгаагүй','Хаан ширээ залгамжлах маргаан',RED,a[0]],['🗺️','Хэт том нутаг','Өөр өөр соёлд ууссан',GOLD,a[1]],['☠️','Тахал','Худалдааны уналт',VIO,a[2]]],t,340,540,340);
  h+=`<div class="a bd" style="left:110px;top:730px;font-size:50px;white-space:nowrap;${ap((t-tb)/0.45)}">Байгуулахаас илүү <span style="${V.grad(GOLD)}">нэгдмэл авч үлдэх</span> нь хэцүү</div>`;
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Задраагүй бол яах байсан бэ? 💬',tq:0,next:['Чингис хааны','булш',' яагаад олдоогүй вэ?']});},
});
