// 077 «Цас ороогүй байхад яагаад зуд болдог вэ?» Story structure (engine/storyreel.js). No film.
// In winter the animals eat snow instead of drinking. Black zud: no snow, the water is frozen; white zud: the snow is too deep to reach the grass; iron zud: the snow thaws and freezes to ice over the grass (UNDRR hazard profile MH0041).
// Pictures: one block of steppe in three winters, the camera never moves, so one melts into the other (real.py: Blender, ground, wool and light from Poly Haven).
{const IM=f=>'../episodes/077-har-zud/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const PW=1080,PH=648,PX=0,PY=806;                                        // where the block of steppe stands
const ABS=(x,y,w,h,css='',q='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;${css}">${q}</div>`;
const CARD=(x,y,w,h,inner,tf='none',css='')=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;border-radius:48px;overflow:hidden;transform:${tf};box-shadow:0 40px 70px rgba(20,4,8,.55),0 0 0 2px rgba(255,226,210,.22);${css}">${inner}</div>`;
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const STRIP=(f,cols,rows,i,w,h,x,y,css='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;background:url(${IM(f)}) ${f1(-(i%cols)*w)}px ${f1(-(i/cols|0)*h)}px/${f1(w*cols)}px ${f1(h*rows)}px no-repeat;${css}"></div>`;
const LAND=(f,o=1)=>o<=0?'':`<img src="${IM(f+'.webp')}" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;opacity:${f3(o)}">`;
const EAT=(t,o=1)=>o<=0?'':STRIP('eat.webp',4,2,((Math.floor(t*7)%8)+8)%8,PW,PH,PX,PY,`opacity:${f3(o)}`);
// a label with a short line to what it names
const TIP=(tx,x,y,tx2,ty2,k,fs=46,c='d')=>k<=0?'':`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;opacity:${f3(clamp(k*2))}"><line x1="${x}" y1="${y}" x2="${f1(lerp(x,tx2,clamp(k)))}" y2="${f1(lerp(y,ty2,clamp(k)))}" stroke="#FFF3E6" stroke-width="5" stroke-linecap="round"/><circle cx="${tx2}" cy="${ty2}" r="${f1(11*clamp(k))}" fill="#FFF3E6"/></svg>`+PILL(tx,x,y,fs,k,c);
const FLAKES=(t,o)=>o<=0?'':`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;opacity:${f3(o)};-webkit-mask-image:linear-gradient(transparent 830px,#000 900px,#000 1330px,transparent 1440px)">`+Array.from({length:70},(_,i)=>{const r=3+rnd(i,1)*6,y=830+((rnd(i,2)*640+t*(150+120*rnd(i,3)))%640),x=(rnd(i,4)*1180-50+Math.sin(t*1.3+i)*26+t*30)%1120;return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff" opacity="${f3(.55+.45*rnd(i,5))}"/>`;}).join('')+'</svg>';
const MARK=(ok,x,y,k)=>k<=0?'':`<svg width="92" height="92" viewBox="0 0 24 24" style="position:absolute;left:${f1(x-46)}px;top:${f1(y-46)}px;transform:scale(${f3(k)});filter:drop-shadow(0 8px 14px rgba(20,4,8,.5))"><circle cx="12" cy="12" r="11" fill="${ok?'#FFF3E6':'#2A0E12'}"/><path d="${ok?'M6.8 12.6l3.5 3.5 7-7.6':'M8 8l8 8M16 8l-8 8'}" stroke="${ok?'#E4482A':'#FFD9C8'}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
window.EP=()=>STORYREEL({ask:[['Цас ороогүй байхад'],['Яагаад зуд',1],['болдог вэ?']],pin:'Цас ороогүй байхад яагаад зуд болдог вэ?',hs:210,
hero:a=>(t,st)=>LAND('bare')+(st?TIP('цас алга',250,1390,330,1262,spr(t-W('hook','ороогүй')+.05,.5,9),50)+PILL('?',892,934,104,spr(t-W('hook','зуд')+.05,.45,9),'o'):''),
hook:{pop:[W('hook','ороогүй'),W('hook','зуд')],hit:[W('hook','зуд')+.1]},
beats:a=>{const id=W('a','идэж')-.1,go=W('s1','Гол')-.02,tsa=W('s1','цас')-.1,ma=W('s1','мал')-.1,hz=W('s1','хар')-.15,ov=W('s2','доорх')-.1,hy=W('s3','хайлаад'),ms=W('s3','Өвс')-.05,og=W('s4','огт')-.1,he=W('s4','хэт')-.1,ay=W('s4','аюултай')-.1;
return [
// the answer: snow is their water
a.B('a',{x:'none',pop:[.1],hit:[id+.1]},t=>a.HD(t,[[0,'Цас иддэг',a.CH('Хариулт')+'Мал өвөлдөө ус уухын оронд']],{max:230})+LAND('bare',1-clamp((t-.1)/.4))+EAT(t,clamp(t/.4))+FLAKES(t,.9*clamp(t/.3)*(1-clamp((t-1.6)/.8)))),
// 1: black zud
a.B('s1',{x:'none',pop:[go+.15,tsa+.1,hz+.1],hit:[hz+.3]},t=>{const k=clamp((t-.05)/.5);
 return a.HD(t,[[-9,'Цас иддэг','Мал өвөлдөө ус уухын оронд'],[0,'Уух ус алга',a.CH('1')+'Гол хөлдөж, цас ороогүй'],[hz,'Хар зуд','Мал цангаж турна']],{max:220})
 +EAT(0,1-k)+LAND('bare',clamp(k*1.6))+TIP('гол хөлдсөн',806,946,738,1122,spr(t-go-.2,.5,9))+TIP('цас алга',250,1390,330,1262,spr(t-tsa,.5,9));}),
// 2: white zud
a.B('s2',{x:'none',pop:[.15,ov+.1],hit:[.5]},t=>{const k=eio(clamp((t-.05)/.9));
 return a.HD(t,[[-9,'Хар зуд','Мал цангаж турна'],[0,'Цагаан зуд',a.CH('2')+'Цас хэт зузаан']],{max:215})+LAND('bare',1-clamp((k-.6)/.4))+LAND('white',k)+FLAKES(t,clamp(t/.25)*(1-clamp((t-1.9)/1)))+TIP('өвс доор нь',262,1392,392,1300,spr(t-ov,.5,9));}),
// 3: iron zud
a.B('s3',{x:'none',pop:[.15,ms+.1],hit:[.6]},t=>{const k=eio(clamp((t-hy+.1)/1));
 return a.HD(t,[[-9,'Цагаан зуд','Цас хэт зузаан'],[0,'Төмөр зуд',a.CH('3')+'Хайлаад буцаад хөлдвөл']],{max:215})+LAND('white',1-clamp((k-.5)/.5))+LAND('iron',clamp(k*1.4))+TIP('өвс мөсөн доор',290,1392,420,1290,spr(t-ms,.5,9));}),
// 4: just enough snow
a.B('s4',{x:'none',pop:[.2,og+.1,he+.1,ay+.1],hit:[ay+.2]},t=>{const L=[['bare','огт үгүй',og,0,204],['eat','тэнцүү',ay,1,540],['white','хэт их',he,0,876]];
 return a.HD(t,[[-9,'Төмөр зуд','Хайлаад буцаад хөлдвөл'],[0,'Тэнцүүхэн цас','Малчинд хэрэгтэй нь']],{max:215})
 +L.map(([f,n,w,ok,x],i)=>{const k=spr(t+.02-i*.1,.72,7),y=1092+(1-k)*1000,z=f==='eat'?STRIP('eat.webp',4,2,((Math.floor(t*7)%8)+8)%8,600,360,-84,44):`<img src="${IM(f+'.webp')}" style="position:absolute;left:-84px;top:44px;width:600px">`;
  return CARD(x,y,316,424,z,'none','background:radial-gradient(420px 380px at 50% 30%,#7E2B1B,#3A141A 72%,#250D15)')+PILL(n,x,1362,50,spr(t-.35-i*.1,.5,9),ok?'o':'d')+MARK(ok,x+108,y-166,spr(t-w,.45,10));}).join('');}),
];}})();}
