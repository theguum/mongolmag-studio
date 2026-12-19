// Соёмбын утга — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

// SOY: Монгол Улсын төрийн далбааны албан ёсны зургийн соёмбо (flag-icons mn.svg, MIT; эх зураг Wikimedia Flag_of_Mongolia.svg). hl = тодруулах хэсгүүд
let _sm=0;
const SOY=(cx,top,s,hl)=>{const c=p=>hl=='all'||hl.includes(p)?GOLD:'rgba(255,255,255,.26)';const k=s*0.99,id='sm'+(_sm++);
  const FIRE='M109.7 76.4a9 9 0 0 0-5.2 7.5c-.2 2.5.9 5.3 1 7.7 0 4.2-4.3 5.6-4.3 11.5 0 2 1.9 4.3 1.9 9.6-.4 2.8-2 3.5-3.7 3.7a3.6 3.6 0 0 1-3.6-3.7 4 4 0 0 1 1-2.5l.4-.3c.8-.9 2-1.2 2-3.4 0-1.1-.8-2.2-1.5-4.2s-.2-5.2 1.4-7.1c-2.6 1-4.1 3.4-5 5.6-.8 2.7 0 4.2-1.2 6.5-.7 1.4-1.5 2-2.3 3.2-1 1.4-2 4.4-2 5.9a18.2 18.2 0 0 0 36.3 0c0-1.5-1.1-4.5-2-5.9-.9-1.2-1.7-1.8-2.4-3.2-1.2-2.3-.4-3.8-1.3-6.5-.8-2.2-2.3-4.6-4.9-5.6 1.6 2 2 5.2 1.4 7.1-.7 2-1.4 3-1.4 4.2 0 2.2 1.1 2.5 2 3.4l.3.3a4 4 0 0 1 1 2.5 3.6 3.6 0 0 1-3.6 3.7c-2-.3-3.5-1.2-3.7-3.7 0-7 3-7.4 3-12.6 0-7.4-6.6-10.9-6.6-16.3 0-1.8.4-5 3-7.4Z';
  let g=`<defs><mask id="${id}a" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="480"><circle cx="106.7" cy="181.8" r="40" fill="#fff"/><circle cx="106.7" cy="163.6" r="43.6" fill="#000"/><circle cx="106.7" cy="170.9" r="29.1" fill="#fff"/></mask><mask id="${id}b" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="480"><circle cx="106.7" cy="316.4" r="36.4" fill="#fff"/><g fill="#000" transform="translate(-38.8 32.7)scale(.72727)"><circle cx="200" cy="363.5" r="10"/><circle cx="200" cy="416.5" r="10"/><path d="M200 334a29.5 29.5 0 0 1 0 59 23.5 23.5 0 0 0 0 47v6a29.5 29.5 0 0 1 0-59 23.5 23.5 0 0 0 0-47z"/></g></mask></defs>`;
  g+=`<g stroke="none" transform="translate(${(cx-106.7*k).toFixed(1)} ${(top-76.4*k).toFixed(1)}) scale(${k.toFixed(4)})">`;
  g+=`<path d="${FIRE}" fill="${c('fire')}"/>`;
  g+=`<rect x="60" y="135" width="94" height="90" fill="${c('sun')}" mask="url(#${id}a)"/>`;
  g+=`<path d="M70.3 229H143L106.7 250.8ZM70.3 381.7H143L106.7 403.5Z" fill="${c('tri')}"/>`;
  g+=`<path d="M70.3 258H143v14.6H70.3ZM70.3 359.9H143v14.6H70.3Z" fill="${c('rect')}"/>`;
  g+=`<rect x="68" y="278" width="78" height="77" fill="${c('fish')}" mask="url(#${id}b)"/>`;
  g+=`<path d="M26.7 229H63v174.5H26.7ZM150.3 229h36.4v174.5h-36.4Z" fill="${c('wall')}"/>`;
  return g+'</g>';};
const SIDE=(lines,t)=>lines.map(([tx,at,fs,col,w],i)=>TXT(640,130+i*78,tx,fs||44,col||'#fff',O((t-at)/0.4),w||600)).join('');
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Соёмбын хэсэг бүр','lt',60,'',0.05],['Өөр утгатай','bd',120,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.6)/0.5,SVG(500,SOY(456,25,1.38,'all')),44,'overflow:hidden');
  h+=V.chip(84,1388,'Төрийн далбаан дээрх тэмдэг',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tu=W(si,'өнгөрсөн'),to=W(si,'одоо'),ti=W(si,'ирээдүй');
  let g=SOY(230,25,1.38,['fire'])+SIDE([['Гал',0,70,GOLD,800],['өнгөрсөн',tu],['одоо',to],['ирээдүй',ti]],t);
  let h=TITLE(t+0.25,84,330,[['Дээд талын гал','lt',60,'',0.05],['Гурван дөл','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,SVG(500,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Гурван цагт мандан бадрах',(t-ti)/0.4,GOLD,40)+POP((t-tu)/0.3)+POP((t-to)/0.3)+POP((t-ti)/0.3);
  return h;
},
s2(t,d,si){
  const tm=W(si,'мөнх');
  let g=SOY(230,25,1.38,['sun'])+SIDE([['Нар, сар',0,70,GOLD,800],['мөнх тэнгэр шиг',tm],['үүрд орших',tm+0.6]],t);
  let h=TITLE(t+0.25,84,330,[['Доор нь','lt',60,'',0.05],['Нар, сар','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,SVG(500,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Үүрд оршихын бэлгэдэл',(t-tm)/0.4,GOLD,40)+POP((t-tm)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'дайснаа'),tx=W(si,'хэвтээ'),ts=W(si,'шударга');
  let g=SOY(230,25,1.38,t>tx?['rect']:['tri'])+(t>tx?SIDE([['Тэгш өнцөгт',0,60,GOLD,800],['шударга',ts],['тэгш байдал',ts+0.6]],t):SIDE([['Гурвалжин',0,60,GOLD,800],['жад, сумны үзүүр',0.8],['дайснаа дарна',td]],t));
  let h=TITLE(t+0.25,84,330,[['Доош харсан гурвалжин','lt',54,'',0.05],['Жадны үзүүр','bd',110,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,SVG(500,g),44,'overflow:hidden');
  h+=V.chip(84,1388,t>tx?'Тэгш өнцөгт: шударга, тэгш байдал':'Гурвалжин: дайснаа дарна',(t-td)/0.4,GOLD,40)+POP((t-td)/0.3)+POP((t-tx)/0.3);
  return h;
},
s4(t,d,si){
  const ts=W(si,'сонор'),tx=W(si,'хоёр',1),tn=W(si,'нөхөрлөл');
  let g=SOY(230,25,1.38,t>tx?['wall']:['fish'])+(t>tx?SIDE([['Хоёр багана',0,60,GOLD,800],['хэрэм',tx+0.6],['нөхөрлөл хэрмээс бат',tn,38]],t):SIDE([['Хоёр загас',0,60,GOLD,800],['нүдээ анидаггүй',0.8],['сонор сэрэмж',ts]],t));
  let h=TITLE(t+0.25,84,330,[['Голын хоёр загас','lt',58,'',0.05],['Сонор сэрэмж','bd',106,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,SVG(500,g),44,'overflow:hidden');
  h+=V.chip(84,1388,t>tx?'Багана: нөхөрлөл хэрмээс бат':'Загас: хэзээ ч нүдээ анидаггүй',(t-ts)/0.4,GOLD,40)+POP((t-ts)/0.3)+POP((t-tx)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
