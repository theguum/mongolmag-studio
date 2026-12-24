// «Хубилай хаан Зул сарын баярыг тэмдэглэдэг байсан» — design v4 + real paintings, light snow
const GOLD='#FFD23F',INK='#F4F4F6';
const IMG='../episodes/040-zul-sar/img/';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const NT='text-transform:none;';
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
// snow: pure function of GT
const FL=[...Array(66)].map((_,i)=>({x:rnd(i*5+2)*1080,y:rnd(i*7+3)*1700,r:2+Math.pow(rnd(i*11+1),2)*6.4,v:44+rnd(i*13)*74,sw:10+rnd(i*17)*28,p:rnd(i*19)*6.283,a:.28+rnd(i*23)*.5}));
const SNOW=()=>`<svg class="a" style="left:0;top:0" width="1080" height="1700" viewBox="0 0 1080 1700">${FL.map(f=>{const y=(f.y+f.v*GT)%1700,x=f.x+f.sw*Math.sin(GT*.7+f.p),a=f.a*Math.min(1,(1700-y)/300)*Math.min(1,y/320);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${f.r.toFixed(1)}" fill="#fff" opacity="${a.toFixed(3)}"/>`}).join('')}</svg>`;
// framed painting with a slow push-in
const PIC=(src,x,y,w,h,k,o={})=>{const z=lerp(o.z0||1.02,o.z1||1.1,clamp((o.t||0)/(o.d||6)));
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${o.r??40}px;overflow:hidden;box-shadow:0 34px 90px rgba(0,0,0,.65);${ap(k,34)}"><img src="${IMG+src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${o.at||'50% 50%'};transform:scale(${z.toFixed(4)});transform-origin:${o.o||'50% 40%'};${o.css||''}"><div class="a" style="inset:0;border-radius:${o.r??40}px;box-shadow:inset 0 0 0 2.5px rgba(255,210,63,.5),inset 0 -110px 90px -40px rgba(0,0,0,.6)"></div></div>`};
// Khubilai's portrait (Yuan court album, 1294), cut out, fading into the dark at the bottom
const KHAN=(x,y,w,s,k,soft)=>{const hh=Math.round(w*1127/1280),m=(soft?'linear-gradient(180deg,#000 54%,transparent 86%)':'linear-gradient(180deg,#000 56%,transparent 87%)')+(soft?',linear-gradient(90deg,transparent 1%,#000 20%,#000 80%,transparent 99%)':'');return `<div class="a" style="left:${x.toFixed(1)}px;top:${y}px;width:${w}px;height:${hh}px;-webkit-mask-image:${m};mask-image:${m};-webkit-mask-composite:source-in;mask-composite:intersect;transform:scale(${s.toFixed(4)});transform-origin:50% 40%;opacity:${O(k)}"><img src="${IMG}khubilai-cut.webp" style="position:absolute;left:0;top:0;width:100%;height:100%"></div>`};
const CR=(tx,y,k=1)=>`<div class="lt" style="position:absolute;left:84px;right:84px;top:${y}px;text-align:center;font-size:22px;opacity:${(0.74*eo(k)).toFixed(3)};${NT}">${tx}</div>`;

// the four signs, drawn in a 100×100 box centred on 0,0
const SIGN={
  cross:c=>`<path d="M0 -40V40M-25 -14H25" stroke="${c}" stroke-width="11"/>`,
  moon:c=>`<path d="M14 -36A38 38 0 1 0 14 36A30 30 0 1 1 14 -36Z" fill="${c}"/><path d="M24 -15l4.4 9.6 10.4 1-7.8 7 2.3 10.3L24 7.5l-9.3 5.4L17 2.6l-7.8-7 10.4-1Z" fill="${c}"/>`,
  david:c=>`<path d="M0 -40L34.6 20H-34.6ZM0 40L-34.6 -20H34.6Z" stroke="${c}" stroke-width="7" stroke-linejoin="miter"/>`,
  wheel:c=>`<circle r="36" stroke="${c}" stroke-width="7"/><circle r="9" fill="${c}"/>${[0,45,90,135].map(a=>`<path d="M0 -36V36" stroke="${c}" stroke-width="5" transform="rotate(${a})"/>`).join('')}`,
};
const SMOKE=(x,y,op)=>[0,1,2].map(i=>{const p=GT*1.5+i*2.1,dx=(i-1)*20;let d=`M${x+dx} ${y}`;for(let s=1;s<=7;s++){d+=` L${(x+dx+Math.sin(p+s*.75)*(3+s*1.9)).toFixed(1)} ${(y-s*17).toFixed(1)}`}
  return `<path d="${d}" stroke="#fff" stroke-width="${7-i}" opacity="${(op*(.30-.05*i)).toFixed(3)}" style="filter:blur(3px)"/>`}).join('');
