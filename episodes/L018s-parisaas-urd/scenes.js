// Улаанбаатар Парисаас урд байдаг — teaser for L018 (one fact, then YouTube)
const EP='L018s-parisaas-urd';
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',ICE='#A9DCFF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const SVG=(w,h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
// photo card: slow zoom over the whole short, credit always on the picture
const PIC=(y,h,k,src,credit,o={})=>{const z=o.still?1:(1.02+.06*clamp(GT/26)).toFixed(4);
  return `<div class="a" style="left:${o.x??84}px;top:${y}px;width:${o.w??912}px;height:${h}px;border-radius:36px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.22);${ap(k,24)}"><img src="../episodes/${EP}/${src}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos||'50% 50%'};transform:scale(${z})"><div class="a" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent)"></div><div class="lt" style="position:absolute;left:26px;right:20px;bottom:15px;font-size:${o.cfs||20}px;opacity:.95;white-space:nowrap;${NT}">${credit}</div></div>`;};

// latitude board: 50.2° at the top … 46.8° at the bottom
const YL=l=>40+(50.2-l)*(400/3.4);
const BOARD=(k,kp,ku,kd)=>{let g='';[50,49,48,47].forEach((l,i)=>{const y=YL(l);g+=`<path d="M110 ${y.toFixed(1)}H882" stroke="rgba(255,255,255,.22)" stroke-width="2.5" stroke-dasharray="3 12" opacity="${O((k-i*.12)/.5)}"/>`+TXT(62,y+11,l+'°',30,'rgba(255,255,255,.65)',O((k-i*.12)/.5),600);});
  const yp=YL(48.86),yu=YL(47.92);
  g+=`<path d="M250 ${yp.toFixed(1)}H${(250+430*clamp(ku)).toFixed(1)}" stroke="${BLU}" stroke-width="4" stroke-dasharray="10 12" opacity="${(.8*eo(ku*3)).toFixed(3)}"/>`;
  g+=`<g opacity="${O(kp)}"><circle cx="250" cy="${yp.toFixed(1)}" r="17" fill="${BLU}" stroke="#fff" stroke-width="4"/>${TXT(250,yp-38,'Парис',46,'#fff',1,800)}${TXT(250,yp+58,'48,9°',36,BLU,1,700)}</g>`;
  g+=`<g opacity="${O(ku)}"><circle cx="680" cy="${yu.toFixed(1)}" r="17" fill="${GOLD}" stroke="#fff" stroke-width="4"/>${TXT(680,yu+66,'Улаанбаатар',46,'#fff',1,800)}${TXT(680,yu+110,'47,9°',36,GOLD,1,700)}</g>`;
  g+=`<g opacity="${O(kd)}"><path d="M680 ${(yp+6).toFixed(1)}V${(yu-26).toFixed(1)}M664 ${(yu-44).toFixed(1)}L680 ${(yu-26).toFixed(1)}L696 ${(yu-44).toFixed(1)}" stroke="${GOLD}" stroke-width="6"/>${TXT(716,(yp+yu)/2+6,'≈100 км',44,GOLD,1,800,'start')}</g>`;
  return g;};
const COL=(x,w,col,name,val,k,fall)=>`<g><rect x="${x}" y="0" width="${w}" height="520" fill="${col}" opacity=".10" stroke="none"/>${fall}${TXT(x+w/2,92,name,44,'#fff',O(k),700)}${val}</g>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,300,[['Улаанбаатар','lt',66,'',0.05],['Парисаас урд','bd',106,`color:${GOLD}`,0.2],['байдаг','bd',100,'',0.35]]);
  h+=V.card(84,730,912,480,(t+0.6)/0.5,SVG(912,480,BOARD((t+0.6)/0.6,(t-0.1)/0.4,(t-0.7)/0.7,(t-1.5)/0.4)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Газрын зургаар шалгаад үз',(t-1.9)/0.4,GOLD,40);
  return h;
},
s1(t,d,si){
  const tz=W(si,'зуу'),tu=W(si,'улаанбаатар');
  let h=TITLE(t+0.25,84,320,[['Өргөрөгөөр нь харвал','lt',60,'',0.05],['≈100 км урд','bd',124,`color:${GOLD}`,(tz>0?tz:3)-0.3]]);
  h+=V.card(84,630,912,480,(t+0.1)/0.5,SVG(912,480,BOARD(2,2,2,(t-tz+0.4)/0.4)),44,'overflow:hidden')+POP((t-tz+0.1)/0.3);
  h+=V.chip(84,1388,'Нэг градус ≈ 111 км',(t-tz-0.5)/0.4,BLU,40);
  return h;
},
s2(t,d,si){
  const tp=W(si,'дулаан'),tu=W(si,'хасах'),tz=W(si,'зөрүү');
  let rain='',snow='';for(let i=0;i<26;i++){const x=20+rnd(i*7+1)*410,y=((rnd(i*3+2)*560+t*420)%560)-20;rain+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l-6 26" stroke="${BLU}" stroke-width="3" opacity=".40"/>`;}
  for(let i=0;i<44;i++){const y=((rnd(i*5+3)*560+t*(40+rnd(i)*50))%560)-20,x=482+rnd(i*9+4)*410+14*Math.sin(t*1.2+i);snow+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2.5+rnd(i*11)*4).toFixed(1)}" fill="#fff" stroke="none" opacity=".75"/>`;}
  const vp=Math.round(5*eo((t-tp+0.3)/0.6)),vu=Math.round(20*eo((t-tu+0.2)/0.9));
  const g=COL(0,456,BLU,'Парис',TXT(228,300,'+'+vp+'°',150,BLU,O((t-tp+0.3)/0.4),800)+TXT(228,380,'бороо',36,'#fff',O((t-tp)/0.4),500),(t-0.1)/0.4,rain)
    +COL(456,456,'#fff','Улаанбаатар',TXT(684,300,'−'+vu+'°',150,'#fff',O((t-tu+0.2)/0.4),800)+TXT(684,380,'орчим',36,'#fff',O((t-tu-0.3)/0.4),500),(t-0.3)/0.4,snow)
    +`<path d="M456 40V480" stroke="rgba(255,255,255,.35)" stroke-width="3"/>`;
  let h=TITLE(t+0.25,84,320,[['Нэгдүгээр сарын дундаж','lt',58,'',0.05],['25° зөрүү','bd',128,`color:${GOLD}`,(tz>0?tz:5)-0.3]]);
  h+=V.card(84,620,912,520,(t+0.1)/0.5,`<img src="../episodes/${EP}/winter.jpg" style="position:absolute;left:456px;top:0;width:456px;height:520px;object-fit:cover;object-position:62% 50%;opacity:.62"><div style="position:absolute;left:456px;top:0;width:456px;height:520px;background:linear-gradient(180deg,rgba(8,14,26,.35),rgba(8,14,26,.62))"></div>`+SVG(912,520,g)+`<div class="lt" style="position:absolute;right:26px;bottom:14px;font-size:18px;opacity:.85;${NT}">Монголын өвөл · Alex Ang · CC BY-SA 3.0</div>`,44,'overflow:hidden');
  h+=V.chip(84,1388,'Бараг ижил өргөрөг, өөр өвөл',(t-tz-0.3)/0.4,GOLD,40)+POP((t-tz)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Улаанбаатар яагаад','хамгийн хүйтэн нийслэл вэ?','Бүтэн бичлэг YouTube-д']);},
});
['hook','s1','s2'].forEach(k=>{scenes[k].mood='#4FB6FF';scenes[k].moodOp=.10;});
