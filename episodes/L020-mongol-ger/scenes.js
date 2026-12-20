// L020 — Монгол гэр яагаад дугуй вэ? Хоёр цагт босдог байшингийн нууц  (16:9, engine/long/long.html — v3 kit)
const GREEN='#3BD16F',GOLD='#FFD21A',VIO='#A77BFF',ORA='#FF8A3D',COAL='#B9B9C6',SKY='#5AC8FA',ICE='#8FD3FF';
const WOOD='#E3A25F',DOORC='#E8762B',BAG='#D9472B',ROPE='#8C6B4A',ORN='#2F5FB3';
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const SRC=(x,y,txt,k,fs=23)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
const ICARD=(x,y,w,h,k,e,l,s,col,es=130)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.1+es+22}px;text-align:center;font-size:${Math.min(40,(w-40)/(l.length*.66)).toFixed(1)}px;white-space:nowrap;${V.grad(col)}">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.1+es+80}px;text-align:center;font-size:28px;white-space:nowrap;opacity:.85">${s}</div>`:''}`);
const ROW3=(items,t,y=400,w=540,h=340)=>items.map(([e,l,s,col,at],i)=>ICARD(110+i*580,y,w,h,(t-at)/0.4,e,l,s,col,130)).join('');
const SVGF=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">${inner}</svg>`;
const ST=(x,y,tx,fs,col,op=1,anc='middle',w=800)=>`<text x="${x}" y="${y}" fill="${col}" opacity="${clamp(op)}" font-size="${fs}" font-weight="${w}" text-anchor="${anc}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${tx}</text>`;
// arrow (svg markup, no animation): line + head
const AR=(x1,y1,x2,y2,col,w=6,op=1,hs=18)=>{const a=Math.atan2(y2-y1,x2-x1);
  return `<g opacity="${clamp(op)}" style="filter:drop-shadow(0 0 8px ${col})"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${x2-hs*Math.cos(a-.5)} ${y2-hs*Math.sin(a-.5)}M${x2} ${y2}L${x2-hs*Math.cos(a+.5)} ${y2-hs*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></g>`};
const pulse=(t,f=3)=>.5+.5*Math.sin(t*f);
let _gid=0;
// centred gradient text (no clipping when the word is wider than expected)
const CT=(cx,y,txt,k,o={})=>`<div class="a" style="left:${cx-800}px;top:${y}px;width:1600px;display:flex;justify-content:center;${ap(k,o.dy??30)}"><div class="${o.cls||'bd'}" style="white-space:nowrap;font-size:${o.fs||60}px;line-height:1;${o.col?V.grad(o.col,o.glow??1):V.white}">${txt}</div></div>`;

// ---------- side view of a ger: (cx,cy) = centre of the ground line, s = scale ----------
// o: k, cover, felt, frame, khana (fraction), uni (fraction), toono (raise 0..1), tk (toono visible), bagana, door, rope, smoke, hem, t
const GERSIDE=(cx,cy,s,o={})=>{
  const R=260*s,hw=150*s,hr=125*s,rt=46*s,e=R*.11,yW=cy-hw,et=e*rt/R,t=o.t??GT;
  const k=clamp(o.k??1),cov=clamp(o.cover??1),felt=clamp(o.felt??0),fr=clamp(o.frame??0),kh=clamp(o.khana??1),un=clamp(o.uni??1),
        bg=clamp(o.bagana??(fr>0?1:0)),dr=clamp(o.door??1),tk=clamp(o.tk??1),rp=clamp(o.rope??1),sm=clamp(o.smoke??0),hem=clamp(o.hem??0);
  const yT=lerp(yW+34*s,yW-hr,eo(clamp(o.toono??1))),id='gs'+(_gid++),hl=hem*30*s;
  const wallP=b=>`M${cx-R} ${yW} Q${cx} ${yW+2*e} ${cx+R} ${yW} L${cx+R} ${cy-b} Q${cx} ${cy+2*e-b} ${cx-R} ${cy-b} Z`;
  const nrm=(x1,y1,x2,y2,d)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);return [(x1+x2)/2+dy/L*d,(y1+y2)/2-dx/L*d]};
  const [qlx,qly]=nrm(cx-R,yW,cx-rt,yT,10*s),[qrx,qry]=nrm(cx+rt,yT,cx+R,yW,10*s);
  const roofP=`M${cx-R} ${yW} Q${qlx} ${qly} ${cx-rt} ${yT} Q${cx} ${yT+2*et} ${cx+rt} ${yT} Q${qrx} ${qry} ${cx+R} ${yW} Q${cx} ${yW+2*e} ${cx-R} ${yW} Z`;
  let h=`<defs><linearGradient id="${id}c" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#A39C90"/><stop offset=".3" stop-color="#F7F4EE"/><stop offset=".62" stop-color="#ECE7DD"/><stop offset="1" stop-color="#8E877C"/></linearGradient>
   <linearGradient id="${id}r" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#BDB6AA"/><stop offset=".36" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#EFEAE1"/><stop offset="1" stop-color="#A09A8F"/></linearGradient>
   <linearGradient id="${id}f" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8C7B60"/><stop offset=".35" stop-color="#D3C2A3"/><stop offset=".7" stop-color="#C4B295"/><stop offset="1" stop-color="#7E6E55"/></linearGradient>
   <clipPath id="${id}w"><path d="${wallP(0)}"/></clipPath><clipPath id="${id}k"><rect x="${cx-R-5}" y="${yW-hr-80*s}" width="${(2*R+10)*kh}" height="${hw+hr+160*s}"/></clipPath></defs>`;
  h+=`<ellipse cx="${cx}" cy="${cy+e*.7}" rx="${R*1.22}" ry="${e*1.5}" fill="rgba(0,0,0,.38)"/>`;
  const showLat=Math.max(fr,hem);
  if(showLat>0){
    let lat='';const H=hw+3*e;for(let x=cx-R-H;x<cx+R+3*e;x+=30*s)lat+=`M${x} ${cy+2*e}L${x+H} ${yW-e}M${x+H} ${cy+2*e}L${x} ${yW-e}`;
    const N=30,nU=Math.round(N*un*fr);let ub='',uf='';
    for(let i=0;i<nU;i++){const th=(i/N)*Math.PI*2+Math.PI/N,sn=Math.sin(th),cs=Math.cos(th);
      const l=`<line x1="${(cx+R*cs).toFixed(1)}" y1="${(yW+e*sn).toFixed(1)}" x2="${(cx+rt*cs).toFixed(1)}" y2="${(yT+et*sn).toFixed(1)}"/>`;if(sn<0)ub+=l;else uf+=l;}
    const bx=rt*.42,bh=cy+e*.4-yT;
    h+=`<g opacity="${fr}"><path d="M${cx-R} ${yW} Q${cx} ${yW-2*e} ${cx+R} ${yW}" fill="none" stroke="${WOOD}" stroke-width="${3*s}" opacity="${.6*kh}"/>
      <g stroke="${WOOD}" stroke-width="${3.4*s}" opacity=".55">${ub}</g>
      <g opacity="${bg}"><rect x="${cx-bx-5*s}" y="${yT}" width="${10*s}" height="${bh}" rx="${3*s}" fill="${BAG}"/><rect x="${cx+bx-5*s}" y="${yT}" width="${10*s}" height="${bh}" rx="${3*s}" fill="${BAG}"/></g></g>`;
    h+=`<g opacity="${showLat}" clip-path="url(#${id}k)"><g clip-path="url(#${id}w)"><path d="${lat}" stroke="${WOOD}" stroke-width="${3.4*s}" fill="none"/></g></g>`;
    h+=`<g opacity="${fr}"><g stroke="${WOOD}" stroke-width="${3.6*s}">${uf}</g></g><g opacity="${fr*tk}">
      <ellipse cx="${cx}" cy="${yT}" rx="${rt}" ry="${et}" fill="none" stroke="${DOORC}" stroke-width="${7*s}"/>
      <path d="M${cx-rt*.9} ${yT}Q${cx} ${yT-40*s} ${cx+rt*.9} ${yT}M${cx-rt*.5} ${yT+et*.6}Q${cx} ${yT-30*s} ${cx+rt*.5} ${yT-et*.6}" fill="none" stroke="${DOORC}" stroke-width="${4*s}"/></g>`;
  }
  if(felt>0)h+=`<g opacity="${felt}"><path d="${wallP(hl)}" fill="url(#${id}f)"/><path d="${roofP}" fill="url(#${id}f)"/></g>`;
  if(cov>0){
    let c=`<path d="${wallP(hl)}" fill="url(#${id}c)"/><path d="${roofP}" fill="url(#${id}r)"/>`;
    c+=`<path d="M${cx-R} ${yW+10*s} Q${cx} ${yW+2*e+10*s} ${cx+R} ${yW+10*s}" fill="none" stroke="${ORN}" stroke-width="${13*s}"/><path d="M${cx-R} ${yW+10*s} Q${cx} ${yW+2*e+10*s} ${cx+R} ${yW+10*s}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="${4*s}" stroke-dasharray="${4*s} ${10*s}"/>`;
    c+=`<path d="M${cx-R} ${cy-16*s-hl} Q${cx} ${cy+2*e-16*s-hl} ${cx+R} ${cy-16*s-hl}" fill="none" stroke="${BAG}" stroke-width="${8*s}" opacity=".9"/>`;
    let rpH='';for(const f of [.34,.6,.84])rpH+=`<path d="M${cx-R} ${yW+hw*f-hl*f} Q${cx} ${yW+hw*f+2*e-hl*f} ${cx+R} ${yW+hw*f-hl*f}" fill="none"/>`;
    for(const th of [.42,1.05,2.09,2.72])rpH+=`<line x1="${cx+rt*Math.cos(th)}" y1="${yT+et*Math.sin(th)}" x2="${cx+R*Math.cos(th)}" y2="${yW+e*Math.sin(th)}"/>`;
    c+=`<g stroke="${ROPE}" stroke-width="${4*s}" opacity="${rp}">${rpH}</g>`;
    c+=`<ellipse cx="${cx}" cy="${yT}" rx="${rt}" ry="${et}" fill="#3b2a1d" stroke="${DOORC}" stroke-width="${5*s}"/>`;
    h+=`<g opacity="${cov}">${c}</g>`;
  }
  // door
  const dw=.3*R,dh=.76*hw,dy=cy+e;
  h+=`<g opacity="${dr}"><rect x="${cx-dw/2-6*s}" y="${dy-dh-6*s}" width="${dw+12*s}" height="${dh+6*s}" rx="${4*s}" fill="#7a3a12"/><rect x="${cx-dw/2}" y="${dy-dh}" width="${dw}" height="${dh}" rx="${3*s}" fill="${DOORC}"/>
   <rect x="${cx-dw/2+8*s}" y="${dy-dh+8*s}" width="${dw-16*s}" height="${dh-16*s}" rx="${2*s}" fill="none" stroke="${GOLD}" stroke-width="${2.5*s}" opacity=".85"/>
   <path d="M${cx} ${dy-dh+16*s}v${dh-32*s}M${cx-dw/2+8*s} ${dy-dh/2}h${dw-16*s}" stroke="${GOLD}" stroke-width="${2*s}" opacity=".6"/></g>`;
  if(sm>0&&cov>0){const px=cx+rt*.3;h+=`<rect x="${px}" y="${yT-58*s}" width="${11*s}" height="${60*s}" rx="${2*s}" fill="#5b5b60" opacity="${cov}"/>`;
    for(let i=0;i<7;i++){const p=((t*.32+i/7)%1);h+=`<circle cx="${px+6*s+Math.sin(t*1.3+i*2)*10*s+p*46*s}" cy="${yT-62*s-p*190*s}" r="${(9+p*30)*s}" fill="rgba(225,225,232,${(1-p)*.34*sm})"/>`;}}
  return SVGF(`<g opacity="${k}">${h}</g>`);
};

