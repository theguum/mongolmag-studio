const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const HEART=(cx,cy,s,col,op=1)=>`<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 38C-52 2 -62 -30 -40 -50C-22 -64 -6 -54 0 -40C6 -54 22 -64 40 -50C62 -30 52 2 0 38Z" fill="${col}" stroke="none" opacity="${op}"/>`;
const ECG=(y,t,col)=>{let d='M40 '+y;for(let i=0;i<4;i++){const x=40+i*208;d+=`H${x+70}L${x+90} ${y-18}L${x+110} ${y+14}L${x+128} ${y-95}L${x+148} ${y+60}L${x+166} ${y}H${x+208}`;}const L=2400,k=Math.max(0,Math.min(1,t/2.2));return `<path d="${d}" stroke="${col}" stroke-width="7" fill="none" stroke-dasharray="${L}" stroke-dashoffset="${(L*(1-k)).toFixed(0)}"/>`;};
const ROW=(y,a,b,op,col='#fff')=>`<g opacity="${op}">`+TXT(250,y,a,54,'rgba(255,255,255,.75)',1,500)+TXT(660,y,b,70,col,1,800)+`</g>`;
Object.assign(scenes,{
hook(t,d,si){
  const b=1+0.08*Math.max(0,Math.sin(t*2*Math.PI*1.17));
  let h=TITLE(t+0.4,84,330,[['Чиний зүрх өнөөдөр','lt',60,'',0.05],['Хэдэн удаа','bd',130,`color:${GOLD}`,0.2],['цохилсон бэ','bd',96,'',0.35]]);
  h+=V.card(84,830,912,330,(t+0.6)/0.5,SVG(330,HEART(456,150,2.1*b,RED)+ECG(280,t-1,'rgba(255,255,255,.5)')),44,'overflow:hidden');
  h+=V.chip(84,1388,'Тоо нь таныг гайхшруулна',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const ta=W(si,'далан'),tb=W(si,'үржүүлбэл'),tc=W(si,'зуун');
  let g=ROW(110,'1 минут','70',O((t-ta)/0.4))+ROW(210,'× 60 × 24','= 1 өдөр',O((t-tb)/0.4),'rgba(255,255,255,.9)')+`<g opacity="${O((t-tc)/0.4)}">`+TXT(456,380,'100 000',150,GOLD,1,800)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['Нэг өдөрт','lt',60,'',0.05],['100 000 цохилт','bd',104,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Минутад 70 × өдөрт 1440 минут',(t-tc)/0.4,GOLD,40)+POP((t-ta)/0.3)+POP((t-tc)/0.3);
  return h;
},
s2(t,d,si){
  const ta=W(si,'литр'),tb=W(si,'ванн');
  let tubs='';for(let i=0;i<40;i++){const x=96+(i%10)*74,y=250+Math.floor(i/10)*52,op=O((t-tb-i*0.03)/0.25);tubs+=`<rect x="${x}" y="${y}" width="58" height="34" rx="12" fill="${BLU}" stroke="none" opacity="${op}"/>`;}
  let g=`<g opacity="${1-O((t-ta+0.3)/0.3)}">`+TXT(456,170,'70 мл',150,'#fff',1,800)+TXT(456,240,'нэг цохилт',40,'rgba(255,255,255,.8)',1,500)+`</g><g opacity="${O((t-ta)/0.4)}">`+TXT(456,150,'7 000 литр',120,BLU,1,800)+TXT(456,205,'өдөрт шахах цус',34,'#fff',1,500)+`</g>`+tubs;
  let h=TITLE(t+0.25,84,330,[['Цохилт бүрд 70 мл','lt',60,'',0.05],['40 ванн цус','bd',124,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,SVG(480,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Өдөр бүр 40 ванн дүүрнэ',(t-tb)/0.4,BLU,40)+POP((t-ta)/0.3)+POP((t-tb)/0.3);
  return h;
},
s3(t,d,si){
  const ta=W(si,'тэрбум'),tb=W(si,'амралгүй');
  let c=LBL('70 жилийн турш')+BIG('2.5',90,230,GOLD,O((t-ta+0.3)/0.4))+SUB('тэрбум цохилт',330,52,O((t-ta)/0.4))+SUB('нэг ч удаа амралгүй',400,36,O((t-tb)/0.4));
  let h=TITLE(t+0.25,84,330,[['Насан туршдаа','lt',60,'',0.05],['2.5 тэрбум','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Зогсолтгүй ажилладаг ганц булчин',(t-tb)/0.4,RED,40)+POP((t-ta)/0.3);
  return h;
},
s4(t,d,si){
  const ta=W(si,'чөлөө');
  const b=1+0.08*Math.max(0,Math.sin(t*2*Math.PI*1.17));
  let g=HEART(456,170,2.6*b,RED)+TXT(456,400,'= нударганы чинээ',44,'#fff',O((t-0.6)/0.4),600);
  let h=TITLE(t+0.25,84,330,[['Нударганы чинээ булчин','lt',54,'',0.05],['Чөлөө авдаггүй','bd',88,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Амралтын өдөр: 0',(t-ta)/0.4,GOLD,40)+POP((t-ta)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FF1F1F';scenes[k].moodOp=.1;});
