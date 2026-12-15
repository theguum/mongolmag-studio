// L005 — Монголчууд яагаад цөөхүүлээ вэ?  (16:9 scenes for engine/long/long.html)
const GREEN='#3BD16F',GOLD='#FFD21A',UK='826',FR='250',DE='276';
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



// population line graph. pts [[year,mil]]; draws up to year yr
function GRAPH(t,x,y,w,h,pts,yr,y0,y1,maxv,labels){
  const X=v=>x+(v-y0)/(y1-y0)*w,Y=v=>y+h-v/maxv*h;let d='',last=null;
  for(let i=0;i<pts.length;i++){const [a,b]=pts[i];if(a>yr){const [pa,pb]=pts[i-1];const f=(yr-pa)/(a-pa);last=[yr,pb+(b-pb)*f];d+=`L${X(yr)},${Y(last[1])}`;break;}d+=(i?'L':'M')+`${X(a)},${Y(b)}`;last=[a,b];}
  let s=`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">`;
  for(let g=0;g<=maxv;g+=1)s+=`<line x1="${x}" x2="${x+w}" y1="${Y(g)}" y2="${Y(g)}" stroke="rgba(255,255,255,.08)"/><text x="${x-16}" y="${Y(g)+8}" fill="rgba(255,255,255,.45)" font-size="22" text-anchor="end">${g} сая</text>`;
  for(const yy of labels)s+=`<text x="${X(yy)}" y="${y+h+40}" fill="rgba(255,255,255,.55)" font-size="24" text-anchor="middle">${yy}</text>`;
  s+=`<path d="${d}" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 14px ${RED})"/>`;
  if(last)s+=`<circle cx="${X(last[0])}" cy="${Y(last[1])}" r="12" fill="#fff"/><text x="${X(last[0])-24}" y="${Y(last[1])-28}" fill="#fff" font-size="40" font-weight="800" text-anchor="end">${last[1].toFixed(2)} сая</text>`;
  return s+'</svg>';
}
const POP=[[1918,0.65],[1935,0.74],[1956,0.85],[1969,1.2],[1979,1.6],[1990,2.15],[2000,2.4],[2010,2.65],[2020,3.3],[2024,3.5]];
// person icon grid
function PEOPLE(t,x,y,cols,rows,sz,gap,colorFn,k0){
  let s='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,k=eo((t-k0-i*0.02)/0.3),col=colorFn(i);
    s+=`<svg class="a" style="left:${x+c*(sz+gap)}px;top:${y+r*(sz*1.6+gap)}px;opacity:${k}" width="${sz}" height="${sz*1.6}" viewBox="0 0 10 16"><circle cx="5" cy="3" r="2.6" fill="${col}"/><path d="M1 16V9a4 4 0 0 1 8 0v7z" fill="${col}"/></svg>`;}
  return s;
}


function VB(t,x,y,h,rows,max){return rows.map(([l,v,disp,col,at],i)=>{const k=eo((t-at)/1.0),bh=h*v/max*k;
  return `<div class="a" style="left:${x+i*300}px;top:${y}px;width:220px;height:${h+60}px;${ap((t-at+0.2)/0.4)}"><div class="bd" style="position:absolute;left:-40px;right:-40px;top:${h-bh-60}px;text-align:center;font-size:44px;color:${col=='rgba(255,255,255,.55)'?'#fff':col}">${disp}</div><div style="position:absolute;left:0;right:0;top:${h-bh}px;height:${bh}px;border-radius:16px;background:${col}"></div><div class="bd" style="position:absolute;left:0;right:0;top:${h+14}px;text-align:center;font-size:32px">${l}</div></div>`;}).join('');}

