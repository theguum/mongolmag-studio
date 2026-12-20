// L017 — Монголын эзэнт гүрний «интернэт» — Өртөө  (16:9, engine/long/long.html — v3 kit)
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
const TL=(t,x,y,w,items,fs=84)=>{const k=eo(clamp((t+0.3)/0.8));let h=`<div class="a" style="left:${x}px;top:${y}px;width:${w*k}px;height:6px;border-radius:3px;background:rgba(255,255,255,.28)"></div>`;
  items.forEach(([f,yr,lb,col,at])=>{const a=(t-at)/0.4,cx=x+w*f;h+=`<div class="a" style="left:${cx-16}px;top:${y-13}px;width:32px;height:32px;border-radius:50%;background:${col};box-shadow:0 0 28px ${col};${ap(a)}"></div><div class="a bd" style="left:${cx-220}px;top:${y-fs*1.5}px;width:440px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;${V.grad(col)};${ap(a)}">${yr}</div><div class="a lt" style="left:${cx-230}px;top:${y+42}px;width:460px;text-align:center;font-size:34px;line-height:1.2;${ap(a)}">${lb}</div>`});return h};
const SVGF=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">${inner}</svg>`;
const ST=(x,y,tx,fs,col,op=1,anc='middle',w=800)=>`<text x="${x}" y="${y}" fill="${col}" opacity="${clamp(op)}" font-size="${fs}" font-weight="${w}" text-anchor="${anc}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${tx}</text>`;

// --- L017 helpers ---
const KV=[30.5,50.45],BJ2=[116.4,39.9],HUB=[19.5,47.2],BGD=[44.4,33.3],SRY=[46,48.5],TBZ=[46.3,38.1],ALM=[80.6,44],SMK=[67,39.6];
// stylised relay network: from Karakorum along empire routes
const ROUTES=[[KK,[96,44.5],ALM,SMK,[58,40],TBZ,BGD],[KK,[96,44.5],ALM,[68,45],SRY,KV],[KK,[110,43.5],BJ2],[KK,[104,52],[90,54]],[SRY,[36,48],HUB]];
const NETL=(path,k,col=GOLD,w=4,dash='')=>ROUTES.map((r,i)=>LINE(path,r,clamp(k*1.25-i*0.12),col,w,dash)).join('');
// station dots along routes (every n-th interpolated point)
const NETDOTS=(P,k,col='#fff')=>{let s='';ROUTES.forEach((r,ri)=>{for(let j=0;j<r.length-1;j++){const ip=d3.geoInterpolate(r[j],r[j+1]);for(let q=0;q<4;q++){const ll=ip(q/4),idx=ri*0.12+(j+q/4)/(r.length-1)*0.8;s+=PT(P,ll,6,col,8,clamp((k-idx)*4));}}});return s;};
// chain of stations in screen space with a travelling rider
const CHAIN=(t,x,y,w,n,k,col=GOLD,lab=1)=>{let s=`<line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="rgba(255,255,255,.22)" stroke-width="6" stroke-linecap="round"/>`;
  const kk=clamp(k);s+=`<line x1="${x}" y1="${y}" x2="${x+w*kk}" y2="${y}" stroke="${col}" stroke-width="6" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${col})"/>`;
  for(let i=0;i<n;i++){const f=i/(n-1),on=kk>=f-0.001;s+=`<circle cx="${x+w*f}" cy="${y}" r="${on?20:15}" fill="${on?col:'#2a2d3a'}" stroke="#fff" stroke-width="3" style="${on?`filter:drop-shadow(0 0 14px ${col})`:''}"/>`;
    if(lab&&i<n-1)s+=ST(x+w*(f+0.5/(n-1)),y+62,lab===2?'1 өртөө':'30–40 км',26,'rgba(255,255,255,.75)',1,'middle',600);}
  return SVGF(s);};
