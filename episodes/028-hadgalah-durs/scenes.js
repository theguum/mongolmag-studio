// Хадгалах товчны дүрс — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const FL=(x,y,s,col='#fff',op=1,sw=8)=>`<g opacity="${op}" transform="translate(${x} ${y}) scale(${s})"><path d="M0 12A12 12 0 0 1 12 0H240L280 40V268A12 12 0 0 1 268 280H12A12 12 0 0 1 0 268Z" stroke="${col}" stroke-width="${sw/s}" fill="rgba(255,255,255,.06)"/><rect x="60" y="0" width="140" height="90" stroke="${col}" stroke-width="${sw/s}"/><rect x="150" y="18" width="30" height="54" fill="${col}" stroke="none"/><rect x="40" y="150" width="200" height="130" rx="6" stroke="${col}" stroke-width="${sw/s}"/></g>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Хадгалах товчны дүрс','lt',58,'',0.05],['Хэн ч','bd',150,`color:${GOLD}`,0.2],['барьж үзээгүй','bd',84,'',0.35]]);
  h+=V.card(84,810,912,420,(t+0.6)/0.5,SVG(420,FL(316,70,1,GOLD)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Өдөр бүр дардаг дүрс',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tg=W(si,'гучин'),tx=W(si,'халаасандаа');
  let g=FL(120,80,1,'#fff')+TXT(650,170,'Уян диск',56,GOLD,1,800)+TXT(650,240,'30 жилийн өмнө',38,'#fff',O((t-tg)/0.4),500)+TXT(650,300,'файл хадгалдаг',34,'#fff',O((t-tg-0.4)/0.4),400);
  let h=TITLE(t+0.25,84,330,[['Энэ бол','lt',60,'',0.05],['Уян диск','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,SVG(440,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Халаасандаа хийж явдаг байв',(t-tx)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
s2(t,d,si){
  const tz=W(si,'ганц'),tb=W(si,'багтахгүй');
  let c=LBL('Багтаамж')+`<div class="bd" style="position:absolute;left:0;right:0;top:90px;text-align:center;font-size:170px;line-height:1;text-transform:none;color:${GOLD}">1.44 MB</div>`+BIG('Нэг зураг ≈ 3 MB',300,64,'#fff',O((t-tz)/0.4))+SUB('багтахгүй',385,40,O((t-tb)/0.4));
  let h=TITLE(t+0.25,84,330,[['Багтаамж нь','lt',60,'',0.05],['Маш бага','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Ганц зураг ч багтахгүй',(t-tb)/0.4,RED,40)+POP((t-tz)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'дөчин'),n=Math.max(0,Math.min(40,Math.floor((t-0.3)/0.06)));
  let g='';for(let i=0;i<n;i++){g+=FL(46+(i%10)*84,30+Math.floor(i/10)*72,.2,i==0?GOLD:'#fff',1,5);}
  let c=SVG(330,g)+BIG('44 000 диск',320,100,GOLD,O((t-td)/0.4));
  let h=TITLE(t+0.25,84,330,[['64 GB-ын нэг утас','lt',58,'',0.05],['= 44 000','bd',140,`color:${GOLD}`,(td>0?td:2)-0.2]]);
  h+=V.card(84,640,912,460,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Нэг утас = 44 000 уян диск',(t-td)/0.4,GOLD,40)+POP((t-td)/0.3);
  return h;
},
s4(t,d,si){
  const tu=W(si,'утасны'),ts=W(si,'шуудангийн');
  let g=FL(80,70,.75,GOLD)+TXT(185,340,'хадгалах',34,GOLD,1,600);
  g+=`<g opacity="${O((t-tu)/0.4)}"><path d="M390 150Q456 90 522 150L500 185Q456 150 412 185Z" stroke="#fff" stroke-width="7" fill="rgba(255,255,255,.06)" transform="translate(0 20)"/>${TXT(456,340,'дуудлага',34,'#fff',1,500)}</g>`;
  g+=`<g opacity="${O((t-ts)/0.4)}"><rect x="630" y="100" width="210" height="150" rx="10" stroke="#fff" stroke-width="7" fill="rgba(255,255,255,.06)"/><path d="M630 110L735 190L840 110" stroke="#fff" stroke-width="7"/>${TXT(735,340,'имэйл',34,'#fff',1,500)}</g>`;
  let h=TITLE(t+0.25,84,330,[['Диск алга болсон','lt',58,'',0.05],['Дүрс үлдсэн','bd',120,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,420,(t+0.1)/0.5,SVG(420,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хуучин эд зүйлс дүрс болж амьдарна',(t-ts)/0.4,GOLD,38)+POP((t-tu)/0.3)+POP((t-ts)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#4FB6FF';scenes[k].moodOp=.1;});
