// №020 A4 цаасны нууц — design v4 (эможигүй, зураасан дүрс)
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
const PG=(x,y,w,h,lab,col='#fff',op=1,fs=40,fill='rgba(255,255,255,.06)')=>`<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" stroke="${col}" stroke-width="5" fill="${fill}"/>${lab?TXT(x+w/2,y+h/2+fs*.35,lab,fs,col,1,800):''}</g>`;

Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['A4 цаасыг','lt',58,'',0.05],['Яаж ч нугалсан','bd',98,`color:${GOLD}`,0.2],['хэлбэр нь хэвээрээ','bd',62,'',0.35]]);
  h+=V.card(84,770,912,420,(t+0.6)/0.5,SVG(420,PG(140,40,240,340,'A4',GOLD)+PG(440,140,170,240,'A5')+PG(670,210,120,170,'A6','#fff',1,34)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Цаасны хэмжээний нууц',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tx=W(si,'харьцаа'),td=W(si,'дахин'),k=O((t-0.9)/0.5);
  let g=PG(90,50,270,382,'')+TXT(225,160,'A4',44,'#fff',1,800)+`<path d="M70 241H380" stroke="${RED}" stroke-width="5" stroke-dasharray="14 12" opacity="${O((t-0.3)/0.4)}"/>`;
  g+=TXT(425,270,'→',60,'#fff',k,300)+PG(480,162,191,270,'A5',GOLD,k);
  g+=TXT(712,330,'→',50,'#fff',O((t-td)/0.4),300)+PG(750,241,135,191,'A6','#fff',O((t-td)/0.4),34);
  let h=TITLE(t+0.25,84,330,[['Голоор нь нугалбал','lt',56,'',0.05],['A5 болно','bd',124,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,SVG(480,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Урт, өргөний харьцаа яг хэвээрээ',(t-tx)/0.4,GOLD,40)+POP((t-0.9)/0.3)+POP((t-td)/0.3);
  return h;
},
s2(t,d,si){
  const tu=W(si,'урт'),tz=W(si,'зөвхөн');
  let g=PG(110,50,250,353,'','#fff')+TXT(235,450,'1',44,'#fff',O((t-tu)/0.4),800)+TXT(450,245,'1.41',44,GOLD,O((t-tu-0.6)/0.4),800);
  g+=`<path d="M110 418H360" stroke="rgba(255,255,255,.5)" stroke-width="3"/><path d="M378 50V403" stroke="${GOLD}" stroke-width="3" opacity=".7"/>`;
  let h=TITLE(t+0.25,84,330,[['Нууц нь харьцаанд','lt',56,'',0.05],['1 : 1.41','bd',140,`color:${GOLD}`,(tu>0?tu:2)-0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,SVG(480,g)+`<div class="bd" style="position:absolute;left:540px;top:120px;width:320px;text-align:center;font-size:150px;line-height:1;text-transform:none;color:${GOLD};opacity:${O((t-tz)/0.4)}">√2</div><div class="lt" style="position:absolute;left:520px;top:300px;width:360px;text-align:center;font-size:34px;opacity:${O((t-tz-0.4)/0.4)}">Зөвхөн энэ харьцаа</div>`,44,'overflow:hidden');
  h+=V.chip(84,1388,'Урт тал = богино тал × 1.41',(t-tu-0.6)/0.4,GOLD,40)+POP((t-tu)/0.3)+POP((t-tz)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'дөрвөн'),x=159,y=40,a=i=>O((t-td+0.6-i*0.35)/0.3);
  let g=PG(x,y,594,420,'','rgba(255,255,255,.7)');
  g+=PG(x,y,297,420,'A1','#fff',a(0),44,'none')+PG(x+297,y,297,210,'A2','#fff',a(1),40,'none')+PG(x+297,y+210,148.5,210,'A3','#fff',a(2),34,'none')+PG(x+445.5,y+210,148.5,105,'A4',RED,a(3),32,'rgba(255,31,31,.22)');
  let h=TITLE(t+0.25,84,330,[['Хамгийн том нь A0','lt',56,'',0.05],['1 м²','bd',140,NT+`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,SVG(500,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'4 удаа талласан = A4',(t-td)/0.4,RED,40)+POP((t-td)/0.3);
  return h;
},
s4(t,d,si){
  const tj=W(si,'жинлүүргүй'),tg=W(si,'таван');
  let h=TITLE(t+0.25,84,330,[['Нэг A4 хуудас','lt',58,'',0.05],['5 грамм','bd',140,`color:${GOLD}`,(tg>0?tg:2)-0.3]]);
  let c=LBL('Жирийн 80 граммын цаас')+BIG('16 хуудас = 80 г',120,88,'#fff',O((t-tg-0.5)/0.4))+SUB('A4 = 1 м²-ийн арван зургааны нэг',250,38,O((t-tg-0.9)/0.4))+SUB('Жинлүүргүй үед хэрэг болно',330,38,O((t-tj)/0.4));
  h+=V.card(84,640,912,430,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Хадгалаад аваарай',(t-tj)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
