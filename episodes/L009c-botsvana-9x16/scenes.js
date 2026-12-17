// L009c — 9:16 clip from «Монголын газар доорх баялаг хэр их вэ?» (Botswana + Norway) — design v3 (engine/short3.html)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='МЭДЛЭГ · МОНГОЛМААГ';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF',OIL='#FFB14A';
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
  const ty=W(si,'ядуу');
  let h=TITLE(t+0.6,84,330,[['1966 онд Ботсвана','lt',58,'',0.05],['Хамгийн ядуу','bd',100,`color:${RED}`,0.2]]);
  const g=eo((t-ty+0.2)/0.4);
  let c=LBL('Тусгаар тогтносон жил')
    +EMO('🇧🇼',170,50,120)
    +`<div class="bd" style="position:absolute;left:300px;top:110px;font-size:50px;line-height:1.15">Дэлхийн хамгийн<br>ядуу улсуудын<br><span style="color:${RED};opacity:${lerp(.35,1,g).toFixed(3)}">нэг</span></div>`
    +`<div class="lt" style="position:absolute;left:70px;top:372px;font-size:38px;line-height:1;white-space:nowrap;opacity:.85">🛣️ Засмал зам ердөө 12 км</div>`;
  h+=V.card(84,600,912,470,(t+0.6)/0.5,c,44)+POP((t-ty+0.2)/0.4);
  h+=V.chip(84,1388,'🌍 Африкийн өмнөд хэсэг',(t+0.3)/0.4,GOLD,44);
  return h;
},
diamond(t,d,si){
  const ta=W(si,'алмаз'),tg=W(si,'гуч'),tx=W(si,'хурдан');
  let h=TITLE(t+0.25,84,330,[['Дараа жил нь','lt',60,'',0.05],['Алмаз олдсон','bd',104,`color:${BLU}`,0.2]]);
  const ga=eo((t-ta+0.1)/0.4),pu=1+0.06*Math.sin(t*3);
  // growth line that draws from 'гуч'
  const P=[[0,330],[120,318],[240,280],[360,250],[480,190],[560,120],[600,96]],up=clamp((t-tg+0.3)/(tx-tg+0.8))*600;
  let dd='',last=P[0];for(let i=0;i<P.length;i++){const [a,b]=P[i];if(a>up){const [pa,pb]=P[i-1],f=(up-pa)/(a-pa);last=[up,pb+(b-pb)*f];dd+=`L${up},${last[1]}`;break}dd+=(i?'L':'M')+`${a},${b}`;last=[a,b];}
  let c=LBL('Ботсвана · эдийн засаг')
    +`<div style="position:absolute;left:30px;top:110px;width:230px;height:230px;border-radius:50%;background:radial-gradient(closest-side,rgba(120,200,255,.55),rgba(79,182,255,0));opacity:${ga.toFixed(3)};transform:scale(${pu.toFixed(3)})"></div>`
    +EMO('💎',170,60,140,`opacity:${ga.toFixed(3)};transform:scale(${lerp(1.6,1,ga).toFixed(3)})`)
    +`<svg style="position:absolute;left:280px;top:0;overflow:visible" width="600" height="470"><line x1="0" x2="600" y1="380" y2="380" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
      <text x="0" y="430" fill="rgba(255,255,255,.6)" font-size="30" font-weight="700">1967</text><text x="600" y="430" fill="rgba(255,255,255,.6)" font-size="30" font-weight="700" text-anchor="end">≈30 жил</text>
      ${up>0?`<path d="${dd}" fill="none" stroke="${GREEN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 14px ${GREEN})"/><circle cx="${last[0]}" cy="${last[1]}" r="13" fill="#fff" style="filter:drop-shadow(0 0 12px ${GREEN})"/>`:''}</svg>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-ta+0.1)/0.4)+POP((t-tx)/0.4);
  h+=V.chip(84,1388,'🚀 Дэлхийд хамгийн хурдан өсөлт',(t-tx+0.1)/0.4,GREEN,42);
  return h;
},
spend(t,d,si){
  const ts=W(si,'сургууль'),te=W(si,'эмнэлэг'),tz=W(si,'замд'),tn=W(si,'нөөц');
  let h=TITLE(t+0.25,84,330,[['Алмазны орлогоо','lt',58,'',0.05],['Юунд зарцуулсан?','bd',78,`color:${GREEN}`,0.2]]);
  let c=LBL('Орлогоо зарцуулсан нь')
    +TILE(24,110,204,'🏫','Сургууль',(t-ts+0.15)/0.35,GOLD)+TILE(244,110,204,'🏥','Эмнэлэг',(t-te+0.15)/0.35,'#fff')
    +TILE(464,110,204,'🛣️','Зам',(t-tz+0.15)/0.35,BLU)+TILE(684,110,204,'🏦','Нөөц сан',(t-tn+0.15)/0.35,GREEN);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-ts+0.15)/0.35)+POP((t-te+0.15)/0.35)+POP((t-tz+0.15)/0.35)+POP((t-tn+0.15)/0.35);
  h+=V.chip(84,1388,'✅ Ирээдүйдээ хөрөнгө оруулсан',(t-tn+0.3)/0.4,GREEN,42);
  return h;
},
norway(t,d,si){
  const tt=W(si,'тос'),to=W(si,'оронд'),ts=W(si,'санд'),tw=W(si,'дэлхий');
  let h=TITLE(t+0.25,84,330,[['1969 онд Норвеги','lt',58,'',0.05],['Газрын тос','bd',130,`color:${OIL}`,0.2]]);
  let c=LBL('Орлогоо хаашаа хийсэн бэ?')
    +NODE(30,'🛢️','Газрын<br>тос',(t-tt+0.2)/0.4,OIL)+ARR(250,(t-ts+0.3)/0.4)
    +NODE(346,'🏦','Тусгай<br>сан',(t-ts+0.1)/0.4,GREEN)+ARR(566,(t-tw+0.3)/0.4)
    +NODE(662,'🌍','Дэлхий<br>даяар',(t-tw+0.1)/0.4,BLU);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tt+0.2)/0.4)+POP((t-ts+0.1)/0.4)+POP((t-tw+0.1)/0.4);
  const late=t>=ts-0.2;
  h+=V.chip(84,1388,late?'📈 Дэлхий даяар хөрөнгө оруулсан':'🚫 Шууд зарцуулаагүй',late?(t-tw+0.1)/0.4:(t-to+0.1)/0.4,late?GREEN:RED,42);
  return h;
},
fund(t,d,si){
  const tn=W(si,'наяд'),td=W(si,'давжээ');
  let h=TITLE(t+0.25,84,330,[['Норвегийн сан өнөөдөр','lt',56,'',0.05],['$1.7 их наяд','bd',112,`color:${GREEN}`,0.2]]);
  const k=eio(clamp((t-0.2)/(tn-0.2+0.4))),v=Math.round(1700*k),gd=eo((t-td+0.1)/0.4);
  let c=LBL('Үнэ цэнэ · доллараар')
    +`<div class="bd" style="position:absolute;left:0;right:0;top:116px;text-align:center;font-size:80px;line-height:1;white-space:nowrap;${V.grad(GREEN,.5)}">$${v>=1000?Math.floor(v/1000)+' '+String(v%1000).padStart(3,'0'):v} 000 000 000</div>`
    +`<div style="position:absolute;left:70px;right:70px;top:250px;height:2px;background:rgba(255,255,255,.2)"></div>`
    +`<div style="position:absolute;left:0;right:0;top:290px;text-align:center;opacity:${gd.toFixed(3)};transform:translateY(${((1-gd)*16).toFixed(1)}px)"><span class="bd" style="font-size:72px;color:${GOLD}">≈$300 000</span><div class="lt" style="font-size:36px;margin-top:8px">нэг иргэнд ногдоно</div></div>`;
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tn)/0.4)+POP((t-td+0.1)/0.4);
  h+=V.chip(84,1388,'🇳🇴 Дэлхийн хамгийн том сан',(t-tn+0.2)/0.4,GREEN,42);
  return h;
},
q(t,d,si){
  const tz=W(si,'зарцуулах'),ts=W(si,'сэтгэгдэлдээ');
  let h=TITLE(t+0.25,84,330,[['Чиний бодлоор','lt',58,'',0.05],['Юунд зарцуулах вэ?','bd',72,`color:${GOLD}`,0.2]]);
  const OPT=(x,e,tx,k)=>{const g=eo(k);return `<div style="position:absolute;left:${x}px;top:150px;width:262px;height:260px;border-radius:32px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 2px rgba(255,255,255,.3);opacity:${g.toFixed(3)};transform:scale(${lerp(.8,1,g).toFixed(3)})">${EMO(e,110,76,30)}<div class="bd" style="position:absolute;left:0;right:0;top:170px;text-align:center;font-size:36px;line-height:1.1">${tx}</div></div>`};
  let c=LBL('Монголын баялгийг')+OPT(48,'🏫','Боловсрол',(t-tz+0.1)/0.3)+OPT(325,'🛣️','Дэд бүтэц',(t-tz-0.1)/0.3)+OPT(602,'🏦','Нөөц сан',(t-tz-0.3)/0.3);
  h+=V.card(84,600,912,470,(t+0.1)/0.4,c,44)+POP((t-tz+0.1)/0.3)+POP((t-tz-0.1)/0.3)+POP((t-tz-0.3)/0.3);
  h+=V.chip(84,1388,'💬 Сэтгэгдэлдээ бичээрэй',(t-ts+0.1)/0.4,GOLD,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#FF2A1A';scenes.hook.moodOp=.13;scenes.diamond.mood='#2A7BFF';scenes.diamond.moodOp=.15;scenes.spend.mood='#3BD16F';scenes.spend.moodOp=.11;
scenes.norway.mood='#C2761A';scenes.norway.moodOp=.15;scenes.fund.mood='#3BD16F';scenes.fund.moodOp=.12;scenes.q.mood='#B8860B';scenes.q.moodOp=.16;
