// L005c — «Дэлхий дээр хэдэн Монгол бий вэ?»: 9:16 clip cut from the long video L005 (Цөөхүүлээ)  — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='КЛИП · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const POP=k=>(ap(k,0),'');
const FADE=(op,inner)=>`<div class="a" style="left:0;top:0;width:1080px;height:1920px;opacity:${clamp(op).toFixed(3)}">${inner}</div>`;
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
// flag emoji render ≈1.34× wider than their font-size box — leave room on the right
const FLAG=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
// tile (glass card at y=600): flag, country, detail line(s)
const TILE=(x,w,e,name,det,col,k,fs=50)=>V.card(x,600,w,470,k,FLAG(e,150,(w-200)/2,52)+`<div class="lt" style="position:absolute;left:0;right:0;top:246px;text-align:center;font-size:34px;line-height:1">${name}</div><div class="bd" style="position:absolute;left:0;right:0;top:${fs>44?312:306}px;text-align:center;font-size:${fs}px;line-height:1.16;color:${col}">${det}</div>`,40);
// horizontal bar row inside a card: flag, label, bar that grows to frac, value counting up
const HBAR=(y,e,l,v,max,col,k)=>{const g=eo(k),w=470*v/max*g;return FLAG(e,84,40,y)
  +`<div class="bd" style="position:absolute;left:170px;top:${y-8}px;font-size:34px;line-height:1;white-space:nowrap">${l}</div>
   <div style="position:absolute;left:170px;top:${y+44}px;width:${w.toFixed(1)}px;height:40px;border-radius:14px;background:linear-gradient(90deg,color-mix(in srgb,${col} 70%,#000),${col});box-shadow:0 0 30px ${col}77,inset 0 2px 0 rgba(255,255,255,.4)"></div>
   <div class="bd" style="position:absolute;left:${(190+w).toFixed(1)}px;top:${y+42}px;font-size:44px;line-height:1;white-space:nowrap;color:${col};opacity:${clamp(k*4).toFixed(3)}">${(v*g).toFixed(1)} сая</div>`;};

