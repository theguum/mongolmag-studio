// L004c — «Бохь хориотой улс»: 9:16 clip cut from the long video L004 (Сингапур)  — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='КЛИП · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const POP=k=>(ap(k,0),'');
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
// "no" sign drawn in CSS (ring + diagonal bar); slams in as k goes 0..1
const NO=(x,y,s,k)=>{const e=eo(k),w=Math.round(s*.11);return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;box-shadow:inset 0 0 0 ${w}px ${RED},0 0 46px rgba(255,31,31,.6);opacity:${e.toFixed(3)};transform:scale(${lerp(1.7,1,e).toFixed(3)})"><div style="position:absolute;left:50%;top:5%;width:${w}px;height:90%;margin-left:-${w/2}px;border-radius:6px;background:${RED};transform:rotate(-45deg)"></div></div>`;};
// a pack of chewing gum
const GUM=(x,y,r=-8)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:250px;height:116px;border-radius:20px;background:linear-gradient(160deg,#FF9BC8,#F0468E 58%,#C2206A);box-shadow:inset 0 3px 0 rgba(255,255,255,.55),0 18px 28px rgba(0,0,0,.45);transform:rotate(${r}deg);overflow:hidden"><div style="position:absolute;left:0;top:0;bottom:0;width:54px;background:linear-gradient(90deg,#f4f4f8,#b9bac4)"></div><div style="position:absolute;left:54px;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:44px;letter-spacing:.08em;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25)">БОХЬ</div></div>`;
// red tag (keeps its own letter case)
const TAG=(tx,k,fs=34)=>`<div style="display:inline-flex;align-items:center;gap:${Math.round(fs*.3)}px;height:${Math.round(fs*1.7)}px;padding:0 ${Math.round(fs*.75)}px;border-radius:999px;background:${RED};font-weight:800;font-size:${fs}px;line-height:1;white-space:nowrap;box-shadow:0 0 30px rgba(255,31,31,.55);opacity:${eo(k).toFixed(3)};transform:scale(${lerp(.6,1,eo(k)).toFixed(3)});transform-origin:0 50%">${tx}</div>`;
const FADE=(op,inner)=>`<div class="a" style="left:0;top:0;width:1080px;height:1920px;opacity:${clamp(op).toFixed(3)}">${inner}</div>`;
const ICO=(e,s=140,x=60,y=50,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;

Object.assign(scenes,{
hook(t,d,si){
  const th=W(si,'хориглосон'),tg=W(si,'гудамжинд'),tt=W(si,'торгууль');
  let h=TITLE(t+0.4,84,330,[['Сингапурт','lt',60,'',0.05],['Бохь хориотой','bd',100,`color:${RED}`,0.2]]);
  const p=eo((t-tg+0.4)/0.35),kn=(t-th+0.1)/0.3;
  // phase A — the hero: a big pack of gum, then the "no" sign slams on it
  let big=LBL('Бохь худалдах')+`<div style="position:absolute;left:331px;top:176px;width:250px;height:116px;transform:scale(2.3)">${GUM(0,0)}</div>`+NO(266,44,380,kn)
    +`<div style="position:absolute;left:0;right:0;top:404px;display:flex;justify-content:center">${TAG('Хориотой',kn,46)}</div>`;
  let A=V.card(84,590,912,500,(t+0.15)/0.5,big,44,'overflow:hidden');
  // phase B — the list: gum ban + litter fine
  let a=GUM(54,62)+NO(82,22,196,1)
    +`<div class="bd" style="position:absolute;left:356px;top:58px;font-size:54px;line-height:1;white-space:nowrap">Бохь худалдах</div>
      <div style="position:absolute;left:356px;top:134px">${TAG('Хориотой',1)}</div>`;
  let b=ICO('🗑️',150,104,44)
    +`<div class="bd" style="position:absolute;left:356px;top:58px;font-size:54px;line-height:1;white-space:nowrap">Хог хаявал</div>
      <div style="position:absolute;left:356px;top:134px">${TAG('Өндөр торгууль',(t-tt+0.1)/0.3)}</div>`;
  let B=V.card(84,590,912,240,1,a,40)+V.card(84,850,912,240,(t-tg+0.2)/0.45,b,40);
  h+=FADE(1-p,A)+FADE(p,B)+POP(kn)+POP((t-tt+0.1)/0.3);
  h+=V.chip(84,1176,'⚖️ Хууль дүрэм маш хатуу',(t-0.7)/0.4,GOLD,44);
  return h;
},
s2(t,d,si){
  const tn=W(si,'мянга'),tx=W(si,'тасралтгүй'),tp=W(si,'хэвлэлийн'),tl=W(si,'хязгаарлагдмал'),ts=W(si,'шүүмжлэгддэг');
  let h=TITLE(t+0.25,84,330,[['Нэг нам','lt',60,'',0.05],['1959 оноос хойш','bd',88,`color:${GOLD}`,tn-0.15]]);
  const f=eio((t-tn)/3.2),p=eo((t-tp+0.45)/0.35);
  // timeline 1959 -> today, filling without a break
  const LINE=(x,y,w,hh,fs)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border-radius:${hh/2}px;background:rgba(255,255,255,.14)"><div style="width:${(f*100).toFixed(1)}%;height:100%;border-radius:${hh/2}px;background:linear-gradient(90deg,#B88A00,${GOLD});box-shadow:0 0 22px ${GOLD}99"></div></div>
    <div class="meta" style="position:absolute;left:${x}px;top:${y+hh+18}px;font-size:${fs}px">1959</div>
    <div class="meta" style="position:absolute;left:${x}px;width:${w}px;top:${y+hh+18}px;font-size:${fs}px;text-align:center;color:${GOLD};opacity:${eo((t-tx)/0.3).toFixed(3)}">тасралтгүй</div>
    <div class="meta" style="position:absolute;left:${x}px;width:${w}px;top:${y+hh+18}px;font-size:${fs}px;text-align:right;opacity:${eo((t-tx-0.6)/0.3).toFixed(3)}">өнөөдөр</div>`;
  // phase A — the hero: one party in power
  let A=V.card(84,590,912,500,(t+0.1)/0.5,LBL('Засгийн эрхэнд')+ICO('🏛️',240,336,70)+LINE(70,350,772,28,32),44);
  // phase B — the list: + press freedom, criticised as limited
  let a=ICO('🏛️')+`<div class="bd" style="position:absolute;left:250px;top:44px;font-size:48px;line-height:1;white-space:nowrap">Засгийн эрхэнд</div>`+LINE(250,122,610,22,26);
  const lk=eo((t-tl+0.1)/0.3);
  let b=ICO('📰',140,60,50,`filter:grayscale(${(lk*.6).toFixed(2)}) drop-shadow(0 10px 16px rgba(0,0,0,.45))`)
    +`<div style="position:absolute;left:146px;top:124px;width:84px;height:84px;font-size:84px;line-height:1;opacity:${lk.toFixed(3)};transform:scale(${lerp(.4,1,lk).toFixed(3)})">🔒</div>
    <div class="bd" style="position:absolute;left:250px;top:52px;font-size:44px;line-height:1;white-space:nowrap">Хэвлэлийн эрх чөлөө</div>
    <div style="position:absolute;left:250px;top:124px">${TAG('Хязгаарлагдмал',(t-tl+0.1)/0.3)}</div>`;
  let B=V.card(84,590,912,240,1,a,40)+V.card(84,850,912,240,(t-tp+0.2)/0.45,b,40);
  h+=FADE(1-p,A)+FADE(p,B)+POP((t-tx)/0.3)+POP((t-tl+0.1)/0.3);
  h+=V.chip(84,1388,'…гэж шүүмжлэгддэг',(t-ts+0.1)/0.4,RED,40);
  return h;
},
s3(t,d,si){
  const to=W(si,'өртөгтэй'),tm=W(si,'машин'),tz=W(si,'зөвхөн'),te=W(si,'эрхийн'),tk=W(si,'хэдэн'),tdl=W(si,'доллар');
  let h=TITLE(t+0.25,84,330,[['Амьжиргаа','lt',60,'',0.05],['Маш өндөр өртөгтэй','bd',72,`color:${RED}`,0.2]]);
  const lb=eo((t-tm+0.1)/0.35),mk=eo((t-to+0.1)/0.3)*(1-eo((t-te+0.3)/0.3)),pk=eo((t-te+0.15)/0.4);
  let c=`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px;opacity:${lb.toFixed(3)}">Машин эзэмшихийн тулд</div>`;
  c+=ICO('🚗',250,56,116);
  c+=`<div style="position:absolute;left:500px;top:130px;width:200px;height:200px;font-size:200px;line-height:1;opacity:${mk.toFixed(3)};transform:scale(${lerp(.5,1,mk).toFixed(3)}) rotate(8deg)">💸</div>`;
  c+=`<div class="bd" style="position:absolute;left:336px;top:196px;font-size:90px;line-height:1;opacity:${eo((t-tz+0.1)/0.3).toFixed(3)}">+</div>`;
  // the certificate (a sheet of paper with a seal)
  c+=`<div style="position:absolute;left:452px;top:76px;width:400px;height:300px;border-radius:18px;background:linear-gradient(170deg,#fbf6ea,#e2d7bf);box-shadow:0 20px 40px rgba(0,0,0,.5);opacity:${pk.toFixed(3)};transform:translateY(${lerp(40,0,pk).toFixed(1)}px) rotate(3deg)">
      <div style="position:absolute;left:0;right:0;top:30px;text-align:center;font-weight:800;font-size:34px;letter-spacing:.08em;color:#2a2118">ЭРХИЙН БИЧИГ</div>
      ${[98,130,162].map((y,i)=>`<div style="position:absolute;left:50px;top:${y}px;width:${[300,260,200][i]}px;height:10px;border-radius:5px;background:rgba(42,33,24,.22)"></div>`).join('')}
      <div style="position:absolute;right:34px;bottom:26px;width:86px;height:86px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF8A7A,#C00000 70%);box-shadow:0 4px 10px rgba(0,0,0,.35)"></div></div>`;
  c+=`<div style="position:absolute;left:256px;top:396px">${TAG('хэдэн арван мянган $',(t-tk+0.1)/0.35,46)}</div>`;
  h+=V.card(84,590,912,500,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-to+0.1)/0.3)+POP((t-te+0.15)/0.4)+POP((t-tk+0.1)/0.35);
  h+=V.chip(84,1388,'Зөвхөн эрхийн бичигт л',(t-tdl+0.2)/0.4,RED,40);
  return h;
},
s4(t,d,si){
  const tb=W(si,'бүх'),tc=W(si,'чадахгүй'),tu=W(si,'үүнтэй');
  let h=TITLE(t+0.25,84,330,[['Сингапурын загварыг','lt',54,'',0.05],['Хуулбарлаж чадахгүй','bd',64,`color:${GOLD}`,tb-0.1]]);
  const tile=(x,e,lbl,sub,col,k)=>V.card(x,620,400,440,k,`<div style="position:absolute;left:105px;top:60px;width:190px;height:190px;font-size:190px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45))">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:296px;text-align:center;font-size:46px;line-height:1;color:${col}">${lbl}</div><div class="meta" style="position:absolute;left:0;right:0;top:358px;text-align:center;font-size:22px;line-height:1.35">${sub}</div>`,40);
  h+=tile(84,'🇸🇬','Сингапур','хатуу хууль<br>өндөр өртөг',GOLD,(t+0.1)/0.45)+tile(596,'🌏','Бусад улс','шууд хуулбарлаж<br>чадахгүй',RED,(t-tb+0.15)/0.45);
  const x=eo((t-tc+0.1)/0.3);
  h+=`<div class="a bd" style="left:484px;width:112px;top:786px;text-align:center;font-size:96px;line-height:1;${ap((t-tb+0.3)/0.35,0)}">→</div>
    <div class="a" style="left:502px;top:800px;width:76px;height:76px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:800;opacity:${x.toFixed(3)};transform:scale(${lerp(.4,1,x).toFixed(3)});box-shadow:0 0 30px rgba(255,31,31,.65)">✗</div>`+POP((t-tc+0.1)/0.3);
  h+=V.chip(84,1388,'Амжилт үнэгүй ирээгүй',(t-tu+0.1)/0.4,GOLD,42);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 4 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);},
});
scenes.hook.mood='#FF2A1A';scenes.hook.moodOp=.13;scenes.s2.mood='#FFB02E';scenes.s2.moodOp=.12;scenes.s3.mood='#FF2A1A';scenes.s3.moodOp=.13;scenes.s4.mood='#FFB02E';scenes.s4.moodOp=.12;
