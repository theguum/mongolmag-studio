// Гарагийн нэрс — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const ROWS=(items,t,y0=40,dh=112,fs=50)=>items.map(([a,b,at,col],i)=>`<div style="position:absolute;left:60px;right:60px;top:${y0+i*dh}px;height:${dh-16}px;display:flex;align-items:center;justify-content:space-between;border-bottom:${i<items.length-1?'2px solid rgba(255,255,255,.15)':'none'};opacity:${O((t-at)/0.4)}"><span class="lt" style="font-size:${fs*.85}px">${a}</span><span class="bd" style="font-size:${fs}px;color:${col||GOLD}">${b}</span></div>`).join('');

const ORB=(cx,cy,r,col,op=1)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" stroke="none" opacity="${op}" style="filter:drop-shadow(0 0 16px ${col})"/>`;
const SEVEN=(t,at=0)=>[['#FFD23F',46],['#E8E8F0',34],['#B9B9C6',20],['#FFE9A8',28],['#FF6B4A',24],['#E3B27A',44],['#D8C48A',38]].map(([c,r],i)=>ORB(96+i*120,170,r,c,O((t-at-i*0.2)/0.3))).join('');
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Өдрүүдийн нэр бол','lt',60,'',0.05],['Эрхсийн нэр','bd',116,`color:${GOLD}`,0.2]]);
  h+=V.card(84,700,912,340,(t+0.6)/0.5,SVG(340,SEVEN(t,0.8)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Даваа, Мягмар, Лхагва…',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const a=[W(si,'даваа'),W(si,'мягмар'),W(si,'лхагва'),W(si,'пүрэв')];
  let h=TITLE(t+0.25,84,330,[['Өдөр бүр','lt',60,'',0.05],['Нэг эрхэс','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,ROWS([['Даваа','Сар',a[0]],['Мягмар','Ангараг',a[1]],['Лхагва','Буд',a[2]],['Пүрэв','Бархасбадь',a[3]]],t),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хадгалаад аваарай',(t-a[3])/0.4,GOLD,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
s2(t,d,si){
  const a=[W(si,'баасан'),W(si,'бямба'),W(si,'ням')],tt=W(si,'төвд');
  let h=TITLE(t+0.25,84,330,[['Үлдсэн гурав','lt',60,'',0.05],['Сугар, Санчир, нар','bd',84,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,390,(t+0.1)/0.5,ROWS([['Баасан','Сугар',a[0]],['Бямба','Санчир',a[1]],['Ням','Нар',a[2]]],t),44,'overflow:hidden');
  h+=V.chip(84,1388,'Төвд хэлнээс орж ирсэн үгс',(t-tt)/0.4,GOLD,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
s3(t,d,si){
  const td=W(si,'долоон'),tx=W(si,'долоо');
  let c=SVG(300,SEVEN(t,td-0.3))+BIG('7 эрхэс = 7 өдөр',290,84,GOLD,O((t-tx)/0.4));
  let h=TITLE(t+0.25,84,330,[['Нүдээр харагддаг','lt',60,'',0.05],['7 эрхэс','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Долоо хоног 7 өдөртэй болсны учир',(t-tx)/0.4,GOLD,40)+POP((t-tx)/0.3);
  return h;
},
s4(t,d,si){
  const a=[W(si,'санди'),W(si,'манди')],to=W(si,'олон');
  let c=ROWS([['<span style="text-transform:none">Sunday</span>','Нарны өдөр',a[0]],['<span style="text-transform:none">Monday</span>','Сарны өдөр',a[1]],['<span style="text-transform:none">Saturday</span>','Санчирын өдөр',a[1]+1.2]],t);
  let h=TITLE(t+0.25,84,330,[['Англи хэлэнд ч','lt',60,'',0.05],['Мөн адил','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,390,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Олон хэл нэг дарааллыг дагадаг',(t-to)/0.4,GOLD,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#4FB6FF';scenes[k].moodOp=.1;});
