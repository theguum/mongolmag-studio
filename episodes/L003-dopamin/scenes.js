// L003 — Допамин чамайг хэрхэн удирддаг вэ?  (16:9 scenes for engine/long/long.html — v3 kit: V.*)
const GREEN='#3BD16F',GOLD='#FFD21A',SKY='#8FD3FF',DOPA='#3D9BFF';
// phone frame
const PHONE=(x,y,w,h,inner,k=1)=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${w*0.14}px;background:linear-gradient(160deg,#0d0d13,#050507);box-shadow:inset 0 0 0 4px rgba(255,255,255,.26),inset 0 0 0 10px #0f0f14,0 40px 90px rgba(0,0,0,.65),0 0 90px rgba(255,31,31,.16);overflow:hidden;${ap(k,30)}">
 <div style="position:absolute;left:50%;top:24px;width:${w*0.3}px;height:32px;margin-left:-${w*0.15}px;border-radius:20px;background:#000;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)"></div>${inner}
 <div style="position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,255,255,.07),transparent 32%)"></div></div>`;
const NOTIF=(y,ic,tx,k)=>`<div style="position:absolute;left:24px;right:24px;top:${y}px;height:96px;border-radius:24px;background:rgba(255,255,255,.11);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);display:flex;align-items:center;gap:16px;padding:0 20px;opacity:${eo(k)};transform:translateY(${(1-eo(k))*-30}px)"><div style="font-size:44px;line-height:1">${ic}</div><div style="flex:1;font-size:26px;font-weight:600;white-space:nowrap;overflow:hidden">${tx}</div><div style="font-size:19px;opacity:.55">одоо</div></div>`;
const NT=[['💬','Шинэ мессеж (3)'],['❤️','24 хүн лайк дарлаа'],['🎬','Чамд таарах видео'],['👥','Найзын хүсэлт'],['🔥','Одоо трэнд боллоо'],['📣','Шууд дамжуулалт'],['💬','Шинэ сэтгэгдэл'],['❤️','Шинэ лайк'],['🎬','Шинэ видео'],['👥','Чамайг тэмдэглэлээ'],['🔥','Бүү алдаарай!'],['💬','Хаана байна?'],['❤️','12 шинэ лайк'],['📣','Шинэ пост'],['🎬','Богино видео'],['🔥','Трэнд'],['💬','Мессеж'],['❤️','Лайк'],['👥','Хүсэлт'],['🎬','Видео']];
// dopamine skeletal formula, drawn progressively (k 0..1)
function MOL(cx,cy,s,k){
  const R=80*s,pts=[0,60,120,180,240,300].map(a=>[cx+R*Math.cos(a*Math.PI/180),cy+R*Math.sin(a*Math.PI/180)]);
  const ring=pts.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')+'Z';
  let inner='';[[0,1],[2,3],[4,5]].forEach(([a,b])=>{const m=0.76,f=p=>[cx+(p[0]-cx)*m,cy+(p[1]-cy)*m],pa=f(pts[a]),pb=f(pts[b]);inner+=`M${pa[0].toFixed(1)},${pa[1].toFixed(1)}L${pb[0].toFixed(1)},${pb[1].toFixed(1)}`;});
  const v0=pts[0],L=62*s,oh1=pts[3],oh2=pts[4];
  const chain=`M${v0[0]},${v0[1]}L${v0[0]+L*0.87},${v0[1]-L*0.5}L${v0[0]+L*1.73},${v0[1]}L${v0[0]+L*2.6},${v0[1]-L*0.5}`;
  const b1=`M${oh1[0]},${oh1[1]}L${oh1[0]-L},${oh1[1]}`,b2=`M${oh2[0]},${oh2[1]}L${oh2[0]-L*0.5},${oh2[1]-L*0.87}`;
  const st=`fill="none" stroke="#fff" stroke-width="${5*s}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"`;
  const dash=x=>`stroke-dashoffset="${(1-clamp(x)).toFixed(3)}"`;
  return `<div class="a" style="left:${cx-R*2.6}px;top:${cy-R*2.6}px;width:${R*5.2}px;height:${R*5.2}px;border-radius:50%;background:radial-gradient(closest-side,rgba(47,140,255,.22),transparent);opacity:${clamp(k*2)}"></div>
   <svg class="a" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 0 20px rgba(47,140,255,.7))" width="1920" height="1080">
   <path d="${ring}" ${st} ${dash(k*3)}/><path d="${inner}" ${st} stroke-opacity=".8" ${dash(k*3-1)}/>
   <path d="${chain}" ${st} ${dash(k*3-1.2)}/><path d="${b1}" ${st} ${dash(k*3-1.5)}/><path d="${b2}" ${st} ${dash(k*3-1.5)}/>
   <g font-family="Inter" font-weight="700" font-size="${34*s}" fill="#8FD3FF" opacity="${clamp(k*3-2)}">
    <text x="${v0[0]+L*2.6+10}" y="${v0[1]-L*0.5+12*s}">NH₂</text>
    <text x="${oh1[0]-L-10}" y="${oh1[1]+12*s}" text-anchor="end">HO</text>
    <text x="${oh2[0]-L*0.5-8}" y="${oh2[1]-L*0.87-4}" text-anchor="end">HO</text></g></svg>`;
}
// synapse: sending cell (left, with vesicles) -> dopamine dots cross the gap -> receiving cell (right, with receptors)
function SYN(x,y,w,h,t,k){
  const cy=h*0.5,r=h*0.31,lx=r+40,rx=w-r-40;let dots='',ves='',rec='';
  for(let i=0;i<14;i++){const u=(t*0.4+i/14)%1,px=lx+r-6+(rx-lx-2*r+12)*u,py=cy+Math.sin(i*2.4)*r*0.62*Math.sin(Math.PI*u)+Math.sin(i*5.1)*r*0.12;
    dots+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="11" fill="url(#syd)" opacity="${Math.sin(Math.PI*u).toFixed(3)}" style="filter:drop-shadow(0 0 8px #2F8CFF)"/>`;}
  for(let i=0;i<7;i++){const a=i*0.9+0.4,rr=r*(0.25+0.38*((i*37)%10)/10),vx=(lx+Math.cos(a)*rr).toFixed(1),vy=(cy+Math.sin(a)*rr).toFixed(1);
    ves+=`<circle cx="${vx}" cy="${vy}" r="20" fill="rgba(143,211,255,.14)" stroke="rgba(143,211,255,.55)" stroke-width="2"/><circle cx="${vx}" cy="${vy}" r="6" fill="#8FD3FF" opacity=".8"/>`;}
  for(let i=0;i<5;i++){const a=(136+22*i)*Math.PI/180;rec+=`<circle cx="${(rx+Math.cos(a)*r).toFixed(1)}" cy="${(cy+Math.sin(a)*r).toFixed(1)}" r="13" fill="#0b0b10" stroke="#8FD3FF" stroke-width="5"/>`;}
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${ap(k,30)}"><svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}">
    <defs><radialGradient id="syg" cx="40%" cy="32%"><stop offset="0" stop-color="#4a4a5c"/><stop offset="1" stop-color="#16161d"/></radialGradient><radialGradient id="syd" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#8FD3FF"/><stop offset="1" stop-color="#2F8CFF"/></radialGradient></defs>
    <rect x="0" y="${cy-44}" width="${lx}" height="88" rx="44" fill="url(#syg)" stroke="rgba(255,255,255,.22)" stroke-width="2"/><circle cx="${lx}" cy="${cy}" r="${r}" fill="url(#syg)" stroke="rgba(255,255,255,.28)" stroke-width="2.5"/>${ves}
    <rect x="${rx}" y="${cy-44}" width="${w-rx}" height="88" rx="44" fill="url(#syg)" stroke="rgba(255,255,255,.22)" stroke-width="2"/><circle cx="${rx}" cy="${cy}" r="${r}" fill="url(#syg)" stroke="rgba(255,255,255,.28)" stroke-width="2.5"/>${rec}${dots}
    <text x="${w/2}" y="${cy-r-18}" text-anchor="middle" font-size="30" font-weight="800" fill="#8FD3FF" letter-spacing="3">ДОПАМИН</text>
    <text x="${lx}" y="${cy+r+52}" text-anchor="middle" font-size="24" font-weight="700" fill="rgba(255,255,255,.6)" letter-spacing="3">ИЛГЭЭГЧ ЭС</text><text x="${rx}" y="${cy+r+52}" text-anchor="middle" font-size="24" font-weight="700" fill="rgba(255,255,255,.6)" letter-spacing="3">ХҮЛЭЭН АВАГЧ ЭС</text></svg></div>`;
}
// lab graph in a glass panel: curves [{c:[[pos,amp,width]],col,op,k,seed}], marks [[pos,emoji,opacity]]
function GRAPH(x,y,w,h,curves,marks,k){
  const base=h*0.52,amp=h*0.36,ph=h-100;
  let s=`<svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}"><line x1="30" y1="${base}" x2="${w-30}" y2="${base}" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-dasharray="10 10"/><text x="${w-34}" y="${base+34}" text-anchor="end" font-size="20" fill="rgba(255,255,255,.5)" font-weight="700" letter-spacing="2">ХЭВИЙН ТҮВШИН</text>`;
  marks.forEach(([px,e,o=1])=>s+=`<line x1="${px*w}" y1="76" x2="${px*w}" y2="${ph}" stroke="rgba(255,255,255,.16)" stroke-width="2" opacity="${o}"/>`);
  curves.forEach(cv=>{const N=180,M=Math.floor(N*clamp(cv.k));if(M<2)return;let dd='';
    for(let i=0;i<=M;i++){const u=0.03+0.94*i/N;let v=0;cv.c.forEach(([pc,am,wd])=>v+=am*Math.exp(-Math.pow((u-pc)/(wd||0.022),2)));
      v+=0.035*Math.sin(u*97+(cv.seed||0))+0.02*Math.sin(u*41+2*(cv.seed||0));dd+=`${i?'L':'M'}${(u*w).toFixed(1)},${(base-v*amp).toFixed(1)}`;}
    s+=`<path d="${dd}" fill="none" stroke="${cv.col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="${cv.op}" style="filter:drop-shadow(0 0 12px ${cv.col})"/>`;});
  s+='</svg>';
  const mk=marks.map(([px,e,o=1])=>`<div style="position:absolute;left:${px*w-44}px;top:${ph+8}px;width:88px;text-align:center;font-size:66px;line-height:1;opacity:${o}">${e}</div>`).join('');
  return V.card(x,y,w,h,k,`<div class="meta" style="position:absolute;left:34px;top:28px;font-size:24px">Допамины эсийн идэвх</div>${s}${mk}`,34);
}
// slot machine
const SYM=['🍒','🔔','⭐','💎','🍋','🍀'];
function SLOT(t,x,y,k){
  const cyc=3.2,ci=Math.floor(t/cyc),u=t-ci*cyc,win=ci%3==1;
  let reels='';[0,1,2].forEach(j=>{const spin=u<1.0+j*0.45;const idx=spin?Math.floor(t*14+j*5)%SYM.length:(win?0:(ci*7+j*3+j*j+1)%SYM.length);
    reels+=`<div style="width:196px;height:200px;border-radius:22px;background:linear-gradient(180deg,#cfc9bc,#f7f3ea 28%,#f7f3ea 72%,#cfc9bc);display:flex;align-items:center;justify-content:center;font-size:118px;line-height:1;${spin?'filter:blur(2px)':''};box-shadow:inset 0 0 0 4px rgba(0,0,0,.28),inset 0 14px 22px rgba(0,0,0,.18)">${SYM[idx]}</div>`;});
  const lit=win&&u>2.0;
  return `<div class="a" style="left:${x}px;top:${y}px;width:760px;height:410px;border-radius:44px;background:linear-gradient(160deg,#4a1010,#170505);box-shadow:inset 0 0 0 4px ${lit?GOLD:'rgba(255,60,40,.7)'},inset 0 6px 0 rgba(255,255,255,.12),0 30px 70px rgba(0,0,0,.55),0 0 ${lit?110:50}px ${lit?'rgba(255,210,26,.5)':'rgba(255,31,31,.35)'};${ap(k,30)}">
   <div class="bd" style="position:absolute;left:0;right:0;top:26px;text-align:center;font-size:40px;letter-spacing:.2em;color:${lit?GOLD:'#ff8a80'}">${lit?'ХОЖЛОО!':'КАЗИНО'}</div>
   <div style="position:absolute;left:56px;top:104px;display:flex;gap:30px">${reels}</div>
   <div style="position:absolute;left:0;right:0;bottom:26px;text-align:center;font-size:28px;font-weight:600;opacity:.75">ДАХИН ЭРГҮҮЛЭХ ҮҮ?</div></div>`;
}
// pull-to-refresh feed
const PR=['❤️&nbsp; 27 шинэ лайк','Шинэ зүйл алга…','🔥&nbsp; Чамд таарах видео','Шинэ зүйл алга…','💬&nbsp; 2 сэтгэгдэл','❤️&nbsp; 3 шинэ лайк'];
function FEED(t){
  const cyc=2.4,ci=Math.floor(t/cyc),u=t-ci*cyc,pull=u<0.5?eo(u/0.5)*90:u<1.1?90:90*(1-eo((u-1.1)/0.3));
  const msg=PR[ci%PR.length],empty=msg.startsWith('Шинэ'),got=u>1.1;
  let s=`<div style="position:absolute;left:0;right:0;top:${78+pull*0.4}px;text-align:center;opacity:${u<1.25&&u>0.05?1:0}"><svg width="58" height="58" viewBox="0 0 54 54" style="transform:rotate(${t*420}deg)"><circle cx="27" cy="27" r="20" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="5" stroke-dasharray="90 40" stroke-linecap="round"/></svg></div>`;
  if(u<0.6)s+=`<div style="position:absolute;left:196px;top:${214+pull*1.6}px;font-size:78px;line-height:1;opacity:${1-eo((u-0.4)/0.2)}">👆</div>`;
  s+=`<div style="position:absolute;left:24px;right:24px;top:${160+pull}px">`;
  if(got)s+=`<div style="height:116px;border-radius:24px;margin-bottom:16px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;white-space:nowrap;background:${empty?'rgba(255,255,255,.06)':'rgba(255,31,31,.24)'};box-shadow:inset 0 0 0 1.5px ${empty?'rgba(255,255,255,.14)':'rgba(255,60,40,.7)'};opacity:${eo((u-1.1)/0.3)}">${msg}</div>`;
  for(let i=0;i<4;i++)s+=`<div style="height:122px;border-radius:24px;margin-bottom:16px;background:rgba(255,255,255,.06)"></div>`;
  return s+'</div>';
}
// receptor panel: n receptors on a membrane, dopamine dots drifting down
function RECEPT(x,y,w,h,n,lbl,col,k,t){
  const gap=(w-88)/Math.max(n,1),hw=Math.min(17,gap*0.36),my=h-150;
  let s=`<svg style="position:absolute;left:0;top:0" width="${w}" height="${h}"><rect x="24" y="${my}" width="${w-48}" height="50" rx="25" fill="rgba(255,255,255,.13)"/>`;
  for(let i=0;i<n;i++){const cx=44+gap*(i+0.5);s+=`<path d="M${cx-hw},${my-38} L${cx-hw},${my} L${cx+hw},${my} L${cx+hw},${my-38}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 8px ${col})"/>`;}
  for(let i=0;i<10;i++){const px=44+((i*97)%(w-88)),py=96+((t*60+i*53)%(h-300));s+=`<circle cx="${px}" cy="${py.toFixed(1)}" r="10" fill="#8FD3FF" opacity=".8" style="filter:drop-shadow(0 0 8px #2F8CFF)"/>`;}
  s+='</svg>';
  return V.card(x,y,w,h,k,`<div class="meta" style="position:absolute;left:30px;top:26px;font-size:26px;color:${col}">${lbl}</div>${s}<div class="bd" style="position:absolute;left:0;right:0;bottom:26px;text-align:center;font-size:30px;white-space:nowrap">${n} хүлээн авагч</div>`,30);
}
function SEESAW(cx,cy,ang,k,L=400){const a=ang*Math.PI/180,lx=cx-L*Math.cos(a),ly=cy-L*Math.sin(a),rx=cx+L*Math.cos(a),ry=cy+L*Math.sin(a);
  return `<svg class="a" style="left:0;top:0;overflow:visible;${ap(k)}" width="1920" height="1080"><polygon points="${cx},${cy} ${cx-70},${cy+170} ${cx+70},${cy+170}" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-linejoin="round"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#fff" stroke-width="12" stroke-linecap="round" style="filter:drop-shadow(0 0 10px rgba(255,255,255,.4))"/><circle cx="${cx}" cy="${cy}" r="16" fill="#fff"/></svg>
  <div class="a" style="left:${lx-160}px;top:${ly-150}px;width:320px;text-align:center;font-size:126px;line-height:1;white-space:nowrap;${ap(k)}">📱🍬</div><div class="a bd" style="left:${lx-160}px;top:${ly+28}px;width:320px;text-align:center;font-size:36px;white-space:nowrap;color:#FF5A45;${ap(k)}">Хурдан шагнал</div>
  <div class="a" style="left:${rx-160}px;top:${ry-150}px;width:320px;text-align:center;font-size:126px;line-height:1;white-space:nowrap;${ap(k)}"><span style="opacity:.8">📚💪</span></div><div class="a bd" style="left:${rx-160}px;top:${ry+28}px;width:320px;text-align:center;font-size:36px;white-space:nowrap;${ap(k)}"><span style="opacity:.8">Хэцүү ажил</span></div>`;}
