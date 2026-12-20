// L019 — Хүннү гүрэн: Аттила хаан Монголоос гаралтай юу?  (16:9, engine/long/long.html — v3 kit)
const GREEN='#3BD16F',GOLD='#FFD21A',VIO='#A77BFF',ORA='#FF8A3D',COAL='#B9B9C6',SKY='#7FA7D9',CHE='#C8552B',SILK='#E9C46A';
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const SRC=(x,y,txt,k,fs=23)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=20;
  return `<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(k*4)}" width="1920" height="1080"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></svg>`};
const ICARD=(x,y,w,h,k,e,l,s,col,es=130)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.1+es+22}px;text-align:center;font-size:${Math.min(40,(w-40)/(l.length*.66)).toFixed(1)}px;white-space:nowrap;${V.grad(col)}">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.1+es+80}px;text-align:center;font-size:28px;white-space:nowrap;opacity:.85">${s}</div>`:''}`);
const ROW4=(items,t,y=440,w=400,h=300)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*425,y,w,h,(t-at)/0.4,e,l,s,col,120)).join('');
const ROW3=(items,t,y=400,w=540,h=340)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*580,y,w,h,(t-at)/0.4,e,l,s,col,130)).join('');
const PG=(op,inner)=>`<g opacity="${clamp(op)}">${inner}</g>`;
const CLIPY=(id,y1,inner)=>`<defs><clipPath id="${id}"><rect x="0" y="0" width="1920" height="${y1}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
const SVGF=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">${inner}</svg>`;
const ST=(x,y,tx,fs,col,op=1,anc='middle',w=800)=>`<text x="${x}" y="${y}" fill="${col}" opacity="${clamp(op)}" font-size="${fs}" font-weight="${w}" text-anchor="${anc}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${tx}</text>`;
const ZONE=(P,p,t,k,col=GOLD,r=74)=>PT(P,p,r*eo(clamp(k))*(1+.04*Math.sin(t*2.4)),col,30,.3*clamp(k))+PT(P,p,9,'#fff',14,clamp(k));
const SITE=(P,p,t,k,name,col=GOLD,dy=-56,fs=30)=>ZONE(P,p,t,k,col,36)+LBL(P,p,name,0,dy,fs,'#fff',clamp(k*1.6),'middle',800);
const XMARK=(x,y,k,col=RED,s=60)=>{const a=eo(clamp(k));return SVGF(`<g opacity="${a}" transform="translate(${x} ${y}) scale(${.6+.4*a})"><path d="M${-s/2} ${-s/2}L${s/2} ${s/2}M${s/2} ${-s/2}L${-s/2} ${s/2}" stroke="${col}" stroke-width="12" stroke-linecap="round" style="filter:drop-shadow(0 0 12px ${col})"/></g>`)};
const CHECK=(x,y,k,col=GREEN,s=60)=>{const a=eo(clamp(k));return SVGF(`<g opacity="${a}" transform="translate(${x} ${y}) scale(${.6+.4*a})"><path d="M${-s/2} 0L${-s/8} ${s/2.6}L${s/2} ${-s/2.4}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 12px ${col})"/></g>`)};
// dot grid in one svg: colFn(i) -> colour; reveal from k0 with stagger
const DOTG=(t,x,y,cols,rows,gap,r,colFn,k0,stag=0.004)=>{let s='';for(let i=0;i<cols*rows;i++){const c=i%cols,rr=Math.floor(i/cols),k=eo(clamp((t-k0-i*stag)/0.3)),col=colFn(i);
  s+=`<circle cx="${x+c*gap}" cy="${y+rr*gap}" r="${r*k}" fill="${col}" opacity="${k}"/>`;}return SVGF(s);};

// --- geography (stylised, lon/lat) ---
const HUN=[[84,50.5],[89,52.5],[96,53.5],[103,55],[109,55.3],[114,53.5],[119,51],[122.5,47.5],[123.5,44],[121.5,42],[117,41.2],[113,41.3],[110.8,40.2],[109.5,38.4],[106.5,37.8],[104.5,38.6],[102,40.2],[98,41],[94,42],[89,43],[84.5,44],[80.5,45],[79,47.5]];
const HUN_N=[[84,50.5],[89,52.5],[96,53.5],[103,55],[109,55.3],[114,53.5],[119,51],[121,47.5],[119,45],[114,44.2],[110,43.5],[105,42.6],[100,42.3],[95,43.2],[89,44],[84.5,45],[80.5,46],[79,47.5]];
const HUN_S=[[105,42.6],[110,43.5],[114,44.2],[119,45],[121,43.5],[118,41.5],[114,41],[111.5,40],[110,38.6],[107,38],[105,38.8],[103.5,40.2],[104.5,41.8]];
const HANP=[[98,39.5],[100.5,38.6],[103,37.5],[105,38.8],[107,38],[110,38.6],[111.5,40],[114,41],[118,41.5],[121,41.2],[123.5,41.5],[124.5,40.2],[122,39],[121,37.8],[122.6,37.2],[120,35],[121,32.5],[122,30],[120.5,27.5],[118.5,24.8],[116,22.8],[112,21.6],[109.5,21.5],[107.5,21.8],[105,22.8],[102,23],[100.5,25],[99,27.5],[100.5,29.5],[102,31],[103,33],[102,34.5],[100,36.5],[98,37.5]];
const WALLP=[[103.8,35.4],[104.6,37.2],[106.2,38.6],[107.5,40.2],[109.5,40.9],[111.5,41.2],[114,41.3],[116.5,41.5],[119.5,42],[122.3,42.2],[124.5,41.2]];
const XB=[[110,43.5],[116,46],[122,48.5],[124,51],[119.5,53],[112,53.5],[105,52.5],[99,51.5],[96,49],[100,45.5],[105,43.8]];   // Xianbei (stylised)
const P_UB=[106.92,47.92],P_NOY=[106.45,48.75],P_DEL=[104.55,45.18],P_DT=[113.3,40.1],P_CA=[108.9,34.3],P_MN=[103.5,47.2];
const P_HU=[19.5,47.2],P_RM=[12.5,41.9],P_CP=[28.97,41.0],P_BAC=[66.9,36.75],P_SYR=[36.3,33.5],P_FER=[71.8,40.6],P_ALA=[42.5,46.0],P_GOT=[31,47.6],P_VOL=[47,48.6];
const EUAS={type:'merc',box:[[-8,28],[132,60]],rect:[140,200,1640,650]};
const STEP={type:'merc',box:[[76,33],[127,56.5]],rect:[860,180,980,700]};
const WIDE={type:'merc',box:[[28,22],[124,56]],rect:[150,210,1620,620]};
const SILKV={type:'merc',box:[[58,27],[122,52]],rect:[640,200,1180,640]};
const MNZ={type:'merc',box:[[96,41.5],[117,52.5]],rect:[880,200,940,620]};
const EURO={type:'merc',box:[[-6,36],[62,60]],rect:[700,190,1120,640]};
const MNHL=(op=.32)=>({[MN]:{fill:'#3a56c8',op,stroke:'rgba(255,255,255,.6)',sw:1.5}});
const HUNPOLY=(P,op=.4,col=GOLD)=>POLY(P,HUN,col,'rgba(255,255,255,.85)',op,2.5);
const REVEAL=(P,id,c,r,inner)=>{const p=P(c);return `<defs><clipPath id="${id}"><circle cx="${p[0]}" cy="${p[1]}" r="${Math.max(1,r)}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`};
// whistling arrow (shaft + whistle bulb + fletching), drawn at (x,y), length L
const WARROW=(x,y,L,k,col=GOLD,t=0)=>{const a=clamp(k);let w='';for(let i=0;i<3;i++){const p=((t*1.6+i/3)%1);w+=`<path d="M${x+L-40-p*120} ${y-26-p*40}Q${x+L-70-p*150} ${y} ${x+L-40-p*120} ${y+26+p*40}" fill="none" stroke="${col}" stroke-width="4" opacity="${a*(1-p)*.8}"/>`;}
  return SVGF(`<g opacity="${a}">${w}<line x1="${x}" y1="${y}" x2="${x+L}" y2="${y}" stroke="#d9c39a" stroke-width="8" stroke-linecap="round"/><path d="M${x+L} ${y-16}L${x+L+44} ${y}L${x+L} ${y+16}Z" fill="#e8e8ee"/><ellipse cx="${x+L-18}" cy="${y}" rx="26" ry="17" fill="${col}" stroke="#fff" stroke-width="3" style="filter:drop-shadow(0 0 14px ${col})"/><circle cx="${x+L-26}" cy="${y-5}" r="4" fill="#0b0d14"/><circle cx="${x+L-12}" cy="${y+5}" r="4" fill="#0b0d14"/><path d="M${x+8} ${y}l-34 -26h30l26 26l-26 26h-30z" fill="${RED}" opacity=".9"/></g>`)};
