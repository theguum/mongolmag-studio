// №010 Монгол гэр яагаад дугуй вэ?  — design v3 (engine/short3.html)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ORG='#FF8A3D',ICE='#DCEBFF';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const MARK=(x,y,s,ok,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${s*.6}px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 34px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${e.toFixed(3)};transform:scale(${lerp(1.6,1,e).toFixed(3)})">${ok?'✓':'✕'}</div>`;};
// a ger seen from the side (card coords), width s
const GER=(x,y,s,extra='')=>`<svg style="position:absolute;left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 14px 20px rgba(0,0,0,.45));${extra}" width="${s}" height="${s*.72}" viewBox="0 0 100 72"><path d="M5 40 L41 13 h18 L95 40 Z" fill="#f4f4f6"/><path d="M5 40 L41 13 h18 L95 40" fill="none" stroke="#FF7A3D" stroke-width="1.6"/><rect x="41" y="7" width="18" height="8" rx="3" fill="#FF7A3D"/><rect x="5" y="40" width="90" height="30" rx="5" fill="#d9d9de"/><rect x="5" y="44" width="90" height="3.5" fill="#FF7A3D"/><rect x="5" y="62" width="90" height="3" fill="#2F8CFF" opacity=".8"/><rect x="42" y="46" width="16" height="24" rx="2" fill="#E0452A"/><rect x="45" y="49" width="10" height="18" rx="1" fill="none" stroke="#FFD23F" stroke-width="1.2"/></svg>`;
// plain square house, side view
const BOX=(x,y,s)=>`<svg style="position:absolute;left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 14px 20px rgba(0,0,0,.45))" width="${s}" height="${s*.8}" viewBox="0 0 100 80"><path d="M2 34 L50 4 L98 34 Z" fill="#8a8f9c"/><rect x="10" y="34" width="80" height="44" rx="3" fill="#c9ccd4"/><rect x="42" y="50" width="16" height="28" rx="2" fill="#6a7080"/><rect x="18" y="44" width="16" height="14" rx="2" fill="#7fb6ff"/><rect x="66" y="44" width="16" height="14" rx="2" fill="#7fb6ff"/></svg>`;
// floor plan seen from above: circle or square outline (wall), with perimeter drawn by k
const PLAN=(cx,cy,r,round,col,k)=>round?`<svg style="position:absolute;left:0;top:0;overflow:visible" width="440" height="480"><circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="${eo(k).toFixed(3)} 1" transform="rotate(-90 ${cx} ${cy})" style="filter:drop-shadow(0 0 14px ${col})"/></svg>`
 :`<svg style="position:absolute;left:0;top:0;overflow:visible" width="440" height="480"><rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" rx="6" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)" stroke-width="3"/><rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" rx="6" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="${eo(k).toFixed(3)} 1" style="filter:drop-shadow(0 0 14px ${col})"/></svg>`;

