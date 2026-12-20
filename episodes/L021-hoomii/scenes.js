// L021 — Хөөмий: нэг хүн яаж хоёр дуугаар дуулдаг вэ?  (16:9, engine/long/long.html — v3 kit)
const GOLD='#FFD21A',VIO='#A77BFF',GREEN='#3BD16F',ORA='#FF8A3D',CYAN='#4FD8FF',PINK='#FF6FAE',COAL='#B9B9C6';
const SVGF=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">${inner}</svg>`;
const ST=(x,y,tx,fs,col,op=1,anc='middle',w=800)=>`<text x="${x}" y="${y}" fill="${col}" opacity="${clamp(op)}" font-size="${fs}" font-weight="${w}" text-anchor="${anc}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${tx}</text>`;
const SRC=(x,y,txt,k,fs=24)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=20;
  return `<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(k*4)}" width="1920" height="1080"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></svg>`};
const ICARD=(x,y,w,h,k,e,l,s,col,es=130)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.1+es+22}px;text-align:center;font-size:${Math.min(46,(w-40)/(l.length*.78)).toFixed(1)}px;white-space:nowrap;${V.grad(col)}">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.1+es+86}px;text-align:center;font-size:30px;white-space:nowrap;opacity:.85">${s}</div>`:''}`);
const ROW4=(items,t,y=280,w=400,h=300)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*425,y,w,h,(t-at)/0.4,e,l,s,col,120)).join('');
const ROW3=(items,t,y=260,w=540,h=300)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*580,y,w,h,(t-at)/0.4,e,l,s,col,140)).join('');

// --- sound pictures ---
// sine wave drawn from the left up to fraction k; ph = phase (animate with t)
const WAVE=(x,y,w,amp,cyc,ph,col,sw=5,k=1,op=1)=>{const kk=clamp(k);if(kk<=0)return '';const N=Math.max(80,Math.round(cyc*18));let d='';
  for(let q=0;q<=N*kk;q++){const u=q/N;d+=(q?'L':'M')+(x+u*w).toFixed(1)+','+(y+amp*Math.sin(2*Math.PI*u*cyc+ph)).toFixed(1);}
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}" style="filter:drop-shadow(0 0 10px ${col})"/>`};
// wave from harmonic amplitudes amps[i] (i=0 -> fundamental)
const WAVEH=(x,y,w,amp,cyc,ph,amps,col,sw=5,k=1)=>{const kk=clamp(k);if(kk<=0)return '';const N=400;let d='';const tot=amps.reduce((a,b)=>a+Math.abs(b),0)||1;
  for(let q=0;q<=N*kk;q++){const u=q/N;let v=0;amps.forEach((a,i)=>v+=a*Math.sin(2*Math.PI*u*cyc*(i+1)+ph*(i+1)));d+=(q?'L':'M')+(x+u*w).toFixed(1)+','+(y-amp*v/tot*1.6).toFixed(1);}
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px ${col})"/>`};
const G=(c,wd,a=1)=>i=>a*Math.exp(-0.5*Math.pow((i-c)/wd,2));
// harmonic spectrum: bars 1..n, height = src(i)*F(i); o: {F, src, max, hl(i), col, hcol, env, lab(i), k, f0}
const SPEC=(t,x,y,w,h,o={})=>{const n=o.n||12,step=w/n,bw=Math.min(52,step*.5),k=o.k??1,F=o.F||(()=>1),src=o.src||(i=>Math.pow(i,-0.45));if(k<=0)return '';
  const val=i=>src(i)*F(i)+(i<1.5?(o.f0??0):0);const vals=[];for(let i=1;i<=n;i++)vals.push(val(i));const mx=o.max||Math.max(...vals);
  let s=`<line x1="${x-20}" y1="${y+h}" x2="${x+w+20}" y2="${y+h}" stroke="rgba(255,255,255,.28)" stroke-width="2"/>`;
  if(o.env){const Fm=o.envMax||Math.max(...[...Array(121)].map((_,q)=>F(0.5+q/120*n)));let d='';
    for(let q=0;q<=160;q++){const fi=0.5+q/160*n,yy=y+h-h*0.96*clamp(F(fi)/Fm);d+=(q?'L':'M')+(x+(fi-0.5)*step).toFixed(1)+','+yy.toFixed(1);}
    s+=`<path d="${d}" fill="none" stroke="${o.ecol||'rgba(255,255,255,.75)'}" stroke-width="4" stroke-dasharray="10 9" opacity="${clamp(k)*(o.eop??.85)}"/>`;}
  for(let i=1;i<=n;i++){const v=clamp(vals[i-1]/mx)*eo(clamp(k*1.6-(i-1)*0.06)),bh=Math.max(6,h*v),cx=x+(i-.5)*step,hl=o.hl&&o.hl(i),col=hl?(o.hcol||GOLD):(o.col||BLU);
    s+=`<rect x="${(cx-bw/2).toFixed(1)}" y="${(y+h-bh).toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="${(bw/2.4).toFixed(1)}" fill="${col}" opacity="${hl?1:.82}" style="filter:drop-shadow(0 0 ${hl?28:9}px ${col})"/>`;
    if(o.lab!==false)s+=`<text x="${cx}" y="${y+h+42}" fill="rgba(255,255,255,${hl?.95:.5})" font-size="${o.lfs||26}" font-weight="700" text-anchor="middle">${o.lab?o.lab(i):i+'×'}</text>`;}
  return SVGF(`<g opacity="${clamp(k*2.5)}">${s}</g>`)};
// vocal folds seen from above: g = gap (0..1), k = appear
const FOLDS=(cx,cy,sc,k,g,lab='')=>{const a=clamp(k),gap=4+40*clamp(g);return SVGF(`<g opacity="${a}" transform="translate(${cx} ${cy}) scale(${sc})">
  <ellipse cx="0" cy="0" rx="170" ry="230" fill="rgba(255,111,174,.10)" stroke="rgba(255,255,255,.45)" stroke-width="3"/>
  <path d="M0,-200 C-110,-150 -140,-40 -130,60 C-120,150 -60,200 0,205 C${-gap/2-6},120 ${-gap/2},0 ${-gap/2-4},-120 Z" fill="#F7D6DF" stroke="#fff" stroke-width="3" style="filter:drop-shadow(0 0 14px rgba(255,111,174,.6))"/>
  <path d="M0,-200 C110,-150 140,-40 130,60 C120,150 60,200 0,205 C${gap/2+6},120 ${gap/2},0 ${gap/2+4},-120 Z" fill="#F7D6DF" stroke="#fff" stroke-width="3" style="filter:drop-shadow(0 0 14px rgba(255,111,174,.6))"/>
  <path d="M0,-196 C${-gap/2-4},-120 ${-gap/2},0 ${-gap/2-6},120 L0,200 L${gap/2+6},120 C${gap/2},0 ${gap/2+4},-120 0,-196Z" fill="#14070b"/>
  ${lab?`<text x="0" y="300" fill="#fff" font-size="40" font-weight="700" text-anchor="middle" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${lab}</text>`:''}</g>`)};