Object.assign(scenes,{
hook(t,d,si){
  const tz=W(si,'зөвхөн');
  let h=TITLE(t+0.4,84,330,[['Дэлхий дээр','lt',64,'',0.05],['Хэдэн Монгол бий вэ?','bd',66,`color:${GOLD}`,0.2]]);
  h+=V.emo(330,610,420,'🌏',(t+0.15)/0.5,{bob:0,glow:'rgba(80,160,255,.3)'});
  // the flag sits on the globe; two question marks hint at "elsewhere too"
  h+=`<div class="a" style="left:470px;top:560px;width:140px;height:140px;font-size:140px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.5));${ap((t-0.5)/0.4,20)}">🇲🇳</div>`;
  [[220,700,-12,0],[800,760,10,.2]].forEach(([x,y,r,dl])=>{const k=eo((t-tz-dl+0.1)/0.3);
    h+=`<div class="a bd" style="left:${x}px;top:${y}px;font-size:120px;line-height:1;color:${GOLD};opacity:${k.toFixed(3)};transform:rotate(${r}deg) scale(${lerp(.4,1,k).toFixed(3)})">?</div>`;});
  h+=POP((t-tz+0.1)/0.3);
  h+=V.chip(84,1176,'Зөвхөн Монгол Улсад биш',(t-tz+0.1)/0.4,GOLD,44);
  return h;
},
s1(t,d,si){
  const tz=W(si,'зургаан'),tb=W(si,'бүртгэгджээ');
  const A=1-clamp((t-tz+0.3)/0.15),B=clamp((t-tz+0.12)/0.2);   // question first, the answer lands on «зургаан»
  const L1=st=>['Хятадын 2020 оны тооллогоор','lt',52,st,0.05];
  let h=TITLE(t+0.25,84,330,[L1('')])
       +FADE(A,TITLE(t+0.25,84,330,[L1('visibility:hidden'),['Тэнд хэдэн Монгол?','bd',74,'',0.2]]))
       +FADE(B,TITLE(t+0.25,84,330,[L1('visibility:hidden'),['6 сая+ Монгол','bd',102,`color:${RED}`,tz-0.15]]));
  const n=Math.round(6290204*eio((t-tz+0.1)/1.5));
  let c=LBL('Хятад дахь Монгол үндэстэн')+FLAG('🇨🇳',200,60,135)
    +`<div class="meta" style="position:absolute;left:380px;top:162px;font-size:26px">Бүртгэгдсэн хүн</div>
      <div class="bd" style="position:absolute;left:376px;top:208px;font-size:96px;line-height:1;white-space:nowrap;color:${GOLD};opacity:${A.toFixed(3)}">?</div>
      <div class="bd" style="position:absolute;left:376px;top:208px;font-size:96px;line-height:1;white-space:nowrap;opacity:${B.toFixed(3)};${V.grad(RED,.5)}">${V.num(n)}</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.5,c,44)+POP((t-tz+0.1)/0.3);
  h+=V.chip(84,1388,'7 дахь хүн амын тооллогын дүн',(t-tb+0.1)/0.4,RED,40);
  return h;
},
s2(t,d,si){
  const tm=W(si,'монгол'),tb=W(si,'бараг');
  let h=TITLE(t+0.25,84,330,[['Монгол Улсын хүн амаас','lt',54,'',0.05],['Бараг 2 дахин их','bd',84,`color:${GOLD}`,tb-0.15]]);
  let c=LBL('Монгол хүний тоо')+HBAR(110,'🇲🇳','Монгол Улс',3.5,6.3,BLU,(t-tm+0.3)/0.7)+HBAR(284,'🇨🇳','Хятад дахь Монголчууд',6.3,6.3,RED,(t-0.1)/0.9);
  h+=V.card(84,600,912,470,(t+0.1)/0.5,c,44)+POP((t-tm+0.3)/0.4)+POP((t-tb)/0.3);
  h+=V.chip(84,1388,'≈ 1.8 дахин',(t-tb-0.3)/0.4,GOLD,44);
  return h;
},
s3(t,d,si){
  const tb=W(si,'буриад'),tk=W(si,'халимаг'),tu=W(si,'угсаатнууд');
  let h=TITLE(t+0.25,84,330,[['Оросод ч','lt',60,'',0.05],['Монгол угсаатнууд','bd',76,`color:${BLU}`,0.25]]);
  let c=LBL('Оросын Холбооны Улс')+FLAG('🇷🇺',170,(912-228)/2,62);
  [['Буриад',tb,40],['Халимаг',tk,476]].forEach(([l,tt,x])=>{const k=eo((t-tt+0.15)/0.35);
    c+=`<div style="position:absolute;left:${x}px;top:272px;width:396px;height:158px;border-radius:30px;background:linear-gradient(180deg,rgba(79,182,255,.2),rgba(79,182,255,.07));box-shadow:inset 0 0 0 2px rgba(79,182,255,.5),0 0 34px rgba(79,182,255,.16);opacity:${k.toFixed(3)};transform:scale(${lerp(.8,1,k).toFixed(3)})"><div class="bd" style="position:absolute;left:0;right:0;top:50px;text-align:center;font-size:60px;line-height:1">${l}</div></div>`;});
  h+=V.card(84,600,912,470,(t+0.1)/0.45,c,44)+POP((t-tb+0.15)/0.35)+POP((t-tk+0.15)/0.35);
  h+=V.chip(84,1388,'Хилийн цаадах Монголчууд',(t-tu-0.2)/0.4,BLU,40);
  return h;
},
s4(t,d,si){
  const td=W(si,'дэлхий'),tn=W(si,'нийт'),ta=W(si,'арав');
  const A=1-clamp((t-td+0.3)/0.15),B=clamp((t-td+0.12)/0.2);   // title A fades out, then title B fades in
  const n=Math.round(10*eio((t-tn+0.15)/(ta-tn+0.25)));
  let h=FADE(A,TITLE(t+0.25,84,330,[['Түүх биднийг','lt',60,'',0.05],['Хилээр хуваасан ч','bd',78,`color:${GOLD}`,0.2]]))
       +FADE(B,TITLE(t-td+0.4,84,330,[['Дэлхий дээрх нийт Монголчууд','lt',48,'',0.05],[`~${n} сая`,'bd',170,`color:${RED}`,tn-td+0.1]]));
  h+=TILE(84,280,'🇲🇳','Монгол Улс','3.5 сая',BLU,(t+0.1)/0.4)+TILE(400,280,'🇨🇳','Хятад','6.3 сая',RED,(t-0.3)/0.4)+TILE(716,280,'🇷🇺','Орос','Буриад<br>Халимаг',GOLD,(t-0.7)/0.4,40);
  h+=POP((t-ta+0.1)/0.3);
  h+=V.chip(84,1388,'3.5 + 6.3 + … ≈ 10 сая',(t-ta-0.3)/0.4,GOLD,42);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 3.5 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);},
});
scenes.hook.mood='#2F8CFF';scenes.hook.moodOp=.12;scenes.s1.mood='#FF2A1A';scenes.s1.moodOp=.14;scenes.s2.mood='#FFB02E';scenes.s2.moodOp=.12;scenes.s3.mood='#2F8CFF';scenes.s3.moodOp=.13;scenes.s4.mood='#FF2A1A';scenes.s4.moodOp=.14;
