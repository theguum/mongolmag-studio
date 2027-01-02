// 098 «Монголын хамгийн халуун газар хаана вэ?» A quiz without a narrator (engine/quizreel.js): the whole country with its real heights, three pins, and the camera flies down to the answer and out again (real.py).
// Highest: Khuiten peak 4 374 m (Bayan-Ulgii), the Potanin glacier beside it is about 14 km long. Coldest: -55.6 °C, 26 December 1966, Zuungovi, Uvs (ikon.mn; an older report: -55.3 °C, December 1976, the same place).
// Lowest: 526.745 m, Nomin Gobi, Altai district of Govi-Altai, measured 9-20 May 2019 by the Institute of Geography and Geoecology (montsame.mn 244676, igg.ac.mn 20919); before that Khukh lake in Dornod, 560 m.
// Hottest: 44.0 °C, 24 July 1999, Khongor, Darkhan-Uul (Mongolia: Assessment Report on Climate Change 2009, p. 36-37). Maps: heights USGS, Mapzen Terrain Tiles; border: Natural Earth (public domain).
{const IM=f=>'../episodes/098-hamgiin/img/'+f,ABS='class="a"',{PILL}=QUIZ,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,W=1080,Y0=840,FL=.95,NF=26,OUT=.55;
const FADE='-webkit-mask-image:linear-gradient(transparent 0,#000 7%,#000 86%,rgba(0,0,0,.55) 100%);mask-image:linear-gradient(transparent 0,#000 7%,#000 86%,rgba(0,0,0,.55) 100%)';
const BOX=(css,o,z,[u,v])=>o<=.004?'':`<div ${ABS} style="left:0;top:${Y0}px;width:${W}px;height:${W}px;opacity:${f3(o)};${FADE}"><div ${ABS} style="left:0;top:0;width:${W}px;height:${W}px;${css};transform:scale(${z.toFixed(4)});transform-origin:${f1(u*100)}% ${f1(v*100)}%"></div></div>`;
const PIC=(f,o=1,z=1,p=[.5,.25])=>BOX(`background:url(${IM(f+'.webp')}) 0 0/100% 100% no-repeat`,o,z,p);
const FLY=(f,i,o=1,z=1,p=[.5,.25])=>BOX(`background:url(${IM(f+'.webp')}) ${f3(i%6/5*100)}% ${f3(Math.floor(i/6)/4*100)}%/600% 500% no-repeat`,o,z,p);
// p = the three pins from above, e = the head of the answer's pin at the end of the flight
const Q=[
 {k:'high',q:['Хамгийн өндөр?','Аль аймагт байдаг вэ?'],a:['4 374 м','Хүйтэн оргил, Баян-Өлгий'],to:['Баян-Өлгий','Завхан','Хөвсгөл'],hit:0,p:[[.1023,.1401],[.3343,.2115],[.4254,.1057]],e:[.35,.2097],low:'Дэргэд нь 14 км мөсөн гол бий'},
 {k:'cold',q:['Хамгийн хүйтэн?','Хаана −55 хэм хүрсэн бэ?'],a:['−55°','Зүүнговь сум, Увс аймаг'],to:['Увс','Хөвсгөл','Улаанбаатар'],hit:0,p:[[.256,.1574],[.412,.1477],[.5815,.2206]],e:[.5,.2142],low:'Хүйтэн агаар хотгорт тогтдог'},
 {k:'low',q:['Хамгийн нам?','Сурах бичигт Хөх нуур гэдэг ч'],a:['527 м','Хөх нуур биш, Номингийн говь'],to:['Дорнод','Дорноговь','Говь-Алтай'],hit:2,p:[[.7893,.1673],[.6801,.308],[.2606,.3408]],e:[.5,.2028],low:'2019 онд шинээр хэмжиж тогтоосон'},
 {k:'hot',q:['Хамгийн халуун?','Хаана +44 хэм хүрсэн бэ?'],a:['+44°','Хонгор сум, Дархан-Уул'],to:['Өмнөговь','Дорноговь','Дархан-Уул'],hit:2,p:[[.5188,.3509],[.6801,.308],[.5534,.1865]],e:[.5,.2134],d:[[-95,0]],low:'Говьд биш! 1999 оны 7-р сард'}];
const TIP=([u,v],tx,k,c='d',fs=42,dy=-54)=>{const w=tx.length*fs*.285+46;return PILL(tx,clamp(u*W,w+16,W-16-w),Y0+v*W+dy,fs,k,c);};
const ASK=k=>[[.1023,.1401],[.256,.1574],[.2606,.3408],[.5534,.1865],[.6801,.308],[.7893,.1673]].map((p,i)=>TIP(p,'?',k(i),'o',50,0)).join('');
const MV=(q,j)=>{const [u,v]=q.p[j],[x,y]=(q.d||[])[j]||[0,0];return [u+x/W,v+y/W];};          // a label moved aside where two would touch
const PUSH=u=>1+.05*eio(clamp(u/2.4));                                       // a slow push onto the answer
window.EP=()=>QUIZREEL({ask:[['Монголын'],['Хамгийн халуун',1],['газар хаана вэ?']],hs:150,cy:1600,max:190,askend:'Хамгийн халуун',tease:'Говьд биш!',cred:'Газрын зураг: USGS, Mapzen, Natural Earth',
hero:a=>(t,st)=>{const g=t-CD();return PIC('bare',st?1:clamp((g+.7)/.35),st?1+.03*eio(clamp(t/2.7)):1)+ASK(i=>st?1+.06*Math.sin(t*4-i*.9):spr(g+.55-i*.05,.6,11));},
hook:{pop:[],hit:[]},
rounds:a=>Q.map((q,i)=>{const b=Q[i-1];return {q:q.q,a:q.a,c:(t,r,d)=>{
 if(r>=0){const n=clamp(Math.floor(r/FL*(NF-1)),0,NF-1),u=clamp((r-FL)/.22);                     // down to the answer
  return (u<1?FLY('fly'+q.k,n):'')+(u>0?PIC(q.k+'e',u,PUSH(r-FL),q.e):'')+(r<.14?q.to.map((s,j)=>TIP(MV(q,j),s,1-r/.14,'d',40)).join(''):'')+(r>FL?TIP(q.e,q.to[q.hit],spr(r-FL-.1,.55,10),'o',52,-100)+PILL(q.low,540,1610,46,spr(r-FL-.35,.58,9),'d'):'');}
 const o=b?OUT:0,k=clamp((t-o+.06)/.22);                                       // out again to the whole country, then the next three pins
 return (b&&k<1?FLY('fly'+b.k,clamp(Math.round((1-eio(clamp(t/o)))*(NF-1)),0,NF-1),1,1+.05*(1-eo(clamp(t/o))),b.e):!b&&k<1?PIC('bare',1,1.03):'')+PIC(q.k,k)+(b&&t<.12?TIP(b.e,b.to[b.hit],1-t/.12,'o',52,-100):'')+q.to.map((s,j)=>TIP(MV(q,j),s,spr(t-o-.08-j*.1,.58,10),'d',40)).join('');}};})})();}
