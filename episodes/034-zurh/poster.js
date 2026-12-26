// 034 Зүрх: 100 000 beats a day. The heart is the engraving of Gray's Anatomy (1918), beating 70 times a minute.
const HP='img/heart.webp',HAR=0.9645;
const PUL=(t,r=1)=>{const q=(t/60*70*r)%1;return Math.exp(-((q-.12)**2)/.0032)*1+Math.exp(-((q-.34)**2)/.0045)*.55;};
window.EP=PHOTOREEL({q:'Чиний зүрх өдөрт',h:'100 000',cred:'Gray’s Anatomy, 1918 · нийтийн өмч',
hero:a=>(t,st)=>HEART(a,t,{st0:st,w:725}),
tags:(t,at,st0)=>TG('удаа цохилдог',400,1665,60,'d',t,at,{st0,ph:1})+TG('24 цаг',850,1665,60,'o',t,at+(st0?0:.05),{st0,ph:2}),
scenes:a=>[
a.Z('s1',{hit:[a.W('s1','зуун')]},t=>{const o=a.W('s1','өдрөөр')-.3,z=a.W('s1','зуун')-.08;return a.HD(t,[[0,'70 удаа','Минутад дунджаар'],[o,'× 1440 минут','Нэг өдөр'],[z,'100 000','Өдөрт']])+HEART(a,t,{w:700})+ECG(t,1330);}),
a.Z('s2',{pop:[a.W('s2','долоон')],hit:[a.W('s2','дөчин')]},t=>{const l=a.W('s2','долоон')-.08,v=a.W('s2','дөчин')-.08,n=Math.round(40*eio((t-v)/1.2));return a.HD(t,[[0,'70 мл','Цохилт бүрд шахах цус'],[l,'7000 литр','Өдөрт'],[v,'40 ванн','Дүүрэх хэмжээ']])+(t<v+.15?HEART(a,t,{w:700,fade:t>v?1-(t-v)/.15:1}):'')
 +(t>v?SVG(Array.from({length:n},(_,i)=>TUB(130+i%8*117,850+Math.floor(i/8)*126)).join(''),'filter:drop-shadow(0 14px 14px rgba(20,4,8,.45))'):'');}),
a.Z('s3',{hit:[a.W('s3','хоёр')]},t=>{const h=a.W('s3','хоёр')-.08,e=a.W('s3','нэг')-.08;return a.HD(t,[[0,'70 жил','Нэг насанд'],[h,'2.5 тэрбум','70 жилийн цохилт'],[e,'Амралтгүй','Нэг ч удаа']])+HEART(a,t,{w:740})+ECG(t,1330);}),
a.Z('s4',{},t=>a.HD(t,[[0,'Нударганы чинээ','Чиний зүрх'],[a.W('s4','ганц')-.08,'0 чөлөө','Насан туршдаа']])+HEART(a,t,{w:lerp(740,640,eio(t/2))})),
]});
function HEART(a,t,o={}){const p=PUL(GT),w=o.w,k=o.st0?1:spr(t-.05,.7,6.5);return RAYS_(GT,p)+`<div style="opacity:${f3(o.fade??1)}">`+THING(HP.slice(4),540,1095-w*HAR/2+(1-k)*1400,w,HAR,{sh:.8,tf:`rotate(${f1(Math.sin(t)*1.2)}deg) scale(${f3(1+.05*p)},${f3(1+.035*p)})`,to:'50% 45%',glint:clamp((t-.5)/1.3)})+'</div>';}
function RAYS_(t,p){return `<div class="a" style="left:40px;top:595px;width:1000px;height:1000px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,190,150,${f3(.30+.22*p)}),transparent)"></div>`;}
function ECG(t,y){const N=260,pt=i=>{const x=60+i/N*960,u=(i/N*3.2)%1,v=Math.exp(-((u-.5)**2)/.0004)*150-Math.exp(-((u-.54)**2)/.0004)*60-Math.exp(-((u-.46)**2)/.0004)*30+Math.exp(-((u-.72)**2)/.003)*30;return `${f1(x)} ${f1(y-v)}`;},n=Math.floor(N*Math.min(1,t/1.6));return n<2?'':SVG(`<path d="M${Array.from({length:n},(_,i)=>pt(i)).join('L')}" fill="none" stroke="#FFF3EB" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pt(n-1).split(' ')[0]}" cy="${pt(n-1).split(' ')[1]}" r="13" fill="#fff"/>`,'filter:drop-shadow(0 10px 16px rgba(20,4,8,.7))');}
function TUB(x,y){return `<g transform="translate(${x} ${y})"><path d="M-46 0h92v14a34 34 0 0 1-34 34h-24a34 34 0 0 1-34-34z" fill="#FFF3EB"/><path d="M-38 -9h76v9h-76z" fill="#E43C14"/><path d="M-36 0v-26a13 13 0 0 1 26 0" fill="none" stroke="#FFF3EB" stroke-width="7"/></g>`;}
