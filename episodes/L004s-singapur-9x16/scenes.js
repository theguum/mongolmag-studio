// L004s — 9:16 summary of "Сингапур хэрхэн баян улс болсон бэ?"
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const CARD=(x,y,w,h,k,inner,r=30,extra='')=>`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;${extra};${ap(k)}">${inner}</div>`;
const EMO=(x,y,s,e,k=1,extra='')=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1;${extra};${ap(k)}">${e}</div>`;
const NUM=n=>Math.round(n).toLocaleString('en').replace(/,/g,' ');
const ICARD=(x,y,w,h,e,l,s,k,col='#fff')=>CARD(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:110px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:10px;right:10px;bottom:62px;text-align:center;font-size:38px;color:${col}">${l}</div><div style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:26px;opacity:.7">${s}</div>`,30);
function VBARS(t,x,y,h,rows,max){ // rows [[label,value,disp,col,at]]
  return rows.map(([l,v,disp,col,at],i)=>{const k=eo((t-at)/1.2),bh=Math.max(8,h*v/max*k);
    return `<div class="a" style="left:${x+i*300}px;top:${y}px;width:240px;height:${h+120}px;${ap((t-at+0.2)/0.4)}">
     <div class="bd" style="position:absolute;left:-30px;right:-30px;top:${h-bh-70}px;text-align:center;font-size:52px;color:${col}">${disp(k)}</div>
     <div style="position:absolute;left:0;right:0;top:${h-bh}px;height:${bh}px;border-radius:18px;background:${col};box-shadow:0 0 40px ${col}88"></div>
     <div class="bd" style="position:absolute;left:-30px;right:-30px;top:${h+20}px;text-align:center;font-size:36px">${l}</div></div>`;}).join('');
}

Object.assign(scenes,{
hook(t,d,si){
  const tl=W(si,'ли'),tc=W(si,'уйлжээ');
  let h=TITLE(t,84,360,[['1965 · 8-р сарын 9','lt',58,'',0.1],['ЖИЖИГХЭН','bd',140,'',0.4],['АРАЛ','bd',140,`color:${RED}`,0.7],['ба нэг удирдагчийн нулимс','lt',48,'',1.0]]);
  const noise=0.05+0.04*Math.sin(t*40);
  h+=`<div class="a" style="left:140px;top:1060px;width:800px;height:580px;border-radius:50px;background:#1a1612;box-shadow:inset 0 0 0 10px #2b241d,0 30px 80px rgba(0,0,0,.6);${ap((t-0.3)/0.6,30)}">
   <div style="position:absolute;left:44px;top:44px;right:44px;bottom:44px;border-radius:32px;overflow:hidden;background:radial-gradient(circle at 50% 45%,#5a5a5a,#1b1b1b 75%);filter:grayscale(1) contrast(1.1)">
    <div style="position:absolute;left:0;right:0;top:60px;text-align:center;font-size:190px;line-height:1">${t>tc?'😢':'🎙️'}</div>
    <div class="bd" style="position:absolute;left:0;right:0;bottom:60px;text-align:center;font-size:40px;letter-spacing:.12em;opacity:${eo((t-tl)/0.5)}">LEE KUAN YEW</div>
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,${noise}) 0 2px,transparent 2px 5px)"></div></div></div>`;
  return h;
},
poor(t,d,si){
  const tu=W(si,'ус'),tb=W(si,'газрын'),ta=W(si,'арми');
  let h=TITLE(t,84,360,[['Түүний улсад','lt',58,'',0],['ЮУ Ч','bd',150,'',0.2],['БАЙГААГҮЙ','bd',130,`color:${RED}`,0.4]]);
  [['💧','УС',tu],['⛏️','БАЯЛАГ',tb],['🪖','АРМИ',ta]].forEach(([e,l,at],i)=>h+=ICARD(84+i*316,1380,280,320,e,l,'✗ байхгүй',(t-at)/0.4));
  return h;
},
rich(t,d,si){
  const ta=W(si,'америкаас');
  let h=TITLE(t,84,340,[['Нэг хүнд ногдох ДНБ','lt',52,'',0],['60 ЖИЛД','bd',130,'',0.2],['~175×','bd',150,`color:${RED}`,0.5]]);
  h+=VBARS(t,90,1380,380,[['1965',516,k=>'$'+NUM(516*k),'rgba(255,255,255,.6)',0.3],['2024',90700,k=>'$'+NUM(90700*k),RED,0.8],['АНУ',85800,k=>'$'+NUM(85800*k),BLU,ta]],92000);
  return h;
},
port(t,d,si){
  const tb=W(si,'боомтыг');
  let h=TITLE(t,84,360,[['Малаккын хоолойн үүдэнд','lt',52,'',0],['ДЭЛХИЙН','bd',130,'',0.3],['ТОМ БООМТ','bd',130,`color:${RED}`,0.6]]);
  const C=['#FF1F1F','#4FB6FF','#FFD21A','#3BD16F','#ff8a3d','#ffffff'];let s=`<svg class="a" style="left:90px;top:1380px;overflow:visible" width="900" height="420">`;
  for(let i=0;i<50;i++){const col=i%10,row=Math.floor(i/10),k=eo((t-0.3-i*0.06)/0.4);s+=`<rect x="${col*90}" y="${340-row*82-(1-k)*60}" width="84" height="76" rx="6" fill="${C[(i*7)%6]}" opacity="${0.85*k}" stroke="rgba(0,0,0,.35)" stroke-width="2"/>`;}
  h+=s+'</svg>';
  if(tb)h+=pill(84,1340-70,'2024 · 41 сая контейнер',(t-tb)/0.4,GOLD);
  return h;
},
invite(t,d,si){
  const tx=W(si,'татварын'),tg=W(si,'бэлэн'),te=W(si,'цахилгаан');
  let h=TITLE(t,84,360,[['Бусад нь айж байхад','lt',52,'',0],['ДЭЛХИЙГ','bd',140,'',0.2],['УРЬСАН','bd',140,`color:${RED}`,0.5]]);
  [['🇺🇸',0],['🇯🇵',1],['🇩🇪',2],['🇬🇧',3]].forEach(([f,i])=>h+=EMO(110+i*230,820,130,f,(t-0.4-i*0.15)/0.4));
  [['💸','Татварын хөнгөлөлт',tx],['🏗️','Бэлэн газар',tg],['⚡','Цахилгаан, зам',te]].forEach(([e,l,at],i)=>h+=CARD(84,1360+i*150,912,128,(t-at)/0.4,`<div style="position:absolute;left:34px;top:22px;font-size:80px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:150px;top:40px;font-size:44px">${l}</div>`,26));
  return h;
},
clean(t,d,si){
  const tx=W(si,'хээл');
  let h=TITLE(t,84,360,[['Авлигагүй төр','lt',58,'',0],['3-Р БАЙР','bd',150,`color:${RED}`,0.3],['180 орноос · 2024','lt',48,'',0.6]]);
  h+=EMO(400,760,280,'🛡️',(t-0.2)/0.5,'filter:drop-shadow(0 0 40px rgba(47,140,255,.5))');
  h+=CARD(84,1380,912,150,(t-0.3)/0.4,`<div style="position:absolute;left:34px;top:30px;font-size:90px;line-height:1">💼</div><div class="bd" style="position:absolute;left:160px;top:46px;font-size:50px;color:${GREEN}">Өндөр цалин</div>`,26);
  h+=CARD(84,1560,912,150,(t-tx)/0.4,`<div style="position:absolute;left:34px;top:30px;font-size:90px;line-height:1">⚖️</div><div class="bd" style="position:absolute;left:160px;top:46px;font-size:50px;color:${RED}">Хатуу шийтгэл</div>`,26);
  return h;
},
key(t,d,si){
  const ti=W(si,'итгэж'),tb=W(si,'боловсролтой'),td=W(si,'дэлхийд');
  let h=TITLE(t,84,360,[['Баян болгодог нь','lt',58,'',0],['<s style="opacity:.45">БАЯЛАГ</s>','bd',130,'',0.3],['БИШ','bd',150,`color:${RED}`,0.7]]);
  [['🤝','Итгэж болох төр',ti],['🎓','Боловсролтой хүмүүс',tb],['🌍','Дэлхийд нээлттэй',td]].forEach(([e,l,at],i)=>h+=CARD(84,1360+i*150,912,128,(t-at)/0.4,`<div style="position:absolute;left:34px;top:22px;font-size:80px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:150px;top:40px;font-size:44px">${l}</div>`,26));
  return h;
},
mn(t,d,si){
  const tg=W(si,'гэвч');
  let h=TITLE(t,84,340,[['Нэг хүнд ногдох ДНБ · 2024','lt',48,'',0],['~13 ДАХИН','bd',140,`color:${RED}`,tg||1],['хоцорч байна','lt',58,'',(tg||1)+0.3]]);
  h+=VBARS(t,240,1380,380,[['Сингапур',90700,k=>'$'+NUM(90700*k),RED,0.3],['Монгол',6750,k=>'$'+NUM(6750*k),BLU,tg||1.5]],92000);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 4 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);}
});