// small arrow volley flying to (tx,ty)
const VOLLEY=(t,x0,y0,tx,ty,k,n=9,col='#e8e8ee')=>{let s='';for(let i=0;i<n;i++){const kk=eo(clamp(k*1.4-i*0.05)),sx=x0+(_rnd(i+3)-.5)*160,sy=y0+(i-n/2)*46,x=lerp(sx,tx-40+(_rnd(i+9)-.5)*60,kk),y=lerp(sy,ty+(_rnd(i+5)-.5)*80,kk),a=Math.atan2(ty-sy,tx-sx);
  s+=`<g transform="translate(${x} ${y}) rotate(${a*180/Math.PI})" opacity="${clamp(k*6-i*0.2)}"><line x1="-70" y1="0" x2="0" y2="0" stroke="${col}" stroke-width="5" stroke-linecap="round"/><path d="M0 -8L18 0L0 8Z" fill="${col}"/></g>`;}return SVGF(s);};
// cavalry arc band around (cx,cy): angles in degrees (0 = east, 90 = south), n horses
const RING=(cx,cy,a0,a1,R,n,col,k,stroke='rgba(255,255,255,.35)')=>{let s='';const kk=clamp(k);for(let i=0;i<n;i++){const row=i%2,f=(Math.floor(i/2)+.5*row)/Math.ceil(n/2),a=(a0+(a1-a0)*f)*Math.PI/180,r=R+row*38,e=eo(clamp(kk*1.6-f*0.6)),rr=r+(1-e)*120;
  s+=`<circle cx="${cx+Math.cos(a)*rr}" cy="${cy+Math.sin(a)*rr*0.62}" r="13" fill="${col}" stroke="${stroke}" stroke-width="2.5" opacity="${e}"/>`;}return SVGF(s);};
// tomb cross-section with rising groundwater
const TOMB=(cx,cy,k,kw)=>{const a=clamp(k),w=clamp(kw),wh=150*eo(w);
  return SVGF(`<g opacity="${a}"><defs><linearGradient id="soil19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5236"/><stop offset="1" stop-color="#2d2218"/></linearGradient></defs>
  <path d="M${cx-430} ${cy-170}L${cx-210} ${cy-170}Q${cx} ${cy-330} ${cx+210} ${cy-170}L${cx+430} ${cy-170}V${cy+260}H${cx-430}Z" fill="url(#soil19)" opacity=".9"/>
  <path d="M${cx-430} ${cy-170}L${cx-210} ${cy-170}Q${cx} ${cy-330} ${cx+210} ${cy-170}L${cx+430} ${cy-170}" fill="none" stroke="#6fbf5a" stroke-width="6"/>
  ${[0,1,2].map(i=>`<path d="M${cx-430} ${cy-60+i*80}Q${cx} ${cy-80+i*80} ${cx+430} ${cy-60+i*80}" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none"/>`).join('')}
  <path d="M${cx-90} ${cy-236}L${cx-150} ${cy+80}H${cx+150}L${cx+90} ${cy-236}Z" fill="rgba(0,0,0,.25)"/>
  <rect x="${cx-170}" y="${cy+80}" width="340" height="150" rx="6" fill="#8a5a2b" stroke="#e0b070" stroke-width="4"/>
  ${[0,1,2,3].map(i=>`<line x1="${cx-170}" y1="${cy+110+i*32}" x2="${cx+170}" y2="${cy+110+i*32}" stroke="rgba(0,0,0,.3)" stroke-width="3"/>`).join('')}
  <rect x="${cx-430}" y="${cy+260-wh}" width="860" height="${wh}" fill="${BLU}" opacity=".45"/>
  <path d="M${cx-430} ${cy+260-wh}${[...Array(9)].map((_,i)=>`q${48} ${-10+Math.sin(GT*3+i)*6} ${96} 0`).join('')}" stroke="#8fd3ff" stroke-width="4" fill="none" opacity="${w}"/></g>`)};
// cliff with carved vertical lines of "characters" (abstract)
const CLIFF=(x,y,k,kc)=>{const a=clamp(k),c=clamp(kc);let g='';const cols=10,rows=8;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const f=(i*rows+j)/(cols*rows);if(c<=f)continue;const xx=x+380-i*30,yy=y+152+j*36,r=_rnd(i*31+j*7);
    g+=`<path d="M${xx-8} ${yy}h16M${xx} ${yy-9}v18${r>.5?`M${xx-7} ${yy+8}l14 -12`:`M${xx-6} ${yy-6}h12`}" stroke="rgba(25,16,8,.85)" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;}
  return SVGF(`<g opacity="${a}"><defs><linearGradient id="rk19" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a39686"/><stop offset="1" stop-color="#4a433e"/></linearGradient></defs>
  <path d="M${x-40} ${y+560}L${x-10} ${y+300}L${x+40} ${y+110}L${x+170} ${y+20}L${x+330} ${y}L${x+470} ${y+70}L${x+520} ${y+260}L${x+500} ${y+560}Z" fill="url(#rk19)" stroke="rgba(255,255,255,.3)" stroke-width="3"/>
  <rect x="${x+90}" y="${y+120}" width="320" height="310" rx="6" fill="rgba(255,255,255,.07)" stroke="rgba(30,20,10,.55)" stroke-width="4"/>${g}</g>`)};

// outro = engine V.outro, but logo/star/follow-pill wait for «Дараагийн» (no «биднийг» line here), so they never cover the centred question
const OUTRO19=(t,si,o)=>{const tm=(W(si,'биднийг')||W(si,'дараагийн')+0.2),tq=o.tq??0,tn=W(si,'дараагийн'),tc=W(si,'сэтгэгд'),END=T.duration-T.scenes[si].start;
    if(t<END+0.3){const s=360*eo((t-tm+0.3)/0.8),u=tn?eio((t-tn+0.55)/0.6):0,fit=1700/(o.q.length*.574);   // u: the question starts centre stage, then moves up
      return `<div class="a bd" style="left:0;right:0;top:${lerp(392,170,u)}px;text-align:center;white-space:nowrap;font-size:${lerp(Math.min(112,fit),Math.min(76,fit),u).toFixed(1)}px;${ap((t-tq)/0.5)}">${o.q}</div>
      ${tc&&u<.99?`<div class="a" style="left:0;right:0;top:600px;display:flex;justify-content:center;opacity:${1-u}"><div class="lg pg" style="position:relative;font-size:40px;font-weight:600;gap:18px;padding:20px 40px 20px 34px;${ap((t-tc)/0.4)}"><i style="width:17px;height:17px"></i>${o.c||'Сэтгэгдэлдээ бичээрэй'}</div></div>`:''}
      <div class="lg a" style="left:120px;top:340px;width:960px;padding:40px 46px;border-radius:34px;display:flex;align-items:center;gap:30px;${ap((t-tn)/0.5)}">
        <div style="flex:1"><div class="meta" style="font-size:24px">Дараагийн бичлэг</div><div class="lt" style="font-size:48px;margin-top:14px;line-height:1.18;white-space:normal">${o.next[0]} <b style="font-weight:800">${o.next[1]}</b>${o.next[2]||''}</div></div>
        <div style="width:96px;height:96px;flex:none;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;font-size:42px">→</div></div>
      <div class="a" style="left:${1440-s*0.35}px;top:${370-s*0.35}px;width:${s*0.7}px;height:${s*0.7}px">${STAR()}</div><img class="a" src="../../brand/logo/logo-full.svg" style="left:${1440-118}px;top:500px;height:170px;opacity:${eo((t-tm+0.3)/0.5)};transform:scale(${lerp(.85,1,eo((t-tm+0.3)/0.6))});filter:drop-shadow(0 0 30px rgba(255,40,30,.35))">
      <div class="a" style="left:1080px;top:720px;width:720px;height:120px;border-radius:999px;background:radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%);box-shadow:0 0 60px rgba(255,30,20,.6),inset 0 2px 0 rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:50px;${ap((t-tm)/0.5)}"><span style="font-weight:500;opacity:.9;text-transform:none">@mongolmag</span>&nbsp;·&nbsp;ДАГААРАЙ</div>`;}
    const e=t-END-0.3;return `<div class="a" style="inset:0;${ap(e/0.6,0)}">
      <img src="../../brand/logo/logo-full.svg" class="a" style="left:127px;top:120px;height:66px">
      <div class="bd a" style="left:120px;top:250px;font-size:72px;${_WT}">Үргэлжлүүлэн үзээрэй</div>
      <div class="a" style="left:120px;top:400px;width:840px;height:472px;border-radius:24px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25);background:rgba(8,6,6,.72)"></div>
      <div class="a" style="left:1060px;top:400px;width:740px;height:416px;border-radius:24px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.18);background:rgba(8,6,6,.72)"></div>
      <div class="a" style="left:1330px;top:850px;width:200px;height:200px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,31,31,.6);background:rgba(8,6,6,.72)"></div>
      <div class="a" style="left:1340px;top:120px;width:300px;height:300px">${STAR(.8)}</div></div>`};

