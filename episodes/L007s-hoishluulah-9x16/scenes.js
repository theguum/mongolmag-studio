// L007s — 9:16 summary of «Хүн яагаад ажлаа хойшлуулдаг вэ?»  — design v3 (engine/short3.html; "engine":"v3" in script.json)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF',PINK='#FF6FA8';
// sound cue: a pop when k crosses 0 (uses the ap() recorder), draws nothing
const POP=k=>(ap(k,0),'');
const FADE=(op,inner)=>`<div class="a" style="left:0;top:0;width:1080px;height:1920px;opacity:${clamp(op).toFixed(3)}">${inner}</div>`;
// list row (glass card 912 x hh): emoji, bold label, optional extra (badge)
const ROW=(y,hh,e,l,k,extra='',fs=46)=>V.card(84,y,912,hh,k,`<div style="position:absolute;left:32px;top:${(hh-84)/2}px;width:84px;height:84px;font-size:84px;line-height:1;filter:drop-shadow(0 8px 12px rgba(0,0,0,.4))">${e}</div><div class="bd" style="position:absolute;left:150px;top:${(hh-fs)/2}px;font-size:${fs}px;line-height:1;white-space:nowrap">${l}</div>${extra}`,32);
const BADGE=(k,col,ch,hh,sz=68)=>`<div style="position:absolute;right:28px;top:${(hh-sz)/2}px;width:${sz}px;height:${sz}px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:${Math.round(sz*.6)}px;font-weight:800;opacity:${eo(k).toFixed(3)};transform:scale(${lerp(.5,1,eo(k)).toFixed(3)});box-shadow:0 0 26px ${col}88">${ch}</div>`;
const NUMB=(n,hh)=>`<div style="position:absolute;right:28px;top:${(hh-64)/2}px;width:64px;height:64px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800">${n}</div>`;
// tile (glass card at y=600): big emoji, coloured label, optional corner badge
const TILE=(x,w,hh,e,lbl,col,k,extra='',es=190,fs=44)=>V.card(x,600,w,hh,k,`<div style="position:absolute;left:${(w-es)/2}px;top:60px;width:${es}px;height:${es}px;font-size:${es}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45))">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${60+es+44}px;text-align:center;font-size:${fs}px;line-height:1.1;color:${col}">${lbl}</div>${extra}`,40);
const CORNER=(k,col,ch)=>`<div style="position:absolute;right:20px;top:20px;width:78px;height:78px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:800;opacity:${eo(k).toFixed(3)};transform:scale(${lerp(.5,1,eo(k)).toFixed(3)});box-shadow:0 0 28px ${col}88">${ch}</div>`;
// "no" sign drawn in CSS (ring + diagonal bar); slams in as k goes 0..1
const NO=(x,y,s,k)=>{const e=eo(k),w=Math.round(s*.1);return `<div class="a" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;box-shadow:inset 0 0 0 ${w}px ${RED},0 0 46px rgba(255,31,31,.6);opacity:${e.toFixed(3)};transform:scale(${lerp(1.7,1,e).toFixed(3)})"><div style="position:absolute;left:50%;top:5%;width:${w}px;height:90%;margin-left:-${w/2}px;border-radius:6px;background:${RED};transform:rotate(-45deg)"></div></div>`;};