const RIDER=(x,y,w,k,s=120)=>V.emo(x+w*clamp(k)-s/2,y-s-6,s,'🏇',1,{bob:s*.05,sp:6});
// paiza tablet
const PAIZA=(cx,cy,k,col,lab,sc=1)=>{const a=clamp(k),e=eo(a),W2=150*sc,H=380*sc;
  return SVGF(`<g opacity="${a}" transform="translate(${cx} ${cy+40*(1-e)})"><defs><linearGradient id="pz${lab.length}${Math.round(cx)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity=".6"/></linearGradient></defs>
  <rect x="${-W2/2}" y="${-H/2}" width="${W2}" height="${H}" rx="${W2/2}" fill="url(#pz${lab.length}${Math.round(cx)})" stroke="rgba(255,255,255,.8)" stroke-width="3" style="filter:drop-shadow(0 0 30px ${col})"/>
  <circle cx="0" cy="${-H/2+34*sc}" r="${15*sc}" fill="#0b0d14" stroke="rgba(0,0,0,.4)" stroke-width="3"/>
  ${[0,1,2].map(i=>`<path d="M${(-30+i*30)*sc} ${-H/2+80*sc}v${H-150*sc}" stroke="rgba(0,0,0,.45)" stroke-width="${7*sc}" stroke-linecap="round" stroke-dasharray="${26*sc} ${12*sc} ${8*sc} ${12*sc}"/>`).join('')}
  </g>`)+(lab?`<div class="a bd" style="left:${cx-160}px;top:${cy+H/2+24}px;width:320px;text-align:center;font-size:40px;white-space:nowrap;${V.grad(col)};${ap(k)}">${lab}</div>`:'');};
// bell rings
const RINGS=(cx,cy,t,k,col=GOLD)=>{const a=clamp(k);let s='';for(let i=0;i<3;i++){const p=((t*0.9+i/3)%1);s+=`<circle cx="${cx}" cy="${cy}" r="${60+p*240}" fill="none" stroke="${col}" stroke-width="5" opacity="${a*(1-p)*.8}"/>`;}return SVGF(s);};
// station illustration (ger + horses)
const STATION=(cx,cy,k)=>{const a=clamp(k),e=eo(a);return SVGF(`<g opacity="${a}" transform="translate(${cx} ${cy+30*(1-e)})"><ellipse cx="0" cy="150" rx="420" ry="40" fill="rgba(255,255,255,.05)"/>
  <path d="M-150 30Q-120 -90 0 -120Q120 -90 150 30Z" fill="#f4f1ea"/><rect x="-150" y="30" width="300" height="110" rx="8" fill="#e4dfd3"/><path d="M-150 50H150M-150 85H150" stroke="#c9a35a" stroke-width="7"/><rect x="-32" y="58" width="64" height="82" rx="6" fill="#d23c3c"/><rect x="-14" y="-140" width="28" height="22" rx="4" fill="#c9a35a"/></g>`)+V.emo(cx+190,cy-10,150,'🐎',a,{bob:0})+V.emo(cx-350,cy-10,150,'🐎',clamp(k-0.3),{bob:0});};

