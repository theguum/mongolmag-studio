// 082 «1945 онд бүх монголчуудаас юу асуусан бэ?» Story structure (engine/storyreel.js). Film: L027.
// 14 Aug 1945: China writes that it will recognise Outer Mongolia's independence if a vote of the people confirms the wish (exchange of notes, Moscow); vote on 20 Oct 1945, official count: nobody against; recognised on 5 Jan 1946 (history.state.gov, FRUS 1946 v10 d961); member of the United Nations since 27 Oct 1961 (un.org).
// Pictures: ballot box, wooden calendar, letter with a wax seal, flag (real.py: Blender; own objects, not copies of the papers of the time; flag of Mongolia: public domain).
{const IM=f=>'../episodes/082-sanal-huraalt/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const STRIP=(f,cols,rows,i,w,h,x,y,css='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;background:url(${IM(f)}) ${f1(-(i%cols)*w)}px ${f1(-(i/cols|0)*h)}px/${f1(w*cols)}px ${f1(h*rows)}px no-repeat;${css}"></div>`;
// two neighbouring pictures melt into each other, so slow movement stays smooth
const SOFT=(f,cols,rows,n,q,w,h,x,y,css='')=>{q=clamp(q,0,n-1);const i=Math.floor(q),u=q-i;return STRIP(f,cols,rows,i,w,h,x,y,css)+(u>.02&&i<n-1?STRIP(f,cols,rows,i+1,w,h,x,y,css+`;opacity:${f3(u)}`):'');};
const BOX=(q,css='',dy=0)=>SOFT('box.webp',6,3,18,q,1080,734,0,762+dy,css);
const DATES=(q,y=955,css='')=>SOFT('dates.webp',5,5,25,q,1040,437,20,y,css);
const FLAG=(t,s,x,y,css='')=>STRIP('flag.webp',6,4,((Math.floor(t*12)%24)+24)%24,760*s,640*s,x,y,css);
const AX=18,FADE='-webkit-mask-image:linear-gradient(#000 64%,transparent 75%)';
const LET=(k,css='')=>`<img src="${IM('letter.webp')}" style="position:absolute;left:0;top:772px;width:1080px;transform:translateX(${f1((1-k)*1150)}px) rotate(${f1((1-k)*14)}deg);${css}">`;
const fall=(t,t0)=>17*clamp((t-t0)/.85);
window.EP=()=>STORYREEL({ask:[['1945 онд бүх монголчуудаас'],['Юу асуусан бэ?',1]],pin:'1945 онд бүх монголчуудаас юу асуусан бэ?',hs:215,
hero:a=>(t,st)=>{const g=t-CD(),q=st?t:g,f=W('hook','юу');return BOX(st?fall(t,f+.1):0,'',34);},
hook:{pop:[W('hook','бүх')+.1],hit:[W('hook','юу')+.85]},
beats:a=>{const ba=W('a','байх')-.1,sa=W('s1','санал')-.1,al=W('s1','албан')-.1,ne=W('s1','нэг')-.1,ar=W('s2','Ард')-.1,hy=W('s2','Хятад')-.1,am=W('s2','амласан')-.15,hx=W('s3','Хятад')-.1,bi=W('s3','амлалтаа')-.1,mo=W('s4','Монгол')-.1,ng=W('s4','Нэгдсэн')-.1,el=W('s4','элссэн')-.15;
return [
// the answer: should Mongolia be an independent country?
a.B('a',{x:'none',pop:[.15],hit:[ba+.1]},t=>{const k=spr(t+.02,.7,7);
 return a.HD(t,[[0,'Тусгаар байх уу?',a.CH('Хариулт')+'Монгол улс']],{max:215})+(t<.5?BOX(17,`opacity:${f3(1-clamp(t/.3))}`,34+eio(clamp(t/.4))*200):'')+FLAG(t+2,1.36,AX,790+(1-k)*900,FADE);}),
// 1: the vote, and the official count
a.B('s1',{x:'none',pop:[.15,al+.1],hit:[ne+.15]},t=>{const k=spr(t+.02,.72,7);
 return a.HD(t,[[-9,'Тусгаар байх уу?','Монгол улс'],[0,'10-р сарын 20',a.CH('1')+'Санал хураасан өдөр'],[al,'0 хүн','Албан дүнгээр татгалзсан нь']],{max:215})+(t<.5?FLAG(t+4,1.36,AX,790+eio(clamp(t/.4))*900,FADE):'')+DATES(0,955+(1-k)*900)
 +PILL('ирц: 98%',540,892,58,spr(t-ne-.2,.5,9),'d');}),
// 2: why ask? China's promise
a.B('s2',{x:'none',pop:[.15,ar+.1,hy+.1],hit:[am+.15]},t=>{const k=spr(t-.05,.74,6.4);
 return a.HD(t,[[-9,'0 хүн','Албан дүнгээр татгалзсан нь'],[0,'Яагаад?',a.CH('2')+'Ингэж асуусан нь'],[hy,'Хүлээн зөвшөөрнө','Саналаа өгвөл Хятад']],{max:215})+(t<.5?DATES(0,955+eio(clamp(t/.4))*900):'')+LET(k)
 +PILL('Хятадын амлалт',540,1394,54,spr(t-am,.5,9),'o');}),
// 3: kept on 5 January 1946
a.B('s3',{x:'none',pop:[.15,hx+.1],hit:[1.15,bi+.2]},t=>{const k=spr(t+.02,.72,7);
 return a.HD(t,[[-9,'Хүлээн зөвшөөрнө','Саналаа өгвөл Хятад'],[0,'1-р сарын 5',a.CH('3')+'Дараа жилийн'],[hx,'Хүлээн зөвшөөрөв','Хятад Монголыг']],{max:215})+(t<.5?LET(1,`opacity:${f3(1-clamp(t/.3))}`):'')+DATES(12*clamp((t-.35)/1.15),955+(1-k)*900)
 +PILL('амлалт биелэв',540,892,56,spr(t-bi,.5,9),'o');}),
// 4: fifteen years later a member of the United Nations
a.B('s4',{x:'none',pop:[.15,ng+.1],hit:[1.2,mo+.35]},t=>{const k=spr(t-mo,.72,5.5),d=eio(clamp((t-.1)/.6));
 return a.HD(t,[[-9,'Хүлээн зөвшөөрөв','Хятад Монголыг'],[0,'15 жилийн дараа',a.CH('4')+'Үүнээс'],[ng,'НҮБ-ын гишүүн','Монгол улс']],{max:215})+(k>0?`<div class="a" style="left:0;top:790px;width:1080px;height:520px;overflow:hidden">${FLAG(t,.98,152,18+(1-k)*560)}</div>`:'')+DATES(12+12*clamp((t-.25)/1.15),955+92*d,`transform:scale(${f3(1-.2*d)});transform-origin:50% 88%`);}),
];}})();}
