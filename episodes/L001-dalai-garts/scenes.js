// L001 — Монгол Улс далайд гарцтай байсан бол?  (16:9 scenes for engine/long/long.html)
const MNbox=[[85,40],[122,53]];
const mnFill=(k=1,col=RED,glow=18)=>({[MN]:{fill:col,op:.85*k+.05,glow:glow*k,stroke:'rgba(255,255,255,.9)',sw:2}});
const WORLD={type:'world',rect:[180,190,1560,760]};
const CARD=(x,y,w,h,k,inner,r=30)=>`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;${ap(k)}">${inner}</div>`;
const ICON={
 ship:(c='#fff')=>`<svg viewBox="0 0 64 40" width="100%" height="100%"><path d="M4 26h56l-8 12H12z" fill="${c}"/><rect x="16" y="14" width="10" height="10" fill="${c}" opacity=".8"/><rect x="28" y="10" width="10" height="14" fill="${c}" opacity=".65"/><rect x="40" y="16" width="10" height="8" fill="${c}" opacity=".8"/></svg>`,
 truck:(c='#fff')=>`<svg viewBox="0 0 80 40" width="100%" height="100%"><rect x="2" y="6" width="50" height="24" rx="3" fill="${c}" opacity=".85"/><path d="M54 14h14l8 10v6H54z" fill="${c}"/><circle cx="16" cy="33" r="5" fill="#111" stroke="${c}" stroke-width="2"/><circle cx="64" cy="33" r="5" fill="#111" stroke="${c}" stroke-width="2"/></svg>`,
};

