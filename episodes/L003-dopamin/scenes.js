// L003 — Допамин бидний амьдралыг хэрхэн удирддаг вэ?  (16:9 scenes for engine/long/long.html)
const GREEN='#3BD16F',GOLD='#FFD21A';
const CARD=(x,y,w,h,k,inner,r=30,extra='')=>`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;${extra};${ap(k)}">${inner}</div>`;
const EMO=(x,y,s,e,k=1,extra='')=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1;${extra};${ap(k)}">${e}</div>`;
const LIKESUB=(t,tl,tsb,x,y)=>{const pl=1+0.12*Math.exp(-Math.pow((t-tl-0.25)*7,2)),ps=1+0.12*Math.exp(-Math.pow((t-tsb-0.3)*7,2)),sub=t>tsb+0.3;
  return `<div class="a" style="left:${x}px;top:${y}px;display:flex;gap:24px;${ap((t-tl+0.3)/0.4)}">
   <div class="lg" style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;transform:scale(${pl});${t>tl+0.25?'background:rgba(255,255,255,.22)':''}">👍 ЛАЙК</div>
   <div style="position:relative;border-radius:999px;padding:18px 34px;font-size:34px;font-weight:800;transform:scale(${ps});background:${sub?'#2a2a2a':'radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%)'};box-shadow:${sub?'inset 0 0 0 1.5px rgba(255,255,255,.4)':'0 0 40px rgba(255,30,20,.55)'}">${sub?'🔔 SUBSCRIBED':'SUBSCRIBE'}</div></div>`;};
// phone frame
const PHONE=(x,y,w,h,inner,k=1)=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${w*0.13}px;background:#07070a;box-shadow:inset 0 0 0 3px rgba(255,255,255,.22),0 30px 80px rgba(0,0,0,.6),0 0 70px rgba(255,31,31,.14);overflow:hidden;${ap(k,30)}">
 <div style="position:absolute;left:50%;top:18px;width:${w*0.3}px;height:30px;margin-left:-${w*0.15}px;border-radius:20px;background:#000;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)"></div>${inner}</div>`;
const NOTIF=(y,ic,tx,k)=>`<div style="position:absolute;left:18px;right:18px;top:${y}px;height:90px;border-radius:22px;background:rgba(255,255,255,.10);box-shadow:inset 0 0 0 1px rgba(255,255,255,.13);display:flex;align-items:center;gap:16px;padding:0 18px;opacity:${eo(k)};transform:translateY(${(1-eo(k))*-30}px)"><div style="font-size:40px">${ic}</div><div style="flex:1;font-size:24px;font-weight:600;white-space:nowrap;overflow:hidden">${tx}</div><div style="font-size:18px;opacity:.55">одоо</div></div>`;
const NT=[['💬','Шинэ мессеж (3)'],['❤️','24 хүн лайк дарлаа'],['🎬','Чамд зориулсан видео'],['👥','Найзын хүсэлт'],['🔥','Одоо трэнд болж байна'],['📣','Шууд дамжуулалт эхэллээ'],['💬','Шинэ сэтгэгдэл'],['❤️','Шинэ лайк'],['🎬','Шинэ видео'],['👥','Чамайг тэмдэглэлээ'],['🔥','Бүү алдаарай!'],['💬','Хаана байна?'],['❤️','12 шинэ лайк'],['📣','Шинэ пост'],['🎬','Богино видео'],['🔥','Трэнд'],['💬','Мессеж'],['❤️','Лайк'],['👥','Хүсэлт'],['🎬','Видео']];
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
  return `<svg class="a" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 0 18px rgba(47,140,255,.6))" width="1920" height="1080">
   <path d="${ring}" ${st} ${dash(k*3)}/><path d="${inner}" ${st} stroke-opacity=".8" ${dash(k*3-1)}/>
   <path d="${chain}" ${st} ${dash(k*3-1.2)}/><path d="${b1}" ${st} ${dash(k*3-1.5)}/><path d="${b2}" ${st} ${dash(k*3-1.5)}/>
   <g font-family="Inter" font-weight="700" font-size="${34*s}" fill="#8FD3FF" opacity="${clamp(k*3-2)}">
    <text x="${v0[0]+L*2.6+10}" y="${v0[1]-L*0.5+12*s}">NH₂</text>
    <text x="${oh1[0]-L-10}" y="${oh1[1]+12*s}" text-anchor="end">HO</text>
    <text x="${oh2[0]-L*0.5-8}" y="${oh2[1]-L*0.87-4}" text-anchor="end">HO</text></g></svg>`;
}
// lab graph: curves [{c:[[pos,amp,width]],col,op,k,seed}], marks [[pos,label]]
function GRAPH(x,y,w,h,curves,marks,k){
  const base=h*0.6;let s=`<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;${ap(k,20)}" width="${w}" height="${h}">`;
  s+=`<rect x="0" y="0" width="${w}" height="${h-70}" rx="24" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.12)"/>`;
  s+=`<line x1="20" y1="${base}" x2="${w-20}" y2="${base}" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-dasharray="10 10"/><text x="${w-24}" y="${base+34}" text-anchor="end" font-size="18" fill="rgba(255,255,255,.5)" font-family="Inter" font-weight="700" letter-spacing="2">ХЭВИЙН ТҮВШИН</text>`;
  marks.forEach(([px,lbl])=>s+=`<line x1="${px*w}" y1="16" x2="${px*w}" y2="${h-80}" stroke="rgba(255,255,255,.14)" stroke-width="2"/><text x="${px*w}" y="${h-8}" text-anchor="middle" font-size="54">${lbl}</text>`);
  curves.forEach(cv=>{const N=180,M=Math.floor(N*clamp(cv.k));if(M<2)return;let d='';
    for(let i=0;i<=M;i++){const u=0.03+0.94*i/N;let v=0;cv.c.forEach(([pc,amp,wd])=>v+=amp*Math.exp(-Math.pow((u-pc)/(wd||0.022),2)));
      v+=0.035*Math.sin(u*97+(cv.seed||0))+0.02*Math.sin(u*41+2*(cv.seed||0));d+=`${i?'L':'M'}${(u*w).toFixed(1)},${(base-v*h*0.42).toFixed(1)}`;}
    s+=`<path d="${d}" fill="none" stroke="${cv.col}" stroke-width="5" stroke-linejoin="round" opacity="${cv.op}" style="filter:drop-shadow(0 0 10px ${cv.col})"/>`;});
  return s+'</svg>';
}
// slot machine
const SYM=['🍒','🔔','⭐','💎','🍋','🍀'];
function SLOT(t,x,y,k){
  const cyc=3.2,ci=Math.floor(t/cyc),u=t-ci*cyc,win=ci%3==1;
  let reels='';[0,1,2].forEach(j=>{const spin=u<1.0+j*0.45;const idx=spin?Math.floor(t*14+j*5)%SYM.length:(win?0:(ci*7+j*3+j*j+1)%SYM.length);
    reels+=`<div style="width:150px;height:170px;border-radius:18px;background:#f4f0e8;display:flex;align-items:center;justify-content:center;font-size:96px;${spin?'filter:blur(1.5px)':''};box-shadow:inset 0 0 0 4px rgba(0,0,0,.25)">${SYM[idx]}</div>`;});
  const lit=win&&u>2.0;
  return `<div class="a" style="left:${x}px;top:${y}px;width:620px;height:400px;border-radius:40px;background:linear-gradient(160deg,#3a0d0d,#140404);box-shadow:inset 0 0 0 3px ${lit?GOLD:'rgba(255,31,31,.6)'},0 0 ${lit?80:40}px ${lit?'rgba(255,210,26,.45)':'rgba(255,31,31,.35)'};${ap(k,30)}">
   <div class="bd" style="position:absolute;left:0;right:0;top:24px;text-align:center;font-size:34px;letter-spacing:.2em;color:${lit?GOLD:'#ff8a80'}">${lit?'ХОЖЛОО!':'КАЗИНО'}</div>
   <div style="position:absolute;left:55px;top:96px;display:flex;gap:30px">${reels}</div>
   <div style="position:absolute;left:0;right:0;bottom:28px;text-align:center;font-size:24px;opacity:.7">ДАХИН ЭРГҮҮЛЭХ ҮҮ?</div></div>`;
}
// pull-to-refresh feed
const PR=['❤️ 27 шинэ лайк','Шинэ зүйл алга…','🔥 Чамд таарах видео','Шинэ зүйл алга…','💬 2 сэтгэгдэл','❤️ 3 шинэ лайк'];
function FEED(t){
  const cyc=2.4,ci=Math.floor(t/cyc),u=t-ci*cyc,pull=u<0.5?eo(u/0.5)*90:u<1.1?90:90*(1-eo((u-1.1)/0.3));
  const msg=PR[ci%PR.length],empty=msg.startsWith('Шинэ'),got=u>1.1;
  let s=`<div style="position:absolute;left:0;right:0;top:${70+pull*0.4}px;text-align:center;opacity:${u<1.25&&u>0.05?1:0}"><svg width="54" height="54" viewBox="0 0 54 54" style="transform:rotate(${t*420}deg)"><circle cx="27" cy="27" r="20" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="5" stroke-dasharray="90 40" stroke-linecap="round"/></svg></div>`;
  if(u<0.6)s+=`<div style="position:absolute;left:180px;top:${200+pull*1.6}px;font-size:70px;opacity:${1-eo((u-0.4)/0.2)}">👆</div>`;
  s+=`<div style="position:absolute;left:20px;right:20px;top:${150+pull}px">`;
  if(got)s+=`<div style="height:110px;border-radius:22px;margin-bottom:16px;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:700;background:${empty?'rgba(255,255,255,.06)':'rgba(255,31,31,.22)'};box-shadow:inset 0 0 0 1px ${empty?'rgba(255,255,255,.14)':'rgba(255,31,31,.65)'};opacity:${eo((u-1.1)/0.3)}">${msg}</div>`;
  for(let i=0;i<4;i++)s+=`<div style="height:120px;border-radius:22px;margin-bottom:16px;background:rgba(255,255,255,.06)"></div>`;
  return s+'</div>';
}
// people icons
const PPL=(x,y,n,lit,k)=>{let s=`<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;${ap(k)}" width="${n*90}" height="120">`;
  for(let i=0;i<n;i++){const c=i<lit?RED:'rgba(255,255,255,.25)';s+=`<circle cx="${i*90+40}" cy="26" r="22" fill="${c}"/><path d="M${i*90+6},116 Q${i*90+6},58 ${i*90+40},58 Q${i*90+74},58 ${i*90+74},116Z" fill="${c}"/>`;}
  return s+'</svg>';};
