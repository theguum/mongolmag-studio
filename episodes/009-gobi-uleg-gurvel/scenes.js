// №009 Зодолдож байгаад чулуужсан хоёр үлэг гүрвэл  — design v3 (engine/short3.html)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',SAND='#E8C98A',ORG='#FF8A3D';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
const CAP=(tx,y,k,fs=38,col='#fff')=>`<div class="bd" style="position:absolute;left:40px;right:30px;top:${y}px;font-size:${fs}px;line-height:1.12;color:${col};opacity:${eo(k).toFixed(3)}">${tx}</div>`;
// the two fighters, locked together. stone 0..1 turns them to rock; shake = fight intensity
const DUEL=(x,y,s,stone,shake)=>{const a=Math.sin(GT*17)*5*shake,b=Math.sin(GT*19+1)*5*shake,f=`filter:grayscale(${stone.toFixed(2)}) sepia(${(stone*.55).toFixed(2)}) brightness(${lerp(1,.82,stone).toFixed(2)}) drop-shadow(0 10px 16px rgba(0,0,0,.45))`;
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s*1.72}px;height:${s}px"><div style="position:absolute;left:0;top:0;font-size:${s}px;line-height:1;transform:translate(${a.toFixed(1)}px,${(-Math.abs(a)).toFixed(1)}px) scaleX(-1);${f}">🦖</div><div style="position:absolute;left:${s*.72}px;top:${s*.12}px;font-size:${s*.88}px;line-height:1;transform:translate(${(-b).toFixed(1)}px,${(-Math.abs(b)*.6).toFixed(1)}px);${f}">🦕</div></div>`};

