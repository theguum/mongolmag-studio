// Цаг яагаад 60 минуттай — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const PIE=(cx,cy,r,frac,col,op=1)=>{const a=frac*2*Math.PI,x=cx+r*Math.sin(a),y=cy-r*Math.cos(a);return `<g opacity="${op}"><circle cx="${cx}" cy="${cy}" r="${r}" stroke="#fff" stroke-width="5" fill="rgba(255,255,255,.05)"/><path d="M${cx} ${cy}V${cy-r}A${r} ${r} 0 ${frac>.5?1:0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z" fill="${col}" stroke="none" opacity=".85"/></g>`;};
const BOX=(x,y,tx,col,op=1,w=130)=>`<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${w}" rx="24" stroke="${col}" stroke-width="5" fill="rgba(255,255,255,.06)"/>${TXT(x+w/2,y+w/2+24,tx,70,col,1,800)}</g>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Нэг цаг яагаад','lt',60,'',0.05],['60 минут','bd',150,`color:${GOLD}`,0.2],['100 биш','bd',96,'',0.35]]);
  h+=V.card(84,830,912,400,(t+0.6)/0.5,BIG('100',110,200,'rgba(255,255,255,.3)')+`<div style="position:absolute;left:250px;right:250px;top:205px;height:10px;border-radius:5px;background:${RED};opacity:${O((t-1.4)/0.3)}"></div>`,44,'overflow:hidden');
  h+=V.chip(84,1388,'Хариулт нь 4000 жилийн өмнө',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const ta=W(si,'аравтаар'),tj=W(si,'жартаар');
  let c=LBL('Вавилон · 4000 жилийн өмнө')+BIG('10',120,180,'rgba(255,255,255,.35)',O((t-ta)/0.4))+BIG('60',120,180,GOLD,1).replace('left:0;right:0','left:456px;right:0').replace('left:0;right:0','left:0;right:0');
  c=LBL('Вавилон · 4000 жилийн өмнө')+`<div class="bd" style="position:absolute;left:0;width:456px;top:120px;text-align:center;font-size:190px;line-height:1;color:rgba(255,255,255,.35);opacity:${O((t-ta)/0.4)}">10</div><div class="bd" style="position:absolute;left:456px;width:456px;top:120px;text-align:center;font-size:190px;line-height:1;color:${GOLD};opacity:${O((t-tj)/0.4)}">60</div>`+SUB('аравтаар биш, жартаар тоолдог',350,38,O((t-tj)/0.4));
  let h=TITLE(t+0.25,84,330,[['Вавилончууд','lt',60,'',0.05],['Жартаар','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Жаран суурьт тоолол',(t-tj)/0.4,GOLD,40)+POP((t-tj)/0.3);
  return h;
},
s2(t,d,si){
  const a=[W(si,'хоёр'),W(si,'гурав'),W(si,'дөрөв'),W(si,'тав'),W(si,'зургаад')],tz=W(si,'зууг');
  let g=TXT(456,70,'60 хуваагдана:',40,'#fff',1,500)+[2,3,4,5,6].map((n,i)=>BOX(66+i*160,110,n,GOLD,O((t-a[i])/0.3))).join('');
  g+=`<g opacity="${O((t-tz)/0.4)}">`+TXT(456,350,'100 ÷ 3 = 33.33…',64,RED,1,800)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['Жар бол','lt',60,'',0.05],['Эвтэйхэн тоо','bd',116,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,430,(t+0.1)/0.5,SVG(430,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Зууг гуравт хувааж болохгүй',(t-tz)/0.4,RED,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
s3(t,d,si){
  const a=[W(si,'гуч'),W(si,'хорь'),W(si,'арван')];
  let g=PIE(170,170,120,.5,GOLD,O((t-0.3)/0.4))+PIE(456,170,120,1/3,GOLD,O((t-0.8)/0.4))+PIE(742,170,120,.25,GOLD,O((t-1.3)/0.4));
  g+=TXT(170,360,'30 мин',50,'#fff',O((t-a[0])/0.4),800)+TXT(456,360,'20 мин',50,'#fff',O((t-a[1])/0.4),800)+TXT(742,360,'15 мин',50,'#fff',O((t-a[2])/0.4),800);
  g+=TXT(170,410,'хагас',30,GOLD,1,500)+TXT(456,410,'гуравны нэг',30,GOLD,1,500)+TXT(742,410,'дөрөвний нэг',30,GOLD,1,500);
  let h=TITLE(t+0.25,84,330,[['Яаж ч хуваасан','lt',60,'',0.05],['Бүхэл тоо','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'30 · 20 · 15 минут',(t-a[2])/0.4,GOLD,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
s4(t,d,si){
  const tb=W(si,'бугуйндаа');
  let c=`<div class="bd" style="position:absolute;left:0;right:0;top:90px;text-align:center;font-size:200px;line-height:1;color:${GOLD}">360°</div>`+SUB('Тойргийн хэм ч мөн Вавилоноос',320,40)+SUB('4000 жилийн тоолол бугуйн дээр',385,40,O((t-tb)/0.4));
  let h=TITLE(t+0.25,84,330,[['Тойрог яагаад','lt',60,'',0.05],['360 хэм','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Өдөр бүр бугуйндаа зүүж явдаг',(t-tb)/0.4,GOLD,40)+POP((t-tb)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
