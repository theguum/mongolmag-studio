// L006s — 9:16 summary of "Монгол төгрөг яагаад сулардаг вэ?"  — design v3 (engine/short3.html; "engine":"v3" in script.json)
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const POP=k=>(ap(k,0),'');
// ring chart inside a card: frac filled, colour, centre emoji
const RING=(cx,cy,r,sw,frac,k,col)=>{const C=2*Math.PI*r,f=frac*eo(clamp(k));
  return `<svg style="position:absolute;left:${cx-r-sw}px;top:${cy-r-sw}px;overflow:visible" width="${2*(r+sw)}" height="${2*(r+sw)}"><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${sw}"/><circle cx="${r+sw}" cy="${r+sw}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${r+sw} ${r+sw})" style="filter:drop-shadow(0 0 18px ${col})"/></svg>`};

Object.assign(scenes,{
hook(t,d,si){
  const tn=W(si,'өнөөдөр');
  const k=eio(clamp((t-tn-0.1)/2.2)),v=lerp(40,3545,k),h0=POP((t-tn)/0.3);
  let h=h0+TITLE(t+0.25,84,330,[['Төгрөг яагаад','lt',60,'',0.05],['сулардаг вэ?','bd',124,`color:${RED}`,0.15]]);
  h+=V.card(84,600,912,500,(t+0.1)/0.5,`<div class="meta" style="position:absolute;left:40px;top:30px;font-size:24px;opacity:${(1-k).toFixed(3)}">1992 оны дунд · албан ханш</div><div class="meta" style="position:absolute;left:40px;top:30px;font-size:24px;opacity:${k.toFixed(3)}">Өнөөдөр · 2025 оны дундаж</div>
    <div style="position:absolute;right:40px;top:40px;font-size:170px;line-height:1">💵</div>
    <div class="lt" style="position:absolute;left:44px;top:120px;font-size:60px">1 ам.доллар =</div>
    <div style="position:absolute;left:40px;top:180px;display:flow-root"><div class="bd" style="font-size:170px;line-height:1;white-space:nowrap;${V.grad(k>0.01?RED:GREEN)}">${V.num(v)}₮</div></div>
    <div class="bd" style="position:absolute;left:40px;top:380px;font-size:96px;line-height:1;${V.grad(RED)};opacity:${eo((t-tn-2.4)/0.4).toFixed(3)}">×88</div>
    <div class="lt" style="position:absolute;left:250px;top:410px;font-size:44px;opacity:${eo((t-tn-2.6)/0.4).toFixed(3)}">гучаад жилд</div>`,44);
  h+=POP((t-tn-2.4)/0.4);
  return h;
},
rate(t,d,si){
  const td=W(si,'долларын');
  let h=TITLE(t+0.25,84,330,[['Ханш гэдэг бол','lt',60,'',0.05],['Долларын үнэ','bd',104,`color:${GREEN}`,0.15]]);
  h+=V.emo(290,640,500,'💵',(t-td+0.2)/0.4,{glow:'rgba(60,200,110,.3)'});
  h+=POP((t-td+0.2)/0.4);
  return h;
},
export(t,d,si){
  const tc=W(si,'хятад');
  let h=TITLE(t+0.25,84,330,[['Экспортын 93% нь','lt',60,'',0.05],['Уул уурхай','bd',130,`color:${RED}`,0.15]]);
  h+=V.card(84,600,912,500,(t+0.1)/0.5,RING(456,250,170,52,0.933,(t-0.3)/1.6,RED)+`<div style="position:absolute;left:376px;top:170px;font-size:160px;line-height:1">⛏️</div><div class="meta" style="position:absolute;left:40px;top:30px;font-size:22px">2024 оны эхний 8 сар</div>`,44);
  h+=V.chip(84,1388,'🇨🇳 Тэдний ~92% нь Хятад руу',(t-tc+0.1)/0.4,RED,38);
  h+=POP((t-0.3)/0.4);
  return h;
},
fuel(t,d,si){
  const tr=W(si,'оросоос');
  let h=TITLE(t+0.25,84,330,[['Шатахууны ~95% нь','lt',60,'',0.05],['Оросоос','bd',130,`color:${RED}`,0.15]]);
  h+=V.emo(140,640,420,'⛽',(t+0.1)/0.45,{glow:'rgba(255,200,40,.25)'});
  h+=V.emo(620,760,260,'🇷🇺',(t-tr+0.2)/0.4,{bob:0});
  h+=POP((t-tr+0.2)/0.4);
  return h;
},
cycle(t,d,si){
  const ti=W(si,'импортын'),tf=W(si,'инфляц');
  let h=TITLE(t+0.25,84,330,[['Төгрөг суларвал','lt',60,'',0.05],['Үнэ өснө','bd',130,`color:${RED}`,0.15]]);
  [['🛒','Импортын бараа',ti],['📈','Инфляц өснө',tf]].forEach(([e,l,at],i)=>{h+=POP((t-at+0.2)/0.4);
    h+=V.card(84,620+i*240,912,210,(t-at+0.2)/0.4,`<div style="position:absolute;left:36px;top:36px;font-size:140px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:220px;top:76px;font-size:50px;line-height:1;white-space:nowrap">${l}</div><div class="bd" style="position:absolute;right:46px;top:48px;font-size:110px;line-height:1;${V.grad(RED)}">↑</div>`,40);});
  return h;
},
crisis(t,d,si){
  const th=W(si,'хорин'),tr=W(si,'хоёр');
  let h=TITLE(t+0.25,84,330,[['2016 оны 8-р сар','lt',60,'',0.05],['23 өдөр унав','bd',110,`color:${RED}`,0.15]]);
  let g='';for(let i=0;i<23;i++){const k=(t-th-i*0.07)/0.25;g+=POP(k)+`<div style="position:absolute;left:${40+(i%6)*140}px;top:${40+Math.floor(i/6)*96}px;width:118px;height:80px;border-radius:18px;background:linear-gradient(180deg,#ff6a5a,${RED});box-shadow:0 0 22px ${RED}66;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:800;opacity:${eo(k).toFixed(3)};transform:translateY(${((1-eo(k))*10).toFixed(1)}px)">↓</div>`;}
  h+=V.card(84,580,912,520,(t+0.1)/0.5,g,44);
  h+=V.chip(84,1388,'1 $ = 2 272₮ · тухайн үеийн дээд',(t-tr+0.1)/0.4,RED,38);
  return h;
},
mirror(t,d,si){
  const tt=W(si,'толь');
  let h=TITLE(t+0.25,84,330,[['Ханш бол эдийн засгийн','lt',60,'',0.05],['Толь','bd',150,`color:${GOLD}`,0.15]]);
  h+=V.emo(270,660,540,'🪞',(t-tt+0.4)/0.5,{glow:'rgba(255,210,60,.28)'});
  h+=POP((t-tt+0.4)/0.5);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 7 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);}
});
scenes.hook.mood='#3BD16F';scenes.hook.moodOp=.1;scenes.export.mood='#B8860B';scenes.export.moodOp=.12;scenes.crisis.mood='#C00000';scenes.crisis.moodOp=.2;scenes.mirror.mood='#FFB02E';scenes.mirror.moodOp=.12;