const TIPS=[['🔕','Мэдэгдлээ унтраа'],['🪜','Жижиг алхам','filter:brightness(1.5) saturate(1.25);'],['⏳','Шагналаа хойшлуул'],['📵','Утсаа бүү шүүр']];
function TIPROW(t,cur,times){
  return TIPS.map(([e,l,fx=''],i)=>{const on=eo((t-times[i])/0.4),act=i==cur&&t>=times[i],done=i<cur;
    return `<div class="lg a" style="left:${110+i*433}px;top:646px;width:410px;height:244px;border-radius:30px;opacity:${lerp(.32,1,on)};transform:scale(${act?1.03:1});${act?'box-shadow:0 0 70px rgba(255,31,31,.42),inset 0 0 0 2.5px rgba(255,60,40,.9);':''}">
     <div class="meta" style="position:absolute;left:28px;top:22px;font-size:24px">${String(i+1).padStart(2,'0')}</div>
     ${done?`<div style="position:absolute;right:22px;top:18px;width:48px;height:48px;border-radius:50%;background:${GREEN};display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;box-shadow:0 0 20px rgba(59,209,111,.5)">✓</div>`:''}
     <div style="position:absolute;left:50%;top:6px;width:210px;height:176px;margin-left:-105px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.17),transparent);opacity:${on}"></div>
     <div style="position:absolute;left:0;right:0;top:40px;text-align:center;font-size:104px;line-height:1;opacity:${lerp(.2,1,on)};${on>0.01?fx:''}">${on>0.01?e:'<span style="opacity:.5">?</span>'}</div>
     <div class="bd" style="position:absolute;left:0;right:0;bottom:28px;text-align:center;font-size:31px;white-space:nowrap">${on>0.01?l:'…'}</div></div>`;}).join('');
}
function STAIRS(x,y,w,h,step,k){const n=5,sw=w/n,sh=h/n;let d=`M${x},${y+h}`;for(let i=0;i<n;i++)d+=`L${x+i*sw},${y+h-(i+1)*sh}L${x+(i+1)*sw},${y+h-(i+1)*sh}`;d+=`L${x+w},${y+h}Z`;
  let s=`<svg class="a" style="left:0;top:0;overflow:visible;${ap(k)}" width="1920" height="1080"><defs><linearGradient id="stg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.18)"/><stop offset="1" stop-color="rgba(255,255,255,.03)"/></linearGradient></defs><path d="${d}" fill="url(#stg)" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-linejoin="round"/>`;
  const si=Math.min(n-1,Math.floor(step)),f=step-Math.floor(step);
  for(let i=0;i<=si;i++)s+=`<text x="${x+i*sw+sw/2}" y="${y+h-(i+1)*sh-52}" text-anchor="middle" font-size="44" fill="${GOLD}" opacity="${i<si?0.55:eo(f*4)}" style="filter:drop-shadow(0 0 10px ${GOLD})">✦</text>`;
  s+=`<circle cx="${x+si*sw+sw/2}" cy="${y+h-(si+1)*sh-20}" r="20" fill="${RED}" style="filter:drop-shadow(0 0 16px ${RED})"/>`;
  return s+`</svg><div class="a" style="left:${x+w-sw/2-46}px;top:${y-98}px;font-size:92px;line-height:1;${ap(k)}">🏁</div>`;}
