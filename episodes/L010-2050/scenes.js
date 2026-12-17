// L010 — Монгол Улс 2050 онд ямар байх вэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A',VIO='#A77BFF',ORA='#FF8A3D',CU='#FF8A4C',COAL='#B9B9C6',URN='#5BE36A';
const DONUT=(cx,cy,r,sw,frac,k,col,app,f0=0)=>{const C=2*Math.PI*r,f=frac*eo(clamp(k)),S=2*(r+sw);
  return `<svg class="a" style="left:${cx-r-sw}px;top:${cy-r-sw}px;overflow:visible;${ap(app)}" width="${S}" height="${S}">${f0?'':`<circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${sw}"/>`}<circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="${f0?'butt':'round'}" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(${-90+360*f0} ${r+sw} ${r+sw})" style="filter:drop-shadow(0 0 18px ${col})"/></svg>`};
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const FADE=(op,inner)=>`<div class="a" style="inset:0;opacity:${clamp(op)}">${inner}</div>`;
const SRC=(x,y,txt,k,fs=23)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=20;
  return `<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(k*4)}" width="1920" height="1080"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></svg>`};
// icon card: emoji on top, bold label, small sub-label
const ICARD=(x,y,w,h,k,e,l,s,col,es=130)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.1+es+22}px;text-align:center;font-size:${Math.min(40,(w-40)/(l.length*.66)).toFixed(1)}px;white-space:nowrap;${V.grad(col)}">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.1+es+80}px;text-align:center;font-size:28px;white-space:nowrap;opacity:.85">${s}</div>`:''}`);
const MNV={type:'merc',box:[[87.5,41.3],[120,52.3]],rect:[960,220,860,540]};
const SITES={erd:[104.07,49.03],ot:[106.86,43.0],tt:[105.5,43.6],bor:[106.2,48.75],dor:[114.3,48.4],zuu:[110.3,43.9]};
// deterministic glitter points inside Mongolia
let _GL=null;const GLIT=()=>{if(_GL)return _GL;_GL=[];const f=byId[MN];const cols=[CU,GOLD,COAL,URN,VIO];
  for(let i=0;_GL.length<34&&i<600;i++){const p=[88+_rnd(i*5+1)*31.5,41.8+_rnd(i*7+2)*10.2];if(d3.geoContains(f,p))_GL.push([p,cols[_GL.length%5]]);}return _GL};
const MNMAP=(v,extra)=>MAP(v,{[MN]:{fill:'#3a56c8',op:.42,stroke:'rgba(255,255,255,.75)',sw:2,glow:10}},extra,50);
const ROW4=(items,t,y=440,w=400,h=300)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*425,y,w,h,(t-at)/0.4,e,l,s,col,120)).join('');

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const t50=W(si,'тавин'),t24=W(si,'хорин'),ts=W(si,'сургуулиа'),ta=W(si,'ажилдаа'),tq=W(si,'тэр');
  const yr=Math.round(lerp(2026,2050,eio(clamp((t-0.6)/(t50-0.3)))));
  let h=HEAD(t,110,170,[['Өнөөдөр төрсөн хүүхэд','lt',56,'',-0.6]]);
  h+=V.txt(110,250,String(yr),(t+0.6)/0.5,{col:GOLD,fs:250});
  h+=`<div class="a lt" style="left:800px;top:340px;font-size:38px;line-height:1.15;white-space:nowrap;${ap((t+0.4)/0.5)}">он гэхэд<br>хэдэн настай вэ?</div>`;
  h+=V.emo(1290,300,200,'👶',(t+0.5)/0.5,{glow:'rgba(255,210,26,.2)'})+ARR(1510,400,1590,400,(t-t24+0.4)/0.5)+V.emo(1610,300,200,'🧑‍🎓',(t-t24+0.2)/0.5,{glow:'rgba(59,209,111,.25)'});
  h+=`<div class="a bd" style="left:1580px;top:520px;width:260px;text-align:center;font-size:44px;white-space:nowrap;${V.grad(GREEN)};${ap((t-t24)/0.4)}">24 настай</div><div class="a bd" style="left:1260px;top:520px;width:260px;text-align:center;font-size:44px;white-space:nowrap;${ap((t+0.4)/0.5)}">2026</div>`;
  h+=V.chip(114,590,'🎓 Их сургуулиа төгссөн',(t-ts)/0.4,BLU,38)+V.chip(720,590,'💼 Анхны ажил',(t-ta)/0.4,GOLD,38);
  h+=V.txt(110,720,'ЯМАР МОНГОЛД АМЬДРАХ ВЭ?',(t-tq)/0.45,{col:RED,fs:96});
  return h;
},
c0b1(t,d,si){
  const tg=W(si,'гэхдээ'),a=[W(si,'хүн'),W(si,'хот'),W(si,'уур'),W(si,'эдийн')],tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  const out=1-eo((t-tl+0.5)/0.3);
  let h=HEAD(t,110,170,[['Ирээдүйг хэн ч яг таг мэдэхгүй','lt',54,'',0]]);
  h+=V.txt(110,262,'ГЭХДЭЭ ТОО ХЭЛДЭГ',(t-tg)/0.45,{col:GOLD,fs:118});
  h+=FADE(out,ROW4([['🧑‍🤝‍🧑','Хүн ам','',GREEN,a[0]],['🏙️','Хот','',BLU,a[1]],['🌡️','Уур амьсгал','',ORA,a[2]],['💰','Эдийн засаг','',GOLD,a[3]]],t,470,400,280));
  h+=V.likesub(t,tl,tsb,114,640,46);
  return h;
},
c0b2(t,d){return STING(t,d);},

