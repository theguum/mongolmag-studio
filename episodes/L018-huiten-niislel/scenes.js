// L018 — Улаанбаатар яагаад дэлхийн хамгийн хүйтэн нийслэл вэ?  (16:9, engine/long/long.html — v3 kit)
const GREEN='#3BD16F',GOLD='#FFD21A',VIO='#A77BFF',ORA='#FF8A3D',COAL='#B9B9C6',ICE='#7FD6FF',FROST='#D8F6FF',DEEP='#3A8DFF';
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const SRC=(x,y,txt,k,fs=23)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=20;
  return `<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(k*4)}" width="1920" height="1080"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" style="filter:drop-shadow(0 0 8px ${col})"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></svg>`};
const ICARD=(x,y,w,h,k,e,l,s,col,es=130)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.1+es+22}px;text-align:center;font-size:${Math.min(40,(w-40)/(l.length*.66)).toFixed(1)}px;white-space:nowrap;${V.grad(col)}">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.1+es+80}px;text-align:center;font-size:28px;white-space:nowrap;opacity:.85">${s}</div>`:''}`);
const ROW4=(items,t,y=440,w=400,h=300)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*425,y,w,h,(t-at)/0.4,e,l,s,col,120)).join('');
const ROW3=(items,t,y=400,w=540,h=340)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*580,y,w,h,(t-at)/0.4,e,l,s,col,130)).join('');
const SVGF=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">${inner}</svg>`;
const ST=(x,y,tx,fs,col,op=1,anc='middle',w=800)=>`<text x="${x}" y="${y}" fill="${col}" opacity="${clamp(op)}" font-size="${fs}" font-weight="${w}" text-anchor="${anc}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${tx}</text>`;
const MINUS=s=>String(s).replace(/-/g,'−');

// --- L018 helpers ---
// thermometer: mercury slides from `from` to v (°C); ticks every 10°
const THERMO=(cx,top,h,v,k,col=ICE,from=15,min=-50,max=30)=>{const a=clamp(k*3),e=eio(clamp(k)),T=lerp(from,v,e),Y=x=>top+h-(x-min)/(max-min)*h,w=46,br=54;
  let s=`<g opacity="${a}"><rect x="${cx-w/2-9}" y="${top-12}" width="${w+18}" height="${h+40}" rx="${(w+18)/2}" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.55)" stroke-width="3"/><circle cx="${cx}" cy="${top+h+br*.92}" r="${br+9}" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.55)" stroke-width="3"/>`;
  for(let g=min;g<=max;g+=10)s+=`<line x1="${cx+w/2+16}" x2="${cx+w/2+(g%20?30:44)}" y1="${Y(g)}" y2="${Y(g)}" stroke="rgba(255,255,255,${g?.45:.8})" stroke-width="3"/>`+ST(cx+w/2+56,Y(g)+10,(g>0?'+':'')+MINUS(g)+'°',28,g?'rgba(255,255,255,.7)':'#fff',1,'start',600);
  s+=`<rect x="${cx-w/2+7}" y="${Y(T)}" width="${w-14}" height="${Math.max(0,top+h-Y(T))+br}" rx="${(w-14)/2}" fill="${col}" style="filter:drop-shadow(0 0 16px ${col})"/><circle cx="${cx}" cy="${top+h+br*.92}" r="${br-4}" fill="${col}" style="filter:drop-shadow(0 0 26px ${col})"/></g>`;
  return SVGF(s);};
// boiling water thrown into the air turns into a cloud of snow (deterministic particles)
const BURST=(t,x0,y0,t0)=>{const tt=t-t0;if(tt<0)return'';let s='';
  const fog=clamp(tt/0.8)*(1-clamp((tt-3)/2));s+=`<div class="a" style="left:${x0+120}px;top:${y0-430}px;width:${560+tt*90}px;height:${340+tt*60}px;border-radius:50%;background:radial-gradient(closest-side,rgba(235,248,255,.55),transparent);filter:blur(18px);opacity:${(fog*.8).toFixed(3)}"></div>`;
  for(let i=0;i<110;i++){const r1=V.rnd(i*3+1),r2=V.rnd(i*7+2),r3=V.rnd(i*11+3);
    const vx=300+r1*640,vy=-(560+r2*420),g=520,tb=Math.min(tt,0.75+r3*0.5);
    const x=x0+vx*tb+(tt-tb)*(36*(r1-.5)+20),y=y0+vy*tb+0.5*g*tb*tb+(tt-tb)*(55+r2*70)+Math.sin(tt*2+i)*6;
    const sz=3+r3*10,op=clamp(tt/0.12)*(1-clamp((tt-4)/2));
    s+=`<div class="a" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${sz.toFixed(1)}px;height:${sz.toFixed(1)}px;border-radius:50%;background:#fff;opacity:${(op*(.45+.55*r2)).toFixed(3)};filter:blur(${(r1*1.4).toFixed(1)}px);box-shadow:0 0 10px rgba(170,225,255,.85)"></div>`;}
  return s;};
