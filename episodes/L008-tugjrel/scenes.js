// L008 — Улаанбаатар яагаад ийм түгжрэлтэй болсон бэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A',VIO='#A77BFF',ORA='#FF8A3D';
// ring chart: frac of the ring filled (grows with k)
const DONUT=(cx,cy,r,sw,frac,k,col,app)=>{const C=2*Math.PI*r,f=frac*eo(clamp(k)),S=2*(r+sw);
  return `<svg class="a" style="left:${cx-r-sw}px;top:${cy-r-sw}px;overflow:visible;${ap(app)}" width="${S}" height="${S}"><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${sw}"/><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${r+sw} ${r+sw})" style="filter:drop-shadow(0 0 18px ${col})"/></svg>`};
// centred glass label
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const FADE=(op,inner)=>`<div class="a" style="inset:0;opacity:${clamp(op)}">${inner}</div>`;
const SRC=(x,y,txt,k,fs=23)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
// straight arrow that grows from (x1,y1) to (x2,y2)
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=20;
  return `<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(k*4)}" width="1920" height="1080"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></svg>`};
// a Mongolian ger, drawn (no emoji exists for it)
const GER=(x,y,s,k=1,col='#f1f1f4')=>`<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;${ap(k,14)}" width="${s}" height="${s*.72}" viewBox="0 0 100 72"><path d="M5 40 L41 13 h18 L95 40 Z" fill="${col}"/><rect x="41" y="7" width="18" height="8" rx="3" fill="#FF7A3D"/><rect x="5" y="40" width="90" height="30" rx="5" fill="color-mix(in srgb,${col} 84%,#000)"/><rect x="5" y="44" width="90" height="4" fill="#FF7A3D" opacity=".9"/><rect x="42" y="47" width="16" height="23" rx="2" fill="#E0452A"/></svg>`;
// headline blocks shared by the four causes and the three remedies
const CAUSE=(t,n,a,col,at=0)=>HEAD(t,110,170,[[`Шалтгаан · ${n} / 4`,'lt',52,'',0],[a,'bd',120,`color:${col}`,at]]);
const METHOD=(t,n,a,b,col,at=0,fs=118)=>HEAD(t,110,170,[[`Тус болсон арга · ${n} / 3`,'lt',52,'',0],[a,'bd',fs,'',at],[b,'bd',fs,`color:${col}`,at+0.3]]);
const UBm=[106.92,47.92];

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const t9=W(si,'есхөн'),tg=W(si,'гүйж'),tm=W(si,'сая'),tc=W(si,'гүйцээд');
  const RY=574,drift=t*9,pulse=1+0.07*Math.exp(-Math.pow((t-t9-0.25)*5,2));
  let h=HEAD(t,110,170,[['Улаанбаатар · оргил цагийн дундаж хурд','lt',52,'',-0.6]]);
  h+=V.txt(110,236,'9 КМ/ЦАГ',(t+0.6)/0.5,{col:RED,fs:190,extra:`transform:scale(${pulse});transform-origin:left center`});
  h+=SRC(116,452,'Нийслэлийн авто замын төлөвлөгөөний тооцоо',(t-t9)/0.4,22);
  // road with crawling cars
  let cars=['🚙','🚕','🚌','🚗','🚙','🚐','🚕','🚗','🚌','🚙'].map((e,i)=>`<div style="position:absolute;left:${60+i*185-drift}px;top:14px;font-size:118px;line-height:1">${e}</div>`).join('');
  h+=`<div class="a" style="left:110px;top:${RY}px;width:1700px;height:150px;border-radius:26px;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.04));box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);overflow:hidden;${ap((t+0.6)/0.5)}"><div style="position:absolute;left:0;right:0;top:136px;height:5px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.4) 0 60px,transparent 60px 120px)"></div>${cars}</div>`;
  const hx=110+60+3*185-drift;
  h+=`<div class="a" style="left:${hx+60}px;top:${RY-64}px;transform:translateX(-50%)"><div class="lg pg" style="position:relative;font-size:28px;font-weight:700;padding:12px 24px;white-space:nowrap;${ap((t-tm+0.3)/0.4)}">💰 хэдэн арван сая ₮</div></div>`;
  // the jogger on the pavement overtakes
  const rx=lerp(1680,150,clamp((t-tg)/(d-0.4-tg)));
  h+=`<div class="a" style="left:110px;top:${RY+158}px;width:1700px;height:6px;border-radius:3px;background:rgba(255,255,255,.10)"></div>`;
  h+=V.emo(rx,RY+164,128,'🏃',(t-tg+0.2)/0.35,{bob:0,extra:`transform:scaleX(-1) translateY(${(Math.abs(Math.sin(t*9))*-10).toFixed(1)}px)`});
  h+=V.chip(1080,262,'= аажуухан гүйж яваа хүний хурд',(t-tg)/0.4,GOLD,35);
  h+=V.chip(1080,356,'🏁 Гүйгч машиныг гүйцээд очно',(t-tc)/0.4,RED,35);
  return h;
},
c0b1(t,d,si){
  const t1=W(si,'хоёр'),t2=W(si,'гучин'),t3=W(si,'наяд'),tz=W(si,'жолооч'),tc=W(si,'цөөн'),ty=W(si,'яагаад'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  const out=1-eo((t-tl+0.5)/0.3);
  let h=HEAD(t,110,170,[['Нэг хүн түгжрэлд','lt',56,'',0]]);
  h+=V.stat(110,270,(t-t1)/0.5,{meta:'Өдөрт',v:'2.5',unit:'цаг',col:RED,fs:170});
  h+=V.stat(640,270,(t-t2)/0.5,{meta:'Жилд',v:'35',unit:'хоног',col:GOLD,fs:170});
  h+=V.stat(1180,270,(t-t3)/0.5,{meta:'Жилд алдагдах боломж',v:'2.7',unit:'их наяд ₮',col:RED,fs:170});
  h+=SRC(114,530,'Нийслэлийн тооцоо · Засгийн газрын хэвлэл мэдээлэл',(t-t3-0.5)/0.4,22);
  h+=FADE(out,V.chip(114,610,'🚗 Жолооч нар муу болохоороо юу?',(t-tz)/0.4,GOLD,38)
    +V.chip(114,710,'🛣️ Зам цөөн болохоороо юу?',(t-tc)/0.4,BLU,38)
    +V.txt(1040,618,'ЯАГААД?',(t-ty)/0.4,{col:RED,fs:150}));
  h+=V.likesub(t,tl,tsb,114,640,46);
  return h;
},
c0b2(t,d){return STING(t,d);},

// ---------------- 1. A city for half a million ----------------
c1b0(t,d,si){
  const t1=W(si,'хагас'),t2=W(si,'төлөвлөсөн'),t3=W(si,'гэтэл');
  const BY=250,BH=470,ly=BY+BH-BH*0.5/1.9,lk=eo((t-t2)/0.8);
  let h=CAUSE(t,1,'ХҮН АМ',RED);
  h+=V.vbars(t,1200,BY,BH,[['1990-ээд он',0.55,'0.5 сая+','#9a9aa2',t1],['Өнөөдөр',1.7,'1.7 сая+',RED,t3]],1.9,{bw:250,gap:110});
  h+=`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><line x1="800" y1="${ly}" x2="${800+1010*lk}" y2="${ly}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="14 12" style="filter:drop-shadow(0 0 8px ${GOLD})"/></svg>`;
  h+=`<div class="a bd" style="left:800px;top:${ly-92}px;font-size:28px;line-height:1.2;color:${GOLD};${ap((t-t2)/0.4)}">ТӨЛӨВЛӨСӨН<br>ДЭЭД ХЭМЖЭЭ</div>`;
  h+=V.chip(114,420,'🏙️ 1990-ээд оны эхэн: хагас сая гаруй',(t-t1)/0.4,'#9a9aa2',34);
  h+=V.chip(114,650,'📐 Төлөвлөлт: дээд тал нь ≈500 мянга',(t-t2)/0.4,GOLD,34);
  h+=SRC(120,738,'гэж албаныхан хэлдэг',(t-t2-0.4)/0.4,22);
  return h;
},
c1b1(t,d,si){
  const t1=W(si,'зургаан'),ta=W(si,'ажил'),ts=W(si,'сургууль'),te=W(si,'эмнэлэг'),th=W(si,'бараг'),t3=W(si,'гурав');
  const v={type:'merc',box:[[87.5,41.5],[120,52.2]],rect:[960,250,860,480]};
  const SRCS=[[89.97,48.97],[91.6,48.0],[92.07,49.98],[96.25,46.37],[100.16,49.63],[104.43,43.57],[110.14,44.89],[113.28,46.68],[114.5,48.07],[98.3,47.75],[102.8,46.2],[106.2,50.2]];
  const pu=1+0.25*Math.sin(t*3);
  let h=MAP(v,{[MN]:{fill:'#3a56c8',op:.5,stroke:'rgba(255,255,255,.75)',sw:2,glow:10}},(P,path)=>{let s='';
    SRCS.forEach((p,i)=>{const k=clamp((t-t1-i*0.12)/1.1);s+=PT(P,p,6,'#fff',8,clamp((t-t1+0.3-i*0.1)/0.3)*.8)+LINE(path,[p,UBm],eo(k),RED,3.5)});
    s+=PT(P,UBm,22*pu,RED,24,.35)+PT(P,UBm,12,'#fff',16)+LBL(P,UBm,'УЛААНБААТАР',20,-22,28,'#fff',1,'start',800);return s},50);
  h+=HEAD(t,110,170,[['2000 оноос хойш','lt',56,'',0],[COUNT(Math.round(665*eo((t-t1)/1.3))*1000),'bd',170,`color:${RED}`,t1],['хүн нийслэлд шилжиж ирсэн','lt',40,'',t1+0.4]]);
  h+=V.chip(114,490,'💼 Ажил',(t-ta)/0.4,GOLD,32)+V.chip(336,490,'🏫 Сургууль',(t-ts)/0.4,BLU,32)+V.chip(624,490,'🏥 Эмнэлэг',(t-te)/0.4,GREEN,32);
  h+=V.chip(114,598,'🇲🇳 Монголын хүн амын бараг тал нь УБ-т',(t-th)/0.4,GOLD,34);
  h+=V.txt(110,712,'3 ДАХИН ОЛОН ХҮН',(t-t3)/0.4,{col:RED,fs:92});
  return h;
},

// ---------------- 2. Twice the cars ----------------
c2b0(t,d,si){
  const t1=W(si,'гурван'),t2=W(si,'долоон'),tj=W(si,'хоёрхон'),tx=W(si,'дахин');
  let h=CAUSE(t,2,'МАШИН',GOLD);
  h+=V.vbars(t,1130,250,470,[['2012 он',320,'320 мянга+','#9a9aa2',t1],['2024 оны эхэн',710,'710 мянга+',GOLD,t2]],800,{bw:250,gap:150});
  h+=V.emo(650,150,230,'🚗',(t-0.4)/0.5,{glow:'rgba(255,210,60,.18)'});
  h+=V.chip(114,440,'🗓️ Арван хоёрхон жилд',(t-tj)/0.4,GOLD,38);
  h+=V.txt(110,560,'2 ДАХИН',(t-tx)/0.4,{col:GOLD,fs:190});
  h+=SRC(1134,810,'Нийслэлд бүртгэлтэй тээврийн хэрэгсэл',(t-t2-0.5)/0.4,22);
  return h;
},
c2b1(t,d,si){
  const t1=W(si,'мянга'),t2=W(si,'гурван'),tm=W(si,'мэдээж'),tg=W(si,'гэхдээ');
  let h=HEAD(t,110,170,[['Зам ба машин','lt',56,'',0],['БАГТАХ УУ?','bd',120,'',0.3]]);
  h+=V.bars(t,110,420,1700,[['🛣️ Авто зам',1200,k=>`≈${COUNT(Math.round(120*k)*10)} км`,BLU,t1],['🚗 Машины цуваа',3000,k=>k<.98?`${COUNT(Math.round(30*k)*100)} км`:'3 000+ км',RED,t2]],3000,{lw:450,rh:150,vw:330,lf:38});
  h+=SRC(564,712,'710 000 машин × ≈4.5 метр · нэг эгнээнд цувуулбал',(t-t2-0.5)/0.4,22);
  h+=V.chip(114,772,'↔️ Мэдээж зам олон эгнээтэй…',(t-tm)/0.4,BLU,34);
  h+=V.chip(790,772,'…гэхдээ бүгд зэрэг гарвал багтахгүй',(t-tg)/0.4,RED,34);
  return h;
},

// ---------------- 3. Squeezed into a valley ----------------
c3b0(t,d,si){
  const t4=W(si,'дөрвөн'),tt=W(si,'туул'),tz=W(si,'зүүнээс'),te=W(si,'энхтайваны'),tc=W(si,'цөөхөн');
  const CX=1290,CY=455,st=eio(clamp((t-tz+0.3)/1.4)),rx=lerp(74,300,st),ry=lerp(74,56,st),rk=eo((t-tt)/1.2),ak=eo((t-te)/0.9),ck=eo((t-t4-0.9)/0.5);
  const MT=(x,y,l,i)=>V.emo(x,y,150,'⛰️',(t-t4-i*0.22)/0.4,{bob:0})+`<div class="a bd" style="left:${x-75}px;top:${y+152}px;width:300px;text-align:center;font-size:26px;opacity:${.85*eo((t-t4-i*0.22)/0.4)}">${l}</div>`;
  let h=CAUSE(t,3,'ГАЗАР ЗҮЙ',BLU);
  h+=MT(1215,150,'Чингэлтэй',0)+MT(1650,380,'Баянзүрх',1)+MT(1215,636,'Богд хан',2)+MT(780,380,'Сонгинохайрхан',3);
  h+=`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">
    <path d="M 985 592 C 1090 566, 1190 618, 1330 590 S 1560 570 1640 598" fill="none" stroke="${BLU}" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="${rk} 1" style="filter:drop-shadow(0 0 10px ${BLU})"/>
    <ellipse cx="${CX}" cy="${CY}" rx="${rx}" ry="${ry}" fill="rgba(255,210,26,.20)" stroke="${GOLD}" stroke-width="3.5" opacity="${ck}" style="filter:drop-shadow(0 0 16px rgba(255,210,26,.45))"/>
    <line x1="${CX-(rx-24)*ak}" y1="${CY}" x2="${CX+(rx-24)*ak}" y2="${CY}" stroke="${RED}" stroke-width="8" stroke-linecap="round" opacity="${clamp(ak*4)}" style="filter:drop-shadow(0 0 10px ${RED})"/>
    <text x="1500" y="636" fill="${BLU}" font-size="26" font-weight="800" text-anchor="middle" opacity="${rk}" style="letter-spacing:.08em">ТУУЛ ГОЛ</text>
    <text x="${CX-rx-16}" y="${CY+12}" fill="#fff" font-size="40" font-weight="800" text-anchor="end" opacity="${st}">◀</text><text x="${CX+rx+16}" y="${CY+12}" fill="#fff" font-size="40" font-weight="800" opacity="${st}">▶</text>
    <text x="${CX}" y="${CY-ry-18}" fill="#fff" font-size="27" font-weight="800" text-anchor="middle" opacity="${ak}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">Энхтайваны өргөн чөлөө</text></svg>`;
  h+=V.chip(114,400,'⛰️ Дөрвөн уулын дунд',(t-t4)/0.4,BLU,36);
  h+=V.chip(114,494,'🌊 Туул голын хөндийд',(t-tt)/0.4,BLU,36);
  h+=V.chip(114,632,'↔️ Зүүнээс баруун тийш сунасан',(t-tz)/0.4,GOLD,34);
  h+=V.chip(114,726,'🛣️ Ачааллыг цөөхөн зам үүрдэг',(t-tc)/0.4,RED,34);
  return h;
},
c3b1(t,d,si){
  const tr=W(si,'төмөр'),tn=W(si,'хойд'),ts=W(si,'өмнөд'),tg=W(si,'гүүр'),tf=W(si,'юүлүүрт'),tb=W(si,'бөглөрөхөд'),tz=W(si,'зогсдог');
  const X0=110,X1=1810,RY=528,CR=[470,960,1450],N0=314,N1=RY-34,S0=RY+34,S1=744;
  const jam=eo((t-tb)/0.8),rk=eo((t-tr)/1.1),dk=eo((t-tg-0.4)/0.6);
  const slowT=t<tb?t:tb+0.4*(1-Math.exp(-(t-tb)/0.4))+0.03*(t-tb);
  let s=`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">`;
  for(let x=170;x<=1750;x+=79){const nr=Math.abs(x-CR[1])<270?jam:0;
    s+=`<line x1="${x}" y1="${N0}" x2="${x}" y2="${N1-16}" stroke="rgba(255,255,255,.13)" stroke-width="3"/><line x1="${x}" y1="${S0+16}" x2="${x}" y2="${S1}" stroke="rgba(255,255,255,.13)" stroke-width="3"/>`;
    if(nr>0)s+=`<line x1="${x}" y1="${N0}" x2="${x}" y2="${N1-16}" stroke="${RED}" stroke-width="4" opacity="${nr*.75}"/><line x1="${x}" y1="${S0+16}" x2="${x}" y2="${S1}" stroke="${RED}" stroke-width="4" opacity="${nr*.35}"/>`;}
  [N0+10,N0+90,N1-22,S0+22,S1-90,S1-10].forEach(y=>s+=`<line x1="${X0+20}" y1="${y}" x2="${X1-20}" y2="${y}" stroke="rgba(255,255,255,.13)" stroke-width="3"/>`);
  [N0+10,N0+90,N1-22].forEach(y=>s+=`<line x1="${CR[1]-270}" y1="${y}" x2="${CR[1]+270}" y2="${y}" stroke="${RED}" stroke-width="4" opacity="${jam*.75}"/>`);
  // railway
  const re=X0+(X1-X0)*rk;
  s+=`<line x1="${X0}" y1="${RY}" x2="${re}" y2="${RY}" stroke="rgba(255,255,255,.30)" stroke-width="26" stroke-dasharray="6 18"/><line x1="${X0}" y1="${RY-8}" x2="${re}" y2="${RY-8}" stroke="#e4e4ea" stroke-width="4"/><line x1="${X0}" y1="${RY+8}" x2="${re}" y2="${RY+8}" stroke="#e4e4ea" stroke-width="4"/>`;
  // crossings
  CR.forEach((x,i)=>{const k=eo((t-tg-i*0.2)/0.4),col=i==1&&jam>.02?RED:BLU;
    s+=`<rect x="${x-30}" y="${RY-36}" width="60" height="72" rx="12" fill="${col}" opacity="${k}" style="filter:drop-shadow(0 0 ${14+10*(i==1?jam:0)}px ${col})"/>`;});
  // cars as dots, funnelled through the crossings
  for(let i=0;i<66;i++){const c=i%3,cx=CR[c],sx=cx+(_rnd(i)-.5)*480,sy=N0+10+_rnd(i+100)*150,ex=cx+(_rnd(i+200)-.5)*480,ey=S0+30+_rnd(i+300)*150;
    const tt=c==1?slowT:t,p=(tt*0.11+_rnd(i+400))%1;let x,y;
    if(p<.42){const u=p/.42;x=lerp(sx,cx,eio(u));y=lerp(sy,RY-44,u)}else if(p<.58){const u=(p-.42)/.16;x=cx;y=lerp(RY-44,RY+44,u)}else{const u=(p-.58)/.42;x=lerp(cx,ex,eio(u));y=lerp(RY+44,ey,u)}
    const col=c==1&&jam>.3?'#FF6A5A':'#fff';
    s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${col}" opacity="${(dk*Math.min(1,p*14,(1-p)*14)*.9).toFixed(2)}"/>`;}
  s+='</svg>';
  let h=HEAD(t,110,160,[['Төмөр зам хотыг хоёр хуваадаг','bd',76,'',0]])+s;
  h+=`<div class="meta a" style="left:1640px;top:${N0-42}px;font-size:26px;${ap((t-tn)/0.4)}">Хойд тал</div><div class="meta a" style="left:1624px;top:${S1+16}px;font-size:26px;${ap((t-ts)/0.4)}">Өмнөд тал</div>`;
  h+=`<div class="a" style="left:${CR[1]-36}px;top:${RY-36}px;font-size:72px;line-height:1;${ap((t-tb)/0.35)}">⛔</div>`;
  h+=V.chip(114,784,'🚧 Гарц цөөн → машинууд тэнд бөөгнөрнө',(t-tf)/0.4,GOLD,32);
  h+=V.chip(884,784,'⛔ Нэг гарц бөглөрөхөд бүгд зогсоно',(t-tz)/0.4,RED,32);
  return h;
},

// ---------------- 4. Everything in the centre ----------------
c4b0(t,d,si){
  const tj=W(si,'жар'),ta=W(si,'ажлын'),tu=W(si,'сургууль'),te=W(si,'эмнэлэг'),tr=W(si,'төрийн'),tb=W(si,'бүгд');
  const CX=1420,CY=470;
  let h=CAUSE(t,4,'ХОТЫН БҮТЭЦ',VIO);
  h+=DONUT(CX,CY,220,46,.6,(t-tj)/1.2,GOLD,(t-tj+0.3)/0.4);
  h+=GER(CX-52,CY-168,104,(t-tj)/0.4);
  h+=`<div class="a bd" style="left:${CX-220}px;top:${CY-76}px;width:440px;text-align:center;font-size:124px;line-height:1;${ap((t-tj)/0.4)}"><span style="${V.grad(GOLD)}">≈60%</span></div>`;
  h+=`<div class="a lt" style="left:${CX-220}px;top:${CY+62}px;width:440px;text-align:center;font-size:34px;line-height:1.15;${ap((t-tj-0.2)/0.4)}">гэр хороололд<br>амьдардаг</div>`;
  h+=SRC(CX-150,CY+290,'Азийн сан · АХБ-ны тооцоо',(t-tj-0.5)/0.4,22);
  h+=V.chip(114,410,'💼 Ажлын байр',(t-ta)/0.4,BLU,36)+V.chip(520,410,'🎓 Их сургууль',(t-tu)/0.4,BLU,36);
  h+=V.chip(114,504,'🏥 Эмнэлэг',(t-te)/0.4,BLU,36)+V.chip(520,504,'🏛️ Төрийн үйлчилгээ',(t-tr)/0.4,BLU,36);
  h+=V.txt(110,640,'БҮГД ТӨВД',(t-tb)/0.4,{col:RED,fs:150});
  return h;
},
c4b1(t,d,si){
  const t1=W(si,'нэг'),tv=W(si,'төв'),to=W(si,'орой'),tx=W(si,'хүүхдээ'),ta=W(si,'амралт');
  const CX=1400,CY=470,R=300,ev=t>to,calm=eo((t-ta)/0.8);
  let h=HEAD(t,110,170,[['Өглөө бүр хэдэн зуун мянган хүн','lt',48,'',0],['НЭГ ЗҮГ РҮҮ','bd',120,`color:${RED}`,t1]]);
  let s=`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><circle cx="${CX}" cy="${CY}" r="104" fill="rgba(255,31,31,.16)" stroke="${RED}" stroke-width="4" style="filter:drop-shadow(0 0 26px rgba(255,31,31,.55))"/>`;
  for(let i=0;i<12;i++){const a=i*Math.PI/6+0.26,ca=Math.cos(a),sa=Math.sin(a)*.84;
    s+=`<line x1="${CX+ca*122}" y1="${CY+sa*122}" x2="${CX+ca*(R-56)}" y2="${CY+sa*(R-56)}" stroke="rgba(255,255,255,.10)" stroke-width="3"/>`;
    for(let j=0;j<3;j++){let p=(t*0.34+j/3+i*.137)%1;const rr=ev?lerp(128,R-62,p):lerp(R-62,128,p);
      s+=`<circle cx="${(CX+ca*rr).toFixed(1)}" cy="${(CY+sa*rr).toFixed(1)}" r="8" fill="${ev?'#8FB8FF':GOLD}" opacity="${(Math.min(1,p*8,(1-p)*8)*lerp(.95,j==0?.5:0,calm)).toFixed(2)}"/>`;}}
  s+='</svg>';h+=s;
  for(let i=0;i<12;i++){const a=i*Math.PI/6+0.26;h+=GER(CX+Math.cos(a)*R-38,CY+Math.sin(a)*.84*R-28,76,(t-0.2-i*0.05)/0.4);}
  h+=V.emo(CX-52,CY-74,104,'🏙️',(t-0.2)/0.4,{bob:0})+`<div class="a bd" style="left:${CX-100}px;top:${CY+36}px;width:200px;text-align:center;font-size:32px">ТӨВ</div>`;
  h+=V.chip(114,400,'🌅 Өглөө — бүгд төв рүү',(t-tv)/0.4,GOLD,36);
  h+=V.chip(114,492,'🌙 Орой — бүгд буцна',(t-to)/0.4,BLU,36);
  h+=V.chip(114,584,'🎒 Хүүхдээ төвийн сургуульд машинаар хүргэнэ',(t-tx)/0.4,RED,33);
  h+=V.chip(114,708,'🏖️ Сургуулийн амралт эхлэхэд зам суларна',(t-ta)/0.4,GREEN,36);
  return h;
},

// ---------------- 5. Why the bus does not save us ----------------
c5b0(t,d,si){
  const t1=W(si,'ерэн'),t2=W(si,'есөн'),tg=W(si,'гэвч'),n=[W(si,'удаан'),W(si,'авдаг'),W(si,'нэмэгдэхээр'),W(si,'улам')],tc=W(si,'тойрог');
  const X1=1140,X2=1610,Y1=330,Y2=700;
  let h=HEAD(t,110,170,[['Нийтийн тээвэр яагаад аврахгүй байна вэ?','lt',44,'',0],['АВТОБУС','bd',120,'',0.3]]);
  h+=V.stat(110,380,(t-t1)/0.5,{meta:'Чиглэл',v:'98',col:BLU,fs:150});
  h+=V.stat(440,380,(t-t2)/0.5,{meta:'Автобус',v:'900+',col:BLU,fs:150});
  h+=V.chip(114,664,'🚌 Машинтай нэг эгнээнд, нэг түгжрэлд',(t-tg)/0.4,RED,34);
  h+=ARR(X1+210,Y1,X2-210,Y1,(t-n[1]+0.5)/0.5,GOLD)+ARR(X2,Y1+52,X2,Y2-52,(t-n[2]+0.5)/0.5,GOLD)+ARR(X2-210,Y2,X1+210,Y2,(t-n[3]+0.5)/0.5,GOLD)+ARR(X1,Y2-52,X1,Y1+52,(t-tc+0.2)/0.6,RED);
  h+=NODE(X1,Y1,'🐢 Автобус удаан',(t-n[0])/0.4,GOLD,34)+NODE(X2,Y1,'🚗 Хүмүүс машин авна',(t-n[1])/0.4,GOLD,34);
  h+=NODE(X2,Y2,'🚦 Машин нэмэгдэнэ',(t-n[2])/0.4,GOLD,34)+NODE(X1,Y2,'🐌 Автобус улам удаан',(t-n[3])/0.4,RED,34);
  h+=`<div class="a bd" style="left:${(X1+X2)/2-200}px;top:${(Y1+Y2)/2-44}px;width:400px;text-align:center;font-size:76px;line-height:1;${ap((t-tc)/0.4)}"><span style="${V.grad(RED)}">ТОЙРОГ</span></div>`;
  return h;
},

// ---------------- 6. Is a wider road the answer? ----------------
c6b0(t,d,si){
  const th=W(si,'хьюстон'),tk=W(si,'кэти'),t3=W(si,'гурван'),t26=W(si,'хорин'),tw=W(si,'дэлхийн'),tg=W(si,'гэтэл'),t30=W(si,'гучин'),t55=W(si,'тавин');
  const n=Math.round(lerp(8,26,eo((t-t26)/1.6))),LH=9.4;
  let h=HEAD(t,110,170,[['Шийдэл нь зам өргөтгөх үү?','lt',52,'',0],['ХЬЮСТОН','bd',130,'',th]]);
  h+=V.emo(836,226,116,'🇺🇸',(t-th)/0.4,{bob:0});
  h+=SRC(116,388,'АНУ · Кэти хурдны зам (Katy Freeway)',(t-tk)/0.4,24);
  h+=V.stat(110,440,(t-t3)/0.5,{meta:'Өргөтгөлийн зардал',v:'≈$3',unit:'тэрбум',col:GOLD,fs:130});
  // the lanes
  h+=`<div class="a" style="left:1010px;top:${330-n*LH/2}px;width:790px;height:${n*LH}px;border-radius:10px;overflow:hidden;background:repeating-linear-gradient(180deg,rgba(255,255,255,.34) 0 ${LH-2.4}px,transparent ${LH-2.4}px ${LH}px);box-shadow:0 0 50px rgba(255,210,26,.18);${ap((t-tk)/0.5)}"></div>`;
  h+=V.txt(1010,478,'26 ЭГНЭЭ',(t-t26)/0.4,{col:GOLD,fs:104});
  h+=SRC(1016,596,'Дэлхийн хамгийн өргөн замуудын нэг',(t-tw)/0.4,24);
  h+=V.card(110,656,1700,180,(t-tg)/0.45,`<div class="bd" style="position:absolute;left:44px;top:32px;font-size:40px;white-space:nowrap">Гэтэл гуравхан жилийн дотор</div><div class="meta" style="position:absolute;left:46px;top:94px;font-size:21px;line-height:1.6;white-space:nowrap">Оргил цагийн зорчих хугацаа · 2011 → 2014<br>Эх сурвалж · City Observatory</div>
    <div style="position:absolute;left:1010px;top:26px;${ap((t-t30)/0.4)}"><div class="meta" style="font-size:22px">Өглөө</div><div class="bd" style="font-size:104px;line-height:1;margin-top:6px;${V.grad(RED)}">+30%</div></div>
    <div style="position:absolute;left:1370px;top:26px;${ap((t-t55)/0.4)}"><div class="meta" style="font-size:22px">Орой</div><div class="bd" style="font-size:104px;line-height:1;margin-top:6px;${V.grad(RED)}">+55%</div></div>`,34,`box-shadow:0 0 44px ${RED}33,inset 0 0 0 2px ${RED}77`);
  return h;
},
c6b1(t,d,si){
  const to=W(si,'өдөөгдсөн'),c=[W(si,'зам'),W(si,'амар'),W(si,'унаж')],ts=W(si,'судалсан'),tx=W(si,'төдий'),tb=W(si,'бүсээ');
  const FL=[['🛣️','Зам өргөснө',c[0]],['😌','Машинаар явахад амар',c[1]],['🚗','Шинэ жолооч нэмэгдэнэ',c[2]],['🚦','Дахин түгжирнэ',c[2]+1.3]];
  let h=HEAD(t,110,160,[['Эдийн засагчид үүнийг','lt',48,'',0],['ӨДӨӨГДСӨН ЭРЭЛТ','bd',118,`color:${GOLD}`,to],['гэж нэрлэдэг','lt',44,'',to+0.3]]);
  FL.forEach(([e,l,at],i)=>{h+=V.card(110+i*432,428,392,196,(t-at)/0.45,`<div style="position:absolute;left:28px;top:50%;transform:translateY(-50%);font-size:100px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:146px;right:22px;top:50%;transform:translateY(-50%);font-size:35px;line-height:1.14;white-space:normal">${l}</div>`,30,i==3?`box-shadow:0 0 44px ${RED}44,inset 0 0 0 2px ${RED}99`:'');
    if(i<3)h+=`<div class="a bd" style="left:${110+i*432+396}px;top:498px;width:32px;text-align:center;font-size:40px;line-height:1;${ap((t-FL[i+1][2]+0.2)/0.3)}">→</div>`;});
  h+=V.card(110,670,830,166,(t-ts)/0.45,`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:21px;white-space:nowrap">АНУ-ын хотууд · Duranton & Turner · 2011</div><div class="bd" style="position:absolute;left:40px;top:78px;font-size:41px;white-space:nowrap"><span style="${V.grad(BLU)}">Зам +10%</span><span style="${ap((t-tx)/0.4)};display:inline-block">&nbsp;→ <span style="${V.grad(RED)}">Хөдөлгөөн ≈ +10%</span></span></div>`);
  h+=V.card(980,670,830,166,(t-tb)/0.45,`<div class="lt" style="position:absolute;left:40px;top:22px;font-size:27px;white-space:nowrap">Замаар түгжрэлийг дийлэх нь —</div><div class="bd" style="position:absolute;left:40px;top:62px;font-size:34px;line-height:1.2;white-space:nowrap;${V.grad(GOLD)}">бүсээ сулруулж таргалалтыг<br>эмчлэхтэй адил</div>`);
  return h;
},

// ---------------- 7. The number-plate rule ----------------
c7b0(t,d,si){
  const td=W(si,'дугаарынх'),tl=W(si,'сүүлийн'),tw=W(si,'долоо'),te=W(si,'эхэндээ'),tg=W(si,'гэвч'),tx=W(si,'хязгаарлалт');
  const DAYS=[['Даваа','1 · 6'],['Мягмар','2 · 7'],['Лхагва','3 · 8'],['Пүрэв','4 · 9'],['Баасан','5 · 0']],ring=eo((t-tl)/0.5);
  let h=HEAD(t,110,170,[['2012 оноос','lt',52,'',0],['ДУГААРЫН','bd',112,'',0.3],['ХЯЗГААРЛАЛТ','bd',112,`color:${GOLD}`,0.6]]);
  h+=`<div class="a" style="left:1080px;top:178px;width:650px;height:196px;border-radius:26px;background:linear-gradient(180deg,#fbfbfb,#d9d9de);box-shadow:inset 0 0 0 9px #16161a,0 24px 60px rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;gap:30px;color:#111;font-weight:800;font-size:108px;white-space:nowrap;${ap((t-td)/0.45)}"><span style="white-space:nowrap">12-3<span style="position:relative;margin-left:16px;color:${ring>.5?'#D40000':'#111'}">4<i style="position:absolute;left:-13px;right:-13px;top:6px;bottom:2px;border-radius:50%;box-shadow:0 0 0 7px #D40000;opacity:${ring};transform:scale(${lerp(1.5,1,ring)})"></i></span></span><span>УБА</span></div>`;
  DAYS.forEach(([dn,dg],i)=>{const hot=i==3,k=(t-tw-i*0.12)/0.4;
    h+=V.card(1010+i*160,440,146,150,k,`<div class="lt" style="position:absolute;left:0;right:0;top:22px;text-align:center;font-size:27px">${dn}</div><div class="bd" style="position:absolute;left:0;right:0;top:66px;text-align:center;font-size:46px;white-space:nowrap;${hot?V.grad(RED):''}">${dg}</div>`,24,hot?`box-shadow:0 0 40px ${RED}55,inset 0 0 0 2.5px ${RED}`:'');});
  h+=SRC(1014,616,'Сүүлийн оронгоор · 7 хоногт нэг өдөр',(t-tw-0.6)/0.4,23);
  h+=V.chip(114,548,'✅ Эхэндээ зам мэдэгдэхүйц суларсан',(t-te)/0.4,GREEN,34);
  h+=V.chip(114,640,'📈 Хүн, машин өссөөр → үр нөлөө арилсан',(t-tg)/0.4,RED,34);
  h+=V.card(110,734,1700,104,(t-tx)/0.45,`<div class="bd" style="position:absolute;left:44px;top:50%;transform:translateY(-50%);font-size:44px;white-space:nowrap">Машины <span style="${V.grad(RED)}">тоог</span> биш — зөвхөн <span style="${V.grad(GOLD)}">гарах өдрийг</span> л өөрчилдөг</div>`,30);
  return h;
},

// ---------------- 8. What actually helps ----------------
c8b0(t,d,si){
  const tn=W(si,'нэгдүгээрт'),tp=W(si,'төлбөр'),tsg=W(si,'сингапур'),tst=W(si,'стокгольм'),t20=W(si,'хорь'),tv=W(si,'санал');
  let h=METHOD(t,1,'ТҮГЖРЭЛИЙН','ТӨЛБӨР',GREEN,tn,104);
  h+=V.chip(114,560,'🌍 Дэлхийн хотуудад юу тус болсон бэ?',(t-0.3)/0.4,GOLD,34);
  h+=V.chip(114,660,'🪙 Төв рүү машинаар орвол төлбөр төлнө',(t-tp-0.6)/0.4,GREEN,34);
  h+=V.card(1000,170,810,230,(t-tsg)/0.45,`<div style="position:absolute;left:38px;top:50%;transform:translateY(-50%);font-size:120px;line-height:1">🇸🇬</div><div class="bd" style="position:absolute;left:236px;top:42px;font-size:50px;white-space:nowrap">Сингапур · 1975</div><div class="lt" style="position:absolute;left:238px;top:112px;white-space:nowrap;font-size:31px;line-height:1.22;opacity:.92">Төв рүү орох машинаас төлбөр<br>авч эхэлсэн анхны хот</div>`);
  h+=V.card(1000,430,810,400,(t-tst)/0.45,`<div style="position:absolute;left:38px;top:34px;font-size:120px;line-height:1">🇸🇪</div><div class="bd" style="position:absolute;left:236px;top:66px;font-size:50px;white-space:nowrap">Стокгольм · 2006</div>
    <div style="position:absolute;left:40px;top:168px;display:flex;align-items:center;gap:28px;${ap((t-t20)/0.4)}"><div class="bd" style="font-size:122px;line-height:1;white-space:nowrap;${V.grad(GREEN)}">−20%</div><div class="lt" style="font-size:27px;line-height:1.25;opacity:.92;white-space:nowrap">хамгийн ачаалалтай<br>замуудын хөдөлгөөн</div></div>
    <div class="bd" style="position:absolute;left:40px;bottom:32px;font-size:31px;white-space:nowrap;${ap((t-tv)/0.4)}">🗳️ Санал хураалтаар байнгын болгосон</div>`,34,`box-shadow:0 0 44px ${GREEN}33,inset 0 0 0 2px ${GREEN}77`);
  return h;
},
c8b1(t,d,si){
  const tx=W(si,'хоёрдугаарт'),tl=W(si,'толгойтоос'),tk=W(si,'арван'),tb=W(si,'арван',1),ty=W(si,'гучин'),tm=W(si,'тусдаа'),to=W(si,'олон');
  const LX=150,LW=1620,LY=668,lk=eo((t-tl)/1.8),tr=t-ty;
  let h=METHOD(t,2,'ХҮНИЙГ','ЗӨӨХ',BLU,0.2);
  h+=V.stat(1000,180,(t-tk)/0.5,{meta:'Урт',v:'19+',unit:'км',col:BLU,fs:130});
  h+=V.stat(1420,180,(t-tb)/0.5,{meta:'Буудал',v:'15',col:BLU,fs:130});
  h+=V.stat(1000,384,(t-ty)/0.5,{meta:'Ашиглалтад орох төлөвлөгөө',v:'2030',unit:'он',col:GOLD,fs:130});
  let s=`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><line x1="${LX}" y1="${LY}" x2="${LX+LW}" y2="${LY}" stroke="rgba(255,255,255,.10)" stroke-width="12" stroke-linecap="round"/><line x1="${LX}" y1="${LY}" x2="${LX+LW*lk}" y2="${LY}" stroke="${BLU}" stroke-width="12" stroke-linecap="round" style="filter:drop-shadow(0 0 14px ${BLU})"/>`;
  for(let i=0;i<15;i++){const k=eo((lk-i/14)*14+0.6),x=LX+LW*i/14;s+=`<circle cx="${x}" cy="${LY}" r="${15*k}" fill="#0b0b10" stroke="#fff" stroke-width="5" opacity="${k}"/>`;}
  s+='</svg>';h+=s;
  h+=`<div class="a bd" style="left:${LX-30}px;top:${LY-70}px;font-size:28px;${ap((t-tl)/0.4)}">ТОЛГОЙТ</div><div class="a bd" style="right:${1920-LX-LW-30}px;top:${LY-70}px;font-size:28px;${ap((t-tl-1.2)/0.4)}">АМГАЛАН</div>`;
  const px=lerp(LX+60,LX+LW-150,.5-.5*Math.cos(clamp(tr,0,99)*0.55));
  h+=V.emo(px,LY-96,84,'🚇',(tr+0.1)/0.4,{bob:0});
  h+=V.chip(114,744,'🚇 Замаас тусдаа — түгжрэлд зогсохгүй',(t-tm)/0.4,GREEN,34);
  h+=V.chip(936,744,'👥 Нэг удаад олон зуун хүн зөөнө',(t-to)/0.4,BLU,34);
  return h;
},
c8b2(t,d,si){
  const t84=W(si,'наян'),th=W(si,'хүүхэд'),tm=W(si,'мөн'),t4=W(si,'дөрвөн',1);
  let h=METHOD(t,3,'ХОЛ ЯВАХГҮЙ','БОЛГОХ',GOLD,0.2);
  h+=V.chip(114,560,'🏠 Гэрийн дэргэд сайн сургууль',(t-th)/0.4,GOLD,34);
  h+=V.chip(114,654,'🚗 Өглөөний олон мянган машин алга болно',(t-th-2.6)/0.4,GREEN,34);
  h+=V.card(1000,170,810,300,(t-t84)/0.45,`<div style="position:absolute;left:38px;top:50%;transform:translateY(-50%);font-size:150px;line-height:1">🏫</div><div class="bd" style="position:absolute;left:230px;top:44px;font-size:150px;line-height:1;white-space:nowrap;${V.grad(GREEN)}">+84</div><div class="lt" style="position:absolute;left:236px;top:204px;font-size:36px;white-space:nowrap">сургууль · 2030 он хүртэл</div>`,34,`box-shadow:0 0 44px ${GREEN}33,inset 0 0 0 2px ${GREEN}77`);
  h+=V.card(1000,510,810,300,(t-tm)/0.45,`<div style="position:absolute;left:38px;top:50%;transform:translateY(-50%);font-size:150px;line-height:1">🏘️</div><div class="bd" style="position:absolute;left:230px;top:56px;font-size:112px;line-height:1;white-space:nowrap;${V.grad(BLU)};${ap((t-t4)/0.4)}">400 000+</div><div class="lt" style="position:absolute;left:236px;top:186px;font-size:36px;white-space:nowrap">хүн · дагуул хотуудад</div><div class="meta" style="position:absolute;left:238px;bottom:30px;font-size:22px;white-space:nowrap">Төлөвлөгөө · 2040 он гэхэд</div>`);
  return h;
},

// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const tj=W(si,'жолооч'),c=[W(si,'гурав'),W(si,'машин'),W(si,'нарийн'),W(si,'төвдөө')],tn=W(si,'шинэ'),ts=W(si,'шийдэл'),tx=W(si,'хүнийг'),th=W(si,'хүмүүсийг');
  const p2=eo((t-ts+0.35)/0.4),st=eo((t-tx+0.2)/0.4);
  let h=HEAD(t,110,160,[['Улаанбаатар яагаад ийм түгжрэлтэй болсон бэ?','lt',54,'',0]]);
  let a=V.chip(114,254,'✗ Жолооч нар муудаа биш',(t-tj)/0.4,RED,38);
  a+=[['1',`<div style="position:relative;width:176px;height:112px">${V.people(t,0,10,3,1,50,13,()=>'#FF5A4A',c[0]+0.1,0.14)}</div>`,'3 дахин','олон хүн',RED],['2','🚗','2 дахин','олон машин',GOLD],['3','⛰️','Нарийн','хөндийд сунасан',BLU],['4','🎯','Бүгд','төвдөө бөөгнөрсөн',VIO]]
    .map(([n,e,l,s,col],i)=>V.card(110+i*432,360,410,330,(t-c[i])/0.45,`<div class="bd" style="position:absolute;left:30px;top:22px;font-size:60px;${V.grad(col)}">${n}</div><div style="position:absolute;right:28px;top:28px;font-size:120px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:30px;right:20px;top:176px;font-size:56px;line-height:1.1;white-space:nowrap">${l}</div><div class="lt" style="position:absolute;left:30px;right:20px;bottom:32px;font-size:31px;line-height:1.2;opacity:.88;white-space:nowrap">${s}</div>`,34,`box-shadow:0 0 44px ${col}33,inset 0 0 0 2px ${col}88`)).join('');
  a+=V.chip(114,740,'🛣️ Шинэ зам дангаараа үүнийг шийдэхгүй',(t-tn)/0.4,RED,38);
  let b=V.txt(110,290,'МАШИНЫГ БИШ',(t-ts)/0.4,{fs:120})+`<div class="a" style="left:96px;top:346px;width:${900*st}px;height:11px;border-radius:6px;background:${RED};box-shadow:0 0 22px ${RED}"></div>`;
  b+=V.txt(110,440,'ХҮНИЙГ ЗӨӨ',(t-tx)/0.4,{col:GREEN,fs:180});
  b+=V.chip(114,690,'📍 Хүмүүсийг хол явах шаардлагагүй болго',(t-th)/0.4,GOLD,42);
  b+=V.emo(1290,250,250,'🚇',(t-tx)/0.5,{glow:'rgba(60,210,110,.22)'})+V.emo(1560,330,210,'🏫',(t-th)/0.5,{glow:'rgba(255,210,60,.2)'});
  return h+FADE(1-p2,a)+FADE(p2,b);
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чи өдөрт хэдэн цаг түгжирдэг вэ? 💬',tq:0,next:['Монголын','газар доорх баялаг',' хэр их вэ?']});},
});
SC.c0b2.sting=true;SC.c9b1.nocap=false;
SC.c1b0.mood=SC.c1b1.mood='#C00000';SC.c1b0.moodOp=SC.c1b1.moodOp=.14;
SC.c2b0.mood=SC.c2b1.mood='#B8860B';SC.c2b0.moodOp=SC.c2b1.moodOp=.14;
SC.c3b0.mood=SC.c3b1.mood='#1E5BFF';SC.c3b0.moodOp=SC.c3b1.moodOp=.14;
SC.c4b0.mood=SC.c4b1.mood='#7B4DFF';SC.c4b0.moodOp=SC.c4b1.moodOp=.12;
SC.c5b0.mood='#1E5BFF';SC.c5b0.moodOp=.12;
SC.c6b0.mood=SC.c6b1.mood='#C00000';SC.c6b0.moodOp=SC.c6b1.moodOp=.18;
SC.c7b0.mood='#B8860B';SC.c7b0.moodOp=.14;
SC.c8b0.mood=SC.c8b1.mood=SC.c8b2.mood='#1f9a50';SC.c8b0.moodOp=SC.c8b1.moodOp=SC.c8b2.moodOp=.1;
