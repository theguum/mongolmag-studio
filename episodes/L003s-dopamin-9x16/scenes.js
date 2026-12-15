// L003s — 9:16 summary of "Допамин чамайг хэрхэн удирддаг вэ?"  — design v3 (engine/short3.html; "engine":"v3" in script.json)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const CARD=(x,y,w,h,k,inner,r=30,extra='')=>`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;${extra};${ap(k)}">${inner}</div>`;
const EMO=(x,y,s,e,k=1,extra='')=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1;${extra};${ap(k)}">${e}</div>`;
const BADGE=(col,ch,k)=>`<div style="position:absolute;right:26px;top:20px;width:72px;height:72px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:800;opacity:${eo(k)};transform:scale(${lerp(.5,1,eo(k))})">${ch}</div>`;
const NUM=n=>n.toLocaleString('en').replace(/,/g,' ');
const PHONE=(x,y,w,h,inner,k=1)=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${w*0.13}px;background:#07070a;box-shadow:inset 0 0 0 3px rgba(255,255,255,.22),0 30px 80px rgba(0,0,0,.6),0 0 70px rgba(255,31,31,.14);overflow:hidden;${ap(k,30)}">
 <div style="position:absolute;left:50%;top:18px;width:${w*0.3}px;height:28px;margin-left:-${w*0.15}px;border-radius:20px;background:#000;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)"></div>${inner}</div>`;
const NT=[['💬','Шинэ мессеж (3)'],['❤️','24 хүн лайк дарлаа'],['🎬','Чамд зориулсан видео'],['👥','Найзын хүсэлт'],['🔥','Одоо трэнд'],['📣','Шууд дамжуулалт'],['💬','Шинэ сэтгэгдэл'],['❤️','Шинэ лайк'],['🎬','Шинэ видео'],['👥','Чамайг тэмдэглэлээ'],['🔥','Бүү алдаарай!'],['💬','Хаана байна?']];
// notifications pouring into a phone, faster and faster
function STREAM(t){
  const ph=1.1*t+0.3*t*t,m=Math.floor(ph),s=eo(clamp((ph-m)*3));
  let h=`<div style="position:absolute;left:0;right:0;top:66px;text-align:center;font-size:58px;font-weight:300;letter-spacing:-.02em">21:47</div>`;
  for(let j=0;j<6;j++){const i=m-j;if(i<0)break;const [ic,tx]=NT[i%NT.length];
    h+=`<div style="position:absolute;left:14px;right:14px;top:${170+(j-1+s)*98}px;height:86px;border-radius:20px;background:rgba(255,255,255,.11);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);display:flex;align-items:center;gap:12px;padding:0 14px;opacity:${j==0?s:1}"><div style="font-size:36px">${ic}</div><div style="flex:1;font-size:21px;font-weight:600;white-space:nowrap;overflow:hidden">${tx}</div><div style="font-size:16px;opacity:.55">одоо</div></div>`;}
  return h;
}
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
  return `<svg class="a" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 0 18px rgba(47,140,255,.6))" width="1080" height="1920">
   <path d="${ring}" ${st} ${dash(k*3)}/><path d="${inner}" ${st} stroke-opacity=".8" ${dash(k*3-1)}/>
   <path d="${chain}" ${st} ${dash(k*3-1.2)}/><path d="${b1}" ${st} ${dash(k*3-1.5)}/><path d="${b2}" ${st} ${dash(k*3-1.5)}/>
   <g font-family="Inter" font-weight="700" font-size="${34*s}" fill="#8FD3FF" opacity="${clamp(k*3-2)}">
    <text x="${v0[0]+L*2.6+10}" y="${v0[1]-L*0.5+12*s}">NH₂</text>
    <text x="${oh1[0]-L-10}" y="${oh1[1]+12*s}" text-anchor="end">HO</text>
    <text x="${oh2[0]-L*0.5-8}" y="${oh2[1]-L*0.87-4}" text-anchor="end">HO</text></g></svg>`;
}
// dopamine activity graph: curves [{c:[[pos,amp]],col,op,k,seed}], marks [[pos,emoji]]
function GRAPH(x,y,w,h,curves,marks,k){
  const base=h*0.6;let s=`<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;${ap(k,20)}" width="${w}" height="${h}">`;
  s+=`<rect x="0" y="0" width="${w}" height="${h-70}" rx="24" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.12)"/>`;
  s+=`<line x1="20" y1="${base}" x2="${w-20}" y2="${base}" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-dasharray="10 10"/><text x="${w-24}" y="${base+34}" text-anchor="end" font-size="18" fill="rgba(255,255,255,.5)" font-family="Inter" font-weight="700" letter-spacing="2">ХЭВИЙН ТҮВШИН</text>`;
  marks.forEach(([px,lbl])=>s+=`<line x1="${px*w}" y1="16" x2="${px*w}" y2="${h-80}" stroke="rgba(255,255,255,.14)" stroke-width="2"/><text x="${px*w}" y="${h-8}" text-anchor="middle" font-size="54">${lbl}</text>`);
  curves.forEach(cv=>{const N=180,M=Math.floor(N*clamp(cv.k));if(M<2)return;let d='';
    for(let i=0;i<=M;i++){const u=0.03+0.94*i/N;let v=0;cv.c.forEach(([pc,amp,wd])=>v+=amp*Math.exp(-Math.pow((u-pc)/(wd||0.03),2)));
      v+=0.035*Math.sin(u*97+(cv.seed||0))+0.02*Math.sin(u*41+2*(cv.seed||0));d+=`${i?'L':'M'}${(u*w).toFixed(1)},${(base-v*h*0.42).toFixed(1)}`;}
    s+=`<path d="${d}" fill="none" stroke="${cv.col}" stroke-width="6" stroke-linejoin="round" opacity="${cv.op}" style="filter:drop-shadow(0 0 10px ${cv.col})"/>`;});
  return s+'</svg>';
}
// slot machine (620x400)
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
// pull-to-refresh feed (phone inner)
const PR=['❤️ 27 шинэ лайк','Шинэ зүйл алга…','🔥 Чамд таарах видео','Шинэ зүйл алга…','💬 2 сэтгэгдэл','❤️ 3 шинэ лайк'];
function FEED(t){
  const cyc=2.4,ci=Math.floor(t/cyc),u=t-ci*cyc,pull=u<0.5?eo(u/0.5)*90:u<1.1?90:90*(1-eo((u-1.1)/0.3));
  const msg=PR[ci%PR.length],empty=msg.startsWith('Шинэ'),got=u>1.1;
  let s=`<div style="position:absolute;left:0;right:0;top:${70+pull*0.4}px;text-align:center;opacity:${u<1.25&&u>0.05?1:0}"><svg width="54" height="54" viewBox="0 0 54 54" style="transform:rotate(${t*420}deg)"><circle cx="27" cy="27" r="20" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="5" stroke-dasharray="90 40" stroke-linecap="round"/></svg></div>`;
  if(u<0.6)s+=`<div style="position:absolute;left:160px;top:${200+pull*1.6}px;font-size:70px;opacity:${1-eo((u-0.4)/0.2)}">👆</div>`;
  s+=`<div style="position:absolute;left:20px;right:20px;top:${150+pull}px">`;
  if(got)s+=`<div style="height:110px;border-radius:22px;margin-bottom:16px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;background:${empty?'rgba(255,255,255,.06)':'rgba(255,31,31,.22)'};box-shadow:inset 0 0 0 1px ${empty?'rgba(255,255,255,.14)':'rgba(255,31,31,.65)'};opacity:${eo((u-1.1)/0.3)}">${msg}</div>`;
  for(let i=0;i<4;i++)s+=`<div style="height:120px;border-radius:22px;margin-bottom:16px;background:rgba(255,255,255,.06)"></div>`;
  return s+'</div>';
}
function GEAR(cx,cy,R,rot,k){const n=12,w=2*Math.PI/n,r1=R,r2=R*0.8,p=[];
  for(let i=0;i<n;i++){const a=i*w;[[r2,a-0.5*w],[r1,a-0.28*w],[r1,a+0.28*w],[r2,a+0.5*w]].forEach(([r,an])=>p.push(`${(r*Math.cos(an)).toFixed(1)},${(r*Math.sin(an)).toFixed(1)}`));}
  return `<svg class="a" style="left:${cx-R-30}px;top:${cy-R-30}px;overflow:visible;${ap(k,20)}" width="${2*R+60}" height="${2*R+60}"><g transform="translate(${R+30},${R+30}) rotate(${rot})"><polygon points="${p.join(' ')}" fill="rgba(47,140,255,.16)" stroke="#8FD3FF" stroke-width="6" stroke-linejoin="round" style="filter:drop-shadow(0 0 24px rgba(47,140,255,.6))"/><circle r="${R*0.36}" fill="#07090d" stroke="#8FD3FF" stroke-width="6"/></g></svg>`;}
