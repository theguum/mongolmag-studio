// Улаанбаатар нэгэн цагт Өвөр Монголд байсан — teaser for L029 (one fact, then YouTube)
const EP='L029s-uvur-mongold';
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',ICE='#A9DCFF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const SVG=(w,h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
// photo card: slow zoom over the whole short, credit always on the picture
const PIC=(y,h,k,src,credit,o={})=>{const z=o.still?1:(1.02+.06*clamp(GT/26)).toFixed(4);
  return `<div class="a" style="left:${o.x??84}px;top:${y}px;width:${o.w??912}px;height:${h}px;border-radius:36px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.22);${ap(k,24)}"><img src="../episodes/${EP}/${src}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos||'50% 50%'};transform:scale(${z})"><div class="a" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent)"></div><div class="lt" style="position:absolute;left:26px;right:20px;bottom:15px;font-size:${o.cfs||20}px;opacity:.95;white-space:nowrap;${NT}">${credit}</div></div>`;};

const GER=(x,y,s,col=INK,op=1)=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s})" opacity="${op}"><path d="M-34 2L-26 -18L-7 -30H7L26 -18L34 2V28H-34Z" fill="${col}" stroke="rgba(0,0,0,.35)" stroke-width="2"/><path d="M-34 2H34" stroke="rgba(0,0,0,.28)" stroke-width="3"/><rect x="-8" y="6" width="16" height="22" fill="#C0392B" stroke="none"/></g>`;
// 23 stops on a wandering line; the last one is today's place
const CTRL=[[60,360],[170,250],[90,120],[260,70],[330,210],[250,350],[430,390],[520,250],[430,110],[600,60],[690,190],[610,330],[770,300]];
const CR=(p0,p1,p2,p3,u)=>[0,1].map(i=>.5*((2*p1[i])+(-p0[i]+p2[i])*u+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*u*u+(-p0[i]+3*p1[i]-3*p2[i]+p3[i])*u*u*u));
const AT=u=>{const n=CTRL.length-1,s=Math.min(n-1e-6,u*n),i=Math.floor(s),g=j=>CTRL[Math.max(0,Math.min(n,j))];return CR(g(i-1),g(i),g(i+1),g(i+2),s-i);};
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,300,[['Улаанбаатар нэгэн цагт','lt',58,'',0.05],['Өвөр Монголд','bd',104,`color:${GOLD}`,0.2],['байсан','bd',96,'',0.35]]);
  h+=PIC(720,480,(t+0.6)/0.5,'urga.jpg','Их Хүрээ · Жүгдэрийн зураг, 1913 · нийтийн өмч',{pos:'46% 50%'});
  h+=V.chip(84,1388,'1688 онд юу болсон бэ?',(t-2.6)/0.4,GOLD,40);
  return h;
},
s1(t,d,si){
  const ty=W(si,'мянга'),ta=W(si,'ачаад'),tb=W(si,'бүхэл');
  let h=TITLE(t+0.25,84,320,[['1688 он · дайн ирлээ','lt',58,'',ty>0?ty-0.2:0.05],['Бүхэл хот нүүв','bd',98,`color:${GOLD}`,(tb>0?tb:1)-0.3]]);
  h+=PIC(556,560,(t+0.1)/0.5,'camels.jpg','Тэмээгээр нүүж буй айл, 2019 · DAriunbolor · CC BY-SA 4.0 · Wikimedia Commons',{still:1,cfs:19,x:120,w:840});
  h+=V.chip(84,1388,'Бүгд гэр — ачаад л явна',(t-ta+0.2)/0.4,GOLD,40);
  return h;
},
s2(t,d,si){
  const td=W(si,'дахин'),th=W(si,'хорь'),to=W(si,'одоогийн'),ts=W(si,'суурьшсан');
  const u=.92*eio(clamp((t-td+0.4)/(to-td+0.2)))+.08*eio(clamp((t-to)/1.4)),N=23;
  let p='';for(let i=0;i<=180*u;i++){const q=AT(i/180);p+=`${i?'L':'M'}${q[0].toFixed(1)},${(q[1]+30).toFixed(1)}`;}
  let g=`<path d="${p||'M60,390'}" stroke="rgba(255,210,63,.55)" stroke-width="5" stroke-dasharray="4 14"/>`;
  for(let i=0;i<N;i++){const v=i/(N-1),q=AT(v),on=clamp((u-v)*26+.6);g+=`<circle cx="${q[0].toFixed(1)}" cy="${(q[1]+30).toFixed(1)}" r="${(6+3*on).toFixed(1)}" fill="${on>.5?GOLD:'rgba(255,255,255,.20)'}" stroke="none"/>`;}
  const q=AT(u),e=eo((t-ts+0.3)/0.5);
  g+=`<circle cx="${CTRL[12][0]}" cy="${CTRL[12][1]+30}" r="${(34+26*e).toFixed(1)}" stroke="${GREEN}" stroke-width="5" opacity="${(e*.9).toFixed(3)}"/>`;
  g+=GER(q[0],q[1]+12-7*Math.abs(Math.sin(t*5))*(1-e),1.35);
  g+=`<g opacity="${O((t-to-0.2)/0.4)}">${TXT(770,446,'1778',46,GREEN,1,800)}${TXT(770,486,'Улаанбаатар',30,'#fff',1,600)}</g>`;
  let h=TITLE(t+0.25,84,320,[['Буцаж ирээд, дахин дахин','lt',56,'',0.05],['20 гаруй удаа','bd',104,`color:${GOLD}`,(th>0?th:2)-0.3]]);
  h+=V.card(84,610,912,520,(t+0.1)/0.5,SVG(912,520,g)+`<div class="lt" style="position:absolute;left:34px;bottom:20px;font-size:21px;opacity:.6;${NT}">бүдүүвч зураг</div>`,44,'overflow:hidden');
  h+=V.chip(84,1388,'Одоогийн газраа 1778 оноос',(t-to)/0.4,GREEN,40)+POP((t-ts)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Улаанбаатар яагаад','20 гаруй удаа нүүсэн бэ?','Бүтэн бичлэг YouTube-д']);},
});
['hook','s1','s2'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.09;});