function GEAR(cx,cy,R,rot,k){const n=12,w=2*Math.PI/n,r1=R,r2=R*0.8,p=[];
  for(let i=0;i<n;i++){const a=i*w;[[r2,a-0.5*w],[r1,a-0.28*w],[r1,a+0.28*w],[r2,a+0.5*w]].forEach(([r,an])=>p.push(`${(r*Math.cos(an)).toFixed(1)},${(r*Math.sin(an)).toFixed(1)}`));}
  return `<svg class="a" style="left:${cx-R-30}px;top:${cy-R-30}px;overflow:visible;${ap(k,20)}" width="${2*R+60}" height="${2*R+60}"><g transform="translate(${R+30},${R+30}) rotate(${rot})"><polygon points="${p.join(' ')}" fill="rgba(47,140,255,.18)" stroke="#8FD3FF" stroke-width="7" stroke-linejoin="round" style="filter:drop-shadow(0 0 28px rgba(47,140,255,.65))"/><circle r="${R*0.36}" fill="#07090d" stroke="#8FD3FF" stroke-width="7"/></g></svg>`;}
function PRESS(t,t0){if(t<t0)return 0;let ph=0;for(let u=t0;u<t;u+=0.05)ph+=lerp(0.7,3.4,eo((u-t0)/7))*0.05;return ph;}
// centred chip (position by top only)
const CCHIP=(y,txt,k,dot=RED,fs=40)=>`<div class="a" style="left:0;right:0;top:${y}px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:600;gap:${fs*.44}px;padding:${fs*.47}px ${fs}px ${fs*.47}px ${fs*.85}px;${ap(k)}"><i style="width:${fs*.42}px;height:${fs*.42}px;background:${dot};box-shadow:0 0 ${fs*.45}px ${dot}"></i>${txt}</div></div>`;
// strike-through bar over a headline (s 0..1)
const STRIKE=(s,th=13,pad=20)=>`<div style="position:absolute;left:-${pad}px;top:50%;height:${th}px;margin-top:-${th/2}px;width:calc(${s*100}% + ${s*pad*2}px);background:linear-gradient(90deg,#FF5A45,${RED});border-radius:${th/2}px;box-shadow:0 0 22px ${RED}"></div>`;

