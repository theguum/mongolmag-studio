// L006c — «Ижил машин 15 саяар үнэтэй»: 9:16 clip cut from the long video L006 (Төгрөг)  — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='КЛИП · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const POP=k=>(ap(k,0),'');
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const UP=`<span style="display:inline-block;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:19px solid ${RED};margin-right:12px;vertical-align:3px"></span>`;
// hook tile: dim until its word is spoken, then lights up with a red "price up" line
const ITEM=(x,y,e,l,k,hk)=>{const g=eo(hk),o=lerp(.4,1,g).toFixed(3);return V.card(x,y,446,230,k,
  EMO(e,112,30,59,`opacity:${o};transform:scale(${lerp(.84,1,g).toFixed(3)})`)
  +`<div class="bd" style="position:absolute;left:166px;top:66px;font-size:38px;line-height:1;white-space:nowrap;opacity:${o}">${l}</div>
    <div class="bd" style="position:absolute;left:166px;top:128px;font-size:30px;line-height:1;white-space:nowrap;color:${RED};opacity:${g.toFixed(3)};transform:translateY(${lerp(14,0,g).toFixed(1)}px)">${UP}үнэ өснө</div>`,36);};
// the calculation card used in s2 / s3: car, "$10 000 × rate", "= N сая₮"
const CALC=(t,lbl,rate,col,kr,res)=>V.card(84,600,912,470,(t+0.1)/0.5,LBL(lbl)+EMO('🚗',260,44,118)
  +`<div class="bd" style="position:absolute;left:356px;top:140px;font-size:48px;line-height:1;white-space:nowrap">$10 000 <span style="color:${col};opacity:${eo(kr).toFixed(3)}">× ${rate}</span></div>${res}`,44);
const RES=(txt,ink,op=1)=>`<div class="bd" style="position:absolute;left:352px;top:222px;font-size:96px;line-height:1;white-space:nowrap;opacity:${clamp(op).toFixed(3)};${ink}">${txt}</div>`;
// s4 tile: rate, the same car, price in tögrög
const CARX=(x,rate,val,col,k)=>V.card(x,600,420,470,k,`<div class="meta" style="position:absolute;left:0;right:0;top:36px;text-align:center;font-size:26px">${rate}</div>`+EMO('🚗',240,90,84)
  +`<div class="bd" style="position:absolute;left:0;right:0;top:346px;text-align:center;font-size:80px;line-height:1;color:${col}">${val}</div>`,40);

