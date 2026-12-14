// L002 — Мөнгө хэвлээд ядуурлыг арилгаж болохгүй гэж үү?  (16:9 scenes for engine/long/long.html)
const CARD=(x,y,w,h,k,inner,r=30)=>`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;${ap(k)}">${inner}</div>`;
const NOTE=(x,y,w,rot=0,op=1,lbl='₮')=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${w*.46}px;transform:rotate(${rot}deg);opacity:${op};border-radius:${w*.04}px;background:linear-gradient(135deg,#f3efe6,#cfc6b4);box-shadow:0 8px 24px rgba(0,0,0,.45),inset 0 0 0 ${w*.02}px rgba(160,20,20,.55);display:flex;align-items:center;justify-content:center;color:#9e1010;font-weight:800;font-size:${w*.22}px">${lbl}</div>`;
const BREAD=(x,y,s,op=1)=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;opacity:${op}">🍞</div>`;
const LIKESUB=(t,tl,tsb,x,y)=>{const pl=1+0.12*Math.exp(-Math.pow((t-tl-0.25)*7,2)),ps=1+0.12*Math.exp(-Math.pow((t-tsb-0.3)*7,2)),sub=t>tsb+0.3;
  return `<div class="a" style="left:${x}px;top:${y}px;display:flex;gap:24px;${ap((t-tl+0.3)/0.4)}">
   <div class="lg" style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;transform:scale(${pl});${t>tl+0.25?'background:rgba(255,255,255,.22)':''}">👍 ЛАЙК</div>
   <div style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;transform:scale(${ps});background:${sub?'#2a2a2a':'radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%)'};box-shadow:${sub?'inset 0 0 0 1.5px rgba(255,255,255,.4)':'0 0 40px rgba(255,30,20,.55)'}">${sub?'🔔 SUBSCRIBED':'SUBSCRIBE'}</div></div>`;};
const BARS=(t,x,y,items,maxv,at,col=RED,h=380,bw=150,gap=70)=>items.map(([lbl,v],i)=>{const k=eo((t-at-i*0.6)/1.0),bh=h*v/maxv*k;
  return `<div class="a" style="left:${x+i*(bw+gap)}px;top:${y+h-bh}px;width:${bw}px;height:${bh}px;border-radius:14px 14px 4px 4px;background:linear-gradient(${col},rgba(255,31,31,.35));box-shadow:0 0 30px rgba(255,31,31,.35)"></div>
   <div class="bd a" style="left:${x+i*(bw+gap)}px;width:${bw}px;text-align:center;top:${y+h-bh-70}px;font-size:48px;opacity:${k}">${COUNT(Math.round(v*k))}%</div>
   <div class="lt a" style="left:${x+i*(bw+gap)}px;width:${bw}px;text-align:center;top:${y+h+16}px;font-size:30px;opacity:${k}">${lbl}</div>`;}).join('');

Object.assign(SC,{
// ---------------- 0. Hook ----------------
c0b0(t,d,si){
  const ty=W(si,'ядуурал'),te=W(si,'энэ'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  let h='';
  // printing press stream of notes on the right
  for(let i=0;i<14;i++){const p=((t*0.35+i/14)%1);const x=1180+Math.sin(i*2.3)*260+p*120,y=lerp(120,900,p);h+=NOTE(x,y,220,Math.sin(i+t)*25,Math.sin(p*Math.PI)*eo(t/0.8));}
  h+=`<div class="lg a" style="left:1240px;top:90px;width:420px;height:90px;border-radius:20px;${ap(t/0.5)}"><div class="meta" style="position:absolute;left:30px;top:30px;font-size:22px">ТӨВ БАНК · ХЭВЛЭХ МАШИН</div></div>`;
  h+=HEAD(t,120,240,[['Мөнгө хэвлээд','lt',64,'',0.3],['ЯДУУРЛЫГ','bd',140,'',ty-0.3],['АРИЛГАХ УУ?','bd',140,`color:${RED}`,ty]]);
  if(tl)return h+LIKESUB(t,tl,tsb,124,760);
  if(te)h+=pill(124,760,'Олон улс бодитоор туршиж үзсэн',(t-te)/0.5);
  return h;
},
c0b1(t,d){ // brand sting
  const s=lerp(200,520,eo(t/1.2)),o=1-eo((t-d+0.5)/0.5);
  return `<div class="a" style="inset:0;opacity:${o}"><div class="a" style="left:${960-s/2}px;top:${470-s/2}px;width:${s}px;height:${s}px">${STAR(1.3)}</div>
   <img src="../../brand/v2/logo.jpg" class="a logo" style="left:${960-150}px;top:760px;height:110px;${ap((t-0.6)/0.6)}">
   <div class="meta a" style="left:0;right:0;top:900px;text-align:center;font-size:22px;${ap((t-1.1)/0.6)}">Сониуч занг тэтгэж, оюун ухааныг сэргээнэ</div></div>`;
},
// ---------------- 1. What is money ----------------
c1b0(t,d,si){
  const tb=W(si,'баялаг',1);
  const items=['🍞','🥛','👟','💊','🏠'];
  let h=HEAD(t,120,220,[['Мөнгө бол','lt',60,'',0],['ЭРХИЙН БИЧИГ','bd',120,'',0.5]]);
  h+=NOTE(160,560,360,-6,eo((t-0.8)/0.6));
  items.forEach((e,i)=>{const k=eo((t-tb-i*0.35)/0.5);h+=`<div class="a" style="left:${760+i*200}px;top:${560+Math.sin(t*2+i)*8}px;font-size:120px;opacity:${k};transform:scale(${lerp(.6,1,k)})">${e}</div>`;});
  h+=`<div class="a" style="left:560px;top:620px;font-size:90px;color:${RED};${ap((t-tb+0.3)/0.4)}">→</div>`;
  if(tb)h+=pill(760,780,'Жинхэнэ баялаг = бидний үйлдвэрлэдэг зүйл',(t-tb-1)/0.5);
  return h;
},
c1b1(t,d,si){
  const tt=W(si,'талх',1);
  let h=HEAD(t,120,200,[['Жижиг хот','lt',60,'',0]]);
  h+=CARD(120,330,800,460,t/0.5,`<div class="meta" style="position:absolute;left:36px;top:28px;font-size:22px">ДЭЛГҮҮР</div>`);
  for(let i=0;i<10;i++)h+=BREAD(170+(i%5)*145,400+Math.floor(i/5)*170,100,eo((t-0.3-i*0.12)/0.4));
  h+=CARD(1000,330,800,460,(t-0.6)/0.5,`<div class="meta" style="position:absolute;left:36px;top:28px;font-size:22px">ХҮМҮҮСИЙН ГАРТ</div>`);
  for(let i=0;i<10;i++)h+=NOTE(1050+(i%5)*148,420+Math.floor(i/5)*170,128,0,eo((t-0.9-i*0.1)/0.4),'1000');
  h+=`<div class="a" style="left:120px;top:820px;${ap((t-tt)/0.5,20)}"><span class="bd" style="font-size:60px">1 талх = </span><span class="bd" style="font-size:60px;color:${RED}">1 000₮</span></div>`;
  return h;
},
// ---------------- 2. Double money ----------------
c2b0(t,d,si){
  const tn=W(si,'нэмнэ'),tu=W(si,'удалгүй');
  const dbl=eo((t-1.2)/1.2),price=t>tu?2000:t>tn?lerp(1000,2000,eo((t-tn)/(tu-tn+0.01))):1000;
  let h=HEAD(t,120,200,[['Мөнгө','lt',60,'',0],['× 2','bd',140,`color:${RED}`,0.6]]);
  for(let i=0;i<20;i++){const k=i<10?1:dbl;h+=NOTE(1020+(i%5)*150,240+Math.floor(i/5)*120,128,0,k*eo((t-0.2)/0.5),'1000');}
  for(let i=0;i<10;i++)h+=BREAD(140+(i%5)*130,560+Math.floor(i/5)*150,90,eo((t-0.3)/0.5));
  h+=`<div class="lg a" style="left:120px;top:880px;padding:16px 30px;border-radius:999px;${ap((t-tn+0.3)/0.4)}"><span class="lt" style="font-size:34px">Талхны үнэ: </span><span class="bd" style="font-size:44px;color:${t>tn?RED:'#fff'}">${COUNT(Math.round(price/10)*10)}₮</span></div>`;
  h+=`<div class="meta a" style="left:140px;top:500px;font-size:22px;${ap((t-0.4)/0.5)}">ТАЛХ: 10 ХЭВЭЭР</div>`;
  return h;
},
c2b1(t,d,si){
  const ti=W(si,'инфляц'),tb=W(si,'бараа');
  let h=`<div class="a" style="left:0;right:0;top:300px;display:flex;justify-content:center;align-items:center;gap:60px">
   <div class="bd" style="font-size:110px;${ap(t/0.5,30)}">2× мөнгө</div><div class="bd" style="font-size:110px;color:${RED};${ap((t-0.8)/0.4)}">=</div><div class="bd" style="font-size:110px;${ap((t-1.4)/0.5,30)}">2× үнэ</div></div>`;
  h+=`<div class="bd a" style="left:0;right:0;text-align:center;top:520px;font-size:150px;letter-spacing:.06em;${BLUE};${ap((t-ti)/0.6,40)}">ИНФЛЯЦ</div>`;
  if(tb)h+=`<div class="a" style="left:0;right:0;top:760px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;${ap((t-tb)/0.5)}"><i></i>Бараа нэмэгдэлгүй мөнгө нэмэгдвэл → үнэ өснө</div></div>`;
  return h;
},
// ---------------- 3. Zimbabwe ----------------
c3b0(t,d,si){
  const tz=W(si,'эдийн'),tg=W(si,'өглөө');
  const v={type:'merc',box:[[-20,-36],[52,30]],rect:[980,150,820,760]};
  const k=eo((t-0.4)/1);
  let h=MAP(v,{'716':{fill:RED,op:.85*k+.05,glow:20*k,stroke:'#fff',sw:2}},(P)=>LBL(P,[30,-19],'ЗИМБАБВЕ',40,8,26,'#fff',k),40,{land:'rgba(255,255,255,.12)'});
  const val=t<tz?0:79.6*Math.pow(eo((t-tz-0.5)/2.5),2);
  h+=HEAD(t,120,200,[['Зимбабве · 2008','lt',56,'',0.2]]);
  h+=`<div class="a" style="left:120px;top:330px;${ap((t-tz)/0.5,30)}"><div class="meta" style="font-size:22px">Нэг сарын инфляц (2008.11, Hanke)</div><div class="bd" style="font-size:170px;line-height:1;color:${RED};margin-top:14px">${val.toFixed(1)}</div><div class="bd" style="font-size:64px">ТЭРБУМ %</div></div>`;
  if(tg)h+=pill(124,800,'Өглөөний талх орой хэд дахин үнэтэй',(t-tg)/0.5);
  return h;
},
c3b1(t,d,si){
  const tc=W(si,'эцэст');
  const z=Math.min(14,Math.floor(eo((t-0.5)/3)*14));
  let h=HEAD(t,120,180,[['Зимбабве · 2009','lt',56,'',0]]);
  h+=`<div class="a" style="left:120px;top:300px;width:1680px;height:380px;border-radius:26px;background:linear-gradient(135deg,#f3efe6,#cfc6b4);box-shadow:0 20px 60px rgba(0,0,0,.5),inset 0 0 0 10px rgba(160,20,20,.5);${ap(t/0.6,30)}">
   <div style="position:absolute;left:60px;top:40px;color:#7a1010;font-weight:800;font-size:40px">RESERVE BANK · ZIMBABWE</div>
   <div style="position:absolute;left:60px;top:130px;color:#9e1010;font-weight:800;font-size:${z>11?118:130}px;letter-spacing:-.02em">1${'0'.repeat(z)}</div>
   <div style="position:absolute;right:60px;bottom:40px;color:#7a1010;font-weight:800;font-size:44px">DOLLARS</div></div>`;
  if(tc)h+=pill(124,760,'Хүмүүс Зимбабве долларыг хэрэглэхээ больсон',(t-tc)/0.5);
  return h;
},
// ---------------- 4. Germany 1923 ----------------
c4b0(t,d,si){
  const ta=W(si,'арваннэгдүгээр'),tk=W(si,'хүмүүс');
  const p=t<ta?163:Math.round(163*Math.pow(233e9/163,eo((t-ta)/2.5)));
  let h=HEAD(t,120,200,[['Герман · 1923','lt',56,'',0],['1 кг талх','bd',96,'',0.5]]);
  h+=`<div class="a" style="left:120px;top:440px;${ap((t-0.8)/0.5,30)}"><div class="meta" style="font-size:22px">${t<ta?'1-Р САР':'11-Р САР'}</div><div class="bd" style="font-size:${p>1e9?110:150}px;line-height:1.05;color:${t<ta?'#fff':RED}">${COUNT(p)}</div><div class="lt" style="font-size:48px">марк</div></div>`;
  h+=`<div class="a" style="left:1240px;top:${300+Math.sin(t*3)*6}px;font-size:300px;${ap((t-tk)/0.5,30)}">🛒</div>`;
  for(let i=0;i<6;i++)h+=NOTE(1300+(i%3)*90,330+Math.floor(i/3)*50,150,(i*13)%30-15,eo((t-tk-0.3-i*0.1)/0.4),'М');
  return h;
},
c4b1(t,d,si){
  const th=W(si,'хуримтлалаа');
  let h=`<div class="a" style="left:0;right:0;top:250px;text-align:center"><div class="bd" style="font-size:120px;${ap(t/0.5,30)}">1 $ =</div>
   <div class="bd" style="font-size:150px;color:${RED};margin-top:20px;${ap((t-0.8)/0.6,30)}">4 200 000 000 000</div><div class="lt" style="font-size:56px;${ap((t-1.3)/0.5)}">марк · 1923 оны 11-р сар</div></div>`;
  if(th)h+=`<div class="a" style="left:0;right:0;top:780px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;${ap((t-th)/0.5)}"><i></i>Хуримтлал 2 жилд үнэгүйдсэн</div></div>`;
  return h;
},
// ---------------- 5. Mongolia 1992 ----------------
c5b0(t,d,si){
  const ty=W(si,'үнэ'),td=W(si,'дараа');
  const v={type:'merc',box:[[86,40],[122,53]],rect:[980,230,820,520]};
  let h=MAP(v,{[MN]:{fill:RED,op:.85,glow:20,stroke:'#fff',sw:2}},null,40,{land:'rgba(255,255,255,.12)'});
  h=`<div class="a" style="inset:0;opacity:${.35+.65*(1-eo((t-ty)/1))}">${h}</div>`;
  h+=HEAD(t,120,180,[['Монгол · шилжилтийн үе','lt',56,'',0]]);
  h+=BARS(t,1100,330,[['1992',325.5],['1993',268]],330,ty,RED,400,220,120);
  h+=`<div class="a" style="left:120px;top:340px;${ap((t-ty)/0.5,30)}"><div class="meta" style="font-size:22px">Жилийн инфляц, 1992</div><div class="bd" style="font-size:180px;line-height:1;color:${RED}">325%</div></div>`;
  if(td)h+=pill(124,640,'1993 онд: 268%',(t-td)/0.5);
  return h;
},
c5b1(t,d,si){
  const tu=W(si,'үйлдвэрлэл'),to=W(si,'олон');
  let h=HEAD(t,120,200,[['Бараа цөөн,','lt',60,'',0],['мөнгө их','bd',120,`color:${RED}`,0.5]]);
  h+=CARD(1000,220,800,560,(t-0.3)/0.5,`<div class="meta" style="position:absolute;left:36px;top:28px;font-size:22px">ДЭЛГҮҮРИЙН ТАВИУР</div>${[0,1,2].map(r=>`<div style="position:absolute;left:40px;right:40px;top:${170+r*150}px;height:6px;background:rgba(255,255,255,.3)"></div>`).join('')}<div style="position:absolute;left:90px;top:95px;font-size:70px;opacity:${1-eo((t-tu)/1.5)}">🥫🥫</div><div style="position:absolute;left:420px;top:245px;font-size:70px;opacity:${1-eo((t-tu-0.5)/1.5)}">🍞</div>`);
  if(to)h+=pill(124,560,'Олон айлын хадгаламж үнэгүйдсэн',(t-to)/0.5);
  return h;
},
// ---------------- 6. How to get rich ----------------
c6b0(t,d,si){
  const tm=W(si,'мөнгө'),tn=W(si,'нэг');
  const icons=[['🏭','Үйлдвэр'],['🌾','Ферм'],['🎓','Боловсрол'],['💻','Технологи']];
  let h=HEAD(t,120,200,[['Улсыг баяжуулдаг нь','lt',60,'',0],['ҮЙЛДВЭРЛЭЛ','bd',130,BLUE,tm+0.4]]);
  icons.forEach(([e,l],i)=>h+=CARD(120+i*430,480,380,300,(t-tm-0.8-i*0.4)/0.5,`<div style="position:absolute;left:0;right:0;top:40px;text-align:center;font-size:120px">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:30px;text-align:center;font-size:40px">${l}</div>`));
  if(tn)h+=pill(124,820,'2× бүтээмж → жинхэнэ өсөлт',(t-tn)/0.5,'#3BD16F');
  return h;
},
c6b1(t,d,si){
  const tt=W(si,'тэд');
  const g=eo((t-tt)/1.2),ang=lerp(-70,-8,g)+Math.sin(t*2)*2*g;
  let h=HEAD(t,120,200,[['Төв банкны зорилго','lt',60,'',0],['ТОГТВОРТОЙ ҮНЭ','bd',110,'',0.6]]);
  h+=`<div class="a" style="left:1080px;top:260px;width:640px;height:400px;${ap((t-0.4)/0.5,30)}"><svg viewBox="0 0 640 400" width="100%" height="100%">
   <path d="M60 340 A260 260 0 0 1 580 340" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="44"/>
   <path d="M60 340 A260 260 0 0 1 200 110" fill="none" stroke="#2F8CFF" stroke-width="44"/><path d="M260 86 A260 260 0 0 1 380 86" fill="none" stroke="#3BD16F" stroke-width="44"/><path d="M440 110 A260 260 0 0 1 580 340" fill="none" stroke="${RED}" stroke-width="44"/>
   <line x1="320" y1="340" x2="${320+230*Math.cos((ang-90)*Math.PI/180)}" y2="${340+230*Math.sin((ang-90)*Math.PI/180)}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="320" cy="340" r="20" fill="#fff"/></svg></div>`;
  if(tt)h+=pill(124,620,'Мөнгөний хэмжээ ↔ эдийн засгийн өсөлт',(t-tt)/0.5);
  return h;
},
// ---------------- 7. Conclusion ----------------
c7b0(t,d,si){
  const tu=W(si,'үгүй'),tj=W(si,'жинхэнэ');
  let h=`<div class="a" style="left:120px;top:220px"><div class="lt" style="font-size:56px;${ap(t/0.5)}">Мөнгө хэвлээд баяжих уу?</div>
   <div class="bd" style="font-size:200px;color:${RED};line-height:1.05;${ap((t-tu)/0.4,30)}">ҮГҮЙ.</div></div>`;
  if(tj)h+=`<div class="a" style="left:120px;top:620px;${ap((t-tj)/0.6,30)}"><div class="lt" style="font-size:44px">Мөнгө бол зөвхөн тоо.</div><div class="bd" style="font-size:72px;margin-top:10px">Баялаг = <span style="${BLUE}">бидний бүтээдэг зүйл</span></div></div>`;
  h+=NOTE(1300,260,420,8,eo(t/0.6)*(1-0.5*eo((t-tj)/1)));
  return h;
},
c7b1(t,d,si){
  const tm=W(si,'биднийг'),END=T.duration-T.scenes[si].start;
  const s=320*eo((t-tm+0.3)/0.8);
  if(t<END+0.3)return `<div class="lg a" style="left:120px;top:300px;width:900px;padding:34px 40px;border-radius:30px;display:flex;align-items:center;gap:26px;${ap(t/0.5)}">
      <div style="flex:1"><div class="meta" style="font-size:20px">Дараагийн бичлэг</div><div class="lt" style="font-size:40px;margin-top:12px;line-height:1.2;white-space:normal">Допамин бидний амьдралыг <b style="font-weight:800">хэрхэн удирддаг</b> вэ?</div></div>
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
