// L009s — 9:16 summary of «Монголын газар доорх баялаг хэр их вэ?»  — design v3 (engine/short3.html; "engine":"v3" in script.json)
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


const CU='#FF8A4C',COAL='#C9C9D4',VIO='#A77BFF';
// small grid tile inside the big card: emoji + label
const TILE=(x,y,e,l,k,col)=>{const g=eo(k);return `<div style="position:absolute;left:${x}px;top:${y}px;width:270px;height:190px;border-radius:28px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.14);opacity:${g.toFixed(3)};transform:translateY(${((1-g)*20).toFixed(1)}px)">${EMO(e,96,87,18)}<div class="bd" style="position:absolute;left:0;right:0;top:130px;text-align:center;font-size:34px;line-height:1;white-space:nowrap;${V.grad(col,.4)}">${l}</div></div>`};

Object.assign(scenes,{
hook(t,d,si){
  const tz=W(si,'ашигт'),tm=W(si,'үздэг');
  let h=TITLE(t+0.6,84,330,[['Монголын газар доор','lt',56,'',0.05],['≈80 төрөл','bd',150,`color:${GOLD}`,0.2]]);
  let c=LBL('Ашигт малтмал')+TILE(30,74,'⛏️','Зэс',t+0.6,CU)+TILE(321,74,'🪙','Алт',t+0.4,GOLD)+TILE(612,74,'🪨','Нүүрс',t+0.2,COAL)
    +TILE(30,266,'☢️','Уран',(t-0.2)/0.4,GREEN)+TILE(321,266,'🧲','Ховор элемент',(t-0.5)/0.4,VIO)+TILE(612,266,'➕','бусад…',(t-0.8)/0.4,'#fff');
  h+=V.card(84,600,912,470,(t+0.6)/0.5,c,44)+POP((t-0.2)/0.4)+POP((t-0.5)/0.4);
  h+=V.chip(84,1388,'⛰️ Газар доорх баялаг',(t-tm+0.1)/0.4,GOLD,44);
  return h;
},
giant(t,d,si){
  const tz=W(si,'зэсийн'),tn=W(si,'нэг',1);
  let h=TITLE(t+0.25,84,330,[['Өмнийн говьд','lt',60,'',0.05],['Оюу толгой','bd',130,`color:${CU}`,0.2]]);
  const pu=1+0.05*Math.sin(t*2.4),gl=eo((t-tz+0.2)/0.6);
  let c=LBL('Дэлхийн хамгийн том зэсийн ордуудын нэг')
    +`<div style="position:absolute;left:0;right:0;top:120px;height:3px;background:rgba(255,200,140,.6)"></div>`+EMO('🏜️',90,40,200)+EMO('⛏️',90,780,200)
    +`<div style="position:absolute;left:${(456-220*pu).toFixed(1)}px;top:${(250-80*pu).toFixed(1)}px;width:${(440*pu).toFixed(1)}px;height:${(160*pu).toFixed(1)}px;border-radius:50%;background:radial-gradient(closest-side,#FFE7A8,${CU} 45%,rgba(255,120,50,0));opacity:${gl.toFixed(3)};box-shadow:0 0 80px ${CU}"></div>`
    +`<div class="bd" style="position:absolute;left:0;right:0;top:390px;text-align:center;font-size:40px;opacity:${gl.toFixed(3)}">🟠 Зэс · 🟡 Алт</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tz+0.2)/0.4);
  h+=V.chip(84,1388,'🏆 Дэлхийн томуудын нэг',(t-tn+0.1)/0.4,CU,44);
  return h;
},
why(t,d,si){
  const ty=W(si,'яагаад'),tb=W(si,'баян');
  let h=TITLE(t+0.25,84,300,[['Ийм баялагтай мөртлөө','lt',52,'',0.05],['Яагаад баян','bd',104,`color:${RED}`,0.2],['биш вэ?','bd',104,`color:${RED}`,0.3]]);
  const tl=lerp(0,-10,eio(clamp((t-ty+0.2)/1.0)));
  let c=`<div style="position:absolute;left:446px;top:200px;width:20px;height:230px;border-radius:10px;background:rgba(255,255,255,.25)"></div><div style="position:absolute;left:100px;top:196px;width:712px;height:14px;border-radius:7px;background:rgba(255,255,255,.55);transform:rotate(${tl.toFixed(2)}deg)"></div>`
    +EMO('💎',170,90,lerp(40,70,eio(clamp((t-ty+0.2)/1.0))))+EMO('📉',170,650,lerp(40,4,eio(clamp((t-ty+0.2)/1.0))),`opacity:${eo((t-ty+0.3)/0.4).toFixed(3)}`)
    +`<div class="bd" style="position:absolute;left:60px;top:290px;width:240px;text-align:center;font-size:38px">Баялаг</div><div class="bd" style="position:absolute;left:620px;top:290px;width:240px;text-align:center;font-size:38px;color:${RED};opacity:${eo((t-ty+0.3)/0.4).toFixed(3)}">Хямрал</div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-ty+0.3)/0.4);
  h+=V.chip(84,1388,'🤔 Баялаг их, гэхдээ…',(t-tb+0.1)/0.4,GOLD,44);
  return h;
},
boom(t,d,si){
  const t17=W(si,'арван',1),tg=W(si,'гэтэл'),tz=W(si,'зогссон');
  let h=TITLE(t+0.25,84,330,[['2011 онд эдийн засаг','lt',56,'',0.05],[t<tg-0.2?'+17.3%':'Бараг зогссон',t<tg-0.2?'bd':'bd',t<tg-0.2?150:112,`color:${t<tg-0.2?GREEN:RED}`,t<tg-0.2?0.2:tg-0.1]]);
  const P=[[2010,6.4],[2011,17.3],[2012,12.3],[2013,11.6],[2014,7.9],[2015,2.4],[2016,1.2]];
  const up=t<tg?lerp(2010,2011,clamp((t-t17+1.2)/1.2)):lerp(2011,2016,clamp((t-tg)/(tz-tg+0.4)));
  const X=v=>60+(v-2010)/6*790,Y=v=>380-v/20*300;let dd='',last=null;
  for(let i=0;i<P.length;i++){const [a,b]=P[i];if(a>up){const [pa,pb]=P[i-1],f=(up-pa)/(a-pa);last=[up,pb+(b-pb)*f];dd+=`L${X(up)},${Y(last[1])}`;break}dd+=(i?'L':'M')+`${X(a)},${Y(b)}`;last=[a,b];}
  const col=t<tg?GREEN:RED;
  let c=LBL('ДНБ-ий өсөлт · Дэлхийн банк')+`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="470"><line x1="60" x2="850" y1="380" y2="380" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
    <text x="60" y="430" fill="rgba(255,255,255,.6)" font-size="30" font-weight="700">2010</text><text x="850" y="430" fill="rgba(255,255,255,.6)" font-size="30" font-weight="700" text-anchor="end">2016</text>
    <path d="${dd}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 14px ${col})"/>${last?`<circle cx="${X(last[0])}" cy="${Y(last[1])}" r="13" fill="#fff" style="filter:drop-shadow(0 0 12px ${col})"/><text x="${X(last[0])+(last[0]>2014?-24:24)}" y="${Y(last[1])-26}" fill="#fff" font-size="46" font-weight="800" text-anchor="${last[0]>2014?'end':'start'}">${last[1].toFixed(1)}%</text>`:''}</svg>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-t17)/0.4)+POP((t-tz)/0.4);
  h+=V.chip(84,1388,t<tg?'🚀 Дэлхийд хамгийн хурдан':'📉 Нүүрс, зэсийн үнэ унав',t<tg?(t-t17-0.4)/0.4:(t-tg-0.6)/0.4,t<tg?GREEN:RED,42);
  return h;
},
key(t,d,si){
  const tb=W(si,'баяжуулдаггүй'),th=W(si,'хуримтлуулж'),tz=W(si,'зарцуулах'),ti=W(si,'ирээдүйг');
  let h=TITLE(t+0.25,84,330,[['Баялаг өөрөө','lt',60,'',0.05],['Баяжуулдаггүй','bd',96,`color:${RED}`,0.2]]);
  h+=HALF(84,'🏦','Хуримтлуулах',(t+0.1)/0.4,(t-th+0.15)/0.35,GREEN)+POP((t-th+0.15)/0.35);
  h+=HALF(576,'🎯','Ухаалаг<br>зарцуулах',(t-0.1)/0.4,(t-tz+0.15)/0.35,GOLD)+POP((t-tz+0.15)/0.35);
  h+=V.chip(84,1388,'→ Ирээдүйг шийднэ',(t-ti+0.1)/0.4,GREEN,46);
  return h;
},
q(t,d,si){
  const tz=W(si,'зарцуулах'),ts=W(si,'сэтгэгдэлдээ');
  let h=TITLE(t+0.25,84,330,[['Чиний бодлоор','lt',58,'',0.05],['Юунд зарцуулах вэ?','bd',72,`color:${GOLD}`,0.2]]);
  const OPT=(x,e,tx,k)=>{const g=eo(k);return `<div style="position:absolute;left:${x}px;top:150px;width:262px;height:260px;border-radius:32px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 2px rgba(255,255,255,.3);opacity:${g.toFixed(3)};transform:scale(${lerp(.8,1,g).toFixed(3)})">${EMO(e,110,76,30)}<div class="bd" style="position:absolute;left:0;right:0;top:170px;text-align:center;font-size:36px;line-height:1.1">${tx}</div></div>`};
  let c=LBL('Асуулт')+OPT(48,'🏫','Боловсрол',(t-tz+0.1)/0.3)+OPT(325,'🏥','Эрүүл мэнд',(t-tz-0.1)/0.3)+OPT(602,'🏦','Хадгалах',(t-tz-0.3)/0.3);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tz+0.1)/0.3)+POP((t-tz-0.1)/0.3)+POP((t-tz-0.3)/0.3);
  h+=V.chip(84,1388,'💬 Сэтгэгдэлдээ бичээрэй',(t-ts+0.1)/0.4,GOLD,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#B8860B';scenes.hook.moodOp=.16;scenes.giant.mood='#C2561A';scenes.giant.moodOp=.16;scenes.why.mood='#FF2A1A';scenes.why.moodOp=.14;
scenes.boom.mood='#FF2A1A';scenes.boom.moodOp=.12;scenes.key.mood='#3BD16F';scenes.key.moodOp=.11;scenes.q.mood='#B8860B';scenes.q.moodOp=.16;