Object.assign(SC,{
// 0 Intro
c0b0(t,d,si){
  const tu=W(si,'утас'),ti=W(si,'интернэт'),tg=W(si,'галт'),tn=W(si,'найман'),tm=W(si,'мянга');
  let h=HEAD(t,110,150,[['Найман зуун жилийн өмнө','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'📵 Утас ч үгүй',(t-tu)/0.4,RED,44);
  h+=V.chip(114,400,'🌐 Интернэт ч үгүй',(t-ti)/0.4,RED,44);
  h+=V.chip(114,520,'🚂 Галт тэрэг ч үгүй',(t-tg)/0.4,RED,44);
  h+=CHAIN(t,1000,620,800,6,(t-tn)/(Math.max(2,d-tn-0.5)),GOLD,0)+RIDER(1000,620,800,(t-tn)/(Math.max(2,d-tn-0.5)),130);
  h+=V.txt(1000,700,'ХЭДХЭН ХОНОГТ',(t-tm)/0.45,{col:GOLD,fs:84});
  h+=V.txt(1000,800,'мянга мянган км',(t-tm-0.4)/0.45,{col:'#fff',fs:52,cls:'lt'});
  return h;
},
c0b1(t,d,si){
  const tn=W(si,'нууц'),tc=W(si,'төв');
  const g=eio(clamp((t+0.2)/4));
  let h=EMAP((P,path)=>{const c=P(KK);return `<defs><clipPath id="l17c0"><circle cx="${c[0]}" cy="${c[1]}" r="${16+1300*g}"/></clipPath></defs><g clip-path="url(#l17c0)">${EPOLY(P,.32)}</g>`+NETL(path,(t-tn+0.3)/2.2,GOLD,4)+PT(P,KK,12,'#fff',16,1)+LBL(P,KK,'ХАРХОРУМ',0,-26,28,'#fff',clamp((t-tc)/0.4),'middle',800);});
  h+=HEAD(t,110,150,[['Номхон далайгаас Европ хүртэл','lt',54,'',-0.6]]);
  h+=V.chip(114,800,'Нэг төвөөс удирдсан',(t-tc)/0.4,BLU,42);
  h+=V.txt(1080,790,'НУУЦ НЬ — ӨРТӨӨ',(t-tn)/0.45,{col:GOLD,fs:72});
  return h;
},
c0b2(t,d,si){
  const ty=W(si,'яаж'),tm=W(si,'морь'),tx=W(si,'хонх'),tt=W(si,'төмөр');
  let h=HEAD(t,110,150,[['Өнөөдрийн асуулт','lt',54,'',-0.6]]);
  h+=V.txt(110,240,'ӨРТӨӨ ГЭЖ ЮУ ВЭ?',(t-0.2)/0.45,{col:GOLD,fs:110});
  h+=V.chip(114,430,'Яаж ийм хурдан ажилладаг байсан бэ?',(t-ty)/0.4,BLU,44);
  h+=ICARD(110,560,400,300,(t-tm)/0.4,'🐎','Морь','',ORA,120)+ICARD(535,560,400,300,(t-tx)/0.4,'🔔','Хонх','',GOLD,120)+ICARD(960,560,400,300,(t-tt)/0.4,'🪪','Төмөр хавтан','',BLU,120);
  return h;
},
c0b3(t,d){return STING(t,d);},
// 1 Distances
c1b0(t,d,si){
  const th=W(si,'хорь'),tt=W(si,'түүхэн'),ta=W(si,'арав');
  let h=EMAP((P)=>EPOLY(P,.18+.3*clamp((t-th)/0.6))+PT(P,KK,10,'#fff',14,1));
  h+=V.stat(110,150,(t-th+0.2)/0.45,{meta:'ХАМГИЙН ӨРГӨН ТЭЛСЭН ҮЕДЭЭ',v:'20+ сая',unit:'км²',col:GOLD,fs:150});
  h+=V.chip(114,800,'Түүхэн дэх хамгийн том нэгдмэл нутаг',(t-tt)/0.4,RED,40);
  h+=V.chip(1100,800,'🇲🇳 Монгол Улсаас ×10 гаруй',(t-ta)/0.4,BLU,40);
  return h;
},
c1b1(t,d,si){
  const tk=W(si,'киев'),tx=W(si,'хоёр'),tb=W(si,'бээжингээс'),tm=W(si,'мэдээ');
  let h=EMAP((P,path)=>EPOLY(P,.16)+LINE(path,[KK,[96,44.5],ALM,[68,45],SRY,KV],clamp((t-tk+0.4)/1.6),GOLD,6)+LINE(path,[BJ2,KK,[96,44.5],ALM,[68,45],SRY,[36,48],HUB],clamp((t-tb)/2),RED,5,'14 10')+PT(P,KK,11,'#fff',14,1)+LBL(P,KK,'ХАРХОРУМ',0,-24,26,'#fff',1,'middle',800)+PT(P,KV,10,GOLD,14,clamp((t-tk-1)/0.4))+LBL(P,KV,'КИЕВ',0,-22,26,GOLD,clamp((t-tk-1)/0.4),'middle',800)+PT(P,HUB,10,RED,14,clamp((t-tb-1.8)/0.4))+LBL(P,HUB,'УНГАР',0,-22,26,RED,clamp((t-tb-1.8)/0.4),'middle',800)+PT(P,BJ2,10,RED,14,clamp((t-tb)/0.4))+LBL(P,BJ2,'БЭЭЖИН',0,34,26,RED,clamp((t-tb)/0.4),'middle',800));
  h+=HEAD(t,110,150,[['Зай хэр хол вэ?','lt',54,'',-0.6]]);
  h+=V.chip(114,780,'Хархорум → Киев: 5 000+ км',(t-tk)/0.4,GOLD,40);
  h+=V.chip(114,890,'🐴 Энгийн морьтон: 2–3 сар',(t-tx)/0.4,ORA,40);
  h+=V.chip(1000,780,'Бээжин → Унгар: 7–8 мянган км',(t-tb)/0.4,RED,40);
  return h;
},
c1b2(t,d,si){
  const tx=W(si,'хилд'),tb=W(si,'бослого'),tt=W(si,'татвар'),tz=W(si,'задарна'),th=W(si,'хурдан');
  let h=HEAD(t,110,150,[['Мэдээ удаан бол','lt',54,'',-0.6]]);
  h+=ROW3([['⚔️','Дайсан довтлох','',RED,tx],['🔥','Бослого гарах','',ORA,tb],['💰','Татвар цуглуулах','',GOLD,tt]],t,250,540,340);
  h+=V.txt(110,660,'ГҮРЭН ЗАДАРНА',(t-tz)/0.45,{col:RED,fs:96});
  h+=V.chip(114,820,'⚡ Хурдан дамжуулах арга хэрэгтэй',(t-th)/0.4,BLU,44);
  return h;
},
// 2 Ogedei
c2b0(t,d,si){
  const tc=W(si,'чингис'),to=W(si,'өгөдэй'),tt=W(si,'тогтолцоо');
  let h=V.stat(110,150,(t-to+1.2)/0.45,{meta:'ӨГӨДЭЙ ХААН ХААН ШИРЭЭНД',v:'1229',unit:'он',col:GOLD,fs:170});
  h+=V.emo(1420,200,300,'👑',(t-to+0.6)/0.5,{glow:'rgba(255,210,26,.22)'});
  h+=V.chip(114,500,'🏇 Чингис хааны үед: элч нар',(t-tc)/0.4,COAL,42);
  h+=V.chip(114,630,'Өгөдэй: нэгэн том тогтолцоо болгосон',(t-tt+0.4)/0.4,GOLD,42);
  return h;
},
c2b1(t,d,si){
  const tn=W(si,'нууц'),ts=W(si,'сайн'),tb=W(si,'байгуулсныг'),tz=W(si,'зовоохгүйн'),tg=W(si,'газар');
  let h=HEAD(t,110,150,[['«Монголын нууц товчоо»','lt',54,'',-0.6]]);
  h+=V.emo(1420,190,280,'📜',(t-tn)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,280,'Өгөдэй хаан сайн үйлсээ тоочсон',(t-ts)/0.4,GOLD,42);
  h+=V.txt(110,420,'ӨРТӨӨ БАЙГУУЛСАН',(t-tb)/0.45,{col:GOLD,fs:96});
  h+=V.chip(114,610,'Элч нар ард иргэдийг зовоохгүйн тулд',(t-tz)/0.4,BLU,40);
  h+=V.chip(114,730,'Газар газар өртөө тавьсан',(t-tg)/0.4,GREEN,40);
  h+=SRC(1290,520,'§279–281',(t-tn)/0.4,28);
  return h;
},
c2b2(t,d,si){
  const ts=W(si,'салаалсан'),ta=W(si,'алтан'),ti=W(si,'интернэт');
  let h=EMAP((P,path)=>FOUR(P,[1,clamp((t-ta)/0.4),clamp((t-ta-0.6)/0.4),clamp((t-ta-1.2)/0.4)],.22)+NETL(path,(t-0.2)/2.6,GOLD,4)+NETDOTS(P,(t-0.2)/2.6)+PT(P,KK,12,'#fff',16,1));
  h+=HEAD(t,110,150,[['Хархорумаас бүх зүг рүү','lt',54,'',-0.6]]);
  h+=V.chip(114,800,'Алтан Орд · Цагаадай · Ил хаант улс',(t-ta)/0.4,GOLD,40);
  h+=V.txt(1060,790,'ТУХАЙН ҮЕИЙН ИНТЕРНЭТ',(t-ti)/0.45,{col:BLU,fs:52});
  return h;
},
// 3 How it worked
c3b0(t,d,si){
  const tg=W(si,'гучаас'),tm=W(si,'морь');
  let h=HEAD(t,110,150,[['Өртөө тутам','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'30–40 КМ',(t-tg)/0.45,{col:GOLD,fs:150});
  h+=CHAIN(t,160,620,1600,5,(t-tg)/3.5,GOLD,1)+RIDER(160,620,1600,(t-tg)/3.5,130);
  h+=V.chip(114,800,'🐎 Морь бүрэн хүчээрээ давхих зай',(t-tm)/0.4,ORA,42);
  return h;
},
c3b1(t,d,si){
  const tg=W(si,'гэр'),tx=W(si,'хоол'),tm=W(si,'морьд'),ta=W(si,'айлууд'),to=W(si,'өртөөчин'),tn=W(si,'минутын');
  let h=HEAD(t,110,150,[['Нэг өртөөнд юу байсан бэ?','lt',54,'',-0.6]]);
  h+=STATION(1380,470,(t-0.3)/0.5);
  h+=V.chip(114,270,'🏠 Амрах гэр',(t-tg)/0.4,GOLD,42);
  h+=V.chip(114,380,'🍲 Хоол унд',(t-tx)/0.4,ORA,42);
  h+=V.chip(114,490,'🐎 Бэлэн сайн морьд',(t-tm)/0.4,GREEN,42);
  h+=V.chip(114,630,'Ойр орчмын айлууд = ӨРТӨӨЧИН',(t-to)/0.4,BLU,40);
  h+=V.chip(114,760,'⏱️ Хэдхэн минутад шинэ морь',(t-tn)/0.4,RED,42);
  return h;
},
c3b2(t,d,si){
  const tz=W(si,'зайн'),tn=W(si,'нэг'),tx=W(si,'хоёр');
  let h=HEAD(t,110,150,[['Сонирхолтой нь','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'ӨРТӨӨ = ЗАЙН ХЭМЖҮҮР',(t-tz+0.6)/0.45,{col:GOLD,fs:96});
  h+=CHAIN(t,160,600,1100,3,(t-tn)/(Math.max(0.6,tx-tn)+1.2),GOLD,2);
  h+=V.chip(114,760,'«Нэг өртөө газар» · «хоёр өртөө газар»',(t-tn)/0.4,BLU,42);
  h+=V.emo(1450,420,260,'👴',(t-tn+0.6)/0.5,{glow:'rgba(79,182,255,.2)'});
  return h;
},
// 4 Paiza
c4b0(t,d,si){
  const tx=W(si,'хэн'),tp=W(si,'пайз'),ta=W(si,'алт'),tm=W(si,'музейд');
  let h=HEAD(t,110,150,[['Хэн дуртай нь унах уу? Үгүй','lt',54,'',-0.6]]);
  h+=PAIZA(1450,480,(t-tp)/0.5,GOLD,'ПАЙЗ',1.15);
  h+=V.txt(110,250,'ПАЙЗ',(t-tp)/0.45,{col:GOLD,fs:150});
  h+=V.chip(114,470,'Алт · мөнгө · хүрэл · мод',(t-ta)/0.4,GOLD,44);
  h+=V.chip(114,590,'📜 Хааны зарлигтай хавтан',(t-ta-1.6)/0.4,BLU,44);
  h+=V.chip(114,740,'🏛️ Орос, Хятад, Монголын музейд',(t-tm)/0.4,COAL,40);
  return h;
},
c4b1(t,d,si){
  const tm=W(si,'материал'),ta=W(si,'алтан'),tx=W(si,'морь');
  let h=HEAD(t,110,150,[['Материал = эрх мэдэл','lt',54,'',-0.6]]);
  h+=PAIZA(360,470,(t-tm)/0.5,GOLD,'АЛТ',0.9)+PAIZA(760,500,(t-tm-0.5)/0.5,'#D9DEE8','МӨНГӨ',0.8)+PAIZA(1120,530,(t-tm-1)/0.5,CU,'ХҮРЭЛ · МОД',0.7);
  h+=ARR(250,830,1250,830,(t-tm-1)/0.8,'rgba(255,255,255,.5)',5)+SRC(250,860,'ХАМГИЙН ӨНДӨР ЭРХ  →  ЭНГИЙН',(t-tm-1.4)/0.4,26);
  h+=V.chip(1290,300,'👑 Алтан = дээд эрх',(t-ta)/0.4,GOLD,38);
  h+=V.chip(1290,420,'🐎 Морь',(t-tx)/0.4,ORA,38)+V.chip(1290,530,'🍲 Хоол',(t-tx-0.4)/0.4,GREEN,38)+V.chip(1290,640,'🛡️ Хамгаалагч',(t-tx-0.8)/0.4,BLU,38);
  return h;
},
c4b2(t,d,si){
  const tp=W(si,'паспорт'),tv=W(si,'виз'),tk=W(si,'кредит'),ta=W(si,'аль');
  let h=HEAD(t,110,150,[['Өнөөдрийн хэлээр бол','lt',54,'',-0.6]]);
  h+=ROW3([['🛂','Паспорт','',BLU,tp],['🎫','Виз','',GREEN,tv],['💳','Кредит карт','',VIO,tk]],t,260,540,320);
  h+=V.txt(110,650,'ПАЙЗ = 3-ЫГ НЭГТГЭСЭН',(t-tk-0.6)/0.45,{col:GOLD,fs:84});
  h+=V.chip(114,800,'Аль ч өртөөнд үйлчилгээ авна',(t-ta)/0.4,GOLD,42);
  return h;
},
// 5 Speed
c5b0(t,d,si){
  const tx=W(si,'хонх'),ts=W(si,'сонсогдмогц'),tb=W(si,'дараагийн');
  let h=HEAD(t,110,150,[['Яаралтай мэдээ','lt',54,'',-0.6]]);
  h+=RINGS(1420,480,t,(t-tx)/0.4)+V.emo(1300,360,240,'🔔',(t-tx)/0.5,{glow:'rgba(255,210,26,.25)'});
  h+=V.chip(114,280,'🔔 Элч бүсэндээ хонх зүүнэ',(t-tx)/0.4,GOLD,42);
  h+=V.chip(114,410,'👂 Холоос сонсогдоно',(t-ts)/0.4,BLU,42);
  h+=V.chip(114,540,'🐎 Дараагийн өртөө шинэ морь бэлдэнэ',(t-tb)/0.4,GREEN,40);
  return h;
},
c5b1(t,d,si){
  const tc=W(si,'цүнхээ'),to=W(si,'өдөр'),tb=W(si,'буухиа'),tu=W(si,'унтаж');
  const k=(t-tc)/Math.max(3,d-tc-1);
  let h=HEAD(t,110,150,[['Зогсолтгүй','lt',54,'',-0.6]]);
  h+=CHAIN(t,160,560,1600,6,k,GOLD,0)+RIDER(160,560,1600,k,130);
  h+=V.chip(114,660,'📨 Цүнхээ дамжуулна → тэр дороо давхина',(t-tc)/0.4,GOLD,40);
  h+=V.chip(114,780,'🌙 Өдөр шөнөгүй',(t-to)/0.4,BLU,40);
  h+=V.txt(1180,630,'БУУХИА',(t-tb)/0.45,{col:GOLD,fs:110});
  h+=V.chip(1180,800,'😴 Морин дээрээ унтдаг байсан гэдэг',(t-tu)/0.4,COAL,34);
  return h;
},
c5b2(t,d,si){
  const tm=W(si,'марко'),tg=W(si,'гурваас'),te=W(si,'энгийн'),ta=W(si,'арав');
  let h=HEAD(t,110,150,[['Хурд','lt',54,'',-0.6]]);
  const bar=(y,w,col,lab,val,k)=>V.card(110,y,Math.max(60,w*eo(clamp(k))),120,k,`<div class="bd" style="position:absolute;left:30px;top:28px;font-size:52px;white-space:nowrap;color:#0b0d14">${val}</div>`,24,`background:${col};box-shadow:0 0 40px ${col}66`)+SRC(110,y-40,lab,k,26);
  h+=bar(320,1500,GOLD,'ЯАРАЛТАЙ ЭЛЧ · МАРКО ПОЛО','300–400 км / өдөр',(t-tg)/0.6);
  h+=bar(560,150,COAL,'ЭНГИЙН АЯЛАГЧ','≈30',(t-te)/0.6);
  h+=V.txt(110,740,'≈ 10 ДАХИН ХУРДАН',(t-ta)/0.45,{col:GOLD,fs:96});
  h+=SRC(110,880,'Эх сурвалж: Марко Поло «Аяллын тэмдэглэл»',(t-tm)/0.4,26);
  return h;
},
// 6 Numbers
c6b0(t,d,si){
  const ta=W(si,'арван'),tx=W(si,'хоёр');
  let h=HEAD(t,110,150,[['Юань улсын үед · Марко Поло','lt',54,'',-0.6]]);
  const n1=Math.round(10000*eo(clamp((t-ta+0.3)/1.4))),n2=Math.round(200000*eo(clamp((t-tx+0.3)/1.4)));
  h+=V.stat(110,260,(t-ta+0.3)/0.45,{meta:'ӨРТӨӨ',v:'≈'+n1.toLocaleString('en').replace(/,/g,' '),col:GOLD,fs:170});
  h+=V.stat(110,560,(t-tx+0.3)/0.45,{meta:'МОРЬ',v:n2.toLocaleString('en').replace(/,/g,' ')+'+',col:ORA,fs:170});
  h+=V.emo(1420,260,300,'🐎',(t-tx)/0.5,{glow:'rgba(255,138,61,.2)'});
  return h;
},
c6b1(t,d,si){
  const tx=W(si,'хэтрүүлсэн'),tc=W(si,'хятадын'),td=W(si,'дэлхийн');
  let h=HEAD(t,110,150,[['Үнэн үү?','lt',54,'',-0.6]]);
  h+=V.chip(114,270,'⚠️ Тоог хэтрүүлсэн байж магадгүй',(t-tx)/0.4,RED,44);
  h+=V.chip(114,400,'📚 Хятадын эх сурвалж: том сүлжээ байсан',(t-tc)/0.4,GREEN,42);
  h+=V.txt(110,560,'ТУХАЙН ҮЕИЙН',(t-td)/0.45,{col:'#fff',fs:64,cls:'lt'});
  h+=V.txt(110,650,'ХАМГИЙН ТОМ СҮЛЖЭЭНИЙ НЭГ',(t-td-0.3)/0.45,{col:GOLD,fs:84});
  return h;
},
c6b2(t,d,si){
  const tl=W(si,'лайк'),tsb=W(si,'сувагт');
  let h=HEAD(t+0.2,110,200,[['Ийм түүх сонирхолтой байна уу?','lt',60,'',0]]);
  h+=V.likesub(t,tl,tsb,114,460,56);
  return h;
},
// 7 Trade
c7b0(t,d,si){
  const tc=W(si,'цэргийн'),ta=W(si,'аюулгүй'),tx=W(si,'худалдаачид'),te=W(si,'энх');
  let h=EMAP((P,path)=>EPOLY(P,.14)+LINE(path,[[12.3,45.4],[29,41],[40,41],TBZ,SMK,ALM,[96,40.5],BJ2],clamp((t-tx+0.3)/2.4),GOLD,6,'2 14')+PT(P,BJ2,10,GOLD,14,clamp((t-tx-2)/0.4))+LBL(P,[12.3,45.4],'ВЕНЕЦ',0,-22,24,'#fff',clamp((t-tx)/0.4),'middle',800)+LBL(P,BJ2,'ХАНБАЛЫГ',0,34,24,'#fff',clamp((t-tx-2)/0.4),'middle',800));
  h+=HEAD(t,110,150,[['Зөвхөн цэргийн биш','lt',54,'',-0.6]]);
  h+=V.chip(114,780,'🛡️ Аюулгүй зам · найдвартай буудал',(t-ta)/0.4,GREEN,40);
  h+=V.chip(114,890,'🐫 Европоос Хятад хүртэл',(t-tx)/0.4,GOLD,40);
  h+=V.txt(1000,780,'МОНГОЛЫН ЭНХ ТАЙВАН',(t-te)/0.45,{col:GOLD,fs:58});
  h+=SRC(1004,870,'Pax Mongolica',(t-te)/0.4,28);
  return h;
},
c7b1(t,d,si){
  const tp=W(si,'плано'),tm=W(si,'мянга'),ts=W(si,'сольж'),tr=W(si,'рубрук');
  let h=HEAD(t,110,150,[['Аялагчдын тэмдэглэл','lt',54,'',-0.6]]);
  h+=ICARD(110,260,820,400,(t-tp)/0.4,'🧔','Плано Карпини','Пап ламын элч · 1245–1247',BLU,150);
  h+=ICARD(990,260,820,400,(t-tr)/0.4,'📖','Гийом Рубрук','1253–1255',GREEN,150);
  h+=V.chip(114,740,'🐎 Өдөрт хэд хэдэн удаа морь сольсон',(t-ts)/0.4,GOLD,44);
  return h;
},
c7b2(t,d,si){
  const tt=W(si,'торго'),tc=W(si,'цаас'),tl=W(si,'луужин'),td=W(si,'дарь'),tm=W(si,'марко');
  let h=HEAD(t,110,150,[['Дорно ⇄ өрнө','lt',54,'',-0.6]]);
  h+=ROW4([['🧵','Торго','',VIO,tt],['📄','Цаас','','#fff',tc],['🧭','Луужин','',BLU,tl],['🧨','Дарь','',RED,td]],t,260,400,300);
  h+=V.chip(114,640,'🌶️ Амтлагч · санаа · мэдлэг',(t-tt+0.4)/0.4,GOLD,42);
  h+=V.chip(114,770,'Марко Пологийн аялал ч өртөөгөөр',(t-tm)/0.4,GREEN,42);
  return h;
},
// 8 Legacy
c8b0(t,d,si){
  const to=W(si,'орос'),ty=W(si,'ямщик'),tj=W(si,'жам');
  let h=HEAD(t,110,150,[['Бусад улсад үлдсэн үг','lt',54,'',-0.6]]);
  h+=NODE(420,400,'ЖАМ · монгол',(t-tj+0.2)/0.4,GOLD,56);
  h+=ARR(700,400,960,330,(t-tj)/0.5,'#fff',7)+ARR(700,400,960,500,(t-tj)/0.5,'#fff',7);
  h+=NODE(1250,300,'ям · орос',(t-to)/0.4,RED,52)+NODE(1250,520,'ямщик · орос',(t-ty)/0.4,RED,52);
  h+=V.chip(114,660,'📮 Ям = шуудангийн өртөө',(t-to+0.3)/0.4,BLU,42);
  h+=V.chip(114,780,'🧑‍✈️ Ямщик = жолооч',(t-ty)/0.4,BLU,42);
  return h;
},
c8b1(t,d,si){
  const tm=W(si,'манж'),tx=W(si,'хорьдугаар'),tu=W(si,'үр');
  let h=HEAD(t,110,150,[['Манж Чин улсын үед ч','lt',54,'',-0.6]]);
  h+=V.txt(110,240,'ӨРТӨӨНИЙ АЛБА',(t-tm)/0.45,{col:GOLD,fs:110});
  h+=V.stat(110,430,(t-tx)/0.45,{meta:'ХАДГАЛАГДСАН',v:'XX зуун',unit:'эхэн хүртэл',col:BLU,fs:140});
  h+=V.chip(114,760,'🏡 Өртөөчин айлуудын үр удам одоо ч бий',(t-tu)/0.4,GREEN,42);
  h+=V.emo(1450,300,280,'🏕️',(t-tm)/0.5,{glow:'rgba(255,210,26,.2)'});
  return h;
},
c8b2(t,d,si){
  const tp=W(si,'пони'),tm=W(si,'миссуригаас'),tx=W(si,'харин');
  let h=HEAD(t,110,150,[['Харьцуулбал','lt',54,'',-0.6]]);
  h+=ICARD(110,250,820,420,(t-tp)/0.4,'🇺🇸','Пони Экспресс','1860–1861 · 18 сар',COAL,150);
  h+=ICARD(990,250,820,420,(t-tx)/0.4,'🇲🇳','Монголын өртөө','хэдэн зуун жил',GOLD,150);
  h+=V.chip(114,740,'≈3 000 км · ≈10 хоног',(t-tm)/0.4,COAL,40);
  h+=V.txt(990,720,'ХЭДЭН ЗУУН ЖИЛ',(t-tx-0.6)/0.45,{col:GOLD,fs:76});
  return h;
},
// 9 Conclusion
c9b0(t,d,si){
  const tz=W(si,'зөвхөн'),tg=W(si,'гучаад'),tp=W(si,'пайз'),tb=W(si,'буухиа'),ti=W(si,'интернэтийн'),tm=W(si,'мэдээлэл',1);
  let h=HEAD(t,110,150,[['Дүгнэвэл','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'⚔️ Зөвхөн сэлэм, морь биш',(t-tz)/0.4,COAL,42);
  h+=['📍 Өртөө','🪪 Пайз','🏇 Буухиа','📨 Мэдээлэл'].map((n,i)=>NODE(330+i*420,470,n,(t-[tg,tp,tb,tb+1.2][i])/0.4,[GOLD,BLU,ORA,GREEN][i],44)).join('');
  h+=V.chip(114,620,'🌐 Өнөөдрийн шуудан, интернэтийн үндэс',(t-ti)/0.4,BLU,42);
  h+=V.txt(110,750,'МЭДЭЭЛЭЛ ХУРДАН = ТӨР ХҮЧТЭЙ',(t-tm)/0.45,{col:GOLD,fs:78});
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чиний нутагт өртөөний нэр үлдсэн үү? 💬',tq:W(si,'чиний'),next:['Зүүнгар яагаад','Монголын баруун','талд байсан бэ?']});},
});
SC.c0b1.sting=false;   // no brand sting: c0b1 is a normal beat with captions
