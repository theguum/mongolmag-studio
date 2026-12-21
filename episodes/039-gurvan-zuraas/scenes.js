// ☰ гурван зураас цэс 1981 онд зурагдсан — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const HAM=(x,y,w,g,col,sw=14,op=1)=>`<g opacity="${op}" stroke="${col}" stroke-width="${sw}"><path d="M${x} ${y}H${x+w}M${x} ${y+g}H${x+w}M${x} ${y+2*g}H${x+w}"/></g>`;
Object.assign(scenes,{
hook(t,d,si){
  const tg=W(si,'гурван'),td=W(si,'дөч'),pu=0.75+0.25*Math.abs(Math.sin(t*3.2));
  let g=`<rect x="296" y="20" width="320" height="420" rx="40" stroke="rgba(255,255,255,.7)" stroke-width="5" fill="rgba(255,255,255,.04)"/>`
    +HAM(332,72,70,24,GOLD,12,t>tg-0.3?pu:1)+`<rect x="430" y="70" width="150" height="16" rx="8" fill="rgba(255,255,255,.3)" stroke="none"/>`
    +[0,1,2].map(i=>`<rect x="332" y="${160+i*88}" width="248" height="64" rx="14" fill="rgba(255,255,255,.08)" stroke="none"/>`).join('')
    +`<circle cx="367" cy="96" r="${66+10*pu}" stroke="${GOLD}" stroke-width="4" opacity="${(O((t-tg)/0.3)*0.7).toFixed(2)}" fill="none"/>`;
  let h=TITLE(t+0.4,84,330,[['Апп бүрийн буланд','lt',58,'',0.05],['Гурван зураас','bd',98,`color:${GOLD}`,0.2],['40 гаруй настай','bd',80,'',0.35]]);
  h+=V.card(84,800,912,460,(t+0.3)/0.5,SVG(460,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хариулт нь 1981 онд',(t-td)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
s1(t,d,si){
  const tn=W(si,'Норм'),tz=W(si,'зуржээ');
  let g=`<rect x="60" y="50" width="470" height="340" rx="10" stroke="rgba(255,255,255,.75)" stroke-width="5" fill="rgba(255,255,255,.04)"/><path d="M60 110H530" stroke="rgba(255,255,255,.75)" stroke-width="5"/>`
    +`<rect x="84" y="72" width="200" height="18" rx="4" fill="rgba(255,255,255,.4)" stroke="none"/>`
    +[0,1,2,3].map(i=>`<rect x="90" y="${150+i*52}" width="${[380,300,340,220][i]}" height="16" rx="4" fill="rgba(255,255,255,.2)" stroke="none"/>`).join('')
    +`<g opacity="${O((t-tz+0.5)/0.4)}"><rect x="462" y="62" width="52" height="38" rx="4" fill="rgba(255,210,63,.18)" stroke="${GOLD}" stroke-width="4"/>${HAM(472,72,32,9,GOLD,5)}</g>`
    +TXT(712,200,'1981',120,GOLD,1,800)+TXT(712,265,'Xerox Star',44,'#fff',1,600)+TXT(712,330,'Норм Кокс',44,'#fff',O((t-tn)/0.4),700)+TXT(712,378,'дизайнер',32,'rgba(255,255,255,.7)',O((t-tn)/0.4),400);
  let h=TITLE(t+0.25,84,330,[['1981 он · Xerox Star','lt',56,NT,0.05],['Норм Кокс','bd',128,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Анхны гурван зураас',(t-tz)/0.4,GOLD,40)+POP((t-tn)/0.3)+POP((t-tz)/0.3);
  return h;
},
s2(t,d,si){
  const tg=W(si,'Гурван'),tj=W(si,'жагсаалтыг');
  const px=28,ox=96,oy=62,rows=[2,3,6,7,10,11];
  let grid='';for(let r=0;r<12;r++)for(let c=0;c<12;c++){const on=rows.includes(r)&&c>=1&&c<=10;grid+=`<rect x="${ox+c*px}" y="${oy+r*px}" width="${px-3}" height="${px-3}" fill="${on?GOLD:'rgba(255,255,255,.07)'}" stroke="none"/>`;}
  let g=`<g opacity="${O((t-0.6)/0.4)}">${grid}</g>`+TXT(264,435,'бүдүүн цэгтэй дэлгэц',32,'#fff',O((t-0.8)/0.4),500)
    +`<g opacity="${O((t-tg)/0.4)}">`+TXT(490,240,'=',70,'#fff',1,300)+['Нээх','Хадгалах','Хэвлэх'].map((tx,i)=>`<rect x="560" y="${92+i*104}" width="290" height="80" rx="14" fill="rgba(255,255,255,.07)" stroke="${GOLD}" stroke-width="4" opacity="${O((t-tj+0.2-i*0.2)/0.3)}"/><g opacity="${O((t-tj+0.2-i*0.2)/0.3)}">${TXT(705,146+i*104,tx,40,'#fff',1,600)}</g>`).join('')+TXT(705,435,'цэсний жагсаалт',32,GOLD,O((t-tj)/0.4),500)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['Бүдүүн цэгтэй дэлгэц','lt',56,'',0.05],['Энгийн дүрс','bd',112,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Гурван зураас = цэсний жагсаалт',(t-tj)/0.4,GOLD,40)+POP((t-tg)/0.3)+POP((t-tj)/0.3);
  return h;
},
s3(t,d,si){
  const tm=W(si,'мартагдаад'),tg=W(si,'гар'),ts=W(si,'сэргэв');
  let g=`<path d="M110 250H360" stroke="${GOLD}" stroke-width="8"/><path d="M360 250H600" stroke="rgba(255,255,255,.3)" stroke-width="8" stroke-dasharray="6 22" opacity="${O((t-tm)/0.4)}"/><path d="M600 250H800" stroke="${GOLD}" stroke-width="8" opacity="${O((t-tg)/0.4)}"/>`
    +`<circle cx="110" cy="250" r="18" fill="${GOLD}" stroke="none"/>`+TXT(150,190,'1981',64,GOLD,1,800)+TXT(150,320,'Xerox Star',32,'#fff',1,500)
    +TXT(480,310,'мартагдсан',34,'rgba(255,255,255,.6)',O((t-tm)/0.4),500)
    +`<g opacity="${O((t-tg)/0.4)}"><circle cx="600" cy="250" r="18" fill="${GOLD}" stroke="none"/><rect x="700" y="80" width="150" height="290" rx="26" stroke="#fff" stroke-width="5" fill="rgba(255,255,255,.05)"/>${HAM(722,118,46,15,GOLD,8)}${[0,1,2].map(i=>`<rect x="722" y="${190+i*56}" width="106" height="36" rx="8" fill="rgba(255,255,255,.12)" stroke="none"/>`).join('')}${TXT(590,190,'2009+',52,GOLD,1,800)}${TXT(775,415,'гар утас',32,'#fff',1,500)}</g>`;
  let h=TITLE(t+0.25,84,330,[['Мартагдаад','lt',60,'',0.05],['Эргэн сэргэв','bd',106,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Жижиг дэлгэцэд яг тохирсон',(t-ts)/0.4,GOLD,40)+POP((t-tm)/0.3)+POP((t-tg)/0.3);
  return h;
},
s4(t,d,si){
  const tg=W(si,'гамбургер');
  let g=HAM(110,130,250,95,'#fff',34)+TXT(456,245,'=',80,'#fff',O((t-tg)/0.4),300)
    +`<g opacity="${O((t-tg)/0.4)}"><path d="M560 150Q560 70 685 70Q810 70 810 150Z" fill="${GOLD}" stroke="none"/><rect x="548" y="196" width="274" height="54" rx="27" fill="#9A4A2A" stroke="none"/><rect x="560" y="296" width="250" height="56" rx="24" fill="${GOLD}" stroke="none"/></g>`
    +TXT(235,420,'цэс',40,'#fff',1,600)+TXT(685,420,'талх · мах · талх',40,GOLD,O((t-tg)/0.4),600);
  let h=TITLE(t+0.25,84,330,[['Хэлбэрээр нь','lt',60,'',0.05],['Гамбургер цэс','bd',98,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хоч нь: гамбургер цэс',(t-tg)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FF7A66';scenes[k].moodOp=.1;});
