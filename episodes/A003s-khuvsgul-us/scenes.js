// Монголын цэнгэг усны 70 хувь нэг нууранд — teaser for A003 (one fact, then YouTube)
const EP='A003s-khuvsgul-us';
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',ICE='#A9DCFF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const SVG=(w,h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
// photo card: slow zoom over the whole short, credit always on the picture
const PIC=(y,h,k,src,credit,o={})=>{const z=o.still?1:(1.02+.06*clamp(GT/26)).toFixed(4);
  return `<div class="a" style="left:${o.x??84}px;top:${y}px;width:${o.w??912}px;height:${h}px;border-radius:36px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.22);${ap(k,24)}"><img src="../episodes/${EP}/${src}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos||'50% 50%'};transform:scale(${z})"><div class="a" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent)"></div><div class="lt" style="position:absolute;left:26px;right:20px;bottom:15px;font-size:${o.cfs||20}px;opacity:.95;white-space:nowrap;${NT}">${credit}</div></div>`;};

// sketch map: lon 99.4–109.4, lat 48.85–53.9 → 912×560 (approximate outlines)
const X=lo=>20+(lo-99.4)*87.2,Y=la=>(53.75-la)*(87.2/.63*.80)+6;
const PTS=a=>a.map(([lo,la])=>[X(lo),Y(la)]);
const PATH=(p,close)=>p.map((q,i)=>`${i?'L':'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join('')+(close?'Z':'');
const KHU=PTS([[100.18,50.45],[100.30,50.62],[100.16,50.85],[100.22,51.15],[100.18,51.42],[100.45,51.58],[100.75,51.53],[100.72,51.25],[100.82,51.0],[100.60,50.75],[100.45,50.55]]);
const BAI=PTS([[103.68,51.70],[104.15,51.50],[105.0,51.58],[105.85,51.72],[106.25,52.20],[106.9,52.42],[107.6,52.62],[108.4,53.05],[108.9,53.50],[109.3,54.1],[109.4,54.6],[108.6,54.4],[107.9,53.75],[107.0,53.10],[106.2,52.65],[105.5,52.25],[104.85,51.88],[104.2,51.78]]);
const RIV=PTS([[100.18,50.45],[100.55,50.35],[100.95,50.45],[101.45,50.12],[101.95,49.95],[102.45,49.65],[102.9,49.58],[103.45,49.45],[104.1,49.62],[104.9,49.85],[105.5,49.98],[106.15,50.25],[106.35,50.65],[106.65,51.05],[107.1,51.45],[107.6,51.83],[107.1,51.98],[106.65,52.08],[106.3,52.22]]);
const LEN=(()=>{let s=[0];for(let i=1;i<RIV.length;i++)s.push(s[i-1]+Math.hypot(RIV[i][0]-RIV[i-1][0],RIV[i][1]-RIV[i-1][1]));return s;})();
const RAT=u=>{const L=LEN[LEN.length-1]*clamp(u);let i=1;while(i<LEN.length-1&&LEN[i]<L)i++;const f=(L-LEN[i-1])/(LEN[i]-LEN[i-1]);return [lerp(RIV[i-1][0],RIV[i][0],f),lerp(RIV[i-1][1],RIV[i][1],f),i];};
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,296,[['Монголын цэнгэг усны','lt',58,'',0.05],['≈70%','bd',190,`color:${BLU}`,0.2],['нэг нууранд','bd',98,'',0.35]]);
  h+=PIC(770,440,(t+0.6)/0.5,'blue.jpg','Хөвсгөл нуур · Yaan · CC BY-SA 3.0 · Wikimedia Commons',{pos:'60% 55%'});
  h+=V.chip(84,1388,'Аль нуур вэ?',(t-1.8)/0.4,BLU,40);
  return h;
},
s1(t,d,si){
  const tg=W(si,'гүн'),td=W(si,'дэлхийн');
  let h=TITLE(t+0.25,84,320,[['Хөвсгөл нуур','lt',62,'',0.05],['260+ м гүн','bd',120,`color:${BLU}`,(tg>0?tg:2)-0.2]]);
  h+=PIC(620,476,(t+0.1)/0.5,'iss.jpg','Хөвсгөл сансраас, 2024 · NASA · нийтийн өмч',{pos:'50% 50%'});
  h+=V.chip(84,1388,'Дэлхийн цэнгэг усны ≈0,4%',(t-td+0.2)/0.4,BLU,40);
  return h;
},
s2(t,d,si){
  const tb=W(si,'шулуунаар'),te=W(si,'эг'),tm=W(si,'мянга');
  const kS=clamp((t-tb+0.3)/0.9),u=eio(clamp((t-te+0.5)/3.2)),q=RAT(u);
  let r=PATH(RIV.slice(0,q[2]))+`L${q[0].toFixed(1)},${q[1].toFixed(1)}`;
  const a=[X(100.8),Y(51.5)],b=[X(103.7),Y(51.7)];
  let g=`<path d="${PATH(KHU,1)}" fill="${BLU}" fill-opacity=".85" stroke="#CFEAFF" stroke-width="2.5"/><path d="${PATH(BAI,1)}" fill="#2C7FC4" fill-opacity=".75" stroke="#CFEAFF" stroke-width="2.5"/>`
    +TXT(X(100.75)+10,Y(52.45),'Хөвсгөл',38,'#fff',O((t-0.2)/0.4),700)+TXT(X(106.1),Y(53.15),'Байгаль',38,'#fff',O((t-0.4)/0.4),700)
    +`<path d="M${a[0].toFixed(1)},${a[1].toFixed(1)}L${lerp(a[0],b[0],kS).toFixed(1)},${lerp(a[1],b[1],kS).toFixed(1)}" stroke="#fff" stroke-width="4" stroke-dasharray="4 13" opacity="${kS>0?.9:0}"/>`
    +TXT((a[0]+b[0])/2+14,(a[1]+b[1])/2-18,'≈200 км',36,'#fff',O((t-tb)/0.4),700)
    +(u>0?`<path d="${r}" stroke="${GOLD}" stroke-width="7" style="filter:drop-shadow(0 0 10px ${GOLD}99)"/><circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="12" fill="#fff" stroke="${GOLD}" stroke-width="5"/>`:'')
    +TXT(X(101.35),Y(49.62),'Эг',32,GOLD,O((t-te)/0.4),700)+TXT(X(105.2),Y(49.45),'Сэлэнгэ',32,GOLD,O((t-te-1.3)/0.4),700)
    +TXT(X(103.6),Y(50.45),'1000+ км',62,GOLD,O((t-tm+0.2)/0.4),800);
  let h=TITLE(t+0.25,84,320,[['Байгаль нуур хүртэл','lt',60,'',0.05],['1000+ км урсана','bd',94,`color:${GOLD}`,(tm>0?tm:6)-0.3]]);
  h+=V.card(84,580,912,556,(t+0.1)/0.5,SVG(912,556,g)+`<div class="lt" style="position:absolute;left:30px;bottom:16px;font-size:20px;opacity:.6;${NT}">бүдүүвч зураг</div>`,44,'overflow:hidden')+POP((t-tb)/0.3)+POP((t-tm)/0.3);
  h+=V.chip(84,1388,'Шулуунаар бол ердөө 200 км',(t-tm-0.6)/0.4,BLU,40);
  return h;
},
cta(t,d,si){return CTA(t,si,['Хөвсгөл аймгийг','5 минутад үзээрэй','Бүтэн бичлэг YouTube-д']);},
});
['hook','s1','s2'].forEach(k=>{scenes[k].mood='#4FB6FF';scenes[k].moodOp=.12;});