// ---------------- 1. Population ----------------
c1b0(t,d,si){
  const tu=W(si,'нэгдсэн'),t45=W(si,'дөрвөн'),t1=W(si,'өөрөөр');
  const up=lerp(2025,2050,eio(clamp((t-tu)/(t45-tu+1.2))));
  let h=HEAD(t,110,170,[['Хүн ам','bd',96,'',0]]);
  h+=V.graph(t,280,340,900,420,[[2025,3.5],[2030,3.75],[2040,4.1],[2050,4.5]],up,2025,2050,5,{col:GREEN,unit:'сая',dec:1,xl:[2025,2030,2040,2050],step:1});
  h+=V.stat(1300,330,(t-t45)/0.45,{meta:'2050 он · НҮБ-ын тооцоо',v:'≈4.5',unit:'сая',col:GREEN,fs:150,label:'хүн'});
  h+=V.chip(1304,690,'➕ 25 жилд 1 сая хүн',(t-t1)/0.4,GOLD,40);
  h+=SRC(280,840,'НҮБ · World Population Prospects 2024 · дунд хувилбар',(t-tu)/0.4,20);
  return h;
},
c1b1(t,d,si){
  const tc=W(si,'хятад'),tj=W(si,'япон'),tk=W(si,'өмнөд'),tm=W(si,'харин'),te=W(si,'эмэгтэй'),tz=W(si,'зүүн');
  const C=(x,e,n,up,at)=>V.card(x,320,400,330,(t-at)/0.4,`<div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:120px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:176px;text-align:center;font-size:36px;white-space:nowrap">${n}</div><div class="bd" style="position:absolute;left:0;right:0;top:226px;text-align:center;font-size:80px;line-height:1;color:${up?GREEN:RED};filter:drop-shadow(0 0 16px ${up?GREEN:RED})">${up?'↑':'↓'}</div>`,34,up?`box-shadow:0 0 50px ${GREEN}55,inset 0 0 0 2.5px ${GREEN}`:'');
  let h=HEAD(t,110,170,[['Сайн мэдээ','bd',96,`color:${GREEN}`,0]]);
  h+=C(110,'🇨🇳','Хятад',0,tc)+C(535,'🇯🇵','Япон',0,tj)+C(960,'🇰🇷','Өмнөд Солонгос',0,tk)+C(1385,'🇲🇳','Монгол',1,tm);
  h+=V.chip(114,700,'👶 Нэг эмэгтэй дунджаар 2–3 хүүхэд',(t-te)/0.4,GOLD,38);
  h+=V.chip(114,790,'🌏 Зүүн Азид хүн ам нь өссөөр байх цөөн улсын нэг',(t-tz)/0.4,GREEN,38);
  return h;
},

