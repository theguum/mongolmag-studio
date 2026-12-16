// №011 Дэлхийн хамгийн хүйтэн нийслэл  — design v3 (engine/short3.html)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF',ORG='#FF8A3D';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const MARK=(x,y,s,ok,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${s*.6}px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 34px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${e.toFixed(3)};transform:scale(${lerp(1.6,1,e).toFixed(3)})">${ok?'✓':'✕'}</div>`;};
const NAME=(tx,x,y,fs=44,col='#fff')=>`<div class="bd" style="position:absolute;left:${x}px;top:${y}px;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col}">${tx}</div>`;
const SNOW=(n,w,h,op)=>{let s='';for(let i=0;i<n;i++){const z=V.rnd(i*3+1),sz=4+z*8,x=(V.rnd(i*7+2)*w+Math.sin(GT*.7+i)*20)%w,y=(V.rnd(i*11+5)*h+GT*(40+z*90))%h;s+=`<div style="position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${sz.toFixed(1)}px;height:${sz.toFixed(1)}px;border-radius:50%;background:#fff;opacity:${((.25+z*.6)*op).toFixed(3)}"></div>`;}return s};

Object.assign(scenes,{
hook(t,d,si){
  const tm=W(si,'москва'),to=W(si,'оттава'),tu=W(si,'улаанбаатар');
  const A=1-clamp((t-tu+0.3)/0.15);
  let h=TITLE(t+0.4,84,330,[['Дэлхийн хамгийн','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.4,84,398,[['Хүйтэн нийслэл?','bd',86,`color:${ICE}`,0.2]])}</div>`;
  h+=TITLE(t-tu-0.12,84,402,[['Улаанбаатар','bd',106,`color:${BLU}`,0]]);
  let a=EMO('🇷🇺',100,36,24)+NAME('Москва',38,148,42)+MARK(312,64,92,false,(t-tm-0.5)/0.3);
  let b=EMO('🇨🇦',100,36,24)+NAME('Оттава',38,148,42)+MARK(312,64,92,false,(t-to-0.5)/0.3);
  let c=SNOW(26,912,250,eo((t-tu)/0.5))+EMO('🇲🇳',124,40,60)+NAME('Улаанбаатар',232,74,50)+`<div class="lt" style="position:absolute;left:234px;top:140px;font-size:26px;white-space:nowrap">Монгол Улсын нийслэл</div>`+EMO('🥶',116,668,64)+MARK(802,78,88,true,(t-tu-0.3)/0.3);
  h+=V.card(84,600,440,220,(t+0.6)/0.5,a,36,'overflow:hidden')+V.card(556,600,440,220,(t+0.6)/0.5,b,36,'overflow:hidden');
  h+=V.card(84,840,912,244,(t-tu+0.15)/0.45,c,40,`overflow:hidden;box-shadow:0 0 50px ${BLU}44,inset 0 0 0 2px ${BLU}99`);
  h+=POP((t-tm-0.5)/0.3)+POP((t-to-0.5)/0.3)+POP((t-tu-0.3)/0.3);
  return h;
},
s1(t,d,si){
  const tt=W(si,'тэгээс'),tc=W(si,'цорын');
  let h=TITLE(t+0.25,84,330,[['Жилийн дундаж температур','lt',50,'',0.05],['0°C-аас доош','bd',104,`color:${ICE}`,0.2]]);
  // a temperature axis: other capitals sit above zero, Ulaanbaatar alone below
  const X=v=>456+v*34,k=eo((t-tt+0.3)/0.6);
  let c=LBL('Нийслэлүүдийн жилийн дундаж')+`<div style="position:absolute;left:60px;right:60px;top:262px;height:10px;border-radius:5px;background:linear-gradient(90deg,${BLU},#fff 48%,${ORG})"></div><div style="position:absolute;left:${X(0)-2}px;top:170px;width:4px;height:190px;background:rgba(255,255,255,.7)"></div><div class="bd" style="position:absolute;left:${X(0)-70}px;top:104px;width:140px;text-align:center;font-size:52px">0°C</div>`;
  [2.4,3.6,4.9,5.8,6.6,7.5,8.6,9.7,10.6].forEach((v,i)=>c+=`<div style="position:absolute;left:${X(v)-13}px;top:253px;width:28px;height:28px;border-radius:50%;background:#c8ccd6;box-shadow:0 0 0 4px rgba(10,10,14,.9);opacity:${eo((t-0.3-i*.05)/0.3).toFixed(3)}"></div>`);
  c+=`<div class="lt" style="position:absolute;left:${X(2)}px;top:318px;font-size:34px;white-space:nowrap">Бусад нийслэл</div>`;
  c+=`<div style="position:absolute;left:${X(-1.6)-24}px;top:241px;width:52px;height:52px;border-radius:50%;background:${BLU};box-shadow:0 0 0 5px rgba(10,10,14,.9),0 0 ${(30+14*Math.sin(GT*4)).toFixed(0)}px ${BLU};opacity:${k.toFixed(3)};transform:scale(${lerp(2,1,k).toFixed(3)})"></div><div class="bd" style="position:absolute;left:60px;top:316px;font-size:44px;white-space:nowrap;color:${BLU};opacity:${k.toFixed(3)}">Улаанбаатар</div>`+EMO('❄️',120,90,96,`opacity:${k.toFixed(3)}`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tt+0.3)/0.3);
  h+=V.chip(84,1388,'Цорын ганц нийслэл',(t-tc)/0.4,BLU,40);
  return h;
},
s2(t,d,si){
  const tp=W(si,'парис'),to=W(si,'өргөрөгт'),ty=W(si,'яагаад');
  let h=TITLE(t+0.25,84,330,[['Гэтэл Парис хоттой','lt',58,'',0.05],['Бараг нэг өргөрөгт','bd',78,`color:${GOLD}`,0.2]]);
  const lk=eo((t-to+0.6)/0.9);
  let c=LBL('Хойд өргөргийн 48° орчим')+`<div style="position:absolute;left:60px;top:268px;width:${(792*lk).toFixed(1)}px;height:0;border-top:5px dashed ${GOLD};filter:drop-shadow(0 0 8px ${GOLD})"></div>`;
  c+=EMO('🗼',150,90,96,`opacity:${eo((t-tp+0.2)/0.4).toFixed(3)}`)+NAME('Парис',60,300,48)+`<div class="lt" style="position:absolute;left:62px;top:360px;font-size:27px;white-space:nowrap">48.9° · зөөлөн өвөл</div>`;
  c+=EMO('🥶',150,640,106)+NAME('Улаанбаатар',500,300,48,BLU)+`<div class="lt" style="position:absolute;left:502px;top:360px;font-size:27px;white-space:nowrap">47.9° · −30°C өвөл</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tp+0.2)/0.3);
  h+=V.chip(84,1388,'Яагаад ийм хүйтэн бэ?',(t-ty)/0.4,GOLD,42);
  return h;
},
s3(t,d,si){
  const th=W(si,'хол'),td=W(si,'далай',1),tw=W(si,'дулаацуулдаг');
  let h=TITLE(t+0.25,84,330,[['1 · Далайгаас','lt',58,'',0.05],['Маш хол','bd',124,`color:${BLU}`,0.2]]);
  const lk=eo((t-th+0.5)/0.9);
  let c=LBL('Эх газрын гүнд')+EMO('🌊',190,50,140)+EMO('📍',150,700,130,`transform:translateY(${(Math.sin(GT*3)*6).toFixed(1)}px)`);
  c+=`<div style="position:absolute;left:260px;top:236px;width:${(420*lk).toFixed(1)}px;height:0;border-top:6px dashed rgba(255,255,255,.75)"></div><div class="bd" style="position:absolute;left:260px;top:150px;width:420px;text-align:center;font-size:40px;opacity:${lk.toFixed(3)}">◀ маш хол ▶</div>`;
  c+=`<div class="lt" style="position:absolute;left:60px;right:40px;top:372px;font-size:34px;opacity:${eo((t-td+0.1)/0.4).toFixed(3)}">Далай өвөл агаарыг дулаацуулдаг</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-th+0.3)/0.3);
  h+=V.chip(84,1388,'🌊 Далай = өвлийн халаагуур',(t-tw)/0.4,BLU,38);
  return h;
},
s4(t,d,si){
  const tm=W(si,'мянга'),tg=W(si,'гуравдугаарт'),ts=W(si,'сибирийн'),tt=W(si,'тогтдог');
  const A=1-clamp((t-tg+0.3)/0.15);
  let h=TITLE(t+0.25,84,330,[['Дээр нь','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,398,[['1 300 метр өндөр','bd',84,`color:${GOLD}`,0.2]])}</div>`;
  h+=TITLE(t-tg-0.12,84,402,[['Сибирийн агаар','bd',92,`color:${ICE}`,0]]);
  const k=eo((t-tm+0.2)/0.6),f=eo((t-ts+0.2)/0.8);
  let a=LBL('2 · Өндөр')+EMO('⛰️',230,105,80)+`<div class="bd" style="position:absolute;left:0;right:0;top:340px;text-align:center;font-size:66px;line-height:1;color:${GOLD}">${Math.round(1300*k).toLocaleString('en-US').replace(',',' ')} м</div>`;
  let b=LBL('3 · Хүйтэн агаар')+SNOW(18,440,480,f)+EMO('🌬️',170,40,70,`transform:translateX(${(Math.sin(GT*2)*10).toFixed(1)}px)`)+EMO('❄️',130,240,160,`opacity:${f.toFixed(3)}`)+`<div class="bd" style="position:absolute;left:0;right:0;top:350px;text-align:center;font-size:40px;line-height:1.1;opacity:${eo((t-tt+0.3)/0.4).toFixed(3)}">Хөндийд тогтоно</div>`;
  h+=V.card(84,600,440,480,(t+0.1)/0.5,a,40,'overflow:hidden')+V.card(556,600,440,480,(t-tg+0.2)/0.45,b,40,'overflow:hidden');
  h+=POP((t-tm+0.2)/0.3)+POP((t-tt+0.3)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#2F8CFF';scenes[k].moodOp=.13;});
