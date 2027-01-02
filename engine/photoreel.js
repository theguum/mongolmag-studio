// Photo reels in the v8 look: real photographs as heroes, big words, few tags. Loaded by poster.html.
// poster.js:  window.EP=PHOTOREEL({q,h,hs,follow,cred,hero:(t,st0,out)=>html,tags:(t,at,st0)=>html,scenes:a=>[a.Z('s1',{…},(t,d)=>html),…]})
// the shared pieces (also used by storyreel.js)
const PRK=(()=>{
const YS=420,YH=512,sw=(t,a=.7,f=.8,p=0)=>Math.sin(t*f+p)*a,ep=(id,f)=>`../episodes/${id}/img/${f}`;
const RAYS=(x,y,t,o,n=6)=>Array.from({length:n},(_,i)=>RAY(x,y,1700,10+i%3*3,i*180/n+t*9,.34*o)).join(''),R1=()=>RAY(930,560,900,16,-24,.5);
const RING=(x,y,q,R=430)=>q<=0||q>=.55?'':`<div class="a" style="left:${f1(x-R*eo(q/.5))}px;top:${f1(y-R*eo(q/.5))}px;width:${f1(2*R*eo(q/.5))}px;height:${f1(2*R*eo(q/.5))}px;border-radius:50%;box-shadow:inset 0 0 0 ${f1(12*(1-q/.55))}px rgba(255,226,210,${f3(.8*(1-q/.55))})"></div>`;
// a photograph as a card that rises from below, leans a little and lets a soft light pass over it
const PC=(src,t,o={})=>{const at=o.at0||0,k=o.st0?1:spr(t-at,.74,6.8);if(k<=0)return '';const y=o.y??1096,h=o.h??660,w=o.w??980,g=clamp((t-at-.35)/1.5);
 return PHOTO(src,o.x??540,y+(1-k)*1500,w,h,{r:64,z0:1.04,z1:1.13,d:7,...o,t:t-at,tf:`perspective(1900px) rotateY(${f1(sw(t,2.6,.7,o.ph||0)+(1-k)*16)}deg) rotateX(${f1(sw(t,1.4,.9))}deg) rotate(${f1((o.r||0)+(1-k)*5)}deg)`,
  over:(o.over||'')+(g>0&&g<1?`<div class="a" style="inset:0;mix-blend-mode:screen;background:linear-gradient(112deg,transparent ${f1(g*150-40)}%,rgba(255,232,220,.34) ${f1(g*150-25)}%,transparent ${f1(g*150-10)}%)"></div>`:'')});};
// a cut-out standing on yb with a soft shadow on the ground
const CUT=(src,ar,t,o={})=>{const at=o.at0||0,k=o.st0?1:spr(t-at,.72,6.6);if(k<=0)return '';const w=(o.w??900)*(1+.008*Math.min(9,t)),x=(o.x??540)+(1-k)*(o.dx??0),yb=o.yb??1430,h=w*ar;
 return `<div class="a" style="left:${f1(x-w*.44)}px;top:${f1(yb-34)}px;width:${f1(w*.88)}px;height:68px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,4,8,${f3(.6*clamp(k))}),transparent);opacity:${o.noshadow?0:1}"></div>`+THING(src,x,yb-h+(1-k)*(o.dy??1400),w,ar,{sh:.7,glint:clamp((t-at-.5)/1.2),tf:`rotate(${f1((o.r||0)+sw(t,o.sw??.5,1))}deg)`,to:'50% 90%',o:o.o});};
// fades a picture out toward the bottom, so a cut edge is never seen
const FADE=(h,y0=1330,y1=1440)=>`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(180deg,#000 ${y0}px,transparent ${y1}px);mask-image:linear-gradient(180deg,#000 ${y0}px,transparent ${y1}px)">${h}</div>`;
const GAL=(t,x,yb,w,c='#FFE9DC')=>{const h=w*500/860,n=Math.floor(t*15)%11,m=`url(${ep('L022-mongol-mori','gallop.webp')}) ${f3(n/11*100)}% 0/1200% 100% no-repeat`;return `<div class="a" style="left:${f1(x-w/2)}px;top:${f1(yb-h*.968)}px;width:${f1(w)}px;height:${f1(h)}px;filter:drop-shadow(0 30px 30px rgba(20,4,8,.45))"><div class="a" style="inset:0;background:${c};-webkit-mask:${m};mask:${m}"></div></div>`;};
const DUST=(t,x,y,n=10)=>SVG(Array.from({length:n},(_,i)=>{const q=(t*.9+i/n)%1;return `<circle cx="${f1(x-q*330-rnd(i,2)*60)}" cy="${f1(y-q*70-rnd(i,3)*24)}" r="${f1(12+q*70)}" fill="#FFD9C2" opacity="${f3(.5*(1-q)*Math.min(1,q*5))}"/>`;}).join(''),'filter:blur(13px)');
const HD=(t,L,o={})=>SEQ(t,L,540,YH,980,o.max||230,{sf:58});
const Z=(k,o,draw)=>({k,x:'zoom',L:{x:0,y:0,k:1.05},l:t=>RAYS(540,1060,t,.6),c:draw,...o});
return {YS,YH,sw,ep,RAYS,R1,RING,PC,CUT,FADE,GAL,DUST,HD,Z,W};})();
window.PHOTOREEL=C=>()=>{const A=PRK,{YS,YH,R1,RING}=A;
const F0=FITW(C.h,980,C.hs||400),HERO=C.hero(A),TAGS=C.tags||(()=>''),CR=C.cred?CRED(C.cred):'';
return [
{k:'hook',st0:true,L:{x:0,y:0,k:1},x:'none',l:R1,...(C.hook||{}),c:(t,d)=>C.hookc?C.hookc(A,t,d,()=>TX(C.q,540,YS,58,'sm')+BIG(C.h,540,YH,F0)+HERO(t,1)+TAGS(t,0,1)+CR):TX(C.q,540,YS,58,'sm')+BIG(C.h,540,YH,F0)+HERO(t,1)+TAGS(t,0,1)+CR},
...C.scenes(A),
...(()=>{const YT=T.scenes.some(x=>x.k==='cta')&&T.words.some(w=>w.w==='YouTube'&&w.s>=T.scenes[T.scenes.length-1].start),f0=YT?W('cta','биднийг')-.12:0,tap=W('cta','дагаарай')+.12;
 const PLAY='<svg width=".78em" height=".78em" viewBox="0 0 24 24" fill="#fff" style="vertical-align:-.06em;margin-right:.3em"><path d="M5 3.2v17.6a1.4 1.4 0 0 0 2.1 1.2L22 13.2a1.4 1.4 0 0 0 0-2.4L7.1 2A1.4 1.4 0 0 0 5 3.2z"/></svg>';
 return [{k:'cta',off:-.05,cta:true,nocap:true,L:{x:0,y:0,k:1},fast:[[0,.7]],pop:YT?[.75,f0+.5]:[.95],keys:[tap],l:R1,
 c:(t,d)=>{if(t<f0)return SMALL('Бүтэн бичлэг нь',540,YS,58,t,.05)+BIG('YouTube',540,YH,FITW('YouTube',960,230),{f:RISE(t,.12,.03)})+HERO(t,0)+TG(PLAY+'Бүтнээр нь үзэх',540,1590,64,'o',t,.75,{ph:1,r:0})+CR;
  const q=t-f0,at=YT?.5:.95,out=t>d-.8,on=t>tap,pr=bump(t,tap-.1,.26);return (out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.2))}">`:'')+SMALL(C.follow||'Өдөр бүр нэг шинэ мэдлэг',540,YS,58,q,.05)+(out?'</div>'+`<div style="opacity:${f3(clamp((t-d+.6)/.25))}">${TX(C.q,540,YS,58,'sm')}</div>`:'')
  +(t<d-.2?BIG('Дагаарай',540,YH,FITW('Дагаарай',960),{f:out?SINK(t,d-.8,.02):RISE(q,.08,.03)}):'')+(out?BIG(C.h,540,YH,F0,{f:RISE(t,d-.6,.02)}):'')+HERO(t,0)
  +(out?`<div style="opacity:${f3(1-clamp((t-d+.8)/.15))}">`:'')+TG(on?'Дагалаа <svg width=".8em" height=".8em" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5.5 5.5L20 7"/></svg>':'+ Дагах',540,1590,68,on?'d':'o',q,at,{ph:1,r:0,css:`scale:${f3(1-.1*pr)};`})+(out?'</div>':'')+(on?RING(540,1590,t-tap,300):'')+(t>d-.6?TAGS(t,d-.6,0):'')+CR;}}];})(),
];};