function PRESS(t,t0){if(t<t0)return 0;let ph=0;for(let u=t0;u<t;u+=0.05)ph+=lerp(0.9,3.6,eo((u-t0)/5))*0.05;return ph;}

Object.assign(scenes,{
hook(t,d,si){
  const ta=W(si,'америкт'),tk=W(si,'хоёр');
  const A=1-eo((t-tk+0.35)/0.3),n=Math.round(200*eio((t-tk)/1.2));
  let h=`<div class="a" style="left:0;top:0;opacity:${A}">${TITLE(t,84,350,[['Утсаа','lt',62,'',0.1],['ХЭДЭН','bd',140,'',0.3],['УДАА','bd',140,'',0.5],['шалгасан бэ?','lt',58,'',0.8]])}</div>`;
  h+=TITLE(t-tk+0.15,84,350,[['Өдөрт','lt',62,'',0],[`~${n}`,'bd',210,`color:${RED}`,0.1],['УДАА','bd',140,'',0.3],['утсаа шалгадаг','lt',52,'',0.5]]);
  h+=PHONE(650,340,350,720,STREAM(t),t/0.5);
  h+=pill(84,1390,'АНУ · 2024 оны судалгаа',(t-ta)/0.4);
  return h;
},
mol(t,d,si){
  const td=W(si,'допамин'),gl=eo((t-td)/0.5);
  let h=TITLE(t,84,350,[['Тархин дахь','lt',62,'',0.1],['ЖИЖИГ МОЛЕКУЛ','bd',100,'',0.5]]);
  h+=`<div class="a" style="left:0;top:0;filter:drop-shadow(0 0 ${30*gl}px rgba(79,182,255,.8))">${MOL(440,810,1.55,eo((t-0.3)/2.4))}</div>`;
  h+=`<div class="a bd" style="left:0;right:0;text-align:center;top:965px;font-size:150px;line-height:1;${BLUE};${ap((t-td)/0.4)}">ДОПАМИН</div>`;
  h+=pill(84,1390,'C₈H₁₁NO₂ · тархины химийн элч',(t-td-0.4)/0.4,BLU);
  return h;
},
want(t,d,si){
  const tb=W(si,'баярл'),tx=W(si,'харин'),tp=W(si,'түлх'),dim=lerp(1,.45,eo((t-tx-0.3)/0.5));
  let h=TITLE(t,84,350,[['Допамин чамайг','lt',62,'',0.1],['БАЯРЛУУЛДАГГҮЙ','bd',100,'',tb]]);
  h+=CARD(84,620,430,450,(t-tb-0.3)/0.5,`<div class="meta" style="position:absolute;left:28px;top:24px;font-size:22px">ТААШААЛ</div><div style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:150px;line-height:1">😊</div><div class="bd" style="position:absolute;left:0;right:0;bottom:36px;text-align:center;font-size:46px">БАЯР</div>${BADGE(RED,'✗',(t-tb-0.7)/0.4)}`,30,`opacity:${dim}`);
  h+=CARD(566,620,430,450,(t-tx)/0.5,`<div class="meta" style="position:absolute;left:28px;top:24px;font-size:22px;color:${RED}">ХҮСЭЛ</div><div style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:120px;line-height:1.25"><span style="display:inline-block;transform:translateX(${lerp(-20,20,eo((t-tx-0.6)/1.2))}px)">🏃</span><span style="font-size:90px">🎯</span></div><div class="bd" style="position:absolute;left:0;right:0;bottom:36px;text-align:center;font-size:46px;color:${RED}">ТҮЛХЭЦ</div>${BADGE(GREEN,'✓',(t-tp)/0.4)}`,30,t>tp?'box-shadow:0 0 60px rgba(255,31,31,.35),inset 0 0 0 2px rgba(255,31,31,.8)':'');
  h+=pill(84,1390,'Допамин = хүсэл, хөдлөх түлхэц',(t-tp)/0.4);
  return h;
},
rat(t,d,si){
  const tc=W(si,'цагт'),tb=W(si,'товч'),to=W(si,'өлсөж');
  const ox=84,oy=340,ph=PRESS(t,tb),down=t>tb&&ph%1<0.35,cnt=Math.round(2000*eio((t-tc-0.2)/2.6));
  let h=CARD(ox,oy,912,640,(t-0.1)/0.5,`<div class="meta" style="position:absolute;left:30px;top:26px;font-size:22px">ХАРХ БА ТОВЧЛУУР</div><div class="meta" style="position:absolute;right:30px;bottom:26px;font-size:20px;opacity:.7">ТОВЧ = ТАРХИНД ЦАХИЛГААН ⚡</div>`,34);
  h+=`<div class="a" style="left:${ox+720}px;top:${oy+360}px;width:150px;height:60px;border-radius:14px;background:#2b2b2b;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25);${ap((t-0.4)/0.5)}"></div>
   <div class="a" style="left:${ox+745}px;top:${oy+(down?342:320)}px;width:100px;height:${down?26:46}px;border-radius:50% 50% 10px 10px;background:radial-gradient(circle at 35% 30%,#FF8A7A,#D00000 70%);box-shadow:0 0 ${down?44:18}px rgba(255,31,31,.75);${ap((t-0.4)/0.5)}"></div>`;
  const rx=ox+500+(down?36:0),ry=oy+300;
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${eo((t-0.5)/0.6)}" width="1080" height="1920"><path d="M${ox+520},${oy+70} C${ox+520},${oy+190} ${rx+70},${oy+180} ${rx+90},${ry+20}" fill="none" stroke="#8FD3FF" stroke-width="4" stroke-dasharray="1" pathLength="1" stroke-dashoffset="${1-eo((t-0.5)/1)}" style="filter:drop-shadow(0 0 8px #2F8CFF)"/></svg>`;
  h+=EMO(rx,ry,150,'🐀',(t-0.6)/0.5,'transform:scaleX(-1)');
  h+=EMO(rx+70,ry-70,70,'⚡',down?1:0,`filter:drop-shadow(0 0 20px ${GOLD})`);
  h+=`<div class="a" style="left:${ox+34}px;top:${oy+80}px;${ap((t-tc)/0.4)}"><div class="meta" style="font-size:20px">НЭГ ЦАГТ ДАРСАН</div><div class="bd" style="font-size:90px;line-height:1;color:${RED}">${NUM(cnt)}${cnt>=2000?'+':''}</div></div>`;
  h+=EMO(ox+70,oy+430,110,'🧀',(t-to)/0.5,`opacity:.75`)+`<div class="a bd" style="left:${ox+170}px;top:${oy+405}px;font-size:66px;color:${RED};${ap((t-to-0.4)/0.4)}">✗</div>`;
  h+=pill(84,1390,'Цагт хэдэн мянган удаа',(t-tc)/0.4);
  h+=pill(84,1490,'Өлсөж байсан ч хоолноос илүү товчлуур',(t-to)/0.4);
  return h;
},
expect(t,d,si){
  const th=W(si,'хүлээлт');
  let h=TITLE(t,84,350,[['Тархи ажилладаг:','lt',58,'',0.1],['ШАГНАЛ БИШ','bd',100,'opacity:.5',0.5],['ХҮЛЭЭЛТ','bd',130,`color:${RED}`,th]]);
  const A={c:[[0.62,1]],col:'#fff',op:lerp(1,.3,eo((t-th-0.4)/0.5)),k:eo(t/1.2),seed:1},B={c:[[0.25,1.05]],col:RED,op:1,k:eo((t-th)/1.0),seed:2};
  h+=GRAPH(84,660,912,450,[A,B],[[0.25,''],[0.62,'']],t/0.4);
  h+=EMO(84+.25*912-30,1046,60,'💡',(t-0.2)/0.4)+EMO(84+.62*912-30,1046,60,'🧃',(t-0.4)/0.4);   // cue, then reward
  h+=pill(84,1390,'Шагнал ирэхээс өмнө л допамин өсдөг',(t-th-0.3)/0.4,BLU);
  return h;
},
slot(t,d,si){
  const tz=W(si,'зарчм'),tn=W(si,'нийгм'),g=eo((t-tn)/0.6);
  let h=`<div class="a" style="left:${lerp(230,40,g)}px;top:${lerp(390,500,g)}px;transform:scale(${lerp(1,.6,g)});transform-origin:0 0">${SLOT(t,0,0,(t-0.05)/0.5)}</div>`;
  h+=`<div class="a bd" style="left:452px;top:540px;font-size:110px;line-height:1;${ap((t-tn-0.4)/0.4)}">=</div>`;
  h+=PHONE(610,350,390,740,FEED(Math.max(0,t-tn-0.3)),(t-tn)/0.5);
  h+=pill(84,1390,'🎰 Хожих уу, үгүй юу? Мэдэхгүй',(t-tz)/0.4);
  h+=pill(84,1490,'📱 Шинэ лайк ирэх үү? Мэдэхгүй',(t-tn-0.5)/0.4);
  return h;
},
hook2(t,d,si){
  const td=W(si,'дахин'),R=150,cx=540,cy=900,rot=t*220,e=-0.6,ex=R*Math.cos(e),ey=R*Math.sin(e),tx=-Math.sin(e),ty=Math.cos(e),nx=Math.cos(e),ny=Math.sin(e);
  let h=TITLE(t,84,350,[['Яг энэ','lt',62,'',0.05],['МЭДЭХГҮЙ','bd',150,`color:${RED}`,0.3],['БАЙДАЛ','bd',110,'',0.8]]);
  h+=`<svg class="a" style="left:${cx-R-50}px;top:${cy-R-50}px;overflow:visible;${ap((t-td+0.3)/0.4,0)}" width="${2*R+100}" height="${2*R+100}"><g transform="translate(${R+50},${R+50}) rotate(${rot})" style="filter:drop-shadow(0 0 16px ${RED})"><path d="M${R},0 A${R},${R} 0 1,1 ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round"/><polygon points="${(ex+tx*34).toFixed(1)},${(ey+ty*34).toFixed(1)} ${(ex+nx*26).toFixed(1)},${(ey+ny*26).toFixed(1)} ${(ex-nx*26).toFixed(1)},${(ey-ny*26).toFixed(1)}" fill="${RED}"/></g></svg>`;
  h+=EMO(cx-62,cy-62,124,'📱',(t-0.2)/0.4,`transform:rotate(${Math.sin(t*40)*7*eo((t-td)/0.3)}deg)`);
  h+=pill(84,1390,'↻ Өдөрт ~200 удаа',(t-td)/0.4);
  return h;
},
engine(t,d,si){
  const tm=W(si,'хөдөлгүүр'),tq=W(si,'асуулт'),tw=W(si,'хаашаа'),g=eio((t-tq+0.1)/0.7);
  // from the question on, the gear becomes the hub of a needle: up -> phone -> goal (it rests on the goal as the scene closes)
  const sw=-Math.sin(clamp((t-tw+0.2)/(d-tw+0.2))*4.712)*50;
  let h=TITLE(t,84,350,[['Допамин бол','lt',62,'',0.1],['ТААШААЛ БИШ','bd',100,'opacity:.5;text-decoration:line-through;text-decoration-thickness:6px',1.0],['ХӨДӨЛГҮҮР','bd',130,BLUE,tm]]);
  const cx=540,cy=lerp(880,1000,g),R=lerp(170,100,g),Ln=310,a=sw*Math.PI/180,nx=cx+Ln*Math.sin(a),ny=cy-Ln*Math.cos(a);
  if(g>0)h+=`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${g}" width="1080" height="1920"><path d="M${cx-300},${cy} A300,300 0 0,1 ${cx+300},${cy}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="4" stroke-dasharray="6 14"/>
    <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${RED}" stroke-width="14" stroke-linecap="round" style="filter:drop-shadow(0 0 16px ${RED})"/><circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="17" fill="#fff" style="filter:drop-shadow(0 0 12px #fff)"/></svg>`;
  h+=GEAR(cx,cy,R,t*40,(t-tm)/0.6)+EMO(cx-R*.26,cy-R*.26,R*.52,'🧠',(t-tm-0.2)/0.4);
  const lab=(x,e,tx,col,k,on)=>`<div class="a" style="left:${x-130}px;top:770px;width:260px;text-align:center;${ap(k)}"><div style="font-size:104px;line-height:1;transform:scale(${(1+.16*on).toFixed(3)});filter:drop-shadow(0 0 ${(40*on).toFixed(0)}px ${col})">${e}</div><div class="bd" style="font-size:34px;margin-top:12px;color:${col};opacity:${(.6+.4*on).toFixed(2)}">${tx}</div></div>`;
  h+=lab(190,'📱','УТАС','#fff',(t-tq-0.2)/0.4,clamp(-sw/50))+lab(890,'🎯','ЗОРИЛГО',RED,(t-tq-0.35)/0.4,clamp(sw/50));
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 4 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);}
});
scenes.hook.mood='#FF2A1A';scenes.mol.mood='#2F8CFF';scenes.mol.moodOp=.13;scenes.want.mood='#FF2A1A';scenes.rat.mood='#FF2A1A';scenes.rat.moodOp=.12;scenes.expect.mood='#FF2A1A';scenes.slot.mood='#FFB02E';scenes.slot.moodOp=.1;scenes.hook2.mood='#FF2A1A';scenes.engine.mood='#2F8CFF';scenes.engine.moodOp=.13;