Object.assign(SC,{
// ---------------- 0. Intro ----------------
c0b0(t,d,si){
  const tg=W(si,'гэтэл'),tm=W(si,'монголд'),tr=W(si,'ердөө');
  const v={type:'merc',box:[[-12,32],[125,62]],rect:[60,300,1800,620]};
  let h=MAP(v,{[UK]:{fill:BLU,op:eo((t-0.3)/0.6),glow:16,stroke:'#fff',sw:1.2},[FR]:{fill:BLU,op:eo((t-0.6)/0.6),glow:16,stroke:'#fff',sw:1.2},[DE]:{fill:BLU,op:eo((t-0.9)/0.6),glow:16,stroke:'#fff',sw:1.2},[MN]:{fill:RED,op:eo((t-tm)/0.6),glow:24,stroke:'#fff',sw:2}},
    (P)=>LBL(P,[6,39.5],'3 УЛС · ~220 САЯ',0,0,34,BLU,eo((t-2.4)/0.5),'middle',800)+LBL(P,[103,51],'МОНГОЛ · 3.5 САЯ',0,0,40,'#fff',eo((t-tr)/0.5),'middle',800),50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,120,170,[['Их Британи + Франц + Герман','lt',50,'',0.1],[t<tg?'≈ 220 САЯ ХҮН':'МОНГОЛ НЬ ТЭДНЭЭС ТОМ','bd',80,t<tg?`color:${BLU}`:`color:${RED}`,t<tg?0.5:tg]]);
  return h;
},
c0b1(t,d,si){
  const th=W(si,'хоёрхон'),ts=W(si,'хамгийн'),tq=W(si,'монголчууд'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  let h=HEAD(t,120,190,[['1 км² газарт','lt',56,'',0]]);
  h+=`<div class="a bd" style="left:120px;top:300px;font-size:300px;line-height:1;color:${RED};${ap((t-th)/0.5,30)}">2</div><div class="a lt" style="left:330px;top:470px;font-size:56px;${ap((t-th-0.3)/0.5)}">хүн</div>`;
  // empty square km with two tiny people
  h+=`<div class="a" style="left:1080px;top:200px;width:640px;height:640px;border-radius:20px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35);background:rgba(255,255,255,.03);${ap((t-0.2)/0.5)}"><div class="meta" style="position:absolute;left:24px;top:20px;font-size:22px">1 КМ × 1 КМ</div></div>`;
  h+=PEOPLE(t,1300,560,1,1,36,0,()=>'#fff',th)+PEOPLE(t,1490,380,1,1,36,0,()=>'#fff',th+0.2);
  if(ts&&!tl)h+=pill(124,700,'Дэлхийн хамгийн сийрэг хүн амтай улс',(t-ts)/0.5);
  if(tq&&!tl)h+=pill(124,780,'Яагаад?',(t-tq)/0.5,GOLD);
  if(tl)h+=LIKESUB(t,tl,tsb,124,740);
  return h;
},
c0b2(t,d){ // brand sting
  const s=lerp(200,520,eo(t/1.2)),o=1-eo((t-d+0.5)/0.5);
  return `<div class="a" style="inset:0;opacity:${o}"><div class="a" style="left:${960-s/2}px;top:${470-s/2}px;width:${s}px;height:${s}px">${STAR(1.3)}</div>
   <img src="../../brand/v2/logo.jpg" class="a logo" style="left:${960-150}px;top:760px;height:110px;${ap((t-0.6)/0.6)}">
   <div class="meta a" style="left:0;right:0;top:900px;text-align:center;font-size:22px;${ap((t-1.1)/0.6)}">Сониуч занг тэтгэж, оюун ухааныг сэргээнэ</div></div>`;
},

// ---------------- 1. Harsh nature ----------------
c1b0(t,d,si){
  const tw=W(si,'өвөл'),th=W(si,'хур'),tf=W(si,'тариа');
  let h=HEAD(t,120,190,[['Далайгаас алс, өндөрлөг дээр','lt',52,'',0],['ХАТУУ','bd',130,'',0.3],['БАЙГАЛЬ','bd',130,`color:${RED}`,0.6]]);
  const k=eo((t-tw)/1.2),temp=Math.round(lerp(0,-40,k));
  h+=`<div class="a" style="left:1150px;top:190px;width:90px;height:620px;border-radius:45px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 3px rgba(255,255,255,.3);${ap((t-0.3)/0.5)}">
   <div style="position:absolute;left:22px;right:22px;bottom:22px;height:${lerp(300,60,k)}px;border-radius:30px;background:${BLU};box-shadow:0 0 30px ${BLU}"></div></div>
   <div class="a bd" style="left:1280px;top:560px;font-size:120px;color:${BLU};${ap((t-tw)/0.4)}">${temp}°</div>`;
  if(th)h+=CARD(1280,250,520,150,(t-th)/0.4,`<div style="position:absolute;left:30px;top:30px;font-size:80px;line-height:1">🌧️</div><div class="bd" style="position:absolute;left:140px;top:30px;font-size:38px">Хур тунадас</div><div class="lt" style="position:absolute;left:142px;top:86px;font-size:30px;color:${RED}">маш бага</div>`,26);
  if(tf)h+=pill(124,660,'🌾 Тариалан эрхлэхэд хэцүү',(t-tf)/0.5,GOLD);
  return h;
},
c1b1(t,d,si){
  const tn=W(si,'нүүдлийн'),tz=W(si,'зуд'),tc=W(si,'чингис');
  let h=HEAD(t,120,190,[['Өвөг дээдэс маань','lt',52,'',0],['НҮҮДЭЛЧИН','bd',120,'',0.3]]);
  // wide steppe band
  h+=`<div class="a" style="left:0;right:0;top:560px;height:260px;background:linear-gradient(180deg,rgba(255,210,26,.06),rgba(59,209,111,.10));${ap((t-0.2)/0.6)}"></div>`;
  const herd=t>tz?eo((t-tz)/1.5):0;
  h+=EMO(160,600,110,'🛖',(t-0.4)/0.4);
  for(let i=0;i<14;i++){const x=320+i*105+Math.sin(i*3)*20,y=640+Math.cos(i*1.7)*50,dead=i%3!=0&&herd>0.3+i*0.03;
    h+=EMO(x,y,60,i%4==0?'🐎':'🐑',((t-0.6-i*0.07)/0.3),dead?`opacity:.15;filter:grayscale(1)`:'' );}
  if(tn)h+=pill(124,470,'Нэг айл = асар их бэлчээр',(t-tn)/0.5,GREEN);
  if(tz){h+=EMO(1500,250,140,'❄️',(t-tz)/0.4,'filter:drop-shadow(0 0 30px rgba(120,200,255,.7))');h+=pill(1420,430,'ЗУД · мал хорогдоно',(t-tz-0.2)/0.4,BLU);}
  if(tc)h+=CARD(1100,170,720,230,(t-tc)/0.5,`<div class="meta" style="position:absolute;left:30px;top:24px;font-size:22px">ЧИНГИС ХААНЫ ҮЕД · ТООЦООЛОЛ</div><div class="bd" style="position:absolute;left:30px;top:70px;font-size:110px;line-height:1;color:${RED}">~1 сая</div><div class="lt" style="position:absolute;left:440px;top:110px;font-size:34px">Монгол хүн</div>`,28,'background:rgba(10,10,10,.85)');
  return h;
},
// ---------------- 2. Monks ----------------
c2b0(t,d,si){
  const tb=W(si,'буддын'),ta=W(si,'айлууд'),tz=W(si,'зуун'),tg=W(si,'гуравны');
  let h=HEAD(t,120,190,[['Манж Чин гүрний үе','lt',52,'',0],['ЛАМ','bd',140,`color:${RED}`,tb||0.5],['НАР','bd',140,'',(tb||0.5)+0.3]]);
  h+=EMO(1500,170,160,'🛕',(t-tb)/0.5,'filter:drop-shadow(0 0 30px rgba(255,180,40,.5))');
  const hl=t>tg;
  h+=PEOPLE(t,980,420,15,3,40,18,i=>hl&&i%3==0?RED:'rgba(255,255,255,.75)',ta||1);
  if(tz)h+=CARD(120,620,640,200,(t-tz)/0.5,`<div class="meta" style="position:absolute;left:30px;top:24px;font-size:22px">ХОРЬДУГААР ЗУУНЫ ЭХЭН</div><div class="bd" style="position:absolute;left:30px;top:66px;font-size:96px;line-height:1">~${NUM(100000*eo((t-tz)/1.2))}</div><div class="lt" style="position:absolute;left:34px;bottom:20px;font-size:28px">лам</div>`,28);
  if(tg)h+=pill(980,800,'Эрэгтэйчүүдийн ~1/3 нь лам',(t-tg)/0.4);
  return h;
},
c2b1(t,d,si){
  const tb=W(si,'болдоггүй'),tm=W(si,'мянга'),te=W(si,'энэ');
  let h=HEAD(t,120,190,[['Ихэнх лам','lt',52,'',0],['ГЭР БҮЛ БОЛДОГГҮЙ','bd',96,'',tb||0.4]]);
  if(tm){h+=`<div class="meta a" style="left:120px;top:440px;font-size:24px;${ap((t-tm)/0.5)}">1918 ОНЫ ТООЛЛОГО</div>`;
    h+=HBARS(t,120,490,1680,[['Монгол · 1918',647500,k=>NUM(647500*k),RED,tm+0.3],['Улаанбаатар · одоо',1680000,k=>NUM(1680000*k),'rgba(255,255,255,.45)',te||tm+6]],1700000,130);}
  if(te)h+=pill(124,800,'Өнөөгийн Улаанбаатарын хагасаас ч бага',(t-te-0.6)/0.5,GOLD);
  return h;
},
// ---------------- 3. Disease & purges ----------------
c3b0(t,d,si){
  const tt=W(si,'тэмбүү'),th=W(si,'хорьдугаар'),tn=W(si,'нялх');
  let h=HEAD(t,120,190,[['Эмнэлэг бараг байгаагүй','lt',52,'',0],['ӨВЧИН','bd',140,`color:${RED}`,0.4]]);
  for(let i=0;i<7;i++)h+=EMO(1100+(i%4)*170+(i>3?85:0),200+Math.floor(i/4)*170+Math.sin(t*2+i)*8,110,'🦠',(t-tt-i*0.1)/0.4,'filter:hue-rotate(90deg) drop-shadow(0 0 20px rgba(255,31,31,.5))');
  if(th){h+=PEOPLE(t,120,520,10,2,40,20,i=>i%2==0?RED:'rgba(255,255,255,.7)',th);h+=pill(124,760,'~Тал хувь нь тэмбүүтэй (тооцоо)',(t-th-0.5)/0.4);}
  if(tn)h+=CARD(1100,580,700,200,(t-tn)/0.5,`<div style="position:absolute;left:30px;top:40px;font-size:110px;line-height:1">👶</div><div class="bd" style="position:absolute;left:180px;top:52px;font-size:44px">Нялхсын эндэгдэл</div><div class="lt" style="position:absolute;left:182px;top:116px;font-size:32px;color:${RED}">маш өндөр</div>`,28);
  return h;
},
c3b1(t,d,si){
  const th=W(si,'хэлмэгдүүлэлт'),tx=W(si,'хорин'),tl=W(si,'лам');
  let h=`<div class="a" style="inset:0;background:radial-gradient(60% 60% at 50% 50%,rgba(80,0,0,.35),transparent 70%);${ap(t/0.8)}"></div>`;
  h+=HEAD(t,120,190,[['1937 – 1939','lt',64,'',0.2],['ИХ ХЭЛМЭГДҮҮЛЭЛТ','bd',110,`color:${RED}`,th||1]]);
  if(tx){const k=eo((t-tx)/1.4);h+=`<div class="a bd" style="left:120px;top:500px;font-size:150px;line-height:1;${ap((t-tx)/0.4)}">${NUM(20000*k)} – ${NUM(35000*k)}</div><div class="a lt" style="left:124px;top:680px;font-size:44px;${ap((t-tx-0.6)/0.4)}">хүн цаазлагдсан</div>`;}
  if(tl)h+=pill(124,780,'Олонх нь лам нар',(t-tl)/0.4);
  return h;
},
// ---------------- 4. Growth ----------------
c4b0(t,d,si){
  const tm=W(si,'эмнэлэг'),tn=W(si,'нялхсын'),t9=W(si,'мянга');
  let h=HEAD(t,120,170,[['Хорьдугаар зууны дунд үе','lt',50,'',0],['ӨСӨЛТ','bd',110,`color:${GREEN}`,0.3]]);
  const yr=lerp(1918,1990,eio(clamp((t-1)/(d-2))));
  h+=GRAPH(t,800,250,960,520,POP,yr,1918,2024,4,[1918,1956,1990,2024]);
  if(tm)h+=pill(124,460,'🏥 Эмнэлэг · 💉 Вакцин',(t-tm)/0.4,GREEN);
  if(tn)h+=pill(124,540,'Нялхсын эндэгдэл ÷2',(t-tn)/0.4,GREEN);
  return h;
},
c4b1(t,d,si){
  const ta=W(si,'алдарт'),to=W(si,'өнөөдөр'),tt=W(si,'тав');
  let h=HEAD(t,120,170,[['Төр дэмжсэн','lt',50,'',0],['ОЛОН ХҮҮХЭД','bd',110,'',0.3]]);
  const yr=lerp(1990,2024,eio(clamp((t-to+0.5)/2.5)));
  h+=GRAPH(t,800,250,960,520,POP,t<to-0.5?1990:yr,1918,2024,4,[1918,1956,1990,2024]);
  if(ta)h+=CARD(120,440,580,180,(t-ta)/0.5,`<div style="position:absolute;left:30px;top:36px;font-size:100px;line-height:1">🎖️</div><div class="bd" style="position:absolute;left:160px;top:50px;font-size:46px">«Алдарт эх»</div><div class="lt" style="position:absolute;left:162px;top:112px;font-size:28px">одон</div>`,28);
  if(tt)h+=`<div class="a bd" style="left:120px;top:660px;font-size:130px;line-height:1;color:${RED};${ap((t-tt)/0.4,30)}">×5</div><div class="a lt" style="left:330px;top:700px;font-size:36px;${ap((t-tt-0.3)/0.4)}">зуу гаруй жилд</div>`;
  return h;
},
// ---------------- 5. Mongols beyond the border ----------------
c5b0(t,d,si){
  const tx=W(si,'хятадын'),tz=W(si,'зургаан'),tb=W(si,'бараг');
  const v={type:'merc',box:[[73,20],[135,54]],rect:[860,160,980,780]};
  let h=MAP(v,{[MN]:{fill:RED,op:1,glow:24,stroke:'#fff',sw:2},[CN]:{fill:'#ffffff',op:t>tx?0.16:0.05,stroke:'rgba(255,255,255,.5)',sw:1}},(P)=>LBL(P,[103,47],'МОНГОЛ УЛС',0,0,28,'#fff',1,'middle',800)+LBL(P,[112,41.5],'ӨВӨР МОНГОЛ',0,0,24,GOLD,eo((t-tz)/0.5),'middle',700)+LBL(P,[100,33],'ХЯТАД',0,0,26,'#fff',eo((t-tx)/0.5),'middle',700),50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,120,190,[['Монголчууд зөвхөн','lt',52,'',0],['МОНГОЛ УЛСАД','bd',90,'',0.3],['БИШ','bd',90,`color:${RED}`,0.6]]);
  if(tx)h+=HBARS(t,120,560,760,[['Монгол Улс',3.5,k=>(3.5*k).toFixed(1)+' сая',RED,tx+0.2],['Хятадад',6.3,k=>(6.3*k).toFixed(1)+' сая',GOLD,tz||tx+2]],6.5,110);
  if(tb)h+=pill(124,800,'Бараг 2 дахин их · 2020 оны тооллого',(t-tb)/0.4,GOLD);
  return h;
},
c5b1(t,d,si){
  const to=W(si,'оросод'),tn=W(si,'арав');
  const v={type:'merc',box:[[38,18],[135,60]],rect:[700,150,1140,760]};
  let h=MAP(v,{[MN]:{fill:RED,op:1,glow:20,stroke:'#fff',sw:1.5},[CN]:{fill:'#fff',op:0.10,stroke:'rgba(255,255,255,.4)',sw:1},[RU]:{fill:'#fff',op:0.10,stroke:'rgba(255,255,255,.4)',sw:1}},
    (P)=>PT(P,[109,52.5],12,GOLD,20,eo((t-to)/0.4))+LBL(P,[109,52.5],'БУРИАД',18,-12,26,GOLD,eo((t-to)/0.4),'start',800)+PT(P,[45.5,46.5],12,GOLD,20,eo((t-to-0.5)/0.4))+LBL(P,[45.5,46.5],'ХАЛИМАГ',18,-12,26,GOLD,eo((t-to-0.5)/0.4),'start',800)+PT(P,[112,42],12,GOLD,20,eo((t-to-0.9)/0.4))+LBL(P,[112,42],'ӨВӨР МОНГОЛ',18,24,24,GOLD,eo((t-to-0.9)/0.4),'start',800),50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,120,190,[['Түүх хилээр хуваасан','lt',52,'',0]]);
  if(tn)h+=`<div class="a" style="left:120px;top:360px;${ap((t-tn)/0.5,30)}"><div class="meta" style="font-size:24px">ДЭЛХИЙ ДЭЭРХ НИЙТ МОНГОЛЧУУД</div><div class="bd" style="font-size:180px;line-height:1;margin-top:10px;color:${RED}">~10</div><div class="lt" style="font-size:56px">сая</div></div>`;
  return h;
},
// ---------------- 6. Today ----------------
c6b0(t,d,si){
  const tx=W(si,'хоёроос'),tg=W(si,'гэвч'),ty=W(si,'хоёр');
  let h=HEAD(t,120,190,[['Нэг эмэгтэй дунджаар','lt',52,'',0],['2–3 ХҮҮХЭД','bd',120,'',tx||0.5]]);
  if(tx)h+=pill(124,440,'Дэлхийн дунджаас өндөр',(t-tx-0.5)/0.4,GREEN);
  if(tg){const yy=W(si,'хоёр',1)||ty;h+=`<div class="meta a" style="left:1000px;top:220px;font-size:24px;${ap((t-tg)/0.5)}">ТӨРСӨН ХҮҮХЭД · ЖИЛЭЭР</div>`;
    h+=VB(t,1000,280,560,[['2024',59600,'~59 600','rgba(255,255,255,.55)',tg+0.2],['2025',56200,'~56 200',RED,yy]],62000);
    h+=pill(124,540,'2025 онд −5.7%',(t-yy-0.6)/0.4);}
  return h;
},
c6b1(t,d,si){
  const tu=W(si,'улаанбаатарт'),tn=W(si,'нөгөө');
  let h=BLOCKS(t,90,340,820,520,8,0.3);
  h+=`<div class="a" style="left:1000px;top:340px;width:820px;height:520px;border-radius:20px;background:linear-gradient(180deg,rgba(143,211,255,.08),rgba(59,209,111,.10));${ap((t-tn)/0.6)}"></div>`+EMO(1360,720,70,'🛖',(t-tn-0.3)/0.4);
  h+=HEAD(t,120,170,[['Хүн амын тал орчим нь','lt',50,'',0],['НЭГ ХОТОД','bd',100,`color:${RED}`,tu||0.6]]);
  if(tu)h+=`<div class="a bd" style="left:420px;top:560px;font-size:110px;${ap((t-tu)/0.4)};text-shadow:0 0 30px #000">~50%</div>`;
  if(tn)h+=`<div class="a bd" style="left:1320px;top:520px;font-size:56px;opacity:.85;${ap((t-tn)/0.4)}">уудам тал</div>`;
  return h;
},
// ---------------- 7. Conclusion ----------------
c7b0(t,d,si){
  const th=W(si,'хатуу'),tn=W(si,'нүүдлийн'),tl=W(si,'лам'),to=W(si,'өвчин'),tx=W(si,'хэлмэгдүүлэлт'),tg=W(si,'гэвч');
  const A=1-eo((t-tg+0.2)/0.5);let h='';
  if(A>0.01){h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,120,190,[['Ганц шалтгаан биш','lt',56,'',0]]);
    [['🌨️','Хатуу байгаль',th],['🐎','Нүүдлийн амьдрал',tn],['🛕','Лам нар',tl],['🦠','Өвчин',to],['⚖️','Хэлмэгдүүлэлт',tx]].forEach(([e,l,at],i)=>h+=CARD(120+(i%3)*570,330+Math.floor(i/3)*230,540,200,(t-at)/0.4,`<div style="position:absolute;left:30px;top:44px;font-size:100px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:160px;top:72px;font-size:40px">${l}</div>`,28));
    h+='</div>';}
  if(t>tg-0.2){const lt=t-tg;h+=HEAD(lt,120,190,[['Гэвч зуу гаруй жилийн дотор','lt',56,'',0]]);
    h+=`<div class="a bd" style="left:120px;top:330px;font-size:300px;line-height:1;color:${GREEN};${ap((lt-0.5)/0.5,40)};filter:drop-shadow(0 0 40px rgba(59,209,111,.5))">×5</div>`;
    h+=GRAPH(lt,900,300,860,460,POP,2024,1918,2024,4,[1918,1990,2024]);}
  return h;
},
c7b1(t,d,si){
  const tm=W(si,'биднийг'),tq=W(si,'цөөхүүлээ'),END=T.duration-T.scenes[si].start;
  const s=320*eo((t-tm+0.3)/0.8);
  if(t<END+0.3)return `<div class="a bd" style="left:0;right:0;top:140px;text-align:center;font-size:64px;${ap((t-tq)/0.5)}">Сул тал уу, давуу тал уу? 💬</div>
    <div class="lg a" style="left:120px;top:300px;width:900px;padding:34px 40px;border-radius:30px;display:flex;align-items:center;gap:26px;${ap((t-W(si,'дараагийн'))/0.5)}">
      <div style="flex:1"><div class="meta" style="font-size:20px">Дараагийн бичлэг</div><div class="lt" style="font-size:40px;margin-top:12px;line-height:1.2;white-space:normal">Монгол төгрөг яагаад <b style="font-weight:800">сулардаг</b> вэ?</div></div>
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