// receptor panel: n receptors on a membrane
function RECEPT(x,y,w,h,n,lbl,col,k,t){
  let s=`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:28px;${ap(k)}"><div class="meta" style="position:absolute;left:28px;top:22px;font-size:22px;color:${col}">${lbl}</div>
   <svg style="position:absolute;left:0;top:0" width="${w}" height="${h}"><rect x="20" y="${h-120}" width="${w-40}" height="44" rx="22" fill="rgba(255,255,255,.12)"/>`;
  const gap=(w-80)/Math.max(n,1);
  for(let i=0;i<n;i++){const cx=40+gap*(i+0.5),cy=h-120;s+=`<path d="M${cx-16},${cy-34} L${cx-16},${cy} L${cx+16},${cy} L${cx+16},${cy-34}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`;}
  for(let i=0;i<9;i++){const px=40+((i*97)%(w-80)),py=90+((t*60+i*53)%(h-240));s+=`<circle cx="${px}" cy="${py}" r="9" fill="#8FD3FF" opacity=".75"/>`;}
  return s+`</svg><div class="bd" style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:30px">${n} хүлээн авагч</div></div>`;
}
function SEESAW(cx,cy,ang,k){const L=330,a=ang*Math.PI/180,lx=cx-L*Math.cos(a),ly=cy-L*Math.sin(a),rx=cx+L*Math.cos(a),ry=cy+L*Math.sin(a);
  return `<svg class="a" style="left:0;top:0;overflow:visible;${ap(k)}" width="1920" height="1080"><polygon points="${cx},${cy} ${cx-60},${cy+150} ${cx+60},${cy+150}" fill="rgba(255,255,255,.18)"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="14" fill="#fff"/></svg>
  <div class="a" style="left:${lx-130}px;top:${ly-118}px;width:260px;text-align:center;font-size:90px;line-height:1;${ap(k)}">📱🍬</div><div class="a bd" style="left:${lx-150}px;top:${ly+26}px;width:300px;text-align:center;font-size:32px;color:${RED};${ap(k)}">Хурдан шагнал</div>
  <div class="a" style="left:${rx-130}px;top:${ry-118}px;width:260px;text-align:center;font-size:90px;line-height:1;opacity:.6;${ap(k)}">📚💪</div><div class="a bd" style="left:${rx-160}px;top:${ry+26}px;width:320px;text-align:center;font-size:32px;opacity:.75;${ap(k)}">Удаан, хэцүү ажил</div>`;}
