// №013 Нэг жилд хоёр хаан — design v3 (engine/short3.html)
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
  const tn=W(si,'нэг'),tx=W(si,'хоёр',1);
  let h=TITLE(t+0.4,84,330,[['1260 он','lt',58,'',0.05],['Нэг жил','bd',112,'',0.2]]);
  h+=TITLE(t+0.5,84,520,[['Хоёр хаан','bd',124,`color:${GOLD}`,0]]);
  let a=EMO('👑',170,135,60)+BIG('?',270,120,GOLD);
  h+=V.card(84,760,440,420,(t+0.7)/0.45,a,40,`overflow:hidden;box-shadow:inset 0 0 0 2px ${GOLD}88`)+V.card(556,760,440,420,(t+0.6)/0.45,a,40,`overflow:hidden;box-shadow:inset 0 0 0 2px ${GOLD}88`);
  h+=V.chip(84,1388,'🏹 Монголын эзэнт гүрэн',(t-tx)/0.4,RED,40);
  h+=POP((t-tx)/0.3);
  return h;
},
s1(t,d,si){
  const tm=W(si,'мөнх'),tz=W(si,'залгамжлагчаа'),tb=W(si,'барсан');
  let h=TITLE(t+0.25,84,330,[['1259 он','lt',58,'',0.05],['Мөнх хаан','bd',112,`color:${ICE}`,0.2]]);
  let c=LBL('Их хаан')+EMO('👑',200,356,70)+BIG('Нас барсан',300,64,'#fff',eo((t-tb+0.6)/0.4))+SUB('Өмнөд Хятадад, дайны үеэр',386,30,eo((t-tb+0.4)/0.4));
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'❌ Залгамжлагчаа нэрлээгүй',(t-tz)/0.4,RED,42)+POP((t-tz)/0.3);
  return h;
},
s2(t,d,si){
  const ta=W(si,'ах'),tx=W(si,'хубилай'),tb=W(si,'аригбөх');
  let h=TITLE(t+0.25,84,330,[['Төрсөн ах дүү хоёр','lt',54,'',0.05],['Зэрэг хаан болов','bd',86,`color:${GOLD}`,0.2]]);
  let a=LBL('Ах')+EMO('👑',150,145,70)+BIG('Хубилай',250,62,BLU)+SUB('Хятадад · их цэрэгтэй',340,28);
  let b=LBL('Дүү')+EMO('👑',150,145,70)+BIG('Аригбөх',250,62,RED)+SUB('Нийслэл Хархорумд',340,28);
  h+=V.card(84,600,440,440,(t-tx+0.2)/0.45,a,40,`overflow:hidden;box-shadow:inset 0 0 0 2px ${BLU}99`)+V.card(556,600,440,440,(t-tb+0.2)/0.45,b,40,`overflow:hidden;box-shadow:inset 0 0 0 2px ${RED}99`);
  h+=`<div class="bd a" style="left:470px;top:770px;width:140px;text-align:center;font-size:90px;${ap((t-tb-0.2)/0.4,0)}">⚔️</div>`;
  h+=V.chip(84,1388,'Хоёр хуралдай · хоёр хаан',(t-tb-0.6)/0.4,GOLD,40)+POP((t-tx)/0.3)+POP((t-tb)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'дөрвөн'),tz=W(si,'хүнсний'),ty=W(si,'ялсан');
  let h=TITLE(t+0.25,84,330,[['Ах дүүгийн дайн','lt',58,'',0.05],['4 жил','bd',150,`color:${RED}`,0.2]]);
  const lk=eo((t-tz+0.4)/0.8);
  let c=LBL('1260 – 1264')+EMO('🌾',150,60,110)+NAME('Хятад',70,290,44,BLU)+EMO('🏯',150,700,110)+NAME('Хархорум',640,290,44,RED);
  c+=`<div style="position:absolute;left:240px;top:190px;width:${(440*lk).toFixed(1)}px;height:0;border-top:6px dashed rgba(255,255,255,.75)"></div>`;
  c+=`<div class="bd" style="position:absolute;left:400px;top:130px;width:120px;height:120px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:72px;color:#fff;background:${RED};box-shadow:0 0 34px rgba(255,31,31,.7);opacity:${eo((t-tz-0.3)/0.3).toFixed(3)}">✕</div>`;
  c+=SUB('Хүнсний замыг хаасан',380,36,eo((t-tz-0.2)/0.4));
  h+=V.card(84,640,912,480,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'🏆 1264 он: Хубилай ялав',(t-ty+0.3)/0.4,BLU,42)+POP((t-tz-0.3)/0.3);
  return h;
},
s4(t,d,si){
  const tg=W(si,'гэвч'),td=W(si,'дөрвөн');
  let h=TITLE(t+0.25,84,330,[['Гэвч эзэнт гүрэн','lt',56,'',0.05],['Дахиж нэгдээгүй','bd',88,`color:${RED}`,0.2]]);
  const N=[['Юань улс',RED],['Алтан орд',GOLD],['Цагадайн улс',GREEN],['Ил хаант улс','#A77BFF']];
  N.forEach(([n,col],i)=>{const x=84+(i%2)*472,y=600+Math.floor(i/2)*250;
    h+=V.card(x,y,440,220,(t-td-i*0.18)/0.4,`<div style="position:absolute;left:36px;top:36px;width:44px;height:44px;border-radius:50%;background:${col};box-shadow:0 0 26px ${col}"></div>`+NAME(n,36,120,42,col),36,`overflow:hidden;box-shadow:inset 0 0 0 2px ${col}88`)});
  h+=V.chip(84,1388,'1 эзэнт гүрэн → 4 улс',(t-td-0.8)/0.4,GOLD,44)+POP((t-td)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','🏹']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#E5484D';scenes[k].moodOp=.13;});