// side view of a head (facing right) with the vocal tract.  o: {m tongue shape 0..1, tract glow, front, back (marker strength), folds (vibration on), lab}
const HEADPROF=(cx,cy,sc,k,o={},t=0)=>{const a=clamp(k),m=clamp(o.m||0),tr=clamp(o.tract??0.35);
  // tongue: neutral (m=0) -> khöömii shape (m=1): back bulge toward the upper throat + blade raised to the palate
  const N=[345,578, 338,520,340,480,360,462, 375,450,395,445,410,443, 425,441,440,440,452,444, 462,448,464,452,458,458, 448,468,425,482,412,490, 392,505,372,540,365,580];
  const K=[345,578, 330,520,324,472,343,446, 362,428,384,446,404,440, 424,420,440,411,456,417, 468,428,464,446,454,456, 445,470,422,482,410,490, 392,505,372,540,365,580];
  const P=N.map((v,i)=>lerp(v,K[i],m).toFixed(1));
  const tongue=`M${P[0]},${P[1]} C${P.slice(2,8)} C${P.slice(8,14)} C${P.slice(14,20)} C${P.slice(20,26)} C${P.slice(26,32)} C${P.slice(32,38)} Z`;
  const vib=o.folds?3*Math.sin(t*40):0;
  let s=`<g opacity="${a}" transform="translate(${cx-300*sc} ${cy-400*sc}) scale(${sc})">
   <path d="M300,20 C160,20 70,110 70,260 C70,360 110,430 150,480 L175,600 L180,760 L400,760 L395,610 C400,575 420,560 455,552 C485,548 500,530 498,505 C497,490 488,482 480,478 C492,470 494,458 484,450 L470,447 C488,440 494,428 486,418 C480,410 482,402 490,396 C515,388 528,372 516,356 C505,330 490,300 480,270 C478,250 486,230 478,210 C460,100 390,20 300,20 Z" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.75)" stroke-width="4" stroke-linejoin="round"/>
   <path d="M338,650 C330,560 318,500 322,452 C326,420 345,405 380,402 C420,400 450,410 474,446" fill="none" stroke="rgba(255,111,174,${.18+.4*tr})" stroke-width="46" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 ${10+30*tr}px rgba(255,111,174,${.3+.5*tr}))"/>
   <path d="M346,396 C380,386 430,386 468,408" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="5" stroke-linecap="round"/>
   <path d="${tongue}" fill="#E8577C" stroke="#fff" stroke-width="3" opacity=".95"/>
   <g transform="translate(338 640)"><path d="M-22,${-4-vib} L22,${-4-vib} M-22,${4+vib} L22,${4+vib}" stroke="${o.folds?GOLD:'#fff'}" stroke-width="5" stroke-linecap="round"/></g>`;
  const mk=(x,y,v,col,n)=>{if(v<=0)return '';const p=(t*1.2)%1;return `<circle cx="${x}" cy="${y}" r="${20+44*p}" fill="none" stroke="${col}" stroke-width="4" opacity="${clamp(v)*(1-p)}"/><circle cx="${x}" cy="${y}" r="21" fill="${col}" opacity="${clamp(v)}" style="filter:drop-shadow(0 0 16px ${col})"/><text x="${x}" y="${y+11}" font-size="30" font-weight="800" fill="#111" text-anchor="middle" opacity="${clamp(v)}">${n}</text>`;};
  s+=mk(447,413,o.front||0,GOLD,1)+mk(340,440,o.back||0,CYAN,2);
  if(o.lab){const fs=Math.min(46,Math.max(30,30/sc)).toFixed(0),lb=(x,y,tx,an='start')=>`<text x="${x}" y="${y}" fill="#fff" font-size="${fs}" font-weight="700" text-anchor="${an}" opacity="${clamp(o.lab)}" style="paint-order:stroke;stroke:rgba(0,0,0,.75);stroke-width:6px">${tx}</text>`;
    s+=lb(296,652,'хоолойн хөвч','end')+lb(400,365,'тагнай','middle')+`<path d="M498,582 L436,478" stroke="#fff" stroke-width="3" opacity="${clamp(o.lab)*.8}"/>`+lb(506,604,'хэл','start');}
  return SVGF(s+'</g>')};
// MRI ring
const MRI=(cx,cy,r,k,t,scan=0)=>{const a=clamp(k),e=eo(a),sy=cy-r*.62+(r*1.24)*((t*.45)%1);
  return SVGF(`<g opacity="${a}" transform="translate(0 ${30*(1-e)})"><defs><linearGradient id="mrig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6fb"/><stop offset=".55" stop-color="#aeb6c8"/><stop offset="1" stop-color="#6d7488"/></linearGradient></defs>
   <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#mrig)" stroke-width="${r*.32}" style="filter:drop-shadow(0 0 30px rgba(79,216,255,.25))"/>
   <circle cx="${cx}" cy="${cy}" r="${r*.84}" fill="rgba(10,22,40,.75)" stroke="rgba(79,216,255,.6)" stroke-width="3"/>
   ${scan>0?`<line x1="${cx-r*.7}" y1="${sy}" x2="${cx+r*.7}" y2="${sy}" stroke="${CYAN}" stroke-width="4" opacity="${clamp(scan)*.9}" style="filter:drop-shadow(0 0 12px ${CYAN})"/>`:''}
   <text x="${cx}" y="${cy-r-r*.24}" font-size="34" font-weight="800" fill="#fff" text-anchor="middle" letter-spacing=".2em" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">MRI</text></g>`)};
// guitar-string standing wave, mode m
const STR=(t,x,y,w,m,amp,k,col,lab)=>{const a=clamp(k);if(a<=0)return '';let d='';const c=Math.cos(2*Math.PI*0.85*m*t);
  for(let q=0;q<=160;q++){const u=q/160;d+=(q?'L':'M')+(x+u*w).toFixed(1)+','+(y+amp*a*Math.sin(Math.PI*m*u)*c).toFixed(1);}
  let nodes='';for(let j=1;j<m;j++)nodes+=`<circle cx="${x+w*j/m}" cy="${y}" r="9" fill="#fff" style="filter:drop-shadow(0 0 8px #fff)"/>`;
  return SVGF(`<g opacity="${a}"><line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="rgba(255,255,255,.18)" stroke-width="3" stroke-dasharray="8 10"/>
   <path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" style="filter:drop-shadow(0 0 12px ${col})"/>${nodes}
   <rect x="${x-26}" y="${y-30}" width="22" height="60" rx="6" fill="#d9d9de"/><rect x="${x+w+4}" y="${y-30}" width="22" height="60" rx="6" fill="#d9d9de"/>
   <text x="${x+w+60}" y="${y+14}" font-size="40" font-weight="800" fill="${col}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${lab}</text></g>`)};
