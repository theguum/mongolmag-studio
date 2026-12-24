// 027 QWERTY: beats of the glowing plate (design v7)
window.EP=()=>{
const G='ABCDEF',Q='QWERTY',tSwap=W('hook','байдаггүй')-W('hook','цагаан');
// one keyboard key: the letter rolls over from the alphabet to the real order
const KEYC=i=>t=>{const a=t-tSwap-i*.05,k=clamp(a/.3),L=(ch,cls,o,y)=>`<div class="col" style="opacity:${f3(o)};transform:translateY(${f1(y)}px)"><div class="ln" style="font-size:210px;line-height:1"><span class="${cls}" style="display:inline-block">${ch}</span></div></div>`;return L(G[i],'gd',1-eo(k*1.6),-90*eo(k))+(k>0?L(Q[i],'g',eo(k*1.4),110*(1-spr(a,.6,11))):'');};
const KEYP=i=>t=>{const k=eio((t-tSwap-i*.05)/.35);return {x:540+(i%3-1)*300,y:800+(i>2?150:-150),w:276,h:276,r:.5,a:90,p:lerp(.06,1.05,k),th:lerp(.6,1,k),t:lerp(.8,1,k)};};
const t0=W('s2','холдуулж')-W('s2','ойр');
const PAIR=s=>t=>{const k=spr(t-t0,.55,7.5),q=eo((t-t0)/.5),n=Math.sin(t*26)*3*(1-q);return {x:540+s*lerp(178,246,k)+n*s,y:800+s*lerp(0,168,k),w:lerp(384,392,q),h:lerp(384,392,q),a:s<0?lerp(0,60,q):lerp(180,240,q),p:lerp(1.35,.5,q),th:lerp(1.15,.7,q)};};
const LET=(ch,fs,cls='g')=>COL(`<div class="ln" style="font-size:${fs}px;line-height:1"><span class="${cls}" style="display:inline-block">${ch}</span></div>`);
const ROW='QWERTYUIOP',WORD='TYPEWRITER',ta=W('s4','бичгийн')-W('s4','англиар'),tb=W('s4','бичиж')-W('s4','англиар'),tz=W('s4','болно')-W('s4','англиар');
const at=i=>lerp(ta,tb,i/9);
// clear glass key; k = 0 unlit .. 1 red
const KEY=(c,w,h,rad,fs,k,st='',red=false)=>{const m=(a,b)=>lerp(a,b,k).toFixed(0),top=red?[m(238,30),m(234,56)]:[238,234],bot=red?[m(238,14),m(234,38)]:[m(238,206),m(234,198)];return `<div style="width:${w}px;height:${h}px;border-radius:${rad}px;${rad*2>=w?'':'corner-shape:superellipse(1.5);'}background:linear-gradient(180deg,rgba(${red?m(244,204):244},${top[0]},${top[1]},${f3(lerp(.24,1,k))}),rgba(${red?m(244,168):m(244,214)},${bot[0]},${bot[1]},${f3(lerp(.08,.95,k))}));box-shadow:inset 0 2px 0 rgba(244,238,234,.5),inset 0 0 0 1.5px rgba(244,238,234,.16),0 0 ${f1(k*(red?30:22))}px rgba(${red?'181,18,42':'244,238,234'},${f3(k*(red?.6:.3))});color:${red||k<.5?'#F5F0E6':'#111111'};display:flex;align-items:center;justify-content:center;font-size:${fs}px;letter-spacing:0;${st}">${c}</div>`;};
// a whole keyboard; the first row lights up when "it stayed the same" is said
const KB=(rows,rd,t,k)=>COL(rows.map((q,j)=>`<div style="display:flex;gap:11px;margin-top:${j?11:0}px;transform:translateX(${[-12,12,rd?-44:4][j]}px)">${q.split('').map((c,i)=>KEY(c,72,72,rd?36:22,42,j?0:k,IN(t,.05+i*.025+j*.07,0,24))).join('')}</div>`).join(''));
const same=(t,w)=>eo((t-W('s3','хэвээрээ')+W('s3',w))/.4);
return [
// ---------- cover: complete at t = 0 ----------
{k:'hook',p:{y:858,w:900,h:930,p:1.05,th:1.35,r:.52},c:(t,d)=>`
  ${DIAL(450,980,620,lerp(-6,10,t/2),{deg:2.6,len:36,span:24,nd:150})}
  <div class="col" style="justify-content:flex-start;padding-top:96px">${LN('Гарын үсгүүд',78,'g')}${LN('яагаад ABC биш вэ?',78,'gd','margin-top:4px')}</div>
  <div class="col" style="justify-content:flex-end;padding-bottom:74px"><div class="ln melt" style="font-size:372px;line-height:1;font-weight:600;letter-spacing:-.075em;color:#F5F0E6;transform:translateX(-8px)">QWE</div></div>`},
// six keys: the alphabet, then the real order
{k:'hook',w:'цагаан',p:KEYP(0),c:KEYC(0),sat:[1,2,3,4,5].map(i=>({p:KEYP(i),c:KEYC(i),at:.04*i})),hit:[tSwap+.12]},
// ---------- 150 years ago ----------
{k:'s1',g:[1,1],p:t=>{const k=lerp(.34,1.03,eio((t-.1)/1.55));return {x:540,y:800,w:820*k,h:800*k,p:lerp(.6,1.15,k),th:1.2};},c:(t,d)=>{const q=eio((t-.1)/1.55),v=150*q;return GROW(820,800,lerp(.34,1.03,q),`${DIAL(410,890,650,v*.5,{deg:2.5,len:32,span:24,nd:62,nu:14})}
  <div class="col" style="justify-content:flex-start;padding-top:92px;${IN(t,.5)}">${LN('Хариулт нь',68,'gd')}</div>
  <div class="col" style="padding-top:128px"><div class="melt" style="letter-spacing:-.06em">${ODO(v,350,{n:3,cw:.58,blur:Math.max(0,3*Math.sin(q*Math.PI))})}</div></div>
  <div class="col" style="justify-content:flex-end;padding-bottom:70px;${IN(t,.8)}">${LN('жилийн өмнө',70,'g')}</div>`);}},
{k:'s1',w:'бичгийн',off:-.05,p:{x:520,y:800,w:860,h:840,a:35,p:.95,th:.9},body:'radial-gradient(92% 84% at 52% 52%,#F5F0E6 0%,#E3A9A6 26%,#C8203C 54%,#D3040F 78%,#7A0009 100%)',
  u:(t,d)=>PHOTO('img/machine-lit.jpg',t,d,{at:'50% 50%',z:[1,1.09],o:'50% 60%'}),
  sat:[{at:.45,p:{x:838,y:1130,w:330,h:150,r:.5,a:0,p:.9,th:.8},c:()=>LET('1873 он',64)}],pop:[.45]},
// speed, then the jam
{k:'s1',w:'хурдан',p:t=>({x:540,y:800,w:930,h:620,a:lerp(200,-10,eio(t/2.2)),p:lerp(.5,1.15,clamp(t/2.3)),th:1}),ub:'screen',u:(t,d)=>PHOTO('img/typebars.jpg',t,d,{at:'60% 40%',z:[1.25,1.05],op:.8}),
  c:(t,d)=>`<div class="a" style="inset:0;background:linear-gradient(180deg,rgba(24,2,5,.62),rgba(24,2,5,0) 44%)"></div><div class="col" style="justify-content:flex-start;padding-top:62px;${IN(t,.05,60,0)}">${LN('Товч бүр нэг хөшүүрэгтэй',62,'g')}</div>`},
{k:'s1',w:'гацдаг',sh:true,p:t=>{const k=1-.16*spr(t-.02,.5,14)-.16*spr(t-.24,.5,14)-.12*spr(t-.46,.5,14);return {x:540,y:800,w:900*k,h:620*k,a:90,p:1.35,th:1.5};},hit:[.02,.24,.46],ub:'screen',u:(t,d)=>PHOTO('img/typebars.jpg',t,d,{at:'74% 46%',z:[1.7,1.8],op:.55}),
  c:(t,d)=>COL(`<div style="${IN(t,0,0,-40)};"><div style="transform:scale(${f3(1-.12*spr(t-.02,.5,14)-.13*spr(t-.24,.5,14)-.1*spr(t-.46,.5,14))})">${LN('Гацлаа',206,'g','letter-spacing:-.05em')}</div></div>`)},
// ---------- the inventor ----------
{k:'s2',p:{x:450,y:785,w:730,h:850,a:180,p:.9,th:1},u:(t,d)=>PHOTO('img/sholes.webp',t,d,{at:'50% 30%',z:[1.04,1.12],o:'50% 40%'}),
  sat:[{at:W('s2','бүтээгч'),p:{x:772,y:1120,w:520,h:210,r:.5,a:0,p:.85,th:.8},c:()=>COL(LN('Кристофер Шоулз',FIT('Кристофер Шоулз',430,60),'g')+LN('зохион бүтээгч',38,'gd','margin-top:8px'))}],pop:[W('s2','бүтээгч')]},
{k:'s2',w:'ойр',p:PAIR(-1),c:()=>LET('T',270),sat:[{p:PAIR(1),c:()=>LET('H',270),from:{x:712,y:800,w:200,h:200}}],hit:[],pop:[t0]},
// ---------- the levers are gone, the order stayed ----------
{k:'s3',p:{x:540,y:800,w:900,h:600,a:270,p:.55,th:.8,t:.4,hue:'ice'},ub:'screen',u:(t,d)=>PHOTO('img/typebars.jpg',t,d,{at:'60% 40%',z:[1.1,1.2],op:.85*(1-eo((t-W('s3','аль'))/.6)),css:`filter:blur(${f1(14*eo((t-W('s3','аль'))/.6))}px);`})},
{k:'s3',w:'алга',sh:true,p:{x:540,y:800,w:380,h:380,r:.5,a:90,p:.45,th:.9,t:.9,hue:'ice'},c:(t)=>COL(`<div class="ln" style="font-size:210px;line-height:.95;${IN(t,.02,0,0)}"><span class="g" style="display:inline-block">0</span></div><div style="${IN(t,.12)}">${LN('хөшүүрэг',54,'gd')}</div>`)},
{k:'s3',w:'гэхдээ',p:t=>({x:540,y:612,w:920,h:350,r:.5,a:270,p:lerp(.35,1.1,same(t,'гэхдээ')),th:.85}),c:t=>KB(['QWERTYUIOP','ASDFGHJKLM','ZCXVBN'],true,t,same(t,'гэхдээ')),
  sat:[{at:W('s3','хүмүүс')-W('s3','гэхдээ'),from:{x:540,y:700},p:t=>({x:540,y:992,w:920,h:350,r:.5,a:90,p:lerp(.3,1.1,same(t,'хүмүүс')),th:.85}),c:t=>KB(['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'],false,t,same(t,'хүмүүс'))},
   {at:.25,from:{x:200,y:500},p:{x:226,y:424,w:250,h:92,r:.5,a:180,p:.5,th:.7},c:()=>LET('1878 он',44)},{at:W('s3','хүмүүс')-W('s3','гэхдээ')+.25,from:{x:800,y:1080},p:{x:842,y:1180,w:270,h:92,r:.5,a:0,p:.5,th:.7},c:()=>LET('Өнөөдөр',44)}],
  pop:[.25,W('s3','хэвээрээ')-W('s3','гэхдээ')]},
// ---------- the secret ----------
{k:'s4',p:{x:540,y:800,w:430,h:430,a:90,p:.95,th:1},c:(t)=>COL(`<div style="${IN(t,0)}">${STAR(230,t,{rot:lerp(-70,0,spr(t,.6,7))})}</div><div style="margin-top:10px;${IN(t,.15)}">${LN('Нэг нууц',64,'g')}</div>`)},
{k:'s4',w:'англиар',p:t=>({x:540,y:800,w:950,h:640,a:90,p:lerp(.55,1.2,eo((t-tz+.1)/.4)),th:1.1}),hit:[tz],c:(t,d)=>{const lit=c=>{let k=0;for(let i=0;i<10;i++)if(WORD[i]===c&&t>at(i))k=Math.max(k,1-clamp((t-at(i)-.05)/.55)*.55);return k;};
  return `<div class="col" style="justify-content:center;padding-top:84px;flex-direction:row;align-items:flex-start;gap:8px">${ROW.split('').map((c,i)=>{const k=lit(c);return KEY(c,72,104,24,54,k,`transform:translateY(${f1(k>.96?6:0)}px);opacity:${f3(eo((t-i*.025)/.3))}`,true);}).join('')}</div>
  <div class="col" style="justify-content:flex-start;padding-top:216px;${IN(t,.2)}">${LN('дээд эгнээний 10 үсэг',44,'gd')}</div>
  <div class="col" style="justify-content:flex-end;padding-bottom:118px"><div class="ln" style="font-size:${FIT(WORD,840,170)}px;line-height:1;display:flex">${WORD.split('').map((c,i)=>`<span class="g" style="display:inline-block;opacity:${f3(eo((t-at(i))/.12))};transform:translateY(${f1((1-spr(t-at(i),.55,14))*46)}px)">${c}</span>`).join('')}</div></div>`;},pop:[...Array(10).keys()].map(at)},
// ---------- follow ----------
{k:'cta',cta:true,p:CTAP,c:(t,d)=>CTA(t,d,W('cta','биднийг')-.1)},
];};
