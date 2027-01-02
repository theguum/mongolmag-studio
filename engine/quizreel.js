// Quiz reels in the v8 look, told without a narrator («Таагаарай»): the first frame asks, four rounds follow (the thing that is asked + 3-2-1, then the answer and one fact),
// the last picture asks how many were right, and only the free ending clip is spoken. Built on engine/storyreel.js; timing.json and voice.mp3 come from engine/quiz.py.
// poster.js:  {window.EP=()=>QUIZREEL({ask:[['жижиг мөр'],['Том асуулт',1]],hs:210,cred:'…',hero:a=>(t,st)=>html,
//   rounds:a=>[{q:['Том асуулт','жижиг мөр (санаа өгөх)'],a:['Хариулт','нэг баримт'],c:(t,r,d)=>html},…]})();}      r = seconds since the answer (below 0 = still counting)
// more: askend (what the headline of the first frame ends on), tease, teasey, cy (place of the count), qmax (largest size of a question), under:1 (pictures pass behind the words)
window.QUIZ=(()=>{const AT=.3,STEP=.8,RV=AT+3*STEP;
// the count: a dark glass button, its orange ring runs empty, the number jumps in; at the answer it opens and is gone (N numbers, step seconds each)
const COUNT=(t,x,y,R=90,N=3,step=STEP)=>{const rv=AT+N*step;if(t<AT-.25||t>rv+.3)return '';const k=spr(t-AT+.25,.6,11),q=(t-AT)/step,i=clamp(Math.floor(q),0,N-1),z=clamp(q-i,0,1),out=clamp((t-rv)/.26),c=2*Math.PI*(R-11),b=1+.05*Math.exp(-9*z)*(q>=0?1:0),n=eo(clamp(z*step/.16));
 return `<div class="a" style="left:${f1(x-R)}px;top:${f1(y-R)}px;width:${2*R}px;height:${2*R}px;border-radius:50%;opacity:${f3(clamp(k*2)*(1-out))};transform:scale(${f3((.5+.5*k)*b*(1+.5*eo(out)))});background:radial-gradient(circle at 50% 26%,#5E1D24,#2C0B11 72%);box-shadow:0 22px 44px rgba(16,2,6,.55),inset 0 3px 0 rgba(255,214,196,.22),inset 0 -6px 14px rgba(0,0,0,.35)">`
  +`<svg width="${2*R}" height="${2*R}" style="position:absolute;left:0;top:0"><circle cx="${R}" cy="${R}" r="${R-11}" fill="none" stroke="rgba(255,226,210,.16)" stroke-width="10"/><circle cx="${R}" cy="${R}" r="${R-11}" fill="none" stroke="#FF6A42" stroke-width="10" stroke-linecap="round" stroke-dasharray="${f1(c*clamp(1-q/N,.0001,1))} ${f1(c)}" transform="rotate(-90 ${R} ${R})"/></svg>`
  +`<div class="a" style="left:0;top:0;width:${2*R}px;height:${2*R}px;display:flex;align-items:center;justify-content:center;font-family:inherit;font-weight:800;font-size:${f1(R*1.06)}px;letter-spacing:-.03em;color:#FFF3E6;opacity:${f3(q<0?1:n)};transform:scale(${f3(q<0?1:1.5-.5*n)})">${N-i}</div></div>`;};
const PILL=(tx,x,y,fs,k,c='d',css='')=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))};${css}">${tx}</div>`;
const OKI='<svg width=".8em" height=".8em" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" style="margin-right:.2em;vertical-align:-.04em"><path d="M4 13l5.5 5.5L20 7"/></svg>';
return {AT,STEP,RV,COUNT,PILL,OKI};})();
window.QUIZREEL=C=>()=>{const {RV,AT,STEP,COUNT,PILL,OKI}=QUIZ,N=T.scenes.filter(s=>/^q\d/.test(s.k)).length,CY=C.cy||1560;
 const L=STORYREEL({pin:' ',bars:0,...C,
  beats:a=>{const R=C.rounds(a),ans=i=>R[i].a,max=C.max||215;return [
   ...R.map((r,i)=>a.B('q'+(i+1),{x:'none',nocap:true,tick:[AT,AT+STEP,AT+2*STEP],good:[RV],hit:C.still?[]:[RV+.05],...(r.o||{})},(t,d)=>{const h=a.HD(t,[...(i?[[-9,ans(i-1)[0],ans(i-1)[1]]]:[[-9,C.askend||C.ask.find(x=>x[1])[0]]]),[0,r.q[0],r.q[1],r.qmax],[RV-.04,r.a[0],r.a[1]]],{max:r.max||max}),c=r.c(t,t-RV,d);return (C.under?c+h:h+c)+COUNT(t,r.cx||540,r.cy||CY)+a.credit;})),
   a.B('score',{x:'none',nocap:true,pop:[.2]},(t,d)=>a.HD(t,[[-9,ans(N-1)[0],ans(N-1)[1]],[0,C.score?.[0]||'Хэдийг таасан бэ?',C.score?.[1]||'Дөрвөн асуултаас']],{max})+(C.scorec?C.scorec(t,d):'')
    +Array.from({length:N+1},(_,j)=>{const x=540+(j-N/2)*188,k=spr(t-.3-j*.09,.55,9),h=bump(t,.95+j*.13,.3);return k<=0?'':`<div class="tag ${h>.25||j===N&&t>1.55?'o':'d'}" style="left:${f1(x)}px;top:${C.scorey||1150}px;width:150px;height:150px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;font-size:86px;transform:translate(-50%,-50%) translateY(${f1((1-k)*90)}px) scale(${f3((.5+.5*k)*(1+.1*h))});opacity:${f3(clamp(k*2))}">${j}</div>`;}).join('')
    +PILL('Сэтгэгдэлд бичээрэй',540,(C.scorey||1150)+190,54,spr(t-.9,.55,9),'d')),
  ];},
  hero:a=>{a.credit=C.cred?CRED(C.cred):'';const H=C.hero(a),CD=T.end-T.scenes.find(x=>x.k==='cta').start+.05;return (t,st)=>H(t,st)+PILL(C.tease||'4 асуулт. Хэдийг таах вэ?',540,C.teasey||CY,54,st?1:spr(t-CD+.5,.6,11),'d');}})();
 // over every round: which question this is, or that this is the answer; and four bars
 window.OVER=t=>{const B=K.filter(b=>/^q\d/.test(b.k));if(!B.length)return '';const t0=B[0].t,e=B[N-1].t+B[N-1].d;if(t<t0||t>e+.3)return '';
  let i=N-1;while(i>0&&t<B[i].t)i--;const u=t-B[i].t,an=u>=RV,o=clamp((t-t0)/.12)*(1-clamp((t-e)/.25)),s=an?u-RV:u,k=spr(s,.58,12),bw=C.barw||64,g=9,x0=540-(N*bw+(N-1)*g)/2;
  return `<div class="tag ${an?'o':'d'}" style="left:540px;top:412px;font-size:39px;padding:.44em .95em .48em;white-space:nowrap;opacity:${f3(o)};transform:translate(-50%,-50%) scale(${f3(.8+.2*k)})">${an?OKI+'Хариулт':(i+1)+'-р асуулт'}</div>`
   +B.map((b,j)=>{const q=clamp((t-b.t)/b.d);return `<div class="a" style="left:${f1(x0+j*(bw+g))}px;top:466px;width:${bw}px;height:8px;border-radius:4px;background:rgba(255,226,210,.24);opacity:${f3(o)};overflow:hidden"><div style="width:${f1(q*100)}%;height:100%;border-radius:4px;background:#FFE2D2"></div></div>`;}).join('');};
 return L;};