const COL=(cx,k,on,icon,tx)=>`<g opacity="${O(k)}"><circle cx="${cx}" cy="185" r="112" fill="rgba(255,210,63,${(0.05+0.11*on).toFixed(3)})" stroke="${GOLD}" stroke-opacity="${(0.28+0.72*on).toFixed(3)}" stroke-width="4"/>${icon}${TXT(cx,362,tx[0],38,'#fff',1,700)}${TXT(cx,408,tx[1],38,GOLD,1,700)}</g>`;

Object.assign(scenes,{
hook(t,d,si){
  const tm=W(si,'Марко'),s=1+0.05*clamp(t/d);
  let h=V.tint('#FFB72E',.17,'50% 52%');
  h+=`<div class="a" style="left:90px;top:640px;width:900px;height:900px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,196,64,.42),rgba(255,150,40,.14) 58%,transparent);opacity:${O((t+0.6)/0.6)}"></div>`;
  h+=SNOW()+KHAN(-80-70*eo((t-tm+0.2)/0.7),676,1240,s,(t+0.7)/0.6);
  h+=TITLE(t+0.45,84,322,[['Хубилай хаан','bd',110,`color:${GOLD}`,0.05],['Зул сарыг','bd',112,'',0.2],['тэмдэглэдэг байсан','bd',72,'',0.35]]);
  h+=PIC('polo.jpg',736,1108,260,346,(t-tm+0.15)/0.45,{at:'50% 6%',t:t-tm,d:3,z1:1.06,o:'50% 20%',r:30});
  h+=V.chip(84,1388,'Марко Поло бичжээ',(t-tm+0.05)/0.4,GOLD,40);
  return h;
},
s1(t,d,si){
  const tc=W(si,'христийн'),tb=W(si,'ариун'),cap=(x,w,tx,k)=>`<div class="lt" style="position:absolute;left:${x}px;width:${w}px;top:1092px;text-align:center;white-space:nowrap;font-size:22px;opacity:${(0.8*eo(k)).toFixed(3)};${NT}">${tx}</div>`;
  let h=PIC('khan-tent.jpg',84,560,560,520,(t+0.1)/0.5,{t,d,at:'34% 50%',z0:1.0,z1:1.09,o:'50% 55%'});
  h+=PIC('cross-stone.jpg',664,560,332,520,(t-tc+0.55)/0.5,{t:t-tc,d:d-tc,at:'50% 34%',z0:1.0,z1:1.07,o:'50% 40%'});
  h+=SNOW()+TITLE(t+0.25,84,322,[['Баярын өдөр','lt',62,'',0.05],['Хааны ордонд','bd',104,`color:${GOLD}`,0.2]]);
  h+=cap(84,560,'Хубилай хаан Поло нарыг угтав · 1410-аад оны зураг',(t-0.4)/0.5)+cap(664,332,'Юаний чулуу · 1314 он',(t-tc-0.1)/0.5);
  h+=V.chip(84,1388,'Дөрвөн Сайн мэдээний ном',(t-tb+0.05)/0.4,GOLD,40)+POP((t-tc+0.3)/0.3);
  return h;
},
s2(t,d,si){
  const a=W(si,'хүжээр'),b=W(si,'өөрөө'),c=W(si,'ноёддоо');
  const on=(x,y)=>eo((t-x+0.1)/0.35)*(1-.55*eo((t-y)/0.4));
  const o1=on(a,b),o2=on(b,c),o3=eo((t-c+0.1)/0.35);
  const censer=`${SMOKE(160,150,.4+.6*eo((t-a)/0.8))}<path d="M112 176H208C208 214 188 232 160 232S112 214 112 176Z" fill="${GOLD}" fill-opacity=".9"/><path d="M104 176H216M140 232L128 254M180 232L192 254" stroke="${GOLD}" stroke-width="9"/>`;
  const book=`<rect x="400" y="116" width="112" height="140" rx="12" fill="${GOLD}" fill-opacity=".92"/><path d="M414 116V256" stroke="rgba(0,0,0,.35)" stroke-width="5"/><g transform="translate(464 186) scale(.82)">${SIGN.cross('#4a1400')}</g>`;
  const man=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${GOLD}" fill-opacity="${o}"><path d="M-25 -30Q0 -66 25 -30Z"/><rect x="-32" y="-33" width="64" height="10" rx="5"/><circle cy="-8" r="20"/><path d="M-44 56C-44 26 -24 16 0 16S44 26 44 56Z"/></g>`;
  const men=man(704,176,.86,.55)+man(800,176,.86,.55)+man(752,200,1.08,.96);
  let g=COL(160,(t-a+0.35)/0.35,o1,censer,['Хүжээр','утав'])+COL(456,(t-b+0.35)/0.35,o2,book,['Хаан','үнсэв'])+COL(752,(t-c+0.35)/0.35,o3,men,['Ноёд ч','үнсэв'])
    +`<path d="M290 185H326M314 173L326 185L314 197" stroke="#fff" stroke-opacity="${(.7*eo((t-b+0.3)/0.3)).toFixed(3)}" stroke-width="6"/><path d="M586 185H622M610 173L622 185L610 197" stroke="#fff" stroke-opacity="${(.7*eo((t-c+0.3)/0.3)).toFixed(3)}" stroke-width="6"/>`;
  let h=TITLE(t+0.25,84,322,[['Ариун судрыг','lt',62,'',0.05],['Хаан үнсэв','bd',128,`color:${GOLD}`,0.2]]);
  h=SNOW()+h+V.card(84,610,912,470,(t+0.1)/0.5,SVG(470,g),44)+POP((t-a)/0.3)+POP((t-b)/0.3)+POP((t-c)/0.3);
  return h;
},
s3(t,d,si){
  const tn=W(si,'байгаагүй'),k=[-1,W(si,'Лалын'),W(si,'еврей'),W(si,'буддын')],s=['cross','moon','david','wheel'],n=['Христ','Лал','Еврей','Будда'];
  let g=s.map((q,i)=>{const cx=126+i*220,o=i?eo((t-k[i]+0.12)/0.35):1,pu=1+.07*Math.sin(Math.PI*clamp((t-k[i])/0.5))*(i?1:0);
    return `<g transform="translate(${cx} 180) scale(${pu.toFixed(4)})" opacity="${(.26+.74*o).toFixed(3)}"><circle r="92" fill="rgba(255,210,63,${(.03+.13*o).toFixed(3)})" stroke="${GOLD}" stroke-opacity="${(.3+.7*o).toFixed(3)}" stroke-width="4"/><g transform="scale(1.12)">${SIGN[q](o>.5?GOLD:'#cfcfd6')}</g></g>${TXT(cx,336,n[i],40,'#fff',(.35+.65*o).toFixed(3),700)}`}).join('');
  let h=TITLE(t+0.25,84,322,[['Бусад шашны баярыг ч','lt',62,'',0.05],['Адилхан','bd',156,`color:${GOLD}`,0.2]]);
  h=SNOW()+h+V.card(84,650,912,400,(t+0.1)/0.5,SVG(400,g),44);
  h+=V.chip(84,1388,'Өөрөө христийн шашинтан биш',(t-tn)/0.4,GOLD,40)+[1,2,3].map(i=>POP((t-k[i])/0.3)).join('');
  return h;
},
s4(t,d,si){
  const tb=W(si,'Би'),td=W(si,'дөрвүүлэнг'),tt=W(si,'туслаг'),q=['cross','moon','david','wheel'],xy=[[176,752],[904,752],[176,962],[904,962]];
  let h=TITLE(t+0.25,84,322,[['Хубилай хааны хариулт','lt',60,'',0.05],['«Дөрвүүлэнг нь','bd',95,`color:${GOLD}`,Math.max(0.2,tb-0.35)],['хүндэлдэг»','bd',95,`color:${GOLD}`,Math.max(0.35,tb-0.1)]]);
  h+=`<div class="a" style="left:230px;top:620px;width:620px;height:620px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,196,64,.40),rgba(255,150,40,.12) 60%,transparent)"></div>`;
  h+=SNOW()+KHAN(210,640,660,1+0.05*clamp(t/d),(t+0.1)/0.5,1);
  h+=q.map((s,i)=>{const o=eo((t-td+0.1-i*0.16)/0.35),pu=1+.035*Math.sin(GT*2.2+i*1.4);return `<svg class="a" style="left:${xy[i][0]-92}px;top:${xy[i][1]-92}px;opacity:${o.toFixed(3)};transform:scale(${(pu*lerp(.6,1,o)).toFixed(4)})" width="184" height="184" viewBox="-92 -92 184 184" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle r="82" fill="rgba(255,210,63,.13)" stroke="${GOLD}" stroke-width="4"/>${SIGN[s](GOLD)}</svg>`}).join('');
  h+=V.chip(84,1388,'«Хамгийн агуу нь надад туслаг»',(t-tt+0.5)/0.4,GOLD,40)+[0,1,2,3].map(i=>POP((t-td+0.1-i*0.16)/0.3)).join('');
  return h;
},
cta(t,d,si){return SNOW()+CTA(t,si,['Зул сарын','баярын мэнд!','МонголМааг']);},
});
['hook','s1','s2','s3','s4','cta'].forEach(k=>{scenes[k].mood='#FFC23F';scenes[k].moodOp=.10;});
