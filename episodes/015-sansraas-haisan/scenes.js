// №015 Чингис хааны булшийг сансраас хайсан нь — design v3
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF',ORG='#FF8A3D';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const MARK=(x,y,s,ok,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${s*.6}px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 34px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${e.toFixed(3)};transform:scale(${lerp(1.6,1,e).toFixed(3)})">${ok?'✓':'✕'}</div>`;};
const NAME=(tx,x,y,fs=44,col='#fff')=>`<div class="bd" style="position:absolute;left:${x}px;top:${y}px;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col}">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const TILES=(k,hot)=>{let s='';for(let i=0;i<40;i++){const x=56+(i%8)*100,y=110+Math.floor(i/8)*70,on=i<40*k,h=hot&&[5,13,22,30,36].includes(i);s+=`<div style="position:absolute;left:${x}px;top:${y}px;width:90px;height:60px;border-radius:10px;background:${h?GOLD:'rgba(120,170,255,.28)'};${h?`box-shadow:0 0 22px ${GOLD}`:''};opacity:${on?1:.12}"></div>`}return s};

Object.assign(scenes,{
hook(t,d,si){
  const ta=W(si,'арван'),tg=W(si,'гэрээсээ');
  let h=TITLE(t+0.4,84,330,[['Чингис хааны булшийг','lt',52,'',0.05],['10 000 хүн','bd',124,`color:${GOLD}`,0.2],['гэрээсээ хайсан','bd',76,'',0.35]]);
  let c=EMO('🛰️',190,90,120)+EMO('💻',190,360,120)+EMO('🔎',190,630,120);
  h+=V.card(84,760,912,400,(t+0.6)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🏠 Гэрээсээ гаралгүй',(t-tg)/0.4,BLU,40)+POP((t-ta)/0.3);
  return h;
},
s1(t,d,si){
  const tn=W(si,'наян'),ti=W(si,'интернэтэд');
  const k=eo((t-tn+0.3)/1.2);
  let h=TITLE(t+0.25,84,330,[['2010 он · Альберт Лин','lt',50,'',0.05],[Math.round(84000*k).toLocaleString('en-US').replace(',',' ')+' зураг','bd',104,`color:${BLU}`,0.2]]);
  let c=LBL('Хиймэл дагуулын зураг')+TILES(k,false);
  h+=V.card(84,620,912,500,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🌐 Интернэтэд нээлттэй тавьсан',(t-ti)/0.4,GREEN,40)+POP((t-tn)/0.3);
  return h;
},
s2(t,d,si){
  const tx=W(si,'хоёр'),ts=W(si,'сэжигтэй');
  const k=eo((t-tx+0.3)/1.0);
  let h=TITLE(t+0.25,84,330,[['Сайн дурынхан','lt',58,'',0.05],[(2.3*k).toFixed(1)+' сая','bd',130,`color:${GOLD}`,0.2]]);
  let c=LBL('Тэмдэглэгээ');for(let i=0;i<60;i++){const x=50+V.rnd(i*3+1)*800,y=90+V.rnd(i*7+2)*350;c+=`<div style="position:absolute;left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;font-size:34px;opacity:${i<60*eo((t-ts+0.3)/1.6)?1:0}">📍</div>`}
  h+=V.card(84,620,912,500,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'📍 Сэжигтэй газар бүрийг тэмдэглэсэн',(t-ts)/0.4,RED,38)+POP((t-tx)/0.3);
  return h;
},
s3(t,d,si){
  const tt=W(si,'тавин'),to=W(si,'олон');
  let h=TITLE(t+0.25,84,330,[['Газар дээр нь шалгасан','lt',54,'',0.05],['55 цэг','bd',140,`color:${GOLD}`,0.2]]);
  let c=LBL('Сонгогдсон цэгүүд')+TILES(1,true);
  h+=V.card(84,620,912,500,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🏺 Олон эртний дурсгал олдсон',(t-to)/0.4,GREEN,40)+POP((t-tt)/0.3);
  return h;
},
s4(t,d,si){
  const to=W(si,'олдоогүй'),tn=W(si,'найман');
  let h=TITLE(t+0.25,84,330,[['Харин хааны булш','lt',56,'',0.05],['Олдоогүй','bd',130,`color:${RED}`,(to>0?to:1)-0.2]]);
  let c=EMO('👑',200,356,70)+BIG('?',280,170,GOLD);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🤫 800 жилийн нууц хэвээрээ',(t-tn)/0.4,GOLD,42)+POP((t-to)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','🛰️']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#2F8CFF';scenes[k].moodOp=.13;});
