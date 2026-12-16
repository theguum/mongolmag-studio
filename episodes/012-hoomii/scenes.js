// №012 Нэг хүн хоёр дуу зэрэг гаргаж чадах уу? (хөөмий)  — design v3 (engine/short3.html)
const RED='#FF1F1F',GOLD='#FFD23F',BLU='#4FB6FF',GREEN='#3BD16F',ORG='#FF8A3D',VIO='#A77BFF';
const POP=k=>(ap(k,0),'');
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const EMO=(e,s,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45));${extra}">${e}</div>`;
// a travelling sound wave inside a card: from x to x+w around y; amp, wavelength, colour, stroke, opacity
const WAVE=(x,y,w,amp,wl,col,sw,op,sp=3)=>{let d='';for(let i=0;i<=w;i+=6){const env=Math.min(1,i/60,(w-i)/60),yy=y+Math.sin(i/wl*6.283-GT*sp)*amp*env;d+=(i?'L':'M')+(x+i)+','+yy.toFixed(1);}
  return `<svg style="position:absolute;left:0;top:0;overflow:visible;opacity:${clamp(op).toFixed(3)}" width="912" height="480"><path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 12px ${col})"/></svg>`};
// the sound spectrum: one tall base tone + overtones. show = how many bars are in (0..9), base = glow of the base tone, pick = boost of overtone #6
const SPECT=(show,base,pick)=>{const H=[250,150,170,120,140,100,120,80,70];let s='';
  H.forEach((h0,i)=>{const k=eo(clamp(show-i)),hot=i==6,h=(hot?lerp(h0,300,pick):h0*(i&&pick?lerp(1,.55,pick):1))*k*(1+(i==0?.05*base:0)*Math.sin(GT*7)),col=i==0?BLU:hot&&pick>.05?GOLD:'#aab2c2',x=90+i*86;
    s+=`<div style="position:absolute;left:${x}px;bottom:96px;width:54px;height:${h.toFixed(1)}px;border-radius:14px 14px 6px 6px;background:linear-gradient(180deg,color-mix(in srgb,${col} 70%,#fff),${col});opacity:${(k*(i==0||hot&&pick>.05?1:lerp(.8,.4,Math.max(base,pick)))).toFixed(3)};box-shadow:0 0 ${i==0?30*base:hot?40*pick:0}px ${col}"></div>`;});
  return s+`<div style="position:absolute;left:70px;right:70px;bottom:90px;height:4px;border-radius:2px;background:rgba(255,255,255,.3)"></div><div class="bd" style="position:absolute;left:60px;bottom:36px;font-size:30px;color:${BLU};white-space:nowrap">Суурь дуу</div><div class="lt" style="position:absolute;left:300px;bottom:38px;font-size:30px;white-space:nowrap;opacity:${clamp(show-1).toFixed(3)}">Өнгө аясууд →</div>`};

