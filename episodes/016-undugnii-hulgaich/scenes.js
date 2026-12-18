// №016 Буруу нэртэй үлэг гүрвэл — design v3
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF',ORG='#FF8A3D';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const MARK=(x,y,s,ok,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${s*.6}px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 34px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${e.toFixed(3)};transform:scale(${lerp(1.6,1,e).toFixed(3)})">${ok?'✓':'✕'}</div>`;};
const NAME=(tx,x,y,fs=44,col='#fff')=>`<div class="bd" style="position:absolute;left:${x}px;top:${y}px;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col}">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;

Object.assign(scenes,{
hook(t,d,si){
  const tx=W(si,'хулгайч');
  let h=TITLE(t+0.4,84,330,[['100 жил хилсээр','lt',58,'',0.05],['«Хулгайч»','bd',132,`color:${RED}`,0.2],['гэж нэрлэгдсэн','bd',70,'',0.35]]);
  let c=EMO('🦕',230,130,110)+EMO('🥚',170,560,160);
  h+=V.card(84,780,912,400,(t+0.6)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🦕 Нэг үлэг гүрвэлийн түүх',(t-1.2)/0.4,GOLD,40)+POP((t-tx)/0.3);
  return h;
},
s1(t,d,si){
  const tg=W(si,'говиос'),tu=W(si,'үүрэн');
  let h=TITLE(t+0.25,84,330,[['Монголын говь','lt',58,'',0.05],['1923 он','bd',130,`color:${GOLD}`,0.2]]);
  let c=LBL('Олдвор');for(let i=0;i<5;i++)c+=EMO('🥚',110,170+i*118,250,`opacity:${eo((t-tu+0.4-i*0.08)/0.3).toFixed(3)}`);
  c+=EMO('🦴',190,360,60,`opacity:${eo((t-tu-0.3)/0.4).toFixed(3)}`);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Өндөгний үүрэн дээр хэвтсэн яс',(t-tu)/0.4,GOLD,40)+POP((t-tu)/0.3);
  return h;
},
s2(t,d,si){
  const tx=W(si,'хулгайлж'),to=W(si,'овираптор');
  let h=TITLE(t+0.25,84,330,[['Эрдэмтэд бодсон нь','lt',56,'',0.05],['«Өндөг хулгайлсан»','bd',74,`color:${RED}`,(tx>0?tx:1)-0.2]]);
  let c=LBL('Нэр өгсөн нь')+BIG('ОВИРАПТОР',130,110,RED,eo((t-to+0.2)/0.4))+SUB('= өндөгний хулгайч',290,44,eo((t-to-0.5)/0.4));
  h+=V.card(84,640,912,420,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🏷️ 1924 онд нэрлэсэн',(t-to-1)/0.4,GOLD,40)+POP((t-to)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'далан'),tu=W(si,'үр');
  let h=TITLE(t+0.25,84,330,[['70 жилийн дараа','lt',58,'',0.05],['Үнэн тодорсон','bd',96,`color:${GREEN}`,0.2]]);
  let c=LBL('Ижил өндөгний дотор')+EMO('🥚',240,130,100)+`<div class="bd" style="position:absolute;left:400px;top:170px;font-size:90px">→</div>`+EMO('🐣',240,560,100,`opacity:${eo((t-tu+0.2)/0.4).toFixed(3)}`)+SUB('Овирапторын төрлийн үр хөврөл',380,36,eo((t-tu)/0.4));
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'📍 1993 он · Ухаа толгод',(t-tu-0.6)/0.4,GREEN,40)+POP((t-tu)/0.3);
  return h;
},
s4(t,d,si){
  const tb=W(si,'биш'),te=W(si,'эцэг'),tn=W(si,'нэрийг');
  let h=TITLE(t+0.25,84,330,[['Хулгайч биш','lt',58,'',0.05],['Эцэг эх байжээ','bd',96,`color:${GREEN}`,(te>0?te:2)-0.2]]);
  let c=LBL('Өөрийнхөө өндгийг дарж хэвтсэн')+EMO('🦕',250,110,90)+EMO('🥚',130,500,200)+EMO('🥚',130,640,200)+EMO('❤️',110,400,80,`opacity:${eo((t-te)/0.4).toFixed(3)}`);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🏷️ Нэр нь хэвээрээ: «хулгайч»',(t-tn)/0.4,RED,40)+POP((t-te)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','🦕']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FF8A3D';scenes[k].moodOp=.13;});
