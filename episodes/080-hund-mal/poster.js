// 080 «Нэг монгол хүнд хэдэн мал ногддог вэ?» Story structure (engine/storyreel.js). No film.
// Census of December 2026, preliminary: 58.9 million animals (sheep 23.7, goats 23.3, cattle 5.8, horses 5.5, camels 0.52); 3 591 thousand people → 16.4 a person: 13 sheep and goats, 3 cattle and horses, one camel for 7 people. 247.9 thousand of about a million households keep animals → 237 each.
// Pictures: hand-felted animals and people of our own (real.py: Blender, light from Poly Haven). man + small + big are one place seen by one camera: laid over each other they are the whole herd of 16.
{const IM=f=>'../episodes/080-hund-mal/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const PY=806;                                                            // the pictures are 1080 x 640 and begin here
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const LAY=(f,o=1,css='',y=0)=>o<=0?'':`<img src="${IM(f+'.webp')}" style="position:absolute;left:0;top:${f1(PY+y)}px;width:1080px;opacity:${f3(o)};${css}">`;
const MARK=(ok,x,y,k,s=92)=>k<=0?'':`<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="position:absolute;left:${f1(x-s/2)}px;top:${f1(y-s/2)}px;transform:scale(${f3(k)});filter:drop-shadow(0 8px 14px rgba(20,4,8,.5))"><circle cx="12" cy="12" r="11" fill="${ok?'#FFF3E6':'#2A0E12'}"/><path d="${ok?'M6.8 12.6l3.5 3.5 7-7.6':'M8 8l8 8M16 8l-8 8'}" stroke="${ok?'#E4482A':'#FFD9C8'}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// the herd that walks by: 12 pictures make one round of the legs; a row = [height of the ground, pixels for one unit of length, speed, animals]
const KIND={s:['sheep',1.745,.62],g:['goat',1.745,.62],c:['cow',1.986,1.02],h:['horse',1.986,1.06],k:['camel',1.986,1.16]};
const ROWS=[[1012,92,62,'sgsghsgsgcsgsg'],[1188,122,80,'gscgsgshgsgk'],[1392,158,104,'sgshsgscgsg']];
const WALK=(t,o)=>o<=0?'':`<div class="a" style="inset:0;opacity:${f3(o)};-webkit-mask-image:linear-gradient(90deg,transparent,#000 70px,#000 1010px,transparent)">`+ROWS.map(([gy,s,V,q],r)=>{const L=[...q].map(c=>KIND[c][2]*s*1.34+18+(c==='k'?20:0)),all=L.reduce((a,b)=>a+b,0);let x0=0;
 return [...q].map((c,i)=>{const [n,u,z]=KIND[c],w=u*z*s,h=w*260/300,st=.888*z*s,x=((x0+V*t+r*210)%all+all)%all-260;x0+=L[i];if(x>1180)return '';
  const f=((Math.floor(((t*V)/st+rnd(i,r+2))*12)%12)+12)%12;return `<div class="a" style="left:${f1(x)}px;top:${f1(gy-h*.845)}px;width:${f1(w)}px;height:${f1(h)}px;background:url(${IM('w-'+n+'.webp')}) ${f1(-(f%6)*w)}px ${f1(-(f/6|0)*h)}px/${f1(w*6)}px ${f1(h*2)}px no-repeat"></div>`;}).join('');}).join('')+'</div>';
window.EP=()=>STORYREEL({ask:[['Нэг монгол хүнд'],['Хэдэн мал',1],['ногддог вэ?']],pin:'Нэг монгол хүнд хэдэн мал ногддог вэ?',hs:215,
hero:a=>(t,st)=>LAY('five')+PILL('?',944,892,96,st?spr(t-W('hook','хэдэн')+.05,.45,9):0,'o'),
hook:{pop:[W('hook','хэдэн')],hit:[W('hook','мал')]},
beats:a=>{const ar=W('a','арван')-.1,g3=W('s1','гурав',2)-.12,d7=W('s2','Долоон')-.1,ng=W('s2','нэг')-.1,n58=W('s3','тавин')-.1,ga=W('s3','гарчээ'),hu=W('s3','Хүн')-.12,nz=W('s4','нэг')-.1,te=W('s4','Тэр')-.05,mb=W('s4','хоёр')-.1;
const HEAD=[[146,1054],[273,1026],[405,1045],[540,1064],[674,1032],[806,1041],[932,1054]];
return [
// the answer: the whole herd gathers round one person
a.B('a',{x:'none',pop:[ar,ar+.2],hit:[ar+.3]},t=>{const k=eo(clamp((t-.02)/.55)),q=spr(t-.12,.72,7);
 return a.HD(t,[[0,'16 мал',a.CH('Хариулт')+'Дунджаар']],{max:230})+LAY('five',1-clamp(t/.3))+LAY('big',k,'',(1-q)*-60)+LAY('man')+LAY('small',k,'',(1-q)*130);}),
// 1: 13 small ones, 3 big ones
a.B('s1',{x:'none',pop:[.15,g3+.1],hit:[g3+.3]},t=>{const k=eio(clamp((t-.05)/.35)),g=eio(clamp((t-g3)/.35)),B=lerp(lerp(1,.32,k),1,g),M=lerp(1,.32,g),D=q=>`filter:brightness(${f3(q)}) saturate(${f3(.5+.5*q)})`;
 return a.HD(t,[[-9,'16 мал','Дунджаар'],[0,'13 нь',a.CH('1')+'Хонь, ямаа'],[g3,'3 нь','Үхэр, адуу']],{max:230})+LAY('big',1,D(B))+LAY('man',1,D(lerp(1,.5,k)))+LAY('small',1,D(M));}),
// 2: one camel for seven people
a.B('s2',{x:'none',pop:[.1,d7+.05,ng+.1],hit:[ng+.2]},t=>{const k=clamp(t/.35);
 return a.HD(t,[[-9,'3 нь','Үхэр, адуу'],[0,'Тэмээ',a.CH('2')+'Хамгийн ховор нь'],[d7,'7 хүнд 1','Тэмээ гэхэд']],{max:230})+LAY('big',1-k)+LAY('man',1-k)+LAY('small',1-k)+LAY('seven',k)
 +HEAD.map(([x,y],i)=>PILL(i+1,x,y,40,spr(t-d7-i*.07,.5,11),'d')).join('');}),
// 3: the count of the whole country
a.B('s3',{x:'none',pop:[.15,n58+.1,hu+.1],hit:[ga]},t=>{const n=lerp(10,58.9,eo(clamp((t-.3)/Math.max(.5,ga-.5)))),k=clamp(t/.4),m=clamp((t-hu+.1)/.4);
 return a.HD(t,[[-9,'7 хүнд 1','Тэмээ гэхэд'],[0,(t<ga?n:58.9).toFixed(1)+' сая',a.CH('3')+'Улсын бүх мал'],[hu,'16 дахин','Хүн амаасаа олон']],{max:220})+LAY('seven',1-k)+WALK(t,k)+LAY('man',m)+PILL('3.6 сая хүн',540,1390,52,spr(t-hu-.2,.5,9),'d');}),
// 4: one home in four
a.B('s4',{x:'none',pop:[.15,nz+.1,mb+.1],hit:[mb+.25]},t=>{const k=clamp(t/.4),P=[[132,1000],[352,962],[576,962],[800,1000]];
 return a.HD(t,[[-9,'16 дахин','Хүн амаасаа олон'],[0,'4 айлын 1','Гэхдээ малтай нь'],[te,'230 гаруй','Тэр айлын дундаж мал']],{max:220})+WALK(t+T.scenes.find(x=>x.k==='s4').start-T.scenes.find(x=>x.k==='s3').start,1-k)+LAY('man',1-k)+LAY('gers',k)
 +P.map(([x,y],i)=>MARK(i===3,x,y,spr(t-nz-(i===3?.3:i*.08),.5,10),84)).join('');}),
];}})();}