// ---------- top view (plan): north up, door south ----------
// o: k, wall, uni, toono, door, stove, zones:[[a0,a1,col,alpha]], patch:[angle,alpha], belt, comp, tens, felt (white disk)
const GERTOP=(cx,cy,R,o={})=>{
  const k=clamp(o.k??1),rt=R*.19,id='gt'+(_gid++),t=o.t??GT,wl=clamp(o.wall??1),un=clamp(o.uni??1),dr=clamp(o.door??1),st=clamp(o.stove??1);
  const P=(r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
  let h=`<defs><radialGradient id="${id}fl"><stop offset="0" stop-color="#4a3522"/><stop offset="1" stop-color="#20160e"/></radialGradient>
   <radialGradient id="${id}pt"><stop offset="0" stop-color="#FFF8D8"/><stop offset=".45" stop-color="rgba(255,226,120,.85)"/><stop offset="1" stop-color="rgba(255,200,60,0)"/></radialGradient>
   <radialGradient id="${id}fe" cx=".42" cy=".38"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#ECE6DA"/><stop offset="1" stop-color="#B9B1A2"/></radialGradient></defs>`;
  h+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${id}fl)" opacity="${.95*wl}"/>`;
  for(const [a0,a1,col,al] of (o.zones||[]))if(al>0){const r0=rt*1.7,r1=R-16,[x0,y0]=P(r1,a0),[x1,y1]=P(r1,a1),[x2,y2]=P(r0,a1),[x3,y3]=P(r0,a0);
    h+=`<path d="M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z" fill="${col}" fill-opacity="${.32*al}" stroke="${col}" stroke-width="3" stroke-opacity="${.8*al}" style="filter:drop-shadow(0 0 18px ${col})"/>`;}
  if(o.patch&&o.patch[1]>0){const [px,py]=P(R*.55,o.patch[0]),rr=R*.21,op=o.patch[1];h+=`<g transform="rotate(${o.patch[0]} ${px} ${py})" opacity="${op}"><ellipse cx="${px}" cy="${py}" rx="${rr*1.9}" ry="${rr*1.5}" fill="url(#${id}pt)" opacity=".55"/><ellipse cx="${px}" cy="${py}" rx="${rr*1.15}" ry="${rr*.9}" fill="#FFF3C4" opacity=".9" style="filter:blur(6px) drop-shadow(0 0 30px #FFD21A)"/></g>`;}
  const N=36;let sp='';for(let i=0;i<Math.round(N*un);i++){const a=i/N*360,[x1,y1]=P(rt,a),[x2,y2]=P(R-12,a);sp+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;}
  h+=`<g stroke="${WOOD}" stroke-width="5" stroke-linecap="round" opacity="${o.uniOp??.9}">${sp}</g>`;
  if(o.felt)h+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${id}fe)" opacity="${clamp(o.felt)}"/><g opacity="${clamp(o.felt)*.5}" stroke="${ROPE}" stroke-width="4">${[0,60,120,180,240,300].map(a=>{const [x1,y1]=P(rt,a+30),[x2,y2]=P(R,a+30);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`}).join('')}</g>`;
  h+=`<circle cx="${cx}" cy="${cy}" r="${R-7}" fill="none" stroke="${WOOD}" stroke-width="16" opacity="${wl}"/><circle cx="${cx}" cy="${cy}" r="${R-7}" fill="none" stroke="#6b3d17" stroke-width="16" stroke-dasharray="3 10" opacity="${.7*wl}"/>`;
  // toono
  let tb='';for(let i=0;i<4;i++){const a=i*45,[x1,y1]=P(rt,a),[x2,y2]=P(rt,a+180);tb+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;}
  h+=`<g opacity="${clamp(o.toono??1)}"><circle cx="${cx}" cy="${cy}" r="${rt}" fill="rgba(255,210,26,.10)" stroke="${DOORC}" stroke-width="11"/><g stroke="${DOORC}" stroke-width="5">${tb}</g><circle cx="${cx}" cy="${cy}" r="${rt*.36}" fill="none" stroke="${DOORC}" stroke-width="5"/></g>`;
  // stove (under the toono)
  if(st>0)h+=`<g opacity="${st}"><circle cx="${cx}" cy="${cy}" r="${rt*.9}" fill="rgba(255,120,40,${.18+.08*pulse(t,4)})"/><rect x="${cx-17}" y="${cy-17}" width="34" height="34" rx="5" fill="#2a2a2e" stroke="#ff9b4a" stroke-width="3"/></g>`;
  // door (south)
  h+=`<g opacity="${dr}"><rect x="${cx-36}" y="${cy+R-24}" width="72" height="36" rx="6" fill="${DOORC}" stroke="#7a3a12" stroke-width="4"/></g>`;
  // compression arrows (into the toono) and tension arrows (wall pushed out) + belt
  if(o.comp>0){const c=clamp(o.comp),w=10*pulse(t,5);for(let i=0;i<12;i++){const a=i*30+15,[x1,y1]=P(rt+110-w,a),[x2,y2]=P(rt+28,a);h+=AR(x1,y1,x2,y2,GOLD,6,c,16);}}
  if(o.tens>0){const c=clamp(o.tens),w=10*pulse(t,5),bk=eo(clamp(o.belt||0));for(let i=0;i<12;i++){const a=i*30+15,[x1,y1]=P(R-105,a),[x2,y2]=P(lerp(R+48+w,R+2,bk),a);h+=AR(x1,y1,x2,y2,'#FF9A4D',9,c,22);}}
  if(o.belt>0)h+=`<circle cx="${cx}" cy="${cy}" r="${R+14}" fill="none" stroke="${RED}" stroke-width="10" stroke-dasharray="${(2*Math.PI*(R+14)*eo(clamp(o.belt))).toFixed(1)} 9999" transform="rotate(-90 ${cx} ${cy})" style="filter:drop-shadow(0 0 16px ${RED})"/>`;
  return SVGF(`<g opacity="${k}">${h}</g>`);
};

// ---------- khana lattice (scissor), bottom-centre anchored. th = lath angle (deg): small = open (wide, low) ----------
const LAT=(cx,by,l,m,q,th,k,o={})=>{
  const a=l*Math.cos(th*Math.PI/180),b=l*Math.sin(th*Math.PI/180),W=2*a*m,H=2*b*q,x0=cx-W/2,id='lt'+(_gid++);
  let d='';for(let c=-2*q;c<=2*m+2*q;c+=2){d+=`M${x0+a*c} ${by}L${x0+a*(c+2*q)} ${by-H}M${x0+a*c} ${by}L${x0+a*(c-2*q)} ${by-H}`;}
  let j='';if(o.joints)for(let p=0;p<=2*m;p++)for(let r=0;r<=2*q;r++)if((p+r)%2==0)j+=`<circle cx="${x0+a*p}" cy="${by-b*r}" r="${7}" fill="#5a3416" stroke="${GOLD}" stroke-width="${2.5*o.joints}" opacity="${.5+.5*o.joints}"/>`;
  let h=`<defs><clipPath id="${id}"><rect x="${x0}" y="${by-H}" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${id})"><path d="${d}" stroke="${WOOD}" stroke-width="11" stroke-linecap="round" fill="none" style="filter:drop-shadow(0 0 10px rgba(227,162,95,.35))"/></g>${j}`;
  if(o.dims){const op=clamp(o.dims);h+=AR(x0+W+46,by,x0+W+46,by-H,GOLD,5,op,14)+AR(x0+W+46,by-H,x0+W+46,by,GOLD,5,op,14)+AR(x0,by+40,x0+W,by+40,SKY,5,op,14)+AR(x0+W,by+40,x0,by+40,SKY,5,op,14);}
  return SVGF(`<g opacity="${clamp(k)}">${h}</g>`);
};