// two pairs of folds (larynx, front view): lower = vocal folds, upper = ventricular folds at half speed
const LARYNX=(cx,cy,k,t,up)=>{const a=clamp(k),u=clamp(up);const g1=10+22*(.5+.5*Math.sin(t*14)),g2=8+26*(.5+.5*Math.sin(t*7));
  const pair=(y,g,col,op)=>`<path d="M${cx-230},${y-34} Q${cx-60},${y-30} ${cx-g/2},${y} Q${cx-60},${y+30} ${cx-230},${y+34}Z" fill="${col}" opacity="${op}" stroke="#fff" stroke-width="3"/><path d="M${cx+230},${y-34} Q${cx+60},${y-30} ${cx+g/2},${y} Q${cx+60},${y+30} ${cx+230},${y+34}Z" fill="${col}" opacity="${op}" stroke="#fff" stroke-width="3"/>`;
  return SVGF(`<g opacity="${a}"><path d="M${cx-250},${cy-230} L${cx-250},${cy+230} M${cx+250},${cy-230} L${cx+250},${cy+230}" stroke="rgba(255,255,255,.35)" stroke-width="6" stroke-linecap="round"/>
   ${pair(cy+90,g1,'#F7D6DF',1)}${u>0?pair(cy-90,g2,VIO,u):''}
   <text x="${cx}" y="${cy+180}" fill="#fff" font-size="32" font-weight="700" text-anchor="middle" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">хоолойн хөвч</text>
   ${u>0?`<text x="${cx}" y="${cy-150}" fill="${VIO}" font-size="32" font-weight="800" text-anchor="middle" opacity="${u}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">дээд хос атираа</text>`:''}</g>`)};
const NOTE=(x,y,k,s=80,col=GOLD)=>{const a=clamp(k);if(a<=0)return '';const bob=Math.sin(GT*3+x*.01)*s*.08;
  return `<svg class="a" style="left:${x}px;top:${(y+bob+24*(1-eo(a))).toFixed(1)}px;overflow:visible;opacity:${a}" width="${s}" height="${s}"><g transform="scale(${s/100})" style="filter:drop-shadow(0 0 12px ${col})"><ellipse cx="34" cy="80" rx="21" ry="15" transform="rotate(-22 34 80)" fill="${col}"/><rect x="48" y="8" width="9" height="72" rx="3" fill="${col}"/><path d="M57,8 C70,20 88,28 85,54 C80,40 70,35 57,33Z" fill="${col}"/></g></svg>`};

// map views
const MNV={type:'merc',box:[[86,41],[121,53]],rect:[900,230,920,560]};
const WEST={type:'merc',box:[[89.4,46.4],[95.4,49.4]],rect:[760,200,1060,680]};
const ASIA={type:'merc',box:[[48,36],[124,59]],rect:[110,200,1700,690]};
const KHOVD=[91.64,48.01],CHAND=[92.8,47.65],KYZYL=[94.45,51.72],HOHHOT=[111.75,40.84],GALT=[85.96,51.96],UFA=[55.97,54.74];
const ALTAI=[[87.8,49.2],[89.6,48.6],[91.2,47.6],[93.2,46.4],[95.6,45.4],[97.8,44.8],[100.2,44.4]];