Object.assign(scenes,{
hook(t,d,si){
  const tw=[W(si,'шатахуун'),W(si,'гар'),W(si,'машин'),W(si,'эм')],tb=W(si,'бүгд');
  let h=TITLE(t+0.4,84,330,[['Ханш өсөх бүрд','lt',64,'',0.05],['Бүгд үнэтэй болдог','bd',72,`color:${RED}`,0.2]]);
  [['⛽','Шатахуун',84,600],['📱','Гар утас',550,600],['🚗','Машин',84,850],['💊','Эм',550,850]].forEach(([e,l,x,y],i)=>{
    h+=ITEM(x,y,e,l,(t-0.1-i*0.08)/0.4,(t-tw[i]+0.12)/0.3)+POP((t-tw[i]+0.12)/0.3);});
  h+=V.chip(84,1176,'Яагаад вэ? Жишээгээр үзье',(t-tb+0.1)/0.4,GOLD,44);
  return h;
},
s1(t,d,si){
  const ta=W(si,'арван'),tb=W(si,'бодъё');
  let h=TITLE(t+0.25,84,330,[['Энгийн жишээ','lt',60,'',0.05],['Гадаадаас машин авъя','bd',62,'',0.2]]);
  const k=eio((t-ta+0.4)/0.45),o=clamp((t-ta+0.1)/0.25),n=Math.round(100*eio((t-ta+0.1)/0.7))*100;   // car slides left, the price lands on «арван мянган»
  let c=LBL('Гадаадаас авах машин')+EMO('🚗',300,lerp(306,40,k),104)
    +`<div style="position:absolute;left:0;top:0;right:0;bottom:0;opacity:${o.toFixed(3)}"><div class="meta" style="position:absolute;left:404px;top:150px;font-size:26px">Үнэ</div>
      <div class="bd" style="position:absolute;left:400px;top:196px;font-size:108px;line-height:1;white-space:nowrap;${V.grad(GOLD,.5)}">$${V.num(n)}</div>
      <div class="meta" style="position:absolute;left:404px;top:322px;font-size:26px">ам.доллар</div></div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.5,c,44)+POP((t-ta+0.1)/0.3);
  h+=V.chip(84,1388,'Үнийг нь доллараар төлнө',(t-tb+0.1)/0.4,GOLD,42);
  return h;
},
s2(t,d,si){
  const tx=W(si,'хоёр'),th=W(si,'хорин'),ts=W(si,'сая');
  let h=TITLE(t+0.25,84,330,[['Нэг доллар','lt',60,'',0.05],['= 2 000₮','bd',150,`color:${GREEN}`,tx-0.15]]);
  const B=clamp((t-th+0.12)/0.2),n=Math.round(20*eio((t-th+0.1)/0.8));
  h+=CALC(t,'Машины үнэ төгрөгөөр','2 000₮',GREEN,(t-tx-0.2)/0.35,RES('= ?',`color:${GOLD}`,1-B)+RES(`= ${n} сая₮`,V.grad(GREEN,.5),B))+POP((t-th+0.1)/0.3);
  h+=V.chip(84,1388,'Машин: 20 000 000₮',(t-ts-0.1)/0.4,GREEN,44);
  return h;
},
s3(t,d,si){
  const tg=W(si,'гурван'),th=W(si,'гучин'),ts=W(si,'сая');
  let h=TITLE(t+0.25,84,330,[['Харин ханш өсөөд','lt',60,'',0.05],['= 3 500₮','bd',150,`color:${RED}`,tg-0.15]]);
  const B=clamp((t-th+0.12)/0.2),n=Math.round(lerp(20,35,eio((t-th+0.1)/0.9)));   // the same car: 20 → 35 сая
  h+=CALC(t,'Яг ижил машин','3 500₮',RED,(t-tg-0.2)/0.35,RES(`= ${n} сая₮`,'color:rgba(255,255,255,.55)',1-B)+RES(`= ${n} сая₮`,V.grad(RED,.5),B))+POP((t-th+0.1)/0.3);
  h+=V.chip(84,1388,'Яг ижил машин: 35 000 000₮',(t-ts-0.1)/0.4,RED,42);
  return h;
},
s4(t,d,si){
  const tz=W(si,'зөвхөн');
  let h=TITLE(t+0.25,84,330,[['Яг ижил машин','lt',60,'',0.05],['+15 сая₮','bd',170,`color:${RED}`,0.25]]);
  h+=CARX(84,'$1 = 2 000₮','20 сая₮','#fff',(t+0.1)/0.4)+CARX(576,'$1 = 3 500₮','35 сая₮',RED,(t-0.3)/0.4);
  const k=eo((t-0.55)/0.3);
  h+=`<div class="a" style="left:502px;top:797px;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#FF7A66,#E00000 70%);box-shadow:0 0 34px rgba(255,31,31,.6);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;opacity:${k.toFixed(3)};transform:scale(${lerp(.5,1,k).toFixed(3)})">→</div>`;
  h+=V.chip(84,1388,'Зөвхөн төгрөг суларсан',(t-tz+0.1)/0.4,RED,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 7 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);},
});
scenes.hook.mood='#FF2A1A';scenes.hook.moodOp=.13;scenes.s1.mood='#FFB02E';scenes.s1.moodOp=.12;scenes.s2.mood='#3BD16F';scenes.s2.moodOp=.11;scenes.s3.mood='#FF2A1A';scenes.s3.moodOp=.14;scenes.s4.mood='#FF2A1A';scenes.s4.moodOp=.14;
