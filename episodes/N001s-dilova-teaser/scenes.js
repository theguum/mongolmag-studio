const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

// Намтар №1 teaser — calm: one photo, whole, © visible; slow zoom of the whole card (never cropped)
const PH='../episodes/N001s-dilova-teaser/photo-1960.jpg';
const PW=620,PHH=Math.round(620*1024/952),PX=(1080-620)/2,PY=600;
const PHOTO=(gt,k)=>{const s=(1+0.025*Math.min(1,gt/30)).toFixed(4);
  return `<div class="a" style="left:${PX}px;top:${PY}px;width:${PW}px;height:${PHH}px;border-radius:28px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 1.5px rgba(255,255,255,.25);transform:scale(${s});transform-origin:50% 50%;opacity:${eo(k).toFixed(3)}"><img src="${PH}" style="width:100%;height:100%;display:block"></div>`+
  `<div class="lt" style="position:absolute;left:0;right:0;top:${PY+PHH+26}px;text-align:center;font-size:21px;opacity:${(0.75*eo(k)).toFixed(3)};${NT}">Гэрэл зураг: Оуэн Латтимор, 1960 · © American Center for Mongolian Studies</div>`;};
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,300,[['1960 · АНУ','lt',54,'',0.05],['Монгол хутагт','bd',100,`color:${GOLD}`,0.3]]);
  h+=PHOTO(GT,(t+0.2)/0.9);
  return h;
},
s1(t,d,si){
  const ty=W(si,'гучин');
  let h=TITLE(t+0.25,84,300,[['Дилова хутагт','lt',58,'',0.05],['1931 · Монголоос','bd',88,`color:${GOLD}`,(ty>0?ty:1)-0.2],['Хятад руу','bd',88,`color:${GOLD}`,(ty>0?ty:1)+0.4]]);
  h+=PHOTO(GT,1);
  h+=V.chip(84,1400,'Хятадад 18 жил',(t-W(si,'арван'))/0.5,GOLD,38);
  return h;
},
s2(t,d,si){
  const ty=W(si,'дөчин'),tl=W(si,'Латтиморын');
  let h=TITLE(t+0.25,84,300,[['1949 · Хятадаас','bd',88,`color:${GOLD}`,(ty>0?ty:1)-0.2],['Америк руу','bd',88,`color:${GOLD}`,(ty>0?ty:1)+0.4],['Балтимор · Латтиморын гэрт','lt',46,'',(tl>0?tl:1.5)-0.2]]);
  h+=PHOTO(GT,1);
  h+=V.chip(84,1400,'Зургийг Латтимор өөрөө авсан',(t-W(si,'зургийг'))/0.5,GOLD,38);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн түүх —','YouTube · Намтар №1','@mongolmag']);},
});
['hook','s1','s2'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.08;scenes[k].nocap=true;});
