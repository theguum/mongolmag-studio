// 058 World record air pressure at Tosontsengel (WMO: 1089.4 hPa reduced to sea level, 30 Dec 2004, stations above 750 m). Voice from L018.
{const M8=MAPREEL({to:[98.28,48.75],ub:[106.917,47.918]}),RL='Газрын зураг: Natural Earth, SRTM';
// rings of heavy air pressing on the place
const RNG=(c,t,o=1)=>{const [x,y]=M8.at(c,'to');return SVG([0,1,2,3].map(i=>{const q=(t*.33+i/4)%1,r=40+q*330;return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r*.72)}" fill="none" stroke="#FFF3EA" stroke-width="${f1(7*(1-q)+2)}" opacity="${f3(.75*(1-q)*Math.min(1,q*6)*o)}"/>`;}).join(''));};
window.EP=()=>PHOTOREEL({q:'Дэлхийн рекорд Монголд',h:'Даралт',hs:300,cred:RL,
hero:a=>(t,st)=>{const c=M8.all;return M8.map(c)+RNG(c,t+(st?1:0))+SVG(M8.dot(c,'to',st?t+9:t,0,1))+M8.lb(c,'to','Тосонцэнгэл',0,86,'o',t,0,{st0:1,fs:52});},
tags:(t,at,st0)=>'',
hook:{pop:[W('hook','хоёр'),W('hook','завхан')],hit:[W('hook','тосонцэнгэлд')]},
hookc:(a,t,d,first)=>{const y=W('hook','хоёр')-.08,z=W('hook','завхан')-.08,s=W('hook','тосонцэнгэлд')-.08;if(t<y)return first();const c=M8.go(M8.all,M8.cam('to',1.75,0,-10),(t-y)/2.6);
 return a.HD(t,[[y,'2004 он','12-р сарын 30'],[z,'Завхан','Монгол Улс'],[s,'1089 гПа','Агаарын хамгийн өндөр даралт']],{max:240})+M8.map(c)+RNG(c,t)+SVG(M8.dot(c,'to',t+9,0,1))+a.RING(...M8.at(c,'to'),t-s,300)+M8.lb(c,'to','Тосонцэнгэл',0,86,'o',t,0,{st0:1,fs:52})+CRED(RL+' · ДЦУБ');},
scenes:a=>[
a.Z('s1',{x:'none',L:{x:0,y:0,k:1},l:a.R1,pop:[a.W('s1','антициклон')]},t=>{const c=M8.go(M8.cam('to',1.75,0,-10),M8.all,t/1.6),k=a.W('s1','антициклон')-.6;
 return a.HD(t,[[0,'Өвөл бүр','Монгол, Сибирийн дээр'],[a.W('s1','дэлхийн')-.08,'Хамгийн өндөр','Дэлхийд даралт нь'],[k,'Антициклон','Сибирийн']],{max:230})+M8.map(c)+M8.glow(c,[800,330],520*eo(clamp(t/2)),.5,'150,205,255')+RNG(c,t,.9)+SVG(M8.dot(c,'to',t+9,0,1))+CRED(RL);}),
a.Z('s2',{pop:[a.W('s2','тэнгэр')]},t=>{const n=a.W('s2','тэнгэр')-.1;return a.HD(t,[[0,'Хүнд агаар','Хүйтэн учраас'],[a.W('s2','газрыг')-.08,'Дарж тогтоно','Газрыг'],[n,'Цэлмэг','Тэнгэр нь үүлгүй']],{max:250})+(t<n?a.PC('../episodes/L028-yusun-yus/img/winter-steppe.jpg',t,{z0:1.1,z1:1.25,at:'60% 50%'}):a.PC('../episodes/L028-yusun-yus/img/wintertime.jpg',t,{at0:n-.15,z0:1.05,z1:1.2,po:'50% 34%'}))+CRED(t<n?'Alex Ang · CC BY-SA 3.0':'Yumjirdulam0501 · CC0');}),
a.Z('s3',{pop:[a.W('s3','хөнжилгүй'),a.W('s3','сансар')]},t=>{const u=a.W('s3','үүл')-.1;
 return a.HD(t,[[0,'Цэлмэг шөнө','Гэтэл өвлийн'],[a.W('s3','хөнжилгүй')-.08,'Хөнжилгүй','Унтахтай адил'],[u,'Үүлгүй бол','Дулаан тогтохгүй'],[a.W('s3','сансар')-.08,'Сансар руу','Газрын дулаан шууд']],{max:250})+a.PC('../episodes/L020-mongol-ger/img/thumb-night-ger.jpg',t,{z0:1.08,z1:1.2})
 +(t>u?SVG(Array.from({length:7},(_,i)=>{const q=((t-u)*.42+i*.37)%1,x=150+i*130,y=1400-q*560,w=Math.sin(q*9+i)*18;return `<path d="M${f1(x+w)} ${f1(y+120)}q-26 -34 0 -62t0 -62" stroke="#FFB56B" stroke-width="13" fill="none" stroke-linecap="round" opacity="${f3(.85*Math.min(1,q*5)*(1-q))}"/>`;}).join(''),'filter:drop-shadow(0 0 16px rgba(255,120,50,.8))'):'')+CRED('Sergio Tittarini · CC BY 2.0');}),
]})();}