// ---------------- 2. Ageing ----------------
c2b0(t,d,si){
  const tj=W(si,'жаран'),t5=W(si,'тав'),t2=W(si,'хоёр'),t13=W(si,'арван');
  let h=HEAD(t,110,170,[['Залуу улс хөгширнө','bd',90,'',0]]);
  h+=SRC(110,330,'ӨНӨӨДӨР · 100 ХҮН ТУТАМД',(t-tj+0.3)/0.4,26)+V.people(t,110,380,20,5,26,10,i=>i<5&&t>t5-0.2?GOLD:'rgba(255,255,255,.28)',tj-0.3,0.008);
  h+=V.txt(110,690,'≈5%',(t-t5)/0.4,{col:GOLD,fs:130})+`<div class="a lt" style="left:460px;top:730px;font-size:38px;white-space:nowrap;${ap((t-t5)/0.4)}">65-аас дээш настай</div>`;
  h+=SRC(1010,330,'2050 ОН · 100 ХҮН ТУТАМД',(t-t2+0.3)/0.4,26)+V.people(t,1010,380,20,5,26,10,i=>i<13&&t>t13-0.2?ORA:'rgba(255,255,255,.28)',t2-0.3,0.008);
  h+=V.txt(1010,690,'≈13%',(t-t13)/0.4,{col:ORA,fs:130})+`<div class="a lt" style="left:1400px;top:730px;font-size:38px;white-space:nowrap;${ap((t-t13)/0.4)}">2 дахинаас илүү</div>`;
  h+=SRC(1380,186,'НҮБ · WPP 2024',(t-t13)/0.4,20);
  return h;
},
c2b1(t,d,si){
  const tt=W(si,'тэтгэврийн'),te=W(si,'эмнэлэгт'),tg=W(si,'гучин'),tx=W(si,'тэгэхээр');
  let h=HEAD(t,110,170,[['Юу өөрчлөгдөх вэ?','bd',90,'',0]]);
  h+=ICARD(110,330,390,320,(t-tt)/0.4,'🏦','Тэтгэврийн сан','илүү их мөнгө',GOLD,120)+ICARD(530,330,390,320,(t-te)/0.4,'🏥','Эмнэлэг','илүү их ачаалал',BLU,120);
  h+=V.card(960,330,850,320,(t-tg)/0.45,`<div style="position:absolute;left:70px;top:40px;font-size:130px;line-height:1">🧑</div><div class="bd" style="position:absolute;left:30px;top:200px;width:230px;text-align:center;font-size:36px;white-space:nowrap">30 настай</div><div class="meta" style="position:absolute;left:30px;top:254px;width:230px;text-align:center;font-size:22px">ӨНӨӨДӨР</div>
    <div class="bd" style="position:absolute;left:330px;top:70px;font-size:90px;line-height:1;color:rgba(255,255,255,.7)">→</div><div class="meta" style="position:absolute;left:300px;top:180px;width:170px;text-align:center;font-size:22px">25 ЖИЛ</div>
    <div style="position:absolute;left:560px;top:40px;font-size:130px;line-height:1">🧓</div><div class="bd" style="position:absolute;left:450px;top:204px;width:380px;text-align:center;font-size:32px;white-space:nowrap;${V.grad(ORA)}">Тэтгэврийн нас</div><div class="meta" style="position:absolute;left:450px;top:254px;width:380px;text-align:center;font-size:22px">2050 ОН</div>`);
  h+=V.txt(110,730,'ӨНӨӨДӨР ШИЙДЭХ АСУУДАЛ',(t-tx)/0.45,{col:GOLD,fs:96});
  return h;
},

