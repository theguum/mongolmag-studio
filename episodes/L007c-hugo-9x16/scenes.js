// L007c — «Гюго хувцсаа яагаад цоожилсон бэ?»: 9:16 clip cut from the long video L007 (Хойшлуулах, бүлэг 7)  — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='КЛИП · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const POP=k=>(ap(k,0),'');
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
// "no" sign drawn in CSS (ring + diagonal bar), positioned inside a card; slams in as k goes 0..1
const NO=(x,y,s,k)=>{const e=eo(k),w=Math.round(s*.1);return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;box-shadow:inset 0 0 0 ${w}px ${RED},0 0 46px rgba(255,31,31,.6);opacity:${e.toFixed(3)};transform:scale(${lerp(1.7,1,e).toFixed(3)})"><div style="position:absolute;left:50%;top:5%;width:${w}px;height:90%;margin-left:-${w/2}px;border-radius:6px;background:${RED};transform:rotate(-45deg)"></div></div>`;};
// tile (glass card at y=600, 470 tall): emoji + label; dim until hk reaches 1
const TILE=(x,w,e,lbl,k,hk,extra='',col='#fff',es=170,fs=34)=>{const g=eo(hk),o=lerp(.35,1,g).toFixed(3);return V.card(x,600,w,470,k,
  EMO(e,es,(w-es)/2,56,`opacity:${o};transform:scale(${lerp(.84,1,g).toFixed(3)})`)
  +`<div class="bd" style="position:absolute;left:0;right:0;top:${56+es+34}px;text-align:center;font-size:${fs}px;line-height:1.16;color:${col};opacity:${o}">${lbl}</div>${extra}`,40);};
const ARROW=(k,y=797)=>{const e=eo(k);return `<div class="a" style="left:502px;top:${y}px;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#FF7A66,#E00000 70%);box-shadow:0 0 34px rgba(255,31,31,.6);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;opacity:${e.toFixed(3)};transform:scale(${lerp(.5,1,e).toFixed(3)})">→</div>`;};

Object.assign(scenes,{
hook(t,d,si){
  const tf=W(si,'францын'),th=W(si,'хэвлэгчдээ'),tj=W(si,'жил'),tx=W(si,'хойшлуулаад');
  let h=TITLE(t+0.4,84,330,[['Виктор Гюго яагаад','lt',60,'',0.05],['Хувцсаа цоожилсон бэ?','bd',60,`color:${GOLD}`,0.2]]);
  // profile card: name on top, three facts appear as they are spoken
  const R=(y,e,tx,k,col='#fff')=>{const g=eo(k);return EMO(e,46,48,y-4,`opacity:${g.toFixed(3)}`)+`<div class="bd" style="position:absolute;left:118px;top:${y}px;font-size:38px;line-height:1;white-space:nowrap;color:${col};opacity:${g.toFixed(3)};transform:translateX(${lerp(-16,0,g).toFixed(1)}px)">${tx}</div>`;};
  let c=LBL('Зохиолч')+EMO('✍️',170,50,74)
    +`<div class="bd" style="position:absolute;left:262px;top:92px;font-size:84px;line-height:1;white-space:nowrap;${V.grad(GOLD,.4)}">Виктор Гюго</div>
      <div class="meta" style="position:absolute;left:268px;top:194px;font-size:27px;opacity:${eo((t-tf+0.15)/0.35).toFixed(3)}">Францын зохиолч</div>
      <div style="position:absolute;left:40px;right:40px;top:262px;height:2px;background:rgba(255,255,255,.16)"></div>`
    +R(290,'📅','1830 он · Парис',(t-0.3)/0.35)+R(350,'📜','Хэвлэгчдээ роман амласан',(t-th+0.15)/0.35)+R(410,'⏳','Жил гаруй хойшлуулсан',(t-tj+0.15)/0.35,RED);
  h+=V.card(84,600,912,470,(t+0.1)/0.5,c,44)+POP((t-th+0.15)/0.35)+POP((t-tj+0.15)/0.35);
  h+=V.chip(84,1176,'Тэгээд юу болсон бэ?',(t-tx+0.1)/0.4,GOLD,44);
  return h;
},
fine(t,d,si){
  const tn=W(si,'шинэ'),tc=W(si,'хоцорсон'),tm=W(si,'мянган'),tt=W(si,'торгууль');
  let h=TITLE(t+0.25,84,330,[['Хэвлэгч нь','lt',60,'',0.05],['Тэвчээр алдав','bd',100,`color:${RED}`,0.2]]);
  const sl=eio((t-tn+0.45)/0.45),k1=eo((t-tn+0.1)/0.35),k2=eo((t-tc+0.15)/0.35),k3=clamp((t-tm+0.12)/0.2),n=Math.round(10*eio((t-tm+0.1)/0.7))*100;
  let c=LBL('Хэвлэгчийн шинэ болзол')+EMO('📜',210,lerp(351,46,sl),124)   // the contract slides left, its terms follow
    +`<div class="bd" style="position:absolute;left:300px;top:110px;font-size:46px;line-height:1;white-space:nowrap;opacity:${k1.toFixed(3)};transform:translateY(${lerp(14,0,k1).toFixed(1)}px)">Шинэ хугацаа</div>
      <div class="lt" style="position:absolute;left:300px;top:194px;font-size:32px;line-height:1;white-space:nowrap;opacity:${k2.toFixed(3)}">Хоцорсон долоо хоног бүрд</div>
      <div class="bd" style="position:absolute;left:296px;top:250px;font-size:84px;line-height:1;white-space:nowrap;opacity:${k3.toFixed(3)};${V.grad(RED,.5)}">${V.num(n)} франк</div>
      <div class="meta" style="position:absolute;left:302px;top:354px;font-size:26px;opacity:${eo((t-tt+0.1)/0.3).toFixed(3)}">торгууль</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.5,c,44)+POP((t-tn+0.1)/0.35)+POP((t-tm+0.1)/0.3);
  h+=V.chip(84,1388,'Долоо хоног бүр = 1 000 франк',(t-tt-0.2)/0.4,RED,42);
  return h;
},
lock(t,d,si){
  const t1=W(si,'нэг'),t2=W(si,'саарал'),t3=W(si,'гадуур'),tl=W(si,'цоожилж');
  let h=TITLE(t+0.25,84,330,[['Намтар судлаачдын бичсэнээр','lt',46,'',0.05],['Гюгогийн арга','bd',100,`color:${GOLD}`,0.2]]);
  const lk=eo((t-tl+0.12)/0.35);
  h+=TILE(84,280,'🖋️','Нэг лонх<br>бэх',(t+0.1)/0.4,(t-t1+0.12)/0.3)+POP((t-t1+0.12)/0.3);
  h+=TILE(400,280,'🧶','Саарал<br>ноосон<br>хувцас',(t-0.02)/0.4,(t-t2+0.12)/0.3)+POP((t-t2+0.12)/0.3);
  h+=TILE(716,280,'👔','Гадуур<br>хувцас',(t-0.14)/0.4,(t-t3+0.12)/0.3,
     EMO('🔒',120,150,24,`opacity:${lk.toFixed(3)};transform:scale(${lerp(1.7,1,lk).toFixed(3)})`)
     +`<div class="bd" style="position:absolute;left:0;right:0;top:${56+170+34+84}px;text-align:center;font-size:30px;line-height:1;color:${RED};opacity:${lk.toFixed(3)}">цоожилсон</div>`)+POP((t-t3+0.12)/0.3)+POP((t-tl+0.12)/0.35);
  h+=V.chip(84,1388,'Гадуур өмсдөг хувцсаа цоожилжээ',(t-tl-0.25)/0.4,GOLD,40);
  return h;
},
home(t,d,si){
  const tg=W(si,'гэртээ'),ta=W(si,'аргагүй');
  let h=TITLE(t+0.25,84,330,[['Гарах хувцасгүй болоод','lt',56,'',0.05],['Бичихээс өөр аргагүй','bd',66,`color:${GOLD}`,0.2]]);
  h+=V.card(84,600,420,470,(t+0.1)/0.4,EMO('🧥',220,100,70)+NO(86,56,248,(t-0.25)/0.35)
     +`<div class="bd" style="position:absolute;left:0;right:0;top:346px;text-align:center;font-size:40px;line-height:1.1">Гарах<br>хувцасгүй</div>`,40)+POP((t-0.25)/0.35);
  const g=eo((t-tg+0.15)/0.35),o=lerp(.35,1,g).toFixed(3);
  h+=V.card(576,600,420,470,(t-0.1)/0.4,EMO('🏠',220,100,70,`opacity:${o};transform:scale(${lerp(.84,1,g).toFixed(3)})`)+EMO('✍️',110,270,190,`opacity:${g.toFixed(3)};transform:scale(${lerp(.4,1,g).toFixed(3)})`)
     +`<div class="bd" style="position:absolute;left:0;right:0;top:346px;text-align:center;font-size:40px;line-height:1.1;color:${GOLD};opacity:${o}">Гэртээ<br>бичнэ</div>`,40)+POP((t-tg+0.15)/0.35);
  h+=ARROW((t-tg+0.3)/0.3);
  h+=V.chip(84,1388,'Гэртээ суугаад л бичнэ',(t-ta+0.1)/0.4,GOLD,44);
  return h;
},
book(t,d,si){
  const td=W(si,'дараа'),tp=W(si,'«парисын')||W(si,'парисын'),tb=W(si,'бэлэн');
  let h=TITLE(t+0.25,84,330,[['Жил гаруй хойшлуулсан роман','lt',46,'',0.05],['4.5 сарын дараа','bd',92,`color:${GOLD}`,0.2]]);
  const f=eio((t-0.15)/(td+0.25)),kp=eo((t-tp+0.15)/0.4),kb=eo((t-tb+0.12)/0.3);
  let c=LBL('Виктор Гюгогийн роман')+EMO('📖',240,46,104)
    +`<div class="bd" style="position:absolute;left:326px;top:112px;font-size:56px;line-height:1.12;white-space:nowrap;opacity:${kp.toFixed(3)};transform:translateY(${lerp(16,0,kp).toFixed(1)}px);${V.grad(GOLD,.4)}">«Парисын Дарь<br>эхийн сүм»</div>
      <div style="position:absolute;left:330px;top:290px;width:536px;height:22px;border-radius:11px;background:rgba(255,255,255,.14)"></div>
      <div style="position:absolute;left:330px;top:290px;width:${(536*f).toFixed(1)}px;height:22px;border-radius:11px;background:linear-gradient(90deg,#B8860B,${GOLD});box-shadow:0 0 22px rgba(255,210,26,.5)"></div>
      <div class="meta" style="position:absolute;left:332px;top:334px;font-size:25px">4 сар хагас</div>
      <div class="bd" style="position:absolute;right:46px;top:328px;font-size:34px;line-height:1;color:${GREEN};opacity:${kb.toFixed(3)}">✓ Бэлэн</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.5,c,44)+POP((t-tp+0.15)/0.4)+POP((t-tb+0.12)/0.3);
  h+=V.chip(84,1388,'Роман бэлэн болсон',(t-tb-0.2)/0.4,GREEN,44);
  return h;
},
moral(t,d,si){
  const tu=W(si,'урьдаас'),tx=W(si,'хүсэл'),ts=W(si,'шаардлагагүй');
  let h=TITLE(t+0.25,84,330,[['Сургамж','lt',60,'',0.05],['Уруу татахаа холдуул','bd',66,`color:${GREEN}`,0.2]]);
  h+=V.card(84,600,420,470,(t+0.1)/0.4,EMO('📱',220,100,70)+NO(86,56,248,(t-tu+0.15)/0.35)
     +`<div class="bd" style="position:absolute;left:0;right:0;top:346px;text-align:center;font-size:40px;line-height:1.1">Уруу татах<br>зүйл</div>`,40)+POP((t-tu+0.15)/0.35);
  const g=eo((t-tx+0.15)/0.35),o=lerp(.35,1,g).toFixed(3);
  h+=V.card(576,600,420,470,(t-0.1)/0.4,EMO('🔋',220,100,70,`opacity:${o};transform:scale(${lerp(.84,1,g).toFixed(3)})`)
     +`<div class="bd" style="position:absolute;left:0;right:0;top:346px;text-align:center;font-size:40px;line-height:1.1;color:${GREEN};opacity:${o}">Хүсэл зориг<br>хэвээр</div>`,40)+POP((t-tx+0.15)/0.35);
  h+=ARROW((t-tx+0.3)/0.3);
  h+=V.chip(84,1388,'Хүсэл зоригоо шавхах хэрэггүй',(t-ts+0.1)/0.4,GREEN,42);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 7 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);},
});
scenes.hook.mood='#B8860B';scenes.hook.moodOp=.16;scenes.fine.mood='#FF2A1A';scenes.fine.moodOp=.14;scenes.lock.mood='#B8860B';scenes.lock.moodOp=.16;scenes.home.mood='#B8860B';scenes.home.moodOp=.14;scenes.book.mood='#B8860B';scenes.book.moodOp=.16;scenes.moral.mood='#3BD16F';scenes.moral.moodOp=.11;
