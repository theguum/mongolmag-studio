// L008s — 9:16 summary of «Улаанбаатар яагаад ийм түгжрэлтэй болсон бэ?»  — design v3 (engine/short3.html; "engine":"v3" in script.json)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='МЭДЛЭГ · МОНГОЛМААГ';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
// sound cue: a pop when k crosses 0 (uses the ap() recorder), draws nothing
const POP=k=>(ap(k,0),'');
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
// "no" sign drawn in CSS (ring + diagonal bar), positioned inside a card; slams in as k goes 0..1
const NO=(x,y,s,k)=>{const e=eo(k),w=Math.round(s*.1);return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;box-shadow:inset 0 0 0 ${w}px ${RED},0 0 46px rgba(255,31,31,.6);opacity:${e.toFixed(3)};transform:scale(${lerp(1.7,1,e).toFixed(3)})"><div style="position:absolute;left:50%;top:5%;width:${w}px;height:90%;margin-left:-${w/2}px;border-radius:6px;background:${RED};transform:rotate(-45deg)"></div></div>`;};
// half-width tile (glass card 420 x 470 at y=600): big emoji + 2-line label; dim until hk reaches 1
const HALF=(x,e,lbl,k,hk,col='#fff',extra='')=>{const g=eo(hk),o=lerp(.35,1,g).toFixed(3);return V.card(x,600,420,470,k,
  EMO(e,220,100,70,`opacity:${o};transform:scale(${lerp(.84,1,g).toFixed(3)})`)
  +`<div class="bd" style="position:absolute;left:0;right:0;top:346px;text-align:center;font-size:40px;line-height:1.1;color:${col};opacity:${o}">${lbl}</div>${extra}`,40);};
// half-width tile with a big multiplier that slams in at hk
const MULT=(x,e,nm,mul,sub,k,hk,col)=>{const g=eo(hk);return V.card(x,600,420,470,k,
  EMO(e,120,36,36)
  +`<div class="bd" style="position:absolute;left:176px;top:72px;font-size:46px;line-height:1;white-space:nowrap">${nm}</div>
    <div class="bd" style="position:absolute;left:0;right:0;top:176px;text-align:center;font-size:168px;line-height:1;opacity:${g.toFixed(3)};transform:scale(${lerp(1.5,1,g).toFixed(3)});${V.grad(col,.5)}">${mul}</div>
    <div class="lt" style="position:absolute;left:0;right:0;top:380px;text-align:center;font-size:30px;line-height:1;white-space:nowrap;opacity:${g.toFixed(3)}">${sub}</div>`,40);};
const ARROW=(k,y=797)=>{const e=eo(k);return `<div class="a" style="left:502px;top:${y}px;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#FF7A66,#E00000 70%);box-shadow:0 0 34px rgba(255,31,31,.6);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;opacity:${e.toFixed(3)};transform:scale(${lerp(.5,1,e).toFixed(3)})">→</div>`;};

Object.assign(scenes,{
hook(t,d,si){
  const ty=W(si,'есхөн'),te=W(si,'энэ'),th=W(si,'хурд');
  let h=TITLE(t+0.6,84,330,[['Улаанбаатарт оргил цагаар','lt',52,'',0.05],['Цагт 9 км','bd',140,`color:${RED}`,0.2]]);
  // two lanes: the car and the runner move at the same pace (right to left, the way the emoji face)
  const x=lerp(440,30,clamp(t/d)),g=eo((t-te+0.2)/0.4),k9=eo((t-ty+0.15)/0.3);
  const LANE=(y,e,nm,sp,op,ks,col,bob=0)=>`<div style="position:absolute;left:36px;right:36px;top:${y}px;height:160px;border-radius:28px;background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);opacity:${op.toFixed(3)}">
      <div style="position:absolute;left:24px;right:24px;bottom:20px;height:0;border-top:3px dashed rgba(255,255,255,.22)"></div>
      <div style="position:absolute;left:${x.toFixed(1)}px;top:${(12+bob).toFixed(1)}px;width:120px;height:120px;font-size:120px;line-height:1;filter:drop-shadow(0 8px 12px rgba(0,0,0,.45))">${e}</div>
      <div class="meta" style="position:absolute;right:28px;top:28px;font-size:24px">${nm}</div>
      <div class="bd" style="position:absolute;right:26px;top:68px;font-size:50px;line-height:1;white-space:nowrap;color:${col};opacity:${ks.toFixed(3)}">${sp}</div></div>`;
  let c=LBL('Оргил цагийн дундаж хурд')
    +LANE(76,'🚗','Машин','9 км/цаг',1,Math.max(k9,.25),RED)
    +LANE(256,'🏃','Гүйж яваа хүн','≈ 9 км/цаг',lerp(.3,1,g),g,GOLD,Math.sin(t*9)*5);
  h+=V.card(84,600,912,470,(t+0.6)/0.5,c,44)+POP((t-ty+0.15)/0.3)+POP((t-te+0.2)/0.4);
  h+=V.chip(84,1388,'Машин = гүйж яваа хүн',(t-th+0.1)/0.4,GOLD,44);
  return h;
},
why(t,d,si){
  const tj=W(si,'жолооч'),tb=W(si,'биш');
  let h=TITLE(t+0.25,84,330,[['Улаанбаатар яагаад','lt',60,'',0.05],['Түгжирдэг вэ?','bd',112,`color:${GOLD}`,0.2]]);
  h+=HALF(84,'🚗','Жолооч нар<br>муу юу?',(t+0.1)/0.4,(t-tj+0.5)/0.35,'#fff',NO(86,56,248,(t-tb+0.1)/0.35))+POP((t-tb+0.1)/0.35);
  h+=HALF(576,'🔎','Жинхэнэ<br>шалтгаан',(t-0.1)/0.4,(t-tb+0.25)/0.35,GOLD)+POP((t-tb+0.25)/0.35);
  h+=ARROW((t-tb+0.4)/0.3);
  h+=V.chip(84,1388,'Жолооч нар муудаа биш',(t-tb+0.1)/0.4,GOLD,44);
  return h;
},
pop(t,d,si){
  const tz=W(si,'зориулсан'),t3=W(si,'гурав'),t2=W(si,'хоёр');
  let h=TITLE(t+0.25,84,330,[['Шалтгаан 1 ба 2','lt',56,'',0.05],['Хүн, машин','bd',116,`color:${RED}`,0.2]]);
  h+=MULT(84,'👥','Хүн ам','×3','0.5 сая → 1.7 сая',(t+0.1)/0.4,(t-t3+0.12)/0.35,RED)+POP((t-t3+0.12)/0.35);
  h+=MULT(576,'🚗','Машин','×2','320 мянга → 710 мянга',(t-0.1)/0.4,(t-t2+0.12)/0.35,GOLD)+POP((t-t2+0.12)/0.35);
  h+=V.chip(84,1388,'Хот хагас сая хүнд зориулагдсан',(t-tz+0.1)/0.4,RED,38);
  return h;
},
valley(t,d,si){
  const ts=W(si,'сунасан'),tt=W(si,'төвдөө'),tb=W(si,'бөөгнөрсөн');
  let h=TITLE(t+0.25,84,330,[['Шалтгаан 3 ба 4','lt',56,'',0.05],['Хөндий, төв','bd',116,`color:${GOLD}`,0.2]]);
  // schematic: mountains above and below, the city stretched east-west between them, everything piled in the centre
  const sw=lerp(200,780,eio((t-ts+0.9)/1.0)),c=eo((t-tt+0.15)/0.4);
  let m='';for(let i=0;i<5;i++)m+=EMO('⛰️',96,66+i*171,30)+EMO('⛰️',96,66+i*171,344);
  m+=`<div style="position:absolute;left:${(456-sw/2).toFixed(1)}px;top:186px;width:${sw.toFixed(1)}px;height:98px;border-radius:49px;background:linear-gradient(90deg,rgba(255,210,26,.14),rgba(255,210,26,.46),rgba(255,210,26,.14));box-shadow:0 0 34px rgba(255,210,26,.3),inset 0 0 0 2px rgba(255,210,26,.55)"></div>
     <div class="bd" style="position:absolute;left:${lerp(110,250,c).toFixed(1)}px;top:204px;font-size:60px;line-height:1;opacity:${c.toFixed(3)}">→</div>
     <div class="bd" style="position:absolute;left:${lerp(742,602,c).toFixed(1)}px;top:204px;font-size:60px;line-height:1;opacity:${c.toFixed(3)}">←</div>`
    +EMO('🏢',116,398,177,`opacity:${lerp(.5,1,c).toFixed(3)};transform:scale(${lerp(.8,1.12,c).toFixed(3)})`);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,m,44)+POP((t-ts+0.3)/0.4)+POP((t-tt+0.15)/0.4);
  h+=V.chip(84,1388,'Ажил, сургууль, эмнэлэг — бүгд төвд',(t-tb+0.05)/0.4,GOLD,36);
  return h;
},
road(t,d,si){
  const ts=W(si,'шийдэхгүй');
  let h=TITLE(t+0.25,84,330,[['Шинэ зам барьвал?','lt',60,'',0.05],['Шийдэхгүй','bd',124,`color:${RED}`,0.2]]);
  let c=EMO('🛣️',260,66,105)+NO(52,91,288,(t-ts+0.1)/0.35)
    +`<div class="lt" style="position:absolute;left:420px;top:150px;font-size:42px;line-height:1;white-space:nowrap">Зам нэмэхэд</div>
      <div class="bd" style="position:absolute;left:418px;top:214px;font-size:62px;line-height:1.08;color:${RED}">машин<br>нэмэгддэг</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-ts+0.1)/0.35);
  h+=V.chip(84,1388,'Зам дангаараа шийдэл биш',(t-ts+0.25)/0.4,RED,42);
  return h;
},
fix(t,d,si){
  const th=W(si,'хүнийг'),tx=W(si,'хол'),ts=W(si,'шаардлагагүй');
  let h=TITLE(t+0.25,84,330,[['Шийдэл нь','lt',60,'',0.05],['Хүнийг зөөх','bd',116,`color:${GREEN}`,0.2]]);
  h+=HALF(84,'🚇','Машиныг биш<br>хүнийг зөөх',(t+0.1)/0.4,(t-th+0.15)/0.35,GREEN)+POP((t-th+0.15)/0.35);
  h+=HALF(576,'🏫','Хол явах<br>шаардлагагүй',(t-0.1)/0.4,(t-tx+0.15)/0.35,GREEN)+POP((t-tx+0.15)/0.35);
  h+=V.chip(84,1388,'Метро · гэрийн ойр сургууль',(t-ts+0.2)/0.4,GREEN,42);
  return h;
},
q(t,d,si){
  const tc=W(si,'цагийг'),ts=W(si,'сэтгэгдэлдээ');
  let h=TITLE(t+0.25,84,330,[['Чи өдөрт хэдэн цагийг','lt',56,'',0.05],['Түгжрэлд?','bd',124,`color:${GOLD}`,0.2]]);
  const OPT=(x,tx,k)=>{const g=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:262px;width:252px;height:130px;border-radius:32px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 2px rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;font-size:44px;white-space:nowrap;opacity:${g.toFixed(3)};transform:translateY(${lerp(18,0,g).toFixed(1)}px)">${tx}</div>`;};
  let c=LBL('Асуулт')+EMO('⏱️',170,371,60)
    +OPT(48,'30 мин',(t-tc+0.1)/0.3)+OPT(330,'1 цаг',(t-tc-0.1)/0.3)+OPT(612,'2+ цаг',(t-tc-0.3)/0.3);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tc+0.1)/0.3)+POP((t-tc-0.1)/0.3)+POP((t-tc-0.3)/0.3);
  h+=V.chip(84,1388,'💬 Сэтгэгдэлдээ бичээрэй',(t-ts+0.1)/0.4,GOLD,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#FF2A1A';scenes.hook.moodOp=.14;scenes.why.mood='#B8860B';scenes.why.moodOp=.16;scenes.pop.mood='#FF2A1A';scenes.pop.moodOp=.14;scenes.valley.mood='#B8860B';scenes.valley.moodOp=.16;scenes.road.mood='#FF2A1A';scenes.road.moodOp=.14;scenes.fix.mood='#3BD16F';scenes.fix.moodOp=.11;scenes.q.mood='#B8860B';scenes.q.moodOp=.16;
