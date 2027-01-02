// 091 «Нэг л шүдэнз хөдөлгөөд зөв болго»: 9 + 3 = 5 in matches. No narrator. Every answer that moves exactly one match was listed by machine: there are three, 3+3=6, 8-3=5 and 9-3=6.
// The last one, 1 + 1 = 6, is left to the viewers (its only answer: the plus gives its upright match to the first 1: 7 - 1 = 6).
{const IM=f=>'../episodes/091-neg-shudenz/img/'+f,ABS='class="a"',{PILL,COUNT,OKI}=QUIZ,U=142,EX=540,EY=1224,BX=296,BY=972;
// the seven places of a figure (x, y in matches, h = lying, v = upright), the three figures, plus and equals
const SEG={a:[0,1,'h'],g:[0,0,'h'],d:[0,-1,'h'],f:[-.5,.5,'v'],b:[.5,.5,'v'],e:[-.5,-.5,'v'],c:[.5,-.5,'v']},DX=[-2.5,0,2.5];
const at=s=>{const [i,k]=s;return i==='+'?[-1.25,0,k]:i==='='?[1.25,k==='u'?.2:-.2,'h']:[DX[+i]+SEG[k][0],SEG[k][1],SEG[k][2]];};
const S0=['0a','0b','0c','0d','0f','0g','+h','+v','1a','1b','1c','1d','1g','=u','=l','2a','2c','2d','2f','2g'];
const MATCH=(ty,i,x,y,o=1,lift=0,rot=0,sc=1)=>{const r=(rnd(i,7)-.5)*2.6+rot,w=(ty==='h'?1.25:.36)*U,h=(ty==='h'?.36:1.25)*U,k=ty==='h'?[0,0,1,2][i%4]:[0,1,0,2][i%4];
 return o<=.01?'':`<img src="${IM(ty+k+'.webp')}" style="position:absolute;left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;opacity:${f3(o)};transform:rotate(${f1(r)}deg) scale(${f3(sc*(1+.16*lift))});${lift>.02?`filter:drop-shadow(${f1(16*lift)}px ${f1(24*lift)}px ${f1(9*lift)}px rgba(20,4,4,.5));`:''}">`;};
const XY=s=>{const [x,y]=at(s);return [EX+x*U,EY-y*U];};
// all matches; M = {which match: [[from, to, start, end], ...]}, B = {which: when it slides back into the box}, lifted = a match that is only picked up and put down again
const STICKS=(t,M={},B={},up=null)=>{let low='',high='';S0.forEach((s0,i)=>{let s=s0,x,y,l=0,o=1,rot=0,sc=1;[x,y]=XY(s);
  for(const [a,b,t0,t1] of M[s0]||[])if(t>=t0){const q=eio(clamp((t-t0)/(t1-t0))),p=XY(a),r=XY(b);x=lerp(p[0],r[0],q);y=lerp(p[1],r[1],q)-Math.sin(Math.PI*q)*46;l=Math.sin(Math.PI*q);s=b;}
  if(B[s0]!=null&&t>=B[s0]){const q=eio(clamp((t-B[s0])/.6));x=lerp(x,BX+(.39+.30)*U,q);y=lerp(y,BY+(rnd(i,9)-.5)*70,q)-Math.sin(Math.PI*q)*60;l=Math.sin(Math.PI*q);o=clamp((1-q)*8);}
  if(up&&up[0]===s0){l=up[1];y-=34*l;rot=-9*l;}
  const h=MATCH(at(s)[2],i,x,y,o,l,rot,sc);if(l>.02)high+=h;else low+=h;});return low+high;};
// light under the place a match has come to, and the shape of the place it has left
const SPOT=(s,o)=>{if(o<=.01)return '';const [x,y]=XY(s),v=at(s)[2]==='v',w=v?96:220,h=v?220:96;return `<div ${ABS} style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${w}px;height:${h}px;border-radius:50px;background:rgba(255,122,70,${f3(.42*o)});box-shadow:0 0 40px 10px rgba(255,122,70,${f3(.5*o)}),inset 0 0 0 4px rgba(255,214,188,${f3(.8*o)})"></div>`;};
const HOLE=(s,o)=>{if(o<=.01)return '';const [x,y]=XY(s),v=at(s)[2]==='v',w=v?24:132,h=v?132:24;return `<div ${ABS} style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${w}px;height:${h}px;border-radius:12px;opacity:${f3(o)};box-shadow:inset 0 0 0 3px rgba(255,226,210,.55);background:rgba(20,4,4,.28)"></div>`;};
// three places for the three answers, cut into the wood beside the box
const SLOTS=(n,k,o=1)=>['3+3=6','8−3=5','9−3=6'].map((s,i)=>{const on=i<n||i===n&&k>0,z=i<n?1:clamp(k),x=590+i*164;return `<div ${ABS} style="left:${x-74}px;top:${BY-46}px;width:148px;height:92px;border-radius:30px;opacity:${f3(o)};display:flex;align-items:center;justify-content:center;font-weight:800;letter-spacing:-.02em;font-size:${on?42:50}px;color:${on?'#FFF6EE':'rgba(255,226,210,.62)'};transform:scale(${f3(on?1+.10*Math.sin(Math.PI*clamp(z)):1)});background:${on?'linear-gradient(165deg,#FF7A52,#DD4023)':'rgba(22,6,6,.44)'};box-shadow:${on?'0 10px 22px rgba(16,2,6,.45),inset 0 2px 0 rgba(255,226,210,.5)':'inset 0 5px 12px rgba(10,2,2,.6),inset 0 -2px 0 rgba(255,214,196,.16)'}">${on?s:'?'}</div>`;}).join('');
const TRAY=(in_,dy=0)=>`<div ${ABS} style="left:0;top:0;width:1080px;height:1920px;transform:translateY(${f1(dy)}px)"><img src="${IM('board.webp')}" style="position:absolute;left:1px;top:802px;width:1078px"><img src="${IM('box.webp')}" style="position:absolute;left:${BX-207}px;top:${BY-89}px;width:415px">${in_}</div>`;
const V='+v',F='0f',HALF=(t,t0)=>clamp((t-t0)/.25);
window.EP=()=>{const at0=k=>T.scenes.find(x=>x.k===k).start,CD=()=>T.end-at0('cta')+.05;
const L=STORYREEL({ask:[['Нэг л шүдэнз хөдөлгөөд'],['Зөв болго',1]],hs:205,pin:' ',bars:0,
 hero:a=>(t,st)=>{const d=CD(),u=st?t:-1,l=Math.sin(Math.PI*clamp((u-1.15)/1.3));return TRAY(SLOTS(st?0:3*(t<d-.35),0)+STICKS(0,{}, {},[V,l]))+(st?PILL('3 хариулттай. Хэдийг нь олох вэ?',540,1560,54,1,'d'):'');},
 hook:{pop:[1.2],hit:[]},
 beats:a=>{const B=(k,o,f)=>a.B(k,{x:'none',nocap:true,...o},f);return [
  B('think',{tick:[.3,1.3,2.3,3.3,4.3]},t=>a.HD(t,[[-9,'Зөв болго'],[0,'Бодоорой','Хугацаа хэрэгтэй бол зогсоогоорой']],{max:205})+TRAY(SLOTS(0,0)+STICKS(0))+COUNT(t,540,1566,92,5,1)),
  B('a1',{pop:[.35],hit:[1.05],good:[1.15]},t=>a.HD(t,[[-9,'Бодоорой'],[0,'9 + 3 = 5','9-өөс нэгийг авъя'],[1.1,'3 + 3 = 6','5-д нэмэхэд 6 болно']],{max:190})+TRAY(HOLE('0f',HALF(t,.5))+SPOT('2e',HALF(t,1.0)*(1-.55*HALF(t,1.9)))+SLOTS(0,spr(t-1.5,.6,10))+STICKS(t,{[F]:[['0f','2e',.35,1.1]]}))),
  B('a2',{pop:[.10,.85],hit:[1.55],good:[1.65]},t=>a.HD(t,[[-9,'3 + 3 = 6'],[0,'9 + 3 = 5','Буцаагаад, нэмэхээс авъя'],[1.6,'8 − 3 = 5','9-д нэмэхэд 8 болно']],{max:190})+TRAY(HOLE('+v',HALF(t,1.0))+SPOT('0e',HALF(t,1.5)*(1-.55*HALF(t,2.4)))+SLOTS(1,spr(t-2.0,.6,10))+STICKS(t,{[F]:[['2e','0f',.05,.6]],[V]:[['+v','0e',.85,1.6]]}))),
  B('a3',{pop:[.10,.85],hit:[1.55],good:[1.65]},t=>a.HD(t,[[-9,'8 − 3 = 5'],[0,'9 + 3 = 5','Буцаагаад, дахиад нэмэхээс'],[1.6,'9 − 3 = 6','5-д нэмэхэд 6 болно']],{max:190})+TRAY(HOLE('+v',HALF(t,1.0))+SPOT('2e',HALF(t,1.5)*(1-.55*HALF(t,2.4)))+SLOTS(2,spr(t-2.0,.6,10))+STICKS(t,{[V]:[['0e','+v',.05,.6],['+v','2e',.85,1.6]]}))),
  B('you',{pop:[.1,.22,.34],hit:[1.2]},t=>{const G={'0a':.05,'0g':.13,'0d':.21,'1a':.29,'1g':.37,'1d':.45};return a.HD(t,[[-9,'9 − 3 = 6'],[0,'1 + 1 = 6','Харин энийг хэн чадах вэ?']],{max:190})+TRAY(SLOTS(3,0,1-HALF(t,.1))+STICKS(t,{[V]:[['2e','2e',-1,0]],[F]:[['0f','+v',.45,1.2]]},G))+PILL('Хариугаа сэтгэгдэлд бичээрэй',540,1560,54,spr(t-1.3,.58,9),'o');}),
 ];}})();
 window.OVER=t=>{const N=[['a1','1-р хариулт'],['a2','2-р хариулт'],['a3','3-р хариулт'],['you','Танд даалгавар']],t0=at0('a1'),e=at0('cta');if(t<t0||t>e+.3)return '';let i=3;while(i>0&&t<at0(N[i][0]))i--;const s=t-at0(N[i][0]),k=spr(s,.58,12),o=clamp((t-t0)/.12)*(1-clamp((t-e)/.25));
  return `<div class="tag ${i<3?'o':'d'}" style="left:540px;top:418px;font-size:40px;padding:.44em .95em .48em;white-space:nowrap;opacity:${f3(o)};transform:translate(-50%,-50%) scale(${f3(.8+.2*k)})">${i<3?OKI:''}${N[i][1]}</div>`;};
 return L;};}