Object.assign(scenes,{
hook(t,d,si){
  const tz=W(si,'зодолдож'),ty=W(si,'яг'),tc=W(si,'чулуужжээ');
  const A=1-clamp((t-tc+0.3)/0.15),st=eo((t-tc+0.15)/0.7);
  let h=TITLE(t+0.4,84,330,[['80 сая жилийн өмнө','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.4,84,398,[['Зодолдож байв','bd',96,`color:${RED}`,0.2]])}</div>`;
  h+=TITLE(t-tc-0.12,84,402,[['Чулуужжээ','bd',110,`color:${SAND}`,0]]);
  let c=LBL('Хоёр үлэг гүрвэл')+DUEL(170,110,330,st,1-st);
  c+=EMO('💥',120,400,60,`opacity:${((1-st)*(.6+.4*Math.sin(GT*9))).toFixed(3)}`);
  h+=V.card(84,600,912,480,(t+0.6)/0.5,c,44,'overflow:hidden')+POP((t-tc+0.1)/0.3);
  h+=V.chip(84,1176,'Яг тэр чигээрээ',(t-ty+0.1)/0.35,GOLD,44);
  return h;
},
s1(t,d,si){
  const ty=W(si,'мянга'),tg=W(si,'говиос');
  let h=TITLE(t+0.25,84,330,[['Монголын говиос олсон','lt',54,'',0.05],['1971 он','bd',130,`color:${GOLD}`,0.2]]);
  const k=eo((t-tg+0.3)/0.5);
  let c=LBL('Өмнөговь')+EMO('🏜️',300,60,110)+EMO('⛏️',170,430,90,`transform:rotate(${(Math.sin(GT*6)*14).toFixed(1)}deg);transform-origin:80% 80%`)+EMO('🦴',170,640,250,`opacity:${k.toFixed(3)};transform:scale(${lerp(.4,1,k).toFixed(3)})`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tg+0.3)/0.3);
  h+=V.chip(84,1388,'🇵🇱 🇲🇳 Польш–Монголын экспедиц',(t-ty-0.3)/0.4,BLU,38);
  return h;
},
s2(t,d,si){
  const th=W(si,'хумсаа'),tn=W(si,'нөгөөх'),tx=W(si,'хазсан'),te=W(si,'хэвээрээ');
  let h=TITLE(t+0.25,84,330,[['Яг тулааны дунд','lt',58,'',0.05],['Хумс ба шүд','bd',104,`color:${RED}`,0.2]]);
  let a=LBL('Велоцираптор')+EMO('🦖',220,110,80,'transform:scaleX(-1)')+CAP('Хумсаа хүзүүнд нь зоосон',330,(t-th+0.1)/0.4,36);
  let b=LBL('Протоцератопс')+EMO('🦕',220,110,80)+CAP('Түүний гарыг хазсан',330,(t-tx+0.1)/0.4,36);
  h+=V.card(84,600,440,480,(t+0.1)/0.5,a,40,'overflow:hidden')+V.card(556,600,440,480,(t-tn+0.2)/0.45,b,40,'overflow:hidden');
  h+=POP((t-th+0.1)/0.3)+POP((t-tx+0.1)/0.3)+V.chip(84,1388,'Хоёулаа суллаагүй',(t-te)/0.4,GOLD,40);
  return h;
},
s3(t,d,si){
  const tm=W(si,'манхан'),ts=W(si,'шуурга'),tb=W(si,'булсан'),te=W(si,'эрдэмтэд');
  let h=TITLE(t+0.25,84,330,[['Хормын дотор','lt',58,'',0.05],['Элсэнд булагдсан','bd',80,`color:${SAND}`,0.2]]);
  const sd=eo((t-tb+1.4)/1.8),H=lerp(40,372,sd);
  let c=DUEL(250,170,240,0,1-sd);
  c+=`<div style="position:absolute;left:-20px;right:-20px;bottom:0;height:${H.toFixed(1)}px;border-radius:${lerp(120,30,sd).toFixed(0)}px ${lerp(60,30,sd).toFixed(0)}px 0 0;background:linear-gradient(180deg,#F0D49A,#C99B55 60%,#8E6A35);box-shadow:0 -10px 40px rgba(240,200,120,.35)"></div>`;
  c+=`<div class="bd" style="position:absolute;left:40px;top:36px;font-size:34px;opacity:${eo((t-tm+0.1)/0.4).toFixed(3)}">⛰️ Манхан нурсан</div><div class="bd" style="position:absolute;right:40px;top:36px;font-size:34px;opacity:${eo((t-ts+0.1)/0.4).toFixed(3)}">🌪️ эсвэл шуурга</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tm+0.1)/0.3)+POP((t-ts+0.1)/0.3)+POP((t-tb)/0.3);
  h+=V.chip(84,1388,'гэж эрдэмтэд үздэг',(t-te)/0.4,BLU,40);
  return h;
},
s4(t,d,si){
  const tx=W(si,'ясыг'),ts=W(si,'сая');
  let h=TITLE(t+0.25,84,330,[['Говийн хуурай элс','lt',58,'',0.05],['Ясыг хадгална','bd',100,`color:${GOLD}`,0.2]]);
  const k=eo((t-tx+0.3)/0.5);
  let c=LBL('Говь')+EMO('🏜️',250,60,130)+EMO('🦴',230,360,140,`opacity:${k.toFixed(3)};transform:rotate(${lerp(-30,-8,k).toFixed(1)}deg)`)+EMO('✨',110,650,90,`opacity:${(k*(.5+.5*Math.sin(GT*5))).toFixed(3)}`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tx+0.3)/0.3);
  h+=V.chip(84,1388,'Сая сая жил',(t-ts)/0.4,GOLD,44);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#C9862B';scenes.hook.moodOp=.14;scenes.s1.mood='#C9862B';scenes.s1.moodOp=.12;scenes.s2.mood='#C00000';scenes.s2.moodOp=.12;scenes.s3.mood='#C9862B';scenes.s3.moodOp=.14;scenes.s4.mood='#FFD23F';scenes.s4.moodOp=.09;