// ---------------- 3. Ulaanbaatar ----------------
c3b0(t,d,si){
  const th=W(si,'тал'),t17=W(si,'нэг'),t2=W(si,'саяас');
  const pu=1+0.25*Math.sin(t*3),k=clamp((t-th+0.3)/0.4);
  let h=MNMAP(MNV,(P,path)=>PT(P,UB,(30+30*eo((t-t2)/0.8))*pu,RED,30,.35*k)+PT(P,UB,14,'#fff',16,k)+LBL(P,UB,'УЛААНБААТАР',26,-22,32,'#fff',k,'start',800));
  h+=HEAD(t,110,170,[['Улаанбаатар','bd',96,'',0]]);
  h+=DONUT(270,500,120,30,0.48,(t-th)/1.1,RED,(t-th+0.2)/0.4);
  h+=`<div class="a bd" style="left:150px;top:462px;width:240px;text-align:center;font-size:64px;${V.grad(RED)};${ap((t-th)/0.4)}">≈½</div>`;
  h+=`<div class="a lt" style="left:450px;top:400px;font-size:40px;line-height:1.2;white-space:nowrap;${ap((t-th)/0.4)}">Монголын хүн амын<br>бараг тал нь</div>`;
  h+=V.txt(450,520,'≈1.7 сая',(t-t17)/0.4,{fs:84});
  h+=V.txt(110,700,'2050 → 2 сая+',(t-t2)/0.45,{col:GOLD,fs:120});
  h+=SRC(114,840,'хандлага үргэлжилбэл · таамаг',(t-t2)/0.4,22);
  return h;
},
c3b1(t,d,si){
  const tz=W(si,'зам'),tv=W(si,'тиймээс'),t1=W(si,'нэг'),tj=W(si,'түгжрэл'),tu=W(si,'утаа'),te=W(si,'эсвэл'),ta=W(si,'ажил'),ts=W(si,'сургууль'),tm=W(si,'эмнэлэгтэй'),tl=W(si,'аль');
  const IN=(x,y,tx,at,col,fs=34)=>`<div class="lg pg" style="left:${x}px;top:${y}px;font-size:${fs}px;font-weight:600;gap:12px;padding:14px 26px;white-space:nowrap;box-shadow:inset 0 0 0 2px ${col}88;${ap((t-at)/0.35)}">${tx}</div>`;
  let h=HEAD(t,110,170,[['Хоёр зам','bd',96,'',0]]);
  h+=V.chip(640,190,'🛣️ Зам · 🔥 Дулаан · 💧 Ус хүрэлцэхгүй',(t-tz)/0.4,RED,34);
  h+=V.card(110,330,820,340,(t-tv+0.3)/0.45,`<div style="position:absolute;left:40px;top:34px;font-size:120px;line-height:1">🏙️</div><div class="bd" style="position:absolute;left:200px;top:50px;font-size:56px;white-space:nowrap;${V.grad(RED)}">НЭГ ТОМ ХОТ</div><div class="lt" style="position:absolute;left:200px;top:122px;font-size:30px;white-space:nowrap">Улаанбаатар улам томорно</div>`+IN(40,230,'🚗 Түгжрэл',tj,RED,40)+IN(330,230,'🌫️ Утаа',tu,RED,40),34,`opacity:${lerp(.4,1,clamp((t-t1+0.3)/0.4))}`);
  h+=V.card(990,330,820,340,(t-tv+0.1)/0.45,`<div style="position:absolute;left:40px;top:34px;font-size:120px;line-height:1">🏘️</div><div class="bd" style="position:absolute;left:200px;top:50px;font-size:56px;white-space:nowrap;${V.grad(GREEN)}">ОЛОН ХОТ</div><div class="lt" style="position:absolute;left:200px;top:122px;font-size:30px;white-space:nowrap">Дархан · Эрдэнэт · шинэ хотууд</div>`+IN(40,230,'💼 Ажил',ta,GREEN,36)+IN(250,230,'🏫 Сургууль',ts,GREEN,36)+IN(520,230,'🏥 Эмнэлэг',tm,GREEN,36),34,`opacity:${lerp(.4,1,clamp((t-te+0.3)/0.4))}`);
  h+=V.chip(114,720,'⏳ Ойрын 10 жилийн шийдвэр тодорхойлно',(t-tl)/0.4,GOLD,40);
  return h;
},