Object.assign(scenes,{
hook(t,d,si){
  const th=W(si,'хоёр'),tm=W(si,'хөөмийч'),tc=W(si,'чадна');
  const A=1-clamp((t-tc+0.3)/0.15);
  let h=TITLE(t+0.4,84,330,[['Нэг хүн нэгэн зэрэг','lt',58,'',0.05]]);
  h+=`<div class="a" style="left:0;top:0;opacity:${A.toFixed(3)}">${TITLE(t+0.4,84,398,[['Хоёр дуу?','bd',124,`color:${GOLD}`,0.2]])}</div>`;
  h+=TITLE(t-tc-0.12,84,402,[['Хөөмийч чадна','bd',96,`color:${GREEN}`,0]]);
  let c=LBL('Нэг хоолой · хоёр дуу')+EMO('😮',210,50,140)+WAVE(300,170,560,34,70,GOLD,7,(t+0.6)/0.5,5)+WAVE(300,330,560,56,230,BLU,13,(t+0.6)/0.5,2.4);
  c+=`<div class="bd" style="position:absolute;right:44px;top:76px;font-size:32px;color:${GOLD}">Шүгэл</div><div class="bd" style="position:absolute;right:44px;top:400px;font-size:32px;color:${BLU}">Бүдүүн дуу</div>`;
  h+=V.card(84,600,912,480,(t+0.6)/0.5,c,44,'overflow:hidden')+POP((t-th)/0.3)+POP((t-tc)/0.3);
  h+=V.chip(84,1176,'🇲🇳 Хөөмий',(t-tm+0.1)/0.35,GOLD,44);
  return h;
},
s1(t,d,si){
  const tn=W(si,'нэг'),to=W(si,'олон'),tz=W(si,'зэрэг');
  let h=TITLE(t+0.25,84,330,[['Нэг авианы дотор','lt',58,'',0.05],['Олон өнгө аяс','bd',98,`color:${BLU}`,0.2]]);
  const show=clamp((t-tn+0.2)/0.3)+clamp((t-to+0.2)/1.0)*8;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,LBL('Хүний хоолойн авиа')+SPECT(show,0,0),44,'overflow:hidden')+POP((t-tn+0.2)/0.3)+POP((t-to+0.2)/0.3);
  h+=V.chip(84,1388,'Бүгд зэрэг дуугарна',(t-tz)/0.4,BLU,40);
  return h;
},
s2(t,d,si){
  const tb=W(si,'бүдүүн');
  let h=TITLE(t+0.25,84,330,[['Хоолойгоо шахаж','lt',58,'',0.05],['Бүдүүн суурь дуу','bd',80,`color:${BLU}`,0.2]]);
  const b=eo((t-tb+0.3)/0.5);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,LBL('1-р алхам')+SPECT(9,b,0)+WAVE(60,120,790,22*b,240,BLU,10,b*.9,2.4),44,'overflow:hidden')+POP((t-tb+0.3)/0.3);
  h+=V.chip(84,1388,'Нам, бүдүүн дуу',(t-tb)/0.4,BLU,40);
  return h;
},
s3(t,d,si){
  const tx=W(si,'хэл'),tu=W(si,'уруулаараа'),tn=W(si,'нэг'),ts=W(si,'шүгэл');
  let h=TITLE(t+0.25,84,330,[['Хэл, уруулаараа','lt',58,'',0.05],['Нэгийг тодруулна','bd',80,`color:${GOLD}`,0.2]]);
  const p=eo((t-tn+0.2)/1.2);
  let c=LBL('2-р алхам')+SPECT(9,1-p*.6,p)+EMO('👅',96,700,36,`opacity:${eo((t-tx+0.1)/0.3).toFixed(3)}`)+EMO('👄',96,800,36,`opacity:${eo((t-tu+0.1)/0.3).toFixed(3)}`);
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tx+0.1)/0.3)+POP((t-tu+0.1)/0.3)+POP((t-tn+0.2)/0.3);
  h+=V.chip(84,1388,'Шүгэл мэт тод сонсогдоно',(t-ts)/0.4,GOLD,40);
  return h;
},
s4(t,d,si){
  const tb=W(si,'бүдүүн'),ts=W(si,'шүгэлдэх'),tz=W(si,'зэрэг');
  let h=TITLE(t+0.25,84,330,[['Тиймээс бид','lt',58,'',0.05],['Хоёуланг сонсоно','bd',80,`color:${GREEN}`,0.2]]);
  const W2=(amp,wl,col,sw,sp)=>{let d2='';for(let i=0;i<=360;i+=6){const env=Math.min(1,i/50,(360-i)/50);d2+=(i?'L':'M')+(40+i)+','+(250+Math.sin(i/wl*6.283-GT*sp)*amp*env).toFixed(1);}return `<svg style="position:absolute;left:0;top:0;overflow:visible" width="440" height="480"><path d="${d2}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" style="filter:drop-shadow(0 0 12px ${col})"/></svg>`};
  let a=LBL('Бүдүүн дуу')+W2(70,200,BLU,14,2.4)+`<div class="bd" style="position:absolute;left:0;right:0;top:384px;text-align:center;font-size:40px;color:${BLU}">Суурь</div>`;
  let b=LBL('Шүгэлдэх аялгуу')+W2(40,52,GOLD,7,5)+`<div class="bd" style="position:absolute;left:0;right:0;top:384px;text-align:center;font-size:40px;color:${GOLD}">Өнгө аяс</div>`;
  h+=V.card(84,600,440,480,(t-tb+0.3)/0.45,a,40,'overflow:hidden')+V.card(556,600,440,480,(t-ts+0.3)/0.45,b,40,'overflow:hidden');
  h+=V.chip(84,1388,'👂 Нэгэн зэрэг',(t-tz)/0.4,GREEN,42);
  return h;
},
s5(t,d,si){
  const tu=W(si,'юнеско'),tb=W(si,'бүртгэлтэй');
  let h=TITLE(t+0.25,84,330,[['Монгол хөөмий','lt',58,'',0.05],['ЮНЕСКО-гийн өв','bd',92,`color:${GOLD}`,0.2]]);
  const k=eo((t-tu+0.3)/0.5);
  let c=LBL('Соёлын биет бус өв')+EMO('🏛️',220,70,130,`opacity:${k.toFixed(3)}`)+`<div class="bd" style="position:absolute;left:350px;top:130px;font-size:170px;line-height:1;color:${GOLD};text-shadow:0 0 40px rgba(255,210,60,.4);opacity:${k.toFixed(3)}">2010</div><div class="lt" style="position:absolute;left:356px;top:316px;font-size:36px;white-space:nowrap;opacity:${eo((t-tb+0.2)/0.4).toFixed(3)}">онд бүртгэгдсэн</div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44,'overflow:hidden')+POP((t-tu+0.3)/0.3);
  h+=V.chip(84,1388,'🇲🇳 Монголын уламжлалт урлаг',(t-tb)/0.4,GOLD,38);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ мэдлэг','МонголМааг','💡']);},
});
scenes.hook.mood='#FFD23F';scenes.hook.moodOp=.1;['s1','s2'].forEach(k=>{scenes[k].mood='#2F8CFF';scenes[k].moodOp=.12;});scenes.s3.mood='#FFD23F';scenes.s3.moodOp=.1;scenes.s4.mood='#3BD16F';scenes.s4.moodOp=.09;scenes.s5.mood='#FFD23F';scenes.s5.moodOp=.1;
