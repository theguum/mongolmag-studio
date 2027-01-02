// 062 «Египетчүүд хэдэн тонн чулууг элсэн дээгүүр яаж чирсэн бэ?» Story structure (engine/storyreel.js); full film L036.
// Stone, sledge, heap, dry and wet sand: scene.js (three.js, real light and shadow). Pullers and the man with the jar: cut.py, from J. G. Wilkinson's 1854 copy of the Djehutihotep tomb scene.
// Facts: Fall et al., PRL 112, 175502 (2014): sand of the right dampness is about twice as stiff, the pulling force is about halved; dry sand piles up in front of the sledge. Some scholars read the pouring as a ritual: the voice says «гэж үздэг».
{const IM=f=>'../episodes/062-els-chirekh/img/'+f,CW=1000,CH0=580,CY=1152,S0=k=>T.scenes.find(x=>x.k===k).start,CD=()=>T.end-S0("cta")+.05;
const NOTE=s=>`<div class="crd">${s}</div>`,TOMB=NOTE('Хүмүүсийн дүрс: J. G. Wilkinson, 1854');
const im=(f,x,y,w,h,css='')=>`<img src="${IM(f)}" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;max-width:none;${css}">`;
const BGW=1700,BGH=BGW*1160/1960,BGY=-268,MK=(a,b)=>`-webkit-mask-image:linear-gradient(180deg,#000 ${a}px,transparent ${b}px);mask-image:linear-gradient(180deg,#000 ${a}px,transparent ${b}px);`;
// the desert: near ground moves with the sledge, the far dunes slower
const SAND=(f,mv)=>im(f,-90-mv,BGY,BGW,BGH)+im(f,-90-mv*.3,BGY,BGW,BGH,MK(470,560));
const CAM0=[-22,-84,1.24],SL=.084,MH=237,MW=896*MH/265;
// heaving: the distance covered after q seconds with a pull every 1.1 s
const HEAVE=(q,v)=>v*(q-.16*Math.sin(q*5.7));
// o: mv distance, wet 0..1 (band along the track, from the left), pool 0..1 (patch under the jar), heap 0..1, pour (start time), cam [x,y,zoom], lean, mx
const WORLD=(t,o={})=>{const {mv=0,wet=0,pool=0,heap=0,pour=-1,cam=[0,0,1],lean=5,mx=548,jit=0,o2=1}=o,[cx,cy,z]=cam,ph=t*5.7,dy=Math.abs(Math.sin(ph*.5))*4,sk=-(lean+1.6*Math.sin(ph)),mt=457-MH+(mx-500)*SL,hx=mx+2,hy=mt+.612*MH;
 const men=(css)=>im('men.webp',mx,mt-dy,MW,MH,`transform-origin:0 100%;${css}`);
 const jx=Math.sin(t*61)*jit,rope=`M418 ${404}Q${f1((418+hx)/2)} ${f1((404+hy)/2+7)} ${f1(hx+4)} ${f1(hy-dy)}`,wb=`radial-gradient(ellipse ${f1(40+900*pool)}px ${f1(26+74*Math.min(1,pool*1.5))}px at ${f1(486+430*pool)}px ${f1(472+34*pool)}px,#000 62%,transparent)`;
 return `<div class="a" style="inset:0;overflow:hidden;border-radius:64px;background:#F6CFA2"><div class="a" style="left:0;top:0;width:${CW}px;height:${CH0}px;transform-origin:0 0;transform:translate(${f1(cx)}px,${f1(cy)}px) scale(${f3(z)})">`
 +SAND('dry.jpg',mv)
 +(wet>0?`<div class="a" style="left:-700px;top:-300px;width:2400px;height:1300px;-webkit-mask-image:linear-gradient(90deg,#000 ${f1(2700*wet-420)}px,transparent ${f1(2700*wet)}px);mask-image:linear-gradient(90deg,#000 ${f1(2700*wet-420)}px,transparent ${f1(2700*wet)}px)"><div class="a" style="inset:0;-webkit-mask-image:linear-gradient(184.8deg,transparent 640px,#000 700px);mask-image:linear-gradient(184.8deg,transparent 640px,#000 700px)"><div class="a" style="left:700px;top:300px">${SAND('wet.jpg',mv)}</div></div></div>`:'')
 +(pool>0?`<div class="a" style="left:0;top:0;width:1100px;height:640px;-webkit-mask-image:${wb};mask-image:${wb}">${SAND('wet.jpg',mv)}</div>`:'')
 +`<svg width="1700" height="700" style="position:absolute;left:-600px;top:0;overflow:visible"><g fill="none" stroke-linecap="round"><path d="M0 380L640 432" stroke="rgba(70,26,10,.34)" stroke-width="13"/><path d="M0 371L640 423" stroke="rgba(255,236,206,.4)" stroke-width="4"/></g></svg>`
 +men(`transform:skewY(${f3(Math.atan(SL)*57.3)}deg) skewX(-62deg) scaleY(.34);filter:brightness(0) blur(5px);opacity:.34;`)
 +`<div class="a" style="inset:0;transform:translate(${f1(jx)}px,0)">`+im('block.webp',30.5,228.5,457.5,230.5)+'</div>'
 +(pour>=0?(()=>{const q=t-pour,k=clamp(q/.35),w=clamp((q-.15)/.25);return (w>0?`<svg width="1100" height="640" style="position:absolute;left:0;top:0;overflow:visible"><path d="M479 330C492 352 494 396 ${f1(494)} ${f1(332+140*w)}" fill="none" stroke="#EAF6FF" stroke-width="13" stroke-linecap="round" opacity=".93"/><path d="M481 334C492 354 493 396 493 ${f1(330+138*w)}" fill="none" stroke="#8EC8F0" stroke-width="5" stroke-linecap="round" stroke-dasharray="26 15" stroke-dashoffset="${f1(-t*420)}"/>${w>=1?Array.from({length:12},(_,i)=>{const p=(t*2.1+i/12)%1,a=(rnd(i,4)-.5)*2;return `<circle cx="${f1(494+a*44*p)}" cy="${f1(472-38*Math.sin(p*3.14)*(.4+rnd(i,6)))}" r="${f1(4.6*(1-p)+1)}" fill="#F2FAFF" opacity="${f3(.95*(1-p))}"/>`;}).join('')+`<ellipse cx="494" cy="474" rx="${f1(30+5*Math.sin(t*16))}" ry="8" fill="rgba(226,242,255,.55)"/>`:''}</svg>`:'')
  +im('pour.webp',326,405-205+(1-k)*0,155,205,`transform-origin:30% 100%;transform:rotate(${f1((1-eo(k))*-16+Math.sin(t*2.4)*.8)}deg);filter:drop-shadow(0 8px 8px rgba(60,20,8,.4));`);})():'')
 +`<svg width="1700" height="700" style="position:absolute;left:0;top:0;overflow:visible"><g fill="none" stroke-linecap="round"><path d="${rope}" stroke="#4A2412" stroke-width="11" opacity=".55"/><path d="${rope}" stroke="#D9AE72" stroke-width="8"/><path d="${rope}" stroke="#8A5A2C" stroke-width="8" stroke-dasharray="3 7" stroke-linecap="butt"/></g></svg>`
 +(heap>.02?im('heap.webp',288-20*heap,392.5,234,98.5,`transform-origin:45% 82%;transform:scale(${f3(.35+.85*heap)},${f3(.15+1.15*heap)});opacity:${f3(clamp(heap*4))};`):'')
 +men(`transform:skewY(${f3(Math.atan(SL)*57.3)}deg) skewX(${f1(sk)}deg);filter:drop-shadow(0 5px 5px rgba(60,20,8,.35));`)
 +'</div>'+(o.over||'')+`<div class="a" style="inset:0;background:radial-gradient(620px 360px at 12% 0%,rgba(255,244,214,.5),transparent 70%),linear-gradient(180deg,transparent 60%,rgba(70,20,6,.2));box-shadow:inset 0 0 0 3px rgba(255,240,224,.35);border-radius:64px"></div></div>`;};
const CARD=(a,g,o,c={})=>a.PC(IM('dry.jpg'),g,{w:CW,h:CH0,y:CY,z0:1,z1:1,st0:c.at0===undefined,...c,over:WORLD(g,o)});
// two bars in the sky: how hard the pull is
const BAR=(t,at,y,n,w,c,tx)=>{const k=eo(clamp((t-at)/.55));return k<=0?'':`<div class="a" style="left:54px;top:${y}px;width:230px;height:70px;line-height:70px;font-family:'Inter Display';font-weight:800;font-size:46px;letter-spacing:-.02em;color:#43160F;opacity:${f3(clamp((t-at)/.2))}">${n}</div><div class="a" style="left:262px;top:${y}px;width:${f1(w*k)}px;height:70px;border-radius:24px;background:${c};box-shadow:0 10px 20px rgba(70,20,6,.3),inset 0 3px 0 rgba(255,255,255,.25)"></div>`;};
window.EP=()=>STORYREEL({ask:[['Египетчүүд хэдэн тонн чулууг'],['Элсэн дээгүүр',1],['яаж чирсэн бэ?']],pin:'Хэдэн тонн чулууг элсэн дээгүүр яаж чирсэн бэ?',
hero:a=>(t,st)=>{const g=st?t:t-CD();return CARD(a,g,{mv:HEAVE(g,34),cam:CAM0})+TOMB;},
hook:{pop:[W('hook','чулууг'),W('hook','элсэн')]},
beats:a=>{const A0=S0('a'),w1=W('a','элсийг')-.25,m0=HEAVE(A0,34),s1=S0('s1'),s2=S0('s2'),st=W('s1','гацаадаг')-.05,cx=W('s2','чирэх')-.15,tw=W('s3','ус')-.15;return [
a.B('a',{x:'up',pop:[w1+.2],hit:[]},t=>{const g=A0+t,q=eio(clamp((t-.1)/1.3)),z=lerp(1.24,1.42,q);
 return a.HD(t,[[0,'Элсийг норгосон',a.CH('Хариулт')+'Чарган дээр тавиад']])+CARD(a,g,{mv:m0+20*eo(clamp(t/.6)),pour:A0+w1,pool:eo(clamp((t-w1-.45)/2.2)),cam:[lerp(-22,-206,q),lerp(-84,-176,q),z],lean:3.4})+TOMB;}),
a.B('s1',{x:'none',pop:[W('s1','овоорч')],hit:[st]},t=>{const g=s1+t,h=eo(clamp((t-.45)/1.7)),q=eio(clamp(t/2)),mv=HEAVE(Math.min(t,st),40);
 return a.HD(t,[[0,'Овоорч гацаадаг',a.CH('1')+'Хуурай элс']])+CARD(a,g,{mv,heap:h,cam:[lerp(-60,-210,q),lerp(-60,-190,q),lerp(1.15,1.45,q)],lean:t>st?8:5,jit:t>st?3*(1-clamp((t-st)/.7)):0},{at0:s1});}),
a.B('s2',{x:'up',pop:[W('s2','хатуурч'),cx+.15,W('s2','хоёр')]},t=>{const g=s2+t,w=eio(clamp((t-.05)/1.5)),q=eio(clamp((t-cx+.5)/.9)),mv0=HEAVE(st,40),go=Math.max(0,t-1.0),mv=mv0+go*120*Math.min(1,go/.8)*.82;
 return a.HD(t,[[-9,'Овоорч гацаадаг',a.CH('1')+'Хуурай элс'],[0,'Хатуурдаг',a.CH('2')+'Зөв норгосон элс'],[cx,'2\u2004дахин бага','Чирэх хүч бараг']])
 +CARD(a,g,{mv,wet:w,heap:1-eo(clamp((t-.5)/.9)),cam:[lerp(-210,14,q),lerp(-190,92,q),lerp(1.45,.9,q)],lean:lerp(8,3.4,clamp((t-.6)/.8)),over:BAR(t,cx+.35,40,'Хуурай',680,'linear-gradient(180deg,#6A2A20,#43160F)')+BAR(t,W('s2','хоёр')-.1,128,'Нойтон',340,'linear-gradient(180deg,#FF7650,#E4482A)')});}),
a.B('s3',{pop:[tw+.1],hit:[]},t=>{const q=eio(clamp((t-.5)/1.5)),z=lerp(.6,1.18,q),X=lerp(860,430,q),Y=lerp(560,742,q),x=500-X*z,y=290-Y*z,w=clamp((t-tw)/.5),RX=540-500+x+545*z,RY=CY-290+y+880*z;
 return a.HD(t,[[0,'Ус асгаж буй хүн',a.CH('3')+'Нэг булшны зурагт']])
 +a.PC(IM('tomb.jpg'),t,{w:CW,h:CH0,y:CY,z0:1,z1:1,over:`<div class="a" style="inset:0;background:#FAE9CF;overflow:hidden;border-radius:64px">`+im('tomb.jpg',x,y,1720*z,1270*z)
  +(w>0?`<svg width="1000" height="580" style="position:absolute;left:0;top:0;overflow:visible"><g transform="translate(${f1(x)},${f1(y)}) scale(${f3(z)})" fill="none" stroke-linecap="round"><path d="M540 776C549 830 556 900 ${f1(558)} ${f1(776+224*w)}" stroke="#2F7FBF" stroke-width="24"/><path d="M540 776C549 830 556 900 558 ${f1(776+224*w)}" stroke="#9BD3F7" stroke-width="13"/><path d="M540 776C549 830 556 900 558 ${f1(776+224*w)}" stroke="#fff" stroke-width="5" stroke-dasharray="34 26" stroke-dashoffset="${f1(-t*300)}"/></g></svg>`:'')
  +'</div>'})+a.RING(RX,RY,t-tw-.3,260)+NOTE('Зурмал: J. G. Wilkinson, 1854');}),
a.B('s4',{pop:[W('s4','амар')]},t=>a.HD(t,[[0,'Алхахад амар','Нойтон элсэн дээр']])+a.PC(IM('footprint.jpg'),t,{w:CW,h:CH0,y:CY,at:'56% 46%',po:'50% 46%',z0:1.1,z1:1.3,d:3.6,f:'sepia(.42) saturate(1.5) brightness(1.06)'})+CRED('Kritzolina · CC BY-SA 4.0')),
];}})();}