// ---------------- 4. Climate ----------------
c4b0(t,d,si){
  const tt=W(si,'температур'),tg=W(si,'градусаар'),tw=W(si,'дэлхийн',1);
  const k=eo((t-tt+0.5)/1.6),fh=120+280*k;
  let h=HEAD(t,110,170,[['Уур амьсгал','bd',96,'',0]]);
  h+=`<div class="a" style="left:150px;top:320px;width:120px;height:530px;${ap((t+0.1)/0.5)}"><div style="position:absolute;left:36px;top:0;width:48px;height:440px;border-radius:24px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)"></div><div style="position:absolute;left:44px;top:${440-fh}px;width:32px;height:${fh}px;border-radius:16px;background:linear-gradient(180deg,${ORA},${RED});box-shadow:0 0 30px ${RED}"></div><div style="position:absolute;left:10px;top:410px;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF7A66,${RED} 70%);box-shadow:0 0 40px ${RED},inset 0 0 0 2px rgba(255,255,255,.35)"></div></div>`;
  h+=V.stat(360,330,(t-tg+0.4)/0.45,{meta:'1940–2015 он · Монгол',v:'+2.2°C',col:ORA,fs:190,label:'дундаж температур нэмэгдсэн'});
  h+=V.vbars(t,1300,400,330,[['🌍 Дэлхий',1,'×1','#9a9aa2',tw],['🇲🇳 Монгол',2,'≈×2',ORA,tw+0.5]],2.2,{bw:190,gap:90,vf:56});
  h+=SRC(360,720,'UNICEF · Монголын уур амьсгалын эрсдэлийн тойм',(t-tg)/0.4,20);
  return h;
},
c4b1(t,d,si){
  const t7=W(si,'долоон'),tq=W(si,'дөрөвний'),tc=W(si,'цөлжилт');
  const k=eo((t-tq)/1.4);
  let h=FADE(1-k,MNMAP(MNV))+FADE(k,MAP(MNV,{[MN]:{fill:'#C28A3A',op:.6,stroke:'rgba(255,230,180,.85)',sw:2,glow:14}},null,50));
  h+=HEAD(t,110,170,[['Илүү хуурай','bd',96,'',0]]);
  h+=V.stat(110,310,(t-t7)/0.45,{meta:'Хур тунадас · 1940–2015',v:'−7%',col:BLU,fs:170});
  h+=DONUT(230,720,95,26,0.77,(t-tq)/1.1,GOLD,(t-tq+0.2)/0.4);
  h+=V.txt(390,630,'>¾',(t-tq)/0.4,{col:GOLD,fs:120});
  h+=`<div class="a lt" style="left:390px;top:770px;font-size:34px;line-height:1.15;white-space:nowrap;${ap((t-tc)/0.4)}">нутаг цөлжилт,<br>доройтолд өртсөн</div>`;
  return h;
},
c4b2(t,d,si){
  const t9=W(si,'ерэн'),tm=W(si,'малаа'),th=W(si,'хот'),tx=W(si,'тэгэхээр');
  let h=HEAD(t,110,170,[['Зуд ❄️','bd',96,'',0]]);
  h+=V.stat(110,320,(t-t9)/0.45,{meta:'2023–2024 оны өвөл',v:'≈90%',col:BLU,fs:200,label:'нутагт зудын нөхцөл үүссэн'});
  h+=V.emo(1010,320,190,'🐑',(t-tm+0.2)/0.5,{glow:'rgba(80,170,255,.25)'})+ARR(1240,420,1420,420,(t-th+0.3)/0.6)+V.emo(1470,320,190,'🏙️',(t-th)/0.5,{glow:'rgba(255,40,30,.2)'});
  h+=`<div class="a bd" style="left:960px;top:540px;width:300px;text-align:center;font-size:36px;white-space:nowrap;${ap((t-tm)/0.4)}">Малаа алдана</div><div class="a bd" style="left:1420px;top:540px;width:300px;text-align:center;font-size:36px;white-space:nowrap;${ap((t-th)/0.4)}">Хот руу нүүнэ</div>`;
  h+=V.txt(110,750,'ХӨДӨӨГИЙН + ХОТЫН АСУУДАЛ',(t-tx)/0.45,{col:GOLD,fs:88});
  return h;
},

