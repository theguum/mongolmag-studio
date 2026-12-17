// L010s — 9:16 товч: «Монгол Улс 2050 онд ямар байх вэ?» — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='МЭДЛЭГ · МОНГОЛМААГ';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF',ORA='#FF8A3D',VIO='#A77BFF';
const POP=k=>(ap(k,0),'');
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const NO=(x,y,s,k)=>{const e=eo(k),w=Math.round(s*.1);return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;box-shadow:inset 0 0 0 ${w}px ${RED},0 0 46px rgba(255,31,31,.6);opacity:${e.toFixed(3)};transform:scale(${lerp(1.7,1,e).toFixed(3)})"><div style="position:absolute;left:50%;top:5%;width:${w}px;height:90%;margin-left:-${w/2}px;border-radius:6px;background:${RED};transform:rotate(-45deg)"></div></div>`;};
// grid tile inside the big card: emoji + label, lights up at k
const TILE=(x,y,w,e,l,k,col)=>{const g=eo(k);return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:300px;border-radius:30px;background:rgba(255,255,255,${(.04+.06*g).toFixed(3)});box-shadow:inset 0 0 0 ${(1.5+1.5*g).toFixed(1)}px rgba(255,255,255,${(.12+.25*g).toFixed(3)});opacity:${lerp(.3,1,g).toFixed(3)};transform:scale(${lerp(.9,1,g).toFixed(3)})">${EMO(e,120,(w-120)/2,44)}<div class="bd" style="position:absolute;left:0;right:0;top:208px;text-align:center;font-size:30px;line-height:1;white-space:nowrap;${V.grad(col,.4)}">${l}</div></div>`};
// flow node: emoji in a ring + label under it
const NODE=(x,e,l,k,col)=>{const g=eo(k);return `<div style="position:absolute;left:${x}px;top:110px;width:220px;height:300px;opacity:${g.toFixed(3)};transform:scale(${lerp(.7,1,g).toFixed(3)})"><div style="position:absolute;left:30px;top:0;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 3px ${col},0 0 40px ${col}55"></div>${EMO(e,100,60,30)}<div class="bd" style="position:absolute;left:0;right:0;top:190px;text-align:center;font-size:38px;line-height:1.1;color:${col}">${l}</div></div>`};
const ARR=(x,k)=>{const g=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:140px;width:80px;text-align:center;font-size:64px;line-height:1;color:rgba(255,255,255,.7);opacity:${g.toFixed(3)};transform:translateX(${((g-1)*20).toFixed(1)}px)">→</div>`};
const OPT=(x,e,tx,k)=>{const g=eo(k);return `<div style="position:absolute;left:${x}px;top:150px;width:262px;height:260px;border-radius:32px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 2px rgba(255,255,255,.3);opacity:${g.toFixed(3)};transform:scale(${lerp(.8,1,g).toFixed(3)})">${EMO(e,110,76,30)}<div class="bd" style="position:absolute;left:0;right:0;top:170px;text-align:center;font-size:36px;line-height:1.1">${tx}</div></div>`};

Object.assign(scenes,{
hook(t,d,si){
  const t24=W(si,'хорин');
  let h=TITLE(t+0.6,84,330,[['Өнөөдөр төрсөн хүүхэд','lt',58,'',0.05],['2050 онд 24 настай','bd',72,`color:${GOLD}`,0.2]]);
  const g=eo((t-t24+0.2)/0.4);
  let c=LBL('2026 → 2050')
    +EMO('👶',190,90,120)+`<div class="bd" style="position:absolute;left:60px;top:340px;width:250px;text-align:center;font-size:54px">2026</div>`
    +`<div class="bd" style="position:absolute;left:330px;top:160px;width:250px;text-align:center;font-size:110px;line-height:1;color:rgba(255,255,255,.7)">→</div>`
    +EMO('🧑‍🎓',190,630,120,`opacity:${g.toFixed(3)};transform:scale(${lerp(1.5,1,g).toFixed(3)})`)+`<div class="bd" style="position:absolute;left:600px;top:340px;width:250px;text-align:center;font-size:54px;color:${GOLD};opacity:${g.toFixed(3)}">2050</div>`;
  h+=V.card(84,600,912,470,(t+0.6)/0.5,c,44)+POP((t-t24+0.2)/0.4);
  h+=V.chip(84,1388,'🇲🇳 Монгол Улс · 2050 он',(t+0.3)/0.4,GOLD,44);
  return h;
},
ask(t,d,si){
  let h=TITLE(t+0.25,84,330,[['Тэр хүүхэд','lt',60,'',0.05],['Ямар Монголд?','bd',100,`color:${RED}`,0.2]]);
  let c=LBL('Дөрвөн талаас нь')
    +TILE(24,110,204,'👥','Хүн ам',(t-0.1)/0.3,GREEN)+TILE(244,110,204,'🏙️','Хот',(t-0.5)/0.3,BLU)
    +TILE(464,110,204,'🌡️','Цаг уур',(t-0.9)/0.3,ORA)+TILE(684,110,204,'💰','Орлого',(t-1.3)/0.3,GOLD);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-0.1)/0.3)+POP((t-0.9)/0.3);
  h+=V.chip(84,1388,'❓ Ямар улс байх вэ?',(t-0.2)/0.4,RED,44);
  return h;
},
sum(t,d,si){
  const t4=W(si,'дөрвөн'),td=W(si,'дулаан'),th=W(si,'хуурай');
  let h=TITLE(t+0.25,84,330,[['2050 онд Монгол','lt',60,'',0.05],['≈4.5 сая хүн','bd',108,`color:${GREEN}`,0.2]]);
  const k=eio(clamp((t-t4+0.3)/1.6)),v=(3.5+k).toFixed(1),g1=eo((t-td+0.2)/0.4),g2=eo((t-th+0.2)/0.4);
  let c=LBL('Хүн ам · НҮБ-ын тооцоо')
    +`<div class="bd" style="position:absolute;left:60px;top:96px;font-size:150px;line-height:1;white-space:nowrap;${V.grad(GREEN,.5)}">${v}</div><div class="lt" style="position:absolute;left:330px;top:176px;font-size:50px">сая хүн</div>`
    +`<div style="position:absolute;left:60px;right:60px;top:270px;height:2px;background:rgba(255,255,255,.2)"></div>`
    +`<div class="bd" style="position:absolute;left:60px;top:320px;font-size:44px;white-space:nowrap;color:${ORA};opacity:${g1.toFixed(3)}">🌡️ Илүү дулаан</div>`
    +`<div class="bd" style="position:absolute;left:520px;top:320px;font-size:44px;white-space:nowrap;color:${GOLD};opacity:${g2.toFixed(3)}">🏜️ Хуурай</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-td+0.2)/0.4)+POP((t-th+0.2)/0.4);
  h+=V.chip(84,1388,'📈 25 жилд +1 сая хүн',(t-t4+0.4)/0.4,GREEN,44);
  return h;
},
energy(t,d,si){
  const tz=W(si,'зэс'),tn=W(si,'нар'),ts=W(si,'салхи');
  let h=TITLE(t+0.25,84,330,[['Нүүрсний оронд','lt',60,'',0.05],['Зэс, нар, салхи','bd',86,`color:${ORA}`,0.2]]);
  let c=LBL('2050 оны орлого')
    +TILE(40,110,260,'⛏️','Зэс',(t-tz+0.15)/0.35,ORA)+TILE(326,110,260,'☀️','Нар',(t-tn+0.15)/0.35,GOLD)+TILE(612,110,260,'💨','Салхи',(t-ts+0.15)/0.35,BLU);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tz+0.15)/0.35)+POP((t-tn+0.15)/0.35)+POP((t-ts+0.15)/0.35);
  h+=V.chip(84,1388,'⚡ Нүүрс биш, шинэ эх үүсвэр',(t-ts+0.3)/0.4,GREEN,42);
  return h;
},
decide(t,d,si){
  const tb=W(si,'баян'),ty=W(si,'ядуу'),tx=W(si,'хорин'),tsh=W(si,'шийдвэрээс');
  let h=TITLE(t+0.25,84,330,[['Баян уу, ядуу юу?','lt',60,'',0.05],['Шийдвэрээс хамаарна','bd',66,`color:${GOLD}`,0.2]]);
  const g=eo((t-tx+0.2)/0.5);
  let c=LBL('Хоёр зам')
    +TILE(40,84,400,'💰','Баян',(t-tb+0.15)/0.35,GREEN)+TILE(472,84,400,'📉','Ядуу',(t-ty+0.15)/0.35,RED)
    +`<div class="bd" style="position:absolute;left:0;right:0;top:402px;text-align:center;font-size:38px;white-space:nowrap;opacity:${g.toFixed(3)}">⏳ Өнөөдрөөс эхлэх <span style="color:${GOLD}">25 жил</span></div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tb+0.15)/0.35)+POP((t-ty+0.15)/0.35);
  h+=V.chip(84,1388,'🧭 Баялагт биш, шийдвэрт',(t-tsh+0.1)/0.4,GOLD,44);
  return h;
},
q(t,d,si){
  const tz=W(si,'амьдарч'),ts=W(si,'сэтгэгдэлдээ');
  let h=TITLE(t+0.25,84,330,[['Чи 2050 онд','lt',60,'',0.05],['Монголд байх уу?','bd',80,`color:${GOLD}`,0.2]]);
  let c=LBL('Чиний хариулт')+OPT(48,'🏠','Тийм',(t-tz+0.1)/0.3)+OPT(325,'✈️','Үгүй',(t-tz-0.1)/0.3)+OPT(602,'🤔','Мэдэхгүй',(t-tz-0.3)/0.3);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tz+0.1)/0.3)+POP((t-tz-0.1)/0.3)+POP((t-tz-0.3)/0.3);
  h+=V.chip(84,1388,'💬 Сэтгэгдэлдээ бичээрэй',(t-ts+0.1)/0.4,GOLD,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#B8860B';scenes.hook.moodOp=.15;scenes.ask.mood='#FF2A1A';scenes.ask.moodOp=.13;scenes.sum.mood='#3BD16F';scenes.sum.moodOp=.12;
scenes.energy.mood='#C2761A';scenes.energy.moodOp=.15;scenes.decide.mood='#B8860B';scenes.decide.moodOp=.15;scenes.q.mood='#2A7BFF';scenes.q.moodOp=.14;
