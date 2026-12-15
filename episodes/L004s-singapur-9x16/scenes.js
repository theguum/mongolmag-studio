// L004s — 9:16 summary of "Сингапур хэрхэн баян улс болсон бэ?"  — design v3 (engine/short3.html; "engine":"v3" in script.json)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
// sound cue: a pop when k crosses 0 (uses the ap() recorder), draws nothing
const POP=k=>(ap(k,0),'');
// list row (glass card 912x132): emoji, bold label, optional extra (tick badge)
const ROW=(y,e,l,k,extra='')=>V.card(84,y,912,132,k,`<div style="position:absolute;left:8px;top:-4px;width:140px;height:140px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.17),transparent)"></div><div style="position:absolute;left:34px;top:22px;width:88px;height:88px;font-size:88px;line-height:1;filter:drop-shadow(0 8px 12px rgba(0,0,0,.4))">${e}</div><div class="bd" style="position:absolute;left:158px;top:43px;font-size:46px;line-height:1;white-space:nowrap">${l}</div>${extra}`,34);
const TICK=(k,col=GREEN,ch='✓')=>`${POP(k)}<div style="position:absolute;right:30px;top:30px;width:72px;height:72px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:800;opacity:${eo(k).toFixed(3)};transform:scale(${lerp(.5,1,eo(k)).toFixed(3)});box-shadow:0 0 26px ${col}88">${ch}</div>`;
// vertical bar inside a card: centre x, baseline y, width, full height, hex colour, value text, k 0..1
const BAR=(cx,base,w,hh,col,val,k)=>{const bh=Math.max(10,hh*eo(k));
  return `<div style="position:absolute;left:${cx-w/2}px;top:${(base-bh).toFixed(1)}px;width:${w}px;height:${bh.toFixed(1)}px;border-radius:20px 20px 8px 8px;background:linear-gradient(180deg,color-mix(in srgb,${col} 68%,#fff),${col} 45%,color-mix(in srgb,${col} 68%,#000));box-shadow:0 0 44px ${col}77,inset 0 2px 0 rgba(255,255,255,.5);opacity:${clamp(k*5).toFixed(3)}"></div>
   <div style="position:absolute;left:${cx-220}px;width:440px;top:${(base-bh-64).toFixed(1)}px;text-align:center;opacity:${clamp(k*5).toFixed(3)}"><span class="bd" style="display:inline-block;font-size:50px;line-height:1;${V.grad(col,.5)}">${val}</span></div>`;};
// column footer: flag + name
const FOOT=(cx,y,f,l,k=1)=>`<div style="position:absolute;left:${cx-220}px;width:440px;top:${y}px;text-align:center;font-size:36px;font-weight:800;text-transform:uppercase;white-space:nowrap;opacity:${eo(k).toFixed(3)}"><span style="font-size:34px;margin-right:14px">${f}</span>${l}</div>`;

