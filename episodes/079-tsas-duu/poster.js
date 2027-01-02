// 079 «Гутал доорх цас яагаад шажигнадаг вэ?» Story structure (engine/storyreel.js). Film: L018.
// Above about -10 °C the snow under a boot melts a little and slides without a sound; colder than that the ice crystals rub and break, and we hear it (scientificamerican.com, cimss.ssec.wisc.edu/wxwise/squeak.html, livescience.com). Ulaanbaatar, mean of January: -21 °C (L018).
// Pictures: a felt boot on a block of snow, snow crystals, a thermometer of our own (real.py: Blender, light and leather from Poly Haven); a real photo of Ulaanbaatar in January (Orgio89, CC BY-SA 3.0). Sound: soft snow steps (sfx.py crunch).
{const IM=f=>'../episodes/079-tsas-duu/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,ORG='Orgio89 · CC BY-SA 3.0';
const CW=1000,CH0=600,CY=1138;
const ABS=(x,y,w,h,css='',q='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;${css}">${q}</div>`;
const CARD=(x,y,w,h,inner,tf='none',css='')=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;border-radius:56px;overflow:hidden;transform:${tf};box-shadow:0 50px 90px rgba(20,4,8,.6),0 0 0 2px rgba(255,226,210,.22);${css}">${inner}</div>`;
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const STRIP=(f,cols,rows,i,w,h,x,y,css='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;background:url(${IM(f)}) ${f1(-(i%cols)*w)}px ${f1(-(i/cols|0)*h)}px/${f1(w*cols)}px ${f1(h*rows)}px no-repeat;${css}"></div>`;
const FILL=(f,o=1)=>o<=0?'':`<img src="${IM(f)}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:${f3(o)}">`;
// two neighbouring pictures of a strip melt into each other (q = 3.4 → 60 % of picture 3, 40 % of picture 4)
const SOFT=(f,cols,rows,q,w,h,x,y)=>{const a=Math.floor(q+1e-6),r=q-a,n=cols*rows-1;return STRIP(f,cols,rows,Math.min(a,n),w,h,x,y)+(r>.02?STRIP(f,cols,rows,Math.min(a+1,n),w,h,x,y,`opacity:${f3(r)}`):'');};
// the boot: L = the moments it lands. Before the first one it hangs in the air (picture 0); between two steps it only lifts a little, so the print stays under it
const TREAD=(t,L)=>{if(!L.length||t<L[0])return 9*Math.pow(clamp((t-(L[0]??9)+.42)/.42),1.7);let j=0;L.forEach((x,i)=>{if(t>=x)j=i;});const n=L[j+1];if(n===undefined||t<n-.34)return 9;return t<n-.15?lerp(9,6,eio((t-n+.34)/.19)):lerp(6,9,ei((t-n+.15)/.15));};
const BOOT=(q,s=1.12,x=-51,y=785,css='')=>STRIP('boot.webp',5,2,Math.max(0,Math.min(9,Math.round(q))),1000*s,680*s,x,y,css);
const DUST=(t,t0,x,y,s=1)=>{const q=(t-t0)/.7;return q<=0||q>=1?'':`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;opacity:${f3(.9*(1-q))}">`+Array.from({length:22},(_,i)=>{const a=Math.PI*(1.06+.88*rnd(i,1)),v=(70+170*rnd(i,2))*s;return `<circle cx="${f1(x+Math.cos(a)*v*eo(q)*1.5+(i%2?1:-1)*60*s)}" cy="${f1(y+Math.sin(a)*v*.62*eo(q)+190*q*q*s)}" r="${f1((3+rnd(i,3)*6)*s)}" fill="#fff"/>`;}).join('')+'</svg>';};
const SAY=(t,t0,x,y,fs,r)=>{const k=spr(t-t0,.42,10),o=1-clamp((t-t0-.75)/.25);return k<=0||o<=0?'':`<div class="tag o" style="left:${x}px;top:${y}px;font-size:${fs}px;padding:.34em .7em .42em;transform:translate(-50%,-50%) rotate(${r}deg) scale(${f3(.4+.6*k)});opacity:${f3(o)}">шаж</div>`;};
const THERMO=(x,y,s,c)=>{const W0=300*s,H0=640*s,px=v=>v*s,top=px(THY(c)),bot=px(508);return ABS(x,y,W0,H0,'',`<img src="${IM('thermo.webp')}" style="position:absolute;left:0;top:0;width:100%">`+`<div style="position:absolute;left:${f1(px(THX)-px(7))}px;top:${f1(top)}px;width:${f1(px(14))}px;height:${f1(bot-top)}px;border-radius:${f1(px(7))}px ${f1(px(7))}px 0 0;background:linear-gradient(90deg,#8E1A10,#F2553A 32%,#D8331F 58%,#7E160D)"></div>`);};
const THX=144,THY=c=>236-c*5.67;                                     // where the glass tube and the degrees are in the picture (300 x 640)
window.EP=()=>STORYREEL({ask:[['Гутал доорх цас'],['Яагаад шажигнадаг',1],['вэ?']],pin:'Гутал доорх цас яагаад шажигнадаг вэ?',hs:190,
hero:a=>(t,st)=>{const L=st?[W('hook','Гутал')+.5,W('hook','цас')+.45,W('hook','шажигнадаг')+.1]:[99],g=t-CD();return BOOT(st?TREAD(t,L):0)+(st?L.map((x,i)=>DUST(t,x,612,1276)+SAY(t,x+.02,[862,300,842][i],[965,1000,1050][i],[74,66,82][i],[7,-8,5][i])).join(''):'');},
hook:{pop:[],hit:[W('hook','шажигнадаг')+.1],crunch:[W('hook','Гутал')+.48,W('hook','цас')+.43,W('hook','шажигнадаг')+.08]},
beats:a=>{const br=W('a','хугарч'),du=W('s1','Дулаан')-.1,ch=W('s1','чимээгүй')-.1,ur=W('s2','үрэгдэж')-.1,hu=W('s2','хугарч'),sh=W('s3','шажигнаж'),hs=W('s3','хасах')-.15,ud=W('s4','бараг')-.1,sj=W('s4','шажигнадаг');
return [
// the answer: a crystal breaks
a.B('a',{x:'none',pop:[.15],hit:[br+.1],crunch:[br]},t=>{const k=spr(t+.02,.72,7),q=7*eo(clamp((t-br)/.55));
 return a.HD(t,[[0,'Мөс хугардаг',a.CH('Хариулт')+'Гутал доор чинь']],{max:210})+(t<.5?BOOT(9,1.12,-51,785,`opacity:${f3(1-clamp(t/.3))}`):'')+CARD(540,CY+(1-k)*1000,CW,CH0,SOFT('flake.webp',4,2,q,CW,CH0,0,0))+SAY(t,br+.02,850,930,72,7);}),
// 1: a warm day: the crystal melts a little and slides without a sound
a.B('s1',{x:'none',pop:[.15,du+.1,ch+.1]},t=>{const k=spr(t+.02,.72,7),m=clamp((t-du-.15)/.35),q=3*eio(clamp((t-du-.35)/1.7));
 return a.HD(t,[[-9,'Мөс хугардаг','Гутал доор чинь'],[0,'Мөсөн талст',a.CH('1')+'Цас бол олон сая'],[du,'Хайлж гулсана','Дулаан өдөр гишгэхэд']],{max:210})
 +CARD(540,CY,CW,CH0,FILL('cold.jpg',1)+(m>0?ABS(0,0,CW,CH0,`opacity:${f3(m)}`,SOFT('melt.webp',4,1,q,CW,CH0,0,0)):''),`scale(${f3(.94+.06*clamp(k))})`)+PILL('чимээгүй',236,906,54,spr(t-ch,.5,9),'d');}),
// 2: colder than -10: it cannot melt, it breaks
a.B('s2',{x:'none',pop:[.15,ur+.1],hit:[hu+.1],crunch:[ur+.1,hu]},t=>{const r=clamp((t-ur)/(hu-ur)),sk=t>ur&&t<hu?Math.sin(t*70)*7*(1-r*.3):0,q=7*eo(clamp((t-hu)/.5)),m=clamp(t/.35);
 return a.HD(t,[[-9,'Хайлж гулсана','Дулаан өдөр гишгэхэд'],[0,'−10°-аас доош',a.CH('2')+'Хайлахаа больдог'],[ur,'Хугарч дуугарна','Талстууд үрэгдээд']],{max:205})
 +CARD(540,CY,CW,CH0,(m<1?SOFT('melt.webp',4,1,3,CW,CH0,0,0):'')+ABS(0,0,CW,CH0,`opacity:${f3(m)}`,SOFT('flake.webp',4,2,q,CW,CH0,sk,0)))+SAY(t,hu+.02,858,934,78,7);}),
// 3: so the boot is a thermometer
a.B('s3',{x:'none',pop:[hs+.1],hit:[hs+.35],crunch:[.35,sh]},t=>{const k=spr(t+.02,.72,7),g=spr(t-.15,.72,7),c=lerp(-3,-23,eio(clamp((t-hs)/.9)));
 return a.HD(t,[[-9,'Хугарч дуугарна','Талстууд үрэгдээд'],[0,'Чанга дуугарвал','Тэгэхээр гутал чинь'],[hs,'−10°-аас хүйтэн','Гадаа чинь']],{max:205})
 +(t<.5?CARD(540,CY+eio(clamp(t/.4))*1000,CW,CH0,SOFT('flake.webp',4,2,7,CW,CH0,0,0)):'')+BOOT(TREAD(t,[.35,sh]),.78,-4-(1-k)*900,862)+DUST(t,.35,452,1206,.78)+DUST(t,sh,452,1206,.78)+SAY(t,sh+.02,206,936,66,-7)+THERMO(760+(1-g)*500,826,.96,c);}),
// 4: Ulaanbaatar in January
a.B('s4',{x:'none',pop:[.15,ud+.1],crunch:[sj,sj+.5]},t=>{const k=spr(t+.02,.72,7),p=eio(clamp(t/5));
 return a.HD(t,[[-9,'−10°-аас хүйтэн','Гадаа чинь'],[0,'Бараг өдөр бүр','Улаанбаатарт өвөлдөө']],{max:210})+(t<.5?BOOT(9,.78,-4,862,`opacity:${f3(1-clamp(t/.3))}`)+ABS(0,0,1080,1920,`opacity:${f3(1-clamp(t/.3))}`,THERMO(760,826,.96,-23)):'')
 +CARD(540,CY+(1-k)*1000,CW,CH0,`<img src="${IM('ub.jpg')}" style="position:absolute;left:${f1(-60-330*p)}px;top:-30px;width:1456px">`)+PILL('1-р сарын дундаж <b>−21°</b>',540,1386,54,spr(t-ud,.5,9),'d')+CRED(ORG);}),
];}})();}
