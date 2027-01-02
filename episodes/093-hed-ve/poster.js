// 093 «Хонь + морь × тэмээ = хэд вэ?»: a sum with felt animals. No narrator. 3 sheep = 30 -> 10; 10 + 2 horses = 20 -> 5; 5 + 2 camels = 9 -> 2; 10 + 5 × 2 = 20, because the product comes first.
{const IM=f=>'../episodes/093-hed-ve/img/'+f,ABS='class="a"',{PILL,COUNT,OKI}=QUIZ;
// where the animal stands in its picture (640 × 600): its middle and its feet
const MID={sheep:[.535,.690],horse:[.535,.762],camel:[.572,.782]};
const ANI=(k,x,y,w,css='')=>`<img src="${IM(k+'.webp')}" style="position:absolute;left:${f1(x-MID[k][0]*w)}px;top:${f1(y-MID[k][1]*w*600/640)}px;width:${f1(w)}px;max-width:none;${css}">`;
const SIGN=(s,x,y,fs,c='#FFEBDD')=>`<div ${ABS} style="left:${f1(x-150)}px;top:${f1(y-fs*.62)}px;width:300px;text-align:center;font-weight:800;font-size:${fs}px;line-height:1.2;letter-spacing:-.04em;color:${c}">${s}</div>`;
const VAL=(n,x,y,k)=>k<=0?'':`<div class="tag o" style="left:${f1(x)}px;top:${f1(y)}px;width:82px;height:60px;border-radius:24px;padding:0;display:flex;align-items:center;justify-content:center;font-size:42px;opacity:${f3(clamp(k*2))};transform:translate(-50%,-50%) scale(${f3(.4+.6*k)})">${n}</div>`;
const ROWS=[['sheep','+','sheep','+','sheep','30'],['sheep','+','horse','+','horse','20'],['horse','+','camel','+','camel','9'],['sheep','+','horse','×','camel','?']],WORTH={sheep:10,horse:5,camel:2},Y=i=>916+i*152+(i===3?10:0);
// the four rows. o = {on: the row that is being solved, v: how far the worth of each kind is shown (0…1), ans: the last row's answer, pair: light round horse × camel}
const SUMS=(t,o={})=>ROWS.map((r,i)=>{const k=o.in_?spr(t-.02-i*.09,.72,8):1,last=i===3,dim=o.on==null||o.on===i?1:o.dimmed??.34,h=last?158:140,y=Y(i),hot=last&&(o.on==null||o.on===3);if(k<=0)return '';
  const X=[132,252,372,492,612],hop=j=>o.on===i?-9*Math.abs(Math.sin((t+j*.13)*5.2))*Math.exp(-1.6*Math.max(0,t-j*.13)):0;
  return `<div ${ABS} style="left:40px;top:${f1(y-h/2)}px;width:1000px;height:${h}px;border-radius:48px;opacity:${f3(dim)};transform:translateX(${f1((1-k)*(i%2?1100:-1100))}px);background:${hot?'linear-gradient(165deg,#FF7A52,#D93E22)':'linear-gradient(165deg,rgba(86,30,36,.90),rgba(38,13,19,.92))'};box-shadow:0 20px 40px rgba(16,2,6,.42),inset 0 2px 0 rgba(255,226,210,${hot?.5:.2})">`
   +(last&&o.pair>0?`<div ${ABS} style="left:272px;top:12px;width:${f1(440)}px;height:${h-24}px;border-radius:40px;opacity:${f3(o.pair)};background:rgba(60,10,8,.34);box-shadow:inset 0 0 0 5px #FFE9DC"></div>`:'')
   +[0,2,4].map(j=>ANI(r[j],X[j],h-(last?24:18)+hop(j),last?308:288,`filter:drop-shadow(0 6px 5px rgba(24,4,4,.35))`)).join('')+[1,3].map(j=>SIGN(r[j],X[j],h/2,r[j]==='×'?84:76)).join('')+SIGN('=',742,h/2,76)
   +SIGN(last&&o.ans?o.ans:r[5],868,h/2,last?112:96,'#FFF6EE')+[0,2,4].map(j=>VAL(WORTH[r[j]],X[j]+56,30,(o.v||{})[r[j]]||0)).join('')+'</div>';}).join('');
window.EP=()=>{const at0=k=>T.scenes.find(x=>x.k===k).start,CD=()=>T.end-at0('cta')+.05;
const L=STORYREEL({ask:[['Хонь + морь × тэмээ'],['Хэд вэ?',1]],hs:215,pin:' ',bars:0,
 hero:a=>(t,st)=>SUMS(t)+(st?PILL('Яараад алдуузай',540,1572,54,1,'d'):''),
 hook:{pop:[],hit:[]},
 beats:a=>{const B=(k,o,f)=>a.B(k,{x:'none',nocap:true,...o},f),P=(t,s)=>spr(t-s,.55,10);return [
  B('think',{tick:[.3,1.3,2.3,3.3,4.3]},t=>a.HD(t,[[-9,'Хэд вэ?','Хонь + морь × тэмээ'],[0,'Бодоорой','Хугацаа хэрэгтэй бол зогсоогоорой']],{max:205})+SUMS(t)+COUNT(t,540,1572,92,5,1)),
  B('s1',{pop:[.55,.67,.79],good:[.6]},t=>a.HD(t,[[-9,'Бодоорой','Хугацаа хэрэгтэй бол зогсоогоорой'],[0,'Хонь = 10','30-ыг гуравт хуваахад']],{max:205})+SUMS(t,{on:0,v:{sheep:P(t,.55)}})),
  B('s2',{pop:[.6,.72],good:[.65]},t=>a.HD(t,[[-9,'Хонь = 10','30-ыг гуравт хуваахад'],[0,'Морь = 5','Үлдсэн 10-ыг хоёрт хуваахад']],{max:205})+SUMS(t,{on:1,v:{sheep:1,horse:P(t,.6)}})),
  B('s3',{pop:[.6,.72],good:[.65]},t=>a.HD(t,[[-9,'Морь = 5','Үлдсэн 10-ыг хоёрт хуваахад'],[0,'Тэмээ = 2','Үлдсэн 4-ийг хоёрт хуваахад']],{max:205})+SUMS(t,{on:2,v:{sheep:1,horse:1,camel:P(t,.6)}})),
  B('s4',{pop:[.5,1.6],hit:[2.45],good:[2.6]},t=>a.HD(t,[[-9,'Тэмээ = 2','Үлдсэн 4-ийг хоёрт хуваахад'],[0,'10 + 5 × 2','Үржих нь эхэлдэг'],[2.4,'20','Таных таарсан уу?']],{max:230})+SUMS(t,{on:3,v:{sheep:1,horse:1,camel:1},pair:clamp((t-.9)/.3)*(1-clamp((t-2.3)/.3)),ans:t>2.45?'20':''})
   +PILL('5 × 2 = 10, тэгээд 10 нэмнэ',540,1572,54,spr(t-1.2,.58,9)*(1-clamp((t-3.5)/.2)),'d')+PILL('30 гарсан бол нэмэхийг түрүүлжээ',540,1572,52,spr(t-3.7,.58,9),'o')),
 ];}})();
 window.OVER=()=>'';                                                                 // no pinned question here: the sum itself stays on the screen
 return L;};}
