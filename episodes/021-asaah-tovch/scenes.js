// Асаах товчны тэмдэг — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const C=(cx,cy,r,col,op=1,sw=16)=>`<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`;
const L=(cx,y1,y2,col,op=1,sw=16)=>`<path d="M${cx} ${y1}V${y2}" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`;
const STB=(cx,cy,r,col,op=1,sw=16)=>{const s=r*.57,c=r*.82;return `<g opacity="${op}"><path d="M${cx+s} ${cy-c}A${r} ${r} 0 1 1 ${cx-s} ${cy-c}" stroke="${col}" stroke-width="${sw}"/><path d="M${cx} ${cy-r*1.2}V${cy-r*.15}" stroke="${col}" stroke-width="${sw}"/></g>`;};
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Асаах товчны тэмдэг','lt',58,'',0.05],['Хоёр тоо','bd',150,`color:${GOLD}`,0.2],['нуугдаж байгаа','bd',66,'',0.35]]);
  h+=V.card(84,790,912,420,(t+0.6)/0.5,SVG(420,STB(456,225,125,GOLD,1,22)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Өдөр бүр дардаг товч',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tz=W(si,'зураас'),ta=W(si,'асаалттай'),tu=W(si,'унтраалттай');
  let g=C(250,200,110,'#fff',O((t-0.2)/0.4),20)+L(662,90,310,GOLD,O((t-tz)/0.4),22);
  g+=TXT(250,400,'0',70,'#fff',O((t-0.5)/0.4),800)+TXT(662,400,'1',70,GOLD,O((t-tz-0.3)/0.4),800);
  g+=TXT(250,455,'унтраалттай',32,'#fff',O((t-tu)/0.4),400)+TXT(662,455,'асаалттай',32,GOLD,O((t-ta)/0.4),400);
  let h=TITLE(t+0.25,84,330,[['Дугуй нь тэг','lt',60,'',0.05],['Зураас нь нэг','bd',112,`color:${GOLD}`,(tz>0?tz:1)-0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,SVG(500,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Компьютерын хэл: 1 ба 0',(t-ta)/0.4,GOLD,40)+POP((t-tz)/0.3)+POP((t-ta)/0.3);
  return h;
},
s2(t,d,si){
  const tn=W(si,'нэг'),tg=W(si,'нөгөө'),tx=W(si,'хэлтэй');
  let g=`<rect x="206" y="120" width="500" height="230" rx="40" stroke="#fff" stroke-width="6" fill="rgba(255,255,255,.05)"/><path d="M456 120V350" stroke="rgba(255,255,255,.45)" stroke-width="4"/>`;
  g+=L(331,185,285,GOLD,O((t-tn)/0.4),16)+C(581,235,48,'#fff',O((t-tg)/0.4),14);
  g+=TXT(331,415,'асаах',34,GOLD,O((t-tn-0.3)/0.4),500)+TXT(581,415,'унтраах',34,'#fff',O((t-tg-0.3)/0.4),500);
  let h=TITLE(t+0.25,84,330,[['Хуучин унтраалга','lt',58,'',0.05],['Хоёр талтай','bd',120,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,SVG(480,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Үггүй. Ямар ч хэлтэй хүн ойлгоно',(t-tx)/0.4,GOLD,40)+POP((t-tn)/0.3)+POP((t-tg)/0.3);
  return h;
},
s3(t,d,si){
  const tn=W(si,'нийлүүлж'),k=Math.max(0,Math.min(1,(t-tn)/0.8)),e=k*k*(3-2*k);
  const cx1=250+206*e,cx2=662-206*e;
  let g=C(cx1,230,120,'#fff',1,20)+L(cx2,160,300,GOLD,1,20)+TXT(456,235,'+',80,'#fff',(1-e).toFixed(2),300);
  let h=TITLE(t+0.25,84,330,[['Ганц товч, хоёр ажил','lt',56,'',0.05],['Нэг дүрс','bd',140,`color:${GOLD}`,(tn>0?tn:2)-0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Асаах, унтраах хоёр нэг товчинд',(t-tn-0.8)/0.4,GOLD,40)+POP((t-tn-0.8)/0.3);
  return h;
},
s4(t,d,si){
  const tu=W(si,'унтаа'),tz=W(si,'зурагт');
  let g=C(250,200,105,'#fff',1,18)+L(250,140,260,'#fff',1,18)+STB(662,200,105,GOLD,O((t-0.3)/0.4),18);
  g+=TXT(250,390,'Бүрэн унтарна',36,'#fff',1,600)+TXT(662,390,'Унтаа горим',36,GOLD,O((t-tu)/0.4),700);
  g+=TXT(250,435,'зураас дотроо',28,'#fff',.7,400)+TXT(662,435,'зураас цухуйсан',28,GOLD,O((t-0.6)/0.4),400);
  let h=TITLE(t+0.25,84,330,[['Зураас цухуйсан бол','lt',56,'',0.05],['Бүрэн унтрахгүй','bd',96,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,490,(t+0.1)/0.5,SVG(490,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Зурагт, компьютероо нэг хараарай',(t-tz)/0.4,GOLD,40)+POP((t-tu)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