Object.assign(SC,{
// ---------------- 0. Hook ----------------
c0b0(t,d,si){
  const th=W(si,'хоёр'),tb=W(si,'бид'),tg=W(si,'гэтэл'),tn=W(si,'нэр'),ty=W(si,'яг'),tw=W(si,'яагаад'),tm=W(si,'хамгийн'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  const A=1-eo((t-tg+0.45)/0.45);let h='';
  if(A>0.01){
    const q=(t-0.5)/1.3,n=Math.max(0,Math.floor(q)+1),f=eo((q-(n-1))/0.3),bp=1+0.28*Math.exp(-Math.pow((q-(n-1))*5,2));
    let inner=`<div style="position:absolute;left:0;right:0;top:78px;text-align:center;font-size:96px;font-weight:300;letter-spacing:-.02em">9:41</div>`;
    for(let j=Math.max(0,n-5);j<n;j++){const pos=n-1-j;inner+=NOTIF(216+pos*110-(j<n-1?(1-f)*110:0),NT[j%NT.length][0],NT[j%NT.length][1],j==n-1?f:1);}
    h+=`<div class="a" style="inset:0;opacity:${A}">`+PHONE(1290,196,480,720,inner,t/0.5)+
      (n>0?`<div class="a bd" style="left:1708px;top:158px;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#FF7A66,#D00000 75%);box-shadow:0 0 40px rgba(255,30,20,.6),inset 0 2px 0 rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;font-size:54px;transform:scale(${bp.toFixed(3)})">${n}</div>`:'')+
      HEAD(t,110,186,[['Чи өнөөдөр утсаа','lt',60,'',0],['ХЭДЭН УДАА','bd',150,'',0.6],['шалгасан бэ?','lt',60,'',1.1]]);
    if(th)h+=V.stat(110,506,(t-th+0.2)/0.4,{meta:'АНУ · 2024 · 1 000 хүний судалгаа',v:'≈'+Math.round(200*eo((t-th)/1.6)),unit:'удаа / өдөрт',fs:190,col:RED});
    if(tb)h+=V.chip(114,806,'Үүнийг бид өөрсдөө шийддэг үү?',(t-tb)/0.5,RED,38);
    h+='</div>';}
  if(t>tg-0.1){const B=eo((t-tg+0.05)/0.5),lt=t-tg,out=tl?1-eo((t-tl+0.5)/0.3):1;
    h+=`<div class="a" style="inset:0;opacity:${B}">`+V.tint(BLU,.15,'72% 58%')+MOL(1370,650,1.45,eo(lt/2.4))+
      HEAD(lt,110,186,[['Тархин дахь жижиг молекул','lt',60,'',0],['ДОПАМИН','bd',176,`color:${DOPA}`,tn-tg+0.3]]);
    if(out>0.01){h+=`<div class="a" style="inset:0;opacity:${out}">`;
      [['Юу хийдэг вэ?',ty,RED],['Яагаад хөтлөгддөг вэ?',tw,RED],['Яаж өөрийн талд ашиглах вэ?',tm,GREEN]].forEach(([x,at,c],i)=>{if(at)h+=V.chip(114,540+i*96,`${i+1} · ${x}`,(t-at)/0.5,c,38);});
      h+='</div>';}
    h+='</div>';}
  if(tl)h+=V.likesub(t,tl,tsb,114,640,46);
  return h;
},
c0b1(t,d){return STING(t,d);},
// ---------------- 1. What is dopamine ----------------
c1b0(t,d,si){
  const tt=W(si,'тархины'),te=W(si,'ердөө'),tg=W(si,'гэвч'),th=W(si,'хөдөлгөөн'),ts=W(si,'суралцах'),tk=W(si,'хүсэл');
  let h=HEAD(t,110,186,[['Химийн элч','lt',60,'',0],['ДОПАМИН','bd',150,`color:${DOPA}`,0.3]]);
  const tf=th-0.6,AB=1-eo((t-tf)/0.45),A=1-eo((t-tt+0.5)/0.45);
  if(AB>0.01)h+=`<div class="a" style="inset:0;opacity:${AB}">`+V.emo(130,560,280,'🧠',(t-0.8)/0.6,{glow:'rgba(47,140,255,.22)'})+'</div>';
  if(A>0.01)h+=`<div class="a" style="inset:0;opacity:${A}">${SYN(940,214,880,520,t,(t-0.5)/0.6)}${V.chip(114,456,'Эсээс эс рүү мэдээлэл зөөнө',(t-2.4)/0.5,DOPA,36)}</div>`;
  const B=eo((t-tt)/0.5)*(1-eo((t-tf)/0.45));
  if(B>0.01)h+=`<div class="a" style="inset:0;opacity:${B}">`+
     V.card(1000,186,820,330,1,`<div class="meta" style="position:absolute;left:40px;top:30px;font-size:26px">Тархины мэдрэлийн эс</div><div style="position:absolute;left:36px;top:78px;display:flex;align-items:baseline;gap:26px"><div style="display:flow-root"><div class="bd" style="font-size:200px;line-height:1;${V.white}">${Math.round(86*eo((t-tt-0.3)/1.4))}</div></div><div class="bd" style="font-size:84px;line-height:1">тэрбум</div></div>`)+
     V.card(1000,540,820,330,(t-te)/0.5,`<div class="meta" style="position:absolute;left:40px;top:30px;font-size:26px;color:#ff8a80">Үүнээс допамин ялгаруулдаг нь</div><div style="position:absolute;left:38px;top:92px;display:flow-root"><div class="bd" style="font-size:66px;line-height:1;white-space:nowrap;${V.grad(RED)}">хэдэн зуун мянга</div></div>
       <div style="position:absolute;left:40px;right:40px;bottom:88px;height:18px;border-radius:9px;background:rgba(255,255,255,.10)"><div style="width:7px;height:100%;border-radius:4px;background:${RED};box-shadow:0 0 16px ${RED}"></div></div><div class="lt" style="position:absolute;left:42px;bottom:30px;font-size:32px;white-space:nowrap;opacity:.85">бүх эсийн 0.001%-иас бага</div>`)+'</div>';
  [['🏃','Хөдөлгөөн',th],['📚','Суралцах',ts],['🔥','Хүсэл эрмэлзэл',tk]].forEach(([e,l,at],i)=>{if(!at)return;const hot=i==2&&t>at;
    h+=V.card(110+i*578,450,554,400,(t-at)/0.5,`<div style="position:absolute;left:0;right:0;top:48px;text-align:center;font-size:190px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:40px;text-align:center;font-size:50px;white-space:nowrap;${hot?'color:#FF5A45':''}">${l}</div>`,34,hot?'box-shadow:0 0 70px rgba(255,31,31,.45),inset 0 0 0 2.5px rgba(255,60,40,.85)':'');});
  return h;
},
c1b1(t,d,si){
  const tb=W(si,'буруу'),tx=W(si,'харин');
  const s=eo((t-tb-0.2)/0.6);
  let h=`<div class="a" style="left:0;right:0;top:196px;text-align:center;${ap(t/0.5,30)}"><div class="meta" style="font-size:28px">Олон хүн ингэж боддог</div>
    <div style="display:inline-block;position:relative;margin-top:22px"><div class="bd" style="font-size:104px;line-height:1.1;white-space:nowrap;opacity:${1-0.5*s}">«Аз жаргалын даавар» 😊</div>${STRIKE(s,12,24)}</div></div>`;
  if(tb)h+=CCHIP(410,'Буруу ойлголт',(t-tb)/0.4,RED,38);
  if(tx)h+=`<div class="a" style="left:0;right:0;top:536px;display:flex;justify-content:center;${ap((t-tx)/0.6,40)}"><div class="bd" style="font-size:180px;line-height:1;white-space:nowrap;${V.grad(DOPA)}">Хүсэл · түлхэц</div></div>
    <div class="lt a" style="left:0;right:0;text-align:center;top:770px;font-size:48px;${ap((t-tx-0.8)/0.5)}">Допамин чамайг ямар нэг зүйлийн <b style="font-weight:800">төлөө хөдөлгөдөг</b></div>`;
  return h;
},
// ---------------- 2. Rat & lever ----------------
c2b0(t,d,si){
  const te=W(si,'электрод'),tt=W(si,'товчлуур'),th=W(si,'хожмын'),to=W(si,'өлсөж');
  let h=HEAD(t,110,186,[['1954 · Канад','lt',60,'',0],['ХАРХ БА','bd',124,'',0.4],['ТОВЧЛУУР','bd',124,`color:${RED}`,0.8]]);
  const ox=930,oy=180,bw=890,bh=700,ph=PRESS(t,tt+0.6),fr=ph%1,down=t>tt+0.6&&fr<0.35,n=Math.floor(ph);
  h+=V.card(ox,oy,bw,bh,(t-0.4)/0.6,`<div class="meta" style="position:absolute;left:36px;top:28px;font-size:26px">Туршилтын хайрцаг</div>
     <div style="position:absolute;left:0;right:0;bottom:0;height:150px;border-radius:0 0 34px 34px;background:linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,.08));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.16)"></div>`);
  // lever on the right wall
  h+=`<div class="a" style="left:${ox+bw-262}px;top:${oy+462}px;width:222px;height:92px;border-radius:20px;background:linear-gradient(180deg,#3a3a3e,#1e1e22);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25),0 10px 24px rgba(0,0,0,.5);${ap((t-0.8)/0.5)}"></div>
   <div class="a" style="left:${ox+bw-226}px;top:${oy+(down?428:392)}px;width:150px;height:${down?38:74}px;border-radius:50% 50% 14px 14px;background:radial-gradient(circle at 35% 30%,#FF9A8A,#D00000 70%);box-shadow:0 0 ${down?60:24}px rgba(255,31,31,.8),inset 0 3px 0 rgba(255,255,255,.4);${ap((t-0.8)/0.5)}"></div>`;
  // rat + electrode wire
  const rx=ox+326+(down?40:0),ry=oy+300;
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${eo((t-te)/0.6)}" width="1920" height="1080"><rect x="${ox+396}" y="${oy+60}" width="96" height="30" rx="10" fill="#22262e" stroke="rgba(143,211,255,.6)" stroke-width="2"/><path d="M${ox+444},${oy+90} C${ox+444},${oy+230} ${rx+184},${oy+190} ${rx+188},${ry+62}" fill="none" stroke="#8FD3FF" stroke-width="5" stroke-linecap="round" stroke-dasharray="1" pathLength="1" stroke-dashoffset="${1-eo((t-te)/1)}" style="filter:drop-shadow(0 0 10px #2F8CFF)"/>
     <text x="${ox+510}" y="${oy+84}" font-size="22" font-weight="700" fill="rgba(143,211,255,.85)" letter-spacing="3">ЭЛЕКТРОД</text></svg>`;
  h+=`<div class="a" style="left:${rx}px;top:${ry}px;font-size:260px;line-height:1;${ap((t-1)/0.5)}"><span style="display:inline-block;transform:scaleX(-1);filter:drop-shadow(0 14px 18px rgba(0,0,0,.5))">🐀</span></div>`;
  if(down)h+=`<div class="a" style="left:${rx+140}px;top:${ry-74}px;font-size:104px;line-height:1;filter:drop-shadow(0 0 22px ${GOLD})">⚡</div>`;
  // counter
  if(t>tt)h+=`<div class="a" style="left:${ox+38}px;top:${oy+84}px;${ap((t-tt)/0.4)}"><div class="meta" style="font-size:24px">Дарсан</div><div class="bd" style="font-size:128px;line-height:1.05;${V.white}">${COUNT(n)}</div></div>`;
  // food ignored
  if(to)h+=`<div class="a" style="left:${ox+70}px;top:${oy+548}px;font-size:120px;line-height:1;${ap((t-to)/0.5)}">🧀</div><div class="a" style="left:${ox+150}px;top:${oy+520}px;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#FF7A66,#D00000 75%);box-shadow:0 0 24px rgba(255,30,20,.6);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;transform:scale(${eo((t-to-0.4)/0.3)})">✗</div>`;
  if(th)h+=V.chip(114,580,'Цагт хэдэн мянган удаа',(t-th)/0.5,RED,36);
  if(to)h+=V.chip(114,676,'Хоолноос илүү товчлуур',(t-to)/0.5,GOLD,36);
  return h;
},
c2b1(t,d,si){
  const tx=W(si,'харин'),tt=W(si,'тархиных'),td=W(si,'дуртай'),th=W(si,'хайж'),ta=W(si,'таалагдах');
  const dim=1-0.6*eo((t-tt)/0.6),pre=1-eo((t-tt+0.5)/0.4);
  let h=`<div class="a" style="left:0;top:0;opacity:${dim}">${HEAD(t,110,186,[['Эхэндээ ингэж нэрлэсэн','lt',54,'',0],['«ТААШААЛЫН ТӨВ»','bd',112,'',0.4]])}</div>`;
  if(pre>0.01){const pu=0.5+0.5*Math.sin(t*4.2);
    h+=`<div class="a" style="inset:0;opacity:${pre}">`+V.emo(1310,336,420,'🧠',(t-0.5)/0.6,{glow:'rgba(255,31,31,.22)'})+
      `<div class="a" style="left:1465px;top:491px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,#fff 0,#FF5A45 28%,rgba(255,31,31,.25) 70%);box-shadow:0 0 0 ${(6+pu*16).toFixed(1)}px rgba(255,60,40,${(.45-.32*pu).toFixed(3)}),0 0 70px ${RED};${ap((t-1.5)/0.4)}"></div>`+
            `<div class="a" style="left:1310px;width:420px;top:790px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;font-size:38px;font-weight:600;gap:17px;padding:18px 38px 18px 32px;${ap((t-1.7)/0.4)}"><i style="width:16px;height:16px;background:${RED};box-shadow:0 0 17px ${RED}"></i>Таашаалын төв?</div></div>`;
    if(tx)h+=V.card(110,480,880,300,(t-tx)/0.5,`<div style="position:absolute;left:44px;top:50%;transform:translateY(-50%);font-size:170px;line-height:1">🔬</div>
       <div style="position:absolute;left:256px;top:56px"><div class="meta" style="font-size:26px">АНУ · Мичиганы их сургууль</div><div class="bd" style="font-size:68px;line-height:1.1;margin-top:10px;white-space:nowrap">Кент Берридж</div><div class="lt" style="font-size:38px;margin-top:14px;white-space:nowrap;opacity:.85">сонирхолтой зүйл олжээ</div></div>`);
    h+='</div>';}
  if(tt)h+=V.chip(1296,196,'🔬 Кент Берридж · АНУ',(t-tt)/0.5,BLU,36);
  if(tt){h+=`<div class="meta a" style="left:110px;top:404px;font-size:26px;white-space:nowrap;${ap((t-tt)/0.5)}">Допамин нь бараг бүхэлдээ устгагдсан харх</div>`;
    const badge=(col,k,sym)=>`<div style="position:absolute;right:30px;top:26px;width:84px;height:84px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:50px;font-weight:800;box-shadow:0 0 30px ${col}88,inset 0 2px 0 rgba(255,255,255,.4);opacity:${eo(k)};transform:scale(${lerp(.5,1,eo(k))})">${sym}</div>`;
    h+=V.card(110,452,843,352,(t-tt-0.2)/0.5,`<div class="bd" style="position:absolute;left:40px;top:34px;font-size:48px">Таалагдах</div><div style="position:absolute;left:0;right:0;top:128px;text-align:center;font-size:170px;line-height:1;white-space:nowrap">🍬 😋</div>${badge(GREEN,(t-td)/0.4,'✓')}`);
    h+=V.card(977,452,843,352,(t-tt-0.5)/0.5,`<div class="bd" style="position:absolute;left:40px;top:34px;font-size:48px">Хүсэх</div><div style="position:absolute;left:0;right:0;top:128px;text-align:center;font-size:170px;line-height:1;white-space:nowrap"><span style="display:inline-block;transform:scaleX(-1)">🐀</span><span style="font-size:70px;opacity:.5;vertical-align:middle"> · · · </span><span style="opacity:.6">🍬</span></div>${badge(RED,(t-th)/0.4,'✗')}`);}
  if(ta)h+=CCHIP(826,'Таалагдах ≠ Хүсэх &nbsp;·&nbsp; допамин = <b style="font-weight:800;margin-left:10px">ХҮСЭХ</b>',(t-ta)/0.5,SKY,38);
  return h;
},
// ---------------- 3. Expectation ----------------
c3b0(t,d,si){
  const tg=W(si,'гэрэл'),te=W(si,'эхэндээ'),tl=W(si,'гэрэл',1);
  let h=HEAD(t,110,186,[['Вольфрам Шульц','lt',60,'',0],['САРМАГЧНЫ','bd',118,'',0.4],['ТУРШИЛТ','bd',118,'',0.7]]);
  h+=V.emo(110,548,240,'🐒',(t-0.9)/0.5);
  if(tg)h+=`<div class="a" style="left:400px;top:600px;display:flex;align-items:center;gap:26px;font-size:124px;line-height:1;${ap((t-tg)/0.5)}"><span style="filter:drop-shadow(0 0 ${36*eo((t-tg)/0.4)}px ${GOLD})">💡</span><span class="bd" style="font-size:72px;color:#FF5A45">→</span><span>🧃</span></div>`;
  const A={c:[[0.62,1]],col:'#fff',op:t>tl+0.8?0.3:1,k:eo((t-te)/1.6),seed:1},B={c:[[0.25,1]],col:RED,op:1,k:eo((t-tl)/1.6),seed:2};
  const F={c:[],col:'#fff',op:.5*(1-eo((t-te-1.2)/0.5)),k:eo((t-1.4)/2.6),seed:1};
  h+=GRAPH(960,186,860,590,[F,A].concat(tl?[B]:[]),[[0.25,'💡',eo((t-tg)/0.4)],[0.62,'🧃',eo((t-tg-0.7)/0.4)]],(t-1.1)/0.6);
  h+=`<div class="a" style="left:964px;top:804px;display:flex;gap:44px;font-size:30px;font-weight:700;white-space:nowrap">
      <div style="${ap((t-te)/0.5)}"><span style="display:inline-block;width:44px;height:6px;border-radius:3px;background:#fff;vertical-align:middle;margin-right:14px"></span>Эхэндээ</div><div style="${ap((t-tl)/0.5)}"><span style="display:inline-block;width:44px;height:6px;border-radius:3px;background:${RED};box-shadow:0 0 12px ${RED};vertical-align:middle;margin-right:14px"></span>Дүрмийг ойлгосны дараа</div></div>`;
  return h;
},
c3b1(t,d,si){
  const td=W(si,'доош'),tt=W(si,'тархи'),tx=W(si,'хүлээснээсээ'),tu=W(si,'дутуу');
  const A=1-eo((t-tt+0.5)/0.45);let h='';
  if(A>0.01)h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,110,186,[['Гэрэл асаад шүүс','lt',60,'',0],['ИРЭЭГҮЙ','bd',130,`color:${RED}`,0.3],['үед…','lt',60,'',0.6]])+
    `<div class="a" style="left:110px;top:566px;display:flex;align-items:center;gap:26px;font-size:124px;line-height:1;${ap(t/0.5)}"><span style="filter:drop-shadow(0 0 36px ${GOLD})">💡</span><span class="bd" style="font-size:72px;color:#FF5A45">→</span><span>🚫</span></div></div>`;
  if(t>tt-0.3)h+=HEAD(t-tt,110,186,[['Тархи шагнал биш,','lt',56,'',0],['ХҮЛЭЭЛТИЙН','bd',104,`color:${DOPA}`,0.3],['төлөө ажилладаг','lt',56,'',0.6]]);
  const B={c:[[0.25,1]],col:RED,op:0.3,k:1,seed:2},C={c:[[0.25,1],[0.62,-0.75,0.05]],col:RED,op:1,k:eo(t/1.8),seed:3};
  h+=GRAPH(960,186,860,590,[B,C],[[0.25,'💡'],[0.62,'🚫']],1);
  if(td)h+=`<div class="a bd" style="right:${1920-(960+0.62*860-86)}px;top:${186+590*0.71}px;font-size:32px;white-space:nowrap;color:#FF5A45;${ap((t-td)/0.4)}">хэвийнээс доош ↓</div>`;
  if(tx)h+=V.chip(114,580,'Хүлээснээс илүү → баяр 😀',(t-tx)/0.5,GREEN,36);
  if(tu)h+=V.chip(114,676,'Хүлээснээс дутуу → урам хугарал 😞',(t-tu)/0.5,RED,36);
  return h;
},
// ---------------- 4. Uncertainty ----------------
c4b0(t,d,si){
  const tz=W(si,'заавал'),th=W(si,'хоёр'),tm=W(si,'магадлал'),tt=W(si,'тал');
  let h=HEAD(t,110,186,[['Шагнал гарах','lt',60,'',0],['МАГАДЛАЛ','bd',112,'',0.3]]);
  const vals=[['0%',0.03],['25%',0.55],['50%',1],['75%',0.55],['100%',0.07]],X0=880,BW=160,G=35,Y0=262,H=470;
  h+=`<div class="meta a" style="left:${X0}px;top:200px;font-size:26px;white-space:nowrap;${ap((t-0.6)/0.5)}">Допамины эсийн идэвх</div>`;
  vals.forEach(([l,v],i)=>{const at=i==4?tz+0.3:tm+0.15*i,k=eo((t-at)/0.9),bh=Math.max(10,H*v*k),hot=i==2&&t>tt,o=eo((t-0.7-i*0.08)/0.4),x=X0+i*(BW+G);
    h+=`<div class="a" style="left:${x}px;top:${Y0}px;width:${BW}px;height:${H}px;border-radius:20px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);opacity:${o}"></div>`;
    if(t>at)h+=`<div class="a" style="left:${x}px;top:${Y0+H-bh}px;width:${BW}px;height:${bh}px;border-radius:20px 20px 8px 8px;background:${hot?`linear-gradient(180deg,#FF7A66,${RED} 45%,#B01010)`:'linear-gradient(180deg,#e9e9ee,#8d8d98 60%,#5c5c66)'};box-shadow:${hot?'0 0 60px rgba(255,31,31,.55),':''}inset 0 2px 0 rgba(255,255,255,.4)">${hot?`<div class="bd" style="position:absolute;left:0;right:0;top:22px;text-align:center;font-size:25px;line-height:1.15;opacity:${eo((t-tt-0.5)/0.4)}">Хамгийн<br>удаан</div>`:''}</div>`;
    h+=`<div class="bd a" style="left:${x}px;width:${BW}px;text-align:center;top:${Y0+H+20}px;font-size:46px;${hot?'color:#FF5A45;':''}opacity:${o}">${l}</div>`;});
  h+=`<div class="meta a" style="left:${X0}px;width:${5*BW+4*G}px;text-align:center;top:${Y0+H+90}px;font-size:24px;white-space:nowrap;${ap((t-0.9)/0.5)}">Шагнал гарах магадлал</div>`;
  if(tz)h+=V.chip(114,452,'Заавал ирнэ → бараг идэвхгүй',(t-tz-0.6)/0.5,'#9a9aa2',34);
  if(th)h+=V.chip(114,544,'2003 · сармагчинтай туршилт',(t-th)/0.5,BLU,34);
  if(tt)h+=V.chip(114,636,'Тал тал → хамгийн удаан идэвхжинэ',(t-tt)/0.5,RED,34);
  if(th)h+=V.emo(110,738,156,'🐒',(t-th-0.2)/0.5)+`<div class="a" style="left:300px;top:752px;display:flex;align-items:center;gap:20px;font-size:112px;line-height:1;${ap((t-th-0.5)/0.5)}"><span style="filter:drop-shadow(0 0 26px ${GOLD})">💡</span><span class="bd" style="font-size:64px;color:#FF5A45">→</span><span>🧃</span><span class="bd" style="font-size:104px;${V.grad(GOLD)}">?</span></div>`;
  return h;
},
c4b1(t,d,si){
  const tn=W(si,'нийгмийн'),ty=W(si,'яг',1);
  let h=HEAD(t,110,186,[['Казиногийн машин','lt',60,'',0],['= НИЙГМИЙН СҮЛЖЭЭ','bd',96,'',tn-0.1]]);
  h+=SLOT(t,110,392,(t-0.2)/0.5);
  if(tn)h+=`<div class="a" style="left:900px;width:390px;top:486px;display:flex;justify-content:center;${ap((t-tn+0.1)/0.5)}"><div class="bd" style="font-size:230px;line-height:1;${V.grad(RED)}">=</div></div>`+PHONE(1320,180,470,716,FEED(Math.max(0,t-tn-0.3)),(t-tn)/0.5);
  if(ty)h+=V.chip(114,822,'Мэдэхгүй байдал → дахин дахин буцааж татна',(t-ty)/0.5,RED,34);
  return h;
},
// ---------------- 5. Mongolia & cheap dopamine ----------------
c5b0(t,d,si){
  const tm=W(si,'монголд'),tx=W(si,'хоёр'),td=W(si,'дөрөвний');
  const v={type:'merc',box:[[86,40.5],[121.5,53]],rect:[900,190,940,600]},k=eo((t-tm)/0.8);
  let h=MAP(v,{[MN]:{fill:RED,op:.2+.8*k,glow:26*k,stroke:'#fff',sw:2}},(P)=>LBL(P,[103.5,46.4],'МОНГОЛ',0,14,46,'#fff',k,'middle',800),50,{land:'rgba(255,255,255,.07)'});
  h+=HEAD(t,110,186,[['Энэ зөвхөн','lt',60,'',0],['ӨӨР ОРНЫ','bd',118,'',0.3],['асуудал биш','lt',60,'',0.6]]);
  if(tx)h+=V.stat(110,476,(t-tx+0.2)/0.4,{meta:'Нийгмийн сүлжээний бүртгэл · 2025',v:(2.7*eo((t-tx)/1.6)).toFixed(1),unit:'сая',fs:190,col:RED});
  if(td)h+=V.people(t,114,752,4,1,66,18,i=>i<3?RED:'rgba(255,255,255,.25)',td,0.12)+`<div class="a" style="left:474px;top:746px;display:flex;align-items:baseline;gap:18px;${ap((t-td-0.3)/0.4)}"><div style="display:flow-root"><div class="bd" style="font-size:112px;line-height:1;${V.white}">76%</div></div><div class="lt" style="font-size:40px;white-space:nowrap">хүн амын</div></div>`;
  return h;
},
c5b1(t,d,si){
  const tc=W(si,'хурдан'),tb=W(si,'богино'),tg2=W(si,'тоглоом'),te=W(si,'эд'),tm=W(si,'мансууруулах'),tu=W(si,'утас'),tg=W(si,'гэхдээ'),tw=W(si,'уйтгартай');
  let h='';const A=1-eo((t-tm+0.5)/0.45);
  if(A>0.01){h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,110,186,[['Хямд допамин','bd',140,'',0]]);
    [['🍬','Чихэр',0.1],['🍔','Хурдан хоол',tc],['📱','Богино видео',tb],['🎮','Тоглоом',tg2]].forEach(([e,l,at],i)=>h+=V.card(110+i*433,400,410,380,(t-at)/0.45,`<div style="position:absolute;left:0;right:0;top:46px;text-align:center;font-size:180px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:40px;text-align:center;font-size:42px;white-space:nowrap">${l}</div>`));
    if(te)h+=CCHIP(812,'Бага хүч → хурдан шагнал',(t-te)/0.5,GOLD,40);
    h+='</div>';}
  const B=eo((t-tm)/0.5)*(1-eo((t-tg+0.5)/0.45));
  if(B>0.01){const lt=t-tm;h+=`<div class="a" style="inset:0;opacity:${B}">`+HEAD(lt,110,186,[['Донтолт ба тархи','lt',56,'',0],['ДОПАМИНЫ','bd',102,'',0.3],['ХҮЛЭЭН АВАГЧ','bd',102,'',0.5],['ЦӨӨРДӨГ','bd',102,`color:${RED}`,1.2]])+
      RECEPT(1010,196,392,520,10,'Хэвийн',SKY,(lt-0.4)/0.5,t)+RECEPT(1428,196,392,520,4,'Донтолт','#FF5A45',(lt-1.4)/0.5,t)+
      `<div class="meta a" style="left:1010px;top:742px;font-size:24px;white-space:nowrap;${ap((lt-2)/0.5)}">PET судалгаа · Volkow нар</div>`;
    if(tu)h+=V.chip(114,800,'Утас, богино видео? → судалгаа үргэлжилж байна',(t-tu)/0.5,GOLD,32);
    h+='</div>';}
  if(t>tg-0.3){const lt=t-tg;h+=HEAD(lt,110,186,[['Хурдан шагналд дассан тархинд','lt',48,'',0],['УДААН АЖИЛ','bd',118,'',0.4],['УЙТГАРТАЙ?','bd',118,`color:${RED}`,tw-tg]])+SEESAW(1330,590,-13*eio((lt-0.8)/1.6),(lt-0.3)/0.5);
    if(tw)h+=V.chip(114,640,'Зарим судлаачийн үзэж буйгаар',(t-tw-0.4)/0.5,'#9a9aa2',34);}
  return h;
},
// ---------------- 6. How to use it ----------------
c6b0(t,d,si){
  const tg=W(si,'гэвч'),tx=W(si,'харин'),t1=W(si,'нэгдүгээрт'),tu=W(si,'унтраа'),tm=W(si,'мэдэгдэл');
  const s=eo((t-tg)/0.6);
  let h=`<div class="a" style="left:110px;top:190px;${ap(t/0.5,30)}"><div class="meta" style="font-size:28px">Их яригддаг</div><div style="position:relative;display:inline-block;margin-top:14px"><div class="bd" style="font-size:84px;line-height:1.1;white-space:nowrap;opacity:${1-0.55*s}">«Допамин детокс»</div>${STRIKE(s,13,18)}</div></div>`;
  if(tg)h+=V.chip(114,372,'Тархинаас гаргах боломжгүй, бас хэрэггүй',(t-tg-0.4)/0.5,RED,34);
  if(tx)h+=`<div class="a" style="left:110px;top:482px;display:flow-root;${ap((t-tx)/0.5,24)}"><div class="bd" style="font-size:84px;line-height:1;white-space:nowrap;${V.grad(DOPA)}">✓ Хямд өдөөлтөө цөөл</div></div>`;
  const pre=1-eo((t-t1+0.85)/0.4);
  if(pre>0.01){let dots='';for(let i=0;i<10;i++){const a=t*0.8+i*0.63,rr=1+0.16*Math.sin(i*2.1+t*0.7);dots+=`<circle cx="${(1545+Math.cos(a)*225*rr).toFixed(1)}" cy="${(410+Math.sin(a)*150*rr).toFixed(1)}" r="12" fill="#8FD3FF" opacity="${(0.55+0.4*Math.sin(a)).toFixed(2)}" style="filter:drop-shadow(0 0 10px #2F8CFF)"/>`;}
    h+=`<div class="a" style="inset:0;opacity:${pre}">`+V.emo(1385,250,320,'🧠',(t-0.3)/0.5,{glow:'rgba(47,140,255,.22)'})+`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${eo((t-0.8)/0.6)}" width="1920" height="1080">${dots}</svg>`;
    if(tx){const lv=eio((t-tx-0.7)/1.0),w=lerp(.92,.28,lv);
      ['🍬','🍔','📱','🎮'].forEach((e,i)=>{const on=eo((t-tx-0.1*i)/0.4);
        h+=`<div class="a" style="left:${118+i*180}px;top:600px;font-size:128px;line-height:1;opacity:${on*lerp(1,.6,lv)};transform:scale(${lerp(.6,1,on)*lerp(1,.84,lv)})">${e}</div>`;});
      h+=`<div class="a" style="left:118px;top:776px;width:690px;height:22px;border-radius:11px;background:rgba(255,255,255,.12);${ap((t-tx-0.4)/0.4)}"><div style="width:${(w*100).toFixed(1)}%;height:100%;border-radius:11px;background:linear-gradient(90deg,${DOPA},${lv>0.5?'#8FD3FF':RED});box-shadow:0 0 22px ${lv>0.5?DOPA:RED}"></div>
        <div style="position:absolute;left:${(w*100).toFixed(1)}%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.5)"></div></div>
        <div class="meta a" style="left:118px;top:822px;font-size:24px;white-space:nowrap;${ap((t-tx-0.4)/0.4)}">Хямд өдөөлт ↓</div>`;}
    h+='</div>';}
  // the notification switch being turned off
  if(t1){const off=eo((t-tu)/0.35);
    h+=V.card(1180,196,640,170,(t-t1)/0.5,`<div style="position:absolute;left:34px;top:50%;transform:translateY(-50%);font-size:92px;line-height:1">${off>0.5?'🔕':'🔔'}</div><div class="bd" style="position:absolute;left:156px;top:50%;transform:translateY(-50%);font-size:44px">Мэдэгдэл</div>
      <div style="position:absolute;right:36px;top:50%;margin-top:-37px;width:136px;height:74px;border-radius:37px;background:${off>0.5?'#3a3a42':GREEN};box-shadow:inset 0 0 0 2px rgba(255,255,255,.18)"><div style="position:absolute;top:7px;left:${lerp(69,7,off)}px;width:60px;height:60px;border-radius:50%;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,.4)"></div></div>`);}
  if(tm)h+=V.chip(1180,392,'Мэдэгдэл = тархинд асах гэрэл 💡',(t-tm)/0.5,GOLD,32);
  if(t1)h+=`<div class="a" style="inset:0;${ap((t-t1+0.4)/0.5,30)}">${TIPROW(t,0,[t1,1e9,1e9,1e9])}</div>`;
  return h;
},
c6b1(t,d,si){
  const ta=W(si,'алхам',1),t3=W(si,'гуравдугаарт'),t4=W(si,'дөрөвдүгээрт');
  const cur=t<t3?1:t<t4?2:3;let h='';
  const P2=1-eo((t-t3+0.55)/0.4),P3=eo((t-t3+0.1)/0.4)*(1-eo((t-t4+0.55)/0.4)),P4=eo((t-t4+0.1)/0.4);
  if(P2>0.01)h+=`<div class="a" style="inset:0;opacity:${P2}">`+HEAD(t,110,186,[['Том зорилго →','lt',60,'',0],['ЖИЖИГ АЛХАМ','bd',124,'',0.3]])+STAIRS(1140,290,640,310,ta?Math.min(4.99,5*eio((t-ta)/4.5)):0,(t-0.3)/0.5)+
    (ta?V.chip(114,472,'Алхам бүр → ахицын мэдрэмж',(t-ta)/0.5,GOLD,36):'')+'</div>';
  if(P3>0.01){const lt=t-t3,pr=eo((lt-0.6)/2.2);h+=`<div class="a" style="inset:0;opacity:${P3}">`+HEAD(lt,110,186,[['Эхлээд','lt',60,'',0],['ХЭЦҮҮ АЖИЛ,','bd',118,'',0.2],['дараа нь шагнал','lt',60,'',0.6]])+
    `<div class="a" style="left:1040px;top:216px;width:760px;display:flex;justify-content:space-between;align-items:center;font-size:190px;line-height:1;${ap((lt-0.3)/0.5)}"><span>💪</span><span class="bd" style="font-size:84px;color:#FF5A45">→</span><span style="opacity:${lerp(.3,1,pr)};filter:drop-shadow(0 0 ${36*pr}px ${GOLD})">🎁</span></div>
     <div class="a" style="left:1040px;top:470px;width:760px;height:24px;border-radius:12px;background:rgba(255,255,255,.12);${ap((lt-0.3)/0.5)}"><div style="width:${pr*100}%;height:100%;border-radius:12px;background:linear-gradient(90deg,${RED},${GOLD});box-shadow:0 0 24px rgba(255,150,40,.5)"></div></div></div>`;}
  if(P4>0.01){const lt=t-t4;h+=`<div class="a" style="inset:0;opacity:${P4}">`+HEAD(lt,110,186,[['Уйдах бүрт','lt',60,'',0],['УТСАА БҮҮ ШҮҮР','bd',112,'',0.3]])+
    V.emo(1300,190,300,'📱',(lt-0.2)/0.5,{bob:0})+V.emo(1510,300,240,'✋',(lt-0.7)/0.4)+'</div>';}
  h+=TIPROW(t,cur,[-1,0,t3,t4]);
  return h;
},
// ---------------- 7. Conclusion ----------------
c7b0(t,d,si){
  const th=W(si,'хөдөлгүүр'),ta=W(si,'асуулт'),td=W(si,'дараагийн'),tb=W(si,'үүнийг'),te=W(si,'эсвэл');
  const A=1-eo((t-td+0.55)/0.45);let h='';
  if(A>0.01){const s=eo((t-th+0.6)/0.5);
    h+=`<div class="a" style="inset:0;opacity:${A}"><div class="a" style="left:110px;top:186px"><div class="lt" style="font-size:64px;line-height:1.1;white-space:nowrap;${ap(t/0.5)}">Допамин бол</div>
      <div style="position:relative;display:inline-block;margin-top:14px;${ap((t-0.4)/0.5)}"><div class="bd" style="font-size:104px;line-height:1.08;white-space:nowrap;opacity:${1-0.55*s}">Таашаал</div>${STRIKE(s,12,14)}</div>
      <div style="display:flow-root;${ap((t-th)/0.5,30)}"><div class="bd" style="font-size:176px;line-height:1.1;white-space:nowrap;width:max-content;${V.grad(DOPA)}">Хөдөлгүүр</div></div></div>`+
      GEAR(1570,470,220,t*30,(t-th)/0.6);
    if(ta)h+=V.chip(114,760,'Чи түүнийг хаашаа чиглүүлж байна?',(t-ta)/0.5,BLU,40);
    h+='</div>';}
  if(t>td-0.3){const lt=t-td;
    h+=V.emo(850,176,220,'📱',lt/0.5)+`<div class="lt a" style="left:0;right:0;top:420px;text-align:center;font-size:50px;${ap((lt-0.3)/0.5)}">Утсаа гартаа авахдаа өөрөөсөө асуу:</div>`;
    const qc=(x,k,e,tx,hot)=>V.card(x,530,843,280,k,`<div style="position:absolute;left:44px;top:50%;transform:translateY(-50%);font-size:150px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:230px;right:24px;top:50%;transform:translateY(-50%);font-size:60px;line-height:1.08;${hot?'color:#FF5A45':''}">${tx}</div>`,34,hot?'box-shadow:0 0 70px rgba(255,31,31,.42),inset 0 0 0 2.5px rgba(255,60,40,.85)':'');
    if(tb)h+=qc(110,(t-tb)/0.5,'🙋','Би хүсэж<br>байна уу?',false);
    if(te)h+=qc(977,(t-te)/0.5,'🧪','Допамин хүсэж<br>байна уу?',true);}
  return h;
},
c7b1(t,d,si){return V.outro(t,si,{q:'Би хүсэж байна уу, допамин уу? 💬',tq:-1,next:['Сингапур хэрхэн','баян улс',' болсон бэ?']});},
});
SC.c0b1.sting=true;SC.c7b1.nocap=false;
SC.c1b0.mood=BLU;SC.c1b0.moodOp=.13;SC.c1b1.mood=BLU;SC.c1b1.moodOp=.14;SC.c3b1.mood=BLU;SC.c3b1.moodOp=.10;
SC.c4b1.mood='#FFB020';SC.c4b1.moodOp=.10;SC.c5b0.mood=RED;SC.c5b0.moodOp=.14;
SC.c6b0.mood=GREEN;SC.c6b0.moodOp=.08;SC.c6b1.mood=GREEN;SC.c6b1.moodOp=.08;SC.c7b0.mood=BLU;SC.c7b0.moodOp=.13;
