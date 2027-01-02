// 075 «Хөвсгөл нуурын ус дэлхийн бүх хүнд хэдэн жил хүрэх вэ?» Story structure (engine/storyreel.js). Film: A003.
// 380.7 km3 of water, about 70 % of Mongolia's fresh water. 8.3 billion people x 2 litres a day = 62 years; x 100 litres a day = 1.25 years (our own sum; the rivers that flow in are left out).
// Pictures: the lake as a model with real heights (SRTM, Mapzen; its depth is only a drawing), glasses, one big glass and buckets (real.py: Blender, Poly Haven); photos of the lake by Yaan and BáthoryPéter (CC BY-SA 3.0).
{const IM=f=>'../episodes/075-khuvsgul-us/img/'+f,DSP="font-family:'Inter Display';",CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const MAP='Газрын зураг: USGS SRTM, Mapzen · гүн нь бүдүүвч',SUM='<div class="crd">Тооцоо: 380 км³ · 8,3 тэрбум хүн · нуурт цутгах ус ороогүй</div>';
const CW=1000,CH0=600,CY=1138,CREAM='background:#DDCCBE',INK='#43160F';
const ABS=(x,y,w,h,css='',q='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;${css}">${q}</div>`;
const CARD=(x,y,w,h,inner,tf='none',css='')=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;border-radius:56px;overflow:hidden;transform:${tf};box-shadow:0 50px 90px rgba(20,4,8,.6),0 0 0 2px rgba(255,226,210,.22);${css}">${inner}</div>`;
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const IMG=(f,w,x,y,css='')=>`<img src="${IM(f)}" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;${css}">`;
const STRIP=(f,cols,rows,i,w,h,x,y,css='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;background:url(${IM(f)}) ${f1(-(i%cols)*w)}px ${f1(-(i/cols|0)*h)}px/${f1(w*cols)}px ${f1(h*rows)}px no-repeat;${css}"></div>`;
// the lake: q = 0 full … 23 empty; between two pictures the next one fades in
const LAKE=(q,css='')=>{q=Math.max(0,Math.min(23,q));const a=Math.floor(q),f=q-a;return ABS(40,838,CW,CH0,css,STRIP('lake.webp',6,4,a,CW,CH0,0,0)+(f>.02&&a<23?STRIP('lake.webp',6,4,a+1,CW,CH0,0,0,`opacity:${f3(f)}`):''));};
const PIC=(f,t,z=.05)=>`<div style="position:absolute;inset:0;transform:scale(${f3(1+z*clamp(t/5))});transform-origin:50% 60%">${IMG(f,CW,0,0)}</div>`;
window.EP=()=>STORYREEL({ask:[['Хөвсгөлийн ус дэлхийн бүх хүнд'],['Хэдэн жил',1],['хүрэх вэ?']],pin:'Хөвсгөлийн ус дэлхийн бүх хүнд хэдэн жил хүрэх вэ?',hs:210,cred:MAP,
// the lake sinks a little; at the end it fills up again
hero:a=>(t,st)=>{if(!st){const g=t-CD();return LAKE(23*(1-eio(clamp((t-.15)/1.5))));}
 const w1=W('hook','дэлхийн')-.05,w2=W('hook','хэдэн')-.05;return LAKE(3*eio(clamp(t/3.5)))+PILL('8 тэрбум хүн',262,884,50,spr(t-w1,.5,9),'d')+PILL('? жил',836,1392,64,spr(t-w2,.45,9),'o');},
hook:{pop:[W('hook','дэлхийн'),W('hook','хэдэн')],hit:[W('hook','хэдэн')+.1]},
beats:a=>{const mo=W('s1','Монголын')-.15,tg=W('s2','Тэгвэл')-.1,nu=W('s2','нуур')-.1,sh=W('s2','ширгэнэ')+.45,ug=W('s3','угаах')-.1,ts=W('s3','цэвэрлэхийг')-.1,zu=W('s3','зуун')-.1,ne=W('s3','Нэг')-.15;
const IN=(t,f)=>{const k=spr(t+.02,.72,7);return CARD(540,CY+(1-k)*1000,CW,CH0,f);};
return [
a.B('a',{x:'none',pop:[.1],hit:[W('a','жаран')]},t=>a.HD(t,[[0,'60 жил',a.CH('Хариулт')+'Зөвхөн ууна гэвэл']],{max:230})+LAKE(3+7*eio(clamp(t/2.2)))+CRED(MAP)),
// 1: how much water there is; 70 % of the country's
a.B('s1',{x:'none',pop:[.15,mo+.1],hit:[mo+.5]},t=>{const k=spr(t-mo,.74,7),q=eo(clamp((t-mo-.35)/.9)),BR=(y0,y1,c)=>ABS(596,y0,16,y1-y0,`border:5px solid ${c};border-left:0;border-radius:0 14px 14px 0;transform:scaleY(${f3(q)});transform-origin:50% 100%`);
 return a.HD(t,[[-9,'60 жил','Зөвхөн ууна гэвэл'],[0,'380 км³',a.CH('1')+'Хөвсгөлийн усны хэмжээ'],[mo,'70 хувь','Монголын цэнгэг усны']],{max:215})
 +(t<mo+.7?`<div style="opacity:${f3(1-clamp((t-mo-.3)/.35))}">`+IN(t,IMG('lake-blue.jpg',1100+t*8,-70-t*5,-4))+PILL('= 380 их наяд литр',540,1372,54,spr(t-W('s1','километр'),.5,9)*(1-clamp((t-mo)/.15)),'o')+'</div>'+(t<mo?CRED('Yaan · CC BY-SA 3.0'):''):'')
 +(k<=0?'':CARD(540,CY+(1-k)*1000,CW,CH0,IMG('jar.webp',CW,0,0)+BR(232,532,INK)+BR(92,216,'#A98C7B')
  +ABS(636,300,360,200,`color:${INK};opacity:${f3(clamp(q*1.6))}`,`<div style="${DSP}font-weight:800;font-size:132px;line-height:1;letter-spacing:-.05em">${Math.round(70*q)}%</div><div style="font-weight:700;font-size:50px;margin-top:6px">Хөвсгөл</div>`)
  +ABS(636,98,360,120,`color:#7C5A49;opacity:${f3(clamp(q*1.6-.6))}`,`<div style="${DSP}font-weight:800;font-size:60px;line-height:1;letter-spacing:-.04em">30%</div><div style="font-weight:600;font-size:38px;margin-top:4px;white-space:nowrap">бусад нуур, гол</div>`),'none',CREAM));}),
// 2: two litres a day each: the lake runs dry in 60 years
a.B('s2',{x:'none',pop:[.15,W('s2','өдөрт'),tg+.1],hit:[sh]},t=>{const p=clamp((t-nu)/(sh-nu)),u=p*p*(3-2*p)*.4+p*.6,o=eio(clamp((t-tg)/.4));
 return a.HD(t,[[-9,'70 хувь','Монголын цэнгэг усны'],[0,'2 литр',a.CH('2')+'Нэг хүн өдөрт'],[tg,'Ширгэнэ','60 жилийн дараа']],{max:215})
 +(t>tg?LAKE(23*u,`opacity:${f3(o)};transform:scale(${f3(.9+.1*o)})`)+PILL(Math.round(60*u)+' жил',836,1386,70,spr(t-nu+.1,.5,9),'o')+SUM:'')
 +(o<1?`<div style="transform:translateY(${f1(o*o*1100)}px)">`+IN(t,PIC('cups.webp',t))+PILL('8 аяга ус',540,1372,54,spr(t-W('s2','хоёр'),.5,9)*(1-clamp((t-tg)/.1)),'d')+'</div>':'');}),
// 3: washing and cleaning too: a little more than one year
a.B('s3',{x:'none',pop:[.15,ug,ts,zu,ne+.1],hit:[ne+.9]},t=>{const o=eio(clamp((t-ne)/.3)),u=eio(clamp((t-ne-.15)/.95));
 return a.HD(t,[[-9,'Ширгэнэ','60 жилийн дараа'],[0,'100 литр',a.CH('3')+'Нэг хүн өдөрт'],[ne,'1 жил гаруй','Тэгвэл ердөө']],{max:215})
 +(t>ne?LAKE(23*u,`opacity:${f3(o)};transform:scale(${f3(.9+.1*o)})`)+PILL(Math.round(15*u)+' сар',836,1386,70,spr(t-ne-.05,.5,9),'o')+SUM:'')
 +(o<1?`<div style="transform:translateY(${f1(o*o*1100)}px)">`+IN(t,PIC('pails.webp',t))+PILL('угаах',226,1372,50,spr(t-ug,.5,9),'d')+PILL('цэвэрлэх',476,1372,50,spr(t-ts,.5,9),'d')+PILL('10 хувин ус',804,1372,50,spr(t-zu,.5,9),'o')+'</div>':'');}),
// 4: that is why water is called a jewel
a.B('s4',{x:'none',pop:[.15],hit:[W('s4','эрдэнэ')]},t=>a.HD(t,[[-9,'1 жил гаруй','Тэгвэл ердөө'],[0,'Чандмань эрдэнэ','Ус бол']],{max:215})+IN(t,IMG('lake-water.jpg',1120+t*14,-60-t*9,-60-t*6))+CRED('BáthoryPéter · CC BY-SA 3.0')),
];}})();}