// ---------------- 5. Coal or copper ----------------
c5b0(t,d,si){
  const th=W(si,'талаас'),tc=W(si,'хятад'),t60=W(si,'хятад',1),tx=W(si,'хэрэв');
  let h=HEAD(t,110,170,[['Эдийн засаг','bd',96,'',0]]);
  h+=DONUT(300,520,140,34,0.58,(t-th)/1.1,COAL,(t-th+0.2)/0.4);
  h+=`<div class="a" style="left:120px;top:450px;width:360px;text-align:center;${ap((t-th)/0.4)}"><div class="meta" style="font-size:22px">Экспортын</div><div class="bd" style="font-size:78px;line-height:1.1;${V.grad(COAL)}">>50%</div></div><div class="a bd" style="left:80px;top:720px;width:440px;text-align:center;font-size:38px;white-space:nowrap;${ap((t-th-0.2)/0.4)}">⚫ нүүрс</div>`;
  h+=ARR(520,520,680,520,(t-tc+0.3)/0.6,COAL)+V.emo(720,420,190,'🇨🇳',(t-tc)/0.5);
  h+=`<div class="a bd" style="left:665px;top:640px;width:300px;text-align:center;font-size:30px;white-space:nowrap;${ap((t-tc)/0.4)}">Бараг бүгдийг авдаг</div>`;
  h+=V.card(1130,330,680,360,(t-t60)/0.45,`<div class="meta" style="position:absolute;left:44px;top:36px;font-size:24px">Хятадын амлалт</div><div class="bd" style="position:absolute;left:40px;top:80px;font-size:150px;line-height:1;${V.grad(GREEN)}">2060</div><div class="lt" style="position:absolute;left:44px;top:256px;font-size:36px;white-space:nowrap">нүүрстөрөгчийн ялгарал → 0</div>`);
  h+=V.chip(1134,740,'📉 Гол орлого хумигдах эрсдэл',(t-tx)/0.4,RED,36);
  return h;
},
c5b1(t,d,si){
  const tm=W(si,'машин'),ts=W(si,'шугам'),tn=W(si,'нар'),t5=W(si,'таван'),tx=W(si,'тиймээс');
  let h=HEAD(t,110,170,[['Зэсийн эрэлт өснө','bd',90,`color:${CU}`,0]]);
  h+=ICARD(110,330,370,300,(t-tm)/0.4,'🚗','Цахилгаан машин','',CU,120)+ICARD(505,330,370,300,(t-ts)/0.4,'🔌','Шугам сүлжээ','',CU,120)+ICARD(900,330,370,300,(t-tn)/0.4,'☀️','Нар, салхины станц','',CU,120);
  h+=V.stat(1340,330,(t-t5)/0.45,{meta:'Оюу толгой · жилд',v:'≈500',col:CU,fs:170,label:'мянган тонн зэс'});
  h+=`<div class="a bd" style="left:110px;top:720px;font-size:100px;line-height:1;white-space:nowrap;${ap((t-tx)/0.45)}"><span style="color:rgba(255,255,255,.45);text-decoration:line-through;text-decoration-color:${RED}">НҮҮРС</span> <span style="color:rgba(255,255,255,.7)">→</span> <span style="${V.grad(CU)}">ЗЭС</span></div>`;
  return h;
},