Object.assign(SC,{
// 0 Intro
c0b0(t,d,si){
  const tm=W(si,'монголын'),tt=W(si,'тавдугаар'),tz=W(si,'зүүн'),ta=W(si,'алт'),th=W(si,'хүннү');
  const g=eo(clamp((t-tm)/1.6));
  let h=MAP(EUAS,{},(P,path)=>{const a=P(P_HU),b=P(P_MN),mx=(a[0]+b[0])/2,my=Math.min(a[1],b[1])-170;
    return PT(P,P_HU,14,RED,22,clamp((t-0.2)/0.4))+LBL(P,P_HU,'АТТИЛА · ЕВРОП',0,-30,30,'#fff',clamp((t-0.2)/0.4),'middle',800)
      +PT(P,P_RM,9,'#fff',10,clamp((t-tt)/0.4))+LBL(P,P_RM,'РОМ',0,34,24,'#fff',clamp((t-tt)/0.4),'middle',700)
      +PT(P,P_CP,9,GOLD,12,clamp((t-tz)/0.4))+LBL(P,P_CP,'КОНСТАНТИНОПОЛЬ',0,36,24,GOLD,clamp((t-tz)/0.4),'middle',700)
      +PT(P,P_MN,14,GOLD,22,clamp((t-tm)/0.4))+LBL(P,P_MN,'МОНГОЛ',0,-30,30,GOLD,clamp((t-tm)/0.4),'middle',800)
      +`<path d="M${b[0]} ${b[1]}Q${mx} ${my} ${a[0]} ${a[1]}" fill="none" stroke="${GOLD}" stroke-width="5" stroke-dasharray="14 12" stroke-dashoffset="${-t*30}" opacity="${g}" pathLength="1000" style="filter:drop-shadow(0 0 8px ${GOLD})"/>`
      +`<text x="${mx}" y="${my+70}" fill="#fff" font-size="96" font-weight="800" text-anchor="middle" opacity="${g}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:6px">?</text>`;},110);
  h+=HEAD(t,110,150,[['Ромыг айлгасан хаан','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'АТТИЛА',(t-0.1)/0.45,{col:RED,fs:120});
  h+=V.chip(114,800,'💰 Зүүн Ром жил бүр алт төлнө',(t-ta)/0.4,GOLD,40);
  h+=V.txt(1180,780,'ХҮННҮ',(t-th)/0.45,{col:GOLD,fs:110});
  return h;
},
c0b1(t,d,si){
  const tz=W(si,'зургаан'),tm=W(si,'монголын'),th=W(si,'хүннү'),tt=W(si,'төрт');
  const g=eio(clamp((t-th+0.3)/2.2));
  let h=MAP(STEP,MNHL(.22),(P)=>{const c=P(P_MN);return REVEAL(P,'l19r0',P_MN,20+900*g,HUNPOLY(P,.42))+PT(P,P_MN,10,'#fff',14,1)+LBL(P,P_MN,'ХҮННҮ ГҮРЭН',0,-26,34,'#fff',clamp((t-th)/0.4),'middle',800);},50);
  h+=HEAD(t,110,150,[['Түүнээс 600 гаруй жилийн өмнө','lt',54,'',-0.6]]);
  h+=V.stat(110,250,(t-tz)/0.45,{meta:'ХҮННҮ ГҮРЭН БАЙГУУЛАГДАВ',v:'МЭӨ 209',col:GOLD,fs:140});
  h+=V.chip(114,520,'📍 Яг одоогийн Монголын нутагт',(t-tm)/0.4,BLU,42);
  h+=V.chip(114,650,'🇲🇳 Төрт ёсны түүх эндээс эхэлнэ',(t-tt)/0.4,GOLD,42);
  return h;
},
c0b2(t,d,si){
  const tn=W(si,'нэг'),th=W(si,'хэрхэн'),ta=W(si,'хаашаа');
  let h=HEAD(t,110,150,[['Өнөөдрийн асуулт','lt',54,'',-0.6]]);
  h+=ICARD(150,260,620,380,(t-0.1)/0.4,'🇪🇺','Европын Хүннү','IV–V зуун',RED,150);
  h+=ICARD(1150,260,620,380,(t-0.5)/0.4,'🇲🇳','Монголын Хүннү','МЭӨ 209-өөс',GOLD,150);
  h+=V.txt(880,360,'=?',(t-tn)/0.45,{col:'#fff',fs:150});
  h+=V.chip(150,720,'🌱 Хэрхэн үүссэн бэ?',(t-th)/0.4,GREEN,44);
  h+=V.chip(1000,720,'🌫️ Хаашаа алга болсон бэ?',(t-ta)/0.4,VIO,44);
  return h;
},
c0b3(t,d){return STING(t,d);},
// 1 The whistling arrow
c1b0(t,d,si){
  const tt=W(si,'түмэн'),tsh=W(si,'шаньюй',1),tb=W(si,'бага'),tu=W(si,'ууган'),ty=W(si,'юэчжи'),td=W(si,'довтолжээ'),ta=W(si,'алуулах');
  let h=HEAD(t,110,150,[['МЭӨ III зууны сүүл','lt',54,'',-0.6]]);
  h+=NODE(600,300,'👑 ТҮМЭН ШАНЬЮЙ',(t-tt)/0.4,GOLD,46);
  h+=SRC(400,362,'ШАНЬЮЙ = ХААНЫ ЦОЛ',(t-tsh)/0.4,28);
  h+=ARR(520,420,400,548,(t-tb)/0.5,'rgba(255,255,255,.6)',5)+ARR(680,420,900,548,(t-tu)/0.5,'rgba(255,255,255,.6)',5);
  h+=NODE(390,600,'❤️ Бага хүү · өв залгамжлагч',(t-tb)/0.4,COAL,34);
  h+=NODE(960,600,'🏹 Ууган хүү · МОДУН',(t-tu)/0.4,GOLD,38);
  h+=ARR(1215,600,1385,600,(t-ty)/0.6,GOLD,6)+NODE(1610,600,'ЮЭЧЖИ · барьцаа',(t-ty-0.3)/0.4,GREEN,38);
  h+=SVGF(`<path d="M860 292Q1450 170 1610 556" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="16 12" opacity="${clamp((t-td)/0.4)}" style="filter:drop-shadow(0 0 8px ${RED})"/>`);
  h+=V.chip(1240,690,'⚔️ Тэр дороо довтолно',(t-td)/0.4,RED,38);
  h+=V.chip(114,760,'🗡️ Хүүгээ алуулах гэсэн санаа',(t-ta)/0.4,RED,40);
  return h;
},
c1b1(t,d,si){
  const tm=W(si,'морь'),tx=W(si,'мултарч'),te=W(si,'эцэг'),tt=W(si,'түмэн');
  const k=eio(clamp((t-tm)/Math.max(1.2,te-tm)));
  let h=HEAD(t,110,150,[['Гэвч Модун мултарч ирэв','lt',54,'',-0.6]]);
  h+=SVGF(`<line x1="260" y1="540" x2="1660" y2="540" stroke="rgba(255,255,255,.2)" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>`+ST(260,610,'ЮЭЧЖИ',34,GREEN,1)+ST(1660,610,'ХҮННҮ',34,GOLD,1));
  h+=`<div class="a" style="left:${lerp(160,1560,k)}px;top:350px;width:200px;height:200px;transform:scaleX(-1)">${V.emo(0,0,200,'🏇',clamp((t-tm+0.4)/0.4),{bob:8,sp:7})}</div>`;
  h+=V.chip(114,250,'🐎 Морь хулгайлан унаж оргов',(t-tm)/0.4,ORA,42);
  h+=V.stat(110,680,(t-tt)/0.45,{meta:'ЭЦЭГ НЬ ЗАХИРУУЛАВ',v:'10 000',unit:'морьтон',col:GOLD,fs:120});
  h+=V.chip(830,770,'Түмэн = 10 000',(t-tt+0.3)/0.4,COAL,38);
  return h;
},
c1b2(t,d,si){
  const ti=W(si,'исгэрдэг'),tm=W(si,'миний'),tc=W(si,'цаазлуулна'),th=W(si,'хүлэг'),tk=W(si,'хайртай'),te=W(si,'эргэлзсэн');
  const fly=eo(clamp((t-ti)/1.2));
  let h=HEAD(t,110,150,[['Модуны тушаал','lt',54,'',-0.6]]);
  h+=WARROW(lerp(-500,1020,fly),330,560,(t-ti+0.2)/0.3,GOLD,t);
  h+=V.txt(110,240,'ИСГЭРДЭГ СУМ',(t-ti)/0.45,{col:GOLD,fs:96});
  h+=V.card(110,440,900,200,(t-tm)/0.4,`<div style="position:absolute;left:40px;right:40px;top:36px;font-size:42px;font-weight:600;line-height:1.3;white-space:normal">«Миний сум исгэрсэн зүг рүү харваагүй нь <b style="color:${RED}">цаазлуулна</b>»</div>`);
  h+=ICARD(1100,440,330,330,(t-th)/0.4,'🐎','Өөрийн хүлэг','',ORA,140)+ICARD(1470,440,330,330,(t-tk)/0.4,'👸','Хайртай хатан','',VIO,140);
  h+=V.chip(114,700,'⚠️ Эргэлзсэн цэргүүд → цаазлагдав',(t-te)/0.4,RED,40);
  return h;
},
c1b3(t,d,si){
  const tb=W(si,'бүх'),tx=W(si,'хоёр'),tm=W(si,'модун'),ts=W(si,'сыма'),tu=W(si,'үнэн');
  let h=HEAD(t,110,150,[['Эцэст нь','lt',54,'',-0.6]]);
  h+=VOLLEY(t,1050,520,1600,480,(t-0.2)/1.4,9)+V.emo(1500,360,240,'👑',clamp((t-tb)/0.4),{glow:'rgba(255,210,26,.25)'});
  h+=V.chip(114,250,'🏹 Бүх цэрэг эргэлзэлгүй харвав',(t-tb)/0.4,GOLD,42);
  h+=V.stat(110,380,(t-tx)/0.45,{meta:'МОДУН ШАНЬЮЙ БОЛОВ',v:'МЭӨ 209',col:GOLD,fs:150});
  h+=V.chip(114,660,'📜 Сыма Цянь «Түүхэн тэмдэглэл»',(t-ts)/0.4,BLU,40);
  h+=V.chip(114,780,'⚠️ Хэр үнэн нь баталгаагүй',(t-tu)/0.4,COAL,40);
  return h;
},
// 2 Master of the steppe
c2b0(t,d,si){
  const tdn=W(si,'дунху'),th=W(si,'хүлэг'),tk=W(si,'хатныг'),tg=W(si,'газар'),tu=W(si,'үндэс'),tb=W(si,'бут');
  let h=HEAD(t,110,150,[['Дорнын хөрш Дунху нэхэв','lt',54,'',-0.6]]);
  h+=ROW3([['🐎','Хүлэг морь','өгөв',ORA,th],['👸','Хатан','өгөв',VIO,tk],['🏞️','Газар','үгүй!',RED,tg]],t,240,540,330);
  h+=CHECK(600,300,(t-th-0.6)/0.3)+CHECK(1180,300,(t-tk-0.6)/0.3)+XMARK(1760,300,(t-tg-0.4)/0.3);
  h+=V.txt(110,630,'«ГАЗАР БОЛ УЛСЫН ҮНДЭС»',(t-tu+0.4)/0.45,{col:GOLD,fs:84});
  h+=V.chip(114,780,'⚔️ Дунхуг бут цохив',(t-tb)/0.4,RED,42);
  return h;
},
c2b1(t,d,si){
  const ty=W(si,'юэчжи'),tb=W(si,'байгал'),ts=W(si,'шар'),tm=W(si,'манжаас'),tt=W(si,'төв'),ta=W(si,'анх');
  const g=eio(clamp((t-0.2)/(Math.max(2,tt-0.2)+0.6)));
  let h=MAP(STEP,MNHL(.16),(P)=>REVEAL(P,'l19r1',P_MN,20+950*g,HUNPOLY(P,.42))+PT(P,P_MN,10,'#fff',14,1)
    +LBL(P,[107.5,53.6],'БАЙГАЛ',0,-6,28,'#fff',clamp((t-tb)/0.4),'middle',800)
    +LBL(P,[110,37.2],'ШАР МӨРӨН',0,0,28,'#fff',clamp((t-ts)/0.4),'middle',800)
    +LBL(P,[123,46.5],'МАНЖ',0,0,28,'#fff',clamp((t-tm)/0.4),'middle',800)
    +LBL(P,[80.5,42.5],'ТӨВ АЗИ',0,0,28,'#fff',clamp((t-tt)/0.4),'middle',800),50);
  h+=HEAD(t,110,150,[['Тал нутгийн эзэн','lt',54,'',-0.6]]);
  h+=V.chip(114,470,'Юэчжи нарыг өрнө зүгт хөөв',(t-ty)/0.4,GREEN,38);
  h+=V.txt(110,620,'АНХ УДАА',(t-ta)/0.45,{col:GOLD,fs:96});
  h+=V.chip(114,760,'Олон аймаг · нэг төр',(t-ta-0.4)/0.4,GOLD,40);
  return h;
},
c2b2(t,d,si){
  const tz=W(si,'зүүн'),tb=W(si,'баруун'),ta=W(si,'арав'),tzu=W(si,'зуу'),tm=W(si,'мянга'),tt=W(si,'түмээр'),tc=W(si,'чингис');
  let h=HEAD(t,110,150,[['Хоёр жигүүр · аравтын тогтолцоо','lt',54,'',-0.6]]);
  h+=NODE(960,300,'👑 ШАНЬЮЙ · төв',(t-0.1)/0.4,GOLD,44);
  h+=NODE(420,300,'БАРУУН ЖИГҮҮР · өрнө',(t-tb)/0.4,GREEN,38)+NODE(1500,300,'ЗҮҮН ЖИГҮҮР · дорно',(t-tz)/0.4,BLU,38);
  const tile=(x,v,l,at,col)=>V.card(x,440,360,250,(t-at)/0.4,`<div class="bd" style="position:absolute;left:0;right:0;top:44px;text-align:center;font-size:84px;line-height:1;${V.grad(col)}">${v}</div><div class="lt" style="position:absolute;left:0;right:0;top:160px;text-align:center;font-size:36px">${l}</div>`);
  h+=tile(110,'10','арав',ta,'#fff')+tile(560,'100','зуу',tzu,SILK)+tile(1010,'1 000','мянга',tm,ORA)+tile(1460,'10 000','түмэн',tt,GOLD);
  h+=V.chip(114,760,'⏳ Чингис хааны үе хүртэл хадгалагдав',(t-tc)/0.4,GOLD,42);
  return h;
},
// 3 Han China
c3b0(t,d,si){
  const tx=W(si,'хятад'),tc=W(si,'чин'),th=W(si,'хэрмүүдийг'),tl=W(si,'лю'),tk=W(si,'хөдлөв'),tz=W(si,'хоёр');
  let h=MAP(STEP,{},(P,path)=>HUNPOLY(P,.24)+CLIPY('l19c3',900,PG((t-tx+0.2)/0.5,POLY(P,HANP,RED,'rgba(255,255,255,.7)',.3,2)))
    +LINE(path,WALLP,clamp((t-th+0.2)/1.6),'#f1e3c0',7,'18 7')
    +LBL(P,[108,30],'ХЯТАД',0,0,34,'#fff',clamp((t-tx)/0.4),'middle',800)+LBL(P,[103,47.8],'ХҮННҮ',0,0,34,GOLD,1,'middle',800)
    +LBL(P,[117.5,42.6],'ЦАГААН ХЭРЭМ',0,-14,24,'#f1e3c0',clamp((t-th-0.8)/0.4),'middle',800)
    +LINE(path,[P_CA,[111,37.5],P_DT],clamp((t-tk+0.4)/1.2),'#fff',6,'14 10')+PT(P,P_CA,10,RED,14,clamp((t-tl)/0.4))+LBL(P,P_CA,'ЧАНЪАНЬ',16,8,22,'#fff',clamp((t-tl)/0.4))
    +PT(P,P_DT,10,'#fff',14,clamp((t-tk)/0.4)),50);
  h+=HEAD(t,110,150,[['Өмнө зүгт — Хятад','lt',54,'',-0.6]]);
  h+=V.chip(114,260,'🧱 Чин Ши Хуан хэрмүүдийг холбов',(t-tc)/0.4,'#f1e3c0',40);
  h+=V.stat(110,400,(t-tz)/0.45,{meta:'ХАН УЛС ХҮННҮ РҮҮ ХӨДЛӨВ',v:'МЭӨ 200',col:RED,fs:130});
  h+=V.chip(114,680,'👑 Лю Бан — Хан улсыг үндэслэгч',(t-tl)/0.4,RED,40);
  return h;
},
c3b1(t,d,si){
  const tu=W(si,'ухрах'),tb=W(si,'байдэн'),tw=W(si,'цагаан'),te=W(si,'хөх'),tn=W(si,'хар'),ts=W(si,'зээрд');
  const cx=1270,cy=560;
  let h=HEAD(t,110,150,[['Байдэнгийн бүслэлт','lt',54,'',-0.6]]);
  h+=SVGF(`<g opacity="${clamp((t-tb+0.3)/0.5)}"><ellipse cx="${cx}" cy="${cy+30}" rx="190" ry="80" fill="#3a3326" stroke="rgba(255,255,255,.35)" stroke-width="3"/><ellipse cx="${cx}" cy="${cy+10}" rx="120" ry="48" fill="#4d4433"/>
    <path d="M${cx-40} ${cy+6}L${cx} ${cy-44}L${cx+40} ${cy+6}Z" fill="${RED}"/><line x1="${cx}" y1="${cy-44}" x2="${cx}" y2="${cy-110}" stroke="#fff" stroke-width="4"/><path d="M${cx} ${cy-110}h44l-10 14l10 14h-44z" fill="${RED}"/></g>`);
  h+=SVGF(ST(cx,cy+98,'БАЙДЭН',30,'#fff',clamp((t-tb)/0.4)));
  h+=RING(cx,cy,140,220,330,16,'#F4F4F4',(t-tw)/0.6)+RING(cx,cy,-40,40,330,16,SKY,(t-te)/0.6)+RING(cx,cy,230,310,250,16,'#15171e',(t-tn)/0.6,'rgba(255,255,255,.55)')+RING(cx,cy,50,130,250,16,CHE,(t-ts)/0.6);
  h+=SVGF(ST(cx-520,cy+12,'ЦАГААН',34,'#fff',clamp((t-tw)/0.4))+ST(cx+530,cy+12,'ХӨХ',34,SKY,clamp((t-te)/0.4))+ST(cx,cy-245,'ХАР',34,'#fff',clamp((t-tn)/0.4))+ST(cx,cy+300,'ЗЭЭРД',34,CHE,clamp((t-ts)/0.4)));
  h+=V.chip(114,260,'🏃 Модун ухрах дүр үзүүлэв',(t-tu)/0.4,GOLD,40);
  h+=V.chip(114,380,'👑 Эзэн хаан бүслэгдэв',(t-tb)/0.4,RED,40);
  h+=SRC(114,820,'СЫМА ЦЯНЬ «ТҮҮХЭН ТЭМДЭГЛЭЛ»-ЭЭС',(t-tw+0.4)/0.4,26);
  return h;
},
c3b2(t,d,si){
  const td=W(si,'долоо'),tm=W(si,'модуны'),tb=W(si,'бэлэг'),ta=W(si,'арай');
  let h=HEAD(t,110,150,[['Бүслэлтэд','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-td+0.2)/0.45,{v:'7',unit:'хоног',col:RED,fs:200});
  for(let i=0;i<7;i++)h+=`<div class="a" style="left:${114+i*86}px;top:520px;width:66px;height:66px;border-radius:16px;background:${(t-td)>i*0.22?RED:'rgba(255,255,255,.08)'};box-shadow:${(t-td)>i*0.22?`0 0 24px ${RED}88`:'none'}"></div>`;
  const k=eo(clamp((t-tb)/0.9));
  h+=V.emo(lerp(1000,1380,k),330,200,'🎁',clamp((t-tb+0.3)/0.4),{bob:0})+V.emo(1500,280,260,'👸',clamp((t-tm)/0.4),{glow:'rgba(167,123,255,.25)'});
  h+=V.chip(1000,640,'Модуны хатанд нууц бэлэг',(t-tb)/0.4,VIO,40);
  h+=V.chip(114,700,'🏃 Эзэн хаан арай гэж мултрав',(t-ta)/0.4,GREEN,42);
  return h;
},
c3b3(t,d,si){
  const tg=W(si,'гүнжээ'),tt=W(si,'торго'),tdr=W(si,'дарс'),tb=W(si,'будаа'),tj=W(si,'жаран');
  let h=HEAD(t,110,150,[['Энх тайвны гэрээ · Хан → Хүннү','lt',54,'',-0.6]]);
  h+=ROW4([['👸','Гүнж','шаньюйд хатан',VIO,tg],['🧵','Торго','жил бүр',SILK,tt],['🍶','Дарс','жил бүр',ORA,tdr],['🌾','Будаа','жил бүр',GOLD,tb]],t,250,400,300);
  h+=V.stat(110,610,(t-tj)/0.45,{meta:'ГЭРЭЭ ҮРГЭЛЖИЛСЭН',v:'60+',unit:'жил',col:GOLD,fs:150});
  return h;
},
// 4 Life on horseback
c4b0(t,d,si){
  const tm=W(si,'малаа'),th=W(si,'хүүхдүүд'),tn=W(si,'нум'),tha=W(si,'хүн',1),tg=W(si,'гэвч');
  let h=HEAD(t,110,150,[['Морин дээр өссөн ард түмэн','lt',54,'',-0.6]]);
  h+=['🐎','🐑','🐫','🐂'].map((e,i)=>V.emo(1080+i*190,170,170,e,clamp((t-tm-i*0.15)/0.4),{bob:6})).join('');
  h+=V.chip(114,260,'🐑 Хүүхэд хонь унаж харвана',(t-th)/0.4,SILK,40);
  h+=V.chip(114,380,'🏹 Нум татаж чадах эр бүр = морьт цэрэг',(t-tn)/0.4,GOLD,40);
  h+=V.chip(114,500,'👥 Хүн ам: Хан улсын нэг мужаас ч цөөн',(t-tha)/0.4,RED,40);
  h+=V.chip(114,620,'💪 Морь, сум = хүч',(t-tg)/0.4,GREEN,42);
  const kk=clamp((t-tha)/0.6),kg=eo(clamp((t-tha-0.8)/0.5));let s='';
  for(let i=0;i<40;i++){const c=i%8,r=Math.floor(i/8),on=eo(clamp(kk*2-i*0.02));s+=`<circle cx="${1270+c*62}" cy="${510+r*62}" r="${24*on}" fill="${i==0?RED:'rgba(255,80,60,.35)'}" stroke="${i==0?'#fff':'none'}" stroke-width="3"/>`;}
  s+=ST(1487,840,'ХАН УЛСЫН МУЖУУД',28,'#fff',kk)+ST(1270,466,'1 МУЖ',24,'#fff',kk);
  s+=`<circle cx="1130" cy="510" r="${20*kg}" fill="${GOLD}" stroke="#fff" stroke-width="3" style="filter:drop-shadow(0 0 16px ${GOLD})"/>`+ST(1130,570,'ХҮННҮ',28,GOLD,kg)+ST(1200,523,'≤',40,'#fff',kg);
  h+=SVGF(s);
  return h;
},
c4b1(t,d,si){
  const tj=W(si,'жан'),ta=W(si,'арав'),tt=W(si,'төв'),tto=W(si,'торгоны');
  const route=[P_CA,[103.8,36],[100,39],[95,40.5],[88,42.5],[80,41.5],P_FER,P_BAC];
  let h=MAP(SILKV,{},(P,path)=>HUNPOLY(P,.22)+CLIPY('l19c4',900,POLY(P,HANP,RED,'rgba(255,255,255,.6)',.2,1.5))
    +LINE(path,route,clamp((t-tj)/(Math.max(2.5,tt-tj)+0.6)),SILK,6,'2 14')
    +PT(P,P_CA,10,RED,14,1)+LBL(P,P_CA,'ЧАНЪАНЬ',0,38,24,'#fff',1,'middle',800)
    +PT(P,[96,41],12,GOLD,18,clamp((t-ta)/0.4))+LBL(P,[96,41],'ОЛЗЛОГДОВ',0,-26,26,GOLD,clamp((t-ta)/0.4),'middle',800)
    +PT(P,P_BAC,10,GREEN,14,clamp((t-tt)/0.4))+LBL(P,P_BAC,'ТӨВ АЗИ',0,42,26,GREEN,clamp((t-tt)/0.4),'middle',800)
    +LBL(P,[87,39.2],'ТОРГОНЫ ЗАМ',0,0,40,SILK,clamp((t-tto)/0.5),'middle',800),50);
  h+=HEAD(t,110,150,[['Хан улсын элч','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'🧭 Жан Цянь өрнө зүгт',(t-tj)/0.4,SILK,40);
  h+=V.chip(114,370,'⛓️ Хүннүд ≈10 жил олзлогдов',(t-ta)/0.4,GOLD,40);
  h+=V.chip(114,490,'🏃 Оргож Төв Азид хүрэв',(t-tt)/0.4,GREEN,40);
  h+=V.chip(114,820,'🐫 Торгоны замын эхлэл',(t-tto)/0.4,GOLD,42);
  return h;
},
// 5 Noyon uul
c5b0(t,d,si){
  const tb=W(si,'бараг'),tg=W(si,'газар'),tm=W(si,'мянга'),tk=W(si,'козловын'),tu=W(si,'улаанбаатарын'),tn=W(si,'ноён');
  let h=MAP(MNZ,MNHL(.25),(P)=>PT(P,P_UB,10,'#fff',14,clamp((t-tu)/0.4))+LBL(P,P_UB,'УЛААНБААТАР',18,30,26,'#fff',clamp((t-tu)/0.4))
    +SITE(P,P_NOY,t,(t-tn)/0.5,'НОЁН УУЛ',GOLD,-60,34),50);
  h+=HEAD(t,110,150,[['Газар доорх түүх','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'📜 Хүннүчүүд бичиг бараг үлдээгээгүй',(t-tb)/0.4,COAL,40);
  h+=V.chip(114,370,'⛏️ Түүх нь газар доор',(t-tg)/0.4,GOLD,40);
  h+=V.stat(110,500,(t-tm)/0.45,{meta:'КОЗЛОВЫН МАЛТЛАГА',v:'1924',col:GOLD,fs:140});
  h+=V.chip(114,760,'🇷🇺 Оросын судлаач П. Козлов',(t-tk)/0.4,BLU,40);
  return h;
},
c5b1(t,d,si){
  const tu=W(si,'гүний'),th=W(si,'хадгалж'),tt=W(si,'торго'),tl=W(si,'лакан'),tx=W(si,'хүний');
  let h=HEAD(t,110,150,[['Ус хадгалсан булш','lt',54,'',-0.6]]);
  h+=TOMB(1360,440,(t-0.1)/0.5,(t-tu)/1.4);
  h+=SVGF(ST(1360,760,'💧 ГҮНИЙ УС',34,'#8fd3ff',clamp((t-tu)/0.4)));
  h+=V.chip(114,250,'💧 Гүний ус орсон нь',(t-tu)/0.4,BLU,40);
  h+=V.chip(114,360,'✅ Эд зүйлсийг хадгалж үлдээв',(t-th)/0.4,GREEN,40);
  const cd=(x,at,e,l,col)=>ICARD(x,490,250,280,(t-at)/0.4,e,l,'',col,110);
  h+=cd(110,tt,'🧵','Торго',SILK)+cd(380,tl,'🥣','Лакан аяга',RED)+cd(650,tx,'🧶','Хатгамал хивс',VIO);
  return h;
},
c5b2(t,d,si){
  const tb=W(si,'бактри'),ty=W(si,'юэчжи'),tn=W(si,'ноосны'),ts=W(si,'сирийн'),tx=W(si,'хятадаас'),tg=W(si,'газрын');
  let h=MAP(WIDE,{},(P,path)=>LINE(path,[P_BAC,[80,42],[95,44.5],P_NOY],clamp((t-tb)/1.4),VIO,5)
    +LINE(path,[P_SYR,[50,35],P_BAC],clamp((t-ts)/1.2),ORA,5,'12 10')
    +LINE(path,[P_CA,[106,40],P_NOY],clamp((t-tx)/1.0),SILK,5)
    +PT(P,P_NOY,12,GOLD,18,1)+LBL(P,P_NOY,'НОЁН УУЛ',0,-24,28,GOLD,1,'middle',800)
    +PT(P,P_BAC,11,VIO,16,clamp((t-tb)/0.4))+LBL(P,P_BAC,'БАКТРИ · хатгамал',0,44,28,'#fff',clamp((t-tb)/0.4),'middle',800)
    +PT(P,P_SYR,11,ORA,16,clamp((t-ts)/0.4))+LBL(P,P_SYR,'СИРИ · будаг',0,44,28,'#fff',clamp((t-ts)/0.4),'middle',800)
    +PT(P,P_CA,11,RED,16,clamp((t-tx)/0.4))+LBL(P,P_CA,'ХЯТАД · торго',0,44,28,'#fff',clamp((t-tx)/0.4),'middle',800),50);
  h+=HEAD(t,110,150,[['Хаанаас ирсэн бэ?','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'🧵 Юэчжи нарын дархчууд · Бактри',(t-ty)/0.4,VIO,38);
  h+=V.chip(114,820,'🌍 Хятадаас Газрын дундад тэнгис хүртэл',(t-tg)/0.4,GOLD,40);
  return h;
},
c5b3(t,d,si){
  const tl=W(si,'лайк'),tsb=W(si,'сувагт');
  let h=HEAD(t+0.2,110,200,[['Ийм түүх сонирхолтой байна уу?','lt',60,'',0]]);
  h+=V.likesub(t,tl,tsb,114,460,56);
  return h;
},
// 6 Split and fall
c6b0(t,d,si){
  const tg=W(si,'гэрээгээ'),tdn=W(si,'дайн'),tsh=W(si,'ширээний'),tdo=W(si,'дөчин'),tom=W(si,'өмнөд'),tda=W(si,'дагаар');
  const sp=eo(clamp((t-tdo)/0.8));
  let h=MAP(STEP,{},(P,path)=>{const o=clamp(1-sp*4);return CLIPY('l19c6',900,POLY(P,HANP,RED,'rgba(255,255,255,.6)',.18,1.5))+PG(o,POLY(P,HUN,GOLD,'rgba(255,255,255,.8)',.36,2.5))
    +`<g transform="translate(0 ${-26*sp})" opacity="${sp}">${POLY(P,HUN_N,GOLD,'rgba(255,255,255,.85)',.4,2.5)}</g>`+`<g transform="translate(0 ${26*sp})" opacity="${sp}">${POLY(P,HUN_S,ORA,'rgba(255,255,255,.85)',.45,2.5)}</g>`
    +LBL(P,[101,48.2],'УМАРД ХҮННҮ',0,-26*sp,30,GOLD,sp,'middle',800)+LBL(P,[111.5,40.3],'ӨМНӨД ХҮННҮ',0,26*sp+8,28,ORA,clamp((t-tom)/0.4),'middle',800);},50);
  h+=HEAD(t,110,150,[['Хуваагдал','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'📜 Хан улс гэрээгээ цуцлав',(t-tg)/0.4,RED,40);
  h+=V.chip(114,360,'⚔️ Удаан дайн',(t-tdn)/0.4,RED,40);
  h+=V.chip(114,470,'👑 Хаан ширээний тэмцэл',(t-tsh)/0.4,COAL,40);
  h+=V.stat(110,580,(t-tdo)/0.45,{meta:'ХОЁР ХУВААГДАВ',v:'МЭ 48',col:GOLD,fs:120});
  h+=V.chip(114,830,'Өмнөд Хүннү → Хан улсад дагаар оров',(t-tda)/0.4,ORA,36);
  return h;
},
c6b1(t,d,si){
  const tn=W(si,'наян'),td=W(si,'доу'),tb=W(si,'бут'),tbi=W(si,'бичээс');
  let h=HEAD(t,110,150,[['Умард Хүннүгийн ялагдал','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-tn)/0.45,{meta:'ДОУ СЯНЬ + ӨМНӨД ХҮННҮ',v:'МЭ 89',col:RED,fs:150});
  h+=V.chip(114,520,'⚔️ Умард Хүннү бут ниргэгдэв',(t-tb)/0.4,RED,42);
  h+=V.chip(114,640,'🪨 Ялалтаа хадан дээр сийлүүлэв',(t-tbi)/0.4,COAL,42);
  h+=CLIFF(1180,270,(t-td)/0.5,(t-tbi+0.2)/2.2);
  h+=SVGF(ST(1430,880,'ХАДНЫ БИЧЭЭС',36,'#fff',clamp((t-tbi)/0.4)));
  return h;
},
c6b2(t,d,si){
  const tx=W(si,'хоёр'),tdg=W(si,'дундговь'),tdl=W(si,'дэлгэрхангай'),tda=W(si,'дараа'),tt=W(si,'түүхэнд');
  let h=MAP(MNZ,MNHL(.25),(P)=>PT(P,P_UB,9,'#fff',12,.8)+LBL(P,P_UB,'УЛААНБААТАР',18,30,24,'#fff',.8)
    +SITE(P,P_DEL,t,(t-tdl)/0.5,'ДЭЛГЭРХАНГАЙ УУЛ',GOLD,-60,32)+LBL(P,P_DEL,'Дундговь',0,52,26,'rgba(255,255,255,.8)',clamp((t-tdg)/0.4),'middle',700),50);
  h+=HEAD(t,110,150,[['Хоёр мянган жилийн дараа','lt',54,'',-0.6]]);
  h+=V.stat(110,250,(t-tx)/0.45,{meta:'МОНГОЛЫН ЭРДЭМТЭД ОЛОВ',v:'2016',col:GOLD,fs:140});
  h+=V.chip(114,520,'🇲🇳🇨🇳 2017: хамтран уншив',(t-tda)/0.4,BLU,40);
  h+=V.chip(114,650,'✅ Түүхэнд бичсэнтэй үг үсэггүй таарав',(t-tt)/0.4,GREEN,40);
  h+=SRC(118,750,'260 ТЭМДЭГТИЙН 220 НЬ УНШИГДАНА',(t-tt-0.5)/0.4,26);
  return h;
},
c6b3(t,d,si){
  const tb=W(si,'баруун'),ta=W(si,'алга'),ts=W(si,'сяньби');
  let h=MAP(EUAS,{},(P,path)=>PG(1-clamp((t-ts)/0.6),POLY(P,HUN_N,GOLD,'rgba(255,255,255,.7)',.3,2))
    +LINE(path,[[100,47],[85,46],[70,46],[58,47]],clamp((t-tb)/1.6),GOLD,6,'14 12')
    +PG((t-ts)/0.6,POLY(P,XB,VIO,'rgba(255,255,255,.8)',.45,2.5))
    +LBL(P,[112,48.5],'СЯНЬБИ',0,0,32,'#fff',clamp((t-ts)/0.4),'middle',800)
    +`<text x="${P([56,47])[0]}" y="${P([56,47])[1]+24}" fill="#fff" font-size="80" font-weight="800" text-anchor="middle" opacity="${clamp((t-ta)/0.4)}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:6px">?</text>`,110);
  h+=HEAD(t,110,150,[['Баруун тийш…','lt',54,'',-0.6]]);
  h+=V.chip(114,780,'🌫️ Түүхээс бараг алга болов',(t-ta)/0.4,COAL,40);
  h+=V.chip(1100,780,'Монголын талд — Сяньби',(t-ts)/0.4,VIO,40);
  return h;
},
// 7 European Huns
c7b0(t,d,si){
  const tg=W(si,'гурван'),te=W(si,'европын'),th=W(si,'хүннү'),ta=W(si,'аланчууд'),tgo=W(si,'готуудыг'),ti=W(si,'их');
  let h=MAP(EURO,{},(P,path)=>LINE(path,[[62,49.5],[52,48.8],P_VOL],clamp((t-th+0.2)/1.0),GOLD,8)
    +PT(P,P_ALA,12,ORA,16,clamp((t-ta)/0.4))+LBL(P,P_ALA,'АЛАНЧУУД',0,44,28,'#fff',clamp((t-ta)/0.4),'middle',800)
    +PT(P,P_GOT,12,BLU,16,clamp((t-tgo)/0.4))+LBL(P,P_GOT,'ГОТУУД',0,-26,28,'#fff',clamp((t-tgo)/0.4),'middle',800)
    +LINE(path,[P_VOL,[44,47.3],P_ALA],clamp((t-ta+0.3)/0.7),GOLD,6)+LINE(path,[P_VOL,[38,48.5],P_GOT],clamp((t-tgo+0.3)/0.7),GOLD,6)
    +LINE(path,[P_GOT,[27,45.5],[24,43.6]],clamp((t-ti)/0.9),BLU,5,'10 10')+LINE(path,[P_GOT,[24,48.5],[18,48]],clamp((t-ti-0.3)/0.9),BLU,5,'10 10'),50);
  h+=HEAD(t,110,150,[['300 орчим жилийн дараа','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-te)/0.45,{meta:'ЕВРОПЫН ЗҮҮН ХЯЗГААРТ',v:'≈370',unit:'он',col:GOLD,fs:130});
  h+=V.chip(114,520,'⚔️ Аланчууд, Готууд бут цохигдов',(t-ta)/0.4,ORA,36);
  h+=V.chip(114,780,'🌊 Ард түмнүүдийн их нүүдэл',(t-ti)/0.4,BLU,40);
  return h;
},
c7b1(t,d,si){
  const ta=W(si,'аттила'),td=W(si,'дөрвөн'),tz=W(si,'задарсан'),tb=W(si,'аттилагийн'),tc=W(si,'чингис'),to=W(si,'олдоогүй');
  let h=HEAD(t,110,150,[['Аттила хаан','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-td)/0.45,{meta:'АТТИЛА НАС БАРАВ',v:'453',unit:'он',col:RED,fs:150});
  h+=V.chip(114,520,'💔 Гүрэн нь удалгүй задрав',(t-tz)/0.4,RED,40);
  h+=ICARD(960,240,400,330,(t-tb)/0.4,'⚱️','Аттилагийн булш','',RED,150)+ICARD(1400,240,400,330,(t-tc)/0.4,'🏔️','Чингис хааны булш','',GOLD,150);
  h+=V.txt(1010,630,'❓ ОЛДООГҮЙ',(t-to)/0.45,{col:'#fff',fs:110});
  return h;
},
c7b2(t,d,si){
  const tx=W(si,'хоёр'),tf=W(si,'францын'),tg=W(si,'гурван'),tm=W(si,'мянга'),tma=W(si,'маргаан');
  let h=HEAD(t,110,150,[['Нэг ард түмэн үү?','lt',54,'',-0.6]]);
  h+=NODE(470,360,'🇲🇳 Монголын Хүннү',(t-tx)/0.4,GOLD,46)+NODE(1450,360,'🇪🇺 Европын Хүннү',(t-tx-0.3)/0.4,RED,46);
  h+=V.txt(890,300,'=?',(t-tf)/0.45,{col:'#fff',fs:120});
  h+=V.chip(114,480,'🇫🇷 XVIII зуун: Францын эрдэмтэн',(t-tf)/0.4,BLU,40);
  const k1=eo(clamp((t-tg)/0.6)),k2=eo(clamp((t-tm)/0.6));
  h+=SVGF(`<line x1="300" y1="640" x2="${300+1320*k1}" y2="640" stroke="${GOLD}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>`+ST(960,620,'300 ЖИЛ',48,GOLD,k1)+`<line x1="300" y1="760" x2="${300+1320*k2}" y2="760" stroke="${BLU}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>`+ST(960,740,'МЯНГА МЯНГАН КМ',48,BLU,k2));
  h+=V.chip(114,830,'🤔 Маргаан үргэлжилсээр',(t-tma)/0.4,COAL,40);
  return h;
},
c7b3(t,d,si){
  const tx=W(si,'хоёр'),tg=W(si,'гурван'),tc=W(si,'цөөн'),tm=W(si,'монголын'),ts=W(si,'цусан');
  let h=HEAD(t,110,150,[['Генетикийн судалгаа','lt',54,'',-0.6]]);
  h+=V.stat(110,240,(t-tx)/0.45,{meta:'PNAS · 2025',v:'370',unit:'хүний удмын сан',col:GOLD,fs:140});
  const hi=[57,141,212,298];
  h+=DOTG(t,130,520,37,10,22,7.5,i=>hi.includes(i)&&t>tc?GOLD:'rgba(255,255,255,.35)',tg,0.003);
  const kk=clamp((t-tm)/0.5);
  h+=V.card(1100,220,700,300,kk,`<div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:110px;line-height:1">👑</div><div class="bd" style="position:absolute;left:0;right:0;top:170px;text-align:center;font-size:40px;${V.grad(GOLD)}">Хүннүгийн дээд язгууртан</div><div class="lt" style="position:absolute;left:0;right:0;top:230px;text-align:center;font-size:30px;opacity:.85">Монгол</div>`);
  h+=SVGF(hi.map(i=>{const x=130+(i%37)*22,y=520+Math.floor(i/37)*22;return `<line x1="${x}" y1="${y}" x2="1450" y2="525" stroke="${GOLD}" stroke-width="3" opacity="${.7*clamp((t-ts)/0.5)}" stroke-dasharray="6 8"/>`}).join(''));
  h+=V.chip(1100,600,'🧬 Цусан төрлийн холбоо',(t-ts)/0.4,GOLD,40);
  h+=SRC(130,770,'Европын Хүннүгийн үеийн цөөн хэдэн хүн',(t-tc)/0.4,28);
  return h;
},
c7b4(t,d,si){
  const tdl=W(si,'дийлэнх'),to=W(si,'олон'),tc=W(si,'цөөн'),th=W(si,'холилдсоор');
  let h=HEAD(t,110,150,[['Гэхдээ','lt',54,'',-0.6]]);
  h+=DOTG(t,150,300,30,12,26,9,i=>(i%61==7&&t>tc)?GOLD:BLU,tdl-0.2,0.002);
  h+=V.chip(150,640,'🔵 Дийлэнх нь нутгийн европчууд',(t-tdl)/0.4,BLU,40);
  h+=V.chip(1000,300,'❌ Олон түмэн нүүгээгүй',(t-to)/0.4,RED,40);
  h+=V.chip(1000,420,'🟡 Цөөн язгууртны удам',(t-tc)/0.4,GOLD,40);
  h+=V.chip(1000,540,'🔀 Холилдсоор Европт хүрэв',(t-th)/0.4,GREEN,40);
  return h;
},
// 8 Who were the Xiongnu
c8b0(t,d,si){
  const th=W(si,'хэлээр'),tb=W(si,'баттай'),tg=W(si,'генетикийн'),tdn=W(si,'дорно'),to=W(si,'өрнийн'),tx=W(si,'холимог');
  let h=HEAD(t,110,150,[['Хүннү хэн байсан бэ?','lt',54,'',-0.6]]);
  h+=ICARD(110,250,520,400,(t-th)/0.4,'💬','Хэл','одоо ч баттай мэдэхгүй',COAL,160);
  h+=V.txt(520,250,'?',(t-tb)/0.45,{col:GOLD,fs:120});
  const kk=eo(clamp((t-tdn)/0.6)),k2=eo(clamp((t-to)/0.6)),km=eo(clamp((t-tx)/0.8));
  h+=SVGF(`<circle cx="${lerp(1250,1330,km)}" cy="450" r="${150*kk}" fill="${BLU}" opacity=".55" style="mix-blend-mode:screen"/><circle cx="${lerp(1550,1470,km)}" cy="450" r="${150*k2}" fill="${ORA}" opacity=".55" style="mix-blend-mode:screen"/>`+ST(1220,660,'ДОРНО',34,BLU,kk)+ST(1580,660,'ӨРНӨ',34,ORA,k2));
  h+=V.emo(1340,360,180,'🧬',clamp((t-tg)/0.4),{bob:6});
  h+=V.chip(1060,740,'Олон ард түмний холимог',(t-tx)/0.4,GOLD,40);
  return h;
},
c8b1(t,d,si){
  const tsb=W(si,'сяньби'),tn=W(si,'нирун'),tt=W(si,'түрэг'),tu=W(si,'уйгур'),tx=W(si,'хятан'),ti=W(si,'их'),tz=W(si,'хорин'),th=W(si,'хоёр');
  let h=HEAD(t,110,150,[['Тал нутгийн төрийн уламжлал','lt',54,'',-0.6]]);
  const items=[['Хүннү',GOLD,0],['Сяньби',VIO,tsb],['Нирун',BLU,tn],['Түрэг',GREEN,tt],['Уйгур',ORA,tu],['Хятан',SILK,tx],['Их Монгол',RED,ti]];
  const k=eo(clamp((t+0.3)/0.8));
  h+=`<div class="a" style="left:200px;top:372px;width:${1500*k}px;height:6px;border-radius:3px;background:rgba(255,255,255,.28)"></div>`;
  items.forEach(([l,col,at],i)=>{const cx=200+i*250;h+=NODE(cx,375,l,(t-at)/0.4,col,i==6?38:34);});
  h+=V.stat(110,520,(t-tz)/0.45,{meta:'2011 · МОНГОЛ ТӨРТ ЁСНЫ ОЙ',v:'2 220',unit:'жил',col:GOLD,fs:140});
  h+=V.chip(1000,600,'📍 Хүннү гүрнээс тоолдог',(t-tz-0.3)/0.4,GOLD,40);
  return h;
},
// 9 Conclusion
c9b0(t,d,si){
  const ta=W(si,'анхны'),tat=W(si,'аттила'),tt=W(si,'товч'),tg=W(si,'гэхдээ'),tm=W(si,'магадлал');
  let h=HEAD(t,110,150,[['Дүгнэвэл','lt',54,'',-0.6]]);
  h+=['🏹 МЭӨ 209','🐎 Нэгдсэн тал нутаг','🧱 Хан улс','🧬 Европ хүртэл?'].map((n,i)=>NODE(330+i*420,330,n,(t-[0.2,ta,ta+0.6,tat][i])/0.4,[GOLD,GREEN,RED,BLU][i],38)).join('');
  h+=V.chip(114,470,'Монголын нутагт үүссэн анхны эзэнт гүрэн',(t-ta)/0.4,GOLD,40);
  h+=V.txt(110,590,'ТОВЧ ХАРИУЛТ АЛГА',(t-tt)/0.45,{col:'#fff',fs:80});
  h+=V.txt(110,720,'ГЭХДЭЭ МАГАДЛАЛ ӨНДӨР',(t-tm)/0.45,{col:GOLD,fs:80});
  return h;
},
c9b1(t,d,si){return OUTRO19(t,si,{q:'Хоёр Хүннү нэг ард түмэн үү? 💬',tq:W(si,'чиний'),next:['Чингис хааны','булш яагаад',' олдохгүй байна вэ?']});},
});
SC.c0b3.sting=true;
SC.c3b1.mood=RED;SC.c5b1.mood=BLU;SC.c7b0.mood=GOLD;
