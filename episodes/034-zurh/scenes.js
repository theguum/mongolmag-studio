const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

// ---- v5 (12/19): том карт, тод хүрээ, карт доторх тайлбар мөр, хадмал доор — идэвхтэй үг улаан дэвсгэртэй
document.head.insertAdjacentHTML('beforeend',`<style>
#cap{top:1296px;font-size:68px;line-height:1.22;text-shadow:0 4px 18px rgba(0,0,0,.7)}
#cap .on{color:#fff;background:#FF1F1F;box-shadow:0 0 0 12px #FF1F1F;border-radius:6px;text-shadow:none}
#cap .up{opacity:.4}
</style>`);
const P5='overflow:hidden;background:linear-gradient(180deg,rgba(22,22,28,.92),rgba(10,10,13,.94));border:2px solid rgba(255,255,255,.16);box-shadow:0 30px 80px rgba(0,0,0,.55);backdrop-filter:none';
const FOOT=(tx,k,col=GOLD)=>`<div style="position:absolute;left:0;right:0;bottom:0;height:104px;border-top:2px solid rgba(255,255,255,.12);background:rgba(255,255,255,.045);display:flex;align-items:center;gap:20px;padding:0 44px;font-size:40px;font-weight:600;white-space:nowrap"><i style="width:18px;height:18px;border-radius:50%;background:${col};display:block;flex:none"></i><span style="opacity:${(0.4+0.6*O(k)).toFixed(3)}">${tx}</span></div>`;
// CARD5: 912×610 карт (y 630–1240). inner нь 506px өндөр талбайд багтана
const CARD5=(k,inner,foot,fk,fcol)=>V.card(84,630,912,610,k,inner+FOOT(foot,fk,fcol),44,P5);

const HEART=(cx,cy,s,col,op=1)=>`<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 38C-52 2 -62 -30 -40 -50C-22 -64 -6 -54 0 -40C6 -54 22 -64 40 -50C62 -30 52 2 0 38Z" fill="${col}" stroke="none" opacity="${op}"/>`;
const ECG=(y,t,col)=>{let d='M40 '+y;for(let i=0;i<4;i++){const x=40+i*208;d+=`H${x+70}L${x+90} ${y-18}L${x+110} ${y+14}L${x+128} ${y-95}L${x+148} ${y+60}L${x+166} ${y}H${x+208}`;}const L=2400,k=Math.max(0,Math.min(1,t/2.2));return `<path d="${d}" stroke="${col}" stroke-width="8" fill="none" stroke-dasharray="${L}" stroke-dashoffset="${(L*(1-k)).toFixed(0)}"/>`;};
const ROW=(y,a,b,op,col='#fff')=>`<g opacity="${op}">`+TXT(250,y,a,60,'rgba(255,255,255,.7)',1,500)+TXT(670,y,b,84,col,1,800)+`</g>`;
const BEAT=t=>1+0.08*Math.max(0,Math.sin(t*2*Math.PI*1.17));
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Чиний зүрх өнөөдөр','lt',60,'',0.05],['Хэдэн удаа','bd',130,`color:${GOLD}`,0.2],['цохилсон бэ','bd',96,'',0.35]]);
  h+=V.card(84,700,912,540,(t+0.6)/0.5,SVG(436,HEART(456,170,3.0*BEAT(t),RED)+ECG(360,t-0.8,'rgba(255,255,255,.55)'))+FOOT('Хариулт нь зургаан оронтой тоо',(t-1.2)/0.4),44,P5)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const ta=W(si,'далан'),tb=W(si,'үржүүлбэл'),tc=W(si,'зуун');
  let g=ROW(110,'1 минут','70',O((t-ta)/0.4))+ROW(215,'× 60 × 24','1 өдөр',O((t-tb)/0.4),'rgba(255,255,255,.9)')+`<line x1="60" x2="852" y1="262" y2="262" stroke="rgba(255,255,255,.18)" stroke-width="3" opacity="${O((t-tb)/0.4)}"/><g opacity="${O((t-tc)/0.4)}">`+TXT(456,440,'100 000',190,GOLD,1,800)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['Нэг өдөрт','lt',60,'',0.05],['100 000 цохилт','bd',104,`color:${GOLD}`,0.2]]);
  h+=CARD5((t+0.1)/0.5,SVG(506,g),'70 × 1440 минут = 100 800',(t-tc)/0.4)+POP((t-ta)/0.3)+POP((t-tc)/0.3);
  return h;
},
s2(t,d,si){
  const ta=W(si,'литр'),tb=W(si,'ванн');
  let tubs='';for(let i=0;i<40;i++){const x=70+(i%10)*78,y=250+Math.floor(i/10)*60,op=O((t-tb-i*0.03)/0.25);tubs+=`<rect x="${x}" y="${y}" width="64" height="42" rx="14" fill="${BLU}" stroke="none" opacity="${op}"/>`;}
  let g=`<g opacity="${1-O((t-ta+0.3)/0.3)}">`+TXT(456,270,'70 мл',220,'#fff',1,800)+TXT(456,360,'нэг цохилтод',52,'rgba(255,255,255,.75)',1,500)+`</g><g opacity="${O((t-ta)/0.4)}">`+TXT(456,150,'7 000 литр',136,BLU,1,800)+TXT(456,212,'өдөрт шахах цус',42,'rgba(255,255,255,.8)',1,500)+`</g>`+tubs;
  let h=TITLE(t+0.25,84,330,[['Цохилт бүрд 70 мл','lt',60,'',0.05],['40 ванн цус','bd',124,`color:${GOLD}`,0.2]]);
  h+=CARD5((t+0.1)/0.5,SVG(506,g),'Өдөр бүр 40 ванн дүүрнэ',(t-tb)/0.4,BLU)+POP((t-ta)/0.3)+POP((t-tb)/0.3);
  return h;
},
s3(t,d,si){
  const ta=W(si,'тэрбум'),tb=W(si,'амралгүй');
  let g=`<g opacity="${O((t-ta+0.3)/0.4)}">`+TXT(456,290,'2.5',340,GOLD,1,800)+`</g>`+TXT(456,400,'тэрбум цохилт',72,'#fff',O((t-ta)/0.4),700)+TXT(456,470,'70 жилийн турш',42,'rgba(255,255,255,.7)',O((t-ta)/0.4),500);
  let h=TITLE(t+0.25,84,330,[['Насан туршдаа','lt',60,'',0.05],['2.5 тэрбум','bd',140,`color:${GOLD}`,0.2]]);
  h+=CARD5((t+0.1)/0.5,SVG(506,g),'Нэг ч удаа амралгүй',(t-tb)/0.4,RED)+POP((t-ta)/0.3);
  return h;
},
s4(t,d,si){
  const ta=W(si,'чөлөө');
  let g=HEART(456,200,3.3*BEAT(t),RED)+TXT(456,440,'нударганы чинээ булчин',56,'#fff',O((t-0.6)/0.4),600);
  let h=TITLE(t+0.25,84,330,[['Нударганы чинээ булчин','lt',54,'',0.05],['Чөлөө авдаггүй','bd',88,`color:${GOLD}`,0.2]]);
  h+=CARD5((t+0.1)/0.5,SVG(506,g),'Амралтын өдөр: 0',(t-ta)/0.4)+POP((t-ta)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FF1F1F';scenes[k].moodOp=.06;});