// world map + every country's centre as a "capital" dot
const WV={type:'world',rect:[150,200,1620,700]};
const CAPS=(P,k,op=.6)=>C110.map((f,i)=>{const c=d3.geoCentroid(f);return PT(P,c,4.5,'#fff',6,clamp((k-V.rnd(i+7)*0.7)/0.25)*op)}).join('');
const MOS=[37.62,55.75],OTT=[-75.7,45.42],PAR=[2.35,48.86],AST=[71.45,51.17],HEL=[24.94,60.17],TOS=[98.28,48.76],BOH=[118.3,38.9];
const XMARK=(P,ll,k)=>{const p=P(ll),a=clamp(k);return p?`<g opacity="${a}" style="filter:drop-shadow(0 0 10px ${RED})"><path d="M${p[0]-16},${p[1]-16}L${p[0]+16},${p[1]+16}M${p[0]+16},${p[1]-16}L${p[0]-16},${p[1]+16}" stroke="${RED}" stroke-width="7" stroke-linecap="round"/></g>`:''};
const RING=(P,ll,t,k,col=ICE,r=40)=>{const p=P(ll),a=clamp(k);if(!p)return'';let s='';for(let i=0;i<2;i++){const q=((t*.8+i/2)%1);s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${r*(.4+q*1.4)}" fill="none" stroke="${col}" stroke-width="4" opacity="${a*(1-q)}"/>`;}return s;};
// a parallel (line of latitude) drawn left→right up to k
const PARALLEL=(path,lat,lon0,lon1,k,col,w=4,dash='14 10')=>{const pts=[];for(let l=lon0;l<=lon1+0.01;l+=4)pts.push([l,lat]);return LINE(path,pts,k,col,w,dash);};
// diverging horizontal bars around a zero line: rows [label, value, display, colour, at]
const DIVBARS=(t,x0,y,rows,px,o={})=>{let s=`<div class="a" style="left:${x0-2}px;top:${y-30}px;width:4px;height:${rows.length*(o.rh||112)+20}px;border-radius:2px;background:rgba(255,255,255,.6)"></div><div class="meta a" style="left:${x0-30}px;top:${y-72}px;font-size:26px">0 °C</div>`;
  rows.forEach(([l,v,disp,col,at],i)=>{const k=eo(clamp((t-at)/0.9)),w=Math.abs(v)*px*k,yy=y+i*(o.rh||112),neg=v<0;
    s+=`<div class="a bd" style="left:${o.lx||110}px;top:${yy+8}px;font-size:${o.lf||42}px;white-space:nowrap;line-height:1;${ap((t-at+0.25)/0.4)}">${l}</div>`;
    s+=`<div class="a" style="left:${neg?x0-w:x0}px;top:${yy}px;width:${w}px;height:66px;border-radius:${neg?'16px 0 0 16px':'0 16px 16px 0'};background:linear-gradient(180deg,color-mix(in srgb,${col} 70%,#fff),${col} 55%,color-mix(in srgb,${col} 78%,#000));box-shadow:0 0 34px ${col}77"></div>`;
    s+=`<div class="a bd" style="left:${neg?x0-w-200:x0+w+22}px;width:${neg?180:300}px;text-align:${neg?'right':'left'};top:${yy+8}px;font-size:${o.vf||48}px;line-height:1;white-space:nowrap;${V.grad(col)};opacity:${clamp((t-at-0.3)/0.4)}">${disp}</div>`;});
  return s;};
// vertical temperature range (coldest → warmest month)
const RANGE=(x,top,h,lo,hi,k,lab,disp,min=-30,max=30)=>{const Y=v=>top+h-(v-min)/(max-min)*h,e=eio(clamp(k)),a=clamp(k*3),y1=Y(lo),y2=lerp(y1,Y(hi),e);
  return `<div class="a" style="left:${x}px;top:${y2}px;width:130px;height:${Math.max(0,y1-y2)}px;border-radius:65px;background:linear-gradient(0deg,${ICE},#ffffff 55%,${ORA});box-shadow:0 0 40px rgba(127,214,255,.45);opacity:${a}"></div>
    <div class="a bd" style="left:${x-80}px;width:290px;text-align:center;top:${top+h+26}px;font-size:40px;white-space:nowrap;opacity:${a}">${lab}</div>
    <div class="a bd" style="left:${x+160}px;top:${(y1+y2)/2-50}px;font-size:96px;line-height:1;white-space:nowrap;${V.grad(GOLD)};opacity:${clamp((k-0.8)/0.3)}">${disp}</div>`;};
const TAXIS=(x,top,h,min=-30,max=30)=>{const Y=v=>top+h-(v-min)/(max-min)*h;let s='';for(let g=min;g<=max;g+=10)s+=`<line x1="${x}" x2="1500" y1="${Y(g)}" y2="${Y(g)}" stroke="rgba(255,255,255,${g?.08:.35})" stroke-width="${g?1.5:2.5}"/>`+ST(x-14,Y(g)+9,(g>0?'+':'')+MINUS(g)+'°',26,'rgba(255,255,255,.6)',1,'end',600);return SVGF(s);};
// Asia map views
const AV={type:'merc',box:[[52,24],[136,58]],rect:[760,190,1060,640]};
const AV2={type:'merc',box:[[62,32],[126,54]],rect:[820,200,1000,620]};
const EUV={type:'merc',box:[[-30,30],[128,64]],rect:[110,190,1700,560]};
const MNV={type:'merc',box:[[87.5,41.3],[120,52.3]],rect:[1000,260,820,520]};
const AMAP=(v,fills,extra,res=50)=>MAP(v,fills,extra,res);
const MNF=(op=.5,col=DEEP)=>({[MN]:{fill:col,op,stroke:'rgba(255,255,255,.75)',sw:2,glow:10}});
// cross-section of the Tuul valley (screen space): mountains left/right, city at the bottom
const VX0=360,VX1=1560,VBOT=860,VTOP=380;
const VALLEY=(k,o={})=>{const a=clamp(k);const L=`M${VX0-260},${VBOT} L${VX0-260},${VTOP+40} Q${VX0-120},${VTOP-90} ${VX0+40},${VTOP+30} Q${VX0+200},${VTOP+180} ${VX0+330},${VBOT-60} L${VX0+330},${VBOT} Z`,
  R=`M${VX1+260},${VBOT} L${VX1+260},${VTOP+20} Q${VX1+120},${VTOP-120} ${VX1-60},${VTOP+20} Q${VX1-210},${VTOP+170} ${VX1-330},${VBOT-60} L${VX1-330},${VBOT} Z`;
  let s=`<g opacity="${a}"><path d="${L}" fill="#1d2433" stroke="rgba(255,255,255,.35)" stroke-width="3"/><path d="${R}" fill="#1d2433" stroke="rgba(255,255,255,.35)" stroke-width="3"/>
   <path d="M${VX0-120},${VTOP-46} Q${VX0-60},${VTOP-76} ${VX0+10},${VTOP-10} L${VX0-30},${VTOP+10} Z" fill="rgba(255,255,255,.85)"/><path d="M${VX1+150},${VTOP-70} Q${VX1+80},${VTOP-110} ${VX1-10},${VTOP-6} L${VX1+40},${VTOP+14} Z" fill="rgba(255,255,255,.85)"/>
   <rect x="${VX0+330}" y="${VBOT-60}" width="${VX1-VX0-660}" height="60" fill="#151a24" stroke="rgba(255,255,255,.25)" stroke-width="2"/>`;
  // city blocks on the valley floor
  for(let i=0;i<14;i++){const bw=(VX1-VX0-700)/14,h=30+V.rnd(i+3)*80,x=VX0+350+i*bw;s+=`<rect x="${x}" y="${VBOT-60-h}" width="${bw-8}" height="${h}" rx="4" fill="#2a3245" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>`;
    for(let r=0;r<Math.floor(h/22);r++)s+=`<rect x="${x+8}" y="${VBOT-60-h+8+r*22}" width="${bw-24}" height="8" rx="2" fill="rgba(255,210,120,${.25+.3*V.rnd(i*9+r)})"/>`;}
  if(o.labels!==false)s+=ST(VX0-80,VTOP-110,o.lt||'',30,'#fff',1,'middle',700)+ST(VX1+70,VTOP-140,o.rt||'',30,'#fff',1,'middle',700);
  return SVGF(s+'</g>');};
// cold air pooling: blue layer whose top rises to `lvl` (0..1 of the valley depth)
const POOL=(lvl,op=.55)=>{const y=VBOT-60-(VBOT-60-VTOP-40)*clamp(lvl);return SVGF(`<defs><linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ICE}" stop-opacity="${op*.55}"/><stop offset="1" stop-color="${DEEP}" stop-opacity="${op}"/></linearGradient></defs><rect x="${VX0-260}" y="${y}" width="${VX1-VX0+520}" height="${VBOT-60-y}" fill="url(#pool)"/><line x1="${VX0-260}" x2="${VX1+260}" y1="${y}" y2="${y}" stroke="${ICE}" stroke-width="3" opacity="${op}" stroke-dasharray="10 10"/>`);};
// smoke plumes rising from the floor, flattening under a lid at y=lid
const SMOKE=(t,k,lid)=>{let s='';const a=clamp(k);for(let i=0;i<26;i++){const x0=VX0+380+V.rnd(i*5+1)*(VX1-VX0-760),ph=(t*0.22+V.rnd(i*3+2))%1,y=VBOT-80-ph*(VBOT-80-lid),
    spread=ph>.75?(ph-.75)*4:0,r=26+ph*46+spread*60,x=x0+(V.rnd(i)-.5)*spread*260;
    s+=`<circle cx="${x.toFixed(1)}" cy="${Math.max(lid+r*.4,y).toFixed(1)}" r="${r.toFixed(1)}" fill="rgba(150,150,160,${(.16*a*(1-ph*.3)).toFixed(3)})"/>`;}
  return SVGF(`<g style="filter:blur(8px)">${s}</g>`);};
const GER=(cx,cy,k,sc=1,layers=1)=>{const a=clamp(k),e=eo(a);let felt='';for(let i=layers-1;i>0;i--)felt+=`<path d="M${-150-i*10} ${30}Q${-120-i*8} ${-90-i*12} 0 ${-120-i*14}Q${120+i*8} ${-90-i*12} ${150+i*10} 30Z" fill="none" stroke="rgba(255,255,255,${.35-i*.08})" stroke-width="4"/>`;
  return SVGF(`<g opacity="${a}" transform="translate(${cx} ${cy+30*(1-e)}) scale(${sc})"><ellipse cx="0" cy="150" rx="320" ry="34" fill="rgba(255,255,255,.06)"/>${felt}
   <path d="M-150 30Q-120 -90 0 -120Q120 -90 150 30Z" fill="#f4f1ea"/><rect x="-150" y="30" width="300" height="110" rx="8" fill="#e4dfd3"/><path d="M-150 50H150M-150 85H150" stroke="#c9a35a" stroke-width="7"/><rect x="-32" y="58" width="64" height="82" rx="6" fill="#d23c3c"/><rect x="-14" y="-140" width="28" height="22" rx="4" fill="#c9a35a"/><rect x="30" y="-150" width="16" height="44" rx="3" fill="#6b6b75"/></g>`);};

Object.assign(SC,{
// 0 Intro
c0b0(t,d,si){
  const tb=W(si,'буцалж'),tc=W(si,'цацахад'),tu=W(si,'улаанбаатарын');
  let h=V.tint(ICE,.12,'40% 40%')+V.snow(t,60,.7);
  h+=V.stat(110,200,(t+0.2)/0.45,{meta:'ӨВЛИЙН ЕРДИЙН НЭГ ШӨНӨ',v:'−30',unit:'°C',col:ICE,fs:220});
  h+=THERMO(1640,250,470,-30,(t+0.1)/1.6,ICE);
  h+=V.emo(560,560,190,'🫖',(t-tb+0.3)/0.4,{bob:0,extra:`transform:rotate(${lerp(0,-38,eo(clamp((t-tc+0.2)/0.4)))}deg)`});
  h+=BURST(t,700,600,tc);
  h+=V.chip(114,830,'💨 Буцалж буй ус → цас',(t-tc-0.6)/0.4,ICE,42);
  h+=V.txt(1040,820,'УЛААНБААТАР',(t-tu)/0.45,{col:FROST,fs:74});
  return h;
},
c0b1(t,d,si){
  const tn=W(si,'нийслэл'),tm=W(si,'москва'),to=W(si,'оттава'),tu=W(si,'улаанбаатар');
  let h=MAP(WV,{},(P)=>CAPS(P,(t-0.2)/1.4,tu&&t>tu?.3:.6)+PT(P,MOS,9,COAL,10,clamp((t-tm)/0.3))+XMARK(P,MOS,(t-tm-0.4)/0.3)+LBL(P,MOS,'МОСКВА',-20,-16,26,'#fff',clamp((t-tm)/0.3),'end',800)
    +PT(P,OTT,9,COAL,10,clamp((t-to)/0.3))+XMARK(P,OTT,(t-to-0.4)/0.3)+LBL(P,OTT,'ОТТАВА',18,-14,26,'#fff',clamp((t-to)/0.3),'start',800)
    +RING(P,UB,t,(t-tu)/0.4,ICE,60)+PT(P,UB,13,ICE,22,clamp((t-tu)/0.3))+LBL(P,UB,'УЛААНБААТАР',0,-30,34,FROST,clamp((t-tu)/0.3),'middle',800),110);
  h+=HEAD(t,110,150,[['Дэлхийд ≈200 нийслэл бий','lt',54,'',-0.6]]);
  h+=V.txt(110,860,'ХАМГИЙН ХҮЙТЭН НЬ — УЛААНБААТАР',(t-tu)/0.45,{col:ICE,fs:62});
  return h;
},
c0b2(t,d,si){
  const tp=W(si,'парисаас'),tr=W(si,'урд'),tb=W(si,'бороо'),tm=W(si,'манайд'),ty=W(si,'яагаад'),td=W(si,'дөрвөн');
  let h=MAP(EUV,{},(P,path)=>PARALLEL(path,48.4,-12,124,(t-tp+0.2)/2.2,'rgba(255,255,255,.55)',3)
    +PT(P,PAR,12,ORA,16,clamp((t-tp)/0.3))+LBL(P,PAR,'ПАРИС · 48,9°',0,-28,30,'#fff',clamp((t-tp)/0.3),'middle',800)
    +PT(P,UB,12,ICE,16,clamp((t-tr)/0.3))+LBL(P,UB,'УЛААНБААТАР · 47,9°',0,44,30,FROST,clamp((t-tr)/0.3),'middle',800),50);
  h+=HEAD(t,110,150,[['Нэг өргөрөгт — өөр өвөл','lt',54,'',-0.6]]);
  h+=V.chip(114,780,'🌧️ Парис: өвөл бороо',(t-tb)/0.4,ORA,42);
  h+=V.chip(114,890,'🥶 Улаанбаатар: −30 °C',(t-tm)/0.4,ICE,42);
  h+=V.txt(1240,760,'ЯАГААД?',(t-ty)/0.45,{col:GOLD,fs:110});
  h+=V.chip(1244,890,'4 шалтгаан',(t-td)/0.4,GOLD,36);
  return h;
},
c0b3(t,d){return STING(t,d);},
// 1 How cold
c1b0(t,d,si){
  const tj=W(si,'жилийн'),tc=W(si,'цорын');
  let h=V.tint(ICE,.12)+V.stat(110,190,(t-tj+0.3)/0.45,{meta:'ЖИЛИЙН ДУНДАЖ ТЕМПЕРАТУР',v:'≈ −1',unit:'°C',col:ICE,fs:210});
  h+=THERMO(1600,230,520,-1,(t-tj)/1.4,ICE,20);
  h+=V.txt(110,560,'ТЭГЭЭС ДООШ',(t-tc+0.3)/0.45,{col:'#fff',fs:96});
  h+=V.chip(114,720,'🌍 Ийм цорын ганц нийслэл',(t-tc)/0.4,ICE,46);
  h+=SRC(118,840,'WorldAtlas: −0,8 °C · эх сурвалжаас хамаарч −0,4…−1,3 °C',(t-tc)/0.4,24);
  return h;
},
c1b1(t,d,si){
  const tn=W(si,'нэгдүгээр'),tx=W(si,'хорь'),ts=W(si,'шөнөдөө'),ta=W(si,'амьсгал'),td=W(si,'дөчөөс');
  let h=V.tint(DEEP,.14)+V.snow(t,40,.5);
  h+=V.stat(110,170,(t-tn+0.2)/0.45,{meta:'НЭГДҮГЭЭР САРЫН ДУНДАЖ',v:'≈ −21',unit:'°C',col:ICE,fs:190});
  h+=V.chip(114,470,'🌙 Шөнө −30 °C — энгийн',(t-ts)/0.4,ICE,46);
  h+=V.chip(114,600,'❄️ Амьсгал сормуусан дээр цан болно',(t-ta)/0.4,FROST,46);
  h+=V.chip(114,730,'📉 −40 °C-аас ч доош буусан',(t-td)/0.4,DEEP,46);
  h+=V.emo(1330,230,400,'🥶',(t-tn)/0.5,{glow:'rgba(127,214,255,.25)'});
  h+=SRC(118,850,'1-р сарын хамгийн бага ≈ −44 °C (1957)',(t-td)/0.4,24);
  return h;
},
c1b2(t,d,si){
  const tc=W(si,'цельс'),tf=W(si,'фаренгейт'),tt=W(si,'таардаг');
  let h=HEAD(t,110,150,[['Сонирхолтой баримт','lt',54,'',-0.6]]);
  h+=NODE(560,470,'−40 °C',(t-tc)/0.4,ICE,96);
  h+=V.txt(905,410,'=',(t-tf)/0.4,{col:'#fff',fs:130});
  h+=NODE(1320,470,'−40 °F',(t-tf)/0.4,ORA,96);
  h+=V.chip(114,700,'🌡️ Цельс, Фаренгейт таардаг цорын ганц цэг',(t-tt)/0.4,GOLD,46);
  return h;
},
c1b3(t,d,si){
  const ta=W(si,'астана'),tm=W(si,'москва'),to=W(si,'оттава'),th=W(si,'хельсинки'),tx=W(si,'хоёрдугаар');
  let h=HEAD(t,110,150,[['Жилийн дундаж температур','lt',54,'',-0.6]]);
  h+=DIVBARS(t,820,300,[['🇲🇳 Улаанбаатар',-1,'≈ −1°',ICE,0.2],['🇰🇿 Астана',3.5,'≈ +3,5°',ORA,ta],['🇷🇺 Москва',6,'≈ +6°',ORA,tm],['🇨🇦 Оттава',6,'≈ +6°',ORA,to],['🇫🇮 Хельсинки',6,'≈ +6°',ORA,th]],110,{rh:112});
  h+=V.chip(1180,180,'4+ градусаар хүйтэн',(t-tx)/0.4,ICE,40);
  return h;
},
// 2 Far from the sea
c2b0(t,d,si){
  const tg=W(si,'гарцгүй'),tx=W(si,'хоёрдугаарт'),to=W(si,'ойрын'),tm=W(si,'мянга');
  let h=AMAP(AV2,{[MN]:{fill:DEEP,op:.55,stroke:'rgba(255,255,255,.8)',sw:2,glow:12},'398':{fill:COAL,op:.4*clamp((t-tx)/0.4),stroke:'rgba(255,255,255,.5)',sw:1.5}},(P,path)=>
    LINE(path,[UB,BOH],clamp((t-to+0.2)/1.4),GOLD,5,'14 10')+PT(P,UB,11,'#fff',14,1)+LBL(P,UB,'УЛААНБААТАР',0,-24,26,'#fff',1,'middle',800)
    +PT(P,BOH,10,ICE,14,clamp((t-to-1)/0.3))+LBL(P,BOH,'ДАЛАЙ',18,10,26,ICE,clamp((t-to-1)/0.3),'start',800)
    +LBL(P,[114.5,42.6],'≈1 300 км',22,0,34,GOLD,clamp((t-tm)/0.4),'start',800)
    +LBL(P,[68,48],'КАЗАХСТАН · №1',0,0,26,'#fff',clamp((t-tx)/0.4)*.9,'middle',800)+LBL(P,[101,45.2],'МОНГОЛ · №2',0,0,28,'#fff',clamp((t-tx)/0.4),'middle',800),50);
  h+=HEAD(t,110,150,[['Шалтгаан №1','lt',48,'',-0.6]]);
  h+=V.txt(110,230,'ДАЛАЙГААС ХОЛ',(t+0.1)/0.45,{col:ICE,fs:92});
  h+=V.chip(114,420,'🚫 Далайд гарцгүй',(t-tg)/0.4,RED,42);
  h+=V.chip(114,540,'Хэмжээгээрээ №2 (Казахстаны дараа)',(t-tx)/0.4,COAL,36);
  h+=V.chip(114,660,'🌊 Хамгийн ойрын далай ≈1 300 км',(t-tm)/0.4,GOLD,40);
  return h;
},
c2b1(t,d,si){
  const tz=W(si,'зун'),tw=W(si,'өвөл'),tt=W(si,'тиймээс');
  let h=HEAD(t,110,150,[['Далай = асар том дулааны сав','lt',54,'',-0.6]]);
  h+=ICARD(110,250,820,430,(t-tz)/0.4,'☀️','Зун: дулаан шингээнэ','далай аажмаар халж, дулааныг хадгална',ORA,150);
  h+=ICARD(990,250,820,430,(t-tw)/0.4,'❄️','Өвөл: дулаанаа буцааж өгнө','эргийн агаарыг дулаацуулна',ICE,150);
  h+=ARR(520,730,520,800,(t-tz-0.4)/0.5,ORA,8)+ARR(1400,800,1400,730,(t-tw-0.4)/0.5,ICE,8);
  h+=V.chip(114,840,'🏙️ Далайн эргийн хот = зөөлөн өвөл',(t-tt)/0.4,GREEN,42);
  return h;
},
c2b2(t,d,si){
  const ta=W(si,'атлантын'),th=W(si,'халаагуур'),tx=W(si,'хуурай'),te=W(si,'эх');
  let h=MAP(EUV,{},(P,path)=>{let s='';for(let i=0;i<4;i++){const y0=40+i*4.5;s+=LINE(path,[[-28,y0],[-12,y0+3],[2,y0+5.5]],clamp((t-ta-i*0.15)/1.0),ORA,6);}
    return s+PT(P,PAR,12,ORA,16,1)+LBL(P,PAR,'ПАРИС',0,-26,30,'#fff',1,'middle',800)+LBL(P,[-24,36],'АТЛАНТЫН ДАЛАЙ',0,0,26,ORA,clamp((t-ta)/0.4),'middle',800)
      +PT(P,UB,12,ICE,16,1)+LBL(P,UB,'УЛААНБААТАР',0,-26,30,FROST,1,'middle',800)+RING(P,UB,t,(t-th)/0.4,ICE,50);},50);
  h+=HEAD(t,110,150,[['Парис ба Улаанбаатар','lt',54,'',-0.6]]);
  h+=V.chip(1250,600,'🚫 Халаагуур байхгүй',(t-th)/0.4,ICE,40);
  h+=V.chip(114,780,'🏜️ Хуурай газар: хурдан халж, хурдан хөрнө',(t-tx)/0.4,COAL,40);
  h+=V.txt(110,880,'ЭХ ГАЗРЫН ЭРС ТЭС УУР АМЬСГАЛ',(t-te)/0.45,{col:GOLD,fs:58});
  return h;
},
c2b3(t,d,si){
  const tx=W(si,'зөрүү'),tp=W(si,'парист');
  let h=HEAD(t,110,150,[['Хамгийн хүйтэн ↔ дулаан сар','lt',54,'',-0.6]]);
  h+=TAXIS(560,240,560);
  h+=RANGE(700,240,560,-21,18,(t-0.3)/1.4,'Улаанбаатар','≈40°');
  h+=RANGE(1180,240,560,5,20,(t-tp)/1.2,'Парис','≈15°');
  h+=SRC(118,900,'1-р сар ↔ 7-р сарын дундаж · ойролцоо',(t-tx)/0.4,24);
  return h;
},
// 3 Altitude
c3b0(t,d,si){
  const tm=W(si,'мянга');
  const r=eio(clamp((t+0.2)/2.4)),Y=m=>860-m*0.36,xr=110+1700*r;
  const prof=`M110,${Y(0)} L430,${Y(0)} C560,${Y(0)} 620,${Y(500)} 760,${Y(700)} S980,${Y(1000)} 1120,${Y(1180)} S1300,${Y(1320)} 1420,${Y(1350)} L1810,${Y(1350)} L1810,880 L110,880 Z`;
  let h=SVGF(`<defs><clipPath id="l18p"><rect x="0" y="0" width="${xr}" height="1080"/></clipPath><linearGradient id="l18g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4660"/><stop offset="1" stop-color="#151a26"/></linearGradient></defs>
    <rect x="110" y="${Y(0)}" width="330" height="${880-Y(0)}" fill="rgba(47,140,255,.35)"/><g clip-path="url(#l18p)"><path d="${prof}" fill="url(#l18g)" stroke="rgba(255,255,255,.55)" stroke-width="3"/></g>
    <line x1="110" x2="1810" y1="${Y(0)}" y2="${Y(0)}" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="10 10"/>
    <line x1="1500" x2="1500" y1="${Y(1350)}" y2="${Y(0)}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="8 8" opacity="${clamp((t-tm)/0.4)}"/>`
    +ST(270,Y(0)+50,'Далайн түвшин · 0 м',28,'#fff',1,'middle',700));
  h+=PT_SCREEN(1500,Y(1350),(t-tm)/0.4);
  h+=V.emo(1440,Y(1350)-150,130,'🏙️',(t-tm)/0.4,{bob:0});
  h+=HEAD(t,110,150,[['Шалтгаан №2','lt',48,'',-0.6]]);
  h+=V.txt(110,230,'ӨНДӨРТ ОРШДОГ',(t+0.1)/0.45,{col:ICE,fs:92});
  h+=V.txt(1530,Y(700)-10,'1 350 м',(t-tm)/0.45,{col:GOLD,fs:80});
  return h;
},
c3b1(t,d,si){
  const td=W(si,'дунджаар'),tz=W(si,'зургаа'),tt=W(si,'тэгэхээр'),tn=W(si,'найм');
  let h=HEAD(t,110,150,[['Өндөр = хүйтэн','lt',54,'',-0.6]]);
  const Y=km=>840-km*380;
  h+=SVGF(`<path d="M1040,840 L1420,${Y(1.35)} L1800,840 Z" fill="#1d2433" stroke="rgba(255,255,255,.45)" stroke-width="3" opacity="${clamp(t/0.4)}"/>`
    +[[0,'0 км','±0 °C','#fff',0],[1,'1 км','≈ −6,5 °C',ICE,td],[1.35,'1,35 км','≈ −9 °C',DEEP,tn]].map(([km,a,b,c,at])=>`<g opacity="${clamp((t-at)/0.4)}"><line x1="${1420-(1-km/1.35)*380}" x2="1840" y1="${Y(km)}" y2="${Y(km)}" stroke="${c}" stroke-width="3" stroke-dasharray="8 8"/>${ST(1030-(1-km/1.35)*0,Y(km)+10,a,30,'#fff',1,'end',700)}${ST(1860,Y(km)+10,b,32,c,1,'end',800)}</g>`).join(''));
  h+=V.chip(114,300,'💨 Агаар сийрэгжиж, хүйтэрнэ',(t-0.3)/0.4,COAL,42);
  h+=V.chip(114,430,'⬆️ 1 км тутамд ≈ −6,5 °C',(t-tz)/0.4,ICE,42);
  h+=V.stat(110,560,(t-tn+0.2)/0.45,{meta:'ЗӨВХӨН ӨНДРӨӨС',v:'−8…−9',unit:'°C',col:ICE,fs:150});
  return h;
},
c3b2(t,d,si){
  const tk=W(si,'килиманжаро'),tm=W(si,'монголын'),th=W(si,'хүйтний');
  let h=HEAD(t,110,150,[['Халуун оронд ч оргил нь цастай','lt',54,'',-0.6]]);
  h+=ICARD(110,260,820,380,(t-tk+0.4)/0.4,'🏔️','Килиманжаро','экваторын ойролцоо · оргилд нь мөсөн гол',ORA,170);
  h+=ICARD(990,260,820,380,(t-tm)/0.4,'⛰️','Хүйтний оргил','4 374 м · Монголын хамгийн өндөр',ICE,170);
  h+=V.txt(990,700,'«ХҮЙТЭН» ГЭСЭН НЭРТЭЙ',(t-th)/0.45,{col:FROST,fs:60});
  h+=V.chip(114,710,'🧊 Өндөр = хүйтэн',(t-tk)/0.4,ICE,42);
  return h;
},
// 4 Siberian High
c4b0(t,d,si){
  const ts=W(si,'сибирийн'),tx=W(si,'хүчтэй'),ta=W(si,'антициклон');
  const k=clamp((t-ts+0.6)/1.2);
  let h=AMAP(AV,MNF(.35),(P)=>{const c=P([97,50]);let s='';for(let i=4;i>=1;i--)s+=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${(i*95)*eo(clamp(k*1.3-(4-i)*0.12))}" ry="${(i*62)*eo(clamp(k*1.3-(4-i)*0.12))}" fill="none" stroke="${ICE}" stroke-width="3" opacity="${.75-i*.12}" style="filter:drop-shadow(0 0 8px ${ICE})"/>`;
    for(let j=0;j<8;j++){const a0=j/8*Math.PI*2+t*0.25,r0=110,r1=300;s+=`<line x1="${c[0]+Math.cos(a0)*r0}" y1="${c[1]+Math.sin(a0)*r0*.66}" x2="${c[0]+Math.cos(a0+.35)*r1}" y2="${c[1]+Math.sin(a0+.35)*r1*.66}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="${.6*clamp((t-tx)/0.5)}" stroke-dasharray="2 14"/>`;}
    return s+`<circle cx="${c[0]}" cy="${c[1]}" r="58" fill="${DEEP}" opacity="${clamp(k*2)}" style="filter:drop-shadow(0 0 30px ${ICE})"/>`+ST(c[0],c[1]+22,'Ө',64,'#fff',clamp(k*2),'middle',900);},50);
  h+=HEAD(t,110,150,[['Шалтгаан №3','lt',48,'',-0.6]]);
  h+=V.txt(110,230,'АГААРЫН ДАРАЛТ',(t+0.1)/0.45,{col:ICE,fs:92});
  h+=V.chip(114,420,'🌀 Өвөл тогтдог өндөр даралт',(t-ts+0.3)/0.4,ICE,40);
  h+=V.chip(114,540,'💪 Дэлхийн хамгийн хүчтэй',(t-tx)/0.4,GOLD,40);
  h+=V.txt(110,680,'СИБИРИЙН',(t-ta+0.4)/0.45,{col:'#fff',fs:72});
  h+=V.txt(110,770,'АНТИЦИКЛОН',(t-ta)/0.45,{col:ICE,fs:88});
  return h;
},
c4b1(t,d,si){
  const th=W(si,'хүнд'),tt=W(si,'тэнгэр'),tm=W(si,'мөнх'),tj=W(si,'жилд');
  let h=HEAD(t,110,150,[['Хүйтэн агаар доош сууна','lt',54,'',-0.6]]);
  h+=V.card(1040,230,760,560,(t-th+0.3)/0.4,'',34,'background:linear-gradient(180deg,rgba(80,160,255,.22),rgba(255,255,255,.04))');
  for(let i=0;i<5;i++){const x=1110+i*150,ph=((t*0.6+i*0.2)%1);h+=ARR(x,300+ph*120,x,420+ph*120,(t-th-i*0.08)/0.4*(1-ph*.0),ICE,7);}
  h+=V.emo(1330,560,190,'☀️',(t-tt)/0.4,{glow:'rgba(255,210,26,.25)'});
  h+=SVGF(`<rect x="1060" y="760" width="720" height="16" rx="8" fill="rgba(255,255,255,.35)" opacity="${clamp((t-th)/0.4)}"/>`);
  h+=V.chip(114,280,'⬇️ Хүйтэн агаар хүнд — доош сууна',(t-th)/0.4,ICE,40);
  h+=V.chip(114,400,'☁️ Үүлгүй, цэлмэг тэнгэр',(t-tt)/0.4,GOLD,40);
  h+=V.txt(110,540,'МӨНХ ХӨХ ТЭНГЭР',(t-tm)/0.45,{col:'#8FD3FF',fs:76});
  h+=V.stat(110,650,(t-tj+0.2)/0.45,{meta:'ЖИЛД',v:'≈250',unit:'өдөр нартай',col:GOLD,fs:130});
  return h;
},
c4b2(t,d,si){
  const tx=W(si,'хөнжилгүй'),tu=W(si,'үүл'),ts=W(si,'сансар');
  let h=HEAD(t,110,150,[['Цэлмэг шөнө = хөнжилгүй унтах','lt',54,'',-0.6]]);
  // left: cloudy night (heat bounces back)
  h+=V.card(110,250,820,560,(t-0.2)/0.4,'',34,'background:rgba(255,255,255,.04)');
  h+=V.emo(400,280,200,'☁️',(t-0.3)/0.4,{bob:0});
  h+=ARR(330,740,330,500,(t-tx)/0.5,ORA,7)+ARR(470,500,470,720,(t-tx-0.6)/0.5,ORA,7)+ARR(610,740,610,500,(t-tx-0.2)/0.5,ORA,7);
  h+=SVGF(ST(520,790,'Үүлтэй: дулаан буцаж ирнэ',32,'#fff',clamp((t-tx)/0.4),'middle',700));
  // right: clear night (heat escapes to space)
  h+=V.card(990,250,820,560,(t-tu)/0.4,'',34,'background:rgba(20,30,60,.35)');
  h+=V.emo(1300,280,180,'🌌',(t-tu)/0.4,{bob:0});
  for(let i=0;i<4;i++){const ph=((t*0.7+i*0.25)%1);h+=ARR(1120+i*170,740-ph*60,1120+i*170,500-ph*220,(t-ts-i*0.1)/0.5,ORA,7);}
  h+=SVGF(ST(1400,790,'Цэлмэг: дулаан сансар руу',32,'#fff',clamp((t-ts)/0.4),'middle',700));
  h+=V.txt(110,860,'ДУЛААН САНСАР РУУ АЛДАГДАНА',(t-ts-0.3)/0.45,{col:ICE,fs:56});
  return h;
},
c4b3(t,d,si){
  const tr=W(si,'рекорд'),tz=W(si,'завхан'),tk=W(si,'хоёр');
  let h=MAP(MNV,MNF(.4),(P)=>RING(P,TOS,t,(t-tz)/0.4,GOLD,48)+PT(P,TOS,12,GOLD,18,clamp((t-tz)/0.3))+LBL(P,TOS,'ТОСОНЦЭНГЭЛ',0,-34,30,'#fff',clamp((t-tz)/0.3),'middle',800)+PT(P,UB,8,'#fff',10,.8)+LBL(P,UB,'УБ',14,8,22,'#fff',.7,'start',700),50);
  h+=HEAD(t,110,150,[['Дэлхийн рекорд','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tr+0.3)/0.45,{meta:'АГААРЫН ХАМГИЙН ӨНДӨР ДАРАЛТ',v:'1 089',unit:'гПа',col:GOLD,fs:190});
  h+=V.chip(114,560,'📍 Тосонцэнгэл, Завхан',(t-tz)/0.4,GOLD,42);
  h+=V.chip(114,680,'📅 2004.12.30',(t-tk)/0.4,ICE,42);
  h+=SRC(118,800,'ДЦУБ (WMO) · далайн түвшинд шилжүүлсэн · 750 м-ээс дээш',(t-tr)/0.4,24);
  return h;
},
// 5 Valley & smog
c5b0(t,d,si){
  const tt=W(si,'туул'),tb=W(si,'богд'),tc=W(si,'чингэлтэй'),ts=W(si,'сонгинохайрхан'),tz=W(si,'баянзүрх');
  const cx=1320,cy=560;
  const MT=(x,y,k,name,s=150)=>V.emo(x-s/2,y-s/2,s,'⛰️',k,{bob:0})+SVGF(ST(x,y+s*.62,name,30,'#fff',clamp(k),'middle',800));
  let h=SVGF(`<ellipse cx="${cx}" cy="${cy}" rx="${360*eo(clamp((t+0.2)/0.8))}" ry="${230*eo(clamp((t+0.2)/0.8))}" fill="rgba(127,214,255,.06)" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
    <path d="M${cx-470},${cy+130} C${cx-280},${cy+70} ${cx-120},${cy+170} ${cx+80},${cy+120} S${cx+360},${cy+100} ${cx+500},${cy+150}" fill="none" stroke="${DEEP}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${1400*eo(clamp((t-tt)/1.2))} 2000" opacity="${clamp((t-tt)/0.15)}" style="filter:drop-shadow(0 0 10px ${DEEP})"/>`
    +ST(cx+330,cy+200,'Туул гол',30,ICE,clamp((t-tt)/0.4),'middle',800));
  h+=V.emo(cx-90,cy-100,170,'🏙️',(t-0.2)/0.4,{bob:0});
  h+=MT(cx,cy+270,(t-tb)/0.4,'Богд хан',160)+MT(cx,cy-270,(t-tc)/0.4,'Чингэлтэй',140)+MT(cx-420,cy-30,(t-ts)/0.4,'Сонгинохайрхан',140)+MT(cx+420,cy-30,(t-tz)/0.4,'Баянзүрх',140);
  h+=HEAD(t,110,150,[['Шалтгаан №4','lt',48,'',-0.6]]);
  h+=V.txt(110,230,'ХӨНДИЙД ОРШДОГ',(t+0.1)/0.45,{col:ICE,fs:84});
  h+=V.chip(114,420,'Туул голын хөндий',(t-tt)/0.4,DEEP,40);
  h+=V.chip(114,530,'⛰️ Дөрвөн уулын дунд',(t-tz)/0.4,COAL,40);
  return h;
},
c5b1(t,d,si){
  const te=W(si,'энгэрийн'),th=W(si,'хуримтлагддаг'),ta=W(si,'аяганд');
  let h=VALLEY((t+0.3)/0.5,{lt:'Уул',rt:'Уул'});
  for(let i=0;i<3;i++){const ph=((t*0.5+i/3)%1);h+=ARR(VX0-40+ph*60,VTOP+60+ph*120,VX0+180+ph*60,VTOP+260+ph*120,(t-te)/0.5,ICE,7)+ARR(VX1+40-ph*60,VTOP+60+ph*120,VX1-180-ph*60,VTOP+260+ph*120,(t-te)/0.5,ICE,7);}
  h+=POOL(clamp((t-th+0.5)/3)*0.55);
  h+=HEAD(t,110,150,[['Хүйтэн агаар ус шиг урсана','lt',54,'',-0.6]]);
  h+=V.chip(760,230,'🥣 Аяганд ус тогтдог шиг',(t-ta)/0.4,ICE,40);
  return h;
},
c5b2(t,d,si){
  const tg=W(si,'гэвч'),tz=W(si,'газрын'),td=W(si,'дулаан'),tu=W(si,'температурын');
  let h=VALLEY(1,{labels:false});
  h+=POOL(0.55,.6);
  const yw=470;
  h+=SVGF(`<rect x="${VX0-260}" y="${yw}" width="${VX1-VX0+520}" height="120" fill="${ORA}" opacity="${.3*clamp((t-td)/0.5)}"/>`
    +ST(960,VBOT-130,'ХҮЙТЭН',44,ICE,clamp((t-tz)/0.4),'middle',900)+ST(960,yw+74,'ДУЛААН ДАВХАРГА',40,ORA,clamp((t-td)/0.4),'middle',900));
  // mini profile: height vs temperature
  h+=V.card(1380,160,430,300,(t-tg)/0.4,SVGF(''),26);
  h+=SVGF(`<g opacity="${clamp((t-tg)/0.4)}"><line x1="1420" y1="420" x2="1420" y2="190" stroke="rgba(255,255,255,.5)" stroke-width="2"/><line x1="1420" y1="420" x2="1780" y2="420" stroke="rgba(255,255,255,.5)" stroke-width="2"/>
    <path d="M1700,410 L1480,200" stroke="rgba(255,255,255,.55)" stroke-width="4" stroke-dasharray="8 8"/><path d="M1480,410 L1700,320 L1520,200" stroke="${ORA}" stroke-width="6" fill="none" stroke-linecap="round" opacity="${clamp((t-td)/0.5)}" style="filter:drop-shadow(0 0 8px ${ORA})"/></g>`
    +ST(1600,455,'температур →',22,'rgba(255,255,255,.7)',clamp((t-tg)/0.4),'middle',600)+ST(1418,180,'өндөр',22,'rgba(255,255,255,.7)',clamp((t-tg)/0.4),'start',600));
  h+=HEAD(t,110,150,[['Эсрэгээрээ болдог','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'УРВУУ ДАВХАРГА',(t-tu)/0.45,{col:ORA,fs:84});
  return h;
},
c5b3(t,d,si){
  const tt=W(si,'тогооны'),tg=W(si,'гэр'),tm=W(si,'машин'),tc=W(si,'цахилгаан'),ts=W(si,'салхи'),tx=W(si,'тиймээс');
  const yw=470;
  let h=VALLEY(1,{labels:false})+POOL(0.55,.45);
  h+=SVGF(`<rect x="${VX0-260}" y="${yw}" width="${VX1-VX0+520}" height="120" fill="${ORA}" opacity="${.32*clamp((t-tt)/0.5)}"/><rect x="${VX0-260}" y="${yw+108}" width="${VX1-VX0+520}" height="12" rx="6" fill="${ORA}" opacity="${.85*clamp((t-tt)/0.5)}" style="filter:drop-shadow(0 0 14px ${ORA})"/>`+ST(960,yw+70,'ТАГ — ДУЛААН ДАВХАРГА',40,ORA,clamp((t-tt)/0.4),'middle',900));
  h+=SMOKE(t,(t-tg)/0.8,yw+120);
  h+=`<div class="a" style="inset:0;background:linear-gradient(180deg,transparent 30%,rgba(120,120,128,${(.35*clamp((t-tx)/1.2)).toFixed(3)}) 70%)"></div>`;
  h+=V.chip(110,170,'🏠 Гэрийн зуух',(t-tg)/0.4,COAL,36)+V.chip(470,170,'🚗 Машин',(t-tm)/0.4,COAL,36)+V.chip(760,170,'🏭 Цахилгаан станц',(t-tc)/0.4,COAL,36);
  h+=V.chip(1240,170,'💨 Салхигүй',(t-ts)/0.4,ICE,36);
  h+=V.txt(560,900,'УТАА ГАЦНА',(t-tx)/0.45,{col:'#fff',fs:64});
  return h;
},
c5b4(t,d,si){
  const tl=W(si,'лайк'),tsb=W(si,'сувагт');
  let h=V.snow(t,40,.5)+HEAD(t+0.2,110,200,[['Шинэ зүйл мэдсэн үү?','lt',60,'',0]]);
  h+=V.likesub(t,tl,tsb,114,460,56);
  return h;
},
// 6 Living with the cold
c6b0(t,d,si){
  const te=W(si,'есөн'),tt=W(si,'туйлаас'),tn=W(si,'нийтдээ');
  let h=HEAD(t,110,150,[['Монгол уламжлал','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'ЕСӨН ЕС',(t-te)/0.45,{col:ICE,fs:130});
  let g='';for(let i=0;i<81;i++){const r=Math.floor(i/9),c=i%9,k=clamp((t-tt-0.3-r*0.18-c*0.02)/0.3);g+=`<div class="a" style="left:${1060+c*82}px;top:${200+r*74}px;width:56px;height:56px;border-radius:14px;background:${r==2||r==3?DEEP:'rgba(127,214,255,.35)'};box-shadow:0 0 16px ${ICE}55;opacity:${k};transform:scale(${lerp(.6,1,eo(k))})"></div>`;}
  h+=g;
  h+=V.chip(114,450,'🌑 Өвлийн туйлаас эхэлнэ',(t-tt)/0.4,GOLD,42);
  h+=V.chip(114,570,'9 хоног = 1 ес',(t-tt-0.6)/0.4,ICE,42);
  h+=V.stat(110,680,(t-tn+0.2)/0.45,{meta:'НИЙТДЭЭ',v:'81',unit:'хоног',col:ICE,fs:150});
  return h;
},
c6b1(t,d,si){
  const tg=W(si,'гунжин'),tdn=W(si,'дөнжин'),tn=W(si,'нэгдүгээр');
  let h=HEAD(t,110,150,[['Хамгийн хүйтэн нь','lt',54,'',-0.6]]);
  for(let i=0;i<9;i++){const hot=i==2||i==3,k=clamp((t-0.2-i*0.07)/0.3);h+=`<div class="a bd" style="left:${110+i*190}px;top:${hot?250:290}px;width:160px;height:${hot?200:160}px;border-radius:26px;display:flex;align-items:center;justify-content:center;font-size:${hot?90:64}px;background:${hot?DEEP:'rgba(255,255,255,.07)'};box-shadow:${hot?`0 0 50px ${ICE}88,inset 0 0 0 3px ${FROST}`:'inset 0 0 0 2px rgba(255,255,255,.2)'};opacity:${k}">${i+1}</div>`;}
  h+=V.chip(114,540,'🐂 3-р ес: гунжин үхрийн эвэр хөлдөнө',(t-tg)/0.4,ICE,40);
  h+=V.chip(114,660,'🐂 4-р ес: дөнжин үхрийн эвэр хөлдөнө',(t-tdn)/0.4,ICE,40);
  h+=V.txt(110,800,'≈ НЭГДҮГЭЭР САР',(t-tn)/0.45,{col:GOLD,fs:72});
  return h;
},
c6b2(t,d,si){
  const te=W(si,'эсгийгээр'),tz=W(si,'зуухаа'),td=W(si,'дээл'),tg=W(si,'гутал'),tm=W(si,'малгай'),tx=W(si,'мянган');
  let h=V.snow(t,50,.6)+HEAD(t,110,150,[['Хөдөөд','lt',54,'',-0.6]]);
  h+=GER(1380,470,(t-0.2)/0.5,1.25,Math.round(1+2*clamp((t-te)/0.8)));
  h+=V.emo(1580,520,130,'🔥',(t-tz)/0.4,{glow:'rgba(255,138,61,.3)'});
  h+=V.chip(114,270,'🧶 Гэр: 2–3 давхар эсгий',(t-te)/0.4,GOLD,42);
  h+=V.chip(114,390,'🔥 Зуух өдөр шөнөгүй',(t-tz)/0.4,ORA,42);
  h+=V.chip(114,530,'🧥 Дээл',(t-td)/0.4,ICE,42)+V.chip(420,530,'🥾 Эсгий гутал',(t-tg)/0.4,ICE,42)+V.chip(114,650,'Үслэг малгай',(t-tm)/0.4,ICE,42);
  h+=V.txt(110,790,'МЯНГАН ЖИЛИЙН ШИЙДЭЛ',(t-tx)/0.45,{col:GOLD,fs:68});
  return h;
},
c6b3(t,d,si){
  const tc=W(si,'дулааны'),th=W(si,'халаалтын'),te=W(si,'есдүгээр'),tn=W(si,'найман');
  let h=HEAD(t,110,150,[['Хотод','lt',54,'',-0.6]]);
  h+=V.emo(140,250,190,'🏭',(t-tc)/0.4,{bob:0})+ARR(360,350,620,350,(t-tc-0.3)/0.6,ORA,8)+V.emo(650,250,190,'🏢',(t-tc-0.5)/0.4,{bob:0})+V.emo(860,250,190,'🏢',(t-tc-0.7)/0.4,{bob:0});
  h+=V.chip(114,480,'Дулааны цахилгаан станц → халуун ус',(t-tc)/0.4,ORA,40);
  const M=['IX','X','XI','XII','I','II','III','IV','V','VI','VII','VIII'];
  h+=M.map((m,i)=>{const on=i<9,k=clamp((t-te-i*0.08)/0.3),bg=i==0?`linear-gradient(90deg,rgba(255,255,255,.06) 50%,${ORA} 50%)`:i==8?`linear-gradient(90deg,${ORA} 50%,rgba(255,255,255,.06) 50%)`:on?`linear-gradient(180deg,${ORA},#c4501d)`:'rgba(255,255,255,.06)';return `<div class="a bd" style="left:${110+i*140}px;top:620px;width:124px;height:96px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:40px;background:${bg};box-shadow:${on&&i>0&&i<8?`0 0 30px ${ORA}66`:'inset 0 0 0 2px rgba(255,255,255,.15)'};opacity:${k}">${m}</div>`;}).join('');
  h+=V.txt(1260,240,'≈ 8 САР',(t-tn)/0.45,{col:ORA,fs:120});
  h+=V.chip(1264,420,'Халаалтын улирал',(t-th)/0.4,ORA,40);
  h+=SRC(118,760,'Есдүгээр сарын дунд үеэс тавдугаар сарын дунд хүртэл',(t-te)/0.4,26);
  return h;
},
c6b4(t,d,si){
  const tg=W(si,'гэр'),tt=W(si,'түүхий'),tx=W(si,'хориглож'),ts=W(si,'сайжруулсан'),tu=W(si,'утааны');
  let h=HEAD(t,110,150,[['Гэр хороолол','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tg+0.2)/0.45,{meta:'ТҮҮХИЙ НҮҮРС ТҮЛДЭГ БАЙСАН',v:'≈200 000',unit:'айл',col:COAL,fs:150});
  h+=V.emo(1420,220,300,'🏘️',(t-tg)/0.5,{glow:'rgba(185,185,198,.2)'});
  h+=V.chip(114,520,'🚫 2019 оноос түүхий нүүрс хориглосон',(t-tx)/0.4,RED,42);
  h+=V.chip(114,640,'🧱 Сайжруулсан шахмал түлш',(t-ts)/0.4,GREEN,42);
  h+=V.chip(114,760,'⚠️ Утаа бүрэн шийдэгдээгүй',(t-tu)/0.4,ORA,42);
  h+=SRC(118,870,'Дэлхийн банк (2018) · Засгийн газар (2019.05.15)',(t-tx)/0.4,24);
  return h;
},
// 7 Warming
c7b0(t,d,si){
  const tm=W(si,'монголын'),tn=W(si,'нэмэгджээ'),td=W(si,'дэлхийн');
  let h=HEAD(t,110,150,[['Манай өвөл зөөлөрч байна','lt',54,'',-0.6]]);
  h+=V.vbars(t,250,250,440,[['Монгол',2.25,'+2,25 °C',RED,tm],['Дэлхийн дундаж',1.1,'≈ +1,1 °C',COAL,td]],2.5,{bw:300,gap:180,vf:56});
  h+=V.txt(1180,300,'≈ 2 ДАХИН',(t-td-0.6)/0.45,{col:RED,fs:110});
  h+=V.chip(1184,470,'Монгол: 1940–2018',(t-tn)/0.4,RED,38);
  h+=SRC(1188,580,'Монгол: IRIMHE (2019)',(t-td)/0.4,24)+SRC(1188,620,'Дэлхий: IPCC AR6 (2021)',(t-td)/0.4,24);
  return h;
},
c7b1(t,d,si){
  const tg=W(si,'ган'),tc=W(si,'цөлжилтийг'),tm=W(si,'мөнх'),tx=W(si,'хүйтэн');
  let h=HEAD(t,110,150,[['Сайн мэдээ биш','lt',54,'',-0.6]]);
  h+=ROW3([['☀️','Ган','',ORA,tg],['🏜️','Цөлжилт','',GOLD,tc],['🧊','Мөнх цэвдэг хайлна','',ICE,tm]],t,260,540,360);
  h+=V.chip(114,720,'❄️ Хүйтэн өвөл — Монголын байгалийн нэг хэсэг',(t-tx)/0.4,ICE,44);
  return h;
},
// 8 Conclusion
c8b0(t,d,si){
  const td=W(si,'далайгаас'),to=W(si,'өндөрт'),ta=W(si,'сибирийн'),tx=W(si,'хөндийд'),tn=W(si,'нийлээд');
  let h=V.snow(t,40,.45)+HEAD(t,110,150,[['Дүгнэвэл','lt',54,'',-0.6]]);
  h+=ROW4([['🌊','Далайгаас хол','≈1 300 км',ICE,td],['⛰️','Өндөр','1 350 м',ICE,to],['🌀','Антициклон','цэлмэг шөнө',ICE,ta],['🏙️','Хөндий','урвуу давхарга',ICE,tx]],t,250,400,330);
  h+=V.txt(110,660,'= ДЭЛХИЙН ХАМГИЙН',(t-tn)/0.45,{col:'#fff',fs:72});
  h+=V.txt(110,760,'ХҮЙТЭН НИЙСЛЭЛ',(t-tn-0.3)/0.45,{col:ICE,fs:96});
  return h;
},
c8b1(t,d,si){return V.outro(t,si,{q:'Чиний хамгийн хүйтэн өдөр хэдэн градус байсан бэ? 💬',tq:W(si,'чиний'),next:['Хүннү гүрэн:','Аттила хаан',' Монголоос гаралтай юу?']});},
});
// screen-space glowing point (no map)
function PT_SCREEN(x,y,k){return SVGF(`<circle cx="${x}" cy="${y}" r="14" fill="${GOLD}" opacity="${clamp(k)}" style="filter:drop-shadow(0 0 18px ${GOLD})"/>`);}
SC.c0b3.sting=true;
for(const k of ['c0b0','c1b0','c1b1','c2b0','c3b0','c4b0','c4b1','c4b3','c5b0','c6b0','c6b1','c8b0'])SC[k].mood=ICE;
