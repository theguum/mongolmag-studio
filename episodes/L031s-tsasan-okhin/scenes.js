// Санта Клауст Цасан охин байдаггүй — teaser for L031 (one fact, then YouTube)
const EP='L031s-tsasan-okhin';
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',ICE='#A9DCFF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const SVG=(w,h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
// photo card: slow zoom over the whole short, credit always on the picture
const PIC=(y,h,k,src,credit,o={})=>{const z=o.still?1:(1.02+.06*clamp(GT/26)).toFixed(4);
  return `<div class="a" style="left:${o.x??84}px;top:${y}px;width:${o.w??912}px;height:${h}px;border-radius:36px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.22);${ap(k,24)}"><img src="../episodes/${EP}/${src}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos||'50% 50%'};transform:scale(${z})"><div class="a" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent)"></div><div class="lt" style="position:absolute;left:26px;right:20px;bottom:15px;font-size:${o.cfs||20}px;opacity:.95;white-space:nowrap;${NT}">${credit}</div></div>`;};

Object.assign(scenes,{
hook(t,d,si){
  const tm=W(si,'манай');
  let h=TITLE(t+0.4,84,300,[['Санта Клауст','lt',66,'',0.05],['Цасан охин','bd',118,`color:${ICE}`,0.2],['байдаггүй','bd',100,'',0.35]]);
  h+=PIC(730,470,(t+0.6)/0.5,'erdenet.jpg','Эрдэнэт хот, шинэ жилийн үдэш, 2023 · Enkhgerele · CC0',{pos:'50% 45%'});
  h+=V.chip(84,1388,'Манай Өвлийн өвгөнд байдаг. Яагаад?',(t-tm)/0.4,GOLD,38);
  return h;
},
s1(t,d,si){
  const ts=W(si,'санта'),tb=W(si,'тэр'),tj=W(si,'жавар');
  const row=(y,a,b,k)=>`<g opacity="${O(k)}"><path d="M40 ${y+34}H872" stroke="rgba(255,255,255,.14)" stroke-width="2"/>${TXT(228,y,a,38,'rgba(255,255,255,.82)',1,500)}${TXT(684,y,b,38,'#fff',1,700)}</g>`;
  let g=`<rect x="456" y="0" width="456" height="480" fill="${RED}" opacity="${(.16*eo((t-tb)/0.4)).toFixed(3)}" stroke="none"/>`
    +TXT(228,84,'Санта Клаус',48,'#fff',O((t-0.2)/0.4),800)+TXT(684,84,'Өвлийн өвгөн',48,GOLD,O((t-0.4)/0.4),800)
    +`<path d="M40 122H872" stroke="rgba(255,255,255,.4)" stroke-width="3"/><path d="M456 30V450" stroke="rgba(255,255,255,.28)" stroke-width="3"/>`
    +row(200,'Гэгээн Николас','Дед Мороз',(t-tb)/0.4)+row(296,'Барууны ёс','Оросын ёс',(t-tb-0.9)/0.4)+row(392,'Цаа бугатай','Цасан охинтой',(t-tj-0.4)/0.4);
  let h=TITLE(t+0.25,84,320,[['Манай Өвлийн өвгөн','lt',60,'',0.05],['Санта биш','bd',124,`color:${GOLD}`,(ts>0?ts:1)-0.3]]);
  h+=V.card(84,630,912,470,(t+0.1)/0.5,SVG(912,470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Дед Мороз = Жавар өвөө',(t-tj+0.2)/0.4,GOLD,40)+POP((t-tb-0.9)/0.3)+POP((t-tj-0.4)/0.3);
  return h;
},
s2(t,d,si){
  const ty=W(si,'мянга'),tz=W(si,'зөвлөлтийн'),ta=W(si,'ач');
  const step=(y,col,a,b,k)=>`<g opacity="${O(k)}"><circle cx="24" cy="${y-14}" r="13" fill="${col}" stroke="none"/>${TXT(62,y,a,a.length>6?44:56,col,1,800,'start')}${b.map((x,i)=>TXT(62,y+50+i*42,x,34,'#fff',1,500,'start')).join('')}</g>`;
  let g=`<path d="M24 ${40}V${(40+250*eio(clamp((t-ty-0.4)/(Math.max(1,tz-ty))))).toFixed(1)}" stroke="rgba(255,255,255,.3)" stroke-width="4"/>`
    +step(54,ICE,'1873',['Островскийн','жүжгийн баатар'],(t-ty+0.1)/0.4)+step(304,GOLD,'Зөвлөлтийн үе',['Жавар өвөөгийн','ач охин болов'],(t-tz+0.1)/0.4);
  let h=TITLE(t+0.25,84,320,[['Оросын үлгэрийн баатар','lt',56,'',0.05],['Цасан охин','bd',118,`color:${ICE}`,0.2]]);
  h+=PIC(566,562,(t+0.1)/0.5,'sneg.jpg','В. Васнецов, 1899 · нийтийн өмч',{x:84,w:410,pos:'50% 34%',cfs:19});
  h+=`<div class="a" style="left:548px;top:640px;width:450px;height:430px">${SVG(450,430,g)}</div>`+POP((t-ty)/0.3)+POP((t-tz)/0.3);
  h+=V.chip(84,1388,'Шинэ жил Монголд оросоор дамжиж ирсэн',(t-ta-0.3)/0.4,GOLD,34);
  return h;
},
cta(t,d,si){return CTA(t,si,['Монголчууд шинэ жилийг','хэзээнээс тэмдэглэх болсон бэ?','Бүтэн бичлэг YouTube-д']);},
});
['hook','s1','s2'].forEach(k=>{scenes[k].mood='#A9DCFF';scenes[k].moodOp=.09;});