Object.assign(scenes,{
hook(t,d,si){
  const to=W(si,'оронд'),ts=[W(si,'өрөөгөө'),W(si,'хөргөгчөө'),W(si,'утсаа')],te=W(si,'сууж');
  let h=TITLE(t+0.4,84,330,[['Маргааш','lt',64,'',0.05],['Шалгалттай','bd',118,`color:${RED}`,0.2]]);
  // the one task that matters stays undone...
  h+=ROW(590,150,'📚','Номоо нээх',(t+0.15)/0.45,BADGE((t-to+0.1)/0.3,RED,'✗',150,76),54)+POP((t-to+0.1)/0.3);
  // ...while three easier ones get done
  [['🧹','Өрөө цэвэрлэх'],['🧊','Хөргөгч шалгах'],['📱','Утас гүйлгэх']].forEach(([e,l],i)=>{
    h+=ROW(764+i*116,104,e,l,(t-ts[i]+0.2)/0.4,BADGE((t-ts[i]-0.3)/0.3,GREEN,'✓',104),42)+POP((t-ts[i]-0.3)/0.3);});
  h+=V.chip(84,1176,'Танил санагдаж байна уу?',(t-te+0.1)/0.4,GOLD,44);
  return h;
},
lazy(t,d,si){
  const tu=W(si,'үгүй'),tsh=W(si,'шалтгаан'),tt=W(si,'тархи'),tse=W(si,'сэтгэл');
  let h=TITLE(t+0.25,84,330,[['Залхуу болохоороо юу?','lt',56,'',0.05],['Үгүй ээ','bd',130,`color:${RED}`,tu+0.1]]);
  const p=eo((t-tt+0.4)/0.35),kn=(t-tu+0.05)/0.3;
  // phase A: laziness? -> crossed out.   phase B: the real causes
  const A=V.emo(330,620,420,'😴',(t+0.1)/0.45,{bob:0})+NO(350,640,380,kn);
  const B=TILE(84,440,470,'🧠','Тархи',BLU,(t-tt+0.1)/0.4)+TILE(556,440,470,'💓','Сэтгэл хөдлөл',PINK,(t-tse+0.2)/0.4,'',190,40);
  h+=FADE(1-p,A)+FADE(p,B)+POP(kn)+POP((t-tt+0.1)/0.4)+POP((t-tse+0.2)/0.4);
  h+=V.chip(84,1388,'Шалтгаан нь залхуурал биш',(t-tsh)/0.4,GOLD,40);
  return h;
},
emo(t,d,si){
  const tc=W(si,'цагаа'),tb=W(si,'биш'),ty=W(si,'юм');
  let h=TITLE(t+0.25,84,330,[['Хойшлуулах нь','lt',60,'',0.05],['Цагийн асуудал биш','bd',72,`color:${RED}`,tc-0.15]]);
  const p=eo((t-tc+0.55)/0.35),x=eo((t-tb+0.05)/0.3);
  // phase A — who says it
  const A=V.card(84,600,912,470,(t+0.1)/0.45,`<div style="position:absolute;left:50px;top:140px;width:190px;height:190px;font-size:190px;line-height:1;filter:drop-shadow(0 12px 18px rgba(0,0,0,.45))">🇨🇦</div>
    <div class="meta" style="position:absolute;left:380px;top:120px;font-size:26px">Канадын судлаач</div>
    <div class="bd" style="position:absolute;left:380px;top:170px;font-size:70px;line-height:1.05">Тимоти<br>Пичил</div>
    <div style="position:absolute;left:380px;top:346px;font-size:38px;font-weight:300;line-height:1;opacity:.85">«Хойшлуулах нь…»</div>`,40);
  // phase B — not time management, but emotion regulation
  const B=FADE(1-.5*x,TILE(84,440,470,'⏰','Цагаа<br>зохицуулах','#fff',(t-tc+0.3)/0.45,CORNER((t-tb+0.05)/0.3,RED,'✗'),190,40))
    +TILE(556,440,470,'💓','Сэтгэл хөдлөлөө<br>зохицуулах',PINK,(t-tb-0.35)/0.45,CORNER((t-ty+0.1)/0.3,GREEN,'✓'),190,40);
  h+=FADE(1-p,A)+FADE(p,B)+POP((t-tb+0.05)/0.3)+POP((t-ty+0.1)/0.3);
  h+=V.chip(84,1388,'Цаг биш — сэтгэл хөдлөл',(t-ty+0.3)/0.4,GOLD,42);
  return h;
},
loop(t,d,si){
  const tm=W(si,'таагүй'),tx=W(si,'салахыг'),tu=W(si,'утсаа'),ta=W(si,'алга'),ts=W(si,'сайхан');
  let h=TITLE(t+0.25,84,330,[['Тархи таагүй мэдрэмжээс','lt',50,'',0.05],['Салахыг хүснэ','bd',100,`color:${GOLD}`,tx-0.15]]);
  const p=eo((t-tu+0.8)/0.35),gone=eo((t-ta)/0.4);
  // phase A — the unpleasant feeling, big
  const A=V.emo(340,610,400,'😣',(t+0.1)/0.45,{bob:0,glow:'rgba(255,60,40,.3)'})
    +`<div class="a bd" style="left:0;width:1080px;top:1030px;text-align:center;font-size:54px;line-height:1;color:${RED};${ap((t-tm+0.2)/0.4,0)}">Таагүй мэдрэмж</div>`;
  // phase B — the loop: feeling -> phone -> brief relief
  const B=FADE(1-.55*gone,TILE(84,280,470,'😣','Таагүй<br>мэдрэмж',RED,1,'',170,34))
    +TILE(400,280,470,'📱','Утсаа<br>авна',BLU,(t-tu+0.2)/0.4,'',170,34)+TILE(716,280,470,'😌','Түр зуур<br>сайхан',GREEN,(t-ts+0.3)/0.4,'',170,34)
    +[[364,tu],[680,ts]].map(([x,tt])=>`<div class="a bd" style="left:${x}px;width:36px;top:800px;text-align:center;font-size:50px;line-height:1;${ap((t-tt+0.1)/0.3,0)}">›</div>`).join('');
  h+=FADE(1-p,A)+FADE(p,B)+POP((t-tu+0.2)/0.4)+POP((t-ts+0.3)/0.4);
  h+=V.chip(84,1388,'Тархи үүнийг шагнал гэж ойлгоно',(t-ts-0.3)/0.4,GOLD,38);
  return h;
},
fix(t,d,si){
  const c=[W(si,'уруу'),W(si,'тодорхой'),W(si,'жижигхэн'),W(si,'алдсан')];
  let h=TITLE(t+0.25,84,330,[['Тэгвэл яах вэ?','lt',60,'',0.05],['4 арга','bd',130,`color:${GREEN}`,0.2]]);
  [['🔒','Уруу татах зүйлээ холдуул'],['🗓️','Тодорхой төлөвлө'],['👟','Жижигхэн эхэл'],['🤍','Өөрийгөө уучил']].forEach(([e,l],i)=>{
    h+=ROW(590+i*128,116,e,l,(t-c[i]+0.25)/0.4,NUMB(i+1,116),i?46:36)+POP((t-c[i]+0.25)/0.4);});
  h+=V.chip(84,1388,'Дэлгэрэнгүй нь бүтэн бичлэгт',(t-c[3]-1.0)/0.4,GREEN,40);
  return h;
},
five(t,d,si){
  const th=W(si,'хойшлуулаад'),tf=W(si,'таван');
  let h=TITLE(t+0.25,84,330,[['Энэ бичлэг дуусмагц','lt',56,'',0.05],['5 минут л','bd',150,`color:${GOLD}`,tf-0.2]]);
  const run=clamp((t-tf)/2.0);
  h+=`<div class="a" style="left:300px;top:610px;width:480px;height:480px;${ap((t+0.1)/0.45,30)}"><svg viewBox="0 0 480 480" width="480" height="480"><circle cx="240" cy="240" r="205" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.16)" stroke-width="22"/><circle cx="240" cy="240" r="205" fill="none" stroke="${GOLD}" stroke-width="22" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1-run).toFixed(3)}" transform="rotate(-90 240 240)" style="filter:drop-shadow(0 0 16px ${GOLD})"/></svg>
    <div class="bd" style="position:absolute;left:0;right:0;top:172px;text-align:center;font-size:136px;line-height:1">5:00</div></div>`+POP((t-tf)/0.3);
  h+=V.chip(84,1388,'Хойшлуулаад байгаа тэр ажлаа',(t-th+0.1)/0.4,GOLD,40);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 7 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);},
});
scenes.hook.mood='#C00000';scenes.hook.moodOp=.16;scenes.lazy.mood='#1E5BFF';scenes.lazy.moodOp=.12;scenes.emo.mood='#C00000';scenes.emo.moodOp=.14;scenes.loop.mood='#7B4DFF';scenes.loop.moodOp=.12;scenes.fix.mood='#1f9a50';scenes.fix.moodOp=.12;scenes.five.mood='#B8860B';scenes.five.moodOp=.14;
