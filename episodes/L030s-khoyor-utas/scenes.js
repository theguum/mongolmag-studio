// Морин хуурын хоёр утас ижил биш — teaser for L030 (one fact, then YouTube)
const EP='L030s-khoyor-utas';
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',ICE='#A9DCFF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const SVG=(w,h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
// photo card: slow zoom over the whole short, credit always on the picture
const PIC=(y,h,k,src,credit,o={})=>{const z=o.still?1:(1.02+.06*clamp(GT/26)).toFixed(4);
  return `<div class="a" style="left:${o.x??84}px;top:${y}px;width:${o.w??912}px;height:${h}px;border-radius:36px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.22);${ap(k,24)}"><img src="../episodes/${EP}/${src}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos||'50% 50%'};transform:scale(${z})"><div class="a" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent)"></div><div class="lt" style="position:absolute;left:26px;right:20px;bottom:15px;font-size:${o.cfs||20}px;opacity:.95;white-space:nowrap;${NT}">${credit}</div></div>`;};

// a bundle of n hairs, drawn one by one
const HAIR=(cx,n,w,k,col)=>{let g='';const N=Math.round(n*clamp(k));for(let i=0;i<N;i++){const u=(i+.5)/n-.5,x0=cx+u*w*.42,x1=cx+u*w,b=8*Math.sin(i*1.7);g+=`<path d="M${x0.toFixed(1)} 118C${(x0+b).toFixed(1)} 170 ${(x1-b).toFixed(1)} 220 ${x1.toFixed(1)} 268" stroke="${col}" stroke-width="1.6" opacity=".8"/>`;}return g+`<rect x="${cx-w*.23}" y="100" width="${w*.46}" height="22" rx="8" fill="${col}" stroke="none" opacity="${clamp(k*6).toFixed(2)}"/>`;};
Object.assign(scenes,{
hook(t,d,si){
  const te=W(si,'эр');
  let h=TITLE(t+0.4,84,300,[['Морин хуурын','lt',66,'',0.05],['хоёр утас','bd',122,`color:${GOLD}`,0.2],['ижил биш','bd',100,'',0.35]]);
  h+=PIC(730,480,(t+0.6)/0.5,'khuur.jpg','Морин хуур, Франкфуртын музей, 2024 · Gerda Arendt · CC0',{pos:'30% 13%'});
  h+=V.chip(84,1388,'Нэг нь эр, нөгөө нь эм',(t-te+0.2)/0.4,GOLD,40);
  return h;
},
s1(t,d,si){
  const t1=W(si,'азарганы'),tn=W(si,'зуун'),t2=W(si,'гүүний'),tm=W(si,'зуун',1),k1=clamp((t-t1+0.2)/1.8),k2=clamp((t-t2+0.2)/1.8);
  const side=(cx,col,a,b,n,k,tk)=>HAIR(cx,n,300,k,col)+TXT(cx,70,a,46,'#fff',O((t-tk+1.4)/0.4),800)+TXT(cx,420,Math.round(n*eo(k)),150,col,O(k*5),800)+TXT(cx,470,'хялгас · '+b,32,'#fff',O(k*3),500);
  let g=side(228,GOLD,'Эр утас','азарганых',130,k1,t1)+side(684,BLU,'Эм утас','гүүнийх',105,k2,t2)+`<path d="M456 40V460" stroke="rgba(255,255,255,.28)" stroke-width="3"/>`;
  let h=TITLE(t+0.25,84,320,[['Морины сүүлний хялгас','lt',58,'',0.05],['130 ба 105','bd',128,`color:${GOLD}`,(tm>0?tm:6)-0.3]]);
  h+=V.card(84,620,912,510,(t+0.1)/0.5,SVG(912,510,g),44,'overflow:hidden')+POP((t-tn)/0.3)+POP((t-tm)/0.3);
  h+=V.chip(84,1388,'Уламжлалт тоо, урлаач бүрд өөр байж болно',(t-tm-0.8)/0.4,GOLD,32);
  return h;
},
s2(t,d,si){
  const ty=W(si,'янцгаах'),tt=W(si,'төвөргөх');
  let h=TITLE(t+0.25,84,320,[['Нумны хялгас ч','lt',62,'',0.05],['морины сүүл','bd',116,`color:${GOLD}`,0.3]]);
  h+=PIC(610,520,(t+0.1)/0.5,'head.jpg','Морин хуурын толгой, 2024 · MN5 · CC0 · Wikimedia Commons',{pos:'50% 26%'});
  h+=V.chip(84,1388,'Морь шиг янцгаадаг',(t-ty+0.2)/0.4,GOLD,38)+POP((t-tt)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Морин хуур яагаад','морины толгойтой вэ?','Бүтэн бичлэг YouTube-д']);},
});
['hook','s1','s2'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.09;});