Object.assign(SC,{
// ---------------- 0. Hook ----------------
c0b0(t,d,si){
  const tk=W(si,'улаанбаатараас'),tg=W(si,'тэгвэл'),th=W(si,'хэрэв'),tb=W(si,'бид'),to=W(si,'өнөөдөр');
  const z=eio(t/7);
  const g={type:'globe',lon:lerp(40,106,z),lat:lerp(20,44,z),scale:lerp(330,1500,eio((t-6)/8)),cx:lerp(960,1180,eio((t-tg)/2)),cy:lerp(560,620,z)};
  const route=eio((t-tk-0.3)/3.5);
  let h=MAP(g,mnFill(eo((t-1)/1.2)),(P,path)=>{
    let s=LINE(path,[UB,ZU,BJ,TJ],route,RED,5);
    if(route>0.98)s+=PT(P,TJ,9,BLU,16)+LBL(P,TJ,'ТЯНЬЖИН',14,30,22,'#9fd0ff');
    if(route>0)s+=PT(P,UB,8,'#fff',10)+LBL(P,UB,'УЛААНБААТАР',12,-14,22);
    return s;},50,{land:'rgba(255,255,255,.12)'});
  h+=`<div class="a" style="left:120px;top:250px;opacity:${1-eo((t-tg)/0.6)}">
     <div class="meta" style="font-size:22px;${ap((t-tk)/0.5)}">Ойрын боомт хүртэл</div>
     <div class="bd" style="font-size:150px;line-height:1;margin-top:10px;${ap((t-tk-0.6)/0.5,30)}">≈1 700<span class="lt" style="font-size:70px"> км</span></div></div>`;
  h+=HEAD(t,120,250,[['Монгол Улс','lt',64,'',tg+.2],['ДАЛАЙД','bd',140,BLUE,th+.3],['ГАРЦТАЙ','bd',140,'',th+.6],['байсан бол?','lt',64,'',th+1.2]]);
  if(tb)h+=pill(124,780,'Илүү баян байх байсан уу?',(t-tb+.2)/0.5)+pill(124,850,'Улаанбаатар өөр газар байх уу?',(t-tb-1.6)/0.5);
  const tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  if(tl){const out=1-eo((t-tl+0.2)/0.4);if(out<0.5)h=h.replace(/<div class="lg pg" style="left:124px;top:(780|850)px[^]*?<\/div>/g,'');
    const pl=1+0.12*Math.exp(-Math.pow((t-tl-0.25)*7,2)),ps=1+0.12*Math.exp(-Math.pow((t-tsb-0.3)*7,2)),sub=t>tsb+0.3;
    h+=`<div class="a" style="left:124px;top:790px;display:flex;gap:24px;${ap((t-tl+0.3)/0.4)}">
      <div class="lg" style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;display:flex;gap:14px;align-items:center;transform:scale(${pl});${t>tl+0.25?'background:rgba(255,255,255,.22)':''}">👍 ЛАЙК</div>
      <div style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;display:flex;gap:14px;align-items:center;transform:scale(${ps});background:${sub?'#2a2a2a':'radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%)'};box-shadow:${sub?'inset 0 0 0 1.5px rgba(255,255,255,.4)':'0 0 40px rgba(255,30,20,.55)'}">${sub?'🔔 SUBSCRIBED':'SUBSCRIBE'}</div></div>`;
    return h;}
  if(to)h+=`<div class="a" style="left:124px;top:930px;display:flex;gap:14px;${ap((t-to)/0.5)}">${['Газрын зураг','Эдийн засаг','Түүх'].map((x,i)=>`<div class="lg pg" style="position:relative;font-size:22px;padding:10px 20px;${ap((t-to-0.6-i*0.5)/0.4)}">${x}</div>`).join('')}</div>`;
  return h;
},
c0b1(t,d){ // brand sting
  const s=lerp(200,520,eo(t/1.2)),o=1-eo((t-d+0.5)/0.5);
  return `<div class="a" style="inset:0;opacity:${o}"><div class="a" style="left:${960-s/2}px;top:${470-s/2}px;width:${s}px;height:${s}px">${STAR(1.3)}</div>
   <img src="../../brand/v2/logo.jpg" class="a logo" style="left:${960-150}px;top:760px;height:110px;${ap((t-0.6)/0.6)}">
   <div class="meta a" style="left:0;right:0;top:900px;text-align:center;font-size:22px;${ap((t-1.1)/0.6)}">Сониуч занг тэтгэж, оюун ухааныг сэргээнэ</div></div>`;
},
// ---------------- 1. 40+ landlocked ----------------
c1b0(t,d,si){
  const n=Math.floor(clamp((t-0.6)/4.5)*LANDLOCKED.length);const f={};
  LANDLOCKED.slice(0,n).forEach((id,i)=>f[id]={fill:id==MN?RED:'#FF5A4A',op:id==MN?1:.75,glow:id==MN?18:6,sw:1});
  let h=MAP(WORLD,f,null,110);
  h+=`<div class="a" style="left:120px;top:780px"><div class="bd" style="font-size:120px;line-height:1">${n<LANDLOCKED.length?n:'40+'}</div><div class="lt" style="font-size:30px;margin-top:8px">далайд гарцгүй улс</div></div>`;
  return h;
},
c1b1(t,d,si){
  const tm=W(si,'хоёрдугаарт'),tn=W(si,'сая'),tf=W(si,'франц'),tg=W(si,'гэтэл');
  const data=[['Казахстан',2.72],['Монгол',1.56],['Чад',1.28],['Нигер',1.27],['Мали',1.24],['Этиоп',1.10]];
  let bars=data.map(([nm,v],i)=>{const k=eo((t-0.3-i*0.25)/0.7),mn=nm=='Монгол',hl=mn&&t>tm;
    return `<div style="display:flex;align-items:center;gap:22px;margin-top:22px;${ap((t-0.2-i*0.2)/0.5)}">
      <div class="${hl?'bd':'lt'}" style="width:240px;font-size:32px;${hl?'color:'+RED:''}">${nm}</div>
      <div style="height:46px;width:${k*v/2.72*760}px;border-radius:12px;background:${hl?'linear-gradient(90deg,#FF6A5A,#C00000)':'rgba(255,255,255,.18)'};${hl?'box-shadow:0 0 30px rgba(255,31,31,.5)':''}"></div>
      <div class="meta" style="font-size:22px">${v.toFixed(2)} сая км²</div></div>`}).join('');
  let h=`<div class="a" style="left:120px;top:210px"><div class="meta" style="font-size:22px;${ap(t/0.4)}">Хамгийн том далайгүй улсууд</div>${bars}</div>`;
  if(tf)h+=CARD(1300,640,520,200,(t-tf)/0.5,`<div style="padding:28px 34px"><div class="meta" style="font-size:20px">Харьцуулбал</div><div class="lt" style="font-size:30px;margin-top:12px;line-height:1.25">Франц + Герман + Итали<br><b style="font-weight:800;color:${RED}">&lt; Монгол</b></div></div>`);
  if(tg)h+=pill(120,890,'Далайд хүрэх хэсэг: 0 км',(t-tg)/0.5);
  return h;
},
c1b2(t,d,si){
  const th=W(si,'хоёрхон'),to=W(si,'орос');
  const v={type:'merc',box:[[70,20],[140,62]],rect:[560,170,1300,820]};
  const k=eo((t-th)/0.6);
  return MAP(v,{...mnFill(1),[RU]:{fill:'#ffffff',op:.12+.12*k,stroke:'rgba(255,255,255,.5)',sw:1},[CN]:{fill:'#ffffff',op:.12+.12*k,stroke:'rgba(255,255,255,.5)',sw:1}},(P)=>
    LBL(P,[100,58],'ОРОС',0,0,40,'#fff',k,'middle',800)+LBL(P,[105,33],'ХЯТАД',0,0,40,'#fff',k,'middle',800)+LBL(P,[103,46.5],'МОНГОЛ',0,10,26,'#fff',1,'middle',800)) +
    HEAD(t,120,300,[['Хил залгаа','lt',50,'',0.2],['2 УЛС','bd',130,'',th]])+(to?pill(124,560,'Далай руу: Орос эсвэл Хятадаар',(t-to)/0.5):'');
},
// ---------------- 2. cost ----------------
c2b0(t,d,si){
  const tu=W(si,'тэндээс'),tw=W(si,'ачаа',1);
  const v={type:'merc',box:[[86,36],[124,53]],rect:[860,200,960,740]};
  const r=eio((t-tu)/4);
  const pts=[UB,ZU,BJ,TJ];
  let h=MAP(v,{...mnFill(.6)},(P,path)=>{let s=`<path d="${path({type:'LineString',coordinates:[[117.7,38.9],[119.5,38.5],[121.5,39.2],[122.5,40.5]]})}" stroke="none"/>`;
    s+=LINE(path,pts,r,RED,6);
    [['Улаанбаатар',UB,0],['Замын-Үүд',ZU,.33],['Бээжин',BJ,.66],['Тяньжин',TJ,.99]].forEach(([n,p,q],i)=>{const o=eo((r-q)/0.1+1);
      s+=PT(P,p,i==3?11:8,i==3?BLU:'#fff',12,o)+LBL(P,p,n.toUpperCase(),14,i==2?-14:28,22,'#fff',o)});
    return s;},50,{sea:'rgba(47,140,255,.10)'});
  h+=HEAD(t,120,280,[['Тяньжин боомт →','lt',44,'',0.2],['Улаанбаатар','lt',44,'',0.5]]);
  h+=`<div class="a bd" style="left:120px;top:420px;font-size:130px;${ap((t-tu-0.5)/0.5)}">${COUNT(Math.round(1700*eio((t-tu-0.4)/3)))}<span class="lt" style="font-size:56px"> км</span></div>`;
  if(tw)h+=pill(124,620,'Хил дээр: долоо хоног… сараар',(t-tw)/0.5);
  return h;
},
c2b1(t,d,si){
  const tc=W(si,'чингэлэг'),tg=W(si,'гацсан'),tb=W(si,'дэлгүүрт');
  let boxes='';const cols=['#FF1F1F','#2F8CFF','#ffffff','#8a8a8a','#FF6A5A'];
  for(let i=0;i<60;i++){const x=i%12,y=Math.floor(i/12),k=eo((t-tc-0.02*i)/0.4);
    boxes+=`<div style="position:absolute;left:${x*78}px;top:${(4-y)*62}px;width:72px;height:56px;border-radius:6px;background:${cols[(i*7)%5]};opacity:${.25+.5*k};transform:translateY(${(1-k)*-40}px);box-shadow:inset 0 0 0 2px rgba(0,0,0,.35)"></div>`}
  let h=`<div class="a" style="left:820px;top:300px;width:940px;height:320px">${boxes}</div>`;
  h+=HEAD(t,120,280,[['Тяньжин боомтод','lt',44,'',0],['ХҮЛЭЭЛГЭ','bd',110,'',tc]]);
  const days=Math.floor(clamp((t-tg+0.5)/3)*90);
  if(tg)h+=CARD(820,680,420,180,(t-tg)/0.5,`<div style="padding:26px 32px"><div class="meta" style="font-size:20px">Хүлээсэн хугацаа</div><div class="bd" style="font-size:72px;margin-top:8px">${days}+ <span class="lt" style="font-size:32px">хоног</span></div></div>`);
  if(tb)h+=pill(1290,700,'Бараа дутагдана',(t-tb)/0.5)+pill(1290,780,'Бизнес хохирно',(t-tb-1.2)/0.5);
  return h;
},
c2b2(t,d,si){
  const t55=W(si,'55'),th=W(si,'хагасаас'),ty=W(si,'яагаад'),tn=W(si,'нэг'),tx=W(si,'харин');
  const A=1-eo((t-ty)/0.5),B=eo((t-ty-0.2)/0.6);let h='';
  if(A>0.01){const g=eio((t-t55+0.3)/1.2);
    h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,120,240,[['Тээврийн зардал','lt',44,'',0.2],[`+${Math.round(55*g)}%`,'bd',170,`color:${RED}`,t55]])+
     `<div class="meta a" style="left:124px;top:520px;font-size:20px;${ap((t-t55)/0.5)}">Limão & Venables, 2001 · Дэлхийн банк</div>`;
    [['Далайн эргийн улс',1,'rgba(255,255,255,.3)'],['Далайд гарцгүй',1+0.55*g,'linear-gradient(180deg,#FF6A5A,#C00000)']].forEach(([n,v,bg],i)=>{
      h+=`<div class="a" style="left:${1050+i*300}px;top:${880-v*380*eo((t-0.3)/0.8)}px;width:180px;height:${v*380*eo((t-0.3)/0.8)}px;border-radius:20px;background:${bg};${i?'box-shadow:0 0 40px rgba(255,31,31,.45)':''}"></div>
       <div class="meta a" style="left:${1020+i*300}px;width:240px;top:905px;text-align:center;font-size:20px">${n}</div>`});
    if(th)h+=pill(124,600,'Худалдаа: хагасаас ч бага',(t-th)/0.5);
    h+='</div>';}
  if(B>0.01){
    h+=`<div class="a" style="inset:0;opacity:${B}">`+HEAD(t-ty,120,240,[['Хамгийн хямд нь','lt',44,'',0],['ДАЛАЙН ТЭЭВЭР','bd',110,BLUE,0.4]]);
    const sx=lerp(-300,2000,((t-ty)/14)%1);
    h+=`<div class="a" style="left:${sx}px;top:560px;width:420px;height:260px;opacity:.95">${ICON.ship('#9fd0ff')}</div><div class="a" style="left:0;right:0;top:800px;height:2px;background:linear-gradient(90deg,transparent,rgba(47,140,255,.6),transparent)"></div>`;
    if(tx){['Машин','Вагон','Хил','Гааль','Бичиг баримт'].forEach((x,i)=>{h+=pill(120+i*250,880,x,(t-tx-0.4-i*0.45)/0.4)})}
    h+='</div>';}
  return h;
},
c2b3(t,d,si){
  const t91=W(si,'91'),tc=W(si,'экспортын',1),tz=W(si,'тавны');
  const g=eio((t-t91)/1.4),R=230,C=2*Math.PI*R;
  let h=`<svg class="a" style="left:1060px;top:200px" width="620" height="620"><g transform="translate(310,310) rotate(-90)">
    <circle r="${R}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="70"/>
    <circle r="${R}" fill="none" stroke="${RED}" stroke-width="70" stroke-dasharray="${C*0.914*g} ${C}" style="filter:drop-shadow(0 0 16px rgba(255,31,31,.6))"/></g>
    <text x="310" y="320" text-anchor="middle" fill="#fff" font-size="120" font-weight="800">${Math.round(91*g)}%</text>
    <text x="310" y="380" text-anchor="middle" fill="rgba(255,255,255,.7)" font-size="24" letter-spacing="4">ХЯТАД РУУ</text></svg>`;
  h+=HEAD(t,120,250,[['2024 он','lt',44,'',0.2],['ЭКСПОРТ','bd',120,'',0.5]]);
  h+=`<div class="meta a" style="left:124px;top:450px;font-size:20px;${ap((t-0.8)/0.5)}">Эх сурвалж: WTO</div>`;
  if(tc){[['Нүүрс','≈53%',RED,tc],['Зэсийн баяжмал','≈21%','#FF8A00',tz||tc+2]].forEach(([n,v,c,at],i)=>{
    h+=`<div class="a" style="left:120px;top:${560+i*130}px;display:flex;align-items:baseline;gap:24px;${ap((t-at)/0.5)}"><div class="bd" style="font-size:84px;color:${c}">${v}</div><div class="lt" style="font-size:34px">${n}</div></div>`})}
  return h;
},
c2b4(t,d,si){
  const tz=W(si,'өөрөөр');
  let trucks='';for(let i=0;i<9;i++){const x=((t*90+i*230)%2300)-300;trucks+=`<div class="a" style="left:${x}px;top:640px;width:180px;height:90px;opacity:.85">${ICON.truck(i%3?'#d0d0d0':RED)}</div>`}
  let h=`<div class="a" style="left:0;right:0;top:740px;height:3px;background:rgba(255,255,255,.25)"></div>`+trucks;
  h+=HEAD(t,120,240,[['Хүнд ачаа →','lt',48,'',0.2],['ХУУРАЙ ЗАМ','bd',120,'',0.6]]);
  if(tz)h+=CARD(1000,250,800,220,(t-tz)/0.5,`<div style="padding:34px 40px"><div class="meta" style="font-size:20px">Дүгнэлт</div><div class="lt" style="font-size:40px;margin-top:14px;line-height:1.2;white-space:normal">Газарзүй <b style="font-weight:800;color:${RED}">хэнтэй</b> худалдаа хийхийг шийддэг</div></div>`);
  return h;
},
// ---------------- 3. history ----------------
c3b0(t,d,si){
  const tm=W(si,'арван')||W(si,'монголын');
  const EMP=[[28,46],[32,51],[40,57],[52,59],[62,58],[75,56],[90,53],[104,53],[118,54],[128,52],[134,46],[130,42],[125,40],[122,31],[119,25],[110,20],[106,22],[100,22],[97,26],[92,28],[84,29],[76,32],[70,32],[64,27],[58,25.5],[52,27],[48,30],[44,34],[40,37.5],[34,38],[32,41],[38,42],[40,44],[36,45.2],[31,46.5]];
  const v={type:'merc',box:[[20,8],[150,64]],rect:[160,170,1600,820]};
  const k=eo((t-tm)/1.2);
  return MAP(v,{},(P)=>{let s=POLY(P,EMP,RED,'rgba(255,120,100,.9)',.35*k,2.5);
    if(k>.5)[[[133,38],'Номхон далай'],[[34,43],'Хар тэнгис'],[[52,26],'Персийн булан']].forEach(([ll,n],i)=>{const o=eo((t-tm-1-i*0.6)/0.5);s+=PT(P,ll,10,BLU,16,o)+LBL(P,ll,n.toUpperCase(),14,-12,22,'#9fd0ff',o)});
    return s;},50,{sea:'rgba(47,140,255,.08)'})+
    HEAD(t,120,240,[['XIII зуун','lt',44,'',0.2],['ИХ МОНГОЛ','bd',100,'',tm]])+`<div class="meta a" style="left:124px;top:440px;font-size:18px;${ap((t-tm-0.5)/0.5)}">Хил ойролцоогоор</div>`;
},
c3b1(t,d,si){
  const tt=W(si,'тэндээс'),ta=W(si,'тухайн');
  const v={type:'merc',box:[[40,0],[130,40]],rect:[160,170,1600,820]};
  const QZ=[118.6,24.9],CA=[75.8,11.2],HZ=[56.3,27.1];
  const route=[QZ,[110,15],[104,2],[95,5],[80,6],CA,[66,20],[58,24],HZ];
  const r=eio((t-tt)/5);
  let h=MAP(v,{},(P,path)=>{let s=LINE(path,route,r,BLU,4,'10 10');
    s+=PT(P,QZ,10,RED,16)+LBL(P,QZ,'ХЯТАДЫН ӨМНӨД БООМТУУД',-14,-16,22,'#fff',1,'end');
    if(r>.6)s+=PT(P,CA,8,'#fff',10)+LBL(P,CA,'ЭНЭТХЭГ',12,24,22);
    if(r>.98)s+=PT(P,HZ,8,'#fff',10)+LBL(P,HZ,'ПЕРСИЙН БУЛАН',12,-14,22);
    // ships along route
    if(r>0)for(let i=0;i<4;i++){const q=((t*0.05+i*0.25)%1)*r*(route.length-1),n=Math.floor(q),f=q-n;const ll=d3.geoInterpolate(route[n],route[Math.min(n+1,route.length-1)])(f);const p=P(ll);
      s+=`<g transform="translate(${p[0]-22},${p[1]-16})"><svg width="44" height="28">${ICON.ship('#fff').replace('<svg viewBox','<svg x="0" y="0" width="44" height="28" viewBox')}</svg></g>`}
    return s;},50,{sea:'rgba(47,140,255,.08)'});
  h+=HEAD(t,120,240,[['Юань гүрэн','lt',44,'',0.2],['ДАЛАЙН','bd',100,BLUE,0.5],['ХУДАЛДАА','bd',100,'',0.8]]);
  if(tt)h+=pill(124,560,'Торго · Шаазан',(t-tt)/0.5);
  if(ta)h+=pill(124,630,'Аялагчид гайхширсан',(t-ta)/0.5);
  return h;
},
c3b2(t,d,si){
  const tk=W(si,'камикадзе'),te=W(si,'эзэнт'),A=1-eo((t-te)/0.6),B=eo((t-te-0.2)/0.8);let h='';
  if(A>0.01){let rain='';for(let i=0;i<70;i++){const x=(i*137)%1920,y=((t*900+i*211)%1300)-200;rain+=`<div style="position:absolute;left:${x}px;top:${y}px;width:2px;height:60px;background:linear-gradient(180deg,transparent,rgba(160,200,255,.5));transform:rotate(14deg)"></div>`}
    let ships='';for(let i=0;i<6;i++){const bob=Math.sin(t*2+i)*10,rot=Math.sin(t*1.5+i)*8*clamp((t-2)/3);ships+=`<div class="a" style="left:${900+i*140}px;top:${560+((i*53)%90)+bob}px;width:${160-i*8}px;height:100px;transform:rotate(${rot}deg);opacity:${.9-i*.08}">${ICON.ship(i%2?'#ddd':'#fff')}</div>`}
    h+=`<div class="a" style="inset:0;opacity:${A}">${rain}${ships}<div class="a" style="left:820px;right:0;top:700px;height:200px;background:linear-gradient(180deg,rgba(47,140,255,.18),transparent)"></div>`+
      HEAD(t,120,240,[['Хубилай хаан','lt',44,'',0.2],['1274 · 1281','bd',110,'',0.6]]);
    if(tk)h+=`<div class="a" style="left:120px;top:540px;${ap((t-tk)/0.5)}"><div class="bd" style="font-size:96px;color:${RED}">КАМИКАДЗЕ</div><div class="lt" style="font-size:34px;margin-top:10px">神風 · "бурханлиг салхи"</div></div>`;
    h+='</div>';}
  if(B>0.01){const g={type:'globe',lon:95,lat:45,scale:lerp(900,420,eio((t-te)/3)),cx:1240,cy:560};
    h+=`<div class="a" style="inset:0;opacity:${B}">`+MAP(g,mnFill(1),(P)=>LBL(P,[103,46.5],'АЗИЙН ТӨВ',0,-40,26,'#fff',eo((t-te-2)/0.5),'middle',800),110,{land:'rgba(255,255,255,.12)'})+
     HEAD(t-te,120,300,[['Далайгаас','lt',50,'',0.4],['ХАМГИЙН ХОЛ','bd',100,'',1]])+'</div>';}
  return h;
},
// ---------------- 4. what if ----------------
c4b0(t,d,si){
  const tb=W(si,'монгол');
  const v={type:'merc',box:[[86,36],[128,53]],rect:[840,190,1000,760]};
  const COR=[[115.5,45.5],[118.2,46.6],[122.3,41.4],[122.0,40.9],[120.9,40.3],[120.0,40.6],[118.8,43.6]];
  const k=eio((t-tb)/2);
  return MAP(v,mnFill(1),(P)=>{let s=POLY(P,COR,RED,'#fff',.55*k,2,'8 6');
    if(k>.95)s+=PT(P,[121.2,40.5],12,BLU,20)+LBL(P,[121.2,40.5],'ШИНЭ БООМТ',16,30,24,'#9fd0ff');
    return s;},50,{sea:'rgba(47,140,255,.12)'})+
    `<div class="a lg pg" style="left:1540px;top:200px;font-size:22px;${ap(t/0.5)}"><i style="background:#FFD21A;box-shadow:0 0 12px #FFD21A"></i>ТӨСӨӨЛӨЛ</div>`+
    HEAD(t,120,300,[['Хэрэв','lt',50,'',0.2],['БООМТТОЙ','bd',110,BLUE,tb],['байсан бол','lt',50,'',tb+0.5]]);
},
NUMHEAD:(t,n,title,col='#fff')=>`<div class="a" style="left:120px;top:230px"><div class="bd" style="font-size:180px;line-height:1;color:${RED};${ap(t/0.4)}">${n}</div><div class="bd" style="font-size:84px;margin-top:6px;${col!='#fff'?col:''};${ap((t-0.3)/0.4)}">${title}</div></div>`,
c4b1(t,d,si){
  const tj=W(si,'япон'),th=W(si,'худалдан');
  const v={type:'merc',box:[[-10,-5],[150,60]],rect:[620,170,1250,820]};
  const PORT=[121.2,40.5],DST=[[[139.7,35.6],'Япон'],[[126.9,37.5],'Солонгос'],[[72.8,19],'Энэтхэг'],[[4.4,51.9],'Европ']];
  let h=MAP(v,{...mnFill(.8)},(P,path)=>{let s=PT(P,PORT,10,BLU,16);
    DST.forEach(([ll,n],i)=>{const k=eio((t-tj-i*0.6)/1.6);s+=LINE(path,[PORT,ll],k,BLU,3,'8 8');if(k>.95)s+=PT(P,ll,8,'#fff',10)+LBL(P,ll,n.toUpperCase(),12,-12,22)});return s;},110,{sea:'rgba(47,140,255,.08)'});
  h+=SC.NUMHEAD(t,'01','ХУДАЛДАА');
  if(th)h+=pill(124,560,'Худалдан авагч олон → үнэ хэлэлцэх эрх',(t-th)/0.5)+pill(124,630,'Ганц зах зээлээс хамаарал ↓',(t-th-3)/0.5);
  return h;
},
c4b2(t,d,si){
  const tm=W(si,'машин'),tz=W(si,'зардал');
  const items=['Машин','Хүнс','Барилгын материал','Тоног төхөөрөмж'];
  let h=SC.NUMHEAD(t,'02','ҮНЭ');
  items.forEach((x,i)=>{const k=(t-tm-i*0.5)/0.4,dn=eio((t-tz-0.3)/1.5);
    h+=`<div class="lg a" style="left:1000px;top:${220+i*150}px;width:760px;height:120px;border-radius:24px;display:flex;align-items:center;justify-content:space-between;padding:0 36px;${ap(k)}">
      <div class="lt" style="font-size:36px">${x}</div><div class="bd" style="font-size:44px;color:${dn>0?'#3BD16F':'#fff'}">${dn>0?'↓ '+Math.round(dn*(12+i*3))+'%':'—'}</div></div>`});
  h+=`<div class="meta a" style="left:1000px;top:830px;font-size:18px;${ap((t-tz-1)/0.5)}">Жишээ дүрслэл · бодит тоо биш</div>`;
  return h;
},
c4b3(t,d,si){
  const td=W(si,'дэлхий'),tb=W(si,'боомттой'),tu=W(si,'улаанбаатарын');
  const v={type:'merc',box:[[86,36],[128,53]],rect:[840,190,1000,760]};
  const PORT=[121.2,40.5];
  let h=MAP(v,mnFill(.7),(P)=>{let s='';const pu=1+0.25*Math.sin(t*3);
    s+=PT(P,UB,lerp(16,11,eo((t-tu)/1))*pu,'#fff',20)+LBL(P,UB,'УЛААНБААТАР',18,-16,22);
    if(tb){const k=eo((t-tb)/1);s+=PT(P,PORT,14*k,BLU,24)+LBL(P,PORT,'ШИНЭ ХОТ?',18,-16,24,'#9fd0ff',k)}
    return s;},50,{sea:'rgba(47,140,255,.1)'});
  h+=SC.NUMHEAD(t,'03','ХОТ');
  if(td)h+=pill(124,560,'Том хотууд: далайн эрэг, мөрний ойр',(t-td)/0.5);
  if(tu)h+=pill(124,630,'Улаанбаатарын ачаалал ↓',(t-tu)/0.5);
  return h;
},
c4b4(t,d,si){
  const tz=W(si,'загас');
  const it=[['🐟','Загас агнуур'],['🏖','Далайн аялал'],['🛠','Усан онгоцны засвар'],['🚢','Далайн тээвэр']];
  let h=SC.NUMHEAD(t,'04','ШИНЭ САЛБАР');
  it.forEach(([e,x],i)=>{h+=`<div class="lg a" style="left:${1000+(i%2)*400}px;top:${250+Math.floor(i/2)*300}px;width:360px;height:260px;border-radius:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;${ap((t-tz-i*1.2)/0.5)}"><div style="font-size:90px">${e}</div><div class="lt" style="font-size:28px">${x}</div></div>`});
  return h;
},
c4b5(t,d,si){
  const tm=W(si,'манай'),tt=W(si,'тиймээс');
  const v={type:'merc',box:[[86,36],[128,53]],rect:[840,190,1000,760]};
  const COR=[[115.5,45.5],[118.2,46.6],[122.3,41.4],[122.0,40.9],[120.9,40.3],[120.0,40.6],[118.8,43.6]];
  const k=eo((t-tt)/1);
  let h=MAP(v,{[MN]:{fill:'#5A6CFF',op:.35,stroke:'rgba(255,255,255,.7)',sw:1.5}},(P)=>POLY(P,COR,'#3BD16F','#3BD16F',.45*k,2),50,{sea:'rgba(47,140,255,.1)'});
  h+=HEAD(t,120,250,[['Уур амьсгал','lt',50,'',0.2],['БАРАГ','bd',110,'',0.6],['ӨӨРЧЛӨГДӨХГҮЙ','bd',90,`color:${RED}`,1]]);
  if(tm)['Өндөрлөг газар','Нуруу уулс','Тивийн цаг агаар'].forEach((x,i)=>h+=pill(124,560+i*70,x,(t-tm-1-i*1.1)/0.4,'#5A6CFF'));
  if(tt)h+=pill(1180,880,'Зөвхөн эргийн зурваст зөөлөн',(t-tt-0.5)/0.5,'#3BD16F');
  return h;
},
// ---------------- 5. not destiny ----------------
c5b0(t,d,si){
  const tw=W(si,'швейцарь'),th=W(si,'тэд'),tm=W(si,'мөн'),tc=W(si,'цаг');
  let h=HEAD(t,120,250,[['Далайгүй ≠','lt',56,'',0.3],['ЯДУУ','bd',150,`text-decoration:line-through;text-decoration-color:${RED};text-decoration-thickness:12px`,1.2]]);
  [['Швейцарь','756'],['Австри','040'],['Люксембург','442']].forEach(([n,id],i)=>{
    const f=byId[id];const P=d3.geoMercator().fitExtent([[20,20],[300,200]],f);const pth=d3.geoPath(P)(f);
    h+=`<div class="lg a" style="left:${900+i*320}px;top:230px;width:300px;height:330px;border-radius:28px;${ap((t-tw-i*0.6)/0.5)}">
      <svg width="300" height="220" style="position:absolute;left:0;top:10px"><path d="${pth}" fill="${RED}" fill-opacity=".75" stroke="#fff" stroke-width="2" style="filter:drop-shadow(0 0 14px ${RED})"/></svg>
      <div class="bd" style="position:absolute;left:0;right:0;top:240px;text-align:center;font-size:30px">${n}</div>
      <div class="meta" style="position:absolute;left:0;right:0;top:285px;text-align:center;font-size:16px">далайгүй · баян</div></div>`});
  if(th)['Сайн хөрш','Нээлттэй хил','Хөгжсөн зам'].forEach((x,i)=>h+=pill(900+i*330,620,x,(t-th-i*1.1)/0.4,'#3BD16F'));
  if(tm)['Цаг','Эм','Санхүү'].forEach((x,i)=>h+=pill(900+i*330,700,x,(t-(tc||tm+3)-i*0.6)/0.4,'#FFD21A'));
  return h;
},
c5b1(t,d,si){
  const tl=W(si,'тэд'),td=W(si,'өдгөө'),ti=W(si,'олон');
  const v={type:'merc',box:[[-80,-28],[-58,-8]],rect:[700,170,1150,820]};
  const COAST=[[-70.3,-18.4],[-70.2,-21],[-70.5,-23.6],[-70.6,-25.4],[-68.5,-25.4],[-67.5,-22.8],[-68.2,-21],[-68.9,-19],[-69.4,-18.3]];
  const k=eo((t-tl)/1);
  let h=MAP(v,{'068':{fill:RED,op:.7,glow:12,stroke:'#fff',sw:2}},(P)=>{let s=POLY(P,COAST,'none',RED,1,3,'10 8').replace('fill-opacity="1"',`opacity="${k}"`);
    s+=LBL(P,[-69.5,-23.5],'АЛДСАН ЭРЭГ',0,0,22,'#ff9a90',k,'end');
    const ll=[-69.4,-15.8];if(td)s+=PT(P,ll,10,BLU,16,eo((t-td)/0.5))+LBL(P,ll,'ТИТИКАКА',14,-12,22,'#9fd0ff',eo((t-td)/0.5));
    s+=LBL(P,[-64.5,-17],'БОЛИВИ',0,0,34,'#fff',1,'middle',800);return s;},50,{sea:'rgba(47,140,255,.1)'});
  h+=HEAD(t,120,250,[['Эсрэг жишээ','lt',50,'',0.2],['БОЛИВИ','bd',130,'',0.5]]);
  if(tl)h+=pill(124,520,'1879–1884: дайнд эргээ алдсан',(t-tl)/0.5);
  if(td)h+=pill(124,590,'Жил бүр "Далайн өдөр"',(t-td)/0.5,BLU)+pill(124,660,'Нуур дээр усан цэрэг',(t-td-2)/0.5,BLU);
  if(ti)h+=pill(124,730,'2018: ОУ-ын шүүх — Чилид үүрэг байхгүй',(t-ti)/0.5);
  return h;
},
c5b2(t,d,si){
  const tn=W(si,'нүб'),tg=W(si,'гэхдээ'),tt=W(si,'тиймээс');
  let h=CARD(220,230,1480,330,(t-tn)/0.5,`<div style="padding:44px 56px"><div class="meta" style="font-size:22px">НҮБ-ын Далайн эрх зүйн конвенц · 125-р зүйл</div>
    <div class="lt" style="font-size:48px;line-height:1.25;margin-top:20px;white-space:normal;text-transform:none">Далайд гарцгүй улс далайд <b style="font-weight:800;color:${BLU}">гарах</b> болон бусдын нутгаар <b style="font-weight:800;color:${BLU}">дамжин өнгөрөх</b> эрхтэй.</div></div>`);
  if(tg)h+=pill(220,620,'Гэхдээ нөхцөлийг хөрштэйгөө тохирно',(t-tg)/0.5,'#FFD21A');
  if(tt)h+=`<div class="a" style="left:220px;top:720px;display:flex;align-items:baseline;gap:30px;${ap((t-tt)/0.5)}"><span class="lt" style="font-size:60px;opacity:.5;text-decoration:line-through">Эрх</span><span class="bd" style="font-size:110px;color:${RED}">ХАРИЛЦАА</span></div>`;
  return h;
},
c5b3(t,d,si){
  const th=W(si,'хүн'),te=W(si,'эритрей'),to=W(si,'одоо'),tt=W(si,'тэд'),tx=W(si,'өөрөөр');
  const v={type:'merc',box:[[32,2],[50,18]],rect:[700,170,1150,820]};
  const AD=[38.74,9.03],DJ=[43.15,11.59];
  const r=eio((t-tt)/2.5);
  let h=MAP(v,{'231':{fill:RED,op:.7,glow:12,stroke:'#fff',sw:2},'232':{fill:'#fff',op:.08+.2*eo((t-te)/0.6),stroke:'rgba(255,255,255,.6)',sw:1},'262':{fill:BLU,op:.15+.5*eo((t-to)/0.6),stroke:'#9fd0ff',sw:1.5}},(P,path)=>{
    let s=LBL(P,[39.5,7.5],'ЭТИОП',0,0,36,'#fff',1,'middle',800);
    if(te)s+=LBL(P,[38.6,15.6],'ЭРИТРЕЙ',0,0,22,'#fff',eo((t-te)/0.5),'middle');
    if(to)s+=PT(P,DJ,10,BLU,16,eo((t-to)/0.5))+LBL(P,DJ,'ЖИБУТИ',14,-12,22,'#9fd0ff',eo((t-to)/0.5));
    s+=LINE(path,[AD,[41.8,9.6],DJ],r,'#FFD21A',5);s+=PT(P,AD,8,'#fff',10)+LBL(P,AD,'АДДИС-АБЕБА',-14,30,20,'#fff',1,'end');
    return s;},50,{sea:'rgba(47,140,255,.1)'});
  h+=HEAD(t,120,250,[['Жишээ','lt',50,'',0.2],['ЭТИОП','bd',130,'',0.5]]);
  if(th)h+=pill(124,520,'Хүн амаараа хамгийн том далайгүй улс',(t-th)/0.5);
  if(te)h+=pill(124,590,'1993: Эритрей тусгаар тогтносон',(t-te)/0.5);
  if(tt)h+=pill(124,660,'Цахилгаан төмөр зам → Жибути',(t-tt)/0.5,'#FFD21A');
  if(tx)h+=pill(124,730,'Хөршийн боомт = өөрийн гарц',(t-tx)/0.5,'#3BD16F');
  return h;
},
// ---------------- 6. Mongolia today ----------------
c6b0(t,d,si){
  const tx=W(si,'хятад'),tg=W(si,'гарц',1);
  const v={type:'merc',box:[[86,34],[140,55]],rect:[760,180,1080,780]};
  const ports=[[TJ,'Тяньжин',-14,26,'end'],[[121.6,38.9],'Далянь',14,26,'start'],[[133.0,42.75],'Восточный',14,-12,'start']];
  return MAP(v,mnFill(1),(P,path)=>{let s='';ports.forEach(([ll,n,dx,dy,an],i)=>{const k=eio((t-tx-i*0.8)/1.5);s+=LINE(path,[UB,ll],k,BLU,3.5,'10 8');if(k>.95)s+=PT(P,ll,9,'#fff',12)+LBL(P,ll,n.toUpperCase(),dx,dy,20,'#fff',1,an)});return s+PT(P,UB,9,RED,14);},50,{sea:'rgba(47,140,255,.1)'})+
   HEAD(t,120,280,[['Шийдэл','lt',50,'',0.2],['ОЛОН','bd',130,BLUE,0.6],['ГАРЦ','bd',130,'',0.9]])+(tg?pill(124,620,'Нэг замаас хамаарал ↓',(t-tg)/0.5,'#3BD16F'):'');
},
c6b1(t,d,si){
  const tg=W(si,'гуравдагч'),tb=W(si,'далайн'),tp=W(si,'программ'),ti=W(si,'интернэтийн');
  const A=1-eo((t-tb)/0.5);let h='';
  if(A>0.01){const v={type:'world',rect:[600,190,1250,700]};
    h+=`<div class="a" style="inset:0;opacity:${A}">`+MAP(v,mnFill(1),(P,path)=>{let s='';[[[139.7,35.6]],[[126.9,37.5]],[[10,50]],[[-77,39]]].forEach(([ll],i)=>{s+=LINE(path,[UB,ll],eio((t-tg-0.3-i*0.4)/1.4),'#FFD21A',3,'8 8')});return s},110)+
      HEAD(t,120,280,[['Бодлого','lt',50,'',0.2],['ГУРАВДАГЧ','bd',100,'',tg],['ХӨРШ','bd',100,`color:${RED}`,tg+0.3]])+'</div>';}
  const B=eo((t-tb-0.2)/0.5);
  if(B>0.01){h+=`<div class="a" style="inset:0;opacity:${B}">`+HEAD(t-tb,120,250,[['Хил, боомт хүлээдэггүй','lt',44,'',0.2],['ДИЖИТАЛ','bd',120,BLUE,tp-tb],['ЭКСПОРТ','bd',120,'',tp-tb+0.3]]);
    ['Программ хангамж','Дизайн','Контент','Аялал жуулчлал','Санхүү'].forEach((x,i)=>h+=pill(1000+(i%2)*400,280+Math.floor(i/2)*110,x,(t-tp-i*0.7)/0.4,BLU,30));
    if(ti)h+=pill(1000,640,'Далайн гарцаас бараг хамаарахгүй',(t-ti)/0.5,'#3BD16F',30);
    h+='</div>';}
  return h;
},
c6b2(t,d,si){
  const tk=W(si,'хөвсгөл'),td=W(si,'долоон'),to=W(si,'өнөөдөр');
  const bob=Math.sin(t*1.8)*6;
  let h=`<svg class="a" style="left:900px;top:190px" width="900" height="700" viewBox="0 0 900 700">
    <path d="M430 40 C470 60 520 50 540 110 C560 180 520 230 560 300 C600 380 560 450 600 520 C620 580 560 650 500 640 C440 630 420 560 400 500 C380 430 330 400 340 320 C350 250 300 200 340 130 C360 80 390 30 430 40Z" fill="rgba(47,140,255,.28)" stroke="#8FD3FF" stroke-width="3" style="filter:drop-shadow(0 0 20px rgba(47,140,255,.5));opacity:${eo((t-tk)/0.8)}"/>
    <text x="470" y="690" fill="#9fd0ff" font-size="26" text-anchor="middle" letter-spacing="4" opacity="${eo((t-tk)/0.8)}">ХӨВСГӨЛ НУУР</text></svg>
    <div class="a" style="left:1320px;top:${480+bob}px;width:170px;height:110px;opacity:${eo((t-tk-0.6)/0.6)}">${ICON.ship('#fff')}</div>`;
  h+=HEAD(t,120,250,[['Далайгүй улсын','lt',50,'',0.2],['ТЭНГИСИЙН','bd',110,BLUE,0.6],['ЦЭРЭГ','bd',110,'',0.9]]);
  if(td)h+=`<div class="a" style="left:120px;top:600px;display:flex;align-items:baseline;gap:20px;${ap((t-td)/0.5)}"><div class="bd" style="font-size:150px;color:${RED}">7</div><div class="lt" style="font-size:36px">хүнтэй баг</div></div>`;
  if(to)h+=pill(124,820,'Өнөөдөр: жуулчид, ачаа зөөдөг',(t-to)/0.5,BLU);
  return h;
},
// ---------------- 7. conclusion ----------------
c7b0(t,d,si){
  const th=W(si,'худалдаа'),tg=W(si,'гэвч'),tz=W(si,'газрын');
  const g={type:'globe',lon:lerp(80,106,eio(t/10)),lat:42,scale:lerp(380,450,eio(t/20)),cx:1420,cy:560};
  const bl=eo((t-tz)/1.5);
  let h=MAP(g,{[MN]:{fill:bl>0?BLU:RED,op:.85,glow:20,stroke:'#fff',sw:2}},null,50,{land:'rgba(255,255,255,.12)'});
  const A=1-eo((t-tz+0.3)/0.6);
  if(A>0.01){h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,120,250,[['Тэгэхээр…','lt',56,'',0.2]]);
    if(th)['Худалдаа хямдарна','Худалдан авагч олширно','Шинэ хот'].forEach((x,i)=>h+=pill(124,380+i*70,x,(t-th-i*1.3)/0.4,'#3BD16F'));
    if(tg)h+=`<div class="a" style="left:124px;top:620px;${ap((t-tg)/0.5)}"><div class="lt" style="font-size:40px">Баялгийн түлхүүр</div><div class="bd" style="font-size:54px;margin-top:8px">ХАРИЛЦАА · ЗАМ · <span style="color:${RED}">ЮУ ЗАРАХ</span></div></div>`;
    h+='</div>';}
  if(tz){const B=eo((t-tz)/0.8);h+=`<div class="a" style="left:120px;top:300px;opacity:${B}">
     <div class="lt" style="font-size:50px;line-height:1.2;text-transform:none">Газрын зургаа бид<br>өөрчилж чадахгүй.</div>
     <div class="bd" style="font-size:76px;line-height:1.1;margin-top:40px;text-transform:none;${ap((t-tz-2.5)/0.6)}">Харин <span style="${BLUE}">замаа</span><br>сонгож чадна.</div></div>`;}
  return h;
},
c7b1(t,d,si){
  const tm=W(si,'биднийг'),END=T.duration-T.scenes[si].start;
  const s=320*eo((t-tm+0.3)/0.8);
  if(t<END+0.3)return `<div class="lg a" style="left:120px;top:300px;width:900px;padding:34px 40px;border-radius:30px;display:flex;align-items:center;gap:26px;${ap(t/0.5)}">
      <div style="flex:1"><div class="meta" style="font-size:20px">Дараагийн бичлэг</div><div class="lt" style="font-size:40px;margin-top:12px;line-height:1.2;white-space:normal">Мөнгө хэвлээд <b style="font-weight:800">ядуурлыг арилгаж</b> болохгүй гэж үү?</div></div>
      <div style="width:84px;height:84px;flex:none;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;font-size:36px">→</div></div>
    <div class="a" style="left:${1400-s*0.35}px;top:${330-s*0.35}px;width:${s*0.7}px;height:${s*0.7}px">${STAR()}</div><img class="a" src="../../brand/logo/logo-full.svg" style="left:${1400-97}px;top:450px;height:140px;opacity:${eo((t-tm+0.3)/0.5)};transform:scale(${lerp(.85,1,eo((t-tm+0.3)/0.6))});filter:drop-shadow(0 0 30px rgba(255,40,30,.35))">
    <div class="a" style="left:1060px;top:680px;width:680px;height:110px;border-radius:999px;background:radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%);box-shadow:0 0 60px rgba(255,30,20,.6),inset 0 2px 0 rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:46px;${ap((t-tm)/0.5)}"><span style="font-weight:500;opacity:.9;text-transform:none">@mongolmag</span>&nbsp;·&nbsp;ДАГААРАЙ</div>`;
  // YouTube end screen (elements placed in YouTube Studio over the empty boxes)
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