// ---------------- 6. Sun and wind ----------------
c6b0(t,d,si){
  const tg=W(si,'говийн'),tn=W(si,'нар'),ts=W(si,'салхи'),t26=W(si,'хоёр'),tx=W(si,'хэдэн');
  let h=HEAD(t,110,170,[['Газар дээрх баялаг','bd',90,'',0]]);
  h+=V.emo(1180,300,260,'☀️',(t-tn+0.2)/0.5,{glow:'rgba(255,210,26,.35)'})+V.emo(1500,360,220,'💨',(t-ts+0.2)/0.5,{glow:'rgba(80,170,255,.25)'});
  h+=V.chip(1240,640,'🏜️ Говийн нар, салхи',(t-tg)/0.4,GOLD,40);
  h+=V.stat(110,320,(t-t26)/0.45,{meta:'Нар, салхины нөөц · IRENA',v:'2.6',unit:'тэрабатт',col:GOLD,fs:230});
  h+=V.chip(114,700,'⚡ Өнөөдрийн хэрэгцээнээс хэдэн зуу дахин их',(t-tx)/0.4,GREEN,40);
  return h;
},
c6b1(t,d,si){
  const tn=W(si,'нүүрсээр'),th=W(si,'хөршөөсөө'),ts=W(si,'шугам'),tb=W(si,'батарей'),tk=W(si,'хөрөнгө'),ti=W(si,'импортлогч');
  let h=HEAD(t,110,170,[['Гэвч өнөөдөр','bd',90,'',0]]);
  h+=V.chip(114,320,'🏭 Цахилгааны ихэнх нь нүүрснээс',(t-tn)/0.4,COAL,38)+V.chip(940,320,'🔌 Нэг хэсгийг хөршөөсөө авдаг',(t-th)/0.4,RED,38);
  h+=SRC(114,430,'ЮУ ХЭРЭГТЭЙ ВЭ?',(t-ts+0.3)/0.4,26);
  h+=ICARD(110,480,400,250,(t-ts)/0.4,'🗼','Шугам сүлжээ','',BLU,100)+ICARD(535,480,400,250,(t-tb)/0.4,'🔋','Хадгалах батарей','',GREEN,100)+ICARD(960,480,400,250,(t-tk)/0.4,'💰','Их хөрөнгө','',GOLD,100);
  h+=`<div class="a bd" style="left:110px;top:770px;font-size:80px;line-height:1;white-space:nowrap;${ap((t-ti)/0.45)}"><span style="color:rgba(255,255,255,.5)">ИМПОРТЛОГЧ</span> <span style="color:rgba(255,255,255,.7)">→</span> <span style="${V.grad(GREEN)}">ЭКСПОРТЛОГЧ</span></div>`;
  return h;
},

// ---------------- 7. Vision 2050 ----------------
c7b0(t,d,si){
  const tz=W(si,'зорилго'),t38=W(si,'гучин'),t6=W(si,'зургаа'),ty=W(si,'ядуурлыг');
  let h=HEAD(t,110,170,[['«Алсын хараа 2050»','bd',90,'',0]]);
  h+=V.chip(1220,190,'📜 2020 онд баталсан',(t-0.6)/0.4,BLU,34);
  h+=V.vbars(t,230,400,340,[['Өнөөдөр',6.7,'≈$6 700','#9a9aa2',tz],['2050 зорилт',38.4,'$38 000',GREEN,t38]],40,{bw:230,gap:170,vf:54});
  h+=SRC(170,330,'Нэг хүнд ногдох ДНБ',(t-tz)/0.4,24);
  h+=V.txt(1150,330,'×6',(t-t6)/0.4,{col:GOLD,fs:260});
  h+=V.chip(1154,650,'🎯 Ядуурал → 5%',(t-ty)/0.4,GREEN,44);
  return h;
},
c7b1(t,d,si){
  const t7=W(si,'долоогоос'),te=W(si,'ёстой'),tk=W(si,'өмнөд'),ts=W(si,'сингапур'),tb=W(si,'боловсрол'),tu=W(si,'үйлдвэрлэл'),ta=W(si,'авлигагүй');
  const pts=[];for(let i=0;i<=25;i++)pts.push([i,Math.pow(6,i/25)]);
  const up=lerp(0,25,eio(clamp((t-1)/(te-1+0.4))));
  let h=HEAD(t,110,170,[['Боломжтой юу?','bd',96,'',0]]);
  h+=V.stat(110,320,(t-t7)/0.45,{meta:'25 жил дараалан · жил бүр',v:'7–8%',col:GOLD,fs:190,label:'өсөх хэрэгтэй'});
  h+=V.graph(t,1100,330,640,360,pts,up,0,25,6,{col:GREEN,unit:'×',dec:1,step:2});
  h+=SRC(1100,720,'2026',(t-0.5)/0.4,24)+SRC(1680,720,'2050',(t-0.5)/0.4,24);
  h+=V.chip(114,650,'🇰🇷 Өмнөд Солонгос',(t-tk)/0.4,BLU,36)+V.chip(580,650,'🇸🇬 Сингапур',(t-ts)/0.4,RED,36);
  h+=V.chip(114,780,'🎓 Боловсрол',(t-tb)/0.4,GOLD,38)+V.chip(480,780,'🏭 Үйлдвэрлэл',(t-tu)/0.4,GOLD,38)+V.chip(880,780,'⚖️ Авлигагүй төр',(t-ta)/0.4,GOLD,38);
  return h;
},

