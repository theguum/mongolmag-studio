// L012 — Чингис хааны булш яагаад олдохгүй байна вэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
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
const WV={type:'merc',box:[[88,33],[122,53]],rect:[1000,200,820,620]};
const MNF={fill:'#3a56c8',op:.42,stroke:'rgba(255,255,255,.75)',sw:2,glow:10};
const MNMAP=(v,extra)=>MAP(v,{[MN]:MNF},extra,50);
const WMAP=(extra)=>MAP(WV,{[MN]:MNF,[CN]:{fill:'#8a8fa8',op:.16,stroke:'rgba(255,255,255,.35)',sw:1.5,glow:0}},extra,50);
const BK=[109.0,48.75],AV=[109.16,47.1],OK=[110.2,48.4],ORD=[109.77,39.37],XX=[106.2,38.5],LP=[106.2,35.6];
const QM=(P,p,t,k=1)=>{const c=P(p),s=1+.08*Math.sin(t*3);return `<text x="${c[0]}" y="${c[1]+40*s}" text-anchor="middle" font-size="${120*s}" font-weight="800" fill="#FFD21A" opacity="${clamp(k)}" style="filter:drop-shadow(0 0 24px #FFD21A)">?</text>`};
const ZONE=(P,p,t,k,col=GOLD,r=74)=>PT(P,p,r*eo(clamp(k))*(1+.04*Math.sin(t*2.4)),col,30,.3*clamp(k))+PT(P,p,9,'#fff',14,clamp(k));

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tb=W(si,'булш'),t8=W(si,'найман'),ts=W(si,'хиймэл'),tr=W(si,'радар'),td=W(si,'дрон'),to=W(si,'олдоогүй');
  let h=MNMAP(MNV,(P)=>ZONE(P,BK,t,(t-tb)/0.8,GOLD,90)+QM(P,BK,t,(t-tb)/0.5));
  h+=HEAD(t,110,150,[['Дэлхийн талыг эзэлсэн хүн','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'БУЛШ ХААНА ВЭ?',(t-tb)/0.45,{col:GOLD,fs:104});
  h+=V.chip(114,400,'⏳ 800 жил өнгөрсөн',(t-t8)/0.4,GOLD,44);
  h+=V.chip(114,530,'🛰️ Хиймэл дагуул',(t-ts)/0.4,BLU,40)+V.chip(114,640,'📡 Радар',(t-tr)/0.4,BLU,40)+V.chip(420,640,'🚁 Дрон',(t-td)/0.4,BLU,40);
  h+=V.chip(114,790,'❌ Олдоогүй хэвээр',(t-to)/0.4,RED,46);
  return h;
},
c0b1(t,d,si){
  const tn=W(si,'нууц'),ty=W(si,'яагаад');
  let h=HEAD(t,110,150,[['Санамсаргүй хэрэг биш','lt',54,'',-0.6]]);
  h+=V.emo(1380,280,330,'🤫',(t+0.2)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.txt(110,300,'ТҮҮХИЙН ХАМГИЙН',(t-tn+1.6)/0.45,{fs:92})+V.txt(110,410,'САЙН ХАДГАЛСАН НУУЦ',(t-tn+1.2)/0.45,{col:GOLD,fs:92});
  h+=V.chip(114,640,'❓ Яагаад олдохгүй байна вэ?',(t-ty)/0.4,RED,50);
  return h;
},
c0b2(t,d){return STING(t,d);},
// ---------------- 1. 1227 ----------------
c1b0(t,d,si){
  const tt=W(si,'тангуд'),tj=W(si,'жар'),tn=W(si,'наймдугаар');
  const k=eio(clamp((t-tt)/3));
  let h=WMAP((P,path)=>LINE(path,[[107.5,47.5],[105,43],XX],k,RED,5)+PT(P,XX,14,RED,24,clamp((t-tt)/0.5))+LBL(P,XX,'ТАНГУД УЛС',24,8,30,'#fff',clamp((t-tt)/0.5),'start',800));
  h+=V.stat(110,150,(t+0.3)/0.45,{meta:'ЗУН',v:'1227',unit:'он',col:GOLD,fs:170});
  h+=V.chip(114,480,'⚔️ Тангуд улсыг дайлж явсан',(t-tt)/0.4,RED,42);
  h+=V.chip(114,600,'👤 60 гаруй настай',(t-tj)/0.4,BLU,42);
  h+=V.chip(114,720,'🕯️ 8-р сард нас барсан',(t-tn)/0.4,GOLD,42);
  return h;
},
c1b1(t,d,si){
  const tm=W(si,'мориноос'),to=W(si,'өвчилсөн'),tt=W(si,'тэнгэрт');
  let h=HEAD(t,110,150,[['Юунаас болж нас барсан бэ?','lt',54,'',-0.6]]);
  h+=V.txt(110,222,'БАТТАЙ МЭДЭХГҮЙ',(t-0.9)/0.45,{col:RED,fs:100});
  h+=ROW3([['🐎','Мориноос унасан','гэдэг',GOLD,tm],['🤒','Өвчилсөн','ч гэдэг',VIO,to],['📜','«Тэнгэрт халив»','Монголын нууц товчоо',BLU,tt]],t,380,540,340);
  return h;
},
c1b2(t,d,si){
  const tu=W(si,'өгөдэй'),tm=W(si,'миний'),tn=W(si,'нийслэл');
  let h=HEAD(t,110,150,[['Сүүлчийн захиас','lt',54,'',-0.6]]);
  h+=NODE(330,300,'👑 Чингис хаан',(t+0.2)/0.4,GOLD,44)+ARR(580,300,800,300,(t-tu+0.3)/0.5,GOLD)+NODE(1060,300,'Өгөдэй · 3 дахь хүү',(t-tu)/0.4,BLU,44)+V.chip(1370,268,'Залгамжлагч',(t-tu-0.5)/0.4,GREEN,38);
  h+=`<div class="a bd" style="left:110px;top:450px;font-size:76px;line-height:1.15;white-space:nowrap;${ap((t-tm)/0.45)}">«Миний үхлийг <span style="${V.grad(RED)}">дайсанд бүү мэдэгд</span>»</div>`;
  h+=V.chip(114,680,'🤫 Нийслэл бууж өгөх хүртэл үхлийг нь нууцалсан',(t-tn)/0.4,GOLD,44);
  return h;
},
// ---------------- 2. Secret burial ----------------
c2b0(t,d,si){
  const ts=W(si,'сурвалж'),tt=W(si,'тэмдэггүй');
  const k=eio(clamp((t+0.2)/4));
  let h=WMAP((P,path)=>LINE(path,[XX,[106.5,42],[108,46],BK],k,GOLD,5)+PT(P,XX,10,'#fff',14,1)+ZONE(P,BK,t,(t-3.6)/0.8,GOLD,60)+QM(P,BK,t,(t-4)/0.5));
  h+=HEAD(t,110,150,[['Шарилыг эх нутаг руу нь','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'ХААНА ОРШУУЛСАН БЭ?',(t-2.6)/0.45,{col:GOLD,fs:76});
  h+=V.chip(114,480,'📜 Нэг ч сурвалж бичиж үлдээгээгүй',(t-ts)/0.4,RED,40);
  h+=V.chip(114,610,'🤫 Тэмдэггүй, нууц газарт оршуулдаг ёс',(t-tt)/0.4,GOLD,40);
  return h;
},
c2b1(t,d,si){
  const tg=W(si,'гүн'),tt=W(si,'тэгшилдэг'),to=W(si,'өвс'),tn=W(si,'тонуулаас');
  let h=HEAD(t,110,150,[['Тал нутгийн эртний ёс','lt',54,'',-0.6]]);
  h+=ROW3([['⛏️','Гүн нүх ухна','1-р алхам',GOLD,tg],['🟫','Газрыг тэгшилнэ','2-р алхам',ORA,tt],['🌱','Өвс ургана','Ялгах аргагүй болно',GREEN,to]],t,240,540,340);
  h+=ARR(660,410,680,410,(t-tt+0.3)/0.4)+ARR(1240,410,1260,410,(t-to+0.3)/0.4);
  h+=V.chip(114,690,'🛡️ Булшийг тонуулаас хамгаалах хамгийн найдвартай арга',(t-tn)/0.4,BLU,44);
  return h;
},
c2b2(t,d,si){
  const a=W(si,'цувааг'),b=W(si,'мянган'),c=W(si,'голын'),tb=W(si,'батлагдаагүй'),tz=W(si,'зориуд');
  const dim=1-.55*clamp((t-tb)/0.5);
  let h=HEAD(t,110,150,[['Олон домог үүссэн','lt',54,'',-0.6]]);
  h+=FADE(dim,ROW3([['⚔️','Харсан хүнийг хороосон','гэдэг',RED,a],['🐎','1000 адуу давхиулсан','гэдэг',GOLD,b],['🌊','Голыг дээгүүр нь урсгасан','гэдэг',BLU,c]],t,220,540,330));
  h+=V.chip(114,610,'⚠️ Хожим бичигдсэн домог — аль нь ч батлагдаагүй',(t-tb)/0.4,RED,42);
  h+=V.txt(110,720,'БУЛШИЙГ ЗОРИУД НУУСАН',(t-tz)/0.45,{col:GOLD,fs:100});
  return h;
},
c2b3(t,d,si){
  const tl=W(si,'лайк'),tsb=W(si,'бүртгүүл');
  let h=HEAD(t,110,200,[['Ийм түүх сонирхолтой байна уу?','lt',60,'',-0.5]]);
  h+=V.likesub(t,tl,tsb,114,460,56);
  return h;
},
// ---------------- 3. Ikh Khorig ----------------
c3b0(t,d,si){
  const ti=W(si,'их'),t2=W(si,'хоёр'),tj=W(si,'жирийн');
  let h=MNMAP(MNV,(P)=>ZONE(P,BK,t,(t-ti)/0.8,RED,70)+LBL(P,BK,'ИХ ХОРИГ',0,-92,34,'#fff',clamp((t-ti)/0.5),'middle',800));
  h+=HEAD(t,110,150,[['Хэнтийн нуруунд','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'ИХ ХОРИГ',(t-ti)/0.45,{col:RED,fs:120});
  h+=V.stat(110,400,(t-t2)/0.45,{meta:'ТАЛБАЙ',v:'≈240',unit:'км²',col:GOLD,fs:150});
  h+=V.chip(114,740,'🚫 Жирийн хүн орохыг хориглодог байсан',(t-tj)/0.4,RED,40);
  return h;
},
c3b1(t,d,si){
  const tu=W(si,'үе'),ta=W(si,'алба'),tc=W(si,'цэргийн'),tz=W(si,'зөвшөөрөлгүй');
  let h=HEAD(t,110,150,[['Хоригийг хэн сахьсан бэ?','lt',54,'',-0.6]]);
  h+=V.txt(110,222,'УРИАНХАЙН ДАРХАД',(t-0.8)/0.45,{col:GOLD,fs:100});
  h+=V.emo(1400,300,300,'🛡️',(t-0.6)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,400,'👥 Үе дамжин сахьсан',(t-tu)/0.4,BLU,42);
  h+=V.chip(114,520,'✅ Алба татвараас чөлөөлсөн',(t-ta)/0.4,GREEN,42);
  h+=V.chip(114,640,'✅ Цэргийн албанаас чөлөөлсөн',(t-tc)/0.4,GREEN,42);
  h+=V.chip(114,760,'⚠️ Зөвшөөрөлгүй орвол цаазалдаг байсан гэдэг',(t-tz)/0.4,RED,42);
  return h;
},
c3b2(t,d,si){
  const ts=W(si,'социализмын'),tg=W(si,'гадаадын');
  let h=HEAD(t,110,150,[['Хаалттай хэвээр байсан','lt',54,'',-0.6]]);
  h+=TL(t,160,470,1600,[[0.1,'XIII зуун','Их хориг тогтсон',GOLD,-0.2],[0.52,'XX зуун','Тусгай хамгаалалттай<br>хаалттай бүс',RED,ts],[0.9,'1990-ээд','Гадаадын судлаачид<br>орж эхэлсэн',GREEN,tg]],88);
  return h;
},
// ---------------- 4. Burkhan Khaldun ----------------
c4b0(t,d,si){
  const tb=W(si,'бурхан'),tz=W(si,'залуу'),tt=W(si,'тахисан');
  let h=MNMAP(MNV,(P)=>ZONE(P,BK,t,(t+0.2)/0.8,RED,70)+LBL(P,BK,'БУРХАН ХАЛДУН',0,-96,32,'#fff',clamp((t-tb)/0.5),'middle',800));
  h+=HEAD(t,110,150,[['Их хоригийн төвд','lt',50,'',-0.6]]);
  h+=V.txt(110,212,'БУРХАН ХАЛДУН',(t-tb)/0.45,{col:GOLD,fs:96});
  h+=V.chip(114,440,'🏃 Залуу Тэмүжин энд нуугдаж амь гарсан',(t-tz)/0.4,BLU,38);
  h+=V.chip(114,570,'🙏 Насан туршдаа тахисан',(t-tt)/0.4,GOLD,42);
  h+=SRC(118,690,'Эх сурвалж: Монголын нууц товчоо',(t-tt-0.6)/0.4,26);
  return h;
},
c4b1(t,d,si){
  const ti=W(si,'ихэнх'),t2=W(si,'хоёр'),tg=W(si,'гэхдээ');
  let h=HEAD(t,110,150,[['Ихэнх судлаач: булш энэ уулын орчимд','lt',54,'',-0.6]]);
  h+=V.emo(1380,260,300,'⛰️',(t+0.2)/0.5,{glow:'rgba(80,170,255,.2)'});
  h+=V.stat(110,240,(t-t2)/0.45,{meta:'ЮНЕСКО · ДЭЛХИЙН ӨВ',v:'2015',unit:'он',col:BLU,fs:170});
  h+=V.txt(110,640,'ГЭХДЭЭ УУЛЫН ХААНА?',(t-tg)/0.45,{col:RED,fs:104});
  return h;
},
// ---------------- 5. Searchers ----------------
c5b0(t,d,si){
  const tm=W(si,'мянга'),tr=W(si,'радар'),tn=W(si,'нисдэг'),tb=W(si,'бүртгэсэн'),to=W(si,'олдоогүй');
  let h=HEAD(t,110,150,[['Хайх оролдлого олон удаа гарсан','lt',54,'',-0.6]]);
  h+=V.stat(110,220,(t-tm)/0.45,{meta:'МОНГОЛ · ЯПОН — «ГУРВАН ГОЛ» ТӨСӨЛ',v:'1990–93',col:GOLD,fs:150});
  h+=V.chip(114,540,'📡 Газар нэвтрэх радар',(t-tr)/0.4,BLU,42)+V.chip(780,540,'🚁 Нисдэг тэрэг',(t-tn)/0.4,BLU,42);
  h+=V.chip(114,660,'✅ Олон эртний булш бүртгэсэн',(t-tb)/0.4,GREEN,42);
  h+=V.chip(114,780,'❌ Хааных нь олдоогүй',(t-to)/0.4,RED,46);
  return h;
},
c5b1(t,d,si){
  const tu=W(si,'өглөгчийн'),te=W(si,'эртний'),tb=W(si,'баримт'),tn=W(si,'нутгийн');
  let h=MNMAP(MNV,(P)=>ZONE(P,OK,t,(t-tu)/0.8,GOLD,44)+LBL(P,OK,'ӨГЛӨГЧИЙН ХЭРЭМ',0,-66,28,'#fff',clamp((t-tu)/0.5),'middle',800));
  h+=V.stat(110,140,(t+0.2)/0.45,{meta:'АМЕРИКИЙН ЭКСПЕДИЦ · МОРИ КРАВИЦ',v:'2001',unit:'он',col:GOLD,fs:150});
  h+=V.chip(114,480,'✅ Эртний булшнууд олдсон',(t-te)/0.4,GREEN,40);
  h+=V.chip(114,600,'❌ Чингис хааных гэх баримтгүй',(t-tb)/0.4,RED,40);
  h+=V.chip(114,720,'✋ Нутгийнхан эсэргүүцэж, ажил зогссон',(t-tn)/0.4,GOLD,40);
  return h;
},
c5b2(t,d,si){
  const ta=W(si,'аваргад'),tb=W(si,'булш'),tt=W(si,'таамаг',1);
  let h=MNMAP(MNV,(P)=>ZONE(P,AV,t,(t-ta)/0.8,GREEN,40)+LBL(P,AV,'АВАРГА',0,-60,30,'#fff',clamp((t-ta)/0.5),'middle',800));
  h+=V.stat(110,140,(t+0.2)/0.45,{meta:'МОНГОЛ · ЯПОНЫ АРХЕОЛОГИЧИД',v:'2004',unit:'он',col:GOLD,fs:150});
  h+=V.chip(114,480,'🏛️ Чингис хааны ордны туурь',(t-ta)/0.4,GREEN,42);
  h+=V.chip(114,600,'❓ Булш холгүй байж магадгүй',(t-tb)/0.4,GOLD,42);
  h+=V.chip(114,720,'Таамаг хэвээрээ үлдсэн',(t-tt)/0.4,RED,42);
  return h;
},
// ---------------- 6. From space ----------------
c6b0(t,d,si){
  const ta=W(si,'альберт'),tn=W(si,'наян'),tv=W(si,'арван'),tu=W(si,'ухахгүйгээр');
  let h=HEAD(t,110,150,[['Хамгийн сонирхолтой оролдлого — 2010 он','lt',54,'',-0.6]]);
  h+=V.emo(1500,180,220,'🛰️',(t+0.2)/0.5,{glow:'rgba(80,170,255,.25)'});
  h+=V.chip(114,240,'👤 Судлаач Альберт Лин',(t-ta)/0.4,BLU,42)+V.chip(800,240,'⛏️ Газар огт ухахгүй',(t-tu)/0.4,GREEN,42);
  h+=V.stat(110,400,(t-tn)/0.45,{meta:'ХИЙМЭЛ ДАГУУЛЫН ЗУРАГ',v:'84 000',col:GOLD,fs:160});
  h+=V.stat(1000,400,(t-tv)/0.45,{meta:'САЙН ДУРЫН ХҮН',v:'10 000+',col:BLU,fs:160});
  return h;
},
c6b1(t,d,si){
  const t2=W(si,'хоёр'),t5=W(si,'тавин'),th=W(si,'хүрэл'),tx=W(si,'харин');
  let h=HEAD(t,110,150,[['Үр дүн','lt',54,'',-0.6]]);
  h+=V.stat(110,210,(t-t2)/0.45,{meta:'ТЭМДЭГЛЭГЭЭ',v:'2.3',unit:'сая',col:BLU,fs:170});
  h+=ARR(840,350,1040,350,(t-t5+0.3)/0.5,GOLD,8);
  h+=V.stat(1120,210,(t-t5)/0.45,{meta:'ГАЗАР ДЭЭР НЬ ШАЛГАСАН ЦЭГ',v:'55',col:GOLD,fs:170});
  h+=V.chip(114,600,'🏺 Хүрэл зэвсгийн үе → Монголын үе: олон дурсгал олдсон',(t-th)/0.4,GREEN,40);
  h+=V.chip(114,730,'❌ Хааны булш олдоогүй',(t-tx)/0.4,RED,46);
  h+=SRC(118,860,'Эх сурвалж: Lin нар, PLOS ONE (2014)',(t-t5-0.6)/0.4,24);
  return h;
},
c6b2(t,d,si){
  const n=[W(si,'чингис'),W(si,'өгөдэй'),W(si,'гүюг'),W(si,'мөнх'),W(si,'хубилай')],tn=W(si,'нэгнийх'),ty=W(si,'нууцлах');
  let h=HEAD(t,110,150,[['Зөвхөн Чингис хаан биш','lt',54,'',-0.6]]);
  ['Чингис','Өгөдэй','Гүюг','Мөнх','Хубилай'].forEach((s,i)=>{const x=260+i*350,a=(t-n[i])/0.4;h+=NODE(x,330,'👑 '+s,a,GOLD,40)+`<div class="a bd" style="left:${x-60}px;top:400px;width:120px;text-align:center;font-size:110px;line-height:1;${V.grad(RED)};${ap((t-tn-i*0.08)/0.4)}">?</div>`});
  h+=V.txt(110,590,'НЭГНИЙХ НЬ Ч ОЛДООГҮЙ',(t-tn)/0.45,{col:RED,fs:100});
  h+=V.chip(114,760,'🤫 Нууцлах ёс бүгдэд нь үйлчилсэн',(t-ty)/0.4,GOLD,44);
  return h;
},
// ---------------- 7. Ordos ----------------
c7b0(t,d,si){
  const to=W(si,'ордост'),tb=W(si,'булш'),tn=W(si,'найман'),ts=W(si,'шарил');
  let h=WMAP((P)=>ZONE(P,ORD,t,(t-to)/0.8,GOLD,40)+LBL(P,ORD,'ОРДОС',0,-60,32,'#fff',clamp((t-to)/0.5),'middle',800)+QM(P,BK,t,(t-to)/0.5));
  h+=HEAD(t,110,150,[['Ордос дахь Чингис хааны онгон','lt',46,'',-0.6]]);
  h+=V.txt(110,212,'БУЛШ БИШ',(t-tb)/0.45,{col:RED,fs:120});
  h+=V.chip(114,470,'⛺ Найман цагаан гэр · эд зүйлс',(t-tn)/0.4,GOLD,40);
  h+=V.chip(114,590,'🙏 Тахидаг дурсгалын газар',(t-tn-1.6)/0.4,BLU,40);
  h+=V.chip(114,730,'❌ Тэнд шарил байхгүй',(t-ts)/0.4,RED,46);
  return h;
},
c7b1(t,d,si){
  const tn=W(si,'нүүдлийн'),td=W(si,'дархадууд'),tm=W(si,'мянга'),tt=W(si,'тахилга');
  let h=HEAD(t,110,150,[['Найман цагаан гэр','lt',54,'',-0.6]]);
  for(let i=0;i<8;i++)h+=V.emo(120+i*210,210,150,'⛺',(t-0.2-i*0.12)/0.4,{bob:6});
  h+=V.chip(114,460,'🐫 Хааныг тахих нүүдлийн сүм',(t-tn)/0.4,GOLD,42);
  h+=V.chip(114,580,'🛡️ Ордосын Дархадууд олон зуун жил сахьсан',(t-td)/0.4,BLU,42);
  h+=V.chip(114,700,'🏛️ Одоогийн барилга — 1950-иад он',(t-tm)/0.4,VIO,42);
  h+=V.chip(114,820,'🔥 Тахилга өнөөдөр ч үргэлжилж байна',(t-tt)/0.4,GREEN,42);
  return h;
},
// ---------------- 8. Three reasons ----------------
c8b0(t,d,si){
  const tn=W(si,'нэгдүгээрт'),to=W(si,'овоо'),th=W(si,'хөшөө'),tb=W(si,'бичээс'),t8=W(si,'найман');
  let h=BIGN(110,150,'1',(t-tn)/0.4,GOLD)+HEAD(t,320,150,[['Яагаад олдохгүй байна вэ?','lt',46,'',-0.4]]);
  h+=V.txt(320,212,'ОЛДОХГҮЙ БАЙХААР ХИЙСЭН',(t-tn-0.5)/0.45,{col:GOLD,fs:84});
  h+=V.chip(114,440,'❌ Овоо',(t-to)/0.4,RED,48)+V.chip(480,440,'❌ Хөшөө',(t-th)/0.4,RED,48)+V.chip(880,440,'❌ Бичээс',(t-tb)/0.4,RED,48);
  h+=V.emo(1450,400,260,'🌲',(t-t8)/0.5,{glow:'rgba(59,209,111,.2)'});
  h+=V.chip(114,640,'🌲 800 жилд ой ургаж, хөрс тэгширсэн',(t-t8)/0.4,GREEN,44);
  return h;
},
c8b1(t,d,si){
  const tn=W(si,'хоёрдугаарт'),to=W(si,'ой'),tz=W(si,'зам'),ti=W(si,'их');
  let h=MNMAP(MNV,(P)=>ZONE(P,[109.5,48.4],t,(t-tn)/0.8,GOLD,120)+QM(P,[109.5,48.4],t,(t-ti)/0.5));
  h+=BIGN(110,150,'2',(t-tn)/0.4,BLU)+HEAD(t,320,150,[['Хоёрдугаар шалтгаан','lt',46,'',-0.4]]);
  h+=V.txt(320,212,'АСАР ТОМ НУТАГ',(t-tn-0.5)/0.45,{col:BLU,fs:84});
  h+=V.chip(114,460,'🌲 Ой модтой уулархаг нутаг',(t-to)/0.4,GREEN,40);
  h+=V.chip(114,580,'🛣️ Зам багатай',(t-tz)/0.4,GOLD,40);
  h+=V.chip(114,720,'❓ Их хоригийн дотор эсэх нь ч тодорхойгүй',(t-ti)/0.4,RED,38);
  return h;
},
c8b2(t,d,si){
  const tn=W(si,'гуравдугаарт'),tm=W(si,'монголчууд'),th=W(si,'хүндэтгэх'),tc=W(si,'цээртэй'),tz=W(si,'малтлага');
  let h=BIGN(110,150,'3',(t-tn)/0.4,RED)+HEAD(t,320,150,[['Хамгийн чухал шалтгаан','lt',46,'',-0.4]]);
  h+=V.txt(320,212,'ӨӨРСДӨӨ ОЛОХЫГ ХҮСДЭГГҮЙ',(t-tm)/0.45,{col:RED,fs:80});
  h+=V.chip(114,440,'🙏 Хааны хүслийг хүндэтгэх ёстой',(t-th)/0.4,GOLD,44);
  h+=V.chip(114,570,'🪦 Өвөг дээдсийн булшийг хөндөх нь цээртэй',(t-tc)/0.4,VIO,44);
  h+=V.chip(114,700,'🚫 Бурхан Халдун орчимд малтлага зөвшөөрдөггүй',(t-tz)/0.4,RED,44);
  return h;
},
c8b3(t,d,si){
  const ta=W(si,'нэг'),tb=W(si,'нөгөө');
  let h=HEAD(t,110,150,[['Судлаачид ч санал зөрдөг','lt',54,'',-0.6]]);
  h+=ICARD(110,260,820,440,(t-ta)/0.4,'🔎','Олж судлах','Монголын түүхийн тухай их зүйл мэднэ',GOLD,150);
  h+=ICARD(990,260,820,440,(t-tb)/0.4,'🛡️','Ухахгүй хамгаалах','Байрлалыг нь тогтоогоод хамгаалалтад авна',GREEN,150);
  h+=`<div class="a bd" style="left:915px;top:420px;width:90px;text-align:center;font-size:64px;${ap((t-tb)/0.4)}">⚖️</div>`;
  return h;
},
// ---------------- 9. Conclusion ----------------
c9b0(t,d,si){
  const a=[W(si,'зориуд'),W(si,'хайх'),W(si,'тэгээд')],tm=W(si,'магадгүй');
  let h=HEAD(t,110,150,[['Чингис хааны булш','lt',54,'',-0.6]]);
  h+=V.txt(110,222,'ГУРВАН ШАЛТГААН',(t-1.6)/0.45,{col:GOLD,fs:100});
  h+=ROW3([['🤫','Тэмдэггүй оршуулсан','Зориуд нуусан',GOLD,a[0]],['🗺️','Асар том нутаг','Ой, уул, зам багатай',BLU,a[1]],['🛡️','Нууцыг хамгаалсан','Монголчууд өөрсдөө',RED,a[2]]],t,340,540,340);
  h+=`<div class="a bd" style="left:110px;top:730px;font-size:50px;white-space:nowrap;${ap((t-tm)/0.45)}">Алдаа биш — <span style="${V.grad(GOLD)}">800 жил биелсээр байгаа гэрээслэл</span></div>`;
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Хайх уу, орхих уу? 💬',tq:0,next:['Говь яагаад','үлэг гүрвэлийн',' эрдэнэсийн сан бэ?']});},
});
