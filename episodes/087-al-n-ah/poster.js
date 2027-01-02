// 087 «Аль нь ах вэ?» A quiz without a narrator (engine/quizreel.js): which of the two is older. With the answer the older one steps forward, the names turn into years and the gap between them appears.
// Dates: shark scales ≈450 million years, oldest known trees ≈390 million (Discover Wildlife, Live Science); tin can 1810 (Durand), can opener 1855 (Yates; Smithsonian, Wikipedia);
// Döbereiner's lighter 1823, Walker's friction match 1826 (Bristol University, Wikipedia); first Dutch settlers of New York 1624 (Smithsonian), Ulaanbaatar (Örgöö) 1639.
// Pictures: real.py (Blender with Poly Haven light and models); the flame is its own picture, so it can flicker.
{const IM=f=>'../episodes/087-al-n-ah/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,{PILL,OKI}=QUIZ;
const AR={shark:880/1280,tree:1000/960,can:1000/920,opener:1.25,lighter:.92,match:1.25,ub:760/1200,ny:1040/920};
// a flame on a picture: foot (x, y) and height as parts of the picture's width; k = how much of it burns
const FLAME=(t,x,y,h,k,s)=>{if(k<=.01)return '';const a=.55*Math.sin(t*7.1+s)+.3*Math.sin(t*13.7+s*2.1)+.15*Math.sin(t*23+s*.7),b=.6*Math.sin(t*5.3+s)+.4*Math.sin(t*11.9+s*1.7),w=h/1.8/.73,H=h/.73;
 return `<div style="position:absolute;left:${f1(x-h*.95)}px;top:${f1(y-h*1.45)}px;width:${f1(h*1.9)}px;height:${f1(h*1.9)}px;border-radius:50%;background:radial-gradient(circle,rgba(255,168,84,${f3((.5+.06*a)*k)}),rgba(255,120,50,${f3(.16*k)}) 42%,rgba(255,120,50,0) 68%)"></div>`
  +`<img src="${IM('flame.webp')}" style="position:absolute;left:${f1(x-w*.52)}px;top:${f1(y-H*.865)}px;width:${f1(w)}px;transform-origin:52% 86.5%;transform:scale(${f3((1-.05*a)*(.35+.65*k))},${f3((1+.085*a)*k)}) skewX(${f2(2.6*b)}deg)">`;};
const f2=v=>v.toFixed(2);
const DRAW={
 shark:(t,w,g)=>`<img src="${IM('shark.webp')}" style="position:absolute;width:100%;transform:translate(${f1(Math.sin(t*1.5)*w*.012)}px,${f1(Math.sin(t*1.1+1)*w*.010)}px) rotate(${f2(Math.sin(t*1.3)*1.3)}deg)">`,
 lighter:(t,w,g)=>FLAME(t,w*.685,w*.305,w*.41,g,0)+`<img src="${IM('lighter.webp')}" style="position:absolute;width:100%">`,
 match:(t,w,g)=>`<img src="${IM('match.webp')}" style="position:absolute;width:100%">`+FLAME(t,w*.352,w*.285,w*.60,g,2.4)};
const OBJ=(k,x,y,w,t,g=1,css='')=>{const h=w*AR[k];return `<div style="position:absolute;left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;${css}">${DRAW[k]?DRAW[k](t,w,g):`<img src="${IM(k+'.webp')}" style="position:absolute;width:100%">`}</div>`;};
// a pair: who, names, years, winner (0 left, 1 right), widths and middles while counting, middles with the answer, the gap
const R=[
 {p:['shark','tree'],n:['Акул','Мод'],v:['450 сая жил','390 сая жил'],w:0,q:[640,560],x:[312,806],X:[368,862],y:[1120,1095],a:['Акул','Мод үүсэхээс ч өмнө байсан'],g:'60 сая жилээр ах'},
 {p:['can','opener'],n:['Лааз','Онгойлгогч'],v:['1810 он','1855 он'],w:0,q:[500,470],x:[285,800],X:[312,828],y:[1115,1115],a:['Лааз','Эхэндээ цүүцээр онгойлгодог байв'],g:'45 жилээр ах'},
 {p:['lighter','match'],n:['Асаагуур','Шүдэнз'],v:['1823 он','1826 он'],w:0,q:[520,400],x:[272,815],X:[310,835],y:[1172,1172],a:['Асаагуур','Анхных нь устөрөгчөөр асдаг байв'],g:'3 жилээр ах'},
 {p:['ub','ny'],n:['Улаанбаатар','Нью-Йорк'],v:['1639 он','1624 он'],w:1,q:[620,550],x:[296,806],X:[262,776],y:[1150,1100],a:['Нью-Йорк','Үндэслэсэн нь нидерландчууд'],g:'15 жилээр ах'}];
const NY=1428;
// t = time in the round, r = since the answer
const PAIR=(i,t,r,st)=>{const q=R[i],z=r<0?0:spr(r,.62,7.5),k=st?1:[0,1].map(j=>spr(t-.02-j*.09,.72,7)),lose=clamp(r/.45);
 return [1-q.w,q.w].map(j=>{const win=j===q.w,e=st?1:k[j],w=q.q[j]*lerp(1,win?1.14:.84,z),x=lerp(q.x[j],q.X[j],z)+(1-e)*(j?700:-700),y=q.y[j]+Math.sin(t*1.1+j*2)*4;
  return OBJ(q.p[j],x,y,w,t,win||r<0?1:1-lose,win||r<0?'':`filter:brightness(${f3(1-.42*clamp(z))})`);}).join('')
 +[0,1].map(j=>{const win=j===q.w,e=st?1:spr(t-.22-j*.09,.58,10),x=lerp(j?805:275,q.X[j],clamp(z));
  return PILL(r<0?q.n[j]:(win?OKI:'')+q.v[j],x,NY,r<0?50:54,r<0?e:.72+.28*spr(r-.05*j,.5,11),r>=0&&win?'o':'d');}).join('')
 +(r<.35?'':PILL(q.g,540,1590,64,spr(r-.35,.5,10),'d'));};
window.EP=()=>QUIZREEL({ask:[['Улаанбаатар уу, Нью-Йорк уу?'],['Аль нь ах вэ?',1]],hs:230,cy:1590,tease:'4 асуулт. Хэдийг нь таах вэ?',
hero:a=>(t,st)=>{const g=st?t:t-CD();return PAIR(3,g,-1,1);},
hook:{pop:[],hit:[]},
rounds:a=>R.map((q,i)=>({q:['Аль нь ах вэ?',''],a:q.a,c:(t,r)=>PAIR(i,t,r)}))})();}
