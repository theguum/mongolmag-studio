// №014 2050 онд Монгол хэдэн хүнтэй болох вэ? — design v3 (engine/short3.html)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF',ORG='#FF8A3D';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const MARK=(x,y,s,ok,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${s*.6}px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 34px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${e.toFixed(3)};transform:scale(${lerp(1.6,1,e).toFixed(3)})">${ok?'✓':'✕'}</div>`;};
const NAME=(tx,x,y,fs=44,col='#fff')=>`<div class="bd" style="position:absolute;left:${x}px;top:${y}px;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col}">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const DOTS=(n,on,k,col)=>{let s='';for(let i=0;i<n;i++){const x=70+(i%10)*78,y=120+Math.floor(i/10)*78,a=i<on*k;s+=`<div style="position:absolute;left:${x}px;top:${y}px;width:54px;height:54px;border-radius:50%;background:${a?col:'rgba(255,255,255,.16)'};${a?`box-shadow:0 0 18px ${col}`:''}"></div>`}return s};

Object.assign(scenes,{
hook(t,d,si){
  const tm=W(si,'монгол'),tx=W(si,'хэдэн');
  let h=TITLE(t+0.4,84,330,[['2050 онд','bd',124,`color:${GOLD}`,0.05],['Монгол','lt',70,'',0.3]]);
  h+=TITLE(t+0.5,84,560,[['хэдэн хүнтэй болох вэ?','bd',62,'',0]]);
  let c=EMO('🇲🇳',190,90,130)+BIG('?',110,240,GOLD)+EMO('👶',190,640,130);
  h+=V.card(84,720,912,460,(t+0.5)/0.5,c,44,'overflow:hidden');
  h+=POP((t-tx)/0.3);
  return h;
},
s1(t,d,si){
  const tn=W(si,'гурван'),td=W(si,'дөрвөн');
  let h=TITLE(t+0.25,84,330,[['Хүн ам','lt',58,'',0.05],['+1 сая хүн','bd',112,`color:${GREEN}`,(td>0?td:6)+0.6]]);
  const k=eo((t-td+0.2)/0.9);
  let a=LBL('Өнөөдөр')+BIG('3.5',130,150,'#fff')+SUB('сая хүн',300,36);
  let b=LBL('2050 он')+BIG((3.5+k).toFixed(1),130,150,GOLD)+SUB('сая хүн',300,36);
  h+=V.card(84,640,440,400,(t-tn+0.2)/0.45,a,40,'overflow:hidden')+V.card(556,640,440,400,(t-td+0.3)/0.45,b,40,`overflow:hidden;box-shadow:inset 0 0 0 2px ${GOLD}99`);
  h+=`<div class="bd a" style="left:488px;top:790px;width:104px;text-align:center;font-size:80px;${ap((t-td+0.2)/0.4,0)}">→</div>`;
  h+=V.chip(84,1388,'📊 НҮБ-ын тооцоо',(t-tn-1.6)/0.4,BLU,40)+POP((t-tn)/0.3)+POP((t-td)/0.3);
  return h;
},
s2(t,d,si){
  const tc=W(si,'хятад'),tj=W(si,'япон'),ts=W(si,'солонгос'),tb=W(si,'буурна');
  let h=TITLE(t+0.25,84,330,[['Харин хөршүүд','lt',58,'',0.05],['Буурна','bd',130,`color:${RED}`,0.2]]);
  [['🇨🇳','Хятад',tc],['🇯🇵','Япон',tj],['🇰🇷','Өмнөд Солонгос',ts]].forEach(([e,n,at],i)=>{
    h+=V.card(84,600+i*176,912,156,(t-at+0.2)/0.4,EMO(e,92,36,32)+NAME(n,190,52,50)+`<div class="bd" style="position:absolute;right:44px;top:30px;font-size:86px;line-height:1;color:${RED};opacity:${eo((t-tb+0.3-i*0.1)/0.3).toFixed(3)}">↓</div>`,36,'overflow:hidden')});
  h+=V.chip(84,1388,'🇲🇳 Монгол өссөөр байна',(t-tb-0.4)/0.4,GREEN,42)+POP((t-tc)/0.3)+POP((t-tb)/0.3);
  return h;
},
s3(t,d,si){
  const tt=W(si,'тав'),ta=W(si,'арван');
  const k=eo((t-ta+0.2)/0.9),on=t<ta-0.2?5:5+8*k;
  let h=TITLE(t+0.25,84,330,[['Гэхдээ бид','lt',58,'',0.05],['Хөгширнө','bd',122,`color:${ORG}`,0.2]]);
  let c=LBL('100 хүн тутмаас 65-аас дээш настай')+DOTS(40,on,eo((t-tt+0.3)/0.4),ORG);
  c+=`<div class="bd" style="position:absolute;left:60px;bottom:26px;font-size:64px;line-height:1;color:${ORG}">${Math.round(on)}</div><div class="lt" style="position:absolute;left:170px;bottom:36px;font-size:34px">${t<ta-0.2?'өнөөдөр':'2050 онд'}</div>`;
  h+=V.card(84,600,912,530,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'5 → 13 орчим',(t-ta-0.3)/0.4,ORG,46)+POP((t-tt)/0.3)+POP((t-ta)/0.3);
  return h;
},
s4(t,d,si){
  const tx=W(si,'хорин'),tu=W(si,'өнөөдөр');
  let h=TITLE(t+0.25,84,330,[['Тэтгэврийн асуудал','lt',54,'',0.05],['Өнөөдөр шийднэ','bd',88,`color:${GOLD}`,(tu>0?tu:3)-0.1]]);
  let c=LBL('25 жилийн дараа')+EMO('👵',170,110,120)+EMO('👴',170,300,120)+EMO('🏥',170,620,120)+SUB('Тэтгэвэр, эмнэлэгт илүү их мөнгө хэрэгтэй',360,34);
  h+=V.card(84,640,912,460,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'⏳ Одоо бэлдэх цаг',(t-tu)/0.4,GOLD,42)+POP((t-tu)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','🇲🇳']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#2F8CFF';scenes[k].moodOp=.13;});
