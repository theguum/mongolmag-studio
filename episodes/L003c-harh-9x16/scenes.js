// L003c — «Харх ба товчлуур»: 9:16 clip cut from the long video L003 (Допамин)  — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='КЛИП · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const POP=k=>(ap(k,0),'');
const LBL=tx=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">${tx}</div>`;
// rat inside a card (the emoji faces left; flipped = faces right)
const RAT=(x,y,s,op=1,flip=true)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;${flip?'transform:scaleX(-1);':''}opacity:${op};filter:drop-shadow(0 10px 16px rgba(0,0,0,.5))">🐀</div>`;
// push button inside a card: (x,y) = top-left of its 170x70 base
const BTN=(x,y,down)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:170px;height:70px;border-radius:16px;background:linear-gradient(180deg,#3a3a3e,#1c1c20);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)"></div><div style="position:absolute;left:${x+28}px;top:${y-(down?16:44)}px;width:114px;height:${down?30:58}px;border-radius:50% 50% 12px 12px;background:radial-gradient(circle at 35% 30%,#FF8A7A,#D00000 70%);box-shadow:0 0 ${down?50:20}px rgba(255,31,31,.8)"></div>`;
const BADGE=(k,col,ch)=>`<div style="position:absolute;right:24px;top:20px;width:72px;height:72px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:800;opacity:${eo(k).toFixed(3)};transform:scale(${lerp(.5,1,eo(k)).toFixed(3)});box-shadow:0 0 26px ${col}88">${ch}</div>`;
const ZAP=(x,y,s,op)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;opacity:${clamp(op).toFixed(3)};filter:drop-shadow(0 0 22px ${GOLD})">⚡</div>`;
// the rig shared by two scenes: rat, button, and the wire from the button to the electrode in its head
const RIG=(down)=>{const dx=down?40:0,hx=372+dx,hy=232;
  return `<svg viewBox="0 0 912 480" width="912" height="480" style="position:absolute;left:0;top:0;overflow:visible"><path d="M650,405 C800,405 800,290 770,200 C735,96 470,70 ${hx},${hy}" fill="none" stroke="${down?'#CFEBFF':'#6FB8F0'}" stroke-width="${down?7:5}" stroke-linecap="round" style="filter:drop-shadow(0 0 ${down?18:8}px #2F8CFF)"/></svg>
    <div style="position:absolute;left:0;right:0;top:440px;bottom:0;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04))"></div>`
    +RAT(150+dx,140,300)+BTN(480,370,down)+ZAP(hx-46,hy-104,92,down?1:0);};

Object.assign(scenes,{
hook(t,d,si){
  const tx=W(si,'тархинд'),te=W(si,'электрод');
  let h=TITLE(t+0.4,84,330,[['1954 он · Канад','lt',56,'',0.05],['Харх ба товчлуур','bd',86,`color:${RED}`,0.2]]);
  // a fine electrode is placed in the rat's brain
  const wire=eo((t-tx+0.1)/1.1),zap=clamp((t-te)/0.2)*(.55+.45*Math.sin(t*14));
  let c=LBL('Туршилт');
  c+=RAT(256,120,340);
  c+=`<svg viewBox="0 0 912 480" width="912" height="480" style="position:absolute;left:0;top:0;overflow:visible"><path d="M700,0 C700,120 580,120 508,226" fill="none" stroke="#8FD3FF" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1-wire).toFixed(3)}" style="filter:drop-shadow(0 0 10px #2F8CFF)"/></svg>`;
  c+=ZAP(462,118,96,zap);
  c+=`<div style="position:absolute;left:0;right:0;top:440px;bottom:0;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04))"></div>`;
  h+=V.card(84,600,912,480,(t+0.15)/0.5,c,44,'overflow:hidden')+POP((t-tx+0.1)/0.4)+POP((t-te)/0.3);
  h+=V.chip(84,1176,'Тархинд нь нарийн электрод суулгажээ',(t-te+0.15)/0.4,BLU,40);
  return h;
},
s1(t,d,si){
  const td=W(si,'дарах'),tc=W(si,'цахилгаанаар'),ts=W(si,'салахаа');
  const ph=t<ts?(t-td)*1.15:(ts-td)*1.15+(t-ts)*3,down=t>td&&ph%1<0.4;
  let h=TITLE(t+0.25,84,330,[['Товчлуур дарах бүрт','lt',56,'',0.05],['Тархи өдөөгдөнө','bd',84,`color:${GOLD}`,tc-0.15]]);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,LBL('Товч = тархинд сул цахилгаан')+RIG(down),44,'overflow:hidden')+POP((t-td)/0.3)+POP((t-tc)/0.3);
  h+=V.chip(84,1388,'Харх товчлуураас салахаа больсон',(t-ts+0.1)/0.4,RED,38);
  return h;
},
s2(t,d,si){
  const tc=W(si,'цагт'),th=W(si,'хоолноос'),tn=W(si,'сонгосон');
  const cnt=Math.round(2000*eio((t-tc+0.1)/2.4)),down=(t*3.4)%1<0.4;
  let h=TITLE(t+0.25,84,330,[['Нэг цагт дарсан нь','lt',56,'',0.05],[`${V.num(cnt)}${cnt>=2000?'+':''} удаа`,'bd',118,`color:${RED}`,tc-0.15]]);
  // same rig; the food on the right is ignored
  const no=eo((t-th+0.1)/0.35);
  let c=LBL('Хожмын туршилтууд')+RIG(down);
  c+=`<div style="position:absolute;left:28px;top:306px;width:126px;height:126px;font-size:126px;line-height:1;opacity:${lerp(1,.5,no).toFixed(3)};filter:grayscale(${(no*.6).toFixed(2)})">🧀</div>
    <div class="bd" style="position:absolute;left:28px;width:126px;top:266px;text-align:center;font-size:28px;line-height:1;color:rgba(255,255,255,.75)">Хоол</div>
    <div style="position:absolute;left:50px;top:326px;width:82px;height:82px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:50px;font-weight:800;opacity:${no.toFixed(3)};transform:scale(${lerp(.4,1,no).toFixed(3)});box-shadow:0 0 34px rgba(255,31,31,.65)">✗</div>`;
  h+=V.card(84,600,912,480,1,c,44,'overflow:hidden')+POP((t-tc+0.1)/0.3)+POP((t-th+0.1)/0.35);
  h+=V.chip(84,1388,'Өлсөж байсан ч товчлуурыг сонгосон',(t-tn-0.2)/0.4,RED,38);
  return h;
},
s3(t,d,si){
  const tt=W(si,'таашаалын'),th=W(si,'харин'),tk=W(si,'кент');
  let h=TITLE(t+0.25,84,330,[['Эрдэмтэд эхэндээ','lt',56,'',0.05],['«Таашаалын төв»','bd',82,`color:${GOLD}`,tt-0.15]]);
  h+=V.emo(330,640,420,'🧠',(t+0.1)/0.45,{glow:'rgba(255,200,60,.26)',bob:0});
  const pu=.5+.5*Math.sin(t*5),on=eo((t-tt)/0.4);
  h+=`<div class="a" style="left:${520-60}px;top:${850-60}px;width:120px;height:120px;border-radius:50%;background:radial-gradient(closest-side,#fff,rgba(255,220,90,.95) 30%,rgba(255,170,20,0));opacity:${(on*(.7+.3*pu)).toFixed(3)};transform:scale(${(1+.25*pu).toFixed(3)})"></div>`+POP((t-tt)/0.4);
  // ...but was it really about pleasure?
  [[176,640,-14,0,150],[790,620,12,.16,128],[800,900,8,.32,104]].forEach(([x,y,r,dl,fs])=>{const k=eo((t-th-dl+0.1)/0.28);
    h+=`<div class="a" style="left:${x}px;top:${(y-Math.abs(Math.sin((t-th-dl)*4.5))*12).toFixed(1)}px;font-size:${fs}px;line-height:1;opacity:${k.toFixed(3)};transform:rotate(${r}deg) scale(${lerp(.4,1,k).toFixed(3)})">❓</div>`;});
  h+=POP((t-th+0.1)/0.28);
  h+=V.chip(84,1388,'Кент Берридж · Америкийн судлаач',(t-tk+0.1)/0.4,BLU,38);
  return h;
},
s4(t,d,si){
  const tu=W(si,'устгагдсан'),tch=W(si,'чихрийн'),tdu=W(si,'дуртай'),tf=W(si,'түүнийг'),tb=W(si,'больсон');
  let h=TITLE(t+0.25,84,330,[['Допамин нь устгагдсан харх','lt',52,'',0.05],['Юу болсон бэ?','bd',100,'',0.15]]);
  // intro: the brain's dopamine is switched off
  const A=eo((t+0.1)/0.4)*(1-eo((t-tch+0.4)/0.3)),off=eo((t-tu+0.1)/0.4);
  h+=`<div class="a" style="left:390px;top:650px;width:300px;height:300px;opacity:${A.toFixed(3)}"><div style="position:absolute;inset:0;font-size:300px;line-height:1;filter:grayscale(${(off*.9).toFixed(2)}) drop-shadow(0 14px 22px rgba(0,0,0,.5))">🧠</div>
    <div style="position:absolute;right:-26px;top:-14px;width:104px;height:104px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:62px;font-weight:800;opacity:${off.toFixed(3)};transform:scale(${lerp(.4,1,off).toFixed(3)});box-shadow:0 0 36px rgba(255,31,31,.65)">✗</div></div>
    <div class="a bd" style="left:290px;width:500px;top:980px;text-align:center;font-size:44px;line-height:1;color:${off>.5?RED:'#fff'};opacity:${A.toFixed(3)}">Допамин</div>`+POP((t-tu+0.1)/0.4);
  const card=(x,cap,col,k,inner,on)=>V.card(x,610,430,470,k,`<div class="meta" style="position:absolute;left:30px;top:26px;font-size:22px;color:${col}">${cap}</div>${inner}`,40,on?`box-shadow:0 0 60px ${col}55,inset 0 0 0 2px ${col}`:'');
  // left: it still likes the taste of sugar
  const lk=eo((t-tdu+0.1)/0.35);
  let a=RAT(26,150,210)+`<div style="position:absolute;left:250px;top:${(196-Math.abs(Math.sin(t*4))*10).toFixed(1)}px;width:130px;height:130px;font-size:130px;line-height:1">🍬</div>
    <div style="position:absolute;left:176px;top:96px;font-size:70px;line-height:1;opacity:${lk.toFixed(3)};transform:scale(${lerp(.4,1,lk).toFixed(3)})">😋</div>
    <div class="bd" style="position:absolute;left:0;right:0;top:392px;text-align:center;font-size:38px;line-height:1;color:${GREEN}">Дуртай хэвээр</div>`+BADGE((t-tdu+0.05)/0.3,GREEN,'✓');
  // right: but it no longer goes looking for it
  const st=eo((t-tb+0.2)/0.35);
  let b=RAT(20,196,170,1)+`<div style="position:absolute;left:300px;top:110px;width:96px;height:96px;font-size:96px;line-height:1;opacity:.85">🍬</div>
    <svg viewBox="0 0 430 470" width="430" height="470" style="position:absolute;left:0;top:0"><path d="M186,268 Q250,250 300,196" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/></svg>
    <div style="position:absolute;left:214px;top:204px;width:60px;height:60px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;opacity:${st.toFixed(3)};transform:scale(${lerp(.4,1,st).toFixed(3)})">✗</div>
    <div class="bd" style="position:absolute;left:0;right:0;top:392px;text-align:center;font-size:38px;line-height:1;color:${RED}">Хайхаа больсон</div>`+BADGE((t-tb+0.05)/0.3,RED,'✗');
  h+=card(84,'Амт',GREEN,(t-tch+0.1)/0.45,a,t>tdu)+card(566,'Хайх',RED,(t-tf+0.1)/0.45,b,t>tb)+POP((t-tdu+0.05)/0.3)+POP((t-tb+0.05)/0.3);
  h+=V.chip(84,1388,'Таалагдсан ч хайхаа больсон',(t-tb+0.25)/0.4,RED,38);
  return h;
},
s5(t,d,si){
  const tx=W(si,'хүсэх'),tt=W(si,'тусдаа');
  let h=TITLE(t+0.25,84,330,[['Тархинд тусдаа ажилладаг','lt',52,'',0.05],['Хоёр өөр систем','bd',90,`color:${GOLD}`,0.15]]);
  const tile=(x,e,lbl,sub,col,k)=>V.card(x,620,400,440,k,`<div style="position:absolute;left:105px;top:60px;width:190px;height:190px;font-size:190px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45))">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:296px;text-align:center;font-size:46px;line-height:1;color:${col}">${lbl}</div><div class="meta" style="position:absolute;left:0;right:0;top:362px;text-align:center;font-size:22px">${sub}</div>`,40);
  h+=tile(84,'😋','Таалагдах','амт, таашаал',GREEN,(t+0.1)/0.45)+tile(596,'🎯','Хүсэх','допамин',GOLD,(t-tx+0.15)/0.45);
  h+=`<div class="a bd" style="left:484px;width:112px;top:780px;text-align:center;font-size:110px;line-height:1;color:#fff;${ap((t-tt+0.1)/0.35,0)}">≠</div>`;
  h+=V.chip(84,1388,'Таалагдах ≠ хүсэх',(t-tt+0.2)/0.4,GOLD,42);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 4 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);},
});
scenes.hook.mood='#2F8CFF';scenes.hook.moodOp=.12;scenes.s1.mood='#FFB02E';scenes.s1.moodOp=.12;scenes.s2.mood='#FF2A1A';scenes.s2.moodOp=.13;scenes.s3.mood='#FFB02E';scenes.s3.moodOp=.12;scenes.s4.mood='#8B2CFF';scenes.s4.moodOp=.12;scenes.s5.mood='#FFB02E';scenes.s5.moodOp=.12;
