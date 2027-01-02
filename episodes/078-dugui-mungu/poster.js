// 078 «Төгрөг, иен, юань, вон. Дөрвүүлээ яагаад нэг утгатай вэ?» Story structure (engine/storyreel.js). Film: L006.
// 圓 = round; Spanish and Mexican silver dollars were called «silver rounds» (銀圓) in China; yuan, yen and won are three readings of that one character. Tögrög = round thing, circle; the name of the money since December 1925; «төгрөг сар» = full moon.
// Pictures: four silver coins of our own design (real.py: Blender, light from Poly Haven); a real 8 reales of 1796 with the marks of Chinese money testers (Joe deSousa, CC0); full moon (Gregory H. Revera, CC BY-SA 3.0).
{const IM=f=>'../episodes/078-dugui-mungu/img/'+f,DSP="font-family:'Inter Display';",CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const DES='Joe deSousa · CC0',REV='Gregory H. Revera · CC BY-SA 3.0';
const CW=1000,CH0=600,CY=1138,NIGHT='background:radial-gradient(900px 620px at 60% 20%,#7E2B1B,#3A141A 62%,#250D15)';
const ABS=(x,y,w,h,css='',q='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;${css}">${q}</div>`;
const CARD=(x,y,w,h,inner,tf='none',css='')=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;border-radius:56px;overflow:hidden;transform:${tf};box-shadow:0 50px 90px rgba(20,4,8,.6),0 0 0 2px rgba(255,226,210,.22);${css}">${inner}</div>`;
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const IMG=(f,w,x,y,css='')=>`<img src="${IM(f)}" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;${css}">`;
// one of our coins (16 pictures, one swing to and fro; the light runs over it): (x,y) = its middle, w = its width on the screen; q = picture, 0 = faces us; between two pictures the next one fades in
const COIN=(f,q,x,y,w,css='')=>{const W0=w*1.345,H0=W0*440/420,a=Math.floor(q+1e-6),r=q-a,ONE=(i,o)=>{i=((i%16)+16)%16;return `<div class="a" style="inset:0;background:url(${IM('coin-'+f+'.webp')}) ${f1(-(i%4)*W0)}px ${f1(-(i>>2)*H0)}px/${f1(W0*4)}px ${f1(H0*4)}px no-repeat;opacity:${f3(o)}"></div>`;};
 return `<div class="a" style="left:${f1(x-W0/2)}px;top:${f1(y-H0*.497)}px;width:${f1(W0)}px;height:${f1(H0)}px;${css}">${ONE(a,1)}${r>.02?ONE(a+1,r):''}</div>`;};
const SW=(t,t0,d=1)=>{const p=clamp((t-t0)/d);return 16*p*p*(3-2*p);};                          // one swing from t0 on, d seconds long
const SET=[['mnt','төгрөг'],['jpy','иен'],['cny','юань'],['krw','вон']],POS=[[196,1022],[424,1238],[656,1022],[884,1238]];
const RING=(x,y,r,q,w=14,c='#FF6A3D')=>q<=0?'':`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${f1(2*Math.PI*r*clamp(q))} 9999" transform="rotate(-90 ${f1(x)} ${f1(y)})"/></svg>`;
window.EP=()=>STORYREEL({ask:[['Төгрөг, иен, юань, вон'],['Нэг утгатай',1],['Яагаад вэ?']],pin:'Төгрөг, иен, юань, вон яагаад нэг утгатай вэ?',hs:190,
// four coins; each one hops when it is named
hero:a=>(t,st)=>{const ws=st?['Төгрөг','иен','юань','вон'].map(w=>W('hook',w)):[9,9,9,9];return SET.map(([f],i)=>{const q=clamp((t-ws[i]+.05)/.55),h=Math.sin(Math.PI*q),g=t-CD();return COIN(f,st?SW(t,ws[i]-.05,1.1):SW(g,-2.7+i*.3,1.1),POS[i][0],POS[i][1]-h*34,330,`transform:scale(${f3(1+.06*h)})`);}).join('');},
hook:{pop:['Төгрөг','иен','юань','вон'].map(w=>W('hook',w)),hit:[W('hook','утгатай')]},
beats:a=>{const du=W('a','дугуй')-.1,hy=W('s1','Хятадууд')-.15,ix=W('s1','мөнгөн')+.1,mu=W('s1','мөнгөн',2)-.1,yu=W('s2','юань')-.12,ye=W('s2','иен')-.12,wo=W('s2','вон')-.12,hz=W('s2','ханзыг')-.15,to=W('s3','төгрөг')-.15,ch=W('s3','ч')-.1,ta=W('s4','Тэргэл')-.05,sr=W('s4','төгрөг')-.1;
return [
// the answer: a ring is drawn round every coin
a.B('a',{x:'none',pop:[.1,du],hit:[du+.25]},t=>{const k=eio(clamp((t+.02)/.5));
 return a.HD(t,[[0,'Дугуй',a.CH('Хариулт')+'Дөрвүүлээ гэсэн үг']],{max:230})+SET.map(([f,n],i)=>{const x=lerp(POS[i][0],[290,790][i%2],k),y=lerp(POS[i][1],[996,1290][i>>1],k),w=lerp(330,246,k),q=eo(clamp((t-du-i*.09)/.5));return COIN(f,SW(t,du-.1+i*.09,1),x,y,w)+RING(x,y,w*.5+17,q,13);}).join('');}),
// 1: the real Spanish silver coin; the small stamps on it are Chinese
a.B('s1',{x:'none',pop:[.15,1.1,hy+.1],hit:[mu+.15]},t=>{const k=spr(t+.02,.72,7),g=eio(clamp((t-hy)/.6)),r=(1-k)*-50,tilt=Math.sin(t*1.5)*7,m=spr(t-hy-.15,.5,9);
 const R0=(f,x,y,w,d)=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-w/2)}px;width:${f1(w)}px;height:${f1(w)}px;transform:perspective(1500px) rotateY(${f1(tilt+d)}deg) rotateZ(${f1(r)}deg);filter:drop-shadow(${f1(14-tilt)}px 34px 30px rgba(10,2,6,.62))"><img src="${IM(f)}" style="width:100%;height:100%"></div>`;
 return a.HD(t,[[-9,'Дугуй','Дөрвүүлээ гэсэн үг'],[0,'Испани мөнгө',a.CH('1')+'Эрт цагт Азид ирсэн'],[hy+.05,'Мөнгөн дугуй','Хятадууд нэрлэхдээ']],{max:205})
 +R0('real-back.webp',lerp(792,830,g)+(1-k)*900,lerp(1180,1216,g),lerp(440,400,g),-6)+R0('real-front.webp',lerp(352,300,g)-(1-k)*900,lerp(1112,1110,g),lerp(520,480,g),6)
 +PILL('1796 он',540,1392,48,spr(t-1.1,.5,9)*(1-clamp((t-hy)/.2)),'d')+RING(420,892,36,eo(clamp((t-ix)/.4))*(t<hy?1:0),9)+PILL('Хятад шалгагчийн тамга',726,886,42,spr(t-ix-.15,.5,9)*(1-clamp((t-hy+.1)/.2)),'d')+PILL('<span style="font-family:\'WenQuanYi Zen Hei\'">銀圓</span> = мөнгөн дугуй',540,1392,54,m,'o')+CRED(DES);}),
// 2: one character, three readings
a.B('s2',{x:'none',pop:[.1,yu+.1,ye+.1,wo+.1],hit:[hz+.2]},t=>{const k=spr(t+.02,.7,7),x=540,y=1126,W1=430,L=[[yu,250,930,'Хятад','юань'],[ye,838,930,'Япон','иен'],[wo,540,1398,'Солонгос','вон']];
 return a.HD(t,[[-9,'Мөнгөн дугуй','Хятадууд нэрлэхдээ'],[0,'Нэг ханз',a.CH('2')+'«Дугуй» гэсэн'],[yu-.1,'Гурван нэр','Улс бүр өөрөөр уншдаг']],{max:215})
 +COIN('yuan',SW(t,.1,1.6)+SW(t,hz,1.3)+SW(t,wo,1.6),x,y,W1*lerp(.4,1,k),`opacity:${f3(clamp(k*2))}`)+RING(x,y,W1*.5+20,eo(clamp((t-hz)/.6)),13)
 +L.map(([t0,lx,ly,c,n])=>{const e=spr(t-t0,.5,9);return e<=0?'':`<div class="tag d" style="left:${lx}px;top:${ly}px;padding:.42em .74em .46em;font-size:54px;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-e)*40)}px) scale(${f3(.5+.5*e)});opacity:${f3(clamp(e*2))}"><span style="opacity:.72;font-weight:600">${c}</span> <b>${n}</b></div>`;}).join('');}),
// 3: the tögrög
a.B('s3',{x:'none',pop:[.15,to+.1],hit:[ch+.35]},t=>{const k=spr(t+.02,.7,7),e=spr(t-ch-.1,.5,9);
 return a.HD(t,[[-9,'Гурван нэр','Улс бүр өөрөөр уншдаг'],[0,'1925 он',a.CH('3')+'Монгол мөнгөө нэрлэв'],[to,'Төгрөг','1925 онд нэрлэв'],[ch,'Бас л дугуй','Төгрөг гэдэг нь']],{max:215})
 +COIN('mnt',SW(t,.1,1.8)+SW(t,to,1.4)+SW(t,ch,1.3),540,1120,lerp(200,500,k),`opacity:${f3(clamp(k*2))}`)+RING(540,1120,272,eo(clamp((t-ch-.1)/.6)),15)+PILL('төгрөг = дугуй',540,1400,54,e,'o');}),
// 4: the coin turns into the full moon above a ger
a.B('s4',{x:'none',pop:[.2,sr+.1],hit:[sr+.3]},t=>{const k=eio(clamp((t-.05)/.9)),g=spr(t-.25,.72,6),W1=lerp(500,344,k),y=lerp(1120,1014,k);
 return a.HD(t,[[-9,'Бас л дугуй','Төгрөг гэдэг нь'],[0,'Төгрөг сар','Тэргэл сарыг бас']],{max:215})
 +ABS(540-620,y-620,1240,1240,`background:radial-gradient(closest-side,rgba(255,236,206,${f3(.46*k)}),rgba(255,210,170,${f3(.17*k)}) 46%,transparent)`)
 +COIN('mnt',0,540,y,W1,`opacity:${f3(1-clamp((k-.45)/.4))}`)+`<div class="a" style="left:${f1(540-W1/2)}px;top:${f1(y-W1/2)}px;width:${f1(W1)}px;height:${f1(W1)}px;border-radius:50%;overflow:hidden;opacity:${f3(clamp((k-.3)/.4))}"><img src="${IM('moon.webp')}" style="width:100%;height:100%"></div>`
 +`<img src="${IM('ger.webp')}" style="position:absolute;left:${f1(540-250)}px;top:1172px;width:500px;transform:translateY(${f1((1-g)*40)}px) scale(${f3(.6+.4*g)});transform-origin:50% 92%;opacity:${f3(clamp(g*2.4))}">`+CRED(REV);}),
];}})();}
