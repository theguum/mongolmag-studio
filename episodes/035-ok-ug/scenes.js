// «OK» гэдэг үг онигооноос гарсан — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const PAPER=(inner)=>`<rect x="60" y="30" width="792" height="390" rx="14" fill="rgba(244,236,216,.10)" stroke="rgba(244,236,216,.55)" stroke-width="3"/>${inner}`;
const BAR=(x,y,w,op=.28)=>`<rect x="${x}" y="${y}" width="${w}" height="12" rx="6" fill="rgba(255,255,255,${op})" stroke="none"/>`;
const BUB=(x,y,w,tx,col,op)=>`<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="92" rx="46" fill="rgba(255,255,255,.07)" stroke="${col}" stroke-width="4"/>${TXT(x+w/2,y+63,tx,50,col,1,800)}</g>`;
Object.assign(scenes,{
hook(t,d,si){
  const to=W(si,'окэй'),pu=1+0.04*Math.sin(t*5);
  let h=TITLE(t+0.4,84,330,[['Дэлхийн хамгийн','lt',58,'',0.05],['Алдартай үг','bd',118,`color:${GOLD}`,0.2],['онигоо байсан','bd',88,'',0.35]]);
  h+=V.card(84,830,912,400,(t+0.6)/0.5,`<div class="bd" style="position:absolute;left:0;right:0;top:60px;text-align:center;font-size:280px;line-height:1;color:${GOLD};opacity:${(0.35+0.65*eo((t-to+0.3)/0.4)).toFixed(3)};transform:scale(${pu.toFixed(3)})">OK</div>`,44,'overflow:hidden');
  h+=V.chip(84,1388,'Хариулт нь 1839 онд',(t-to-0.6)/0.4,GOLD,40)+POP((t-to)/0.3);
  return h;
},
s1(t,d,si){
  const tb=W(si,'буруу'),tt=W(si,'товчилдог');
  let g=PAPER(TXT(456,92,'BOSTON · 1839.03.23',34,'rgba(244,236,216,.9)',1,700)+`<path d="M100 116H812" stroke="rgba(244,236,216,.5)" stroke-width="3"/>`
    +[0,1,2,3,4].map(i=>BAR(100,150+i*50,i==2?250:712-(i%2)*90)).join('')
    +`<g opacity="${O((t-tt)/0.35)}"><rect x="370" y="226" width="250" height="68" rx="12" fill="${GOLD}" stroke="none"/>${TXT(495,278,'o.k.',56,'#111',1,800)}</g>`+BAR(640,250,172));
  let h=TITLE(t+0.25,84,330,[['1839 он · Бостон','lt',60,'',0.05],['Сонины тоглоом','bd',90,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Зориуд буруу бичээд товчилно',(t-tb)/0.4,GOLD,40)+POP((t-tt)/0.3);
  return h;
},
s2(t,d,si){
  const tb=W(si,'буруу'),to=W(si,'Оу');
  let g=TXT(456,105,'all correct',76,'#fff',1,700)
    +`<g opacity="${O((t-tb)/0.4)}">`+TXT(456,150,'↓',40,'rgba(255,255,255,.5)',1,400)+`<text x="456" y="235" text-anchor="middle" font-size="76" font-weight="700" stroke="none" font-family="inherit"><tspan fill="${RED}">o</tspan><tspan fill="#fff">ll </tspan><tspan fill="${RED}">k</tspan><tspan fill="#fff">orrect</tspan></text></g>`
    +`<g opacity="${O((t-to)/0.35)}">`+TXT(456,282,'↓',40,'rgba(255,255,255,.5)',1,400)+TXT(456,420,'O.K.',150,GOLD,1,800)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['«Бүгд зөв» гэснийг','lt',58,'',0.05],['Буруу бичээд','bd',108,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Эхний хоёр үсэг: O ба K',(t-to)/0.4,GOLD,40)+POP((t-tb)/0.3)+POP((t-to)/0.3);
  return h;
},
s3(t,d,si){
  const th=W(si,'хоч'),tu=W(si,'уриа');
  let g=`<text x="456" y="150" text-anchor="middle" font-size="92" font-weight="800" stroke="none" font-family="inherit" opacity="${O((t-0.3)/0.4)}"><tspan fill="${GOLD}">O</tspan><tspan fill="#fff">ld </tspan><tspan fill="${GOLD}">K</tspan><tspan fill="#fff">inderhook</tspan></text>`
    +TXT(456,215,'Мартин Ван Бюрений хоч',36,'#fff',O((t-th)/0.4),400)
    +`<g opacity="${O((t-tu)/0.4)}"><rect x="276" y="270" width="360" height="130" rx="65" stroke="${GOLD}" stroke-width="6" fill="rgba(255,210,63,.10)"/>${TXT(456,362,'O.K.',88,GOLD,1,800)}</g>`;
  let h=TITLE(t+0.25,84,330,[['1840 он · сонгууль','lt',60,'',0.05],['Уриа болов','bd',124,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Улс даяар тархсан',(t-tu)/0.4,GOLD,40)+POP((t-th)/0.3)+POP((t-tu)/0.3);
  return h;
},
s4(t,d,si){
  const a=[0.2,0.6,1.0,1.4,1.8,2.2];
  const b=[[70,40,220,'OK',GOLD],[340,60,260,'Окей','#fff'],[650,30,200,'ok',GOLD],[110,190,250,'okay','#fff'],[420,210,210,'О.К.',GOLD],[670,180,180,'Ok!','#fff']];
  let g=b.map(([x,y,w,tx,col],i)=>BUB(x,y,w,tx,col,O((t-a[i])/0.3))).join('')+TXT(456,400,'1839 → өнөөдөр',44,'#fff',O((t-W(si,'үг'))/0.4),600);
  let h=TITLE(t+0.25,84,330,[['Нэг онигооноос','lt',60,'',0.05],['Бүх хэлэнд','bd',128,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Бараг бүх хэлэнд ойлгогдоно',(t-W(si,'ойлгогддог'))/0.4,GOLD,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ түүх','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
