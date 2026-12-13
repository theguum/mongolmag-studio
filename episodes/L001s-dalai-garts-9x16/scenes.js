// L001s — 9:16 summary of "Монгол Улс далайд гарцтай байсан бол?" (short.html engine + d3 maps)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',BLU='#2F8CFF',MN='496',CN='156',RU='643';
const C50x={};C50.forEach(f=>C50x[f.id]=f);
const UB=[106.92,47.92],ZU=[111.9,43.72],BJ=[116.4,39.9],TJ=[117.7,38.98];
const bbx=([[a,b],[c,d]])=>({type:'Feature',geometry:{type:'MultiPoint',coordinates:[[a,b],[c,d],[a,d],[c,b]]}});
function PROJ(v){
  if(v.type=='globe')return d3.geoOrthographic().rotate([-v.lon,-v.lat]).scale(v.scale).translate([v.cx,v.cy]).clipAngle(90);
  return d3.geoMercator().fitExtent([[v.rect[0],v.rect[1]],[v.rect[0]+v.rect[2],v.rect[1]+v.rect[3]]],bbx(v.box));
}
function MAP(v,fills={},extra=null,opt={}){
  const P=PROJ(v),path=d3.geoPath(P);let s='',top='';
  if(v.type=='globe')s+=`<circle cx="${v.cx}" cy="${v.cy}" r="${v.scale}" fill="#0b1626" stroke="rgba(120,180,255,.35)" stroke-width="2" style="filter:drop-shadow(0 0 50px rgba(47,140,255,.3))"/><path d="${path(d3.geoGraticule10())}" fill="none" stroke="rgba(255,255,255,.05)"/>`;
  else if(opt.sea)s+=`<rect x="${v.rect[0]}" y="${v.rect[1]}" width="${v.rect[2]}" height="${v.rect[3]}" rx="40" fill="${opt.sea}"/>`;
  for(const f of C50){const st=fills[f.id],d=path(f);if(!d)continue;
    if(st)top+=`<path d="${d}" fill="${st.fill||RED}" fill-opacity="${st.op??1}" stroke="${st.stroke||'#fff'}" stroke-width="${st.sw||2}" style="${st.glow?`filter:drop-shadow(0 0 ${st.glow}px ${st.fill||RED})`:''}"/>`;
    else s+=`<path d="${d}" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.22)" stroke-width=".8"/>`;}
  s+=top+(extra?extra(P,path):'');
  const clip=v.type=='globe'?'':`clip-path:inset(${v.rect[1]}px ${1080-v.rect[0]-v.rect[2]}px ${1920-v.rect[1]-v.rect[3]}px ${v.rect[0]}px round 40px)`;
  return `<svg class="a" style="left:0;top:0;overflow:visible;${clip}" width="1080" height="1920">${s}</svg>`;
}
const PT=(P,ll,r,c,g=12,o=1)=>{const p=P(ll);return `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" opacity="${o}" style="filter:drop-shadow(0 0 ${g}px ${c})"/>`};
const LB=(P,ll,t,dx,dy,fs=28,c='#fff',o=1,an='start')=>{const p=P(ll);return `<text x="${p[0]+dx}" y="${p[1]+dy}" fill="${c}" opacity="${o}" font-size="${fs}" font-weight="700" font-family="Inter" text-anchor="${an}" style="paint-order:stroke;stroke:rgba(0,0,0,.75);stroke-width:6px;letter-spacing:.04em">${t}</text>`};
function LN(path,pts,k,c=RED,w=7,dash=''){if(k<=0)return'';const n=pts.length-1,u=k*n,i=Math.floor(u),f=u-i,cs=pts.slice(0,i+1);if(i<n)cs.push(d3.geoInterpolate(pts[i],pts[i+1])(f));
  return `<path d="${path({type:'LineString',coordinates:cs})}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''} style="filter:drop-shadow(0 0 10px ${c})"/>`}
