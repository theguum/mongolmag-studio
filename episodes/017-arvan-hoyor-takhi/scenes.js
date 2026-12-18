// №017 Бүх тахь 12 тахиас гаралтай — design v3
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF',ORG='#FF8A3D';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const MARK=(x,y,s,ok,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${s*.6}px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 34px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${e.toFixed(3)};transform:scale(${lerp(1.6,1,e).toFixed(3)})">${ok?'✓':'✕'}</div>`;};
const NAME=(tx,x,y,fs=44,col='#fff')=>`<div class="bd" style="position:absolute;left:${x}px;top:${y}px;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col}">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const HERD=(t,at,s=120)=>{let c='';for(let i=0;i<12;i++)c+=EMO('🐴',s,52+(i%6)*138,90+Math.floor(i/6)*150,`opacity:${eo((t-at-i*0.06)/0.3).toFixed(3)}`);return c};

Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Дэлхийн бүх тахь','lt',58,'',0.05],['12 тахиас','bd',132,`color:${GOLD}`,0.2],['гаралтай','bd',70,'',0.35]]);
  h+=V.card(84,780,912,400,(t+0.6)/0.5,HERD(t,-1),44,'overflow:hidden');
  h+=V.chip(84,1388,'🐴 Монголын зэрлэг адуу',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tg=W(si,'говьд'),tu=W(si,'устсан');
  let h=TITLE(t+0.25,84,330,[['Говьд сүүлчийнх нь харагдсан','lt',50,'',0.05],['1969 он','bd',130,`color:${GOLD}`,(tg>0?tg:2)-1.6]]);
  let c=LBL('Байгальд')+BIG('УСТСАН',120,150,RED,eo((t-tu+0.3)/0.4))+SUB('Нэг ч тахь үлдээгүй',310,42,eo((t-tu+0.1)/0.4));
  h+=V.card(84,640,912,420,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'📍 Зүүнгарын говь',(t-tg)/0.4,GOLD,40)+POP((t-tu)/0.3);
  return h;
},
s2(t,d,si){
  const ta=W(si,'арван'),tt=W(si,'төл');
  let h=TITLE(t+0.25,84,330,[['Зөвхөн амьтны хүрээлэнд','lt',54,'',0.05],['12 нь л төл өгсөн','bd',84,`color:${GOLD}`,(ta>0?ta:2)-0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,LBL('Өвөг болсон тахь')+HERD(t,ta-0.2),44,'overflow:hidden');
  h+=V.chip(84,1388,'🚧 Бусад нь үр төлгүй',(t-tt)/0.4,RED,40)+POP((t-ta)/0.3);
  return h;
},
s3(t,d,si){
  const ts=W(si,'солилцож'),tm=W(si,'мянга');
  let h=TITLE(t+0.25,84,330,[['Болгоомжтой үржүүлсээр','lt',54,'',0.05],['1000 давсан','bd',110,`color:${GREEN}`,(tm>0?tm:3)-0.2]]);
  let c=LBL('Хүрээлэнгүүд тахиа солилцсон')+EMO('🏛️',190,90,100)+EMO('🐴',130,390,130,`opacity:${eo((t-ts+0.2)/0.4).toFixed(3)}`)+EMO('🏛️',190,630,100)+`<div class="bd" style="position:absolute;left:300px;top:150px;font-size:70px;opacity:${eo((t-ts)/0.4).toFixed(3)}">⇄</div><div class="bd" style="position:absolute;left:540px;top:150px;font-size:70px;opacity:${eo((t-ts)/0.4).toFixed(3)}">⇄</div>`+BIG('12 → 1000+',330,80,GOLD,eo((t-tm+0.2)/0.4));
  h+=V.card(84,640,912,460,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'📖 Угийн бичиг хөтөлсөн',(t-ts-0.8)/0.4,BLU,40)+POP((t-tm)/0.3);
  return h;
},
s4(t,d,si){
  const to=W(si,'онгоцоор'),tn=W(si,'өнөөдөр');
  let h=TITLE(t+0.25,84,330,[['1992 он','lt',58,'',0.05],['Эх нутагтаа ирсэн','bd',84,`color:${GOLD}`,0.2]]);
  let c=LBL('Өнөөдөр Монголд')+EMO('✈️',120,740,30,`opacity:${eo((t-to)/0.4).toFixed(3)}`)+BIG('≈1000',110,180,GREEN,eo((t-tn+0.2)/0.4))+SUB('тахь чөлөөтэй давхиж байна',320,40,eo((t-tn-0.4)/0.4));
  h+=V.card(84,640,912,430,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'✈️ Онгоцоор авчирсан',(t-to)/0.4,BLU,40)+POP((t-tn)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','🐴']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.12;});
