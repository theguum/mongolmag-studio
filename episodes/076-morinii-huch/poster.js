// 076 «Нэг морь хэдэн морины хүчтэй вэ?» Story structure (engine/storyreel.js). Film: L022.
// A horse's peak for a few seconds: up to about 15 hp (Stevenson & Wassersug, Nature 364, 1993: 14.9); over a ten-hour working day about 1. James Watt used the unit to sell steam engines.
// A person of 70 kg who runs up 3 m in 3 s: about 690 W = 0.93 hp (our own sum).
// Pictures: horse_statue_01, a brass gauge and a wooden person on stairs (real.py: Blender, Poly Haven); James Watt by C. F. von Breda, 1792; the Boulton & Watt engine of 1784 (R. H. Thurston, 1878); horse gin (The Illustrated Exhibitor, 1851): public domain.
{const IM=f=>'../episodes/076-morinii-huch/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const CW=1000,CH0=600,CY=1138,PA='background:#F8E9D8';
const ABS=(x,y,w,h,css='',q='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;${css}">${q}</div>`;
const CARD=(x,y,w,h,inner,tf='none',css='')=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;border-radius:56px;overflow:hidden;transform:${tf};box-shadow:0 50px 90px rgba(20,4,8,.6),0 0 0 2px rgba(255,226,210,.22);${css}">${inner}</div>`;
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const IMG=(f,w,x,y,css='')=>`<img src="${IM(f)}" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;${css}">`;
const STRIP=(f,cols,rows,i,w,h,x,y,css='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;background:url(${IM(f)}) ${f1(-(i%cols)*w)}px ${f1(-(i/cols|0)*h)}px/${f1(w*cols)}px ${f1(h*rows)}px no-repeat;${css}"></div>`;
// the horse turns slowly to and fro (24 pictures); (x,y) = the middle of the picture, w = its width
const HORSE=(t,x,y,w,css='',f=w>330?'horse.webp':'horse-s.webp')=>STRIP(f,6,4,((Math.round(t*8)%24)+24)%24,w,w*620/560,x-w/2,y-w*310/560,css);
const SPOT=i=>{const r=i/5|0;return [[154,346,538,730,922][i%5]+(r-1)*-10,[948,1122,1296][r],[226,240,254][r]];};      // a herd in three rows
// the gauge: v = horsepower on its scale
const DIAL=(v,x,y,w,css='')=>ABS(x-w/2,y-w/2,w,w,css,`<img src="${IM('dial.webp')}" style="position:absolute;inset:0;width:100%"><div style="position:absolute;inset:0;filter:drop-shadow(5px 9px 6px rgba(50,14,8,.42))"><img src="${IM('needle.webp')}" style="position:absolute;inset:0;width:100%;transform:rotate(${f1(15*v-120)}deg)"></div>`);
window.EP=()=>STORYREEL({ask:[['Нэг морь'],['Хэдэн морины',1],['хүчтэй вэ?']],pin:'Нэг морь хэдэн морины хүчтэй вэ?',hs:200,
hero:a=>(t,st)=>{if(!st)return HORSE(t-CD(),540,CY,542);
 const k=eio(clamp((t-.3)/.5)),w=W('hook','хэдэн')-.02,m=W('hook','морины')-.02;return HORSE(t,lerp(540,330,k),CY,542)+PILL('= ?',800,1076,150,spr(t-w,.45,9),'o')+PILL('морины хүч',800,1262,54,spr(t-m,.5,9),'d');},
hook:{pop:[W('hook','хэдэн'),W('hook','морины')],hit:[W('hook','хэдэн')+.1]},
beats:a=>{const ar=W('a','арван')-.35,mn=W('s1','Машин')-.15,uu=W('s1','уурын')-.1,ho=W('s1','хэдэн')-.05,od=W('s2','өдөржин')-.1,ne=W('s2','нэг')-.1,ta=W('s3','татвал')-.1,ba=W('s3','бараг')-.1,tv=W('s3','тав')+.15,sh=W('s4','шатаар')-.1,br=W('s4','бараг')-.1;
return [
// the answer: one horse becomes fifteen
a.B('a',{x:'none',pop:[.1,ar+.1,ar+.5],hit:[ar+.75]},t=>{const k=eio(clamp((t-ar+.25)/.5)),p0=SPOT(0);let h='';
 for(let i=1;i<15;i++){const [x,y,w]=SPOT(i),e=spr(t-ar-.02-i*.05,.55,9);if(e>0)h+=HORSE(t+i*.37,x,y+(1-e)*50,w*(.5+.5*e),`opacity:${f3(clamp(e*2))}`);}
 return a.HD(t,[[0,'15 хүртэл',a.CH('Хариулт')+'Нэг биш, хамгийн ихдээ']],{max:230})+(k<1?HORSE(t+W('a','Нэг'),lerp(330,p0[0],k),lerp(CY,p0[1],k),lerp(542,p0[2],k),'','horse.webp'):HORSE(t+.1,...p0))+h;}),
// 1: James Watt and his engine
a.B('s1',{x:'none',pop:[.15,uu,mn+.1,ho+.1],hit:[mn+.45]},t=>{const k=spr(t+.02,.72,7),k2=spr(t-.14,.72,7),g=eio(clamp((t-mn)/.5));let h='';
 for(let i=0;i<6;i++){const e=spr(t-ho-.1-i*.09,.55,9);if(e>0)h+=HORSE(t+i*.4,800+(i%2)*176,950+(i/2|0)*176+(1-e)*50,232*(.5+.5*e),`opacity:${f3(clamp(e*2))}`);}
 return a.HD(t,[[-9,'15 хүртэл','Нэг биш, хамгийн ихдээ'],[0,'Жеймс Ватт',a.CH('1')+'Уурын машин зардаг байв'],[mn,'Хэдэн морь?','Нэг машин орлох нь']],{max:215})
 +(g<1?CARD(286-g*700,CY+(1-k)*1000,476,CH0,IMG('watt.jpg',484,-4,-4))+PILL('1736–1819',286-g*700,1386,48,spr(t-.9,.5,9),'d'):'')
 +CARD(lerp(794,286,g),CY+(1-k2)*1000,476,CH0,IMG('engine.jpg',452,12,40),'none',PA)+PILL('уурын машин, 1784',lerp(794,286,g),1386,44,spr(t-uu,.5,9),'d')
 +PILL('= ?',590,CY,80,spr(t-mn-.35,.45,9),'o')+h+CRED(t<mn?'C. F. von Breda, 1792 · R. H. Thurston, 1878':'R. H. Thurston, 1878');}),
// 2: one horsepower is a horse that works the whole day
a.B('s2',{x:'none',pop:[.15,od,ne+.05],hit:[ne+.2]},t=>{const k=spr(t+.02,.72,7);
 return a.HD(t,[[-9,'Хэдэн морь?','Нэг машин орлох нь'],[0,'Дундаж нь 1',a.CH('2')+'Морь өдөржин ажиллахад']],{max:215})
 +CARD(540,CY+(1-k)*1000,CW,CH0,IMG('gin.jpg',1060+t*10,-20-t*3,-96-t*3),'none',PA)+PILL('өдөрт 10 цаг',250,1380,50,spr(t-od,.5,9),'d')+PILL('= 1 морины хүч',764,1380,56,spr(t-ne,.45,9),'o')+CRED('The Illustrated Exhibitor, 1851');}),
// 3: a few seconds with all its strength
a.B('s3',{x:'none',pop:[.15,ta+.1,ba+.1],hit:[tv]},t=>{const k=spr(t+.02,.72,7),p=clamp((t-ta)/(tv-ta)),v=1+14*(p*p*(3-2*p))+(p>=1?Math.sin(t*26)*.16*Math.exp(-(t-tv)*.9)+Math.sin(t*9)*.07:Math.sin(t*14)*.05),s=p>0&&p<1?Math.sin(t*40)*3:0;
 return a.HD(t,[[-9,'Дундаж нь 1','Морь өдөржин ажиллахад'],[0,'Бүх хүчээрээ',a.CH('3')+'Хэдхэн секунд татвал'],[ba,'Бараг 15','Хэдхэн секунд татвал']],{max:225})
 +HORSE(t*1.2,214+s-p*(1-p)*60,1172+(1-k)*900,396,'','horse.webp')+DIAL(v,724,1130+(1-k)*1000,640);}),
// 4: you on the stairs
a.B('s4',{x:'none',pop:[.15,sh,sh+.25,sh+.5,br+.1],hit:[sh+1.6]},t=>{const k=spr(t+.02,.72,7),q=(t-sh)*17,i=q<0?0:Math.min(26,Math.floor(q));
 return a.HD(t,[[-9,'Бараг 15','Хэдхэн секунд татвал'],[0,'Чи өөрөө?','Харин шатаар гүйж өгсвөл'],[br,'Бараг 1','Чиний гаргах морины хүч']],{max:225})
 +STRIP('steps.webp',6,5,i,640,640*600/620,412,826+(1-k)*1000)+['70 кг','3 метр','3 секунд'].map((x,j)=>PILL(x,214,906+j*112,54,spr(t-sh-j*.25,.5,9),'d')).join('');}),
];}})();}