const TIPS=[['🔕','Мэдэгдлээ унтраа'],['👣','Жижиг алхам'],['⏳','Шагналаа хойшлуул'],['📵','Утсаа бүү шүүр']];
function TIPROW(t,cur,times){
  return TIPS.map(([e,l],i)=>{const on=eo((t-times[i])/0.4),act=i==cur&&t>=times[i],done=i<cur;
    return `<div class="lg a" style="left:${120+i*430}px;top:650px;width:390px;height:240px;border-radius:28px;opacity:${lerp(.3,1,on)};transform:scale(${act?1.03:1});${act?'box-shadow:0 0 60px rgba(255,31,31,.4),inset 0 0 0 2px rgba(255,31,31,.85);':''}">
     <div class="meta" style="position:absolute;left:28px;top:22px;font-size:22px">${String(i+1).padStart(2,'0')}</div>
     ${done?`<div style="position:absolute;right:26px;top:16px;font-size:36px;font-weight:800;color:${GREEN}">✓</div>`:''}
     <div style="position:absolute;left:0;right:0;top:44px;text-align:center;font-size:88px;line-height:1;opacity:${lerp(.2,1,on)}">${on>0.01?e:'?'}</div>
     <div class="bd" style="position:absolute;left:0;right:0;bottom:30px;text-align:center;font-size:33px">${on>0.01?l:'…'}</div></div>`;}).join('');
}
function STAIRS(x,y,w,h,step,k){const n=5,sw=w/n,sh=h/n;let d=`M${x},${y+h}`;for(let i=0;i<n;i++)d+=`L${x+i*sw},${y+h-(i+1)*sh}L${x+(i+1)*sw},${y+h-(i+1)*sh}`;d+=`L${x+w},${y+h}Z`;
  let s=`<svg class="a" style="left:0;top:0;overflow:visible;${ap(k)}" width="1920" height="1080"><path d="${d}" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-linejoin="round"/>`;
  const si=Math.min(n-1,Math.floor(step)),f=step-Math.floor(step);
  for(let i=0;i<=si;i++)s+=`<text x="${x+i*sw+sw/2}" y="${y+h-(i+1)*sh-46}" text-anchor="middle" font-size="40" fill="${GOLD}" opacity="${i<si?0.55:eo(f*4)}" style="filter:drop-shadow(0 0 10px ${GOLD})">✦</text>`;
  s+=`<circle cx="${x+si*sw+sw/2}" cy="${y+h-(si+1)*sh-18}" r="18" fill="${RED}" style="filter:drop-shadow(0 0 14px ${RED})"/><text x="${x+w-10}" y="${y-24}" text-anchor="end" font-size="60">🏁</text>`;
  return s+'</svg>';}
function GEAR(cx,cy,R,rot,k){const n=12,w=2*Math.PI/n,r1=R,r2=R*0.8,p=[];
  for(let i=0;i<n;i++){const a=i*w;[[r2,a-0.5*w],[r1,a-0.28*w],[r1,a+0.28*w],[r2,a+0.5*w]].forEach(([r,an])=>p.push(`${(r*Math.cos(an)).toFixed(1)},${(r*Math.sin(an)).toFixed(1)}`));}
  return `<svg class="a" style="left:${cx-R-30}px;top:${cy-R-30}px;overflow:visible;${ap(k,20)}" width="${2*R+60}" height="${2*R+60}"><g transform="translate(${R+30},${R+30}) rotate(${rot})"><polygon points="${p.join(' ')}" fill="rgba(47,140,255,.16)" stroke="#8FD3FF" stroke-width="6" stroke-linejoin="round" style="filter:drop-shadow(0 0 24px rgba(47,140,255,.6))"/><circle r="${R*0.36}" fill="#07090d" stroke="#8FD3FF" stroke-width="6"/></g></svg>`;}
function PRESS(t,t0){if(t<t0)return 0;let ph=0;for(let u=t0;u<t;u+=0.05)ph+=lerp(0.7,3.4,eo((u-t0)/7))*0.05;return ph;}

