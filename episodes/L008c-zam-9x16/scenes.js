// L008c — «26 эгнээтэй зам яагаад түгжирсэн бэ?»: 9:16 clip cut from the long video L008 (Түгжрэл, бүлэг 6)  — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='МЭДЛЭГ · МОНГОЛМААГ';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const POP=k=>(ap(k,0),'');
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
// tile (glass card at y=600, 470 tall): emoji + label; dim until hk reaches 1
const TILE=(x,w,e,lbl,k,hk,extra='',col='#fff',es=170,fs=34)=>{const g=eo(hk),o=lerp(.35,1,g).toFixed(3);return V.card(x,600,w,470,k,
  EMO(e,es,(w-es)/2,56,`opacity:${o};transform:scale(${lerp(.84,1,g).toFixed(3)})`)
  +`<div class="bd" style="position:absolute;left:0;right:0;top:${56+es+34}px;text-align:center;font-size:${fs}px;line-height:1.16;color:${col};opacity:${o}">${lbl}</div>${extra}`,40);};
// half-width tile with a number that counts up from hk
const PCT=(x,e,nm,v,k,hk,col)=>{const g=eo(hk),n=Math.round(v*eio(hk*.5));return V.card(x,600,420,470,k,
  EMO(e,120,36,36)
  +`<div class="bd" style="position:absolute;left:176px;top:72px;font-size:46px;line-height:1;white-space:nowrap">${nm}</div>
    <div class="bd" style="position:absolute;left:0;right:0;top:196px;text-align:center;font-size:122px;line-height:1;white-space:nowrap;opacity:${g.toFixed(3)};${V.grad(col,.5)}">+${n}%</div>
    <div class="lt" style="position:absolute;left:0;right:0;top:376px;text-align:center;font-size:30px;line-height:1;white-space:nowrap;opacity:${g.toFixed(3)}">зорчих хугацаа</div>`,40);};
const SIGN=(ch,k,y=797)=>{const e=eo(k);return `<div class="a" style="left:502px;top:${y}px;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#FF7A66,#E00000 70%);box-shadow:0 0 34px rgba(255,31,31,.6);display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:800;opacity:${e.toFixed(3)};transform:scale(${lerp(.5,1,e).toFixed(3)})">${ch}</div>`;};
const CARS=['🚗','🚙','🚕','🚗','🚌','🚙','🚗','🚕'];