Object.assign(scenes,{
hook(t,d,si){
  const tb=W(si,'биш'),td=W(si,'дугуй'),tg=W(si,'гурван');
  let h=TITLE(t+0.4,84,330,[['Монгол гэр яагаад','lt',58,'',0.05],['Дугуй вэ?','bd',124,`color:${GOLD}`,0.2]]);
  let a=LBL('Дөрвөлжин')+BOX(95,130,250)+MARK(300,330,96,false,(t-tb+0.1)/0.3);
  let b=LBL('Дугуй')+GER(70,130,300)+MARK(300,330,96,true,(t-td+0.1)/0.3);
  h+=V.card(84,600,440,480,(t+0.6)/0.5,a,40,'overflow:hidden')+V.card(556,600,440,480,(t+0.6)/0.5,b,40,'overflow:hidden');
  h+=POP((t-tb+0.1)/0.3)+POP((t-td+0.1)/0.3)+V.chip(84,1176,'3 шалтгаантай',(t-tg+0.1)/0.35,GOLD,44);
  return h;
},
s1(t,d,si){
  const ts=W(si,'салхи'),tt=W(si,'тулж'),tu=W(si,'тойроод');
  let h=TITLE(t+0.25,84,330,[['1 · Салхи','lt',58,'',0.05],['Тойроод урсана','bd',92,`color:${BLU}`,0.2]]);
  const CX=456,CY=250,R=120,on=eo((t-ts+0.2)/0.6);
  let c=LBL('Дээрээс харахад')+`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="480"><circle cx="${CX}" cy="${CY}" r="${R}" fill="rgba(255,255,255,.10)" stroke="#f4f4f6" stroke-width="8"/><circle cx="${CX}" cy="${CY}" r="22" fill="none" stroke="#FF7A3D" stroke-width="6"/>`;
  for(let i=0;i<7;i++){const y0=70+i*60,dy=y0-CY,sg=dy<0?-1:1,push=Math.max(0,R+34-Math.abs(dy));
    for(let j=0;j<7;j++){const p=((GT*0.42+j/7+i*.11)%1),x=lerp(-20,932,p),y=y0+sg*push*Math.exp(-Math.pow((x-CX)/150,2));
      c+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${BLU}" opacity="${(on*Math.sin(p*Math.PI)*.95).toFixed(3)}" style="filter:drop-shadow(0 0 8px ${BLU})"/>`;}}
  c+='</svg>'+EMO('💨',110,36,330,`opacity:${on.toFixed(3)}`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-ts+0.2)/0.3);
  h+=V.chip(84,1388,'Салхи тулж зогсдоггүй',(t-tt)/0.4,BLU,40);
  return h;
},
s2(t,d,si){
  const ti=W(si,'ижил'),tg=W(si,'гэрийн'),tb=W(si,'бага'),ta=W(si,'алддаг');
  let h=TITLE(t+0.25,84,330,[['2 · Дулаан','lt',58,'',0.05],['Гадна хана бага','bd',86,`color:${ORG}`,0.2]]);
  const R=120,r2=R*2/Math.sqrt(Math.PI);   // circle with the same area as a square of side 2R
  let a=LBL('Дөрвөлжин')+PLAN(220,220,R,false,'#9aa0ad',(t-ti+0.2)/1.0)+`<div class="bd" style="position:absolute;left:0;right:0;top:372px;text-align:center;font-size:44px;line-height:1">Хана 100%</div>`;
  let b=LBL('Дугуй · ижил талбай')+PLAN(220,220,r2,true,ORG,(t-tg+0.2)/1.0)+`<div class="bd" style="position:absolute;left:0;right:0;top:372px;text-align:center;font-size:44px;line-height:1;color:${GREEN};opacity:${eo((t-tb+0.1)/0.4).toFixed(3)}">Хана ≈11% бага</div>`;
  h+=V.card(84,600,440,480,(t+0.1)/0.5,a,40,'overflow:hidden')+V.card(556,600,440,480,(t-tg+0.3)/0.45,b,40,'overflow:hidden');
  h+=POP((t-tb+0.1)/0.3)+V.chip(84,1388,'🔥 Дулаан бага алдана',(t-ta-0.3)/0.4,ORG,40);
  return h;
},
s3(t,d,si){
  const tz=W(si,'зуух'),tj=W(si,'жигд');
  let h=TITLE(t+0.25,84,330,[['3 · Зуух яг голд нь','lt',58,'',0.05],['Жигд дулаан','bd',104,`color:${GOLD}`,0.2]]);
  const CX=456,CY=250,R=190,on=eo((t-tz+0.2)/0.5);
  let c=LBL('Дээрээс харахад')+`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="480"><circle cx="${CX}" cy="${CY}" r="${R}" fill="rgba(255,255,255,.07)" stroke="#f4f4f6" stroke-width="8"/>`;
  for(let i=0;i<4;i++){const p=((GT*0.45+i/4)%1),r=lerp(34,R-8,p);c+=`<circle cx="${CX}" cy="${CY}" r="${r.toFixed(1)}" fill="none" stroke="${ORG}" stroke-width="${lerp(10,3,p).toFixed(1)}" opacity="${(on*(1-p)*.9).toFixed(3)}"/>`;}
  for(let i=0;i<8;i++){const a=i*Math.PI/4,k=eo((t-tj+0.2)/0.6);c+=`<line x1="${CX+Math.cos(a)*62}" y1="${CY+Math.sin(a)*62}" x2="${CX+Math.cos(a)*lerp(62,R-26,k)}" y2="${CY+Math.sin(a)*lerp(62,R-26,k)}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" opacity="${(k*.85).toFixed(3)}"/>`;}
  c+='</svg>'+EMO('🔥',110,CX-55,CY-62,`opacity:${on.toFixed(3)};transform:scale(${(1+.06*Math.sin(GT*8)).toFixed(3)})`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tz+0.2)/0.3);
  h+=V.chip(84,1388,'Бүх тал руу жигд',(t-tj)/0.4,GOLD,40);
  return h;
},
s4(t,d,si){
  const tc=W(si,'цаг'),tn=W(si,'нүүж');
  let h=TITLE(t+0.25,84,330,[['Дээр нь','lt',58,'',0.05],['≈1 цагт буулгана','bd',80,`color:${GREEN}`,0.2]]);
  const mv=eo((t-tn+0.2)/1.0);
  let c=LBL('Нүүдлийн гэр')+GER(70,150,330,`opacity:${(1-mv*.35).toFixed(3)};transform:scale(${lerp(1,.86,mv).toFixed(3)})`)+EMO('⏱️',130,440,60,`opacity:${eo((t-tc+0.2)/0.4).toFixed(3)}`)+EMO('🐫',220,lerp(930,600,mv),220);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tc+0.2)/0.3);
  h+=V.chip(84,1388,'🐫 Буулгаад нүүнэ',(t-tn)/0.4,GREEN,40);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#FFD23F';scenes.hook.moodOp=.1;scenes.s1.mood='#4FB6FF';scenes.s1.moodOp=.12;scenes.s2.mood='#FF8A3D';scenes.s2.moodOp=.1;scenes.s3.mood='#FF8A3D';scenes.s3.moodOp=.12;scenes.s4.mood='#3BD16F';scenes.s4.moodOp=.09;
