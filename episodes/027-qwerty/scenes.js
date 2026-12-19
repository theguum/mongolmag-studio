// Гарын үсгийн дараалал — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const ROWS=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
const KB=(y0,hl='',op=1,dim=.35)=>{let s='';ROWS.forEach((r,ri)=>{const n=r.length,w=74,g=10,x0=456-(n*(w+g)-g)/2;[...r].forEach((ch,i)=>{const on=hl.includes(ch),x=x0+i*(w+g),y=y0+ri*(w+g);s+=`<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="12" stroke="${on?GOLD:'rgba(255,255,255,'+dim+')'}" stroke-width="${on?5:3}" fill="${on?'rgba(255,210,63,.18)':'rgba(255,255,255,.04)'}"/>`+TXT(x+w/2,y+w/2+13,ch,36,on?GOLD:'#fff',on?1:dim+.25,700);});});return `<g opacity="${op}">${s}</g>`;};
const WORD=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;letter-spacing:.04em;color:${col};opacity:${op}">${tx}</div>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Гарын үсгүүд яагаад','lt',58,'',0.05],['Эмх замбараагүй','bd',92,`color:${GOLD}`,0.2],['байдаг вэ?','bd',84,'',0.35]]);
  h+=V.card(84,790,912,330,(t+0.6)/0.5,SVG(330,KB(40,'QWERTY')),44,'overflow:hidden');
  h+=V.chip(84,1388,'A, B, C дарааллаар биш',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tg=W(si,'гацдаг'),k=Math.max(0,Math.min(1,(t-tg+0.6)/0.6)),a=28*k;
  let g=`<path d="M456 400L${(456-200*Math.sin((40-a)*Math.PI/180)).toFixed(1)} ${(400-300*Math.cos((40-a)*Math.PI/180)).toFixed(1)}" stroke="#fff" stroke-width="12"/><path d="M456 400L${(456+200*Math.sin((40-a)*Math.PI/180)).toFixed(1)} ${(400-300*Math.cos((40-a)*Math.PI/180)).toFixed(1)}" stroke="#fff" stroke-width="12"/><circle cx="456" cy="400" r="16" fill="#fff" stroke="none"/>`;
  g+=`<circle cx="456" cy="150" r="${(30+20*k).toFixed(0)}" stroke="${RED}" stroke-width="8" opacity="${O((t-tg)/0.3)}"/>`+TXT(456,60,'гацлаа',44,RED,O((t-tg)/0.3),800);
  let h=TITLE(t+0.25,84,330,[['Бичгийн машин','lt',60,'',0.05],['150 жилийн өмнө','bd',92,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хурдан бичихэд хөшүүрэг гацдаг',(t-tg)/0.4,RED,40)+POP((t-tg)/0.3);
  return h;
},
s2(t,d,si){
  const tx=W(si,'холдуулж');
  let g=KB(40,t>tx?'TH':'','1');
  let h=TITLE(t+0.25,84,330,[['Ойр дараалдаг үсгүүдийг','lt',52,'',0.05],['Холдуулсан','bd',120,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,330,(t+0.1)/0.5,SVG(330,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Зохион бүтээгч Шоулз, 1873 он',(t-tx)/0.4,GOLD,40)+POP((t-tx)/0.3);
  return h;
},
s3(t,d,si){
  const tx=W(si,'гэхдээ'),tu=W(si,'хэвээрээ');
  let c=LBL('Өнөөдөр')+BIG('Хөшүүрэг байхгүй',110,76,'#fff')+BIG('Гар хэвээрээ',230,96,GOLD,O((t-tx)/0.4))+SUB('Хүмүүс дассан болохоор',360,38,O((t-tx-0.4)/0.4));
  let h=TITLE(t+0.25,84,330,[['Шалтгаан нь алга болсон','lt',52,'',0.05],['Зуршил үлдсэн','bd',100,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'150 жил өөрчлөгдөөгүй',(t-tu)/0.4,GOLD,40)+POP((t-tx)/0.3);
  return h;
},
s4(t,d,si){
  const td=W(si,'дээд'),w='TYPEWRITER',n=Math.max(0,Math.min(10,Math.floor((t-td+0.8)/0.18)));
  let c=SVG(300,KB(30,t>td-0.8?'TYPEWRI':''))+WORD(w.slice(0,n)+`<span style="opacity:.2">${w.slice(n)}</span>`,310,92,GOLD);
  let h=TITLE(t+0.25,84,330,[['Нэг нууц бий','lt',60,'',0.05],['Дээд эгнээ','bd',124,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Typewriter = бичгийн машин',(t-td)/0.4,GOLD,40)+POP((t-td)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