Object.assign(SC,{
// ---------------- 0. Hook ----------------
c0b0(t,d,si){
  const th=W(si,'хоёр'),tb=W(si,'бид'),tg=W(si,'гэтэл'),tn=W(si,'нэр'),ty=W(si,'яг'),tw=W(si,'яагаад'),tm=W(si,'хамгийн'),tl=W(si,'лайк'),tsb=W(si,'субскрайб');
  const A=1-eo((t-tg)/0.5);let h='';
  if(A>0.01){
    const n=Math.max(0,Math.floor((t-0.5)/1.3)+1),f=eo(((t-0.5)/1.3-(n-1))/0.3);let inner=`<div style="position:absolute;left:0;right:0;top:64px;text-align:center;font-size:84px;font-weight:300;letter-spacing:-.02em">9:41</div>`;
    for(let j=Math.max(0,n-5);j<n;j++){const pos=n-1-j;inner+=NOTIF(190+pos*104-(j<n-1?(1-f)*104:0),NT[j%NT.length][0],NT[j%NT.length][1],j==n-1?f:1);}
    h+=`<div class="a" style="inset:0;opacity:${A}">`+PHONE(1220,140,440,790,inner,t/0.5)+
      HEAD(t,120,220,[['Чи өнөөдөр утсаа','lt',60,'',0],['ХЭДЭН УДАА','bd',140,'',0.6],['шалгасан бэ?','lt',60,'',1.1]]);
    if(th){const c=Math.round(200*eo((t-th)/1.6));
      h+=`<div class="a" style="left:120px;top:560px;${ap((t-th+0.2)/0.4,20)}"><div class="meta" style="font-size:22px">АНУ · 2024 · 1 000 ХҮНИЙ СУДАЛГАА</div><div style="display:flex;align-items:baseline;gap:20px;margin-top:6px"><span class="bd" style="font-size:150px;line-height:1;color:${RED}">≈${c}</span><span class="lt" style="font-size:46px">удаа / өдөрт</span></div></div>`;}
    if(tb)h+=pill(124,830,'Үүнийг бид өөрсдөө шийддэг үү?',(t-tb)/0.5);
    h+='</div>';}
  if(t>tg-0.1){const B=eo((t-tg)/0.5),lt=t-tg;
    h+=`<div class="a" style="inset:0;opacity:${B}">`+MOL(1470,470,1.25,eo(lt/2.4))+
      HEAD(lt,120,220,[['Тархин дахь жижиг молекул','lt',56,'',0],['ДОПАМИН','bd',170,BLUE,tn-tg+0.3]]);
    if(!tl||t<tl-0.3)[['Юу хийдэг вэ?',ty],['Яагаад хөтлөгддөг вэ?',tw],['Яаж ашиглах вэ?',tm]].forEach(([x,at],i)=>{if(at)h+=pill(124,540+i*84,`${i+1} · ${x}`,(t-at)/0.5,i==2?GREEN:RED,30);});
    h+='</div>';}
  if(tl)h+=LIKESUB(t,tl,tsb,124,700);
  return h;
},
c0b1(t,d){ // brand sting
  const s=lerp(200,520,eo(t/1.2)),o=1-eo((t-d+0.5)/0.5);
  return `<div class="a" style="inset:0;opacity:${o}"><div class="a" style="left:${960-s/2}px;top:${470-s/2}px;width:${s}px;height:${s}px">${STAR(1.3)}</div>
   <img src="../../brand/v2/logo.jpg" class="a logo" style="left:${960-150}px;top:760px;height:110px;${ap((t-0.6)/0.6)}">
   <div class="meta a" style="left:0;right:0;top:900px;text-align:center;font-size:22px;${ap((t-1.1)/0.6)}">Сониуч занг тэтгэж, оюун ухааныг сэргээнэ</div></div>`;
},
// ---------------- 1. What is dopamine ----------------
c1b0(t,d,si){
  const tt=W(si,'тархины'),te=W(si,'ердөө'),tg=W(si,'гэвч'),th=W(si,'хөдөлгөөн'),ts=W(si,'суралцах'),tk=W(si,'хүсэл');
  let h=HEAD(t,120,200,[['Химийн элч','lt',56,'',0],['ДОПАМИН','bd',140,BLUE,0.3]]);
  const A=1-eo((t-tt+0.3)/0.5);
  if(A>0.01)h+=`<div class="a" style="inset:0;opacity:${A}">${MOL(1380,450,1.25,eo(t/2.2))}<div class="meta a" style="left:1170px;top:650px;font-size:24px;${ap((t-1.6)/0.5)}">C₈H₁₁NO₂ · ДОПАМИН</div>
     <div class="a lt" style="left:120px;top:470px;font-size:40px;${ap((t-1)/0.5)}">Мэдрэлийн эс → <span style="color:#8FD3FF">допамин</span> → мэдрэлийн эс</div></div>`;
  const B=eo((t-tt)/0.5)*(1-eo((t-tg+0.2)/0.5));
  if(B>0.01)h+=`<div class="a" style="inset:0;opacity:${B}">
     <div class="a" style="left:980px;top:200px"><div class="meta" style="font-size:22px">ТАРХИНЫ МЭДРЭЛИЙН ЭС</div><div class="bd" style="font-size:120px;line-height:1.05;margin-top:6px">${Math.round(86*eo((t-tt-0.3)/1.4))} тэрбум</div></div>
     <div class="a" style="left:980px;top:440px;${ap((t-te)/0.5,20)}"><div class="meta" style="font-size:22px;color:#ff8a80">ҮҮНЭЭС ДОПАМИН ЯЛГАРУУЛДАГ НЬ</div><div class="bd" style="font-size:84px;line-height:1.1;color:${RED};margin-top:6px">хэдэн зуун мянга</div></div></div>`;
  [['🏃','Хөдөлгөөн',th],['📚','Суралцах',ts],['🔥','Хүсэл эрмэлзэл',tk]].forEach(([e,l,at],i)=>{if(!at)return;const hot=i==2&&t>at;
    h+=CARD(120+i*580,520,520,300,(t-at)/0.5,`<div style="position:absolute;left:0;right:0;top:46px;text-align:center;font-size:110px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:36px;text-align:center;font-size:44px;${hot?`color:${RED}`:''}">${l}</div>`,30,hot?'box-shadow:0 0 60px rgba(255,31,31,.45),inset 0 0 0 2px rgba(255,31,31,.75)':'');});
  return h;
},
c1b1(t,d,si){
  const tb=W(si,'буруу'),tx=W(si,'харин');
  const s=eo((t-tb-0.2)/0.6);
  let h=`<div class="a" style="left:0;right:0;top:220px;text-align:center;${ap(t/0.5,30)}"><div class="meta" style="font-size:24px">ОЛОН ХҮН ИНГЭЖ БОДДОГ</div>
    <div style="display:inline-block;position:relative;margin-top:18px"><div class="bd" style="font-size:110px;opacity:${1-0.55*s}">«Аз жаргалын даавар» 😊</div>
    <div style="position:absolute;left:-20px;top:50%;height:12px;width:calc(${s*100}% + ${s*40}px);background:${RED};border-radius:6px;box-shadow:0 0 20px ${RED}"></div></div></div>`;
  if(tb)h+=`<div class="a" style="left:0;right:0;top:430px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;font-size:30px;${ap((t-tb)/0.4)}"><i style="background:${RED};box-shadow:0 0 12px ${RED}"></i>Буруу ойлголт</div></div>`;
  if(tx)h+=`<div class="bd a" style="left:0;right:0;text-align:center;top:560px;font-size:150px;${BLUE};${ap((t-tx)/0.6,40)}">ХҮСЭЛ · ТҮЛХЭЦ</div>
    <div class="lt a" style="left:0;right:0;text-align:center;top:760px;font-size:44px;${ap((t-tx-0.8)/0.5)}">Допамин чамайг ямар нэг зүйлийн <b style="font-weight:800">төлөө хөдөлгөдөг</b></div>`;
  return h;
},
// ---------------- 2. Rat & lever ----------------
c2b0(t,d,si){
  const te=W(si,'электрод'),tt=W(si,'товчлуур'),th=W(si,'хожмын'),to=W(si,'өлсөж');
  let h=HEAD(t,120,200,[['1954 · Канад','lt',56,'',0],['ХАРХ БА','bd',110,'',0.4],['ТОВЧЛУУР','bd',110,`color:${RED}`,0.8]]);
  const ox=960,oy=200,ph=PRESS(t,tt+0.6),fr=ph%1,down=t>tt+0.6&&fr<0.35,n=Math.floor(ph);
  h+=CARD(ox,oy,840,600,(t-0.4)/0.6,`<div class="meta" style="position:absolute;left:30px;top:24px;font-size:22px">ТУРШИЛТЫН ХАЙРЦАГ</div>`,34);
  // lever on right wall
  h+=`<div class="a" style="left:${ox+640}px;top:${oy+330}px;width:150px;height:60px;border-radius:14px;background:#2b2b2b;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25);${ap((t-0.8)/0.5)}"></div>
   <div class="a" style="left:${ox+665}px;top:${oy+(down?312:290)}px;width:100px;height:${down?26:46}px;border-radius:50% 50% 10px 10px;background:radial-gradient(circle at 35% 30%,#FF8A7A,#D00000 70%);box-shadow:0 0 ${down?44:18}px rgba(255,31,31,.75);${ap((t-0.8)/0.5)}"></div>`;
  // rat + electrode
  const rx=ox+430+(down?36:0),ry=oy+300;
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${eo((t-te)/0.6)}" width="1920" height="1080"><path d="M${ox+420},${oy+70} C${ox+420},${oy+180} ${rx+70},${oy+170} ${rx+90},${ry+20}" fill="none" stroke="#8FD3FF" stroke-width="4" stroke-dasharray="1" pathLength="1" stroke-dashoffset="${1-eo((t-te)/1)}" style="filter:drop-shadow(0 0 8px #2F8CFF)"/></svg>`;
  h+=EMO(rx,ry,150,'🐀',(t-1)/0.5,'transform:scaleX(-1)');
  if(down)h+=EMO(rx+70,ry-70,70,'⚡',1,`filter:drop-shadow(0 0 20px ${GOLD})`);
  // counter
  if(t>tt)h+=`<div class="a" style="left:${ox+30}px;top:${oy+70}px;${ap((t-tt)/0.4)}"><div class="meta" style="font-size:20px">ДАРСАН</div><div class="bd" style="font-size:72px;line-height:1">${COUNT(n)}</div></div>`;
  // food ignored
  if(to)h+=EMO(ox+60,oy+430,100,'🧀',(t-to)/0.5,`opacity:.7`)+`<div class="a bd" style="left:${ox+150}px;top:${oy+410}px;font-size:60px;color:${RED};${ap((t-to-0.4)/0.4)}">✗</div>`;
  if(th)h+=pill(124,580,'Цагт хэдэн мянган удаа',(t-th)/0.5);
  if(to)h+=pill(124,660,'Өлсөж байсан ч хоолноос илүү товчлуур',(t-to)/0.5);
  return h;
},
c2b1(t,d,si){
  const tx=W(si,'харин'),tt=W(si,'тархиных'),td=W(si,'дуртай'),th=W(si,'хайж'),ta=W(si,'таалагдах');
  const dim=1-0.65*eo((t-tt)/0.6);
  let h=`<div class="a" style="left:0;top:0;opacity:${dim}">${HEAD(t,120,200,[['Эхэндээ гэж нэрлэсэн:','lt',48,'',0],['«ТААШААЛЫН ТӨВ»','bd',100,'',0.4]])}</div>`;
  if(tx)h+=pill(1240,230,'Кент Берридж · АНУ',(t-tx)/0.5,BLU,28);
  if(tt){h+=`<div class="meta a" style="left:120px;top:400px;font-size:22px;${ap((t-tt)/0.5)}">ДОПАМИН НЬ БАРАГ БҮХЭЛДЭЭ УСТГАГДСАН ХАРХ</div>`;
    h+=CARD(120,450,800,340,(t-tt-0.2)/0.5,`<div class="bd" style="position:absolute;left:34px;top:28px;font-size:40px">ТААЛАГДАХ</div><div style="position:absolute;left:0;right:0;top:110px;text-align:center;font-size:130px;line-height:1">🍬 😋</div>
      <div style="position:absolute;right:30px;top:20px;width:76px;height:76px;border-radius:50%;background:${GREEN};display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:800;opacity:${eo((t-td)/0.4)};transform:scale(${lerp(.5,1,eo((t-td)/0.4))})">✓</div>`);
    h+=CARD(1000,450,800,340,(t-tt-0.5)/0.5,`<div class="bd" style="position:absolute;left:34px;top:28px;font-size:40px">ХҮСЭХ</div><div style="position:absolute;left:0;right:0;top:110px;text-align:center;font-size:130px;line-height:1"><span style="display:inline-block;transform:scaleX(-1)">🐀</span><span style="font-size:60px;opacity:.5;vertical-align:middle"> · · · </span><span style="opacity:.6">🍬</span></div>
      <div style="position:absolute;right:30px;top:20px;width:76px;height:76px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:800;opacity:${eo((t-th)/0.4)};transform:scale(${lerp(.5,1,eo((t-th)/0.4))})">✗</div>`);}
  if(ta)h+=`<div class="a" style="left:0;right:0;top:830px;display:flex;justify-content:center"><div class="lg pg" style="position:relative;font-size:32px;${ap((t-ta)/0.5)}"><i style="background:#8FD3FF;box-shadow:0 0 12px #2F8CFF"></i>Таалагдах ≠ Хүсэх · допамин = <b style="font-weight:800;margin-left:8px">ХҮСЭХ</b></div></div>`;
  return h;
},
// ---------------- 3. Expectation ----------------
c3b0(t,d,si){
  const tg=W(si,'гэрэл'),te=W(si,'эхэндээ'),tv=W(si,'гэвч'),tl=W(si,'гэрэл',1);
  let h=HEAD(t,120,200,[['Вольфрам Шульц','lt',52,'',0],['САРМАГЧНЫ','bd',100,'',0.4],['ТУРШИЛТ','bd',100,'',0.7]]);
  h+=EMO(130,560,150,'🐒',(t-0.9)/0.5);
  if(tg)h+=`<div class="a" style="left:340px;top:585px;display:flex;align-items:center;gap:22px;font-size:96px;line-height:1;${ap((t-tg)/0.5)}"><span style="filter:drop-shadow(0 0 ${30*eo((t-tg)/0.4)}px ${GOLD})">💡</span><span style="font-size:64px;color:${RED}">→</span><span>🧃</span></div>`;
  const A={c:[[0.62,1]],col:'#fff',op:t>tl+0.8?0.3:1,k:eo((t-te)/1.6),seed:1},B={c:[[0.25,1]],col:RED,op:1,k:eo((t-tl)/1.6),seed:2};
  if(te){h+=`<div class="meta a" style="left:900px;top:170px;font-size:22px;${ap((t-te+0.5)/0.5)}">ДОПАМИНЫ ЭСИЙН ИДЭВХ</div>`;
    h+=GRAPH(900,210,900,620,[A].concat(tl?[B]:[]),[[0.25,'💡'],[0.62,'🧃']],(t-te+0.5)/0.5);
    h+=`<div class="a" style="left:900px;top:860px;display:flex;gap:40px;font-size:26px;font-weight:700">
      <div style="${ap((t-te)/0.5)}"><span style="color:#fff">━</span> Эхэндээ</div>${tl?`<div style="${ap((t-tl)/0.5)}"><span style="color:${RED}">━</span> Дүрмийг ойлгосны дараа</div>`:''}</div>`;}
  return h;
},
c3b1(t,d,si){
  const td=W(si,'доош'),tt=W(si,'тархи'),tx=W(si,'хүлээснээсээ'),tu=W(si,'дутуу');
  const A=1-eo((t-tt+0.2)/0.5);let h='';
  if(A>0.01)h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,120,200,[['Гэрэл асаад шүүс','lt',52,'',0],['ИРЭЭГҮЙ','bd',110,'',0.3],['үед…','lt',52,'',0.6]])+
    `<div class="a" style="left:120px;top:560px;display:flex;align-items:center;gap:22px;font-size:96px;line-height:1;${ap(t/0.5)}"><span style="filter:drop-shadow(0 0 30px ${GOLD})">💡</span><span style="font-size:64px;color:${RED}">→</span><span>🚫</span></div></div>`;
  if(t>tt-0.3)h+=HEAD(t-tt,120,200,[['Тархи шагнал биш,','lt',52,'',0],['ХҮЛЭЭЛТИЙН','bd',92,BLUE,0.3],['төлөө ажилладаг','lt',52,'',0.6]]);
  const B={c:[[0.25,1]],col:RED,op:0.3,k:1,seed:2},C={c:[[0.25,1],[0.62,-0.75,0.05]],col:RED,op:1,k:eo(t/1.8),seed:3};
  h+=`<div class="meta a" style="left:900px;top:170px;font-size:22px">ДОПАМИНЫ ЭСИЙН ИДЭВХ</div>`;
  h+=GRAPH(900,210,900,620,[B,C],[[0.25,'💡'],[0.62,'🚫']],1);
  if(td)h+=`<div class="a bd" style="left:1490px;top:745px;font-size:28px;color:${RED};${ap((t-td)/0.4)}">↓ хэвийнээс доош</div>`;
  if(tx)h+=pill(124,560,'Хүлээснээс илүү → баяр 😀',(t-tx)/0.5,GREEN,30);
  if(tu)h+=pill(124,650,'Хүлээснээс дутуу → урам хугарал 😞',(t-tu)/0.5,RED,30);
  return h;
},
// ---------------- 4. Uncertainty ----------------
c4b0(t,d,si){
  const tz=W(si,'заавал'),th=W(si,'хоёр'),tm=W(si,'магадлал'),tt=W(si,'тал');
  let h=HEAD(t,120,200,[['Шагнал гарах','lt',52,'',0],['МАГАДЛАЛ','bd',110,'',0.3]]);
  const vals=[['0%',0.03],['25%',0.55],['50%',1],['75%',0.55],['100%',0.07]],X0=760,BW=150,G=60,Y0=260,H=440;
  vals.forEach(([l,v],i)=>{const at=i==4?tz+0.3:tm+0.15*i;if(!tz)return;const k=eo((t-at)/0.9),bh=Math.max(6,H*v*k),hot=i==2&&t>tt,o=eo((t-at)/0.4);
    h+=`<div class="a" style="left:${X0+i*(BW+G)}px;top:${Y0+H-bh}px;width:${BW}px;height:${bh}px;border-radius:14px 14px 4px 4px;background:${hot?`linear-gradient(${RED},rgba(255,31,31,.35))`:'linear-gradient(rgba(255,255,255,.6),rgba(255,255,255,.12))'};${hot?'box-shadow:0 0 50px rgba(255,31,31,.55);':''}opacity:${o}"></div>
     <div class="bd a" style="left:${X0+i*(BW+G)}px;width:${BW}px;text-align:center;top:${Y0+H+18}px;font-size:40px;${hot?`color:${RED};`:''}opacity:${o}">${l}</div>`;});
  if(tz)h+=`<div class="meta a" style="left:${X0}px;top:${Y0-50}px;font-size:22px;${ap((t-tz)/0.5)}">ДОПАМИНЫ ЭСИЙН ИДЭВХ · ШАГНАЛ ГАРАХ МАГАДЛАЛААР</div>`;
  if(tz)h+=pill(124,560,'Заавал ирнэ → бараг идэвхгүй',(t-tz-0.6)/0.5,'#9a9a9a',28);
  if(th)h+=pill(124,640,'2003 · сармагчинтай туршилт',(t-th)/0.5,BLU,28);
  if(tt)h+=pill(124,720,'Тал тал → хамгийн удаан идэвхжинэ',(t-tt)/0.5,RED,28);
  return h;
},
c4b1(t,d,si){
  const tn=W(si,'нийгмийн'),ty=W(si,'яг',1);
  let h=HEAD(t,120,190,[['Казиногийн машин','lt',52,'',0],['= НИЙГМИЙН СҮЛЖЭЭ','bd',80,'',tn-0.1]]);
  h+=SLOT(t,120,360,(t-0.2)/0.5);
  if(tn)h+=PHONE(1250,140,440,790,FEED(Math.max(0,t-tn-0.3)),(t-tn)/0.5);
  if(ty)h+=pill(124,800,'Мэдэхгүй байдал → дахин дахин буцааж татна',(t-ty)/0.5,RED,30);
  return h;
},
// ---------------- 5. Mongolia & cheap dopamine ----------------
c5b0(t,d,si){
  const tm=W(si,'монголд'),tx=W(si,'хоёр'),td=W(si,'дөрөвний');
  const v={type:'merc',box:[[86,40],[122,53]],rect:[900,210,900,560]},k=eo((t-tm)/0.8);
  let h=MAP(v,{[MN]:{fill:RED,op:.2+.65*k,glow:22*k,stroke:'#fff',sw:2}},(P)=>LBL(P,[103,46.6],'МОНГОЛ',0,10,30,'#fff',k,'middle',800),50,{land:'rgba(255,255,255,.10)'});
  h+=HEAD(t,120,200,[['Энэ зөвхөн','lt',52,'',0],['ӨӨР ОРНЫ','bd',96,'',0.3],['асуудал биш','lt',52,'',0.6]]);
  if(tx){const c=2.7*eo((t-tx)/1.6);
    h+=`<div class="a" style="left:120px;top:470px;${ap((t-tx+0.2)/0.4,20)}"><div class="meta" style="font-size:22px">НИЙГМИЙН СҮЛЖЭЭНИЙ БҮРТГЭЛ · 2025</div><div style="display:flex;align-items:baseline;gap:18px;margin-top:6px"><span class="bd" style="font-size:150px;line-height:1;color:${RED}">${c.toFixed(1)}</span><span class="bd" style="font-size:64px">сая</span></div></div>`;}
  if(td)h+=PPL(124,710,4,3,(t-td)/0.5)+`<div class="a bd" style="left:520px;top:720px;font-size:84px;line-height:1;${ap((t-td-0.3)/0.4)}">76%<span class="lt" style="font-size:30px;margin-left:12px">хүн амын</span></div>`;
  return h;
},
c5b1(t,d,si){
  const tc=W(si,'хурдан'),tb=W(si,'богино'),tg2=W(si,'тоглоом'),te=W(si,'эд'),tm=W(si,'мансууруулах'),tu=W(si,'утас'),tg=W(si,'гэхдээ'),tw=W(si,'уйтгартай');
  let h='';const A=1-eo((t-tm+0.3)/0.5);
  if(A>0.01){h+=`<div class="a" style="inset:0;opacity:${A}">`+HEAD(t,120,200,[['ХЯМД ДОПАМИН','bd',120,'',0]]);
    [['🍬','Чихэр',0.1],['🍔','Хурдан хоол',tc],['📱','Богино видео',tb],['🎮','Тоглоом',tg2]].forEach(([e,l,at],i)=>h+=CARD(120+i*430,400,390,300,(t-at)/0.45,`<div style="position:absolute;left:0;right:0;top:46px;text-align:center;font-size:120px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;bottom:34px;text-align:center;font-size:40px">${l}</div>`));
    if(te)h+=pill(124,760,'Бага хүч → хурдан шагнал',(t-te)/0.5,GOLD,30);
    h+='</div>';}
  const B=eo((t-tm)/0.5)*(1-eo((t-tg+0.3)/0.5));
  if(B>0.01){const lt=t-tm;h+=`<div class="a" style="inset:0;opacity:${B}">`+HEAD(lt,120,200,[['Донтолт ба тархи','lt',52,'',0],['ДОПАМИНЫ','bd',90,'',0.3],['ХҮЛЭЭН АВАГЧ','bd',90,'',0.5],['ЦӨӨРДӨГ','bd',90,`color:${RED}`,1.2]])+
      RECEPT(900,220,430,460,10,'ХЭВИЙН','#8FD3FF',(lt-0.4)/0.5,t)+RECEPT(1370,220,430,460,4,'ДОНТОЛТ',RED,(lt-1.4)/0.5,t)+
      `<div class="meta a" style="left:900px;top:710px;font-size:20px;${ap((lt-2)/0.5)}">PET СУДАЛГАА · VOLKOW НАР</div>`;
    if(tu)h+=pill(124,780,'Утас, богино видео? → Судалгаа үргэлжилж байна',(t-tu)/0.5,GOLD,28);
    h+='</div>';}
  if(t>tg-0.3){const lt=t-tg;h+=HEAD(lt,120,200,[['Хурдан шагналд дассан тархинд','lt',48,'',0],['УДААН АЖИЛ','bd',100,'',0.4],['УЙТГАРТАЙ?','bd',100,`color:${RED}`,tw-tg]])+SEESAW(1340,520,-13*eio((lt-0.8)/1.6),(lt-0.3)/0.5);
    if(tw)h+=pill(124,640,'Зарим судлаачийн үзэж буйгаар',(t-tw-0.4)/0.5,'#9a9a9a',28);}
  return h;
},
// ---------------- 6. How to use it ----------------
c6b0(t,d,si){
  const tg=W(si,'гэвч'),tx=W(si,'харин'),t1=W(si,'нэгдүгээрт'),tm=W(si,'мэдэгдэл');
  const s=eo((t-tg)/0.6);
  let h=`<div class="a" style="left:120px;top:200px;${ap(t/0.5,30)}"><div class="meta" style="font-size:22px">ИХ ЯРИГДДАГ</div><div style="position:relative;display:inline-block;margin-top:10px"><div class="bd" style="font-size:100px;opacity:${1-0.5*s}">«Допамин детокс»</div><div style="position:absolute;left:-16px;top:50%;height:11px;width:calc(${s*100}% + ${s*32}px);background:${RED};border-radius:6px;box-shadow:0 0 18px ${RED}"></div></div></div>`;
  if(tg)h+=pill(124,380,'Допаминыг тархинаас гаргах боломжгүй',(t-tg-0.4)/0.5,RED,28);
  if(tx)h+=`<div class="a bd" style="left:120px;top:470px;font-size:72px;${BLUE};${ap((t-tx)/0.5,24)}">✓ Хямд өдөөлтөө цөөл</div>`;
  if(tm)h+=pill(124,570,'Мэдэгдэл бүр = тархинд асах гэрэл 💡',(t-tm)/0.5,GOLD,30);
  if(t1)h+=`<div class="a" style="inset:0;${ap((t-t1+0.4)/0.5,30)}">${TIPROW(t,0,[t1,1e9,1e9,1e9])}</div>`;
  return h;
},
c6b1(t,d,si){
  const ta=W(si,'алхам',1),t3=W(si,'гуравдугаарт'),t4=W(si,'дөрөвдүгээрт');
  const cur=t<t3?1:t<t4?2:3;let h='';
  const P2=1-eo((t-t3+0.3)/0.4),P3=eo((t-t3+0.1)/0.4)*(1-eo((t-t4+0.3)/0.4)),P4=eo((t-t4+0.1)/0.4);
  if(P2>0.01)h+=`<div class="a" style="inset:0;opacity:${P2}">`+HEAD(t,120,200,[['Том зорилго →','lt',52,'',0],['ЖИЖИГ АЛХАМ','bd',110,'',0.3]])+STAIRS(1080,230,700,360,ta?Math.min(4.99,5*eio((t-ta)/4.5)):0,(t-0.3)/0.5)+
    (ta?pill(124,450,'Алхам бүр → ахицын мэдрэмж',(t-ta)/0.5,GOLD,28):'')+'</div>';
  if(P3>0.01){const lt=t-t3,pr=eo((lt-0.6)/2.2);h+=`<div class="a" style="inset:0;opacity:${P3}">`+HEAD(lt,120,200,[['Эхлээд','lt',52,'',0],['ХЭЦҮҮ АЖИЛ,','bd',100,'',0.2],['дараа нь шагнал','lt',52,'',0.6]])+
    `<div class="a" style="left:1000px;top:250px;width:780px;display:flex;justify-content:space-between;align-items:center;font-size:140px;line-height:1;${ap((lt-0.3)/0.5)}"><span>💪</span><span style="font-size:70px;color:${RED}">→</span><span style="opacity:${lerp(.3,1,pr)};filter:drop-shadow(0 0 ${30*pr}px ${GOLD})">🎁</span></div>
     <div class="a" style="left:1000px;top:470px;width:780px;height:20px;border-radius:10px;background:rgba(255,255,255,.12);${ap((lt-0.3)/0.5)}"><div style="width:${pr*100}%;height:100%;border-radius:10px;background:linear-gradient(90deg,${RED},${GOLD})"></div></div></div>`;}
  if(P4>0.01){const lt=t-t4;h+=`<div class="a" style="inset:0;opacity:${P4}">`+HEAD(lt,120,200,[['Уйдах бүрт','lt',52,'',0],['УТСАА БҮҮ ШҮҮР','bd',100,'',0.3]])+
    `<div class="a" style="left:1240px;top:210px;font-size:220px;line-height:1;${ap((lt-0.2)/0.5)}">📱</div><div class="a" style="left:1420px;top:300px;font-size:150px;line-height:1;${ap((lt-0.7)/0.4)}">✋</div></div>`;}
  h+=TIPROW(t,cur,[-1,0,t3,t4]);
  return h;
},
// ---------------- 7. Conclusion ----------------
c7b0(t,d,si){
  const th=W(si,'хөдөлгүүр'),ta=W(si,'асуулт'),td=W(si,'дараагийн'),tb=W(si,'үүнийг'),te=W(si,'эсвэл');
  const A=1-eo((t-td+0.3)/0.5);let h='';
  if(A>0.01){const s=eo((t-th+0.6)/0.5);
    h+=`<div class="a" style="inset:0;opacity:${A}"><div class="a" style="left:120px;top:210px"><div class="lt" style="font-size:60px;${ap(t/0.5)}">Допамин бол</div>
      <div style="position:relative;display:inline-block;margin-top:14px;${ap((t-0.4)/0.5)}"><div class="bd" style="font-size:90px;opacity:${1-0.5*s}">ТААШААЛ</div><div style="position:absolute;left:-12px;top:50%;height:10px;width:calc(${s*100}% + ${s*24}px);background:${RED};border-radius:5px"></div></div>
      <div class="bd" style="font-size:150px;line-height:1.1;${BLUE};${ap((t-th)/0.5,30)}">ХӨДӨЛГҮҮР</div></div>`+
      GEAR(1460,480,230,t*30,(t-th)/0.6);
    if(ta)h+=pill(124,700,'Чи түүнийг хаашаа чиглүүлж байна?',(t-ta)/0.5,BLU,32);
    h+='</div>';}
  if(t>td-0.3){const lt=t-td;
    h+=`<div class="a" style="left:0;right:0;top:190px;text-align:center;${ap(lt/0.5)}"><div style="font-size:170px;line-height:1">📱</div><div class="lt" style="font-size:44px;margin-top:20px">Утсаа гартаа авахдаа өөрөөсөө асуу:</div></div>`;
    if(tb)h+=CARD(230,560,680,200,(t-tb)/0.5,`<div class="bd" style="position:absolute;left:0;right:0;top:64px;text-align:center;font-size:50px">🙋 Би хүсэж байна уу?</div>`,30);
    if(te)h+=CARD(1010,560,680,200,(t-te)/0.5,`<div class="bd" style="position:absolute;left:0;right:0;top:64px;text-align:center;font-size:50px;color:${RED}">🧪 Допамин хүсэж байна уу?</div>`,30,'box-shadow:0 0 60px rgba(255,31,31,.4),inset 0 0 0 2px rgba(255,31,31,.8)');}
  return h;
},
c7b1(t,d,si){
  const tm=W(si,'биднийг'),END=T.duration-T.scenes[si].start;
  const s=320*eo((t-tm+0.3)/0.8);
  if(t<END+0.3)return `<div class="lg a" style="left:120px;top:300px;width:900px;padding:34px 40px;border-radius:30px;display:flex;align-items:center;gap:26px;${ap(t/0.5)}">
      <div style="flex:1"><div class="meta" style="font-size:20px">Дараагийн бичлэг</div><div class="lt" style="font-size:40px;margin-top:12px;line-height:1.2;white-space:normal">Сингапур хэрхэн <b style="font-weight:800">баян улс</b> болсон бэ?</div></div>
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
