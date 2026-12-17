// L011s — 9:16 товч: «Монголын эзэнт гүрэн яагаад задарсан бэ?» — design v3 (engine/short3.html)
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

Object.assign(scenes,{
hook(t,d,si){
  const th=W(si,'хамгийн'),te=W(si,'эзэнт');
  let h=TITLE(t+0.6,84,330,[['Номхон далайгаас Европ хүртэл','lt',50,'',0.05],['Хамгийн том гүрэн','bd',76,`color:${GOLD}`,0.2]]);
  const k=eio(clamp((t+0.2)/(th+0.6))),v=Math.round(24*k),g=eo((t-te+0.2)/0.4);
  let c=LBL('Монголын эзэнт гүрэн · 1279 он')
    +`<div class="bd" style="position:absolute;left:60px;top:96px;font-size:170px;line-height:1;white-space:nowrap;${V.grad(RED,.5)}">${v}</div><div class="lt" style="position:absolute;left:300px;top:190px;font-size:54px;white-space:nowrap">сая км²</div>`
    +EMO('🏹',150,700,96)
    +`<div style="position:absolute;left:60px;right:60px;top:290px;height:2px;background:rgba(255,255,255,.2)"></div>`
    +`<div class="bd" style="position:absolute;left:60px;top:330px;font-size:42px;white-space:nowrap;opacity:${g.toFixed(3)}">🌍 Дэлхийн хуурай газрын <span style="color:${GOLD}">≈1/6</span></div>`;
  h+=V.card(84,600,912,470,(t+0.6)/0.5,c,44)+POP((t-te+0.2)/0.4);
  h+=V.chip(84,1388,'📜 Түүхэн дэх хамгийн том',(t-th+0.1)/0.4,GOLD,44);
  return h;
},
crack(t,d,si){
  const to=W(si,'өөрсдөө');
  let h=TITLE(t+0.25,84,330,[['Гадны дайсан ялаагүй','lt',58,'',0.05],['Өөрсдөө хуваагдсан','bd',72,`color:${RED}`,0.2]]);
  const g=eo((t-to+0.15)/0.4);
  let c=LBL('Хэн задалсан бэ?')
    +EMO('🛡️',190,110,130)+NO(90,110,230,(t-0.5)/0.4)+`<div class="bd" style="position:absolute;left:50px;top:372px;width:310px;text-align:center;font-size:38px;white-space:nowrap">Гадны дайсан</div>`
    +EMO('💔',190,590,130,`opacity:${g.toFixed(3)};transform:scale(${lerp(1.6,1,g).toFixed(3)})`)+`<div class="bd" style="position:absolute;left:530px;top:372px;width:310px;text-align:center;font-size:38px;white-space:nowrap;color:${RED};opacity:${g.toFixed(3)}">Өөрсдөө</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-0.5)/0.4)+POP((t-to+0.15)/0.4);
  h+=V.chip(84,1388,'❓ Яагаад? Гурван шалтгаан',(t-to+0.5)/0.4,GOLD,44);
  return h;
},
r1(t,d,si){
  const tz=W(si,'залгамжлах'),tb=W(si,'байгаагүй');
  let h=TITLE(t+0.25,84,330,[['1-р шалтгаан','lt',60,'',0.05],['Дүрэм байгаагүй','bd',86,`color:${RED}`,0.2]]);
  let c=LBL('Хаан ширээг хэн залгамжлах вэ?')
    +NODE(30,'👑','Хаан нас<br>барна',(t+0.1)/0.4,GOLD)+ARR(250,(t-tz+0.3)/0.4)
    +NODE(346,'❓','Хэн<br>болох вэ?',(t-tz+0.1)/0.4,'#fff')+ARR(566,(t-tb+0.3)/0.4)
    +NODE(662,'⚔️','Маргаан,<br>дайн',(t-tb+0.1)/0.4,RED);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tz+0.1)/0.4)+POP((t-tb+0.1)/0.4);
  h+=V.chip(84,1388,'🏛️ Хаан бүрийн дараа хуралдай',(t-tb+0.2)/0.4,RED,42);
  return h;
},
r2(t,d,si){
  const tt=W(si,'том'),ts=W(si,'соёлд');
  let h=TITLE(t+0.25,84,330,[['2-р шалтгаан','lt',60,'',0.05],['Хэт том нутаг','bd',100,`color:${GOLD}`,0.2]]);
  let c=LBL('Захирагчид өөр өөр соёлд')
    +TILE(40,110,260,'🕌','Ислам',(t-ts+0.3)/0.35,VIO)+TILE(326,110,260,'🛕','Буддизм',(t-ts+0.05)/0.35,GOLD)+TILE(612,110,260,'🗣️','Өөр хэл',(t-ts-0.2)/0.35,BLU);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-ts+0.3)/0.35)+POP((t-ts-0.2)/0.35);
  h+=V.chip(84,1388,'🗺️ Нийслэлээс баруун хил ≈6 000 км',(t-tt+0.1)/0.4,GOLD,40);
  return h;
},
r3(t,d,si){
  const tt=W(si,'тахал'),th=W(si,'худалдааны'),ts=W(si,'сүүлчийн');
  let h=TITLE(t+0.25,84,330,[['3-р шалтгаан','lt',60,'',0.05],['Тахал','bd',150,`color:${VIO}`,0.2]]);
  let c=LBL('1340-өөд он')
    +NODE(30,'☠️','Тахал',(t-tt+0.2)/0.4,VIO)+ARR(250,(t-th+0.3)/0.4)
    +NODE(346,'🐫','Худалдаа<br>суларсан',(t-th+0.1)/0.4,GOLD)+ARR(566,(t-ts+0.3)/0.4)
    +NODE(662,'📉','Орлого<br>буурсан',(t-ts+0.1)/0.4,RED);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tt+0.2)/0.4)+POP((t-th+0.1)/0.4)+POP((t-ts+0.1)/0.4);
  h+=V.chip(84,1388,'💥 Сүүлчийн цохилт',(t-ts+0.2)/0.4,RED,44);
  return h;
},
four(t,d,si){
  const t4=W(si,'дөрвөн');
  let h=TITLE(t+0.25,84,330,[['Нэг эзэнт гүрэн →','lt',60,'',0.05],['Дөрвөн улс','bd',120,`color:${GREEN}`,0.2]]);
  const a=i=>(t-t4+0.2-i*0.22)/0.35;
  let c=LBL('Задарсны дараа')
    +(TILE(24,110,204,'🟥','Юань улс',a(0),RED)+TILE(244,110,204,'🟨','Алтан орд',a(1),GOLD)
    +TILE(464,110,204,'🟩','Цагадай',a(2),GREEN)+TILE(684,110,204,'🟪','Ил хаант',a(3),VIO)).replace(/font-size:30px/g,'font-size:25px');
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP(a(0))+POP(a(1))+POP(a(2))+POP(a(3));
  h+=V.chip(84,1388,'⚔️ Заримдаа бие биенийхээ дайсан',(t-t4+0.9)/0.4,RED,40);
  return h;
},
q(t,d,si){
  const tz=W(si,'задраагүй'),td=W(si,'дэлхий'),ts=W(si,'сэтгэгдэлдээ');
  let h=TITLE(t+0.25,84,330,[['Хэрэв задраагүй бол','lt',58,'',0.05],['Дэлхий ямар байх вэ?','bd',64,`color:${GOLD}`,0.2]]);
  const g=eo((t-td+0.2)/0.4),ro=Math.sin(t*1.2)*6;
  let c=LBL('Чиний бодол')
    +EMO('🌍',240,110,120,`transform:rotate(${ro.toFixed(1)}deg)`)
    +`<div class="bd" style="position:absolute;left:420px;top:90px;font-size:300px;line-height:1;color:${GOLD};opacity:${g.toFixed(3)};transform:scale(${lerp(1.5,1,g).toFixed(3)})">?</div>`
    +EMO('🏹',130,700,230,`opacity:${g.toFixed(3)}`);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-td+0.2)/0.4);
  h+=V.chip(84,1388,'💬 Сэтгэгдэлдээ бичээрэй',(t-ts+0.1)/0.4,GOLD,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#FF2A1A';scenes.hook.moodOp=.14;scenes.crack.mood='#FF2A1A';scenes.crack.moodOp=.15;scenes.r1.mood='#B8860B';scenes.r1.moodOp=.15;
scenes.r2.mood='#B8860B';scenes.r2.moodOp=.15;scenes.r3.mood='#7A4BFF';scenes.r3.moodOp=.15;scenes.four.mood='#3BD16F';scenes.four.moodOp=.12;scenes.q.mood='#2A7BFF';scenes.q.moodOp=.14;