const PG=(P,pts,fill,stroke,op,dash='')=>`<polygon points="${pts.map(ll=>P(ll).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="3" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const COR=[[115.5,45.5],[118.2,46.6],[122.3,41.4],[122.0,40.9],[120.9,40.3],[120.0,40.6],[118.8,43.6]];
const EMP=[[28,46],[32,51],[40,57],[52,59],[62,58],[75,56],[90,53],[104,53],[118,54],[128,52],[134,46],[130,42],[125,40],[122,31],[119,25],[110,20],[106,22],[100,22],[97,26],[92,28],[84,29],[76,32],[70,32],[64,27],[58,25.5],[52,27],[48,30],[44,34],[40,37.5],[34,38],[32,41],[38,42],[40,44],[36,45.2],[31,46.5]];
const SHIP=c=>`<svg viewBox="0 0 64 40" width="100%" height="100%"><path d="M4 26h56l-8 12H12z" fill="${c}"/><rect x="16" y="14" width="10" height="10" fill="${c}" opacity=".8"/><rect x="28" y="10" width="10" height="14" fill="${c}" opacity=".65"/><rect x="40" y="16" width="10" height="8" fill="${c}" opacity=".8"/></svg>`;

Object.assign(scenes,{
hook(t,d,si){
  const tg=W(si,'гарцтай'),tb=W(si,'баян');
  const z=eio(t/3.5);
  const g={type:'globe',lon:lerp(30,104,z),lat:lerp(15,44,z),scale:lerp(300,560,eio((t-1)/3)),cx:540,cy:640};
  let h=MAP(g,{[MN]:{fill:RED,op:.9,glow:24*eo((t-.6)/1)}});
  h+=TITLE(t,84,1000,[['Монгол Улс','lt',64,'',0.1],['ДАЛАЙД','bd',150,BLUE,tg-0.6],['ГАРЦТАЙ','bd',150,'',tg-0.3],['байсан бол?','lt',64,'',tg+0.2]]);
  if(tb)h+=pill(84,1560,'Илүү баян байх байсан уу?',(t-tb+0.2)/0.4);
  return h;
},
dist(t,d,si){
  const tk=W(si,'ачаа');
  const v={type:'merc',box:[[86,35],[124,53]],rect:[60,330,960,700]};
  const r=eio((t-tk-0.2)/2.6);
  let h=MAP(v,{[MN]:{fill:RED,op:.85,glow:16}},(P,path)=>{let s=LN(path,[UB,ZU,BJ,TJ],r);
    s+=PT(P,UB,10,'#fff')+LB(P,UB,'УЛААНБААТАР',14,-16);
    if(r>.97)s+=PT(P,TJ,14,BLU,18)+LB(P,TJ,'ТЯНЬЖИН',-24,-28,30,'#9fd0ff',1,'end');return s;},{sea:'rgba(47,140,255,.08)'});
  h+=`<div class="lg a" style="left:84px;top:360px;padding:16px 28px;border-radius:24px;${ap(t/0.4)}"><span class="bd" style="font-size:56px;color:${RED}">#2</span><span class="lt" style="font-size:28px;margin-left:14px">том далайгүй улс</span></div>`;
  if(tk)h+=`<div class="a bd" style="left:560px;top:880px;font-size:120px;text-align:right;width:440px;${ap((t-tk-0.6)/0.4)}">${Math.round(1700*eio((t-tk-0.5)/2.2)).toLocaleString('en').replace(',',' ')}<span class="lt" style="font-size:48px"> км</span></div>`;
  return h;
},
cost(t,d,si){
  const tm=W(si,'монголын'),g=eio((t-0.8)/1.2),A=1-eo((t-tm+0.2)/0.4),B=eo((t-tm)/0.5);let h='';
  if(A>0.01){h+=`<div class="a" style="inset:0;opacity:${A}">`+TITLE(t,84,330,[['Тээврийн зардал','lt',56,'',0],[`+${Math.round(55*g)}%`,'bd',230,`color:${RED}`,0.6]]);
    [['Далайн эрэгтэй',1,'rgba(255,255,255,.3)'],['Далайгүй',1+.55*g,'linear-gradient(180deg,#FF6A5A,#C00000)']].forEach(([n,v,bg],i)=>{const hh=v*330*eo((t-0.3)/0.7);
      h+=`<div class="a" style="left:${200+i*400}px;top:${1080-hh}px;width:280px;height:${hh}px;border-radius:26px;background:${bg};${i?'box-shadow:0 0 50px rgba(255,31,31,.45)':''}"></div><div class="meta a" style="left:${160+i*400}px;width:360px;top:1100px;text-align:center;font-size:24px">${n}</div>`});
    h+='</div>';}
  if(B>0.01){const gg=eio((t-tm-0.6)/1.2),R=250,C=2*Math.PI*R;
    h+=`<div class="a" style="inset:0;opacity:${B}">`+TITLE(t-tm,84,330,[['Экспортын','lt',56,'',0],['ХЯТАД РУУ','bd',110,'',0.3]])+
      `<svg class="a" style="left:240px;top:560px" width="600" height="600"><g transform="translate(300,300) rotate(-90)"><circle r="${R}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="80"/><circle r="${R}" fill="none" stroke="${RED}" stroke-width="80" stroke-dasharray="${C*.914*gg} ${C}" style="filter:drop-shadow(0 0 18px rgba(255,31,31,.6))"/></g><text x="300" y="335" text-anchor="middle" fill="#fff" font-size="130" font-weight="800" font-family="Inter">${Math.round(91*gg)}%</text></svg></div>`;}
  return h;
},
hist(t,d,si){
  const tm=W(si,'их'),k=eo((t-tm)/1.2);
  const v={type:'merc',box:[[22,8],[145,64]],rect:[40,560,1000,520]};
  return TITLE(t,84,330,[['Нэгэн цагт','lt',56,'',0],['ИХ МОНГОЛ','bd',120,'',tm-0.2]])+
    MAP(v,{},(P)=>{let s=PG(P,EMP,RED,'rgba(255,130,110,.9)',.4*k);
      [[[133,38],'Номхон далай',-14,'end'],[[34,43],'Хар тэнгис',14,'start']].forEach(([ll,n,dx,an],i)=>{const o=eo((t-tm-1.2-i*0.8)/0.4);s+=PT(P,ll,12,BLU,18,o)+LB(P,ll,n.toUpperCase(),dx,-18,26,'#9fd0ff',o,an)});return s;},{sea:'rgba(47,140,255,.08)'})+
    `<div class="meta a" style="left:84px;top:1095px;font-size:20px;${ap((t-tm-0.6)/0.4)}">XIII зуун · хил ойролцоогоор</div>`;
},
whatif(t,d,si){
  const th=W(si,'худалдаа'),to=W(si,'худалдан'),tn=W(si,'шинэ'),k=eio(t/1.6);
  const v={type:'merc',box:[[86,36],[128,53]],rect:[60,330,960,560]};
  let h=MAP(v,{[MN]:{fill:RED,op:.85,glow:16}},(P)=>{let s=PG(P,COR,BLU,'#9fd0ff',.5*k,'10 7');if(k>.9)s+=PT(P,[121.2,40.5],14,'#fff',18);return s;},{sea:'rgba(47,140,255,.10)'});
  h+=`<div class="a lg pg" style="left:820px;top:350px;font-size:22px;${ap(t/0.4)}"><i style="background:#FFD21A;box-shadow:0 0 12px #FFD21A"></i>ТӨСӨӨЛӨЛ</div>`;
  [['Худалдаа хямдарна',th],['Худалдан авагч олширно',to],['Шинэ далайн хот',tn]].forEach(([x,at],i)=>h+=pill(84,920+i*78,x,(t-at)/0.4,'#3BD16F').replace('class="lg pg"','class="lg pg" data-b').replace('font-size','font-size').replace('style="','style="font-size:36px;padding:18px 32px;'));
  return h;
},
swiss(t,d,si){
  const tb=W(si,'баялгийн'),f=C50x['756'],P=d3.geoMercator().fitExtent([[40,40],[560,360]],f);
  let h=`<div class="lg a" style="left:240px;top:340px;width:600px;height:420px;border-radius:36px;${ap(t/0.5)}"><svg width="600" height="400" style="position:absolute;left:0;top:0"><path d="${d3.geoPath(P)(f)}" fill="${RED}" fill-opacity=".8" stroke="#fff" stroke-width="3" style="filter:drop-shadow(0 0 18px ${RED})"/></svg>
    <div class="bd" style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:40px">ШВЕЙЦАРЬ</div></div>`;
  h+=pill(250,790,'Далайгүй',(t-0.8)/0.4,'#fff')+pill(560,790,'Дэлхийн баян',(t-1.6)/0.4,'#3BD16F');
  if(tb)h+=`<div class="a" style="left:84px;top:900px;${ap((t-tb)/0.5)}"><span class="lt" style="font-size:52px;opacity:.55;text-decoration:line-through">Далай</span><div class="bd" style="font-size:120px;color:${RED};line-height:1">ХАРИЛЦАА</div></div>`;
  return h;
},
navy(t,d,si){
  const tk=W(si,'хөвсгөл'),td=W(si,'7'),bob=Math.sin(t*1.8)*8;
  let h=`<svg class="a" style="left:300px;top:330px;opacity:${eo((t-tk+0.3)/0.6)}" width="480" height="700" viewBox="250 20 400 680"><path d="M430 40 C470 60 520 50 540 110 C560 180 520 230 560 300 C600 380 560 450 600 520 C620 580 560 650 500 640 C440 630 420 560 400 500 C380 430 330 400 340 320 C350 250 300 200 340 130 C360 80 390 30 430 40Z" fill="rgba(47,140,255,.3)" stroke="#8FD3FF" stroke-width="3" style="filter:drop-shadow(0 0 22px rgba(47,140,255,.5))"/></svg>
   <div class="a" style="left:450px;top:${640+bob}px;width:200px;height:125px;opacity:${eo((t-tk)/0.5)}">${SHIP('#fff')}</div>
   <div class="meta a" style="left:0;right:0;text-align:center;top:1050px;font-size:24px;color:#9fd0ff;opacity:${eo((t-tk)/0.5)}">ХӨВСГӨЛ НУУР</div>`;
  if(td)h+=`<div class="a" style="left:84px;top:380px;${ap((t-td)/0.4)}"><div class="bd" style="font-size:200px;line-height:1;color:${RED}">7</div><div class="lt" style="font-size:36px">далайчин</div></div>`;
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 8 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);}
});