Object.assign(scenes,{
hook(t,d,si){
  const tl=W(si,'ли'),tv=W(si,'телевизийн'),tn=W(si,'нулимсаа');
  const X=190,Y=396,TW=700,TH=430,SW=500;
  const fA=1-eo((t-tl+0.45)/0.3),fC=eo((t-tn+0.1)/0.3),fB=(1-fA)*(1-fC);
  const noise=0.05+0.03*Math.sin(t*40),fl=.93+.07*Math.sin(t*23)*Math.sin(t*7.3);
  // an old TV set: the picture is the story (new nation -> the leader speaks -> tears)
  let scr=`<div style="position:absolute;inset:0;filter:grayscale(.8) contrast(1.08) brightness(${fl.toFixed(3)})"><div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,#75706a,#1c1a18 80%)"></div>
     <div style="position:absolute;inset:0;opacity:${fA.toFixed(3)}"><div style="position:absolute;left:0;right:0;top:62px;text-align:center;font-size:150px;line-height:1">🇸🇬</div><div class="bd" style="position:absolute;left:0;right:0;top:240px;text-align:center;font-size:78px;line-height:1;letter-spacing:.05em">1965</div></div>
     <div style="position:absolute;inset:0;opacity:${fB.toFixed(3)}"><div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:210px;line-height:1">🎙️</div></div>
     <div style="position:absolute;inset:0;opacity:${fC.toFixed(3)}"><div style="position:absolute;left:0;right:0;top:30px;text-align:center;font-size:218px;line-height:1;transform:translateY(${(Math.sin(t*9)*3).toFixed(1)}px)">😢</div></div>
     <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.82));opacity:${(1-fA).toFixed(3)}"></div>
     <div class="bd" style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:40px;line-height:1;letter-spacing:.14em;opacity:${eo((t-tl+0.1)/0.4).toFixed(3)}">Ли Куан Ю</div></div>
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,${noise.toFixed(3)}) 0 2px,transparent 2px 5px)"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 28% 12%,rgba(255,255,255,.16),transparent 46%),radial-gradient(closest-side,transparent 62%,rgba(0,0,0,.55))"></div>
    <div style="position:absolute;left:24px;top:22px;display:flex;align-items:center;gap:10px;padding:8px 16px 8px 14px;border-radius:10px;background:rgba(0,0,0,.6);font-weight:800;font-size:24px;letter-spacing:.14em;opacity:${eo((t-tv+0.1)/0.3).toFixed(3)}"><i style="display:block;width:14px;height:14px;border-radius:50%;background:#FF2A1A;box-shadow:0 0 12px #FF2A1A;opacity:${(.45+.55*(Math.sin(t*6)>0)).toFixed(2)}"></i>ШУУД</div>`;
  const ant=r=>`<div style="position:absolute;left:${TW/2-3}px;top:-104px;width:6px;height:112px;border-radius:3px;background:linear-gradient(180deg,#e6ded2,#6d655c);transform-origin:50% 100%;transform:rotate(${r}deg)"><i style="position:absolute;left:-5px;top:-8px;width:16px;height:16px;border-radius:50%;background:#e6ded2"></i></div>`;
  let h=`<div class="a" style="left:${X}px;top:${Y}px;width:${TW}px;height:${TH}px;${ap((t+0.3)/0.45,40)}">${ant(-36)+ant(36)}
    <div style="position:absolute;left:-60px;right:-60px;top:-60px;bottom:-60px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,170,90,.16),transparent)"></div>
    <div style="position:absolute;inset:0;border-radius:56px;background:linear-gradient(160deg,#5a4634,#2a1e15 58%,#19110b);box-shadow:inset 0 0 0 3px rgba(255,255,255,.14),inset 0 4px 0 rgba(255,255,255,.2),0 34px 80px rgba(0,0,0,.6)"></div>
    <div style="position:absolute;left:30px;top:30px;width:${SW}px;height:${TH-60}px;border-radius:46px;overflow:hidden;box-shadow:0 0 0 6px #0d0906,0 0 0 8px rgba(255,255,255,.1)">${scr}</div>
    ${[70,170].map(y=>`<div style="position:absolute;left:${SW+74}px;top:${y}px;width:72px;height:72px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#8a7a68,#2c2118 72%);box-shadow:inset 0 0 0 3px rgba(0,0,0,.45),0 4px 10px rgba(0,0,0,.5)"><i style="position:absolute;left:33px;top:8px;width:6px;height:26px;border-radius:3px;background:#e6ded2;transform-origin:50% 28px;transform:rotate(${y*1.7}deg)"></i></div>`).join('')}
    ${[0,1,2,3,4].map(i=>`<div style="position:absolute;left:${SW+66}px;top:${282+i*22}px;width:88px;height:8px;border-radius:4px;background:rgba(0,0,0,.5);box-shadow:0 1px 0 rgba(255,255,255,.12)"></div>`).join('')}</div>`;
  h+=TITLE(t+0.4,84,862,[['1965 · 8-р сарын 9','lt',64,'',0.1],['Жижигхэн','bd',132,'',0.2],['арал','bd',132,`color:${RED}`,0.3]]);
  h+=V.chip(84,1262,'ба нэг удирдагчийн нулимс',(t-tn+0.1)/0.4,RED,44);
  return h;
},
poor(t,d,si){
  const ts=[W(si,'ус'),W(si,'газрын'),W(si,'арми')],tj=W(si,'жижигхэн');
  let h=TITLE(t+0.25,84,330,[['Түүний улсад','lt',56,'',0.05],['Юу ч байгаагүй','bd',94,`color:${RED}`,0.15]]);
  [['💧','Ус'],['⛏️','Баялаг'],['🪖','Арми']].forEach(([e,l],i)=>{const x=eo((t-ts[i]-0.2)/0.35);h+=POP((t-ts[i]-0.2)/0.35);
    h+=V.card(84+i*316,580,280,500,(t-ts[i]+0.25)/0.4,`<div style="position:absolute;left:55px;top:64px;width:170px;height:170px;font-size:170px;line-height:1;filter:grayscale(${(x*.7).toFixed(2)}) drop-shadow(0 12px 16px rgba(0,0,0,.45));opacity:${lerp(1,.72,x).toFixed(2)}">${e}</div>
      <div class="bd" style="position:absolute;left:0;right:0;top:282px;text-align:center;font-size:46px;line-height:1">${l}</div>
      <div class="meta" style="position:absolute;left:0;right:0;top:346px;text-align:center;font-size:24px;color:${RED};opacity:${x.toFixed(3)}">байхгүй</div>
      <div style="position:absolute;left:102px;top:392px;width:76px;height:76px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:800;opacity:${x.toFixed(3)};transform:scale(${lerp(.4,1,x).toFixed(3)});box-shadow:0 0 30px rgba(255,31,31,.6)">✗</div>`,40);});
  h+=V.chip(84,1388,'Жижигхэн арал · 1965',(t-tj+0.1)/0.4,RED,38);
  return h;
},
rich(t,d,si){
  const tsg=W(si,'сингапурын'),ta=W(si,'америкаас'),td=W(si,'давжээ');
  const k1=(t-0.15)/0.9,k2=(t-tsg+0.2)/1.3,k3=(t-ta+0.15)/1.1;
  let h=TITLE(t+0.25,84,330,[['60 жилд орлого','lt',56,'',0.05],['~175 дахин','bd',124,`color:${RED}`,0.15]]);
  h+=POP(k2)+POP(k3);
  h+=V.card(84,580,912,510,(t+0.1)/0.5,`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px">Нэг хүнд ногдох ДНБ · ам.доллар</div>`
    +BAR(176,412,190,270*516/90700,'#C9C9CF','$'+V.num(516*eo(k1)),k1)+BAR(456,412,190,270,RED,'$'+V.num(90700*eo(k2)),k2)+BAR(736,412,190,270*85800/90700,BLU,'$'+V.num(85800*eo(k3)),k3)
    +FOOT(176,434,'🇸🇬','1965',k1*3)+FOOT(456,434,'🇸🇬','2024',k2*3)+FOOT(736,434,'🇺🇸','АНУ',k3*3),44);
  h+=V.chip(84,1388,'Сингапур АНУ-аас давсан',(t-td+0.2)/0.4,GOLD,38);
  return h;
},
port(t,d,si){
  const tb=W(si,'боомтыг'),C=[RED,BLU,GOLD,GREEN,'#FF8A3D','#E9E9EE'];
  let h=TITLE(t+0.25,84,330,[['Малаккын хоолойн үүдэнд','lt',52,'',0.05],['Дэлхийн','bd',118,'',0.15],['том боомт','bd',118,`color:${RED}`,0.3]]);
  // containers stack up on the quay
  for(let i=0;i<25;i++){const c=i%5,r=Math.floor(i/5),k=eo((t-0.25-i*0.125)/0.4),col=C[(i*7+r)%6];
    h+=`<div class="a" style="left:${496+c*100}px;top:${(1024-r*74-(1-k)*70).toFixed(1)}px;width:92px;height:66px;border-radius:8px;background:repeating-linear-gradient(90deg,rgba(0,0,0,.16) 0 3px,transparent 3px 13px),linear-gradient(180deg,color-mix(in srgb,${col} 78%,#fff),${col} 40%,color-mix(in srgb,${col} 62%,#000));box-shadow:inset 0 0 0 2px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.35),0 6px 14px rgba(0,0,0,.4);opacity:${k.toFixed(3)}"></div>`;}
  h+=V.emo(84,690,370,'🚢',(t+0.1)/0.5,{glow:'rgba(79,182,255,.22)',bob:9});
  h+=`<div class="a" style="left:84px;top:1097px;width:912px;height:5px;border-radius:3px;background:linear-gradient(90deg,rgba(79,182,255,.8),rgba(255,255,255,.3));opacity:${eo(t/0.5).toFixed(3)}"></div>`;
  h+=V.chip(84,1388,'2024 · 41 сая контейнер',(t-tb+0.1)/0.4,GOLD,38);
  return h;
},
invite(t,d,si){
  const tc=W(si,'компаниудыг'),tx=W(si,'татварын'),tg=W(si,'бэлэн'),te=W(si,'цахилгаан'),ta=W(si,'бүгдийг');
  let h=TITLE(t+0.25,84,330,[['Бусад нь айж байхад','lt',52,'',0.05],['Дэлхийг урьсан','bd',92,`color:${RED}`,0.15]]);
  ['🇺🇸','🇯🇵','🇩🇪','🇬🇧'].forEach((f,i)=>{h+=`<div class="a" style="left:${84+i*259}px;top:${(548+Math.sin(t*1.6+i*1.3)*5).toFixed(1)}px;font-size:100px;line-height:1;${ap((t-tc+0.35-i*0.14)/0.4,30)}">${f}</div>`;});
  [['💸','Татварын хөнгөлөлт',tx],['🏗️','Бэлэн газар',tg],['⚡','Цахилгаан, зам',te]].forEach(([e,l,at],i)=>h+=ROW(690+i*144,e,l,(t-at+0.15)/0.4,TICK((t-ta-i*0.14)/0.3)));
  h+=V.chip(84,1388,'Бүгдийг нь бэлдэж өгсөн',(t-ta+0.1)/0.4,GREEN,38);
  return h;
},
clean(t,d,si){
  const tx=W(si,'хээл'),th=W(si,'хатуу');
  let h=TITLE(t+0.25,84,330,[['Авлигагүй төр','lt',56,'',0.05],['3-р байр','bd',124,`color:${RED}`,0.15]]);
  h+=`<div class="a meta" style="left:88px;top:552px;font-size:23px;${ap((t-0.3)/0.4)}">180 орноос · 2024 · авлигын индекс</div>`;
  const big=(x,e,cap,l,col,k,on)=>V.card(x,620,430,470,k,`<div class="meta" style="position:absolute;left:30px;top:26px;font-size:22px;color:${col}">${cap}</div>
     <div style="position:absolute;left:125px;top:92px;width:180px;height:180px;font-size:180px;line-height:1;filter:drop-shadow(0 14px 18px rgba(0,0,0,.45));transform:scale(${(1+.05*Math.sin(t*2.4+x)).toFixed(3)})">${e}</div>
     <div class="bd" style="position:absolute;left:0;right:0;top:312px;text-align:center;font-size:48px;line-height:1.04;white-space:normal;color:${col}">${l}</div>`,40,on?`box-shadow:0 0 60px ${col}55,inset 0 0 0 2px ${col}`:'');
  h+=big(84,'💼','Урамшуулал','Өндөр<br>цалин',GREEN,(t+0.05)/0.45,false)+big(566,'⚖️','Хариуцлага','Хатуу<br>шийтгэл',RED,(t-tx+0.15)/0.45,t>th);
  h+=V.chip(84,1388,'Сайн цалин + хатуу хууль',(t-th+0.1)/0.4,RED,38);
  return h;
},
key(t,d,si){
  const tr=W(si,'баялаг'),tb=W(si,'биш'),ti=W(si,'итгэж'),te=W(si,'боловсролтой'),td=W(si,'дэлхийд'),tz=W(si,'зориг');
  let h=TITLE(t+0.25,84,330,[['Баян болгодог нь','lt',56,'',0.05],['Баялаг','bd',112,'opacity:.5;text-decoration:line-through;text-decoration-thickness:7px',tr+0.3],['биш','bd',124,`color:${RED}`,tb+0.35]]);
  // "not the resources": the pickaxe is crossed out, then makes room for the three real reasons
  const pk=eo((t+0.1)/0.4)*(1-eo((t-ti+0.35)/0.3)),xk=eo((t-tr-0.1)/0.25);h+=POP((t-tr-0.1)/0.25);
  h+=`<div class="a" style="left:420px;top:742px;width:240px;height:240px;opacity:${pk.toFixed(3)}"><div style="position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,200,90,.2),transparent)"></div><div style="font-size:240px;line-height:1;filter:grayscale(${(xk*.75).toFixed(2)}) drop-shadow(0 16px 22px rgba(0,0,0,.5))">⛏️</div>
    <div style="position:absolute;left:150px;top:140px;width:110px;height:110px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:800;opacity:${xk.toFixed(3)};transform:scale(${lerp(.4,1,xk).toFixed(3)});box-shadow:0 0 40px rgba(255,31,31,.65)">✗</div></div>`;
  [['🤝','Итгэж болох төр',ti],['🎓','Боловсролтой хүмүүс',te],['🌍','Дэлхийд нээлттэй',td]].forEach(([e,l,at],i)=>h+=ROW(668+i*144,e,l,(t-at+0.15)/0.4));
  h+=V.chip(84,1388,'Төр · Боловсрол · Нээлттэй байдал',(t-tz+0.1)/0.4,GOLD,38);
  return h;
},
mn(t,d,si){
  const tb=W(si,'баялгаар'),ts=W(si,'сингапураас'),tg=W(si,'гэвч'),to=W(si,'орлогоор'),ta=W(si,'арав'),th=W(si,'хоцорч');
  const A=1-eo((t-tg+0.35)/0.3),B=eo((t-tg+0.05)/0.45),L=228,R=684;
  // two phases in the same two columns: resources (Mongolia wins) -> income (Singapore wins ~13x)
  let h=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,330,[['Газрын баялгаар','lt',56,'',0.05],['Монгол баян','bd',118,'',0.15]])}</div>`;
  h+=TITLE(t-tg+0.25,84,330,[['Гэвч орлогоор','lt',56,'',0.35],['~13 дахин','bd',124,`color:${RED}`,ta-tg+0.25]]);
  const res=(cx,ok,k)=>`<div style="position:absolute;left:${cx-85}px;top:82px;width:170px;height:170px;font-size:170px;line-height:1;filter:${ok?'':'grayscale(.9) '}drop-shadow(0 12px 16px rgba(0,0,0,.45));opacity:${(eo(k)*(ok?1:.45)).toFixed(3)};transform:translateY(${((1-eo(k))*24).toFixed(1)}px)">⛏️</div>
     <div style="position:absolute;left:${cx-150}px;width:300px;top:290px;text-align:center;opacity:${eo(k-.5).toFixed(3)}"><span style="display:inline-block;padding:12px 26px;border-radius:999px;font-size:32px;font-weight:800;text-transform:uppercase;background:${ok?'rgba(59,209,111,.18)':'rgba(255,31,31,.16)'};box-shadow:inset 0 0 0 2px ${ok?GREEN:RED};color:${ok?GREEN:'#FF6A5C'}">${ok?'✓ Арвин':'✗ Байхгүй'}</span></div>`;
  const kS=(t-tg-0.05)/1.3,kM=(t-to+0.2)/0.9;h+=POP(kS)+POP(kM);
  let c=`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px;opacity:${A.toFixed(3)}">Газрын баялаг</div><div class="meta" style="position:absolute;left:40px;top:28px;font-size:22px;opacity:${B.toFixed(3)}">Нэг хүнд ногдох ДНБ · 2024</div>`;
  c+=`<div style="position:absolute;inset:0;opacity:${A.toFixed(3)}">${res(L,true,(t-tb+0.3)/0.4)+res(R,false,(t-ts+0.2)/0.4)}</div>`;
  c+=`<div style="position:absolute;inset:0;opacity:${B.toFixed(3)}">${BAR(L,386,200,250*6750/90700,BLU,'$'+V.num(6750*eo(kM)),kM)+BAR(R,386,200,250,RED,'$'+V.num(90700*eo(kS)),kS)}</div>`;
  c+=FOOT(L,410,'🇲🇳','Монгол',(t-0.1)/0.4)+FOOT(R,410,'🇸🇬','Сингапур',(t-0.25)/0.4);
  h+=V.card(84,600,912,490,(t+0.1)/0.5,c,44);
  h+=V.chip(84,1388,'Бид 13 дахин хоцорч байна',(t-th+0.1)/0.4,RED,38);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 4 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);}
});
scenes.hook.mood='#FFB02E';scenes.hook.moodOp=.12;scenes.poor.mood='#FF2A1A';scenes.rich.mood='#FFB02E';scenes.rich.moodOp=.1;scenes.port.mood='#2F8CFF';scenes.port.moodOp=.13;scenes.invite.mood='#FFB02E';scenes.invite.moodOp=.1;scenes.clean.mood='#2F8CFF';scenes.clean.moodOp=.12;scenes.key.mood='#FFB02E';scenes.key.moodOp=.1;scenes.mn.mood='#FF2A1A';
