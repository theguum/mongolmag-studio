// 035 OK: a newspaper joke of 1839 (design v7, red glass)
window.EP=()=>{
const LET=(ch,fs,cls='g',st='')=>COL(`<div class="ln" style="font-size:${fs}px;line-height:1;${st}"><span class="${cls}" style="display:inline-block">${ch}</span></div>`);
const RED='background:linear-gradient(180deg,#E5667C,#C61D37 60%);-webkit-background-clip:text;background-clip:text;color:transparent';
// "all correct" -> "oll korrect": a wrong letter pushes the right one out
const tw=W('s2','буруу'),te=W('s2','эхний'),tk=W('s2','товчлов');
const SWAP=(from,to,t,fs)=>`<div class="ln" style="font-size:${fs}px;line-height:1.02;display:flex;letter-spacing:-.045em">${from.split('').map((c,i)=>{const d=c!==to[i],k=eo((t-tw)/.28),dim=lerp(1,.16,eo((t-te)/.5));
  if(!d)return `<span class="g" style="display:inline-block;opacity:${f3(dim)}">${c}</span>`;
  return `<span style="display:inline-block;position:relative"><span class="g" style="display:inline-block;opacity:${f3(1-k)};transform:translateY(${f1(-70*k)}px)">${c}</span><span style="display:inline-block;position:absolute;left:0;top:0;padding:.12em .08em .2em;margin:-.12em -.08em -.2em;${RED};opacity:${f3(k)};transform:translateY(${f1(90*(1-spr(t-tw,.5,12)))}px) scale(${f3(1+.12*eo((t-te)/.4))})">${to[i]}</span></span>`;}).join('')}</div>`;
const o0=W('s2','оу'),k0=W('s2','кэй');
const TWO=(s,on)=>t=>{const q=spr(t-on,.5,10),z=lerp(1,1.16,q);return {x:540+s*225,y:800+s*96,w:400*z,h:400*z,r:.5,a:s<0?180:0,p:lerp(.45,1.3,clamp(q)),th:lerp(.8,1.3,clamp(q))};};
const yr=t=>eio((t-.05)/1.35);
const wrong=(big,a,b,c,d)=>()=>COL(LN(big,132,'g','letter-spacing:-.05em')+`<div class="ln" style="font-size:50px;margin-top:4px;color:#f0e6e6"><span style="${RED}">${a}</span>${b} <span style="${RED}">${c}</span>${d}</div>`);
return [
// ---------- cover ----------
{k:'hook',p:{y:858,w:900,h:930,p:1.05,th:1.35,r:.52},c:(t,d)=>`
  ${DIAL(450,980,620,lerp(-6,10,t/2),{deg:2.6,len:36,span:24,nd:120})}
  <div class="col" style="justify-content:flex-start;padding-top:96px">${LN('OK гэдэг үг',84,'g')}${LN('онигооноос гарсан',84,'gd','margin-top:2px')}</div>
  <div class="col" style="justify-content:flex-end;padding-bottom:52px"><div class="ln melt" style="font-size:500px;line-height:1;letter-spacing:-.07em;color:#F5F0E6;transform:translateX(-14px)">OK</div></div>`},
// the word everybody types
{k:'hook',w:'үгийн',p:{x:392,y:660,w:690,h:220,r:.5,a:180,p:.35,th:.8,t:1},c:()=>LET('Маргааш уулзах уу?',66),
  sat:[{at:.5,from:{x:940,y:960,w:120,h:90},p:{x:770,y:950,w:400,h:270,r:.5,a:0,p:1.3,th:1.2},c:()=>LET('OK',190)}],pop:[.5]},
{k:'hook',w:'окэй',p:{x:315,y:800,w:430,h:560,r:.5,a:180,p:1,th:1.1},c:()=>LET('O',400),sat:[{at:.1,from:{x:540,y:800,w:300,h:400},p:{x:765,y:800,w:430,h:560,r:.5,a:0,p:1,th:1.1},c:()=>LET('K',400)}],hit:[.1]},
{k:'hook',w:'сонины',off:-.04,p:{x:540,y:800,w:920,h:520,a:90,p:1.15,th:1.3},hit:[W('hook','онигоо')-W('hook','сонины')+.1],c:t=>COL(`<div style="${IN(t,0)}">${LN('сонины',110,'gd')}</div><div style="${IN(t,W('hook','онигоо')-W('hook','сонины')-.02,0,60)}">${LN('онигоо',230,'g','line-height:.98;letter-spacing:-.05em')}</div>`)},
// ---------- back to 1839: the plate shrinks with the years ----------
{k:'s1',g:[1,1],p:t=>{const k=lerp(1.06,.80,yr(t));return {x:540,y:800,w:900*k,h:640*k,a:90,p:lerp(.7,1.2,yr(t)),th:1.2};},c:t=>GROW(900,640,lerp(1.06,.80,yr(t)),`${DIAL(450,744,628,-187*yr(t),{deg:2.4,step:4,len:30,span:24,nd:56,nu:12})}<div class="col" style="padding-top:70px"><div class="melt" style="letter-spacing:-.06em">${ODO(lerp(2026,1839,yr(t)),310,{n:4,cw:.6,blur:Math.max(0,3*Math.sin(yr(t)*Math.PI))})}</div></div>`)},
{k:'s1',w:'бостоны',p:{x:540,y:590,w:920,h:340,r:.5,a:270,p:.8,th:1},c:t=>COL(`<div style="${IN(t,.02)}">${LN('Boston Morning Post',FIT('Boston Morning Post',800,100),'g')}</div><div style="margin-top:8px;${IN(t,.2)}">${LN('1839 оны 3-р сарын 23',52,'gd')}</div>`),
  sat:[{at:W('s1','буруу')-W('s1','бостоны')-.05,from:{x:400,y:720,w:200,h:120},p:{x:298,y:985,w:440,h:350,r:.5,a:180,p:.95,th:1.05},c:wrong('O.W.','o','ll','w','right')},{at:W('s1','товчилдог')-W('s1','бостоны')-.1,from:{x:680,y:720,w:200,h:120},p:{x:782,y:985,w:440,h:350,r:.5,a:0,p:.95,th:1.05},c:wrong('K.G.','k','now','g','o')}],
  pop:[W('s1','буруу')-W('s1','бостоны'),W('s1','товчилдог')-W('s1','бостоны')]},
// ---------- all correct -> oll korrect -> O, K ----------
{k:'s2',p:{x:540,y:800,w:900,h:640,a:90,p:1.1,th:1.25},hit:[tw+.08],c:t=>COL(`<div style="${IN(t,0)}">${LN('бүгд зөв',68,'gd')}</div><div style="margin-top:16px;${IN(t,W('s2','англи')-.2)}">${SWAP('all','oll',t,210)}</div><div style="${IN(t,W('s2','англи')-.1)}">${SWAP('correct','korrect',t,210)}</div>`)},
{k:'s2',w:'товчлов',off:.1,p:t=>TWO(-1,o0-tk-.1)(t),c:()=>LET('O',330),sat:[{p:t=>TWO(1,k0-tk-.1)(t),from:{x:600,y:830,w:300,h:300},c:()=>LET('K',330)}],hit:[o0-tk-.04,k0-tk-.04]},
// ---------- the nickname that made it famous ----------
{k:'s3',p:{x:445,y:785,w:730,h:850,a:180,p:.9,th:1},u:(t,d)=>PHOTO('img/vanburen.jpg',t,d,{at:'50% 12%',z:[1.02,1.1],o:'50% 30%'}),
  sat:[{at:W('s3','нэр')-.05,p:{x:770,y:1125,w:520,h:200,r:.5,a:0,p:.85,th:.8},c:()=>COL(LN('Мартин Ван Бюрен',FIT('Мартин Ван Бюрен',430,60),'g')+LN('1840 оны сонгууль',40,'gd','margin-top:8px'))},
   {at:W('s3','хоч')-.05,from:{x:560,y:800,w:200,h:120},p:{x:790,y:845,w:470,h:290,r:.5,a:0,p:1.15,th:1.05},c:()=>COL(`<div class="ln" style="font-size:88px;line-height:1.02;color:#F5F0E6"><span style="${RED}">O</span>ld</div><div class="ln" style="font-size:76px;line-height:1.05;color:#F5F0E6"><span style="${RED}">K</span>inderhook</div>`)}],pop:[W('s3','нэр'),W('s3','хоч')]},
// it spreads over the whole country
{k:'s3',w:'сонгуулийн',p:t=>{const k=spr(t-(W('s3','улс')-W('s3','сонгуулийн'))+.1,.6,9);return {x:540,y:800,w:lerp(560,276,k),h:lerp(560,276,k),r:.5,a:90,p:1.15,th:1.2};},c:t=>{const k=spr(t-(W('s3','улс')-W('s3','сонгуулийн'))+.1,.6,9);return GROW(560,560,lerp(1,.49,k),LET('O.K.',210,'g','letter-spacing:-.06em'));},
  sat:[[0,-1],[1,0],[0,1],[-1,0],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b],i)=>({at:W('s3','улс')-W('s3','сонгуулийн')+.03+i*.085,from:{x:540+a*150,y:800+b*150,w:120,h:120},p:{x:540+a*300,y:800+b*300,w:276,h:276,r:.5,a:90,p:lerp(1,.6,i/7),th:1},c:()=>LET('O.K.',104,'g','letter-spacing:-.06em')})),pop:[0,1,2,3,4,5,6,7].map(i=>W('s3','улс')-W('s3','сонгуулийн')+.03+i*.085)},
// ---------- understood in almost every language ----------
{k:'s4',p:{x:540,y:785,w:800,h:820,a:90,p:.9,th:1},u:(t,d)=>PHOTO('img/diver.jpg',t,d,{at:'52% 50%',z:[1.04,1.14],o:'50% 45%'}),
  sat:[['окэй',196,470,250,130,180],['okay',888,560,250,130,0],['オーケー',868,850,300,130,0,'font-family:IPAGothic;font-weight:700;letter-spacing:-.06em'],['окей',180,960,240,130,180],['οκέι',820,1160,270,140,0]].map(([tx,x,y,w,h,a,st],i)=>({at:W('s4','бараг')-.1+i*.2,from:{x:540,y:800,w:120,h:70},p:{x,y,w,h,r:.5,a,p:.95,th:.85},c:()=>LET(tx,68,'g',st||'')})),pop:[0,1,2,3,4].map(i=>W('s4','бараг')-.1+i*.2)},
{k:'cta',cta:true,p:CTAP,c:(t,d)=>CTA(t,d,W('cta','биднийг')-.1)},
];};