// potential-flow streamlines around a cylinder (cached)
const _FL={};
const FLOW=(cx,cy,R,cs)=>{const key=cx+'_'+cy+'_'+R;if(_FL[key])return _FL[key];
  const out=cs.map(c=>{let d='';for(let i=0;i<=80;i++){const x=-3.2*R+i*6.4*R/80;let lo=Math.max(Math.abs(c),Math.sqrt(Math.max(0,R*R-x*x)))+1e-3,hi=Math.abs(c)+4*R;
      for(let n=0;n<44;n++){const m=(lo+hi)/2,f=m*(1-R*R/(x*x+m*m))-Math.abs(c);if(f>0)hi=m;else lo=m;}const y=Math.sign(c)*(lo+hi)/2;d+=(i?'L':'M')+(cx+x).toFixed(1)+' '+(cy+y).toFixed(1);}return d;});
  return _FL[key]=out;};

// Kyrgyz flag (simplified): red field, sun with 40 rays, tunduk (toono) in the middle
const FLAGKG=(x,y,w,k)=>{const h=w*.6,cx=x+w/2,cy=y+h/2,r1=h*.2,r2=h*.36;let rays='';
  for(let i=0;i<40;i++){const a=i/40*Math.PI*2,da=Math.PI/40*.55;rays+=`<path d="M${cx+r1*Math.cos(a-da)} ${cy+r1*Math.sin(a-da)}L${cx+r2*Math.cos(a)} ${cy+r2*Math.sin(a)}L${cx+r1*Math.cos(a+da)} ${cy+r1*Math.sin(a+da)}Z"/>`;}
  const rr=r1*.78;
  return SVGF(`<g opacity="${clamp(k)}" style="filter:drop-shadow(0 18px 40px rgba(0,0,0,.5))"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#E8112D"/><g fill="#FFEF00">${rays}</g><circle cx="${cx}" cy="${cy}" r="${r1}" fill="#FFEF00"/><circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="#E8112D" stroke-width="${w*.012}"/>
   <path d="M${cx-rr} ${cy}Q${cx} ${cy-rr*1.25} ${cx+rr} ${cy}M${cx-rr*.8} ${cy+rr*.45}Q${cx} ${cy-rr*.75} ${cx+rr*.8} ${cy+rr*.45}M${cx-rr} ${cy}Q${cx} ${cy+rr*1.25} ${cx+rr} ${cy}M${cx-rr*.8} ${cy-rr*.45}Q${cx} ${cy+rr*.75} ${cx+rr*.8} ${cy-rr*.45}" fill="none" stroke="#E8112D" stroke-width="${w*.011}"/></g>`);};

// cart with a whole ger on it (Rubruck)
const CART=(cx,gy,k,t)=>{const a=clamp(k);let w='';for(const wx of [cx-250,cx+250]){w+=`<circle cx="${wx}" cy="${gy}" r="74" fill="#2a1d12" stroke="${WOOD}" stroke-width="10"/>`;for(let i=0;i<8;i++){const an=i*Math.PI/4+t*.6;w+=`<line x1="${wx}" y1="${gy}" x2="${wx+66*Math.cos(an)}" y2="${gy+66*Math.sin(an)}" stroke="${WOOD}" stroke-width="6"/>`;}w+=`<circle cx="${wx}" cy="${gy}" r="12" fill="${WOOD}"/>`;}
  return SVGF(`<g opacity="${a}"><rect x="${cx-330}" y="${gy-96}" width="660" height="30" rx="8" fill="#6b4422" stroke="${WOOD}" stroke-width="4"/><line x1="${cx-330}" y1="${gy-80}" x2="${cx-520}" y2="${gy-40}" stroke="${WOOD}" stroke-width="10" stroke-linecap="round"/>${w}</g>`)+GERSIDE(cx,gy-96,1.12,{k:a,smoke:.5,t});};

