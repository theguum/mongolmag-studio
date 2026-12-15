// L005 — Монголчууд яагаад цөөхүүлээ вэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A',UK='826',FR='250',DE='276';
const POP=[[1918,0.65],[1935,0.74],[1956,0.85],[1969,1.2],[1979,1.6],[1990,2.15],[2000,2.4],[2010,2.65],[2020,3.3],[2024,3.5]];
// rolling-steppe panel (kz 0..1 turns it wintry)
const STEPPE=(x,y,w,h,k,kz=0)=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:36px;overflow:hidden;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.14);${ap(k)}">
  <div class="a" style="inset:0;background:linear-gradient(180deg,rgba(${lerp(120,120,kz)},${lerp(190,190,kz)},255,${lerp(.10,.16,kz)}),rgba(${lerp(60,110,kz)},${lerp(190,180,kz)},${lerp(100,255,kz)},${lerp(.24,.30,kz)}))"></div>
  <svg class="a" style="left:0;top:0" width="${w}" height="${h}" viewBox="0 0 1000 ${h}" preserveAspectRatio="none"><path d="M0 ${h*.44} C170 ${h*.2} 300 ${h*.56} 470 ${h*.36} S800 ${h*.18} 1000 ${h*.42} V${h} H0Z" fill="rgba(${lerp(80,215,kz)},${lerp(200,230,kz)},${lerp(110,255,kz)},.15)"/><path d="M0 ${h*.7} C200 ${h*.52} 400 ${h*.8} 600 ${h*.62} S880 ${h*.55} 1000 ${h*.72} V${h} H0Z" fill="rgba(${lerp(80,225,kz)},${lerp(205,238,kz)},${lerp(110,255,kz)},.18)"/></svg></div>`;

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tg=W(si,'гэтэл'),tm=W(si,'монголд'),tr=W(si,'ердөө');
  const v={type:'merc',box:[[-12,33],[125,62]],rect:[40,340,1840,590]};
  let h=MAP(v,{[UK]:{fill:BLU,op:eo((t-0.3)/0.6),glow:18,stroke:'#fff',sw:1.2},[FR]:{fill:BLU,op:eo((t-0.6)/0.6),glow:18,stroke:'#fff',sw:1.2},[DE]:{fill:BLU,op:eo((t-0.9)/0.6),glow:18,stroke:'#fff',sw:1.2},[MN]:{fill:RED,op:eo((t-tm)/0.6),glow:30,stroke:'#fff',sw:2}},
    (P)=>LBL(P,[-10.5,38.4],'3 УЛС · ~220 САЯ',0,0,46,'#9FD4FF',eo((t-2.4)/0.5),'start',800)+LBL(P,[103,52.4],'МОНГОЛ · 3.5 САЯ',0,0,54,'#fff',eo((t-tr)/0.5),'middle',800),50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,110,180,[['Их Британи + Франц + Герман','lt',56,'',0.1],[t<tg?'≈ 220 САЯ ХҮН':'МОНГОЛ НЬ ТЭДНЭЭС ТОМ','bd',106,t<tg?`color:${BLU}`:`color:${RED}`,t<tg?0.5:tg]]);
  return h;
},
c0b1(t,d,si){
  const th=W(si,'хоёрхон'),ts=W(si,'хамгийн'),tq=W(si,'монголчууд'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  let h=HEAD(t,110,186,[['1 км² газарт','lt',64,'',0]]);
  h+=V.txt(104,262,'2',(t-th)/0.5,{col:RED,fs:420})+`<div class="a lt" style="left:400px;top:548px;font-size:84px;${ap((t-th-0.3)/0.5)}">хүн</div>`;
  // the (almost) empty square kilometre
  const bx=1130,by=186,bs=690;
  h+=`<div class="lg a" style="left:${bx}px;top:${by}px;width:${bs}px;height:${bs}px;border-radius:30px;overflow:hidden;${ap((t-0.2)/0.5)}">
     <div class="a" style="inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,.07) 1.5px,transparent 1.5px);background-size:${bs/10}px ${bs/10}px"></div>
     <div class="meta" style="position:absolute;left:32px;top:26px;font-size:28px">1 км × 1 км</div></div>`;
  h+=V.people(t,bx+236,by+400,1,1,58,0,()=>'#fff',th)+V.people(t,bx+446,by+196,1,1,58,0,()=>'#fff',th+0.2);
  const out=tl?1-eo((t-tl+0.5)/0.3):1;
  if(out>0.01){h+=`<div class="a" style="inset:0;opacity:${out}">`;
    if(ts)h+=V.chip(114,712,'Дэлхийн хамгийн сийрэг хүн амтай улс',(t-ts)/0.5,RED,34);
    if(tq)h+=V.chip(114,800,'Яагаад?',(t-tq)/0.5,GOLD,34);
    h+='</div>';}
  if(tl)h+=V.likesub(t,tl,tsb,114,740,44);
  return h;
},
c0b2(t,d){return STING(t,d);},

// ---------------- 1. Harsh nature ----------------
c1b0(t,d,si){
  const tw=W(si,'өвөл'),th=W(si,'хур'),tf=W(si,'тариа');
  const k=eo((t-tw)/1.2),temp=Math.round(lerp(0,-40,k));
  let h=V.snow(t,64,eo((t-tw+0.4)/1.6)*.85);
  h+=HEAD(t,110,186,[['Далайгаас алс, өндөрлөг дээр','lt',50,'',0],['ХАТУУ','bd',156,'',0.3],['БАЙГАЛЬ','bd',156,`color:${RED}`,0.6]]);
  // thermometer
  h+=`<div class="a" style="left:1080px;top:196px;width:124px;height:660px;${ap((t-0.3)/0.5)}">
    <div class="lg" style="position:absolute;inset:0;border-radius:62px"></div>
    ${[0,1,2,3,4,5,6,7,8].map(i=>`<div style="position:absolute;right:20px;width:${i%2?16:28}px;top:${78+i*60}px;height:3px;border-radius:2px;background:rgba(255,255,255,.5)"></div>`).join('')}
    <div style="position:absolute;left:30px;width:42px;bottom:28px;height:${lerp(470,96,k)}px;border-radius:21px;background:linear-gradient(180deg,#B8E4FF,${BLU});box-shadow:0 0 44px ${BLU}"></div></div>`;
  h+=V.txt(1262,520,`${temp}°`.replace('-','−'),(t-tw)/0.4,{col:BLU,fs:230});
  if(th)h+=V.card(1262,206,558,200,(t-th)/0.4,`<div style="position:absolute;left:34px;top:42px;font-size:116px;line-height:1">🌧️</div><div class="bd" style="position:absolute;left:182px;top:50px;font-size:46px;white-space:nowrap">Хур тунадас</div><div class="lt" style="position:absolute;left:184px;top:112px;font-size:40px;color:#FF5A45">маш бага</div>`);
  if(tf)h+=V.chip(114,716,'🌾 Тариалан эрхлэхэд хэцүү',(t-tf)/0.5,GOLD,36);
  return h;
},
c1b1(t,d,si){
  const tn=W(si,'нүүдлийн'),tz=W(si,'зуд'),tc=W(si,'чингис');
  const kz=t>tz?eo((t-tz)/1.5):0,zo=1-eo((t-tc+0.3)/0.4);
  let h=HEAD(t,110,186,[['Өвөг дээдэс маань','lt',56,'',0],['НҮҮДЭЛЧИН','bd',140,'',0.3]]);
  h+=STEPPE(60,566,1800,330,(t-0.2)/0.6,kz);
  h+=V.emo(140,600,190,'🛖',(t-0.4)/0.4,{bob:0});
  for(let i=0;i<13;i++){const x=390+i*108+Math.sin(i*3)*22,y=640+Math.cos(i*1.7)*46+(i%2)*34,dead=i%3!=0&&kz>0.3+i*0.03,big=i%4==0;
    h+=V.emo(x,y-(big?16:0),big?112:88,big?'🐎':'🐑',(t-0.6-i*0.07)/0.3,{bob:dead?0:3,sp:1.4+i*.11,extra:dead?'opacity:.2;filter:grayscale(1) brightness(.8)':''});}
  if(tn)h+=V.chip(114,452,'Нэг айл = асар их бэлчээр',(t-tn)/0.5,GREEN,34);
  if(tz&&zo>0.01){h+=`<div class="a" style="inset:0;opacity:${zo}">`+V.snow(t,54,kz*.9)+V.emo(1600,176,180,'❄️',(t-tz)/0.4,{glow:'rgba(120,200,255,.35)'})+V.chip(1180,396,'ЗУД · мал олноороо хорогдоно',(t-tz-0.2)/0.4,BLU,34)+'</div>';}
  if(tc)h+=V.card(1070,176,750,280,(t-tc)/0.5,`<div class="meta" style="position:absolute;left:38px;top:30px;font-size:25px">Чингис хааны үед · тооцоолол</div><div style="position:absolute;left:38px;top:88px;display:flow-root"><div class="bd" style="font-size:144px;line-height:1;white-space:nowrap;${V.grad(RED)}">~1 сая</div></div><div class="lt" style="position:absolute;right:38px;bottom:44px;font-size:36px;line-height:1.1;text-align:right">Монгол<br>хүн</div>`,34,'background:rgba(12,9,9,.86)');
  return h;
},
// ---------------- 2. Monks ----------------
c2b0(t,d,si){
  const tb=W(si,'буддын'),ta=W(si,'айлууд'),tz=W(si,'зуун'),tg=W(si,'гуравны');
  let h=HEAD(t,110,186,[['Манж Чин гүрний үе','lt',56,'',0],['ЛАМ','bd',164,`color:${RED}`,tb||0.5],['НАР','bd',164,'',(tb||0.5)+0.3]]);
  h+=V.emo(1570,150,250,'🛕',(t-tb)/0.5,{glow:'rgba(255,180,40,.26)'});
  const hl=t>tg;
  h+=V.people(t,880,448,15,3,48,14,i=>hl&&i%3==0?RED:'rgba(255,255,255,.8)',ta||1);
  if(tz)h+=V.card(110,606,720,258,(t-tz)/0.5,`<div class="meta" style="position:absolute;left:38px;top:30px;font-size:25px">Хорьдугаар зууны эхэн</div><div class="bd" style="position:absolute;left:36px;top:78px;font-size:128px;line-height:1;white-space:nowrap">~${V.num(100000*eo((t-tz)/1.2))}</div><div class="lt" style="position:absolute;left:42px;bottom:22px;font-size:36px">лам</div>`);
  if(tg)h+=V.chip(880,790,'Эрэгтэйчүүдийн ~1/3 нь лам',(t-tg)/0.4,RED,36);
  return h;
},
c2b1(t,d,si){
  const tb=W(si,'болдоггүй'),tm=W(si,'мянга'),te=W(si,'энэ');
  let h=HEAD(t,110,186,[['Ихэнх лам','lt',56,'',0],['ГЭР БҮЛ БОЛДОГГҮЙ','bd',120,'',tb||0.4]]);
  // "no family": family emoji struck through
  const kx=eo((t-(tb||0.4)-0.35)/0.45);
  h+=V.emo(1520,170,236,'💍',(t-(tb||0.4))/0.4,{bob:0,extra:`filter:grayscale(${kx*.75}) brightness(${1-kx*.25})`})+`<div class="a" style="left:1500px;top:284px;width:${276*kx}px;height:13px;border-radius:7px;background:linear-gradient(90deg,#FF5A45,${RED});box-shadow:0 0 26px ${RED};transform-origin:138px 50%;transform:translateX(0) rotate(-32deg);transform-origin:0 50%;margin-left:${22}px;margin-top:${74}px"></div>`;
  if(tm){h+=`<div class="meta a" style="left:114px;top:456px;font-size:28px;${ap((t-tm)/0.5)}">1918 оны тооллого</div>`;
    h+=V.bars(t,110,516,1710,[['Монгол · 1918',647500,k=>V.num(647500*k),RED,tm+0.3],['Улаанбаатар · одоо',1680000,k=>V.num(1680000*k),'#8f8f99',te||tm+6]],1680000,{lw:400,rh:150,vw:330,lf:40,vf:58,wrap:1});}
  if(te)h+=V.chip(114,824,'Өнөөгийн Улаанбаатарын хагасаас ч бага',(t-te-0.6)/0.5,GOLD,34);
  return h;
},
// ---------------- 3. Disease & purges ----------------
c3b0(t,d,si){
  const tt=W(si,'тэмбүү'),th=W(si,'хорьдугаар'),tn=W(si,'нялх');
  let h=HEAD(t,110,186,[['Эмнэлэг бараг байгаагүй','lt',56,'',0],['ӨВЧИН','bd',176,`color:${RED}`,0.4]]);
  for(let i=0;i<7;i++)h+=V.emo(1050+(i%4)*192+(i>3?96:0),170+Math.floor(i/4)*186,156,'🦠',(t-tt-i*0.1)/0.4,{bob:10,sp:1.5+i*.17,glow:'rgba(255,45,40,.2)'});
  if(th){h+=V.people(t,114,512,10,2,56,22,i=>i%2==0?RED:'rgba(255,255,255,.78)',th);h+=V.chip(114,790,'~Тал хувь нь тэмбүүтэй (тооцоо)',(t-th-0.5)/0.4,RED,34);}
  if(tn)h+=V.card(1010,606,810,256,(t-tn)/0.5,`<div style="position:absolute;left:36px;top:52px;font-size:152px;line-height:1">👶</div><div class="bd" style="position:absolute;left:222px;top:70px;font-size:50px;white-space:nowrap">Нялхсын эндэгдэл</div><div class="lt" style="position:absolute;left:224px;top:142px;font-size:42px;color:#FF5A45">маш өндөр</div>`);
  return h;
},
c3b1(t,d,si){
  const th=W(si,'хэлмэгдүүлэлт'),tx=W(si,'хорин'),tl=W(si,'лам');
  let h=HEAD(t,110,186,[['1937 – 1939','lt',72,'',0.2],['ИХ ХЭЛМЭГДҮҮЛЭЛТ','bd',138,`color:${RED}`,th||1]]);
  if(tx){const k=eo((t-tx)/1.4);h+=V.txt(106,476,`${V.num(20000*k)} – ${V.num(35000*k)}`,(t-tx)/0.4,{fs:196})+`<div class="a lt" style="left:116px;top:692px;font-size:58px;${ap((t-tx-0.6)/0.4)}">хүн цаазлагдсан</div>`;}
  if(tl)h+=V.chip(114,802,'Олонх нь лам нар',(t-tl)/0.4,RED,36);
  return h;
},
// ---------------- 4. Growth ----------------
c4b0(t,d,si){
  const tm=W(si,'эмнэлэг'),tn=W(si,'нялхсын');
  let h=HEAD(t,110,186,[['Хорьдугаар зууны дунд үе','lt',52,'',0],['ӨСӨЛТ','bd',156,`color:${GREEN}`,0.3]]);
  const yr=lerp(1918,1990,eio(clamp((t-1)/(d-2))));
  h+=V.graph(t,984,300,836,500,POP,yr,1918,2024,4,{unit:'сая',xl:[1918,1956,1990,2024]});
  if(tm)h+=V.chip(114,486,'🏥 Эмнэлэг · 💉 Вакцин',(t-tm)/0.4,GREEN,36);
  if(tn)h+=V.chip(114,584,'Нялхсын эндэгдэл ÷2',(t-tn)/0.4,GREEN,36);
  return h;
},
c4b1(t,d,si){
  const ta=W(si,'алдарт'),to=W(si,'өнөөдөр'),tt=W(si,'тав');
  let h=HEAD(t,110,186,[['Төр дэмжсэн','lt',52,'',0],['ОЛОН ХҮҮХЭД','bd',96,'',0.3]]);
  const yr=lerp(1990,2024,eio(clamp((t-to+0.5)/2.5)));
  h+=V.graph(t,984,300,836,500,POP,t<to-0.5?1990:yr,1918,2024,4,{unit:'сая',xl:[1918,1956,1990,2024]});
  if(ta)h+=V.card(110,410,660,216,(t-ta)/0.5,`<div style="position:absolute;left:30px;top:40px;font-size:136px;line-height:1">🎖️</div><div class="bd" style="position:absolute;left:192px;top:56px;font-size:54px;white-space:nowrap">«Алдарт эх»</div><div class="lt" style="position:absolute;left:194px;top:124px;font-size:38px">одон</div>`);
  if(tt)h+=V.txt(106,662,'×5',(t-tt)/0.4,{col:RED,fs:190})+`<div class="a lt" style="left:400px;top:744px;font-size:48px;line-height:1.1;${ap((t-tt-0.3)/0.4)}">зуу гаруй<br>жилд</div>`;
  return h;
},
// ---------------- 5. Mongols beyond the border ----------------
c5b0(t,d,si){
  const tx=W(si,'хятадын'),tz=W(si,'зургаан'),tb=W(si,'бараг');
  const v={type:'merc',box:[[73,19],[135,54]],rect:[900,170,960,740]};
  let h=MAP(v,{[MN]:{fill:RED,op:1,glow:28,stroke:'#fff',sw:2},[CN]:{fill:'#fff',op:t>tx?0.16:0.05,stroke:'rgba(255,255,255,.5)',sw:1}},(P)=>LBL(P,[103,47],'МОНГОЛ УЛС',0,0,32,'#fff',1,'middle',800)+LBL(P,[113.6,39.9],'ӨВӨР МОНГОЛ',0,0,28,GOLD,eo((t-tz)/0.5),'middle',800)+LBL(P,[101,32],'ХЯТАД',0,0,36,'#fff',eo((t-tx)/0.5),'middle',700),50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,110,186,[['Монголчууд зөвхөн','lt',56,'',0],['МОНГОЛ УЛСАД','bd',94,'',0.3],['БИШ','bd',94,`color:${RED}`,0.6]]);
  if(tx)h+=V.bars(t,110,548,820,[['Монгол Улс',3.5,k=>(3.5*k).toFixed(1)+' сая',RED,tx+0.2],['Хятадад',6.3,k=>(6.3*k).toFixed(1)+' сая',GOLD,tz||tx+2]],6.3,{lw:300,rh:136,vw:240,lf:38,vf:50});
  if(tb)h+=V.chip(114,826,'Бараг 2 дахин их · 2020 оны тооллого',(t-tb)/0.4,GOLD,32);
  return h;
},
c5b1(t,d,si){
  const to=W(si,'оросод'),tn=W(si,'арав');
  const v={type:'merc',box:[[38,18],[135,60]],rect:[700,150,1160,770]};
  let h=MAP(v,{[MN]:{fill:RED,op:1,glow:22,stroke:'#fff',sw:1.5},[CN]:{fill:'#fff',op:0.10,stroke:'rgba(255,255,255,.4)',sw:1},[RU]:{fill:'#fff',op:0.10,stroke:'rgba(255,255,255,.4)',sw:1}},
    (P)=>{const pu=r=>r*(1+.25*Math.sin(t*3));return PT(P,[109,52.5],pu(14),GOLD,22,eo((t-to)/0.4))+LBL(P,[109,52.5],'БУРИАД',22,-14,32,GOLD,eo((t-to)/0.4),'start',800)+PT(P,[45.5,46.5],pu(14),GOLD,22,eo((t-to-0.5)/0.4))+LBL(P,[45.5,46.5],'ХАЛИМАГ',22,-14,32,GOLD,eo((t-to-0.5)/0.4),'start',800)+PT(P,[112,42],pu(14),GOLD,22,eo((t-to-0.9)/0.4))+LBL(P,[112,42],'ӨВӨР МОНГОЛ',22,30,30,GOLD,eo((t-to-0.9)/0.4),'start',800)},50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,110,186,[['Түүх хилээр хуваасан','lt',56,'',0]]);
  if(tn)h+=V.stat(110,330,(t-tn)/0.5,{meta:'Дэлхий дээрх нийт Монголчууд',v:'~10',unit:'сая',col:RED,fs:280,ms:27});
  return h;
},
// ---------------- 6. Today ----------------
c6b0(t,d,si){
  const tx=W(si,'хоёроос'),tg=W(si,'гэвч'),ty=W(si,'хоёр');
  let h=HEAD(t,110,186,[['Нэг эмэгтэй дунджаар','lt',56,'',0],['2–3 ХҮҮХЭД','bd',140,'',tx||0.5]]);
  if(tx)h+=V.chip(114,456,'Дэлхийн дунджаас өндөр',(t-tx-0.5)/0.4,GREEN,36);
  if(tg){const yy=W(si,'хоёр',1)||ty;h+=`<div class="meta a" style="left:1100px;top:196px;font-size:28px;${ap((t-tg)/0.5)}">Төрсөн хүүхэд · жилээр</div>`;
    h+=V.vbars(t,1130,318,480,[['2024',59600,'~59 600','rgba(255,255,255,.55)',tg+0.2],['2025',56200,'~56 200',RED,yy]],62000,{bw:250,gap:110});
    h+=V.chip(114,554,'2025 онд −5.7%',(t-yy-0.6)/0.4,RED,36);}
  return h;
},
c6b1(t,d,si){
  const tu=W(si,'улаанбаатарт'),tn=W(si,'нөгөө');
  let h=V.blocks(t,90,386,850,500,8,0.3);
  h+=STEPPE(1010,386,820,500,(t-tn)/0.6)+V.emo(1350,690,130,'🛖',(t-tn-0.3)/0.4,{bob:0});
  h+=HEAD(t,110,180,[['Хүн амын тал орчим нь','lt',54,'',0],['НЭГ ХОТОД','bd',120,`color:${RED}`,tu||0.6]]);
  if(tu)h+=V.txt(300,590,'~50%',(t-tu)/0.4,{fs:170,extra:'filter:drop-shadow(0 0 26px #000) drop-shadow(0 0 10px #000)'});
  if(tn)h+=`<div class="a bd" style="left:1010px;width:820px;top:470px;text-align:center;font-size:76px;${ap((t-tn)/0.4)}">уудам тал</div>`;
  return h;
},
// ---------------- 7. Conclusion ----------------
c7b0(t,d,si){
  const th=W(si,'хатуу'),tn=W(si,'нүүдлийн'),tl=W(si,'лам'),to=W(si,'өвчин'),tx=W(si,'хэлмэгдүүлэлт'),tg=W(si,'гэвч');
  const A=1-eo((t-tg+0.2)/0.5);let h='';
  if(A>0.01){h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,110,186,[['Ганц шалтгаан биш','lt',64,'',0]]);
    [['🌨️','Хатуу байгаль',th],['🐎','Нүүдлийн амьдрал',tn],['🛕','Лам нар',tl],['🦠','Өвчин',to],['⚖️','Хэлмэгдүүлэлт',tx]].forEach(([e,l,at],i)=>h+=V.card(110+(i%3)*578,326+Math.floor(i/3)*276,560,246,(t-at)/0.4,`<div style="position:absolute;left:30px;top:60px;font-size:126px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:184px;top:0;bottom:0;right:20px;display:flex;align-items:center;font-size:39px;line-height:1.1">${l}</div>`));
    h+='</div>';}
  if(t>tg-0.2){const lt=t-tg;h+=HEAD(lt,110,186,[['Гэвч зуу гаруй жилийн дотор','lt',60,'',0]]);
    h+=V.txt(100,330,'×5',(lt-0.5)/0.5,{col:GREEN,fs:400});
    h+=V.graph(lt,960,296,840,500,POP,lerp(1918,2024,eio(clamp((lt-0.3)/1.6))),1918,2024,4,{unit:'сая',xl:[1918,1990,2024]});}
  return h;
},
c7b1(t,d,si){return V.outro(t,si,{q:'Сул тал уу, давуу тал уу? 💬',tq:W(si,'цөөхүүлээ'),next:['Монгол төгрөг яагаад','сулардаг',' вэ?']});},
});
SC.c0b2.sting=true;SC.c7b1.nocap=false;
SC.c1b0.mood='#2F6FDF';SC.c1b0.moodOp=.2;SC.c3b1.mood='#C00000';SC.c3b1.moodOp=.3;SC.c4b0.mood=SC.c4b1.mood='#1f9a50';SC.c4b0.moodOp=SC.c4b1.moodOp=.1;
