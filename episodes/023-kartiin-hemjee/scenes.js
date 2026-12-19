// Бүх карт нэг хэмжээтэй — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const CARD=(x,y,w,col='#fff',op=1,lab='',fill='rgba(255,255,255,.06)')=>{const h=w*.63;return `<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w*.04}" stroke="${col}" stroke-width="5" fill="${fill}"/><rect x="${x+w*.1}" y="${y+h*.3}" width="${w*.15}" height="${h*.2}" rx="6" stroke="${col}" stroke-width="3"/>${lab?TXT(x+w/2,y+h*.8,lab,w*.12,col,1,700):''}</g>`;};
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Түрийвчин дэх бүх карт','lt',54,'',0.05],['Яг ижил','bd',150,`color:${GOLD}`,0.2],['хэмжээтэй','bd',84,'',0.35]]);
  h+=V.card(84,810,912,420,(t+0.6)/0.5,SVG(420,CARD(196,50,440,'#fff',.5)+CARD(236,90,440,'#fff',.75)+CARD(276,130,440,GOLD,1,'','rgba(30,30,34,.95)')),44,'overflow:hidden');
  h+=V.chip(84,1388,'Санамсаргүй биш',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const ti=W(si,'иргэний'),tj=W(si,'жолооны'),tn=W(si,'наян'),tt=W(si,'тавин');
  let g=CARD(40,40,260,'#fff',1,'Банк')+CARD(326,40,260,'#fff',O((t-ti)/0.4),'Үнэмлэх')+CARD(612,40,260,'#fff',O((t-tj)/0.4),'Жолоо');
  let c=SVG(230,g)+BIG('86 × 54 мм',260,120,GOLD,O((t-tn)/0.4));
  let h=TITLE(t+0.25,84,330,[['Банк, үнэмлэх, жолоо','lt',54,'',0.05],['Бүгд адил','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Урт 86 мм · Өргөн 54 мм',(t-tt)/0.4,GOLD,40)+POP((t-ti)/0.3)+POP((t-tj)/0.3)+POP((t-tn)/0.3);
  return h;
},
s2(t,d,si){
  const ta=W(si,'атм'),k=Math.max(0,Math.min(1,(t-ta)/0.9)),e=k*k*(3-2*k);
  let g=`<rect x="520" y="60" width="300" height="360" rx="24" stroke="#fff" stroke-width="5" fill="rgba(255,255,255,.05)"/><rect x="560" y="100" width="220" height="120" rx="10" stroke="rgba(255,255,255,.6)" stroke-width="3"/><path d="M560 300H780" stroke="${GOLD}" stroke-width="10"/>`+TXT(670,385,'АТМ',40,'#fff',1,700);
  g+=CARD(60+e*330,215,330,GOLD,1,'','rgba(30,30,34,.95)');
  let h=TITLE(t+0.25,84,330,[['Дэлхий даяар','lt',60,'',0.05],['Нэг стандарт','bd',112,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,SVG(480,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Аль ч улсын АТМ-д таарна',(t-ta)/0.4,GOLD,40)+POP((t-ta-0.9)/0.3);
  return h;
},
s3(t,d,si){
  const tm=W(si,'миллиметрийн'),tb=W(si,'булангийн');
  let g=`<rect x="156" y="150" width="600" height="14" rx="7" fill="${GOLD}" stroke="none"/>`+TXT(456,110,'Хажуугаас нь харвал',32,'#fff',.8,400)+TXT(456,250,'0.76 мм',84,GOLD,O((t-tm)/0.4),800);
  g+=`<g opacity="${O((t-tb)/0.4)}"><path d="M300 440V360A50 50 0 0 1 350 310H612" stroke="#fff" stroke-width="6"/><circle cx="350" cy="360" r="50" stroke="${GOLD}" stroke-width="3" stroke-dasharray="8 8"/>`+TXT(560,400,'Булан: 3 мм',40,'#fff',1,600)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['Зузаан нь хүртэл','lt',58,'',0.05],['Тогтсон','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,SVG(480,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Зузаан 0.76 мм · Булан 3 мм',(t-tb)/0.4,GOLD,40)+POP((t-tm)/0.3)+POP((t-tb)/0.3);
  return h;
},
s4(t,d,si){
  const tu=W(si,'урт'),tb=W(si,'богино');
  let g=CARD(176,90,500,'#fff',1,'');
  g+=`<g opacity="${O((t-tu)/0.4)}"><path d="M176 60H676M176 45V75M676 45V75" stroke="${GOLD}" stroke-width="4"/>`+TXT(426,40,'8.5 см',40,GOLD,1,800)+`</g>`;
  g+=`<g opacity="${O((t-tb)/0.4)}"><path d="M706 90V405M691 90H721M691 405H721" stroke="${GOLD}" stroke-width="4"/>`+TXT(800,262,'5.4 см',40,GOLD,1,800)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['Шугамгүй үед','lt',60,'',0.05],['Картаа ашигла','bd',104,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хадгалаад аваарай',(t-tb)/0.4,GOLD,40)+POP((t-tu)/0.3)+POP((t-tb)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#4FB6FF';scenes[k].moodOp=.1;});
