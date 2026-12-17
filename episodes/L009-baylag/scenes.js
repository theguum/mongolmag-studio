// L009 — Монголын газар доорх баялаг хэр их вэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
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

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tz=W(si,'зэс'),ta=W(si,'алт'),tn=W(si,'нүүрс'),tu=W(si,'уран'),tr=W(si,'ховор'),tg=W(si,'говийн'),to=W(si,'түүнээс');
  const pu=1+0.25*Math.sin(t*3),sw=clamp((t-tg+0.3)/0.4);
  let h=MNMAP(MNV,(P,path)=>{let s='';GLIT().forEach(([p,c],i)=>{const tw=.55+.45*Math.sin(t*2.2+i*1.7);s+=PT(P,p,5+3*tw,c,12,clamp((t+0.6-i*0.06)/0.3)*tw*(1-0.6*sw))});
    if(t>tg-0.3)s+=PT(P,SITES.ot,26*pu,CU,26,.35*sw)+PT(P,SITES.ot,13,'#fff',16,sw)+LBL(P,SITES.ot,'ОЮУ ТОЛГОЙ',-20,44,30,'#fff',sw,'end',800);
    if(t>to-0.3){const k=clamp((t-to+0.3)/0.4);s+=PT(P,SITES.tt,26*pu,COAL,26,.35*k)+PT(P,SITES.tt,13,'#fff',16,k)+LBL(P,SITES.tt,'ТАВАНТОЛГОЙ',-24,-24,30,'#fff',k,'end',800);}
    return s});
  h+=HEAD(t,110,170,[['Монголын газар доор','lt',56,'',-0.6]]);
  h+=V.txt(110,250,'≈80',(t+0.6)/0.5,{col:GOLD,fs:230});
  h+=`<div class="a lt" style="left:580px;top:300px;font-size:46px;line-height:1.15;white-space:nowrap;${ap((t+0.4)/0.5)}">төрлийн<br>ашигт малтмал</div>`;
  const ch=[['🟠 Зэс',tz,CU,110,560],['🟡 Алт',ta,GOLD,330,560],['⚫ Нүүрс',tn,COAL,550,560],['🟢 Уран',tu,URN,110,660],['🟣 Газрын ховор элемент',tr,VIO,350,660]];
  h+=FADE(1-sw,ch.map(([l,at,c,x,y])=>V.chip(x,y,l,(t-at)/0.35,c,36)).join(''));
  h+=V.card(110,540,800,140,(t-tg)/0.45,`<div style="position:absolute;left:30px;top:50%;transform:translateY(-50%);font-size:84px;line-height:1">⛏️</div><div class="bd" style="position:absolute;left:150px;top:24px;font-size:40px;${V.grad(CU)}">ОЮУ ТОЛГОЙ</div><div class="lt" style="position:absolute;left:150px;top:80px;font-size:23px;white-space:nowrap">Дэлхийн хамгийн том зэсийн ордуудын нэг</div>`);
  h+=V.card(110,700,800,140,(t-to)/0.45,`<div style="position:absolute;left:30px;top:50%;transform:translateY(-50%);font-size:84px;line-height:1">🔥</div><div class="bd" style="position:absolute;left:150px;top:24px;font-size:40px;${V.grad(COAL)}">ТАВАНТОЛГОЙ</div><div class="lt" style="position:absolute;left:150px;top:80px;font-size:21px;white-space:nowrap">Дэлхийн хамгийн том коксжих нүүрсний ордуудын нэг</div>`);
  return h;
},
c0b1(t,d,si){
  const ty=W(si,'яагаад'),tc=W(si,'хямралд'),tw=W(si,'юу'),th=W(si,'хэр'),tx=W(si,'хаашаа'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  const out=1-eo((t-tl+0.5)/0.3),tilt=lerp(0,-9,eio(clamp((t-ty)/1.2)));
  let h=HEAD(t,110,170,[['Ийм баялаг дээр сууж байгаа улс','lt',54,'',0]]);
  h+=V.txt(110,262,'ЯАГААД БАЯН БИШ ВЭ?',(t-ty)/0.45,{col:RED,fs:118});
  // the scale: wealth on one pan, crisis on the other
  h+=`<div class="a" style="left:1080px;top:470px;width:700px;height:300px;${ap((t-0.2)/0.5)}"><div style="position:absolute;left:340px;top:60px;width:20px;height:240px;border-radius:10px;background:rgba(255,255,255,.25)"></div><div style="position:absolute;left:30px;top:50px;width:640px;height:14px;border-radius:7px;background:rgba(255,255,255,.55);transform:rotate(${tilt}deg);transform-origin:center"></div></div>`;
  h+=V.emo(1060,lerp(340,380,eio(clamp((t-ty)/1.2))),190,'💎',(t-0.2)/0.5,{glow:'rgba(80,170,255,.25)'})+V.emo(1560,lerp(340,300,eio(clamp((t-ty)/1.2))),190,'📉',(t-tc+0.2)/0.5,{glow:'rgba(255,40,30,.25)'});
  h+=FADE(out,V.chip(114,460,'🎢 Хэдэн жил тутам хямрал',(t-tc)/0.4,GOLD,38)
    +V.chip(114,580,'⛏️ Юу байдаг',(t-tw)/0.4,CU,34)+V.chip(114,670,'📏 Хэр их',(t-th)/0.4,GOLD,34)+V.chip(114,760,'🧭 Хаашаа явж байна',(t-tx)/0.4,BLU,34));
  h+=V.likesub(t,tl,tsb,114,640,46);
  return h;
},
c0b2(t,d){return STING(t,d);},

// ---------------- 1. Map under the ground ----------------
c1b0(t,d,si){
  const tz=W(si,'зэс'),ta=W(si,'алт'),tn=W(si,'нүүрс'),te=W(si,'эрдэнэтийн'),tt=W(si,'тавин'),tx=W(si,'хойд'),tg=W(si,'өмнийн'),to=W(si,'оюу'),tv=W(si,'тавантолгой');
  const pu=1+0.25*Math.sin(t*3);
  const DOT=(P,ll,col,at,lbl,dx,dy,anch)=>{const k=clamp((t-at+0.2)/0.4);return PT(P,ll,24*pu,col,24,.33*k)+PT(P,ll,12,'#fff',14,k)+(lbl?LBL(P,ll,lbl,dx,dy,28,'#fff',k,anch,800):'')};
  let h=MNMAP(MNV,(P,path)=>{let s='';
    const gk=eo((t-tg)/0.8);if(gk>0)s+=POLY(P,[[100,41.6],[112,41.6],[112,45.2],[100,45.2]],'rgba(255,140,60,.10)','rgba(255,160,80,.5)',gk,2,'10 8');
    s+=DOT(P,SITES.erd,CU,te,'ЭРДЭНЭТ',22,-20,'start');
    [[106.2,48.75],[106.45,48.62],[105.6,48.9],[107.3,48.3],[103.3,49.6]].forEach((p,i)=>{s+=DOT(P,p,GOLD,tx+i*0.15,i==0?'АЛТ':'',22,-14,'start')});
    s+=DOT(P,SITES.ot,CU,to,'ОЮУ ТОЛГОЙ',26,30,'start')+DOT(P,SITES.tt,COAL,tv,'ТАВАНТОЛГОЙ',-24,-22,'end');
    return s});
  h+=HEAD(t,110,170,[['Хамгийн чухал гурав','lt',54,'',0]]);
  h+=V.txt(110,270,'ЗЭС',(t-tz)/0.35,{col:CU,fs:130})+V.txt(110,420,'АЛТ',(t-ta)/0.35,{col:GOLD,fs:130})+V.txt(110,570,'НҮҮРС',(t-tn)/0.35,{col:COAL,fs:130});
  h+=V.chip(114,740,'⏳ Эрдэнэт: бараг 50 жил зэс олборлож байна',(t-tt)/0.4,CU,32);
  return h;
},
c1b1(t,d,si){
  const tr=W(si,'ховор'),tu=W(si,'уран'),ti=W(si,'төмрийн'),tj=W(si,'жонш'),tj2=W(si,'жонш',1),tg=W(si,'ган'),tc=W(si,'хөнгөн'),th=W(si,'химийн'),t24=W(si,'2024'),t3=W(si,'гуравдугаарт');
  const sw=eo((t-tj2+0.4)/0.5);
  let a=[['🧲','Ховор элемент','',VIO,tr],['☢️','Уран','',URN,tu],['🪨','Төмрийн хүдэр','',COAL,ti],['🔮','Жонш','',VIO,tj]].map(([e,l,s,c,at],i)=>ICARD(110+i*432,250,410,330,(t-at)/0.45,e,l,s,c,140)).join('');
  let b=HEAD(t-tj2,110,170,[['Жонш (флюорит)','bd',100,`color:${VIO}`,0],['хэрэглээ','lt',44,'',0.2]]);
  b+=V.emo(1420,170,300,'🔮',(t-tj2)/0.5,{glow:'rgba(167,123,255,.28)'});
  b+=V.chip(114,420,'🏗️ Ган',(t-tg)/0.4,COAL,38)+V.chip(362,420,'🥫 Хөнгөн цагаан',(t-tc)/0.4,BLU,38)+V.chip(850,420,'🧪 Химийн үйлдвэр',(t-th)/0.4,GREEN,38);
  b+=`<div class="a lt" style="left:110px;top:560px;font-size:48px;white-space:nowrap;${ap((t-t24)/0.4)}">2024 он · жонш олборлолтоор</div>`;
  b+=V.txt(110,630,'ДЭЛХИЙД 3-Т 🇲🇳',(t-t3)/0.4,{col:GOLD,fs:150});
  b+=SRC(1240,800,'USGS Mineral Commodity Summaries 2025',(t-t3-0.3)/0.4,22);
  return FADE(1-sw,HEAD(t,110,170,[['Мөн бусад нь','lt',54,'',0]])+a)+FADE(sw,b);
},

// ---------------- 2. Oyu Tolgoi ----------------
c2b0(t,d,si){
  const tn=W(si,'нээсэн'),tk=W(si,'километр'),tz=W(si,'зэс'),tb=W(si,'хүдрийн'),tr=W(si,'рио'),to=W(si,'ордын'),t66=W(si,'жаран'),t34=W(si,'гучин');
  const sw=eo((t-to+0.4)/0.5),gl=eo((t-tz)/0.8),pu=1+0.06*Math.sin(t*2.4);
  let h=HEAD(t,110,170,[['Өмнийн говь','lt',54,'',0],['ОЮУ ТОЛГОЙ','bd',120,`color:${CU}`,0.2]]);
  h+=V.chip(114,430,'🔎 2001 онд нээсэн',(t-tn)/0.4,GOLD,38);
  h+=FADE(1-sw,V.chip(114,540,'🏆 «Дэлхийд мэдэгдэж буй хамгийн том',(t-tr)/0.4,CU,34)+`<div class="a lt" style="left:150px;top:620px;font-size:34px;white-space:nowrap;${ap((t-tr-0.2)/0.4)}">зэс, алтны ордуудын нэг» — Рио Тинто</div>`);
  // cross-section
  const X0=1000,X1=1810,GY=300;
  let cs=`<div class="a" style="left:${X0}px;top:${GY}px;width:${X1-X0}px;height:520px;border-radius:0 0 30px 30px;background:linear-gradient(180deg,rgba(150,100,60,.28),rgba(70,40,25,.35) 40%,rgba(30,18,14,.5));box-shadow:inset 0 3px 0 rgba(255,200,140,.6);${ap((t+0.3)/0.5)}">
    ${[...Array(6)].map((_,i)=>`<div style="position:absolute;left:0;right:0;top:${60+i*78}px;height:2px;background:rgba(255,255,255,${.05+.02*i})"></div>`).join('')}</div>`;
  cs+=V.emo(X0+40,GY-150,140,'🏜️',(t+0.3)/0.5,{bob:0})+V.emo(X1-190,GY-150,140,'⛏️',(t-0.6)/0.5,{bob:0});
  const dk=eo((t-tk)/0.8);
  cs+=`<div class="a" style="left:${X0+150}px;top:${GY+6}px;width:6px;height:${410*dk}px;border-radius:3px;background:#fff;box-shadow:0 0 12px #fff"></div><div class="a bd" style="left:${X0+176}px;top:${GY+180}px;font-size:50px;white-space:nowrap;${ap((t-tk)/0.4)}">≈1 км</div>`;
  cs+=`<div class="a" style="left:${X0+330}px;top:${GY+330}px;width:${420*pu}px;height:${150*pu}px;border-radius:50%;background:radial-gradient(closest-side,#FFE7A8,${CU} 45%,rgba(255,120,50,.0));opacity:${gl};filter:blur(2px);box-shadow:0 0 80px ${CU}"></div>`;
  cs+=NODE(X0+540,GY+405,'🟠 Зэс · 🟡 Алт',(t-tb)/0.4,CU,32);
  h+=FADE(1-sw,cs);
  // ownership donut
  let o=DONUT(1400,540,190,52,1,(t-t66+0.3)/1.0,BLU,(t-to)/0.4)+DONUT(1400,540,190,52,0.66,(t-t66)/1.0,RED,(t-to)/0.4,0.0001);
  o+=`<div class="a bd" style="left:1210px;top:490px;width:380px;text-align:center;font-size:60px;${ap((t-to)/0.4)}">⛏️</div>`;
  o+=V.chip(114,560,'🔴 66% · Рио Тинто',(t-t66)/0.4,RED,42)+V.chip(114,670,'🔵 34% · Монгол Улс',(t-t34)/0.4,BLU,42);
  o+=SRC(120,770,'Монголын тал: «Эрдэнэс Оюу толгой» компаниар',(t-t34-0.4)/0.4,22);
  h+=FADE(sw,o);
  return h;
},
c2b1(t,d,si){
  const t25=W(si,'гурван'),tg=W(si,'газар'),t28=W(si,'наймаас'),t500=W(si,'таван',1),tw=W(si,'дэлхийн'),t4=W(si,'дөрөв');
  let h=HEAD(t,110,170,[['Оюу толгойн зэс','lt',54,'',0]]);
  h+=V.vbars(t,1000,220,470,[['2025 он',345,'345 мянган тн','#c98a60',t25],['2028–2036 · жилд',500,'≈500 мянган тн',CU,t500]],560,{bw:260,gap:150});
  h+=V.chip(114,300,'⛏️ Газар доорх уурхай бүрэн ажиллана',(t-tg)/0.4,CU,34);
  h+=V.chip(114,400,'📅 2028–2036 он',(t-t28)/0.4,GOLD,34);
  h+=`<div class="a lt" style="left:110px;top:540px;font-size:44px;white-space:nowrap;${ap((t-tw)/0.4)}">2030 он гэхэд дэлхийн</div>`;
  h+=V.txt(110,600,'№4',(t-t4)/0.4,{col:CU,fs:180})+`<div class="a bd" style="left:430px;top:650px;font-size:52px;line-height:1.1;white-space:nowrap;${ap((t-t4-0.2)/0.4)}">том зэсийн<br>уурхай</div>`;
  h+=SRC(1064,840,'Rio Tinto · жилийн тайлан, төлөвлөгөө',(t-t25-0.5)/0.4,22);
  return h;
},
c2b2(t,d,si){
  const tu=W(si,'утас'),tm=W(si,'машин'),tn=W(si,'нарны'),ts=W(si,'салхины'),te=W(si,'цахилгаан',2),t3=W(si,'гурав'),tr=W(si,'эрэлт');
  let h=HEAD(t,110,170,[['Зэс яагаад чухал вэ?','bd',84,'',0]]);
  h+=[['🔌','Утас',CU,tu],['🔋','Цахилгаан машин',GREEN,tm],['☀️','Нарны станц',GOLD,tn],['🌬️','Салхин станц',BLU,ts]].map(([e,l,c,at],i)=>ICARD(110+i*432,300,410,250,(t-at)/0.45,e,l,'',c,110)).join('');
  h+=V.bars(t,110,600,1700,[['⛽ Энгийн машин',1,k=>'1×','#9a9aa2',te],['🔋 Цахилгаан машин',4,k=>k<.98?`${(1+3*k).toFixed(1)}×`:'3–4×',CU,t3]],4,{lw:470,rh:130,vw:240,lf:38});
  h+=V.chip(1250,190,'📈 Зэсийн эрэлт өснө',(t-tr)/0.4,GREEN,36);
  h+=SRC(584,862,'Copper Development Association',(t-t3-0.4)/0.4,20);
  return h;
},

// ---------------- 3. Tavan Tolgoi ----------------
c3b0(t,d,si){
  const tb=W(si,'тэрбум'),tw=W(si,'дэлхийн'),tk=W(si,'коксжих',1),tc=W(si,'цахилгаан'),tg=W(si,'ган'),tu=W(si,'үнэтэй');
  let h=HEAD(t,110,170,[['Оюу толгойн хажууд','lt',54,'',0],['ТАВАНТОЛГОЙ','bd',116,`color:${COAL}`,0.2]]);
  h+=V.stat(110,420,(t-tb)/0.45,{meta:'Нүүрсний нөөц',v:'6+',unit:'тэрбум тонн',col:COAL,fs:170});
  h+=V.chip(114,700,'🏆 Дэлхийн хамгийн том коксжих нүүрсний ордуудын нэг',(t-tw)/0.4,GOLD,30);
  const fk=eo((t-tk+0.4)/0.5);
  h+=FADE(1-fk,V.emo(1330,230,380,'🪨',(t-0.3)/0.5,{glow:'rgba(200,200,215,.15)'}));
  let f=[['🪨','Коксжих нүүрс',1080,tk],['🔥','Кокс',1370,tk+0.6],['🏗️','ГАН',1640,tg]].map(([e,l,x,at])=>V.emo(x-75,250,150,e,(t-at)/0.4,{bob:0})+`<div class="a bd" style="left:${x-150}px;top:420px;width:300px;text-align:center;font-size:32px;white-space:nowrap;${ap((t-at)/0.4)}">${l}</div>`).join('');
  f+=ARR(1170,325,1285,325,(t-tk-0.4)/0.4,'rgba(255,255,255,.7)',5)+ARR(1455,325,1560,325,(t-tg+0.3)/0.4,'rgba(255,255,255,.7)',5);
  f+=V.chip(1010,530,'✗ Цахилгаан үйлдвэрлэхэд биш',(t-tc)/0.4,RED,32)+V.chip(1010,620,'✓ Ган хайлуулахад',(t-tg)/0.4,GREEN,32)+V.chip(1010,710,'💰 Үнэтэй нүүрс',(t-tu)/0.4,GOLD,32);
  h+=FADE(fk,f);
  return h;
},
c3b1(t,d,si){
  const tx=W(si,'хятад'),t23=W(si,'жаран'),t24=W(si,'наян'),tr=W(si,'түүхэн'),to=W(si,'өдөр'),tm=W(si,'машин'),tg=W(si,'галт');
  const v={type:'merc',box:[[86,36],[124,52.5]],rect:[880,180,940,640]};
  const GS=[105.9,42.55],BT=[109.84,40.66],TS=[118.18,39.63],lk=eo((t-tx)/1.3);
  let h=MAP(v,{[MN]:{fill:'#3a56c8',op:.4,stroke:'rgba(255,255,255,.7)',sw:2,glow:8},[CN]:{fill:'#C00000',op:.22,stroke:'rgba(255,255,255,.35)',sw:1.2}},(P,path)=>{let s='';
    const R1=[SITES.tt,GS,BT],R2=[SITES.tt,GS,BT,[114.5,40.1],TS];
    s+=LINE(path,R2,lk,COAL,6);
    if(t>to-0.3){const rk=clamp((t-to+0.3)/0.5);for(let i=0;i<9;i++){const u=((t*0.07+i/9)%1),seg=u*4,n=Math.floor(seg),ip=d3.geoInterpolate(R2[n],R2[n+1])(seg-n);s+=PT(P,ip,7,'#fff',10,rk*.9)}}
    s+=PT(P,SITES.tt,22,COAL,20,.4)+PT(P,SITES.tt,11,'#fff',14)+LBL(P,SITES.tt,'ТАВАНТОЛГОЙ',-20,-20,26,'#fff',1,'end',800);
    s+=LBL(P,[112,46.5],'МОНГОЛ',0,0,30,'rgba(255,255,255,.8)',1,'middle',800)+LBL(P,[99,38.2],'ХЯТАД',0,0,30,'rgba(255,255,255,.8)',clamp((t-tx)/0.5),'middle',800);
    s+=PT(P,TS,10,RED,14,lk>.98?1:0)+LBL(P,TS,'🏭 ган үйлдвэрүүд',-16,30,24,'#fff',clamp((lk-.95)*20),'end',700);
    return s},50);
  h+=HEAD(t,110,170,[['Нүүрсний экспорт','lt',54,'',0]]);
  h+=V.vbars(t,130,360,360,[['2023',66.7,'66.7 сая тн','#9a9aa2',t23],['2024',83.7,'83.7 сая тн',COAL,t24]],95,{bw:220,gap:110,vf:44});
  h+=NODE(560,275,'🏆 Түүхэн дээд амжилт',(t-tr)/0.4,GOLD,30);
  h+=V.chip(114,800,'🚛 Ачааны машин',(t-tm)/0.4,COAL,32)+V.chip(500,800,'🚂 Галт тэрэг',(t-tg)/0.4,COAL,32);
  h+=SRC(910,860,'Гаалийн ерөнхий газар',(t-t24)/0.4,20);
  return h;
},

// ---------------- 4. Gold, uranium, rare earths ----------------
c4b0(t,d,si){
  const ta=W(si,'алт'),t15=W(si,'арван'),tu=W(si,'уран'),tf=W(si,'францын'),tz=W(si,'зөөвч'),t90=W(si,'ерэн');
  let h=V.card(110,170,820,650,(t-ta)/0.45,`<div style="position:absolute;left:0;right:0;top:40px;text-align:center;font-size:190px;line-height:1">🪙</div><div class="bd" style="position:absolute;left:0;right:0;top:270px;text-align:center;font-size:74px;${V.grad(GOLD)}">АЛТ</div>`);
  h+=`<div class="a" style="left:110px;top:540px;width:820px;text-align:center;${ap((t-t15)/0.45)}"><div class="meta" style="font-size:26px">Жилд</div><div class="bd" style="font-size:120px;line-height:1.1;${V.grad(GOLD)}">≈15 тонн</div></div>`;
  h+=V.card(990,170,820,650,(t-tu)/0.45,`<div style="position:absolute;left:0;right:0;top:40px;text-align:center;font-size:190px;line-height:1">☢️</div><div class="bd" style="position:absolute;left:0;right:0;top:270px;text-align:center;font-size:74px;${V.grad(URN)}">УРАН</div>`);
  h+=`<div class="a" style="left:990px;top:545px;width:820px;display:flex;justify-content:center;${ap((t-tf)/0.4)}"><div class="lg pg" style="position:relative;font-size:32px;font-weight:600;gap:14px;padding:14px 30px">🇫🇷 Орано · 2025 оны гэрээ</div></div>`;
  h+=`<div class="a" style="left:990px;top:628px;width:820px;text-align:center;${ap((t-tz)/0.45)}"><div class="meta" style="font-size:24px">Зөөвч-Овоо</div><div class="bd" style="font-size:96px;line-height:1.15;${V.grad(URN)};${ap((t-t90)/0.4)}">≈90 000 тн</div></div>`;
  h+=SRC(1000,836,'Orano · Монцамэ, 2025.01',(t-t90-0.4)/0.4,20);
  return h;
},
c4b1(t,d,si){
  const tu=W(si,'утас'),tc=W(si,'компьютер'),tm=W(si,'моторын'),ts=W(si,'соронзонд'),t7=W(si,'долоон'),t36=W(si,'гурван'),tg=W(si,'гэхдээ');
  let h=HEAD(t,110,170,[['Газрын ховор элемент','bd',96,`color:${VIO}`,0]]);
  h+=[['📱','Утас',tu],['💻','Компьютер',tc],['⚙️','Цахилгаан мотор',tm],['🧲','Хүчтэй соронз',ts]].map(([e,l,at],i)=>ICARD(110+i*432,310,410,250,(t-at)/0.45,e,l,'',VIO,110)).join('');
  h+=V.stat(110,600,(t-t7)/0.45,{v:'7',unit:'томоохон орд',col:VIO,fs:150});
  h+=V.stat(650,600,(t-t36)/0.45,{v:'3.6',unit:'сая тонн исэл',col:VIO,fs:150});
  h+=NODE(1560,690,'⏸️ Бараг олборлоогүй',(t-tg)/0.4,RED,40);
  return h;
},

// ---------------- 5. How big ----------------
c5b0(t,d,si){
  const th=W(si,'хэмжүүр'),t29=W(si,'хорин',1),t91=W(si,'ерэн'),t58=W(si,'тавин');
  let h=HEAD(t,110,170,[['Хэр их вэ?','bd',96,'',0]]);
  h+=V.chip(740,186,'📊 Эдийн засгаар хэмжвэл',(t-th)/0.4,BLU,36);
  const D=[[400,'ДНБ-ий','29%','уул уурхай',0.29,CU,t29],[960,'Экспортын','91%','ашигт малтмал, алт',0.91,GOLD,t91],[1520,'Экспортын','58%','зөвхөн нүүрс',0.58,COAL,t58]];
  D.forEach(([cx,m,v,l,f,c,at])=>{h+=DONUT(cx,540,150,34,f,(t-at)/1.1,c,(t-at+0.2)/0.4);
    h+=`<div class="a" style="left:${cx-200}px;top:470px;width:400px;text-align:center;${ap((t-at)/0.4)}"><div class="meta" style="font-size:24px">${m}</div><div class="bd" style="font-size:84px;line-height:1.1;${V.grad(c)}">${v}</div></div><div class="a bd" style="left:${cx-260}px;top:752px;width:520px;text-align:center;font-size:34px;white-space:nowrap;${ap((t-at-0.2)/0.4)}">${l}</div>`;});
  h+=SRC(1300,820,'USGS · 2023 оны байдлаар',(t-t29)/0.4,20);
  return h;
},
c5b1(t,d,si){
  const tn=W(si,'наяд'),tb=W(si,'баталгаатай'),th=W(si,'хүдэр'),to=W(si,'олборлож'),tz=W(si,'зөөж'),ts=W(si,'зарж'),tm=W(si,'мөнгө',1),tu=W(si,'үнэ');
  let h=HEAD(t,110,170,[['Зарим хэвлэлд:','lt',54,'',0]]);
  h+=V.txt(110,250,'$1 ИХ НАЯД?',(t-tn)/0.4,{col:GOLD,fs:150});
  const sk=eo((t-tb)/0.35);
  h+=`<div class="a bd" style="left:1240px;top:250px;font-size:64px;padding:12px 30px;border:6px solid ${RED};border-radius:16px;color:${RED};transform:rotate(-8deg) scale(${lerp(1.6,1,sk)});opacity:${sk};text-shadow:0 0 20px ${RED}88;box-shadow:0 0 30px ${RED}55">БАТАЛГААГҮЙ</div>`;
  const C=[['⛰️','Хүдэр',th],['⛏️','Олборлох',to],['🚛','Зөөх',tz],['🤝','Зарах',ts],['💵','Мөнгө',tm]];
  C.forEach(([e,l,at],i)=>{const x=170+i*370;h+=V.emo(x,470,150,e,(t-at)/0.4,{bob:0})+`<div class="a bd" style="left:${x-60}px;top:640px;width:270px;text-align:center;font-size:36px;${ap((t-at)/0.4)}">${l}</div>`;
    if(i)h+=ARR(x-210,545,x-30,545,(t-at+0.3)/0.35,'rgba(255,255,255,.6)',5);});
  h+=V.chip(114,740,'🎢 Үнэ нь дэлхийн зах зээлээс хамаарч байнга өөрчлөгддөг',(t-tu)/0.4,GOLD,32);
  return h;
},

// ---------------- 6. Why not rich ----------------
c6b0(t,d,si){
  const t17=W(si,'арван',1),tw=W(si,'дэлхийд'),tg=W(si,'гэтэл'),tu=W(si,'үнэ'),tc=W(si,'хятадын'),tz=W(si,'зогссон'),tr=W(si,'үүнийг'),tx=W(si,'хараал'),tb=W(si,'баялаг');
  const pts=[[2010,6.4],[2011,17.3],[2012,12.3],[2013,11.6],[2014,7.9],[2015,2.4],[2016,1.2]];
  const up=t<t17?lerp(2010,2011,clamp((t+0.3)/(t17+0.3))):lerp(2011,2016,clamp((t-tu+0.6)/(tz-tu+0.8)));
  let h=V.graph(t,1060,230,740,480,pts,up,2010,2016,20,{col:RED,unit:'%',step:5,xl:[2010,2011,2016],vf:44});
  h+=SRC(1064,800,'ДНБ-ий бодит өсөлт · Дэлхийн банк',(t-1)/0.4,20);
  const sw=eo((t-tr+0.3)/0.5);
  let a=HEAD(t,110,170,[['2011 · эдийн засгийн өсөлт','lt',50,'',0]]);
  a+=V.txt(110,240,'17.3%',(t-t17)/0.4,{col:GREEN,fs:170});
  a+=V.chip(114,450,'🚀 Дэлхийд хамгийн хурдан өсөгчдийн нэг',(t-tw)/0.4,GREEN,32);
  a+=V.chip(114,560,'📉 Нүүрс, зэсийн үнэ унав',(t-tu)/0.4,RED,34)+V.chip(114,660,'🇨🇳 Хятадын эрэлт буурав',(t-tc)/0.4,RED,34);
  let b=HEAD(t,110,190,[['Эдийн засагчид үүнийг','lt',50,'',tr]]);
  b+=V.txt(110,270,'БАЯЛГИЙН',(t-tx+0.4)/0.4,{col:RED,fs:120})+V.txt(110,410,'ХАРААЛ',(t-tx)/0.4,{col:RED,fs:150});
  b+=V.chip(114,620,'💎 Баялаг ихтэй улс заримдаа',(t-tb)/0.4,GOLD,32)+`<div class="a lt" style="left:150px;top:700px;font-size:32px;white-space:nowrap;${ap((t-tb-0.3)/0.4)}">баялаг багатай улсаас ч удаан хөгждөг</div>`;
  return h+FADE(1-sw,a)+FADE(sw,b);
},
c6b1(t,d,si){
  const tz=W(si,'зарцуулсан'),tb=W(si,'бэлэн'),tg=W(si,'гадаадаас'),tu=W(si,'унахад'),t17=W(si,'арван'),t55=W(si,'таван'),tp=W(si,'үнийн'),tbo=W(si,'богино'),ts=W(si,'сул'),ta=W(si,'аврал'),tch=W(si,'ачаа');
  const sw=eo((t-tp+0.4)/0.5);
  let a=HEAD(t,110,170,[['Сайн жилүүдэд','lt',54,'',0]]);
  a+=V.chip(114,280,'💸 Хуримтлуулах биш, зарцуулсан',(t-tz)/0.4,RED,36)+V.chip(114,390,'💵 Бэлэн мөнгө тараасан',(t-tb)/0.4,GOLD,36)+V.chip(114,500,'🏦 Гадаадаас их зээл авсан',(t-tg)/0.4,ORA,36);
  a+=V.chip(114,640,'📉 Үнэ унахад → төсөв хүндэрсэн',(t-tu)/0.4,RED,36);
  a+=V.card(1100,220,710,560,(t-t17)/0.45,`<div style="position:absolute;left:0;right:0;top:44px;text-align:center;font-size:120px;line-height:1">🆘</div><div class="meta" style="position:absolute;left:0;right:0;top:200px;text-align:center;font-size:28px">2017 · ОУВС-тай хамтран</div><div class="bd" style="position:absolute;left:0;right:0;top:262px;text-align:center;font-size:92px;line-height:1.1;white-space:nowrap;${V.grad(RED)};${ap((t-t55)/0.4)}">$5.5 тэрбум</div><div class="lt" style="position:absolute;left:0;right:0;top:420px;text-align:center;font-size:36px;${ap((t-t55-0.4)/0.4)}">тусламжийн багц</div>`);
  let b=HEAD(t,110,170,[['Гурав нийлэхэд','lt',54,'',tp]]);
  b+=[['🎢','Үнийн савлагаа',ORA,tp],['⏱️','Богино бодлого',GOLD,tbo],['🏛️','Сул засаглал',RED,ts]].map(([e,l,c,at],i)=>ICARD(110+i*580,280,540,290,(t-at)/0.45,e,l,'',c,130)).join('');
  b+=`<div class="a bd" style="left:110px;top:640px;font-size:70px;white-space:nowrap;${ap((t-ta)/0.4)}">= баялаг аврал биш, <span style="${V.grad(RED)};${ap((t-tch)/0.35)};display:inline-block">АЧАА</span></div>`;
  return FADE(1-sw,a)+FADE(sw,b);
},

// ---------------- 7. Other countries ----------------
c7b0(t,d,si){
  const tb=W(si,'ботсвана'),ty=W(si,'ядуу'),ta=W(si,'алмаз'),tx=W(si,'хурдан'),ts=W(si,'сургууль'),te=W(si,'эмнэлэг'),tz=W(si,'замд'),tn=W(si,'нөөц');
  const v={type:'merc',box:[[-18,-35],[52,37]],rect:[1180,150,640,700]},pu=1+0.25*Math.sin(t*3);
  let h=MAP(v,{'072':{fill:BLU,op:.9,stroke:'#fff',sw:2,glow:14}},(P)=>{let s='';const OR=[25.38,-21.31],k=clamp((t-ta+0.2)/0.4);
    s+=PT(P,OR,20*pu,'#8FD3FF',20,.4*k)+PT(P,OR,9,'#fff',12,k)+LBL(P,OR,'💎 Орапа',-18,-18,26,'#fff',k,'end',800);
    s+=LBL(P,[24,-24.5],'БОТСВАНА',0,60,28,'#fff',clamp((t-tb)/0.4),'middle',800);return s},50);
  h+=HEAD(t,110,170,[['Ботсвана 🇧🇼','bd',100,'',0]]);
  h+=V.chip(114,320,'1966 · 😟 Дэлхийн хамгийн ядуу улсын нэг',(t-ty)/0.4,RED,34);
  h+=V.chip(114,420,'1967 · 💎 Алмаз олдсон',(t-ta)/0.4,BLU,34);
  h+=V.chip(114,520,'≈30 жил · 🚀 Дэлхийд хамгийн хурдан өсөлтийн нэг',(t-tx)/0.4,GREEN,34);
  h+=V.chip(114,660,'🏫 Сургууль',(t-ts)/0.4,GOLD,32)+V.chip(410,660,'🏥 Эмнэлэг',(t-te)/0.4,GOLD,32)+V.chip(700,660,'🛣️ Зам',(t-tz)/0.4,GOLD,32);
  h+=V.chip(114,760,'🏦 Нөөц сан',(t-tn)/0.4,GREEN,32);
  return h;
},
c7b1(t,d,si){
  const tg=W(si,'газрын'),ts=W(si,'санд'),td=W(si,'дэлхий'),tn=W(si,'нэг'),tz=W(si,'засгийн'),t3=W(si,'гурван'),tu=W(si,'үлдсэн');
  let h=HEAD(t,110,170,[['Норвеги 🇳🇴','bd',100,'',0]]);
  h+=V.chip(114,320,'1969 · 🛢️ Газрын тос олсон',(t-tg)/0.4,ORA,34);
  h+=V.chip(114,420,'🏦 Орлогоо тусгай санд хийсэн',(t-ts)/0.4,BLU,34);
  h+=V.chip(114,520,'🌍 Дэлхий даяар хөрөнгө оруулсан',(t-td)/0.4,GREEN,34);
  const ck=eo((t-tn)/1.6);
  h+=`<div class="a" style="left:1000px;top:190px;${ap((t-tn+0.2)/0.4)}"><div class="meta" style="font-size:26px">Сангийн хэмжээ · өнөөдөр</div><div style="display:flex;align-items:baseline;gap:20px;margin-top:10px"><div class="bd" style="font-size:150px;line-height:1;${V.grad(GREEN)}">$${(1.7*ck).toFixed(1)}+</div><div class="lt" style="font-size:46px;white-space:nowrap">их наяд</div></div></div>`;
  const zk=(t-tz)/0.4;
  h+=DONUT(1140,640,120,40,1,(t-tz)/0.8,GREEN,zk)+DONUT(1140,640,120,40,0.03,(t-t3)/0.5,RED,(t-t3)/0.3,0.0001);
  h+=V.chip(1320,560,'≈3% → жил бүр төсөвт',(t-t3)/0.4,RED,34)+V.chip(1320,660,'Үлдсэн нь → ирээдүйн үед',(t-tu)/0.4,GREEN,34);
  h+=SRC(1004,800,'Norges Bank Investment Management',(t-tn)/0.4,20);
  return h;
},

// ---------------- 8. What Mongolia is doing ----------------
c8b0(t,d,si){
  const t16=W(si,'арван'),ti=W(si,'ирээдүйн'),tz=W(si,'зарцуулахгүй'),t24=W(si,'2024'),tu=W(si,'уул');
  const Y=500,X=yr=>300+(yr-2016)/14*1220,lk=eo((t-t16)/2.4);
  let h=HEAD(t,110,170,[['Монгол юу хийж байна?','bd',84,'',0]]);
  h+=`<div class="a" style="left:${X(2016)}px;top:${Y-4}px;width:${1220*lk}px;height:8px;border-radius:4px;background:linear-gradient(90deg,${GREEN},${BLU});box-shadow:0 0 18px ${GREEN}"></div>`;
  const PIN=(yr,at,col,lbl,sub,up)=>{const k=(t-at)/0.4,x=X(yr);return `<div class="a" style="left:${x-18}px;top:${Y-18}px;width:36px;height:36px;border-radius:50%;background:${col};box-shadow:0 0 24px ${col},inset 0 0 0 5px rgba(255,255,255,.6);${ap(k,0)}"></div><div class="a bd" style="left:${x-200}px;top:${Y+(up?-112:40)}px;width:400px;text-align:center;font-size:54px;${ap(k)}">${yr}</div>`+(lbl?`<div class="a" style="left:${x-260}px;top:${Y+(up?-200:112)}px;width:520px;text-align:center;font-size:32px;font-weight:700;line-height:1.2;${ap(k)}">${lbl}${sub?`<div class="lt" style="font-size:26px;opacity:.85">${sub}</div>`:''}</div>`:'')};
  h+=PIN(2016,ti,GREEN,'🏦 Ирээдүйн өв сан','',false);
  h+=PIN(2030,tz,BLU,'🔒 Хүртэл зарцуулахгүй','',false);
  h+=PIN(2024,t24,GOLD,'📜 Үндэсний баялгийн сангийн хууль','',true);
  h+=V.chip(114,760,'⛏️ Уул уурхайн орлогыг нэг дор хуримтлуулах',(t-tu)/0.4,GOLD,34);
  return h;
},
c8b1(t,d,si){
  const ta=W(si,'алхам'),to=W(si,'өмнө'),tb=W(si,'бэлэн'),tn=W(si,'норвеги'),th=W(si,'хатуу'),ti=W(si,'ил'),tl=W(si,'олон');
  let h=HEAD(t,110,170,[['Хууль батлах нь','lt',54,'',0],['ЭХНИЙ АЛХАМ','bd',100,`color:${GOLD}`,ta-0.2]]);
  h+=V.chip(114,430,'⏪ Өмнөх сангууд',(t-to)/0.4,'#9a9aa2',34)+V.chip(114,530,'💵 → голдуу бэлэн мөнгө тараасан',(t-tb)/0.4,RED,34);
  h+=V.chip(114,680,'🇳🇴 Норвеги, 🇧🇼 Ботсванагаас сургамж',(t-tn)/0.4,BLU,32);
  h+=[['✓','Хатуу дүрэм',th],['✓','Ил тод байдал',ti],['✓','Олон жил барих',tl]].map(([c,l,at],i)=>V.card(1060,220+i*190,750,160,(t-at)/0.45,`<div class="bd" style="position:absolute;left:40px;top:50%;transform:translateY(-50%);font-size:80px;${V.grad(GREEN)}">${c}</div><div class="bd" style="position:absolute;left:150px;top:50%;transform:translateY(-50%);font-size:52px;white-space:nowrap">${l}</div>`)).join('');
  return h;
},

// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const tu=W(si,'үнэхээр'),c=[W(si,'зэс'),W(si,'нүүрсний'),W(si,'алт'),W(si,'уран'),W(si,'газрын',1)],tg=W(si,'гэхдээ'),tb=W(si,'баяжуулдаггүй'),th=W(si,'хуримтлуулж'),tz=W(si,'зарцуулах'),ti=W(si,'ирээдүйг');
  const sw=eo((t-tg+0.35)/0.45);
  let a=HEAD(t,110,170,[['Монголын газар доорх баялаг хэр их вэ?','lt',54,'',0]]);
  a+=V.txt(110,270,'ҮНЭХЭЭР ИХ',(t-tu)/0.4,{col:GREEN,fs:170});
  a+=[['🟠 Зэс',CU,110,540],['⚫ Нүүрс',COAL,340,540],['🟡 Алт',GOLD,620,540],['🟢 Уран',URN,840,540],['🟣 Ховор элемент',VIO,1080,540]].map(([l,col,x,y],i)=>V.chip(x,y,l,(t-c[i])/0.35,col,38)).join('');
  let b=V.txt(110,230,'БАЯЛАГ ≠ ХӨГЖИЛ',(t-tg)/0.4,{col:RED,fs:140});
  b+=V.chip(114,450,'🙅 Газар доорх баялаг өөрөө баяжуулдаггүй',(t-tb)/0.4,RED,36);
  b+=V.chip(114,580,'🏦 Хуримтлуулах',(t-th)/0.4,GREEN,40)+V.chip(590,580,'🎯 Ухаалаг зарцуулах',(t-tz)/0.4,GOLD,40);
  b+=V.txt(110,700,'→ ИРЭЭДҮЙГ ШИЙДНЭ',(t-ti)/0.4,{col:GREEN,fs:90});
  return FADE(1-sw,a)+FADE(sw,b);
},
c9b1(t,d,si){return V.outro(t,si,{q:'Баялгийг юунд зарцуулах ёстой вэ? 💬',tq:0,next:['Монгол Улс','2050 онд',' ямар байх вэ?']});},
});
SC.c0b2.sting=true;SC.c9b1.nocap=false;
SC.c1b0.mood=SC.c1b1.mood='#1E5BFF';SC.c1b0.moodOp=SC.c1b1.moodOp=.12;
SC.c2b0.mood=SC.c2b1.mood=SC.c2b2.mood='#C2561A';SC.c2b0.moodOp=SC.c2b1.moodOp=SC.c2b2.moodOp=.16;
SC.c3b0.mood=SC.c3b1.mood='#6a6a78';SC.c3b0.moodOp=SC.c3b1.moodOp=.16;
SC.c4b0.mood=SC.c4b1.mood='#7B4DFF';SC.c4b0.moodOp=SC.c4b1.moodOp=.12;
SC.c5b0.mood=SC.c5b1.mood='#B8860B';SC.c5b0.moodOp=SC.c5b1.moodOp=.14;
SC.c6b0.mood=SC.c6b1.mood='#C00000';SC.c6b0.moodOp=SC.c6b1.moodOp=.18;
SC.c7b0.mood=SC.c7b1.mood='#1f9a50';SC.c7b0.moodOp=SC.c7b1.moodOp=.12;
SC.c8b0.mood=SC.c8b1.mood='#1f9a50';SC.c8b0.moodOp=SC.c8b1.moodOp=.1;
