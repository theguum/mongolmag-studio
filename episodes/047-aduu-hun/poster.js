// 047 Хүнээсээ олон адуу. Photos from L022.
const H='../episodes/L022-mongol-mori/img/';
window.EP=PHOTOREEL({q:'Монголд хүнээс олон',h:'Адуу',hs:230,cred:'Bfreeproductions · CC BY-SA 4.0',
hero:a=>(t,st)=>a.PC(H+'thumb-herd.webp',t,{st0:st,y:1110,h:690,z0:1.02,z1:1.14,at:'50% 45%'}),
tags:(t,at,st0)=>TG('5 сая+ адуу',300,1665,56,'o',t,at,{st0,ph:1})+TG('3.5 сая хүн',780,1665,56,'d',t,at+(st0?0:.05),{st0,ph:2}),
scenes:a=>[
a.Z('s1',{pop:[a.W('s1','таван')]},t=>a.HD(t,[[0,'2025 он','Мал тооллогоор'],[a.W('s1','таван',a.W('s1','таван',1)>a.W('s1','таван')?1:0)-.08,'5 сая+','Монгол Улсын адуу']])+a.PC(H+'khashaat.jpg',t,{at:'45% 70%',z0:1.4,z1:1.7,po:'44% 74%'})+CRED('Jonathan Konrath · CC BY 4.0')),
a.Z('s2',{},t=>a.HD(t,[[0,'≈3.5 сая','Харин хүн ам нь']])+a.PC('../episodes/L029-ub-nuudel/img/square-evening-2025.jpg',t,{})+CRED('Jonathan Konrath · CC BY 4.0')),
a.Z('s3',{pop:[a.W('s3','арван'),a.W('s3','дөрөв')]},t=>{const h=a.W('s3','дөрөв')-.1,P=(x,y,at)=>{const k=spr(t-at,.6,10);return k<=0?'':`<g transform="translate(${x} ${y}) scale(${f3(k)})" fill="#FFF3EB"><circle cy="-52" r="22"/><path d="M-30 40v-36a30 30 0 0 1 60 0v36z"/></g>`;};
 return a.HD(t,[[0,'10 хүнд','Тутамд нь'],[h,'14 морь','10 хүн тутамд']])+SVG(Array.from({length:10},(_,i)=>P(126+i*92,868,.1+i*.05)).join(''),'filter:drop-shadow(0 16px 14px rgba(20,4,8,.5))')+Array.from({length:14},(_,i)=>{const k=spr(t-h-i*.05,.62,9),w=176*k,c=i%5,r=Math.floor(i/5);return THING(H+'graze.webp',(r===2?238:130)+c*(r===2?200:205),985+r*150-(k-1)*20,w,.6436,{sh:.25});}).join('')+CRED('Marcin Konsek · CC BY-SA 4.0');}),
a.Z('s4',{},t=>a.HD(t,[[0,'Нэргүй','Монгол морь ихэвчлэн'],[a.W('s4','нэрлэдэггүй')-.08,'Нэр өгдөггүй','Ихэвчлэн']])+a.CUT(H+'saddle.webp',.7407,t,{w:920,yb:1430})+(t>1?TG('Нэр: ?',800,860,60,'o',t,1.1,{ph:1}):'')+CRED('Latebird · CC BY-SA 3.0')),
a.Z('s5',{pop:[a.W('s5','хул'),a.W('s5','зээрд')]},t=>a.HD(t,[[0,'Хээр','Зүсээр нь дууддаг'],[a.W('s5','хул')-.08,'Хул','Зүсээр нь дууддаг'],[a.W('s5','зээрд')-.08,'Зээрд','Зүсээр нь дууддаг'],[a.W('s5','зүсээр')-.08,'Зүсээр нь','Нэрээр биш']],{max:300})+a.PC(H+'riders-blue.jpg',t,{at:'60% 80%',z0:1.4,z1:1.6,po:'62% 90%'})+CRED('A. Omer Karamollaoglu · CC BY 2.0')),
a.Z('s6',{hit:[a.W('s6','хэдэн')]},t=>a.HD(t,[[0,'Адууны зүс','Монгол хэлээр'],[a.W('s6','хэдэн')-.08,'Хэдэн зуу','Зүс ялгах үг']])+a.PC(H+'herd.jpg',t,{z0:1.3,z1:1.5,at:'45% 40%',po:'45% 50%'})+CRED('Bfreeproductions · CC BY-SA 4.0')),
]});
