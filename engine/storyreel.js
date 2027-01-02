// Story reels in the v8 look: ONE question and its answer, always told in the same order (episodes/reel-structure.md):
//   hook  the whole question, readable with the sound off, over the one picture that shows it            0–3 s
//   a     the answer, in one sentence                                                                    3–8 s
//   s1…   why / how, in two or three steps: one sentence and one picture each                            8–20 s
//   last  "so what": what it means for us, or a twist                                                    20–25 s
//   cta   follow; its last frames are the first frame again, so the reel loops
// After the hook the question stays pinned under the logo, and thin bars show how far the story is.
// poster.js:  {window.EP=()=>STORYREEL({ask:[['жижиг мөр'],['Том мөр',1],['жижиг мөр']],pin:'Асуулт бүтнээрээ?',hs:210,cred:'…',
//   hero:a=>(t,st)=>html,hook:{…},beats:a=>[a.B('a',{…},t=>a.HD(t,[[0,'Том үг',a.CH('Хариулт')+'жижиг мөр']])+a.PC(…)),…]})();}
// Words: ask = the full question (≤3 lines, one of them big); a headline = a whole short phrase (small line + big words), one per beat, two at most.
window.STORYREEL=C=>()=>{
const FL=C.fl||76,YA=C.ya||404,YP=C.yp||412,YB=C.yb||586,YL=YB-FL*1.5,BW=C.bw||980,R1=PRK.R1,RING=PRK.RING;
const bare=s=>String(s).replace(/<[^>]+>/g,''),LF=(s,max=FL)=>Math.min(max,FITW(bare(s),940,max,-.03));
// a small orange chip inside a line: «Хариулт», «1», «2»
const CH=s=>`<span style="display:inline-block;vertical-align:.16em;margin-right:.42em;padding:.24em .62em .28em;border-radius:.56em;font-size:.58em;font-weight:700;letter-spacing:0;line-height:1.05;color:#fff;background:linear-gradient(180deg,#FF7650,#E4482A);box-shadow:inset 0 2px 0 rgba(255,226,210,.45)">${s}</span>`;
// headlines of a beat: L = [[time,'Big words' (or 'two\nlines'),'small line'[, largest size]],…]; a first item at time -9 is the headline the beat before ended on (it sinks away)
const fsz=(q,max)=>Math.min(...String(q[1]).split('\n').map(s=>FITW(s,BW,q[3]||max)));
const HD=(t,L,o={})=>{const max=o.max||200;let i=-1;L.forEach((q,j)=>{if(t>=q[0]-.05)i=j;});if(i<0)return '';
 const big=(q,f)=>{const fs=fsz(q,max);return String(q[1]).split('\n').map((s,n)=>BIG(s,540,YB+n*fs*.9,fs,{f})).join('');},
  ld=(q,css='')=>q[2]?TX(q[2],540,YL+(FL-LF(q[2]))*.55,LF(q[2]),'sm',css):'';
 let h='';const q=L[i],p=i?L[i-1]:null,z=t-q[0]+.05,a=t-q[0],k=eo(a/.45);
 if(p&&z<.4)h+=(p[2]&&p[2]!==q[2]?ld(p,`opacity:${f3(1-clamp(z/.16))}`):'')+big(p,SINK(z,0,.012));
 return h+(p&&p[2]===q[2]||q[0]<=0&&o.st0?ld(q):ld(q,`opacity:${f3(eo(a/.3))};transform:translateX(-50%) translateY(${f1((1-k)*46)}px);${a<.4?`filter:blur(${f1((1-k)*9)}px);`:''}`))+big(q,q[0]<=0&&o.st0?undefined:RISE(t,q[0]+(i?.04:0),.028));};
// the question of the first frame: lines stacked from YA down
const ASKL=(()=>{let y=YA;return C.ask.map(([tx,big],i)=>{const fs=big?FITW(tx,BW,C.hs||210):LF(tx),r={tx,big,fs,y},nx=C.ask[i+1];y+=big?fs*(nx&&nx[1]?.9:1):fs*(nx&&nx[1]?1.5:1.22);return r;});})();
const ASK=(f)=>ASKL.map((r,i)=>r.big?BIG(r.tx,540,r.y,r.fs,f?{f:f(i)}:{}):TX(r.tx,540,r.y,r.fs,'sm')).join('');
const A={...PRK,HD,CH,ASK,B:PRK.Z,FL,YB,YL},HERO=C.hero(A),CR=C.cred?CRED(C.cred):'',FIRST=(t=0)=>ASK()+HERO(t,1)+CR;
// over every scene, never cut: the pinned question and the bars
const PF=Math.min(C.pf||40,FITW(C.pin,880,C.pf||40,-.025));
window.OVER=t=>{const B=K.filter(b=>!b.cta&&b.k!=='hook');if(!B.length)return '';const t0=B[0].t,ct=K.find(b=>b.cta),t1=ct?ct.t:T.end;if(t<t0||t>t1+.3)return '';
 const k=spr(t-t0-.03,.62,11),o=clamp((t-t0)/.12)*(1-clamp((t-t1)/.25)),n=B.length,bw=C.barw||46,g=8,x0=540-(n*bw+(n-1)*g)/2;
 return `<div class="tag d" style="left:540px;top:${YP}px;font-size:${PF}px;padding:.5em 1em .54em;opacity:${f3(o)};transform:translate(-50%,-50%) translateY(${f1((1-k)*46)}px) scale(${f3(.62+.38*k)})">${C.pin}</div>`
  +(C.bars===0?'':B.map((b,j)=>{const q=clamp((t-b.t)/b.d);return `<div class="a" style="left:${f1(x0+j*(bw+g))}px;top:${f1(YP+PF*1.08+10)}px;width:${bw}px;height:7px;border-radius:4px;background:rgba(255,226,210,.24);opacity:${f3(o*clamp((t-t0-.1-j*.04)/.2))};overflow:hidden"><div style="width:${f1(q*100)}%;height:100%;border-radius:4px;background:#FFE2D2"></div></div>`;}).join(''));};
const PLAY='<svg width=".78em" height=".78em" viewBox="0 0 24 24" fill="#fff" style="vertical-align:-.06em;margin-right:.3em"><path d="M5 3.2v17.6a1.4 1.4 0 0 0 2.1 1.2L22 13.2a1.4 1.4 0 0 0 0-2.4L7.1 2A1.4 1.4 0 0 0 5 3.2z"/></svg>',OK='<svg width=".8em" height=".8em" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5.5 5.5L20 7"/></svg>';
return [
{k:'hook',st0:true,L:{x:0,y:0,k:1},x:'none',l:R1,...(C.hook||{}),c:(t,d)=>C.hookc?C.hookc(A,t,d,FIRST):FIRST(t)},
...C.beats(A),
...(()=>{const YT=T.scenes.some(x=>x.k==='cta')&&T.words.some(w=>w.w==='YouTube'&&w.s>=T.scenes[T.scenes.length-1].start),f0=YT?W('cta','биднийг')-.12:0,tap=W('cta','дагаарай')+.12,YBT=1596;
 return [{k:'cta',off:-.05,cta:true,nocap:true,L:{x:0,y:0,k:1},fast:[[0,.7]],pop:YT?[.75,f0+.5]:[.95],keys:[tap],l:R1,
 c:(t,d)=>{if(t<f0)return HD(t,[[0,'YouTube','Бүтэн бичлэг нь']],{max:230})+HERO(t,0)+TG(PLAY+'Бүтнээр нь үзэх',540,YBT,64,'o',t,.75,{ph:1,r:0})+CR;
  const q=t-f0,at=YT?.5:.95,out=t>d-.8,on=t>tap,pr=bump(t,tap-.1,.26),fo=out?1-clamp((t-d+.8)/.2):1;
  return `<div style="opacity:${f3(fo)}">${HD(q,YT?[[-9,'YouTube','Бүтэн бичлэг нь'],[0,'Дагаарай',C.follow||'Өдөр бүр нэг шинэ мэдлэг']]:[[0,'Дагаарай',C.follow||'Өдөр бүр нэг шинэ мэдлэг']],{max:230})}</div>`
   +(out?`<div style="opacity:${f3(clamp((t-d+.62)/.3))}">${ASK(()=>RISE(t,d-.62,.012))}</div>`:'')+HERO(t,0)
   +`<div style="opacity:${f3(fo)}">`+TG(on?'Дагалаа '+OK:'+ Дагах',540,YBT,68,on?'d':'o',q,at,{ph:1,r:0,css:`scale:${f3(1-.1*pr)};`})+'</div>'+(on?RING(540,YBT,t-tap,300):'')+CR;}}];})(),
];};