Object.assign(scenes,{
hook(t,d,si){
  const to=W(si,'өргөтгөх'),ts=W(si,'санагддаг');
  let h=TITLE(t+0.6,84,330,[['Түгжрэлээс салахын тулд','lt',52,'',0.05],['Зам өргөтгөх үү?','bd',94,`color:${GOLD}`,0.2]]);
  // a jammed 2-lane road grows to 6 lanes as "өргөтгөх" is spoken
  const nf=2+4*eio((t-to+0.25)/1.1),LH=50,y0=250-(nf*LH-8)/2;
  let c=LBL('Зам');
  for(let i=0;i<6;i++){const op=clamp(nf-i);if(op<=0)continue;
    let cars='';const n=i<2?7:2;
    for(let j=0;j<n;j++){const x=i<2?26+j*112+(i?34:0):150+j*330+(i%2?120:0)+((i*53)%90);cars+=`<div style="position:absolute;left:${x}px;top:2px;width:38px;height:38px;font-size:38px;line-height:1">${CARS[(i*3+j)%8]}</div>`;}
    c+=`<div style="position:absolute;left:36px;right:36px;top:${(y0+i*LH).toFixed(1)}px;height:${LH-8}px;border-radius:12px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.13);opacity:${op.toFixed(3)}">${cars}</div>`;}
  const q=eo((t-ts+0.2)/0.35);
  c+=`<div class="bd" style="position:absolute;right:40px;top:14px;font-size:64px;line-height:1;color:${GOLD};opacity:${q.toFixed(3)};transform:scale(${lerp(1.6,1,q).toFixed(3)})">?</div>`;
  h+=V.card(84,600,912,470,(t+0.6)/0.5,c,44)+POP((t-to+0.25)/0.4)+POP((t-ts+0.2)/0.35);
  h+=V.chip(84,1388,'Эгнээ нэмбэл түгжрэл арилах уу?',(t-ts+0.1)/0.4,GOLD,38);
  return h;
},
katy(t,d,si){
  const tk=W(si,'кэти'),tg=W(si,'гурван'),th=W(si,'хорин'),te=W(si,'эгнээтэй'),tw=W(si,'дэлхийн');
  let h=TITLE(t+0.25,84,330,[['АНУ · Хьюстон хот','lt',56,'',0.05],['Кэти хурдны зам','bd',88,`color:${GOLD}`,0.2]]);
  const n=Math.round(lerp(6,26,eio((t-th+0.1)/1.0)));
  const R=(y,e,tx,k,col='#fff',fs=38)=>{const g=eo(k);return EMO(e,46,48,y-4,`opacity:${g.toFixed(3)}`)+`<div class="bd" style="position:absolute;left:118px;top:${y}px;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${g.toFixed(3)};transform:translateX(${lerp(-16,0,g).toFixed(1)}px)">${tx}</div>`;};
  let c=LBL('Хурдны замын өргөтгөл')+EMO('🛣️',170,50,74)
    +`<div class="bd" style="position:absolute;left:262px;top:92px;font-size:84px;line-height:1;white-space:nowrap;${V.grad(GOLD,.4)}">Кэти</div>
      <div class="meta" style="position:absolute;left:268px;top:194px;font-size:27px;opacity:${eo((t-tk+0.15)/0.35).toFixed(3)}">Хьюстон · Техас муж</div>
      <div style="position:absolute;left:40px;right:40px;top:262px;height:2px;background:rgba(255,255,255,.16)"></div>`
    +R(290,'💵','Бараг 3 тэрбум доллар',(t-tg+0.15)/0.35)+R(350,'↔️',`${n} эгнээ (зарим хэсэгтээ)`,(t-th+0.15)/0.35,GOLD)+R(410,'🌍','Дэлхийн хамгийн өргөн замын нэг',(t-tw+0.15)/0.4,'#fff',33);
  h+=V.card(84,600,912,470,(t+0.1)/0.5,c,44)+POP((t-tg+0.15)/0.35)+POP((t-th+0.15)/0.35)+POP((t-tw+0.15)/0.4);
  h+=V.chip(84,1388,'Тэгээд түгжрэл арилсан уу?',(t-tw+0.9)/0.4,GOLD,44);
  return h;
},
worse(t,d,si){
  const t30=W(si,'гучин'),t55=W(si,'тавин'),tu=W(si,'уртассан');
  let h=TITLE(t+0.25,84,330,[['Өргөтгөсний дараа','lt',60,'',0.05],['Улам удаан','bd',118,`color:${RED}`,0.2]]);
  h+=PCT(84,'🌅','Өглөө',30,(t+0.1)/0.4,(t-t30+0.12)/0.35,GOLD)+POP((t-t30+0.12)/0.35);
  h+=PCT(576,'🌆','Орой',55,(t-0.1)/0.4,(t-t55+0.12)/0.35,RED)+POP((t-t55+0.12)/0.35);
  h+=V.chip(84,1388,'Оргил цагийн зорчих хугацаа · 2011→2014',(t-tu+0.05)/0.4,RED,34);
  return h;
},
why(t,d,si){
  const tb=W(si,'автобусаар'),tm=W(si,'машинаа'),te=W(si,'эхэлдэг');
  let h=TITLE(t+0.25,84,330,[['Яагаад?','lt',60,'',0.05],['Өдөөгдсөн эрэлт','bd',90,`color:${GOLD}`,0.2]]);
  h+=TILE(84,280,'🛣️','Зам<br>өргөснө',(t+0.1)/0.4,(t+0.1)/0.3)+POP((t+0.1)/0.3);
  h+=TILE(400,280,'🚌','Автобусаар<br>явдаг байсан',(t-0.02)/0.4,(t-tb+0.12)/0.3,'','#fff',170,31)+POP((t-tb+0.12)/0.3);
  h+=TILE(716,280,'🚗','Машинаа<br>унана',(t-0.14)/0.4,(t-tm+0.12)/0.3,'',RED)+POP((t-tm+0.12)/0.3);
  h+=V.chip(84,1388,'Зам дахин дүүрнэ',(t-te+0.1)/0.4,RED,44);
  return h;
},
moral(t,d,si){
  const tb=W(si,'бүсээ'),ta=W(si,'адил');
  let h=TITLE(t+0.25,84,330,[['Зам нэмж түгжрэлийг дийлэх нь','lt',44,'',0.05],['Бүсээ сулруулахтай адил','bd',60,`color:${GOLD}`,0.2]]);
  h+=TILE(84,420,'🛣️','Зам<br>нэмэх',(t+0.1)/0.4,(t+0.1)/0.3,'','#fff',220,40)+POP((t+0.1)/0.3);
  h+=TILE(576,420,'👖','Бүсээ<br>сулруулах',(t-0.1)/0.4,(t-tb+0.15)/0.35,'',GOLD,220,40)+POP((t-tb+0.15)/0.35);
  h+=SIGN('=',(t-ta+0.15)/0.3)+POP((t-ta+0.15)/0.3);
  h+=V.chip(84,1388,'Таргалалт эмчлэгдэхгүй',(t-ta+0.3)/0.4,GOLD,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#B8860B';scenes.hook.moodOp=.16;scenes.katy.mood='#B8860B';scenes.katy.moodOp=.16;scenes.worse.mood='#FF2A1A';scenes.worse.moodOp=.14;scenes.why.mood='#B8860B';scenes.why.moodOp=.14;scenes.moral.mood='#B8860B';scenes.moral.moodOp=.16;
