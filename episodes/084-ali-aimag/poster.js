// 084 «Аль аймаг вэ?» A quiz without a narrator (engine/quizreel.js): one piece of the wooden puzzle at a time; with the answer it flies to its place and takes its true size.
// Khuvsgul: about 70 % of Mongolia's fresh water; Umnugovi 165 380 km², the largest (Greece 131 957); Dornod: the easternmost; Orkhon 844 km², the smallest (165 380 / 844 = 195.9).
// Pictures: one wooden puzzle (real.py, engine/shapes.py), outlines: OpenStreetMap through geoBoundaries (ODbL) and Natural Earth (public domain).
{const IM=f=>'../episodes/084-ali-aimag/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,{PILL,RV}=QUIZ;
const MW=1080,MX=540,MY=1120,U=MW/4.5,K=1/600,C28=Math.cos(28*Math.PI/180);                  // the map: 4.5 units across the picture, 600 km = 1 unit
// pieces: units across the picture, the point of the map (km) in its middle, width while the count runs
const P=[[1.0692,-288.8,384.0,820],[1.4136,-3.2,-377.4,900],[1.2534,908.2,230.3,860],[0.0977,34.4,246.7,700]];
const AT=i=>[MX+P[i][1]*K*U,MY-P[i][2]*K*C28*U,P[i][0]*U];
const MAP=(n,o=1,z=1)=>o<=0?'':`<div class="a" style="left:${f1(MX-MW/2)}px;top:${f1(MY-MW*9/32)}px;width:${MW}px;height:${f1(MW*9/16)}px;background:url(${IM('map.webp')}) ${-(n%3)*MW}px ${f1(-(n/3|0)*MW*9/16)}px/${3*MW}px ${f1(MW*9/8)}px no-repeat;opacity:${f3(o)};transform:scale(${f3(z)})"></div>`;
const PIECE=(i,x,y,w,css='')=>`<img src="${IM(`p${i}.webp`)}" style="position:absolute;left:${f1(x-w/2)}px;top:${f1(y-w*.42)}px;width:${f1(w)}px;${css}">`;
const QS=(k)=>P.map((_,i)=>{const [x,y]=AT(i);return PILL('?',x,y,i===3?34:54,k(i),'o');}).join('');
const RINGS=(x,y,t,R=150)=>[0,.55].map(d=>{const q=clamp((t-d)/.9);return q<=0||q>=1?'':`<div class="a" style="left:${f1(x-R*eo(q))}px;top:${f1(y-R*eo(q))}px;width:${f1(2*R*eo(q))}px;height:${f1(2*R*eo(q))}px;border-radius:50%;box-shadow:inset 0 0 0 ${f1(9*(1-q))}px rgba(255,236,220,${f3(.9*(1-q))})"></div>`;}).join('');
const Q=[['Цэнхэр нь «далай ээж»','Хөвсгөл','Монголын цэнгэг усны 70% энд'],['Гурван сайхан уул энд','Өмнөговь','Хамгийн том нь: Грекээс том'],['Нар хамгийн түрүүнд мандана','Дорнод','Хамгийн зүүн аймаг'],['Хамгийн жижиг аймаг','Орхон','Өмнөговьд 195 Орхон багтана']];
window.EP=()=>QUIZREEL({ask:[['Дүрсээр нь таньж чадах уу?'],['Аль аймаг вэ?',1]],hs:230,cy:1590,tease:'4 аймаг. Хэдийг таних вэ?',cred:'Газрын зураг: © OpenStreetMap, Natural Earth',
hero:a=>(t,st)=>{const g=t-CD(),o=st?1:clamp((g+.72)/.4);return MAP(4,1-o)+MAP(0,o)+QS(i=>st?1:spr(g+.55-i*.05,.6,11));},
hook:{pop:[],hit:[]},
rounds:a=>Q.map(([hint,name,fact],i)=>({q:['Аль аймаг вэ?',hint],a:[name,fact],c:(t,r)=>{const [x,y,w]=AT(i),w0=P[i][3],e=spr(t-.02,.7,6.6),f=eio(clamp((r-.02)/.62)),land=clamp((r-.6)/.12),b=Math.sin(Math.PI*f)*70;
 return (r>-.02?MAP(i,clamp(r/.3),1.06-.06*eo(clamp(r/.6)))+MAP(i+1,land):t<.3&&i?MAP(i,1-clamp(t/.25)):'')
  +(land<1?PIECE(i,lerp(540,x,f),lerp(1140,y,f)-b+(1-e)*900+Math.sin(t*1.2)*6*(1-f),Math.exp(lerp(Math.log(w0),Math.log(w),f)),`transform:rotate(${f1(Math.sin(t*.9)*1.6*(1-f)+(1-e)*9)}deg)`):'')+RINGS(x,y,r-.66,i===3?120:170);}}))})();}
