// # тэмдгийн анхны нэр — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const HASH=(cx,cy,s,col,sw=14)=>`<g stroke="${col}" stroke-width="${sw}"><path d="M${cx-28*s} ${cy-95*s}L${cx-52*s} ${cy+95*s}M${cx+52*s} ${cy-95*s}L${cx+28*s} ${cy+95*s}M${cx-95*s} ${cy-32*s}H${cx+95*s}M${cx-95*s} ${cy+32*s}H${cx+95*s}"/></g>`;
const PK=(x,y,tx,hl)=>`<rect x="${x}" y="${y}" width="100" height="78" rx="16" fill="${hl?'rgba(59,209,111,.2)':'rgba(255,255,255,.06)'}" stroke="${hl?GREEN:'rgba(255,255,255,.35)'}" stroke-width="${hl?6:3}"/>${TXT(x+50,y+55,tx,44,hl?GREEN:'#fff',1,700)}`;
const TAG=(x,y,tx,col,op)=>`<g opacity="${op}"><text x="${x}" y="${y}" font-size="56" font-weight="800" fill="${col}" stroke="none" font-family="inherit">${tx}</text></g>`;
Object.assign(scenes,{
hook(t,d,si){
  const tg=W(si,'Гэхдээ'),pu=1+0.03*Math.sin(t*5);
  let h=TITLE(t+0.4,84,330,[['Энэ тэмдгийн','lt',60,'',0.05],['Анхны нэр','bd',128,`color:${GOLD}`,0.2],['хаштаг биш','bd',88,'',0.35]]);
  h+=V.card(84,830,912,400,(t+0.3)/0.5,`<div style="position:absolute;inset:0;transform:scale(${pu.toFixed(3)})">`+SVG(400,HASH(456,200,1.5,GREEN,20))+`</div>`,44,'overflow:hidden');
  h+=V.chip(84,1388,'Хариулт нь 1960-аад онд',(t-tg)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
s1(t,d,si){
  const to=W(si,'октоторп'),tu=W(si,'утсан');
  const keys=['1','2','3','4','5','6','7','8','9','*','0','#'];
  let g=`<g opacity="${O((t-tu+0.8)/0.4)}">`+keys.map((k,i)=>PK(70+(i%3)*118,30+Math.floor(i/3)*96,k,k=='#'&&t>to-0.6)).join('')+`</g>`
    +`<g opacity="${O((t-to)/0.4)}">`+TXT(660,170,'octo',76,GOLD,1,800)+TXT(660,250,'thorpe',76,'#fff',1,800)+TXT(660,320,'октоторп',38,'#fff',1,500)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['1960-аад он · Bell Labs','lt',54,NT,0.05],['Октоторп','bd',136,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Утасны товчлуур дээрх нэр',(t-to)/0.4,GOLD,40)+POP((t-to)/0.3);
  return h;
},
s2(t,d,si){
  const tn=W(si,'найман'),s=1.55,cx=456,cy=225;
  const pts=[[-28,-95],[52,-95],[95,-32],[95,32],[28,95],[-52,95],[-95,32],[-95,-32]];
  let g=HASH(cx,cy,s,'#fff',16)+pts.map(([x,y],i)=>{const op=O((t-tn+0.3-i*0.12)/0.25);return `<g opacity="${op}"><circle cx="${cx+x*s}" cy="${cy+y*s}" r="30" fill="${GOLD}" stroke="none"/>${TXT(cx+x*s,cy+y*s+13,i+1,36,'#111',1,800)}</g>`;}).join('');
  let h=TITLE(t+0.25,84,330,[['Окто = найм','lt',60,'',0.05],['8 үзүүр','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Найман үзүүртэй тэмдэг',(t-tn)/0.4,GOLD,40)+pts.map((p,i)=>POP((t-tn+0.3-i*0.12)/0.25)).join('');
  return h;
},
s3(t,d,si){
  const tj=W(si,'жиргээндээ'),ta=W(si,'ангилъя');
  let c=`<div style="position:absolute;left:50px;right:50px;top:44px;font-size:34px;font-weight:600;opacity:.75;${NT}">Chris Messina · 2007.08.23</div>`
    +`<div style="position:absolute;left:50px;right:50px;top:112px;font-size:50px;line-height:1.28;font-weight:600;${NT}opacity:${O((t-0.7)/0.4)}">how do you feel about using <span style="color:${GREEN};font-weight:800">#</span> (pound) for groups. As in <span style="color:${GREEN};font-weight:800">#barcamp</span> [msg]?</div>`
    +`<div style="position:absolute;left:50px;right:50px;top:372px;font-size:34px;font-weight:500;color:${GOLD};${NT}opacity:${O((t-ta)/0.4)}">«Бүлгээ # тэмдгээр ялгавал ямар вэ?»</div>`;
  let h=TITLE(t+0.25,84,330,[['2007 он · нэг жиргээ','lt',60,'',0.05],['Анхны хаштаг','bd',104,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,460,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Сэдвээ # тэмдгээр ангилъя',(t-ta)/0.4,GOLD,40)+POP((t-tj)/0.3);
  return h;
},
s4(t,d,si){
  const th=W(si,'Харин'),tt=W(si,'түгээж');
  const tags=[[70,110,'#монгол',GREEN],[440,100,'#мэдлэг','#fff'],[110,220,'#түүх','#fff'],[400,230,'#дизайн',GREEN],[80,340,'#mongolmag',GOLD],[560,340,'#shorts','#fff']];
  let g=tags.map(([x,y,tx,col],i)=>TAG(x,y,tx,col,O((t-0.3-i*0.55)/0.3))).join('')+TXT(456,420,'октоторп → хаштаг',40,'#fff',O((t-W(si,'хаштаг'))/0.4),600);
  let h=TITLE(t+0.25,84,330,[['Хэрэглэгчид өөрсдөө','lt',58,'',0.05],['Түгээсэн','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Дэлхий даяар хаштаг болсон',(t-tt)/0.4,GOLD,40)+tags.map((x,i)=>POP((t-0.3-i*0.55)/0.3)).join('');
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ түүх','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#3BD16F';scenes[k].moodOp=.1;});