// ---------------- 8. Two Mongolias ----------------
c8b0(t,d,si){
  const t1=W(si,'нэгд'),a=[W(si,'нүүрсээ'),W(si,'орлогоо'),W(si,'нийслэл'),W(si,'залуус')];
  let h=HEAD(t,110,170,[['2050 онд хоёр өөр Монгол','lt',54,'',0]]);
  h+=V.txt(110,262,'А · ОДООГИЙНХООРОО',(t-t1)/0.45,{col:RED,fs:110});
  h+=ROW4([['🏭','Нүүрсээ зарна','',COAL,a[0]],['💸','Тэр жилдээ зарцуулна','',RED,a[1]],['🚗','Бөглөрсөн нийслэл','',RED,a[2]],['🧳','Залуус гадаадад','',BLU,a[3]]],t,460);
  return h;
},
c8b1(t,d,si){
  const tz=W(si,'зэс'),a=[W(si,'санд'),W(si,'боловсрол'),W(si,'шинэ')],tl=W(si,'ялгаа');
  let h=HEAD(t,110,170,[['2050 онд хоёр өөр Монгол','lt',54,'',0]]);
  h+=V.txt(110,262,'Б · ӨӨР ЗАМААР',(t-0.2)/0.45,{col:GREEN,fs:110});
  h+=ROW4([['⚡','Зэс, нар, салхи','',CU,tz],['🏦','Баялгийн сан','',GOLD,a[0]],['🎓','Боловсрол','',BLU,a[1]],['🏘️','Шинэ хотууд','',GREEN,a[2]]],t,430,400,280);
  h+=V.txt(110,760,'ЯЛГАА НЬ ШИЙДВЭРТ',(t-tl)/0.45,{col:GOLD,fs:96});
  return h;
},

// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const a=[W(si,'дөрвөн'),W(si,'дулаан'),W(si,'нүүрсний'),W(si,'харин')],tx=W(si,'шийдвэрээс');
  let h=HEAD(t,110,170,[['2050 оны Монгол','bd',96,'',0]]);
  h+=ROW4([['🧑‍🤝‍🧑','≈4.5 сая хүн','',GREEN,a[0]],['🌡️','Илүү дулаан, хуурай','',ORA,a[1]],['☀️','Зэс, нар, салхи','',CU,a[2]],['🎯','Баян уу, ядуу юу?','',GOLD,a[3]]],t,340,400,290);
  h+=V.txt(110,720,'25 ЖИЛИЙН ШИЙДВЭР',(t-tx+0.6)/0.45,{col:GOLD,fs:120});
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чи 2050 онд Монголд амьдарч байх уу? 💬',tq:0,next:['Монголын','эзэнт гүрэн',' яагаад задарсан бэ?']});},
});
SC.c0b2.sting=true;SC.c9b1.nocap=false;
SC.c1b0.mood=SC.c1b1.mood='#1f9a50';SC.c1b0.moodOp=SC.c1b1.moodOp=.12;
SC.c2b0.mood=SC.c2b1.mood='#C2561A';SC.c2b0.moodOp=SC.c2b1.moodOp=.13;
SC.c3b0.mood=SC.c3b1.mood='#1E5BFF';SC.c3b0.moodOp=SC.c3b1.moodOp=.12;
SC.c4b0.mood=SC.c4b1.mood='#C2561A';SC.c4b0.moodOp=SC.c4b1.moodOp=.17;SC.c4b2.mood='#2F8CFF';SC.c4b2.moodOp=.14;
SC.c5b0.mood='#6a6a78';SC.c5b0.moodOp=.16;SC.c5b1.mood='#C2561A';SC.c5b1.moodOp=.15;
SC.c6b0.mood=SC.c6b1.mood='#B8860B';SC.c6b0.moodOp=SC.c6b1.moodOp=.15;
SC.c7b0.mood=SC.c7b1.mood='#1f9a50';SC.c7b0.moodOp=SC.c7b1.moodOp=.12;
SC.c8b0.mood='#C00000';SC.c8b0.moodOp=.17;SC.c8b1.mood='#1f9a50';SC.c8b1.moodOp=.13;
