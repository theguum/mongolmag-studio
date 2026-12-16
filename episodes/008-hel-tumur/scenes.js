// №008 Хүйтэнд хэл яагаад төмөрт наалддаг вэ?  — design v3 (engine/short3.html; "engine":"v3" in script.json)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ICE='#DCEBFF',ORG='#FF8A3D';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
// a cold metal pole (card coords), frost sparkle by f (0..1)
const POLE=(x,y,w,h,f=1)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${w/2}px ${w/2}px 10px 10px;background:linear-gradient(90deg,#5E6B80,#E8F0FF 38%,#8C99AE 60%,#3E4859);box-shadow:0 0 ${(20+f*30).toFixed(0)}px rgba(160,210,255,${(.2+f*.35).toFixed(2)}),inset 0 0 0 2px rgba(255,255,255,.25)"></div>`;
// a wooden post
const WOOD=(x,y,w,h)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:14px;background:repeating-linear-gradient(90deg,#8A5A2B 0 14px,#A26C36 14px 30px,#7A4E24 30px 40px);box-shadow:inset 0 0 0 2px rgba(255,255,255,.15),0 10px 30px rgba(0,0,0,.4)"></div>`;
// the tongue (warm pink), seen from the side, tip pointing right
const TONGUE=(x,y,w,h,warm=1)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${h/2}px ${h*.9}px ${h*.9}px ${h/2}px;background:linear-gradient(180deg,${warm>.5?'#FF9DB0':'#D8A8C8'},${warm>.5?'#E5536F':'#9C6E9A'});box-shadow:0 0 ${(warm*40).toFixed(0)}px rgba(255,110,80,${(warm*.5).toFixed(2)}),inset 0 3px 0 rgba(255,255,255,.35)"><div style="position:absolute;left:12%;right:30%;top:46%;height:3px;border-radius:2px;background:rgba(120,20,40,.35)"></div></div>`;
const MARK=(x,y,s,ok,k)=>{const e=eo(k);return `<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:${s*.6}px;line-height:1;color:#fff;background:${ok?GREEN:RED};box-shadow:0 0 34px ${ok?'rgba(59,209,111,.7)':'rgba(255,31,31,.7)'};opacity:${e.toFixed(3)};transform:scale(${lerp(1.6,1,e).toFixed(3)})">${ok?'✓':'✕'}</div>`;};
// little heat dots flowing from (x1,y) to (x2,y) at rate sp while on (0..1)
const FLOW=(x1,x2,y,n,sp,on,col=ORG)=>{let s='';for(let i=0;i<n;i++){const p=((GT*sp+i/n)%1),x=lerp(x1,x2,p),yy=y+Math.sin(p*9+i)*18;
  s+=`<div style="position:absolute;left:${x.toFixed(1)}px;top:${(yy-9).toFixed(1)}px;width:18px;height:18px;border-radius:50%;background:${col};box-shadow:0 0 16px ${col};opacity:${(on*Math.sin(p*Math.PI)).toFixed(3)}"></div>`;}return s;};

Object.assign(scenes,{
hook(t,d,si){
  const tt=W(si,'төмөр'),tn=W(si,'наалдана'),tg=W(si,'гэтэл'),tm=W(si,'модонд'),ty=W(si,'яагаад');
  const A=1-clamp((t-tg+0.3)/0.15);
  let h=TITLE(t+0.4,84,330,[['−30°C-д төмөр долоовол','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.4,84,398,[['Хэл наалдана','bd',100,`color:${ICE}`,0.2]])}</div>`;
  h+=TITLE(t-tg-0.12,84,402,[['Модонд — үгүй','bd',96,`color:${GOLD}`,0]]);
  const kp=eo((t-tt+0.2)/0.4),kn=(t-tn+0.1)/0.3,kw=eo((t-tm+0.25)/0.4);
  let a=LBL('Төмөр')+POLE(250,60,96,360,kp)+EMO('🥶',150,70,170,`opacity:${kp.toFixed(3)}`)+MARK(300,300,92,false,kn);
  let b=LBL('Мод')+WOOD(230,60,110,360)+EMO('😋',150,50,170,`opacity:${kw.toFixed(3)}`)+MARK(280,300,92,true,(t-tm-0.3)/0.3);
  h+=V.card(84,600,440,480,(t+0.15)/0.5,a,40,'overflow:hidden')+V.card(556,600,440,480,(t-tg+0.2)/0.45,b,40,'overflow:hidden');
  h+=POP(kn)+POP((t-tm-0.3)/0.3)+V.chip(84,1176,'Яагаад?',(t-ty+0.1)/0.35,GOLD,44);
  return h;
},
s1(t,d,si){
  const tg=W(si,'гадаргуу'),tn=W(si,'нойтон');
  let h=TITLE(t+0.25,84,330,[['Хэлний гадаргуу','lt',58,'',0.05],['Үргэлж нойтон','bd',100,`color:${BLU}`,0.2]]);
  const kt=eo((t-tg+0.2)/0.45);
  let c=LBL('Хэл')+`<div style="position:absolute;left:96px;top:170px;opacity:${kt.toFixed(3)}">${TONGUE(0,0,720,190)}</div>`;
  [[170,110,90,0],[330,86,110,.12],[510,104,96,.24],[660,128,80,.36]].forEach(([x,y,s,dl])=>{const k=eo((t-tn-dl+0.2)/0.35);
    c+=EMO('💧',s,x,y+Math.sin(GT*2+x)*6,`opacity:${k.toFixed(3)};transform:scale(${lerp(.3,1,k).toFixed(3)})`);});
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tn+0.2)/0.3);
  h+=V.chip(84,1388,'Шүлс · чийг',(t-tn-0.2)/0.4,BLU,40);
  return h;
},
s2(t,d,si){
  const th=W(si,'хурдан'),tx=W(si,'хүрэх'),ts=W(si,'сорж');
  const A=1-clamp((t-tx+0.3)/0.15);
  let h=TITLE(t+0.25,84,330,[['Төмөр дулааныг','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,398,[['Маш хурдан','bd',100,`color:${GOLD}`,0.2]])}</div>`;
  h+=TITLE(t-tx-0.12,84,402,[['Агшин зуур сорно','bd',84,`color:${ORG}`,0]]);
  // tongue on the left touches the cold bar; heat dots stream into the metal; tongue temperature falls
  const kc=eo((t-tx+0.1)/0.35),on=clamp((t-th+0.2)/0.3),dr=eo((t-ts+0.6)/1.6),T=Math.round(lerp(36,-2,dr));
  let c=LBL('Хэл → төмөр')+TONGUE(lerp(-120,40,kc),170,330,150,1-dr*.8);
  c+=`<div style="position:absolute;left:360px;top:200px;width:520px;height:90px;border-radius:18px;background:linear-gradient(180deg,#E8F0FF,#7F8BA0 55%,#4A5466);box-shadow:0 0 40px rgba(160,210,255,.45)"></div>`;
  c+=FLOW(300,860,245,9,lerp(.4,1.1,clamp((t-tx)/0.6)),on);
  c+=`<div class="bd" style="position:absolute;left:90px;top:350px;font-size:76px;line-height:1;color:${T>20?ORG:ICE};opacity:${kc.toFixed(3)}">${T}°C</div>`;
  c+=EMO('🌡️',90,300,345,`opacity:${kc.toFixed(3)}`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tx+0.1)/0.3);
  return h;
},
s3(t,d,si){
  const tm=W(si,'мөс'),tx=W(si,'хоёрыг'),tg=W(si,'гагнана');
  let h=TITLE(t+0.25,84,330,[['Чийг хэдхэн секундэд','lt',58,'',0.05],['Мөс болно','bd',100,`color:${ICE}`,0.2]]);
  const ki=eo((t-tm+0.3)/0.9),kg=(t-tg+0.1)/0.3;
  let c=LBL('Мөсөн «гагнаас»')+TONGUE(40,170,360,150,.4);
  c+=`<div style="position:absolute;left:520px;top:120px;width:340px;height:250px;border-radius:18px;background:linear-gradient(180deg,#E8F0FF,#7F8BA0 55%,#4A5466)"></div>`;
  c+=`<div style="position:absolute;left:${lerp(470,380,ki).toFixed(1)}px;top:150px;width:${lerp(0,170,ki).toFixed(1)}px;height:190px;border-radius:22px;background:linear-gradient(135deg,rgba(255,255,255,.9),rgba(170,220,255,.65));box-shadow:0 0 40px rgba(170,220,255,.8),inset 0 0 0 3px rgba(255,255,255,.7)"></div>`;
  c+=EMO('🧊',120,405,30,`opacity:${eo((t-tm+0.1)/0.3).toFixed(3)}`)+EMO('🔒',100,410,360,`opacity:${eo(kg).toFixed(3)};transform:scale(${lerp(1.6,1,eo(kg)).toFixed(3)})`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tm+0.1)/0.3)+POP(kg);
  h+=V.chip(84,1388,'Хэл + төмөр = нэг мөс',(t-tg-0.1)/0.4,BLU,40);
  return h;
},
s4(t,d,si){
  const tu=W(si,'удаан'),ta=W(si,'амждаггүй');
  let h=TITLE(t+0.25,84,330,[['Мод дулааныг','lt',58,'',0.05],['Удаан дамжуулна','bd',80,`color:${GOLD}`,0.2]]);
  const kb=eo((t-tu+0.2)/0.6);
  const BAR=(y,lab,w,col)=>`<div class="bd" style="position:absolute;left:40px;top:${y}px;font-size:40px;line-height:1">${lab}</div><div style="position:absolute;left:250px;top:${y-6}px;width:${(w*kb).toFixed(1)}px;height:52px;border-radius:26px;background:${col};box-shadow:0 0 30px ${col}"></div>`;
  let c=LBL('Дулаан дамжуулах хурд')+BAR(130,'Төмөр',440,'#9FD4FF')+BAR(270,'Мод',72,'#C8894A');
  c+=`<div class="bd" style="position:absolute;left:${(250+440*kb+20).toFixed(0)}px;top:118px;font-size:44px;line-height:1;color:${ICE};opacity:${kb.toFixed(3)}">≈400×</div>`;
  c+=MARK(700,330,100,true,(t-ta+0.1)/0.3);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-ta+0.1)/0.3);
  h+=V.chip(84,1388,'Чийг хөлдөж амждаггүй',(t-ta-0.1)/0.4,GREEN,40);
  return h;
},
s5(t,d,si){
  const tb=W(si,'бүү'),tw=W(si,'бүлээн'),tl=W(si,'хайлуулаарай');
  const A=1-clamp((t-tw+0.3)/0.15);
  let h=TITLE(t+0.25,84,330,[['Наалдвал','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.25,84,398,[['Хүчээр бүү тат','bd',100,`color:${RED}`,0.2]])}</div>`;
  h+=TITLE(t-tw-0.12,84,402,[['Бүлээн ус асга','bd',100,`color:${GREEN}`,0]]);
  const kx=(t-tb+0.1)/0.3,kw=eo((t-tw+0.2)/0.4),melt=eo((t-tl+0.4)/1.0);
  let a=LBL('Буруу')+EMO('💪',190,125,120)+MARK(300,300,100,false,kx);
  let b=LBL('Зөв')+EMO('💧',150,145,70,`transform:translateY(${(Math.sin(GT*3)*8).toFixed(1)}px)`)+EMO('🧊',140,150,250,`opacity:${(1-melt).toFixed(3)};transform:scale(${lerp(1,.4,melt).toFixed(3)})`)+MARK(300,300,100,true,(t-tl+0.1)/0.3);
  h+=V.card(84,600,440,480,(t+0.1)/0.5,a,40,'overflow:hidden')+V.card(556,600,440,480,(t-tw+0.2)/0.45,b,40,'overflow:hidden');
  h+=POP(kx)+POP((t-tl+0.1)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#4FB6FF';scenes.hook.moodOp=.12;scenes.s1.mood='#4FB6FF';scenes.s1.moodOp=.1;scenes.s2.mood='#FF8A3D';scenes.s2.moodOp=.1;scenes.s3.mood='#2F8CFF';scenes.s3.moodOp=.12;scenes.s4.mood='#FFD23F';scenes.s4.moodOp=.09;scenes.s5.mood='#3BD16F';scenes.s5.moodOp=.09;