Object.assign(SC,{
// 0 Hook
c0b0(t,d,si){
  const th=W(si,'хадаас'),tx=W(si,'хоёрхон'),tm=W(si,'хэдхэн'),tc=W(si,'хасах'),tw=W(si,'дулаахан');
  let h=V.snow(t,60,clamp((t-tc+0.5)/0.8)*.8);
  h+=GERSIDE(1390,800,1.25,{k:(t+0.2)/0.6,smoke:clamp((t-tw+0.4)/0.6),t});
  h+=V.chip(114,250,'🚫 Хадаас · тоосго · цемент',(t-th)/0.4,RED,44);
  h+=V.chip(114,370,'⏱️ Хоёрхон цагт босно',(t-tx)/0.4,GOLD,44);
  h+=V.chip(114,490,'🐫 Хэдхэн тэмээнд ачна',(t-tm)/0.4,ORA,44);
  h+=V.txt(110,620,'−40°C',(t-tc)/0.45,{col:ICE,fs:150});
  h+=V.chip(114,800,'🔥 Дотор нь дулаахан',(t-tw)/0.4,ORA,44);
  return h;
},
c0b1(t,d,si){
  const tm=W(si,'монгол'),ti=W(si,'инженерийн'),x=eio(clamp((t-ti+0.6)/1.6));
  let h=GERSIDE(1280,820,lerp(1.3,1.55,eio(clamp(t/d))),{cover:1-.82*x,frame:x,felt:0,smoke:1-x,t});
  h+=HEAD(t,110,150,[['Энэ бол','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'МОНГОЛ ГЭР',(t-tm)/0.45,{col:'#fff',fs:120});
  h+=V.chip(114,420,'Олон зуун үеийн нүүдэлчид сайжруулсан',(t-W(si,'олон'))/0.4,GOLD,40);
  h+=V.txt(110,560,'ИНЖЕНЕРИЙН',(t-ti)/0.45,{col:GOLD,fs:92});
  h+=V.txt(110,670,'БҮТЭЭЛ',(t-ti-0.3)/0.45,{col:GOLD,fs:92});
  return h;
},
c0b2(t,d,si){
  const ty=W(si,'гэр'),tn=W(si,'хадаасгүй'),tx=W(si,'хоёр'),to=W(si,'өнөөдөр');
  let h=HEAD(t,110,150,[['Өнөөдрийн асуулт','lt',54,'',-0.6]]);
  h+=ROW3([['⭕','Яагаад дугуй?','',GOLD,ty],['🌬️','Яагаад нурдаггүй?','',SKY,tn],['⏱️','Яаж 2 цагт?','',ORA,tx]],t,250,540,340);
  h+=V.txt(110,690,'ГЭРИЙН НУУЦ',(t-to)/0.45,{col:GOLD,fs:120});
  return h;
},
c0b3(t,d){return STING(t,d);},
// 1 Parts
c1b0(t,d,si){
  const tk=W(si,'хана'),tu=W(si,'унь'),tt=W(si,'тооно'),tb=W(si,'багана'),td=W(si,'хаалга');
  const cx=1250,cy=830,s=1.45,R=260*s,hw=150*s,hr=125*s,yW=cy-hw,yT=yW-hr;
  let h=GERSIDE(cx,cy,s,{k:.16,cover:0,frame:1,t});
  h+=GERSIDE(cx,cy,s,{cover:0,frame:1,khana:(t-tk+0.3)/0.9,uni:(t-tu+0.2)/1.0,tk:(t-tt+0.3)/0.4,bagana:clamp((t-tb+0.2)/0.4),door:(t-td+0.2)/0.4,toono:1,t});
  const lab=(x,y,lx,ly,txt,col,k)=>SVGF(`<g opacity="${clamp(k)}"><line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}" stroke="${col}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="8" fill="${col}"/></g>`)+NODE(lx,ly,txt,k,col,34);
  h+=lab(cx-R*.75,cy-hw*.45,cx-R-140,cy-hw*.45,'ХАНА',WOOD,(t-tk+0.15)/0.4);
  h+=lab(cx-R*.55,yW-hr*.35,cx-R-120,yW-hr*.75,'УНЬ',WOOD,(t-tu+0.15)/0.4);
  h+=lab(cx+18,yT-6,cx+260,yT-70,'ТООНО',DOORC,(t-tt+0.15)/0.4);
  h+=lab(cx+46*s*.42,cy-hw*.9,cx+R+90,cy-hw*1.25,'БАГАНА',BAG,(t-tb+0.15)/0.4);
  h+=lab(cx+40,cy-hw*.35,cx+R+110,cy-hw*.2,'ХААЛГА',GOLD,(t-td+0.3)/0.4);
  h+=HEAD(t,110,150,[['Гэрийн үндсэн хэсгүүд','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'5 ХЭСЭГ',(t-W(si,'цөөхөн'))/0.45,{col:GOLD,fs:110});
  return h;
},
c1b1(t,d,si){
  const tt=W(si,'хүндэтгэлтэй'),tk=W(si,'киргиз'),tf=W(si,'далбааныхаа'),tn=W(si,'тоононы');
  let h=GERTOP(560,540,250,{k:(t+0.2)/0.5,stove:0,door:0,uniOp:.55,t});
  h+=SVGF(`<circle cx="560" cy="540" r="${250*.19+18+6*pulse(t,4)}" fill="none" stroke="${GOLD}" stroke-width="6" opacity="${clamp((t-tt)/0.5)}" style="filter:drop-shadow(0 0 14px ${GOLD})"/>`);
  h+=HEAD(t,110,150,[['Хамгийн хүндэтгэлтэй хэсэг','lt',54,'',-0.6]]);
  h+=CT(560,815,'ТООНО',(t-tt)/0.45,{col:DOORC,fs:96});
  h+=FLAGKG(1010,280,760,(t-tk)/0.5);
  h+=V.chip(1010,790,'🇰🇬 Киргизийн төрийн далбаа',(t-tf)/0.4,RED,40);
  const g=clamp((t-tn)/0.5);h+=SVGF(`<circle cx="1390" cy="508" r="${120+10*pulse(t,4)}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 10" opacity="${g}"/>`);
  return h;
},
c1b2(t,d,si){
  const tf=W(si,'эсгийгээр'),tc=W(si,'цагаан'),to=W(si,'олсоор'),tu=W(si,'утаа'),tg=W(si,'гэрэл');
  let h=GERSIDE(1320,830,1.45,{frame:1,felt:(t-tf)/0.6,cover:(t-tc)/0.6,rope:(t-to)/0.5,smoke:(t-tu)/0.5,t});
  h+=HEAD(t,110,150,[['Хүрээгээ бүрнэ','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'🪵 Модон хүрээ',(t-0.2)/0.4,WOOD,42);
  h+=V.chip(114,400,'🐑 Эсгий',(t-tf)/0.4,'#D3C2A3',42);
  h+=V.chip(114,520,'⬜ Цагаан бүрээс',(t-tc)/0.4,'#fff',42);
  h+=V.chip(114,640,'🪢 Олсоор бүснэ',(t-to)/0.4,ROPE,42);
  h+=V.chip(114,780,'💨 Тооноор утаа гарна · ☀️ гэрэл орно',(t-tu)/0.4,GOLD,38);
  if(tg)h+=SVGF(`<g opacity="${clamp((t-tg)/0.5)}">${[0,1,2].map(i=>`<line x1="${1460+i*60}" y1="${170}" x2="${1338+i*14}" y2="${425}" stroke="rgba(255,226,120,.75)" stroke-width="${8-i*2}" stroke-linecap="round" style="filter:drop-shadow(0 0 14px ${GOLD})"/>`).join('')}</g>`);
  return h;
},
c1b3(t,d,si){
  const ts=W(si,'хонины'),tw=W(si,'өвөл'),tz=W(si,'зун'),th=W(si,'хаяагаа'),tn=W(si,'нэг');
  let h=HEAD(t,110,150,[['Эсгий = хонины ноос','lt',54,'',-0.6]]);
  h+=V.emo(110,240,170,'🐑',(t-ts)/0.5,{glow:'rgba(255,255,255,.18)'});
  h+=V.card(110,470,780,420,(t-tw)/0.4,`<div class="bd" style="position:absolute;left:40px;top:34px;font-size:52px;${V.grad(ICE)}">❄️ ӨВӨЛ</div>
    ${[0,1,2].map(i=>`<div style="position:absolute;left:40px;right:40px;top:${150+i*62}px;height:46px;border-radius:14px;background:linear-gradient(90deg,#d8c9ae,#b9a685);box-shadow:inset 0 2px 0 rgba(255,255,255,.4);opacity:${clamp((t-tw-0.3-i*0.35)/0.4)}"></div>`).join('')}
    <div class="lt" style="position:absolute;left:40px;top:345px;font-size:34px;white-space:nowrap">2–3 давхар эсгий</div>`);
  h+=GERSIDE(1430,800,1.05,{hem:clamp((t-th)/0.7),k:(t-tz)/0.5,t});
  h+=V.txt(1040,230,'☀️ ЗУН',(t-tz)/0.45,{col:GOLD,fs:60});
  if(th){const g=clamp((t-th-0.3)/0.6);for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;h+=SVGF(AR(1000+p*120,758+i*16,1100+p*120,758+i*16,SKY,5,g*(1-p),14));}}
  h+=V.chip(1040,330,'Хаяагаа сөхөж сэрүүн салхи',(t-th)/0.4,SKY,38);
  h+=V.chip(1040,872,'👕 Улирал бүр өөр хувцас',(t-tn)/0.4,GOLD,36);
  return h;
},
// 2 Khana
c2b0(t,d,si){
  const tn=W(si,'нимгэн'),tj=W(si,'ширэн'),to=W(si,'тор');
  let h=HEAD(t,110,150,[['Гэрийн хамгийн ухаалаг хэсэг','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'ХАНА',(t-0.2)/0.45,{col:WOOD,fs:130});
  h+=LAT(1330,840,80,6,3,44,(t-tn+0.4)/0.5,{joints:clamp((t-tj)/0.5)});
  h+=V.chip(114,450,'🪵 Нимгэн мод солбилцоно',(t-tn)/0.4,WOOD,42);
  h+=V.chip(114,570,'🟤 Огтлолцол бүр = ширэн холбоос',(t-tj)/0.4,GOLD,40);
  h+=V.chip(114,690,'🕸️ Тор хэлбэртэй',(t-to)/0.4,SKY,40);
  return h;
},
c2b1(t,d,si){
  const tx=W(si,'хайч'),tn=W(si,'нүүхдээ'),tb=W(si,'буухдаа'),tm=W(si,'намсаж'),tsh=W(si,'шахах',1),tu=W(si,'өндөрсдөг');
  // lath angle over time: fold (82) -> open (32) -> compress (60)
  let th=48;if(t>tx)th=lerp(48,82,eio(clamp((t-tx)/1.2)));if(t>tb)th=lerp(82,32,eio(clamp((t-tb)/1.4)));if(t>tsh)th=lerp(32,60,eio(clamp((t-tsh)/1.0)));
  let h=HEAD(t,110,150,[['Хайч шиг эвхэгддэг','lt',54,'',-0.6]]);
  h+=LAT(1280,860,64,7,3,th,1,{joints:.6,dims:clamp((t-tm+0.2)/0.4)});
  h+=V.chip(114,280,'✂️ Хайч шиг',(t-tx)/0.4,GOLD,42);
  h+=V.chip(114,400,'📦 Нүүхдээ: жижиг боодол',(t-tn)/0.4,ORA,42);
  h+=V.chip(114,520,'↔️ Буухдаа: дэлгэхэд бэлэн',(t-tb)/0.4,GREEN,42);
  h+=V.chip(114,660,'Дэлгэх тусам НАМ',(t-tm)/0.4,SKY,40);
  h+=V.chip(114,780,'Шахах тусам ӨНДӨР',(t-tu)/0.4,GOLD,40);
  return h;
},
c2b2(t,d,si){
  const tn=W(si,'нэмэх'),td=W(si,'дөрөв'),tt=W(si,'таван',1),tg=W(si,'голч');
  let h=HEAD(t,110,150,[['Хана нэмэх тусам гэр томорно','lt',54,'',-0.6]]);
  const CY=510;
  const ring=(cx,r,n,col,k,lab,hi)=>{const a=clamp(k);let s='';for(let i=0;i<n;i++){const a0=i/n*360-90+2,a1=(i+1)/n*360-90-2,p=(r0,an)=>[cx+r0*Math.cos(an*Math.PI/180),CY+r0*Math.sin(an*Math.PI/180)];const [x0,y0]=p(r,a0),[x1,y1]=p(r,a1);
      s+=`<path d="M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="${col}" stroke-width="${hi?16:12}" stroke-linecap="round" style="filter:drop-shadow(0 0 ${hi?20:8}px ${col})"/>`;}
    return SVGF(`<g opacity="${a}"><circle cx="${cx}" cy="${CY}" r="${r}" fill="rgba(255,255,255,.04)"/>${s}${ST(cx,CY-14,n,72,'#fff',1)}</g>`)+CT(cx,CY+r+34,lab,(k-0.2),{col:hi?GOLD:'#ffffff',fs:40,cls:hi?'bd':'lt',glow:0});};
  const hi=t>tt-0.1;
  h+=ring(420,150,4,COAL,(t-tn+0.2)/0.5,'дөрвөн хана',0)+ring(900,190,5,hi?GOLD:COAL,(t-tn+0.6)/0.5,'таван хана',hi)+ring(1450,230,6,COAL,(t-tn+1)/0.5,'зургаан хана',0);
  h+=V.chip(114,860,'🏠 Ихэвчлэн 4–5 ханатай',(t-td)/0.4,GOLD,40);
  if(tg){const g=clamp((t-tg)/0.6);h+=SVGF(AR(722,CY+40,1078,CY+40,GOLD,6,g,18)+AR(1078,CY+40,722,CY+40,GOLD,6,g,18))+V.chip(1060,860,'Таван хана ≈ 6 м голч',(t-tg)/0.4,GOLD,40);}
  return h;
},
// 3 Why round
c3b0(t,d,si){
  const tn=W(si,'нэгдүгээрт'),tz=W(si,'зургаан'),ta=W(si,'арван'),ti=W(si,'ижил'),tx=W(si,'хорин');
  const S=55,cR=3*S,sq=Math.sqrt(Math.PI*9)*S,ccx=1080,scx=1560,cy=560;
  const kc=eo(clamp((t-tz)/1.6)),ks=eo(clamp((t-ti)/1.8)),Cc=2*Math.PI*cR,Cs=4*sq;
  let h=HEAD(t,110,150,[['Яагаад дугуй вэ?','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'1. ДУЛААН',(t-tn)/0.45,{col:ORA,fs:96});
  h+=SVGF(`<g opacity="${clamp((t-tz+0.6)/0.5)}"><circle cx="${ccx}" cy="${cy}" r="${cR}" fill="rgba(59,209,111,.08)" stroke="rgba(255,255,255,.12)" stroke-width="12"/>
    <circle cx="${ccx}" cy="${cy}" r="${cR}" fill="none" stroke="${GREEN}" stroke-width="12" stroke-dasharray="${(Cc*kc).toFixed(1)} 9999" transform="rotate(-90 ${ccx} ${cy})" stroke-linecap="round" style="filter:drop-shadow(0 0 14px ${GREEN})"/>
    <line x1="${ccx-cR}" y1="${cy}" x2="${ccx+cR}" y2="${cy}" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-dasharray="8 8"/>${ST(ccx,cy-14,'6 м',34,'#fff',1)}</g>
    <g opacity="${clamp((t-ti+0.4)/0.5)}"><rect x="${scx-sq/2}" y="${cy-sq/2}" width="${sq}" height="${sq}" fill="rgba(255,31,31,.07)" stroke="rgba(255,255,255,.12)" stroke-width="12"/>
    <path d="M${scx-sq/2} ${cy-sq/2}h${sq}v${sq}h${-sq}Z" fill="none" stroke="${RED}" stroke-width="12" stroke-dasharray="${(Cs*ks).toFixed(1)} 9999" stroke-linejoin="round" style="filter:drop-shadow(0 0 14px ${RED})"/>${ST(scx,cy+12,'≈28 м²',34,'rgba(255,255,255,.8)',1)}</g>`);
  h+=CT(ccx,cy+cR+40,'18.85 м',(t-ta)/0.45,{col:GREEN,fs:64});
  h+=CT(scx,cy+cR+40,'21.27 м',(t-tx)/0.45,{col:RED,fs:64});
  h+=V.chip(114,420,'⭕ 6 м голчтой гэр',(t-tz)/0.4,GREEN,40);
  h+=V.chip(114,540,'Хана < 19 м',(t-ta)/0.4,GREEN,40);
  h+=V.chip(114,680,'⬛ Ижил талбайтай дөрвөлжин',(t-ti)/0.4,RED,40);
  h+=V.chip(114,800,'Хана > 21 м',(t-tx)/0.4,RED,40);
  return h;
},
c3b1(t,d,si){
  const tg=W(si,'гадаргуу'),th=W(si,'хамгийн');
  let h=HEAD(t,110,150,[['Хана бага = дулаан алдагдал бага','lt',54,'',-0.6]]);
  h+=V.bars(t,110,250,1700,[['⭕ Дугуй',18.85,k=>(18.85*k).toFixed(2)+' м',GREEN,0.2],['⬛ Дөрвөлжин',21.27,k=>(21.27*k).toFixed(2)+' м',RED,0.6]],21.27,{lw:380,vw:260});
  h+=V.chip(114,550,'🔥 Ханын талбай ≈11% бага',(t-tg)/0.4,ORA,42);
  h+=V.txt(110,690,'ДУГУЙ = ХАМГИЙН',(t-th)/0.45,{col:GREEN,fs:88});
  h+=V.txt(110,800,'БОГИНО ХҮРЭЭ',(t-th-0.25)/0.45,{col:GREEN,fs:88});
  // same area: circle vs square overlaid
  const ox=1450,oy=712,S=52,cr=3*S,sq=Math.sqrt(Math.PI*9)*S,g=clamp((t-th+0.3)/0.5);
  h+=SVGF(`<g opacity="${g}"><rect x="${ox-sq/2}" y="${oy-sq/2}" width="${sq}" height="${sq}" fill="rgba(255,31,31,.10)" stroke="${RED}" stroke-width="7" style="filter:drop-shadow(0 0 10px ${RED})"/>
    <circle cx="${ox}" cy="${oy}" r="${cr}" fill="rgba(59,209,111,.12)" stroke="${GREEN}" stroke-width="7" style="filter:drop-shadow(0 0 10px ${GREEN})"/>${ST(ox,oy+12,'28 м²',34,'#fff',1)}</g>`);
  h+=SRC(ox-115,oy+cr+28,'ижил талбай',g,24);
  return h;
},
c3b2(t,d,si){
  const tp=W(si,'дөрвөлжин'),tk=W(si,'харин'),tb=W(si,'бөмбөгөр'),tv=W(si,'хаврын');
  const sx=560,sy=600,sh=125,ccx=1390,ccy=600,R=125;
  let h=HEAD(t,110,150,[['2. Салхи','bd',84,`color:${SKY}`,0]]);
  const ks=clamp((t-tp+0.3)/0.5),kc=clamp((t-tk+0.3)/0.5),off=(-t*140).toFixed(0);
  // square: lines slam into the face, break up behind
  let sl='';[-170,-110,-55,0,55,110,170].forEach(c=>{const yy=sy+c,ad=Math.abs(c);
    if(ad>sh+20){sl+=`<path d="M${sx-420} ${yy}C${sx-200} ${yy} ${sx-160} ${yy+Math.sign(c)*30} ${sx} ${yy+Math.sign(c)*30}S${sx+260} ${yy} ${sx+380} ${yy}"/>`;}
    else{const ex=sx-sh-18;sl+=`<path d="M${sx-420} ${yy}L${ex-40} ${yy}Q${ex} ${yy} ${ex} ${yy+Math.sign(c||1)*(sh-ad+30)*.9}"/>`;}});
  let sw='';for(let i=0;i<3;i++){const r=26+i*10,cx2=sx+sh+70+i*70,cy2=sy+(i%2?-50:50),a=t*200*(i%2?-1:1);sw+=`<circle cx="${cx2}" cy="${cy2}" r="${r}" fill="none" stroke="${SKY}" stroke-width="4" stroke-dasharray="${r*2} ${r*1.2}" transform="rotate(${a} ${cx2} ${cy2})" opacity=".7"/>`;}
  h+=SVGF(`<g opacity="${ks}"><rect x="${sx-sh}" y="${sy-sh}" width="${2*sh}" height="${2*sh}" rx="6" fill="rgba(255,255,255,.07)" stroke="#fff" stroke-width="4"/><rect x="${sx-sh-8}" y="${sy-sh}" width="10" height="${2*sh}" fill="${RED}" opacity="${.5+.4*pulse(t,6)}" style="filter:drop-shadow(0 0 16px ${RED})"/>
    <g fill="none" stroke="${SKY}" stroke-width="4" stroke-linecap="round" stroke-dasharray="26 18" stroke-dashoffset="${off}" opacity=".85">${sl}</g>${sw}</g>`);
  const fl=FLOW(ccx,ccy,R,[-170,-120,-75,-30,30,75,120,170]);
  h+=SVGF(`<g opacity="${kc}"><circle cx="${ccx}" cy="${ccy}" r="${R}" fill="rgba(255,255,255,.07)" stroke="#fff" stroke-width="4"/><g fill="none" stroke="${SKY}" stroke-width="4" stroke-linecap="round" stroke-dasharray="26 18" stroke-dashoffset="${off}" opacity=".9">${fl.map(p=>`<path d="${p}"/>`).join('')}</g></g>`);
  h+=CT(sx,sy+sh+130,'ТҮЛХЭНЭ',(t-tp-0.6)/0.45,{col:RED,fs:60});
  h+=CT(ccx,ccy+R+130,'ТОЙРНО',(t-tk-0.4)/0.45,{col:GREEN,fs:60});
  h+=V.chip(1110,168,'⛰️ Бөмбөгөр дээвэр: салхи дээгүүр',(t-tb)/0.4,SKY,34);
  h+=V.chip(1110,258,'🌬️ Хаврын ширүүн салхи',(t-tv)/0.4,GOLD,34);
  return h;
},
c3b3(t,d,si){
  const tz=W(si,'зуух'),tj=W(si,'жигд'),tc=W(si,'хүйтэн'),tb=W(si,'булан',1);
  const id='ht';
  let h=HEAD(t,110,150,[['3. Гал','bd',84,`color:${ORA}`,0]]);
  const ks=clamp((t-tc+0.6)/0.5),kc=clamp((t-tz)/0.5),sx=620,sy=580,a=170,ccx=1360,ccy=580,R=190;
  h+=SVGF(`<defs><radialGradient id="${id}w"><stop offset="0" stop-color="rgba(255,150,60,.95)"/><stop offset=".55" stop-color="rgba(255,110,40,.55)"/><stop offset="1" stop-color="rgba(255,90,30,.22)"/></radialGradient>
     <radialGradient id="${id}s" cx=".5" cy=".5" r=".72"><stop offset="0" stop-color="rgba(255,150,60,.95)"/><stop offset=".5" stop-color="rgba(255,110,40,.45)"/><stop offset=".72" stop-color="rgba(90,160,255,.25)"/><stop offset="1" stop-color="rgba(90,170,255,.75)"/></radialGradient></defs>
    <g opacity="${ks}"><rect x="${sx-a}" y="${sy-a}" width="${2*a}" height="${2*a}" rx="8" fill="url(#${id}s)" stroke="#fff" stroke-width="4"/></g>
    <g opacity="${kc}"><circle cx="${ccx}" cy="${ccy}" r="${R}" fill="url(#${id}w)" stroke="#fff" stroke-width="4"/></g>`);
  h+=V.emo(sx-40,sy-40,80,'🔥',ks,{bob:0})+V.emo(ccx-45,ccy-45,90,'🔥',kc,{bob:0});
  for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]])h+=V.emo(sx+dx*(a-46)-26,sy+dy*(a-46)-26,52,'❄️',(t-tb)/0.4,{bob:0});
  h+=CT(ccx,ccy+R+36,'ЖИГД ДУЛААН',(t-tj)/0.45,{col:ORA,fs:54});
  h+=CT(sx,sy+a+36,'БУЛАН = ХҮЙТЭН',(t-tc)/0.45,{col:ICE,fs:54});
  h+=V.chip(1010,230,'✅ Гэрт булан гэж байхгүй',(t-tb)/0.4,GREEN,38);
  return h;
},
// 4 Two rings
c4b0(t,d,si){
  const tu=W(si,'уламжлалт'),tb=W(si,'бүгдийг'),tq=W(si,'тэгвэл'),tn=W(si,'нууц');
  let h=HEAD(t,110,150,[['Хадаас байхгүй бол','lt',54,'',-0.6]]);
  h+=V.chip(114,260,'🔩 Төмөр хадаас хэрэглэдэггүй',(t-tu)/0.4,RED,42);
  h+=V.chip(114,380,'🪢 Уяж, ширэн холбоосоор бэхэлнэ',(t-tb)/0.4,ROPE,42);
  h+=V.txt(110,520,'ДЭЭВЭР ЯАГААД',(t-tq)/0.45,{col:'#fff',fs:80});
  h+=V.txt(110,620,'НУРДАГГҮЙ ВЭ?',(t-tq-0.3)/0.45,{col:'#fff',fs:80});
  const cx=1420,cy=540,R=270,g=clamp((t-tn)/0.6),pu=pulse(t,4);
  h+=GERTOP(cx,cy,R,{k:(t+0.2)/0.5,stove:0,door:.6,uniOp:.6,t});
  h+=SVGF(`<g opacity="${g}"><circle cx="${cx}" cy="${cy}" r="${R*.19+16+4*pu}" fill="none" stroke="${GOLD}" stroke-width="9" style="filter:drop-shadow(0 0 18px ${GOLD})"/><circle cx="${cx}" cy="${cy}" r="${R+16+4*pu}" fill="none" stroke="${RED}" stroke-width="11" style="filter:drop-shadow(0 0 20px ${RED})"/>
    ${ST(cx+R*.19+30,cy-R*.19-24,'1',44,GOLD,1,'start')}${ST(cx+R*.72,cy-R*.72-6,'2',44,RED,1,'start')}</g>`);
  h+=V.txt(110,780,'НУУЦ: 2 ЦАГИРАГ',(t-tn)/0.45,{col:GOLD,fs:84});
  return h;
},
c4b1(t,d,si){
  const td=W(si,'дээд'),to=W(si,'олон'),tsh=W(si,'шахна'),tx=W(si,'хэлбэрт');
  let h=GERTOP(1330,560,320,{uni:clamp((t-to+0.3)/1.2),stove:0,door:.6,comp:(t-tsh)/0.5,t});
  h+=HEAD(t,110,150,[['Дээд цагираг','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'ТООНО',(t-td)/0.45,{col:DOORC,fs:130});
  h+=V.chip(114,440,'🪵 Олон арван унь → тоононд',(t-to)/0.4,WOOD,42);
  h+=V.txt(110,580,'ШАХАЛТ',(t-tsh)/0.45,{col:GOLD,fs:110});
  h+=V.chip(114,780,'Тооно шахалтыг даана',(t-tx)/0.4,GOLD,40);
  return h;
},
c4b2(t,d,si){
  const tg=W(si,'гадагш'),tb=W(si,'бүслүүр'),tt=W(si,'таталтыг');
  let h=GERTOP(1330,560,290,{stove:0,door:.6,uniOp:.45,tens:(t-tg)/0.5,belt:(t-tb)/0.9,t});
  h+=HEAD(t,110,150,[['Доод цагираг','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'Уний үзүүр ханыг гадагш түлхэнэ',(t-tg)/0.4,ORA,40);
  h+=V.txt(110,380,'БҮСЛҮҮР',(t-tb)/0.45,{col:RED,fs:120});
  h+=V.chip(114,560,'🪢 Ханын оройгоор олс ороож чангална',(t-tb-0.4)/0.4,ROPE,38);
  h+=V.txt(110,690,'ТАТАЛТ',(t-tt)/0.45,{col:RED,fs:110});
  return h;
},
c4b3(t,d,si){
  const tsh=W(si,'шахалт'),tt=W(si,'таталт'),te=W(si,'тэнцвэржүүлдэг'),tb=W(si,'бөмбөгөр');
  let h=GERTOP(1350,560,280,{stove:0,door:.6,uniOp:.5,comp:(t-tsh)/0.5,belt:1,tens:clamp((t-tt)/0.5),t});
  h+=HEAD(t,110,150,[['Хоёр хүч','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'ШАХАЛТ',(t-tsh)/0.45,{col:GOLD,fs:96});
  h+=V.txt(110,360,'+ ТАТАЛТ',(t-tt)/0.45,{col:RED,fs:96});
  h+=V.txt(110,480,'= ТЭНЦВЭР',(t-te)/0.45,{col:GREEN,fs:110});
  h+=V.chip(114,700,'🏟️ Том бөмбөгөр барилгууд ч ийм зарчмаар',(t-tb)/0.4,SKY,36);
  return h;
},
// 5 Two hours
c5b0(t,d,si){
  const tc=[W(si,'хаалгаа'),W(si,'ханаа'),W(si,'багана'),W(si,'унийг'),W(si,'эсгий')],to=W(si,'олсоор');
  const bg=(t-tc[2]+0.2)/0.5;
  let h=GERSIDE(1340,840,1.4,{frame:1,door:(t-tc[0])/0.5,khana:(t-tc[1]+0.1)/1.4,bagana:bg,tk:bg,toono:(t-tc[2])/1.4,uni:(t-tc[3])/2.6,felt:(t-tc[4])/0.7,cover:(t-tc[4]-0.6)/0.7,rope:(t-to)/0.5,smoke:(t-to-0.6)/0.6,t});
  h+=HEAD(t,110,150,[['Гэр барих дараалал','lt',54,'',-0.6]]);
  const steps=['🚪 Хаалга','🕸️ Хана','🪵 Багана + тооно','📍 Унь','🐑 Эсгий, бүрээс, олс'];
  let cur=-1;tc.forEach((x,i)=>{if(t>=x-0.1)cur=i});
  steps.forEach((s,i)=>{const on=i==cur;h+=`<div class="a" style="left:114px;top:${250+i*124}px;${ap((t-tc[i]+0.2)/0.4)}"><div class="lg pg" style="position:relative;font-size:${on?44:38}px;font-weight:${on?800:600};gap:18px;padding:18px 34px;${on?`box-shadow:0 0 40px ${GOLD}66,inset 0 0 0 2px ${GOLD}`:'opacity:.75'}"><b style="color:${GOLD}">${i+1}</b>${s}</div></div>`;});
  return h;
},
c5b1(t,d,si){
  const tn=W(si,'нэг'),tb=W(si,'буулгах'),tt=W(si,'тэмээ'),tm=W(si,'ачааны');
  let h=HEAD(t,110,150,[['Туршлагатай айл','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-tn)/0.45,{meta:'ГЭР БАРИХ ХУГАЦАА',v:'1–2',unit:'цаг',col:GOLD,fs:200});
  h+=V.emo(1350,200,260,'⏱️',(t-tn)/0.5,{glow:'rgba(255,210,26,.2)'});
  h+=V.chip(114,560,'⚡ Буулгах нь бүр ч хурдан',(t-tb)/0.4,GREEN,42);
  h+=[0,1,2].map(i=>V.emo(110+i*190,680,170,'🐫',(t-tt-i*0.15)/0.4,{bob:6})).join('');
  h+=V.txt(720,730,'эсвэл',(t-tm)/0.45,{col:'#fff',fs:48,cls:'lt'});
  h+=V.emo(930,650,220,'🚚',(t-tm)/0.4,{bob:0});
  return h;
},
c5b2(t,d,si){
  const ta=W(si,'xiii'),tg=W(si,'гийом'),tx=W(si,'хорин'),tu=W(si,'үхэр'),tz=W(si,'зургаа');
  let h=HEAD(t,110,150,[['XIII зуун · Гийом Рубрук','lt',54,'',-0.6]]);
  h+=CART(1380,800,(t-ta)/0.6,t);
  h+=V.txt(110,240,'22 ҮХЭР',(t-tx)/0.45,{col:GOLD,fs:120});
  let ox='';for(let r=0;r<2;r++)for(let c=0;c<11;c++){const i=r*11+c;ox+=V.emo(120+c*68+r*30,440+r*92,72,'🐂',(t-tu-i*0.04)/0.3,{bob:0});}h+=ox;
  h+=SRC(114,650,'Рубрук: «нэг гэрийг 22 үхэр татаж байв»',(t-tu)/0.4,26);
  const g=clamp((t-tz)/0.5);h+=SVGF(AR(1130,910,1630,910,GOLD,6,g,18)+AR(1630,910,1130,910,GOLD,6,g,18));
  h+=V.chip(114,780,'📏 Дугуйн хооронд ≈ 6 м',(t-tz)/0.4,GOLD,42);
  h+=SRC(114,880,'Гийом Рубрук · Аяллын тэмдэглэл · 1253–1255',(t-tg)/0.4,24);
  return h;
},
c5b3(t,d,si){
  const tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  let h=HEAD(t+0.2,110,200,[['Гэрийн нууц сонирхолтой байна уу?','lt',60,'',0]]);
  h+=V.likesub(t,tl,tsb,114,460,56);
  h+=GERSIDE(1480,860,.95,{k:(t+0.2)/0.5,smoke:1,t});
  return h;
},
// 6 Sun clock
c6b0(t,d,si){
  const tu=W(si,'урагшаа'),tc=W(si,'хүйтэн'),tn=W(si,'тиймээс'),ts=W(si,'нар',1);
  const cx=1400,cy=550,R=190;
  let h=GERTOP(cx,cy,R,{felt:1,stove:0,uni:1,t});
  h+=SVGF(`${ST(cx,cy-R-24,'Х',44,'#fff',.85)}${ST(cx-R-44,cy+15,'Б',44,'#fff',.85)}${ST(cx+R+44,cy+15,'З',44,'#fff',.85)}${ST(cx,cy+R+62,'Ө',44,'#fff',.85)}`);
  const w=clamp((t-tc)/0.5),p=(t*.8)%1;let wa='';
  for(let i=0;i<3;i++){const x1=950+i*120+p*34,y1=190+p*34;wa+=AR(x1,y1,x1+120,y1+120,ICE,8,w*(1-p*.6),20);}
  h+=SVGF(wa);
  h+=V.emo(cx-150,cy+R+40,110,'☀️',(t-ts)/0.5,{glow:'rgba(255,210,26,.3)'});
  const gd=clamp((t-ts)/0.5);h+=SVGF(`<rect x="${cx-44}" y="${cy+R-30}" width="88" height="48" rx="8" fill="none" stroke="${GOLD}" stroke-width="6" opacity="${gd*(.6+.4*pulse(t,5))}" style="filter:drop-shadow(0 0 14px ${GOLD})"/>`);
  h+=HEAD(t,110,150,[['Гэрийн хаалга','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'УРАГШАА',(t-tu)/0.45,{col:GOLD,fs:110});
  h+=V.chip(114,430,'🌬️ Хүйтэн салхи: хойд, баруун хойноос',(t-tc)/0.4,ICE,38);
  h+=V.chip(114,560,'🛡️ Ар тал салхи угтана',(t-tn)/0.4,SKY,40);
  h+=V.chip(114,680,'☀️ Хаалга нар луу',(t-ts)/0.4,GOLD,40);
  return h;
},
c6b1(t,d,si){
  const tg=W(si,'тооноор'),tm=W(si,'өглөө'),tu=W(si,'үд'),te=W(si,'орой'),tw=W(si,'өдөржин');
  let ang=180,po=1;if(t>tu-0.3)ang=lerp(180,270,eio(clamp((t-tu+0.3)/0.9)));if(t>te-0.3)ang=lerp(270,360,eio(clamp((t-te+0.3)/0.9)));
  if(t>tw){const v=t-tw;if(v<0.35)po=1-v/0.35;else{const u=((v-0.35)*0.3)%1;ang=180+180*u;po=clamp(Math.min(5*u,5*(1-u)));}}
  const cx=1320,cy=520,R=260,kg=clamp((t-tg)/0.5);
  let h=GERTOP(cx,cy,R,{stove:1,uni:1,uniOp:.5,patch:[ang,kg*po],t});
  h+=SVGF(`${ST(cx,cy-R*.84,'Х',36,'rgba(255,255,255,.8)',kg)}${ST(cx-R*.84,cy+13,'Б',36,'rgba(255,255,255,.8)',kg)}${ST(cx+R*.84,cy+13,'З',36,'rgba(255,255,255,.8)',kg)}`);
  const sa=(ang+180)*Math.PI/180;h+=V.emo(cx+(R+80)*Math.cos(sa)-50,cy+(R+80)*Math.sin(sa)-50,100,'☀️',kg*po,{bob:0});
  h+=HEAD(t,110,150,[['Гэр дотор нар аялна','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'🌅 Өглөө → баруун тал',(t-tm)/0.4,GOLD,40);
  h+=V.chip(114,400,'🌞 Үд → хоймор',(t-tu)/0.4,ORA,40);
  h+=V.chip(114,520,'🌇 Орой → зүүн тал',(t-te)/0.4,RED,40);
  h+=V.chip(114,680,'🔄 Өдөржин тойрон нүүнэ',(t-tw)/0.4,SKY,40);
  return h;
},
c6b2(t,d,si){
  const tm=W(si,'малчид'),to=W(si,'өөрөөр');
  const u=(t*0.14)%1,ang=180+180*u,cx=1400,cy=530,R=260;
  let h=GERTOP(cx,cy,R,{stove:1,uni:1,uniOp:.5,patch:[ang,clamp(Math.min(6*u,6*(1-u)))],t});
  [['🌅',180],['🌞',270],['🌇',360]].forEach(([e,a],i)=>{const r=(a)*Math.PI/180;h+=V.emo(cx+(R+56)*Math.cos(r)-36,cy+(R+56)*Math.sin(r)-36,72,e,(t-tm-i*0.2)/0.4,{bob:0});});
  h+=HEAD(t,110,150,[['Малчид цагийг мэддэг байсан','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'☀️ Гэрэл хаана тусна → тэр цаг',(t-tm)/0.4,GOLD,40);
  h+=V.txt(110,450,'ГЭР =',(t-to)/0.45,{col:'#fff',fs:110});
  h+=V.txt(110,580,'НАРНЫ ЦАГ',(t-to-0.3)/0.45,{col:GOLD,fs:110});
  h+=SRC(114,760,'Уламжлалт тайлбар · цаг ойролцоогоор',(t-to)/0.4,24);
  return h;
},
// 7 Inside the ger
c7b0(t,d,si){
  const th=W(si,'хоймор'),tx=W(si,'хүндэт'),ta=W(si,'ахмад');
  const cx=1300,cy=530,R=310;
  let h=GERTOP(cx,cy,R,{uni:1,uniOp:.35,zones:[[-140,-40,GOLD,clamp((t-th)/0.5)]],t});
  h+=SVGF(ST(cx,cy-R*.62,'ХОЙМОР',46,GOLD,clamp((t-th)/0.5)))+V.emo(cx-55,cy-R*.62+16,110,'👴',(t-ta)/0.5,{bob:0});
  h+=SVGF(ST(cx,cy+R+52,'ХААЛГА · урд',34,'#fff',.8));
  h+=HEAD(t,110,150,[['Бүх зүйл өөрийн байртай','lt',54,'',-0.6]]);
  h+=V.txt(110,240,'ХОЙМОР',(t-th)/0.45,{col:GOLD,fs:120});
  h+=V.chip(114,430,'🚪 Хаалганы яг эсрэг, хойд тал',(t-th)/0.4,GOLD,40);
  h+=V.chip(114,550,'🙇 Хүндэт газар',(t-tx)/0.4,ORA,40);
  h+=V.chip(114,670,'👴 Ахмад настан, хүндэт зочин',(t-ta)/0.4,SKY,40);
  return h;
},
c7b1(t,d,si){
  const tb=W(si,'баруун'),te=W(si,'эмээл'),tz=W(si,'зүүн'),tt=W(si,'тогоо');
  const cx=1300,cy=530,R=310;
  let h=GERTOP(cx,cy,R,{uni:1,uniOp:.35,zones:[[-140,-40,GOLD,.35],[110,220,SKY,clamp((t-tb)/0.5)],[-40,70,ORA,clamp((t-tz)/0.5)]],t});
  h+=SVGF(ST(cx-R*.6,cy+R*.22,'ЭРЭГТЭЙ',34,SKY,clamp((t-tb)/0.5))+ST(cx+R*.6,cy+R*.22,'ЭМЭГТЭЙ',34,ORA,clamp((t-tz)/0.5)));
  h+=V.emo(cx-R*.6-95,cy-70,90,'🏹',(t-te)/0.4,{bob:0})+V.emo(cx-R*.6+5,cy-70,90,'🐎',(t-te-0.2)/0.4,{bob:0});
  h+=V.emo(cx+R*.6-95,cy-70,90,'🍲',(t-tt)/0.4,{bob:0})+V.emo(cx+R*.6+5,cy-70,90,'🥛',(t-tt-0.2)/0.4,{bob:0});
  h+=SVGF(ST(cx-R-50,cy+14,'Б',40,'#fff',.75)+ST(cx+R+50,cy+14,'З',40,'#fff',.75));
  h+=HEAD(t,110,150,[['Хоёр тал','lt',54,'',-0.6]]);
  h+=V.txt(110,240,'БАРУУН',(t-tb)/0.45,{col:SKY,fs:96});
  h+=V.chip(114,370,'🏹 Эрэгтэй тал: эмээл, хазаар',(t-te)/0.4,SKY,38);
  h+=V.txt(110,520,'ЗҮҮН',(t-tz)/0.45,{col:ORA,fs:96});
  h+=V.chip(114,650,'🍲 Эмэгтэй тал: тогоо шанага',(t-tt)/0.4,ORA,38);
  return h;
},
c7b2(t,d,si){
  const tb=W(si,'босго'),tn=W(si,'нар'),tc=W(si,'хүүхдүүд');
  const cx=1300,cy=530,R=300;
  let h=GERTOP(cx,cy,R,{uni:1,uniOp:.35,t});
  const g=clamp((t-tn)/0.5),a0=(t*60)%360;
  h+=SVGF(`<g opacity="${g}" transform="rotate(${a0} ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="${R*.7}" fill="none" stroke="${GOLD}" stroke-width="8" stroke-dasharray="${R*.7*1.6} ${R*.7*.5}" style="filter:drop-shadow(0 0 12px ${GOLD})"/></g>`);
  for(let i=0;i<4;i++){const a=(a0+i*90+40)*Math.PI/180,x=cx+R*.7*Math.cos(a),y=cy+R*.7*Math.sin(a),dx=-Math.sin(a),dy=Math.cos(a);h+=SVGF(AR(x-dx*20,y-dy*20,x+dx*20,y+dy*20,GOLD,8,g,22));}
  const gb=clamp((t-tb)/0.5);h+=SVGF(`<rect x="${cx-52}" y="${cy+R-34}" width="104" height="56" rx="8" fill="none" stroke="${RED}" stroke-width="6" opacity="${gb*(.6+.4*pulse(t,6))}" style="filter:drop-shadow(0 0 14px ${RED})"/>`);
  h+=HEAD(t,110,150,[['Гэрийн ёс','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'🚫 Босго гишгэхгүй',(t-tb)/0.4,RED,42);
  h+=V.chip(114,400,'🔄 Нар зөв хөдөлнө',(t-tn)/0.4,GOLD,42);
  h+=V.chip(114,560,'👀 Хүүхдүүд харж сурна',(t-tc)/0.4,SKY,42);
  return h;
},
c7b3(t,d,si){
  const ty=W(si,'юнеско'),tb=W(si,'биет');
  let h=HEAD(t,110,150,[['ЮНЕСКО','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-0.1)/0.45,{meta:'БҮРТГЭСЭН ОН',v:'2013',col:GOLD,fs:200});
  h+=V.chip(114,520,'🏛️ Монгол гэр хийх уламжлалт ур ухаан',(t-ty)/0.4,GOLD,40);
  h+=V.chip(114,640,'+ холбогдох зан заншил',(t-ty-0.6)/0.4,ORA,40);
  h+=V.txt(110,770,'СОЁЛЫН БИЕТ БУС ӨВ',(t-tb)/0.45,{col:'#fff',fs:72});
  h+=GERSIDE(1460,760,1.1,{k:(t+0.2)/0.5,smoke:1,t});
  return h;
},
// 8 Today
c8b0(t,d,si){
  const th=W(si,'хөдөөд'),tu=W(si,'улаанбаатарт'),tt=W(si,'талаас');
  let h=HEAD(t,110,150,[['Өнөөдөр ч амьд','lt',54,'',-0.6]]);
  h+=V.chip(114,250,'🐫 Хөдөө: улирал бүр нүүнэ',(t-th)/0.4,ORA,42);
  h+=V.chip(114,370,'🏙️ Улаанбаатар: гэр хороолол',(t-tu)/0.4,SKY,42);
  h+=V.people(t,980,290,20,5,36,8,i=>(i%20)<11?GOLD:'rgba(255,255,255,.22)',tu+0.2,0.006);
  h+=V.txt(110,520,'ТАЛААС ИЛҮҮ',(t-tt)/0.45,{col:GOLD,fs:110});
  h+=V.chip(114,690,'Хотын хүн амын 50%-иас илүү',(t-tt-0.4)/0.4,GOLD,40);
  h+=SRC(980,690,'Эх сурвалж: UN-Habitat · Дэлхийн банк',(t-tt)/0.4,24);
  return h;
},
c8b1(t,d,si){
  const tz=W(si,'зуухны'),tb=W(si,'бохирдуулдаг'),ts=W(si,'шийдлийг');
  let h=V.blocks(t,960,300,860,380,9,0.2,'rgba(255,255,255,.08)');
  for(let i=0;i<5;i++)h+=GERSIDE(1010+i*190,880,.34,{smoke:clamp((t-tz+0.3)/0.6),t:t+i*1.7});
  const hz=clamp((t-tb+0.4)/1.4);h+=`<div class="a" style="left:900px;top:180px;width:1000px;height:720px;border-radius:40px;background:radial-gradient(70% 70% at 50% 60%,rgba(150,150,160,.55),rgba(120,120,130,0) 75%);opacity:${hz}"></div>`;
  h+=HEAD(t,110,150,[['Гэхдээ өвөл','lt',54,'',-0.6]]);
  h+=V.chip(114,280,'🔥 Олон мянган зуух',(t-tz)/0.4,ORA,42);
  h+=V.chip(114,400,'🌫️ Хотын агаар бохирдоно',(t-tb)/0.4,COAL,42);
  h+=V.txt(110,540,'ТОМ БЭРХШЭЭЛ',(t-tb-0.4)/0.45,{col:RED,fs:84});
  h+=V.chip(114,700,'💡 Утаагүй шийдэл хайсаар',(t-ts)/0.4,GREEN,38);
  return h;
},
c8b2(t,d,si){
  const td=W(si,'дэлхий'),te=W(si,'европ'),ta=W(si,'америкт'),tm=W(si,'амрах');
  const kE=clamp((t-te)/0.5),kA=clamp((t-ta)/0.5),kl=.5*eo(clamp((t-te)/0.9))+.5*eo(clamp((t-ta-0.3)/1.0));
  let h=MAP({type:'world',rect:[820,200,1040,560]},{'496':{fill:GOLD,glow:14},'250':{fill:SKY,op:kE*.85},'276':{fill:SKY,op:kE*.85},'826':{fill:SKY,op:kE*.85},'724':{fill:SKY,op:kE*.85},'380':{fill:SKY,op:kE*.85},'840':{fill:SKY,op:kA*.85},'124':{fill:SKY,op:kA*.85}},
    (P,path)=>LINE(path,[UB,[2.35,48.85],[-74,40.7]],kl,GOLD,3,'6 10')+PT(P,UB,9,'#fff',14,1),110);
  h+=HEAD(t,110,150,[['Дэлхий даяар','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'ГЭР АЛДАРТАЙ',(t-td)/0.45,{col:GOLD,fs:84});
  h+=V.chip(114,400,'🇪🇺 Европ',(t-te)/0.4,SKY,42);
  h+=V.chip(114,520,'🇺🇸 Америк',(t-ta)/0.4,SKY,42);
  h+=V.chip(114,660,'🏕️ Байгальд амрах газар',(t-tm)/0.4,GREEN,42);
  return h;
},
// 9 Conclusion
c9b0(t,d,si){
  const tg=W(si,'дугуй'),tt=W(si,'тооно'),te=W(si,'эвхэгддэг'),t2=W(si,'хоёр',1),tn=W(si,'нүүдэлчдийн');
  let h=HEAD(t,110,150,[['Дүгнэвэл','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'ЭНГИЙН МАЙХАН БИШ',(t-W(si,'майхан'))/0.45,{col:'#fff',fs:84});
  h+=`<div class="a" style="left:110px;top:440px;display:flex;gap:30px">${[['⭕ Дугуй хэлбэр',GREEN,tg],['⚖️ Тооно + бүслүүр',GOLD,tt],['🪗 Эвхэгддэг хана',WOOD,te],['⏱️ 2 цагт · 🐫',ORA,t2]].map(([n,c,at])=>`<div class="lg pg" style="position:relative;font-size:38px;font-weight:700;gap:15px;padding:19px 32px;box-shadow:0 0 40px ${c}66,inset 0 0 0 2px ${c};${ap((t-at)/0.4)}">${n}</div>`).join('')}</div>`;
  h+=V.txt(110,660,'ОЛОН ЗУУНЫ УХААН',(t-tn)/0.45,{col:GOLD,fs:96});
  h+=V.chip(114,820,'🏕️ Нэг байшинд шингэжээ',(t-tn-0.6)/0.4,GOLD,40);
  return h;
},
c9b1(t,d,si){return V.outro(t,si,{q:'Чи гэрт амьдарч үзсэн үү? 💬',tq:0,next:['Хөөмий:','нэг хүн яаж',' хоёр дуугаар дуулдаг вэ?']});},
});
SC.c0b3.sting=true;
SC.c0b0.mood=SC.c0b1.mood='#2d5a8a';SC.c0b0.moodOp=SC.c0b1.moodOp=.14;
SC.c3b2.mood='#1E5BFF';SC.c3b2.moodOp=.12;
SC.c3b3.mood=SC.c8b1.mood='#C2561A';SC.c3b3.moodOp=SC.c8b1.moodOp=.12;
SC.c6b1.mood=SC.c6b2.mood='#B8860B';SC.c6b1.moodOp=SC.c6b2.moodOp=.12;