Object.assign(SC,{
// 0 Intro
c0b0(t,d,si){
  const t2=W(si,'хоёр'),tb=W(si,'бүдүүн'),ts=W(si,'шүгэл'),th=W(si,'хоёулаа');
  let h=HEAD(t,110,150,[['Нэг хүн · нэгэн зэрэг','lt',54,'',-0.6]]);
  h+=V.txt(110,236,'ХОЁР ДУУ?',(t-t2)/0.45,{col:GOLD,fs:130});
  h+=HEADPROF(330,650,.64,(t+0.2)/0.6,{tract:.55,folds:t>tb-0.3},t);
  h+=SVGF(WAVE(500,600,1320,18,30,-t*12,GOLD,5,(t-ts+0.3)/1.1)+WAVE(500,740,1320,58,3.4,-t*2.4,VIO,14,(t-tb+0.3)/1.1));
  h+=V.chip(1330,460,'Шүгэл шиг нарийн',(t-ts)/0.4,GOLD,40)+V.chip(1540,830,'Бүдүүн',(t-tb)/0.4,VIO,40);
  h+=V.chip(520,830,'= 1 хүний хоолой',(t-th)/0.4,RED,44);
  return h;
},
c0b1(t,d,si){
  const tx=W(si,'хөөмий'),ti=W(si,'ид'),tf=W(si,'физик'),ty=W(si,'хоёр'),tm=W(si,'соронзон'),td=W(si,'хөдөлгөөнт');
  let h=V.txt(110,170,'ХӨӨМИЙ',(t-tx+0.2)/0.45,{col:GOLD,fs:210});
  h+=V.chip(114,450,'✨ Ид шид үү?',(t-ti)/0.4,VIO,46);
  h+=V.chip(114,570,'⚛️ Үгүй — гайхалтай физик',(t-tf)/0.4,GOLD,46);
  h+=V.stat(114,705,(t-ty)/0.45,{meta:'ЭРДЭМТЭД',v:'2020',unit:'он',col:BLU,fs:110});
  h+=MRI(1440,540,210,(t-tm+0.3)/0.6,t,(t-tm-0.5)/0.4)+HEADPROF(1440,560,.44,(t-tm)/0.6,{tract:.8},t);
  h+=V.chip(1060,830,'🎞️ Хоолойн дотор — хөдөлгөөнт дүрсээр',(t-td)/0.4,CYAN,34);
  return h;
},
c0b2(t,d,si){
  const ty=W(si,'яаж'),tw=W(si,'хаанаас'),tt=W(si,'туршиж'),tl=W(si,'лайк'),ts=W(si,'субскрайб');
  let h=HEAD(t,110,150,[['Өнөөдөр','lt',54,'',-0.6]]);
  h+=ROW3([['⚙️','Яаж бүтдэг?','',BLU,ty],['🏔️','Хаанаас гаралтай?','',GREEN,tw],['🎤','Чи чадах уу?','',GOLD,tt]],t,250,540,300);
  h+=V.likesub(t,tl,ts,110,700,46);
  return h;
},
c0b3(t,d){return STING(t,d);},
// 1 One sound, many layers
c1b0(t,d,si){
  const tb=W(si,'хөвч'),tm=W(si,'маш'),tz=W(si,'зуун');
  let h=HEAD(t,110,150,[['Хоолойн хөвч','lt',54,'',-0.6]]);
  const vib=t>tm?.5+.5*Math.sin(t*2*Math.PI*2.4):0.15;
  h+=FOLDS(470,560,1.05,(t+0.2)/0.6,vib,'2 нимгэн хөвч');
  h+=V.stat(980,250,(t-tz)/0.45,{meta:'ЖИШЭЭ НЬ · СЕКУНДЭД',v:'100',unit:'удаа',col:GOLD,fs:190});
  h+=SVGF(WAVE(990,690,820,60,9,-t*7,GOLD,6,(t-tm)/1.2));
  h+=V.chip(990,800,'⚡ Маш хурдан чичирнэ',(t-tm)/0.4,ORA,40);
  return h;
},
c1b1(t,d,si){
  const ts=W(si,'суурь'),t2=W(si,'хоёр'),t3=W(si,'гурван'),t4=W(si,'дөрвөн'),tl=W(si,'шатны'),tx2=W(si,'хоёр',1),tx3=W(si,'гурав'),tx4=W(si,'дөрөв'),tdh=W(si,'дахин');
  let h=SRC(560,226,'СЕКУНДЭД ЧИЧИРЭХ ТОО',(t-0.2)/0.4,24);
  const at=[ts-0.4,t2,t3,t4,tl+0.1,tl+0.3,tl+0.5,tl+0.7];
  let s=`<line x1="560" y1="250" x2="560" y2="900" stroke="rgba(255,255,255,.35)" stroke-width="10" stroke-linecap="round"/><line x1="960" y1="250" x2="960" y2="900" stroke="rgba(255,255,255,.35)" stroke-width="10" stroke-linecap="round"/>`;
  for(let i=0;i<8;i++){const y=860-i*80,a=clamp((t-at[i])/0.35),col=i==0?VIO:GOLD;
    s+=`<line x1="560" y1="${y}" x2="960" y2="${y}" stroke="${a>0?col:'rgba(255,255,255,.12)'}" stroke-width="${a>0?12:6}" stroke-linecap="round" opacity="${.25+.75*a}" style="${a>0?`filter:drop-shadow(0 0 14px ${col})`:''}"/>`;
    s+=`<text x="1000" y="${y+14}" font-size="40" font-weight="800" fill="${col}" opacity="${a}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${(i+1)*100}${i==0?' · суурь':''}</text>`;}
  h+=SVGF(s);
  h+=V.txt(1300,300,'×2',(t-tx2)/0.4,{col:GOLD,fs:120})+V.txt(1500,300,'×3',(t-tx3)/0.4,{col:GOLD,fs:120})+V.txt(1700,300,'×4',(t-tx4)/0.4,{col:GOLD,fs:120});
  h+=V.chip(1300,480,'🪜 Шатны гишгүүр шиг',(t-tl)/0.4,BLU,40);
  h+=V.chip(1300,600,'Суурь дуунаас 2, 3, 4 дахин',(t-tdh)/0.4,GOLD,34);
  return h;
},
c1b2(t,d,si){
  const tg=W(si,'гитарын'),tb=W(si,'бүхэлдээ'),th=W(si,'хагасаараа'),t3=W(si,'гуравны'),tx=W(si,'хоолойн');
  let h=HEAD(t,110,150,[['Гитарын утас','lt',54,'',-0.6]]);
  h+=V.emo(1640,150,190,'🎸',(t-tg)/0.5,{glow:'rgba(255,138,61,.22)'});
  h+=STR(t,200,350,1080,1,70,(t-tb+0.2)/0.5,BLU,'бүхэлдээ');
  h+=STR(t,200,540,1080,2,60,(t-th+0.2)/0.5,GOLD,'½ хагасаараа');
  h+=STR(t,200,730,1080,3,55,(t-t3+0.2)/0.5,VIO,'⅓ гуравны нэг');
  h+=V.chip(200,830,'Хоолойн хөвч ч мөн адил',(t-tx)/0.4,RED,42);
  return h;
},
c1b3(t,d,si){
  const to=W(si,'обертон'),tn=W(si,'нийлээд'),th=W(si,'хүн');
  let h=V.txt(110,170,'ОБЕРТОН',(t-to+0.1)/0.45,{col:GOLD,fs:140});
  h+=V.chip(114,350,'Нэмэлт, нарийн авиа',(t-to-0.6)/0.4,GOLD,38);
  h+=SPEC(t,130,470,880,320,{n:10,k:(t-to+0.4)/1.2,col:BLU,hl:i=>i==1,hcol:VIO});
  h+=V.chip(114,856,'🔊 Бүгд нийлээд = нэг дуу',(t-tn)/0.4,BLU,36);
  const kA=(t-th)/0.5,kB=(t-th-0.4)/0.5;
  h+=V.card(1110,250,700,300,kA,`<div class="bd" style="position:absolute;left:30px;top:22px;font-size:34px">👩 Хүн А</div>`)+SPEC(t,1150,330,620,190,{n:10,k:kA,F:i=>.25+G(2,1.6,1)(i)+G(6,1.2,.35)(i),col:PINK,lab:false});
  h+=V.card(1110,590,700,300,kB,`<div class="bd" style="position:absolute;left:30px;top:22px;font-size:34px">🧔 Хүн Б</div>`)+SPEC(t,1150,670,620,190,{n:10,k:kB,F:i=>.2+G(4,1.3,1)(i)+G(8,1.4,.6)(i),col:CYAN,lab:false});
  return h;
},
// 2 The mouth is a filter
c2b0(t,d,si){
  const ta=W(si,'а'),ti=W(si,'и'),tad=W(si,'адилхан'),ty=W(si,'яагаад');
  let h=HEAD(t,110,150,[['Жижиг туршилт','lt',54,'',-0.6]]);
  const card=(x,k,L,amps,col)=>V.card(x,250,820,520,k,`<div class="bd" style="position:absolute;left:0;right:0;top:20px;text-align:center;font-size:230px;line-height:1;${V.grad(col)}">${L}</div>`);
  h+=card(110,(t-ta)/0.4,'А',0,ORA)+card(990,(t-ti)/0.4,'И',0,CYAN);
  h+=SVGF(WAVEH(170,640,700,70,3,-t*5,[1,.9,.7,.35,.15],ORA,6,(t-ta)/0.8)+WAVEH(1050,640,700,70,3,-t*5,[1,.12,.05,.05,.12,.35,.55,.4],CYAN,6,(t-ti)/0.8));
  h+=V.chip(114,810,'🎯 Өндөр нь адилхан',(t-tad)/0.4,GOLD,40);
  h+=V.txt(990,800,'ЯАГААД?',(t-ty)/0.45,{col:GOLD,fs:100});
  return h;
},
c2b1(t,d,si){
  const tz=W(si,'зөгийн'),tf=W(si,'шүүлтүүр'),ta=W(si,'амны'),te=W(si,'эквалайзерыг');
  let h=HEAD(t,110,150,[['Ам бол шүүлтүүр','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'🐝 Цэвэр дуу = дүнгэнээ',(t-tz)/0.4,ORA,38);
  h+=HEADPROF(450,650,.7,(t+0.2)/0.6,{tract:clamp((t-tf)/0.8),lab:clamp((t-tf)/0.6),folds:t>tz-0.5&&t<tf},t);
  h+=SVGF(WAVEH(720,287,260,24,4,-t*22,[1,.8,.65,.5,.4,.3,.25],ORA,4,(t-tz)/0.6));
  const kc=(t-ta+0.3)/0.5;let sl='';const mix=.5+.5*Math.sin((t-ta)*1.1);
  const A=[.55,.8,.95,.7,.45,.3,.25,.2],I=[.6,.25,.15,.2,.45,.8,.95,.6];
  for(let i=0;i<8;i++){const x=1090+i*86,v=lerp(A[i],I[i],t>ta?mix:0),ky=760-v*380;
    sl+=`<line x1="${x}" y1="380" x2="${x}" y2="760" stroke="rgba(255,255,255,.22)" stroke-width="8" stroke-linecap="round"/><line x1="${x}" y1="${ky}" x2="${x}" y2="760" stroke="${GOLD}" stroke-width="8" stroke-linecap="round" style="filter:drop-shadow(0 0 8px ${GOLD})"/><rect x="${x-26}" y="${ky-13}" width="52" height="26" rx="8" fill="#fff"/>`;}
  h+=V.card(1010,300,820,520,kc,'')+FADE(clamp(kc),SVGF(sl));
  h+=V.chip(1040,840,'🎚️ Эквалайзер шиг',(t-te)/0.4,GOLD,40);
  return h;
},
c2b2(t,d,si){
  const te=W(si,'энгийн'),th=W(si,'харин'),tn=W(si,'нарийн');
  let h=HEAD(t,110,150,[['Өргөн ба нарийн шүүлтүүр','lt',54,'',-0.6]]);
  const m=eio((t-th)/1.6);
  const F=i=>lerp(.12+G(3.5,2.0,1)(i)+G(8,2.2,.55)(i),.04+G(8,.38,1.3)(i),m);
  h+=SPEC(t,140,290,1100,470,{F,k:(t-te+0.3)/1.2,env:true,envMax:lerp(1.3,1.45,m),max:lerp(.74,.54,m),f0:.18*m,hl:i=>m>.6&&i==8,col:BLU});
  h+=V.chip(1320,320,'Энгийн: өргөн',(t-te)/0.4,BLU,40)+V.chip(1320,440,'Хөөмий: нарийн, хурц',(t-th)/0.4,GOLD,40);
  h+=V.txt(1320,570,'1 ГИШГҮҮР',(t-tn)/0.45,{col:GOLD,fs:90});
  return h;
},
// 3 The secret
c3b0(t,d,si){
  const ty=W(si,'хоёр'),tk=W(si,'канад'),tt=W(si,'тувагийн'),tn=W(si,'нэгнийх'),ts=W(si,'соронзон');
  let h=V.stat(110,160,(t-ty+0.2)/0.45,{meta:'СУДАЛГАА',v:'2020',unit:'он',col:GOLD,fs:150});
  h+=V.chip(114,420,'🇨🇦 Канад · 🇺🇸 Америкийн эрдэмтэд',(t-tk)/0.4,BLU,40);
  h+=V.chip(114,540,'🎤 Тувагийн 3 хөөмийч',(t-tt)/0.4,GOLD,40);
  h+=V.chip(114,660,'🧲 1 нь соронзон аппарат дотор',(t-tn)/0.4,VIO,40);
  h+=SRC(118,790,'Bergevin нар · eLife · 2020',(t-tk)/0.4,26);
  h+=MRI(1430,540,250,(t-tn+0.6)/0.6,t,(t-ts)/0.4)+HEADPROF(1430,560,.52,(t-tn)/0.6,{tract:.9,folds:t>ts},t);
  return h;
},
c3b1(t,d,si){
  const tx=W(si,'хэлээрээ'),tu=W(si,'урд'),th=W(si,'хойно');
  const sc=1.06,cx=600,cy=566,hx=v=>cx+(v-300)*sc,hy=v=>cy+(v-400)*sc;
  let h=HEAD(t,1120,210,[['Хэлний хоёр нарийсал','lt',54,'',-0.6]]);
  h+=HEADPROF(cx,cy,sc,(t+0.4)/0.6,{m:eio((t-tx)/1.2),tract:.7,front:(t-tu)/0.4,back:(t-th)/0.4,lab:1},t);
  h+=V.chip(1120,360,'1 · Урд — тагнайн дэргэд',(t-tu)/0.4,GOLD,42);
  h+=V.chip(1120,500,'2 · Хойно — хоолойн дээд хэсэг',(t-th)/0.4,CYAN,42);
  h+=SVGF(`<line x1="${hx(447)+24}" y1="${hy(413)}" x2="1110" y2="400" stroke="${GOLD}" stroke-width="3" stroke-dasharray="6 8" opacity="${clamp((t-tu)/0.4)}"/><line x1="${hx(340)+24}" y1="${hy(440)}" x2="1110" y2="540" stroke="${CYAN}" stroke-width="3" stroke-dasharray="6 8" opacity="${clamp((t-th)/0.4)}"/>`);
  return h;
},
c3b2(t,d,si){
  const tn=W(si,'нийлүүлж'),tg=W(si,'ганцхан'),ts=W(si,'шүгэл'),tm=W(si,'мянгаас');
  let h=HEAD(t,110,150,[['Хоёр шүүлтүүр → нэг оргил','lt',54,'',-0.6]]);
  const m=eio((t-tn+0.6)/1.8);
  const F=i=>.05+G(lerp(6,8,m),lerp(.9,.36,m),.75)(i)+G(lerp(10.4,8,m),lerp(.9,.36,m),.75)(i);
  h+=SPEC(t,140,290,1100,470,{F,k:(t+0.4)/1.0,env:true,envMax:1.5,max:.56,f0:.22,hl:i=>m>.7&&i==8,col:BLU,ecol:'rgba(79,216,255,.9)'});
  h+=V.chip(1320,330,'↑ Ганц гишгүүр тодорно',(t-tg)/0.4,GOLD,38);
  h+=SVGF(WAVE(1330,520,480,16,16,-t*12,GOLD,4,(t-ts+0.2)/0.9))+(t>ts?NOTE(1720,420,(t-ts)/0.5,80):'');
  h+=V.chip(1320,640,'≈ 1 000–2 000 удаа/сек',(t-tm)/0.4,GOLD,38);
  return h;
},
c3b3(t,d,si){
  const tb=W(si,'хоолойн'),ti=W(si,'ид'),tx=W(si,'хэлээ'),tg=W(si,'гишгүүрүүд');
  let h=HEAD(t,110,150,[['Хамгийн гайхалтай нь','lt',54,'',-0.6]]);
  h+=ICARD(110,260,520,390,(t-tb)/0.4,'✅','Хоолойн хөвч','энгийн дуучныхтай адил',GREEN,130);
  h+=V.chip(114,700,'✨ Ид шид — амны дотор',(t-ti)/0.4,VIO,40);
  const seq=[8,9,10,9,8,6,8,10,12,10,9,8],u=t-tx,c=u>0?seq[Math.floor(u/0.75)%seq.length]:8;
  h+=SPEC(t,720,290,1080,420,{F:i=>.05+G(c,.36,1.3)(i),f0:.22,max:.52,hl:i=>i==c,col:BLU,k:(t+0.4)/1.0,lab:i=>i+'×',lfs:24});
  if(u>0)h+=NOTE(720+(c-.5)*90-40,190,u/0.4,80);
  h+=V.chip(720,800,'🪜 Аялгуу = гишгүүрээс гишгүүрт',(t-tg)/0.4,GOLD,38);
  return h;
},
// 4 Isgeree and kharkhiraa
c4b0(t,d,si){
  const tu=W(si,'юнеско'),ti=W(si,'исгэрээ'),th=W(si,'хархираа');
  let h=HEAD(t,110,150,[['Хоёр үндсэн хэв маяг','lt',54,'',-0.6]]);
  h+=V.chip(1440,165,'🏛️ ЮНЕСКО',(t-tu)/0.4,BLU,36);
  h+=ICARD(110,280,820,430,(t-ti)/0.4,'🐦','ИСГЭРЭЭ','шүгэл мэт · дээш',GOLD,170);
  h+=ICARD(990,280,820,430,(t-th)/0.4,'🐻','ХАРХИРАА','бүдүүн · доош',VIO,170);
  return h;
},
c4b1(t,d,si){
  const ts=W(si,'суурь'),tw=W(si,'шүгэл'),to=W(si,'обертон');
  let h=HEAD(t,110,150,[['Исгэрээ хөөмий','lt',54,'',-0.6]]);
  h+=V.emo(1620,150,190,'🐦',(t)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=SVGF(WAVE(160,680,1600,60,4,-t*2.6,VIO,14,(t-ts+0.3)/1.0)+WAVE(160,420,1600,22,30,-t*12,GOLD,4,(t-tw+0.3)/1.0));
  h+=SVGF(ST(170,790,'суурь дуу',38,VIO,clamp((t-ts)/0.4),'start')+ST(170,350,'шүгэл аялгуу',38,GOLD,clamp((t-tw)/0.4),'start'));
  if(t>tw)h+=NOTE(900,300,(t-tw)/0.5,70)+NOTE(1300,280,(t-tw-0.5)/0.5,70);
  h+=V.chip(1200,800,'= Обертон',(t-to)/0.4,GOLD,44);
  return h;
},
c4b2(t,d,si){
  const tj=W(si,'жирийн'),to=W(si,'октав'),ta=W(si,'архирах'),ts=W(si,'судлаачдын'),tat=W(si,'атираа');
  let h=HEAD(t,110,150,[['Хархираа','lt',54,'',-0.6]]);
  // spectrum with an extra bar one octave below the drone
  const k=(t-tj+0.3)/1.0,sub=clamp((t-to)/0.6);let s=`<line x1="110" y1="760" x2="980" y2="760" stroke="rgba(255,255,255,.28)" stroke-width="2"/>`;
  const bar=(x,v,col,lab,op=1)=>`<rect x="${x-20}" y="${760-v}" width="40" height="${v}" rx="17" fill="${col}" opacity="${op}" style="filter:drop-shadow(0 0 14px ${col})"/><text x="${x}" y="802" font-size="26" font-weight="700" fill="rgba(255,255,255,.7)" text-anchor="middle" opacity="${op}">${lab}</text>`;
  [1,2,3,4,5,6].forEach(i=>{s+=bar(250+i*110,eo(clamp(k-i*.08))*[0,330,200,150,110,80,60][i],BLU,i+'×',1);});
  s+=bar(250+55,sub*300,VIO,'½',sub);
  h+=SVGF(s);
  h+=V.chip(114,830,'↓ Нэг октав нам · архирах мэт',(t-ta)/0.4,VIO,38);
  h+=V.txt(560,250,'½',(t-to)/0.4,{col:VIO,fs:120});
  h+=LARYNX(1460,520,(t-ts+0.4)/0.6,t,(t-tat)/0.5);
  return h;
},
c4b3(t,d,si){
  const tu=W(si,'уруулын'),tx=W(si,'хамрын'),tc=W(si,'цээжний'),tg=W(si,'гэх');
  let h=HEAD(t,110,150,[['Дууг хаана нь цуурайтуулна вэ?','lt',54,'',-0.6]]);
  h+=ROW3([['👄','Уруулын','',PINK,tu],['👃','Хамрын','',ORA,tx],['🫁','Цээжний','',VIO,tc]],t,260,540,360);
  h+=V.chip(114,700,'… гэх мэт олон төрөл',(t-tg)/0.4,GOLD,42);
  return h;
},
// 5 From the Altai
c5b0(t,d,si){
  const th=W(si,'хөөмий'),tz=W(si,'залгиурын'),tu=W(si,'юнеско'),tb=W(si,'баруун'),ta=W(si,'алтайн');
  let h=V.txt(110,170,'ХӨӨМИЙ',(t-th+0.2)/0.45,{col:GOLD,fs:140});
  h+=V.txt(110,345,'= хоолой, залгиур',(t-tz)/0.45,{col:'#fff',fs:62,cls:'lt'});
  h+=V.chip(114,520,'🏛️ ЮНЕСКО: Алтайн нуруунаас',(t-tu)/0.4,BLU,38);
  h+=MAP(MNV,{[MN]:{fill:RED,op:.38,glow:10}},(P,path)=>{const c=P([91.5,47.6]);
    return `<circle cx="${c[0]}" cy="${c[1]}" r="${150*eo(clamp((t-tb)/0.6))}" fill="${GOLD}" opacity=".16" style="filter:blur(18px)"/>`+LINE(path,ALTAI,clamp((t-ta+0.2)/1.2),ORA,12)+LBL(P,[93.9,45.2],'АЛТАЙН НУРУУ',0,44,30,ORA,clamp((t-ta)/0.5),'middle',800)+PT(P,UB,9,'#fff',10,1)+LBL(P,UB,'УЛААНБААТАР',0,-20,22,'#fff',1,'middle',700);},50);
  h+=V.emo(1000,250,150,'🏔️',(t-ta)/0.5,{glow:'rgba(255,138,61,.2)'});
  return h;
},
c5b1(t,d,si){
  const tk=W(si,'ховд'),tz=W(si,'зуу'),tc=W(si,'чандмань'),to=W(si,'өлгий'),tn=W(si,'наадам');
  let h=MAP(WEST,{[MN]:{fill:RED,op:.3}},(P,path)=>{const c=P(CHAND),p=(t*0.8)%1;
    return LINE(path,[KHOVD,CHAND],clamp((t-tz)/1.0),'#fff',4,'10 10')+PT(P,KHOVD,11,'#fff',12,clamp((t-tk+0.3)/0.4))+LBL(P,KHOVD,'ХОВД ХОТ',-18,-22,30,'#fff',clamp((t-tk)/0.4),'end',800)+
      (t>tc?`<circle cx="${c[0]}" cy="${c[1]}" r="${18+70*p}" fill="none" stroke="${GOLD}" stroke-width="4" opacity="${1-p}"/>`:'')+PT(P,CHAND,15,GOLD,22,clamp((t-tc)/0.4))+LBL(P,CHAND,'ЧАНДМАНЬ',0,58,34,GOLD,clamp((t-tc)/0.4),'middle',800);},50);
  h+=HEAD(t,110,150,[['Ховд аймаг','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'ЧАНДМАНЬ',(t-tc)/0.45,{col:GOLD,fs:96});
  h+=V.chip(114,420,'📍 Ховд хотоос ≈160 км',(t-tz)/0.4,'#fff',38);
  h+=V.chip(114,540,'🏆 Хөөмийн өлгий нутаг',(t-to)/0.4,GOLD,38);
  h+=V.chip(114,660,'🌏 Олон улсын наадам',(t-tn)/0.4,VIO,38);
  return h;
},
c5b2(t,d,si){
  const ts=W(si,'салхины'),tg=W(si,'горхины'),tc=W(si,'цуурайг'),tb=W(si,'шувуудаас');
  let h=HEAD(t,110,150,[['Домогт өгүүлснээр','lt',54,'',-0.6]]);
  h+=ROW4([['🌬️','Салхи','исгэрээ',CYAN,ts],['💧','Горхи','шоржигнол',BLU,tg],['⛰️','Уул','цуурай',GREEN,tc],['🐦','Шувуу','жиргээ',GOLD,tb]],t,270,400,330);
  h+=V.chip(114,680,'Байгалийн авиаг дуурайна',(t-ts-1.2)/0.4,GOLD,40);
  return h;
},
c5b3(t,d,si){
  const tt=W(si,'төрийн'),tn=W(si,'найрт'),tm=W(si,'мал'),tb=W(si,'бүүвэйлж'),tg=W(si,'багшаас');
  let h=HEAD(t,110,150,[['Хаана хөөмийлдөг вэ?','lt',54,'',-0.6]]);
  h+=ROW4([['🏛️','Төрийн ёслол','',GOLD,tt],['🎉','Айлын найр','',PINK,tn],['🐑','Мал хариулахад','',GREEN,tm],['👶','Бүүвэй','',BLU,tb]],t,260,400,290);
  h+=V.chip(114,640,'👴 → 🧑‍🎓 Багшаас шавьд, амаар',(t-tg)/0.4,ORA,42);
  return h;
},
// 6 The world
c6b0(t,d,si){
  const ty=W(si,'хоёр'),tu=W(si,'юнеско'),tb=W(si,'биет'),tj=W(si,'жагсаалтад');
  let h=V.stat(110,170,(t-ty+0.2)/0.45,{meta:'ЮНЕСКО-Д БҮРТГЭСЭН',v:'2010',unit:'он',col:GOLD,fs:170});
  h+=V.emo(1330,200,380,'🏛️',(t-tu)/0.5,{glow:'rgba(255,210,26,.22)'});
  h+=V.chip(114,500,'🌍 Хүн төрөлхтний биет бус соёлын өв',(t-tb)/0.4,BLU,42);
  h+=V.chip(114,620,'📜 Төлөөллийн жагсаалт',(t-tj)/0.4,GOLD,42);
  return h;
},
c6b1(t,d,si){
  const tb=W(si,'баруун'),to=W(si,'өвөр'),tt=W(si,'тува'),ta=W(si,'алтай'),tk=W(si,'башкир'),tr=W(si,'түрэг');
  let h=MAP(ASIA,{[MN]:{fill:RED,op:.45,glow:10}},(P)=>{const pt=(ll,at,col,lab,dx,dy,anc='middle')=>{const a=clamp((t-at)/0.4),c=P(ll),p=((t-at)*0.8)%1;
      return (a>0?`<circle cx="${c[0]}" cy="${c[1]}" r="${14+46*p}" fill="none" stroke="${col}" stroke-width="3" opacity="${a*(1-p)}"/>`:'')+PT(P,ll,12,col,16,a)+LBL(P,ll,lab,dx,dy,32,col,a,anc,800);};
    return pt(KHOVD,tb,GOLD,'Баруун аймгууд',0,52)+pt(HOHHOT,to,GOLD,'Өвөр Монгол',0,52)+pt(KYZYL,tt,GOLD,'Тува',0,-28)+pt(GALT,ta,VIO,'Алтай',-24,-24,'end')+pt(UFA,tk,VIO,'Башкир',0,-28);},50);
  h+=HEAD(t,110,150,[['Хөөмий амьд байгаа газар','lt',50,'',-0.6]]);
  h+=V.chip(114,840,'Түрэг ард түмний хоолойн дуу',(t-tr)/0.4,VIO,38);
  return h;
},
c6b2(t,d,si){
  const tr=W(si,'рок'),ti=W(si,'интернэтээр'),td=W(si,'дэлхийн');
  const DOTS=[[2.35,48.85],[-74,40.7],[139.7,35.7],[151.2,-33.9],[-46.6,-23.5],[-118.2,34],[-0.12,51.5],[13.4,52.5],[37.6,55.75],[126.98,37.57],[-79.4,43.7],[18.4,-33.9],[77.2,28.6],[103.8,1.35],[-99.1,19.4],[12.5,41.9]];
  let h=MAP({type:'world',rect:[760,230,1080,560]},{[MN]:{fill:RED,op:.85,glow:14}},(P)=>DOTS.map((ll,i)=>PT(P,ll,9,GOLD,14,clamp((t-td-i*0.12)/0.3))).join(''),110);
  h+=V.emo(140,230,260,'🎸',(t-tr+0.4)/0.5,{glow:'rgba(167,123,255,.25)'});
  h+=V.chip(114,540,'🎸 Рок, металл + хөөмий',(t-tr)/0.4,VIO,38);
  h+=V.chip(114,660,'📱 Сая сая хүнд хүрсэн',(t-ti)/0.4,RED,38);
  h+=V.chip(114,780,'🌍 Дэлхий даяар суралцана',(t-td)/0.4,GOLD,38);
  return h;
},
// 7 Try it
c7b0(t,d,si){
  const th=W(si,'хоёр');
  let h=V.txt(110,250,'ТУРШААД ҮЗ',(t-0.1)/0.45,{col:GOLD,fs:170});
  h+=V.emo(1440,220,330,'🎤',(t)/0.5,{glow:'rgba(255,210,26,.22)'});
  h+=V.chip(114,520,'2 энгийн алхам',(t-th)/0.4,BLU,48);
  return h;
},
c7b1(t,d,si){
  const t1=W(si,'нэгдүгээрт'),tu=W(si,'ү'),t2=W(si,'хоёрдугаарт'),ti=W(si,'и');
  const badge=(n,col)=>`<div class="bd" style="position:absolute;left:30px;top:26px;width:80px;height:80px;border-radius:50%;background:${col};color:#111;font-size:48px;line-height:80px;text-align:center">${n}</div>`;
  const sl=clamp((t-ti+0.2)/2.2);
  let h=V.card(110,230,820,560,(t-t1)/0.4,badge(1,GOLD)+`<div class="bd" style="position:absolute;left:0;right:0;top:70px;text-align:center;font-size:250px;line-height:1;${V.grad(GOLD)}">Ү</div><div class="lt" style="position:absolute;left:0;right:0;top:440px;text-align:center;font-size:40px">нэг өндөртэй · удаан</div>`);
  h+=V.card(990,230,820,560,(t-t2)/0.4,badge(2,CYAN)+`<div class="bd" style="position:absolute;left:0;right:0;top:90px;text-align:center;font-size:190px;line-height:1;${V.grad(CYAN)}">Ү → И</div>
    <div style="position:absolute;left:120px;right:120px;top:350px;height:12px;border-radius:6px;background:rgba(255,255,255,.18)"></div><div style="position:absolute;left:120px;width:${580*sl}px;top:350px;height:12px;border-radius:6px;background:${CYAN};box-shadow:0 0 16px ${CYAN}"></div><div style="position:absolute;left:${120+580*sl-18}px;top:338px;width:36px;height:36px;border-radius:50%;background:#fff"></div>
    <div class="lt" style="position:absolute;left:0;right:0;top:440px;text-align:center;font-size:40px">өндрөө өөрчлөхгүй · маш удаан</div>`);
  h+=SVGF(WAVE(170,600,700,16,9,-t*6,GOLD,4,(t-tu)/0.8));
  return h;
},
c7b2(t,d,si){
  const ta=W(si,'анхааралтай'),tw=W(si,'шүгэл'),to=W(si,'обертон'),th=W(si,'хэлээ'),tu=W(si,'утсаараа');
  let h=V.emo(130,280,340,'👂',(t-ta+0.3)/0.5,{glow:'rgba(79,216,255,.22)'});
  h+=SVGF(WAVE(600,640,1200,55,4,-t*2.6,VIO,12,(t-ta)/1.0)+WAVE(600,440,1200,16,30,-t*12,GOLD,4,(t-tw+0.2)/1.0));
  if(t>tw)h+=NOTE(1640,320,(t-tw)/0.5,80);
  h+=V.chip(600,230,'✨ Энэ бол чиний обертон',(t-to)/0.4,GOLD,42);
  h+=V.chip(600,740,'👅 Хэлээ тагнай руу ойртуул',(t-th)/0.4,PINK,40);
  h+=V.chip(600,850,'📱 Бичиж аваад сонс',(t-tu)/0.4,BLU,40);
  return h;
},
c7b3(t,d,si){
  const tj=W(si,'жинхэнэ'),th=W(si,'хоолойгоо');
  let h=V.txt(110,230,'ОЛОН ЖИЛИЙН',(t-tj)/0.45,{col:GOLD,fs:120});
  h+=V.txt(110,370,'ДАСГАЛ',(t-tj-0.3)/0.45,{col:'#fff',fs:120});
  h+=V.emo(1400,240,330,'⚠️',(t-th+0.2)/0.5,{glow:'rgba(255,138,61,.25)'});
  h+=V.chip(114,600,'⛔ Хоолойгоо хэт бүү шахаарай',(t-th)/0.4,ORA,44);
  return h;
},
// 8 Conclusion
c8b0(t,d,si){
  const tf=W(si,'физик'),tx=W(si,'хоолойн',1),tv=W(si,'давхар'),ts=W(si,'шүүлтүүр'),tw=W(si,'шүгэл'),te=W(si,'эрдэмтэд'),tn=W(si,'нүүдэлчид');
  let h=HEAD(t,110,150,[['Дүгнэвэл','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'ИД ШИД БИШ — ФИЗИК',(t-tf)/0.45,{col:GOLD,fs:92});
  const N=[['🔊','ХӨВЧ','дуу үүсгэнэ',BLU,tx],['🪜','ГИШГҮҮР','олон обертон',VIO,tv],['🎚️','ШҮҮЛТҮҮР','нарийн, хурц',PINK,ts],['✨','ШҮГЭЛ','нэг гишгүүр тод',GOLD,tw]];
  N.forEach(([e,l,sub,col,at],i)=>{const x=110+i*435;h+=ICARD(x,370,370,290,(t-at)/0.4,e,l,sub,col,100);if(i)h+=ARR(x-58,515,x-12,515,(t-at+0.2)/0.4,'rgba(255,255,255,.85)',5);});
  h+=V.chip(114,710,'🧲 Эрдэмтэд: 2020 онд',(t-te)/0.4,BLU,40);
  h+=V.chip(114,820,'🏔️ Нүүдэлчид: олон зууны өмнө — зөвхөн чихээрээ',(t-tn)/0.4,GOLD,40);
  return h;
},
c8b1(t,d,si){return V.outro(t,si,{q:'Чи шүгэл сонсож чадсан уу? 💬',tq:W(si,'чи'),next:['Чингис хааны булш','яагаад олдохгүй',' байна вэ?']});},
});
const FADE=(op,inner)=>`<div class="a" style="inset:0;opacity:${clamp(op)}">${inner}</div>`;
SC.c0b3.sting=true;
SC.c0b0.mood=VIO;SC.c1b1.mood=GOLD;SC.c3b2.mood=GOLD;SC.c3b2.moodOp=.12;SC.c4b2.mood=VIO;SC.c5b1.mood=GOLD;SC.c6b0.mood=GOLD;SC.c7b0.mood=GOLD;SC.c7b2.mood=CYAN;
