const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

// «21 аймаг» №1 teaser — calm: one fact (Хархорум, 1235–1260), whole photos in a card (never cropped), credit under each.
const IM='../episodes/A001-uvurkhangai/img/';
const PIC={
  town:['kharkhorin-view.jpg',1920,1147,'Хархорин, өнөөдөр · Зураг: Wikimedia Commons · нийтийн өмч'],
  pav:['karakorum-pavilion-14c.jpg',1280,1516,'Хархорум дахь Өгэдэйн ордон, XIV зууны гар зураг · Wikimedia Commons · нийтийн өмч'],
  turtle:['turtle-erdene-zuu.jpg',1280,948,'Хархорумын чулуун яст мэлхий · Зураг: Wikimedia Commons · нийтийн өмч'],
  stupa:['erdene-zuu-stupas2.jpg',1280,853,'Эрдэнэ Зуу · Зураг: Wikimedia Commons · Aloxe · CC BY-SA 3.0'],
};
const PHOTO=(id,k)=>{const [f,iw,ih,cap]=PIC[id];let w=940,h=Math.round(w*ih/iw);if(h>760){h=760;w=Math.round(h*iw/ih);}
  const x=(1080-w)/2,y=640,o=Math.max(0,Math.min(1,k)),s=(1+0.025*Math.min(1,GT/30)).toFixed(4);
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:28px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 1.5px rgba(255,255,255,.25);transform:scale(${s});transform-origin:50% 50%;opacity:${o.toFixed(3)}"><img src="${IM+f}" style="width:100%;height:100%;display:block"></div>`+
  `<div class="lt" style="position:absolute;left:0;right:0;top:${y+h+30}px;text-align:center;font-size:24px;white-space:nowrap;opacity:${(0.82*o).toFixed(3)};${NT}">${cap}</div>`;};
Object.assign(scenes,{
hook(t,d,si){
  const tn=W(si,'нийслэл');
  let h=TITLE(t+0.4,84,300,[['≈800 жилийн өмнө','lt',54,'',0.05],['Их Монгол Улсын','bd',92,`color:${GOLD}`,0.3],['нийслэл яг энд','bd',92,`color:${GOLD}`,(tn>0?tn:2.4)+0.2]]);
  h+=PHOTO('town',(t+0.2)/0.9);
  return h;
},
s1(t,d,si){
  const ty=W(si,'гучин'),tv=W(si,'өнөөдрийн');
  let h=TITLE(t+0.25,84,300,[['Хархорум','bd',124,`color:${GOLD}`,0.05],['1235–1260 · нийслэл','lt',60,'',(ty>0?ty:1.6)-0.2]]);
  h+=PHOTO('pav',(t+0.1)/0.7);
  h+=V.chip(84,1560,'Өнөөдрийн Өвөрхангай аймаг',(t-(tv>0?tv:5))/0.5,GOLD,38);
  return h;
},
s2(t,d,si){
  const tc=W(si,'чулуун'),tr=W(si,'туурь'),tm=W(si,'мянга'),te=W(si,'эрдэнэ');
  const k=Math.max(0,Math.min(1,(t-(tm>0?tm:3.6)+0.2)/0.7));
  let h=TITLE(t+0.25,84,300,[['Өнөөдөр','lt',54,'',0.05],['Чулуун яст мэлхий,','bd',72,`color:${GOLD}`,(tc>0?tc:1.1)-0.2],['туурь л үлджээ','bd',72,'',(tr>0?tr:2.3)-0.1]]);
  h+=PHOTO('turtle',Math.min((t+0.1)/0.7,1-k));
  h+=PHOTO('stupa',k);
  h+=V.chip(84,1400,'1585 · туурийн чулуугаар — Эрдэнэ Зуу',(t-(te>0?te:6.3)+0.6)/0.5,GOLD,36);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн бичлэг —','YouTube дээр','21 аймаг №1 · @mongolmag']);},
});
['hook','s1','s2'].forEach(k=>{scenes[k].mood='#5DBB63';scenes[k].moodOp=.08;scenes[k].nocap=true;});
