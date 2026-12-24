// 031 Соёмбо: the state-flag Soyombo as white light; every part gets a plate of its own (design v7, red glass)
window.EP=()=>{
// geometry in flag units (flag-icons mn.svg, MIT, after Flag_of_Mongolia.svg)
const FIRE='M109.7 76.4a9 9 0 0 0-5.2 7.5c-.2 2.5.9 5.3 1 7.7 0 4.2-4.3 5.6-4.3 11.5 0 2 1.9 4.3 1.9 9.6-.4 2.8-2 3.5-3.7 3.7a3.6 3.6 0 0 1-3.6-3.7 4 4 0 0 1 1-2.5l.4-.3c.8-.9 2-1.2 2-3.4 0-1.1-.8-2.2-1.5-4.2s-.2-5.2 1.4-7.1c-2.6 1-4.1 3.4-5 5.6-.8 2.7 0 4.2-1.2 6.5-.7 1.4-1.5 2-2.3 3.2-1 1.4-2 4.4-2 5.9a18.2 18.2 0 0 0 36.3 0c0-1.5-1.1-4.5-2-5.9-.9-1.2-1.7-1.8-2.4-3.2-1.2-2.3-.4-3.8-1.3-6.5-.8-2.2-2.3-4.6-4.9-5.6 1.6 2 2 5.2 1.4 7.1-.7 2-1.4 3-1.4 4.2 0 2.2 1.1 2.5 2 3.4l.3.3a4 4 0 0 1 1 2.5 3.6 3.6 0 0 1-3.6 3.7c-2-.3-3.5-1.2-3.7-3.7 0-7 3-7.4 3-12.6 0-7.4-6.6-10.9-6.6-16.3 0-1.8.4-5 3-7.4Z';
const C={fire:[106.7,105.5],sun:[106.7,181.8],tri:[106.7,239.9],rect:[106.7,265.3],fish:[106.7,316.4],rect2:[106.7,367.2],tri2:[106.7,392.6],pl:[44.85,316.25],pr:[168.5,316.25],all:[106.7,240]};
const D={fire:()=>`<path d="${FIRE}"/>`,
 sun:i=>`<circle cx="106.7" cy="170.9" r="29.1"/><mask id="mm${i}" maskUnits="userSpaceOnUse" x="50" y="130" width="120" height="100"><rect x="50" y="130" width="120" height="100" fill="#F5F0E6"/><circle cx="106.7" cy="163.6" r="43.6" fill="#000"/></mask><circle cx="106.7" cy="181.8" r="40" mask="url(#mm${i})"/>`,
 tri:()=>'<path d="M70.3 229H143L106.7 250.8Z"/>',rect:()=>'<path d="M70.3 258H143v14.6H70.3Z"/>',
 fish:i=>`<mask id="mf${i}" maskUnits="userSpaceOnUse" x="60" y="270" width="95" height="95"><circle cx="106.7" cy="316.4" r="36.4" fill="#F5F0E6"/><g fill="#000" transform="translate(-38.8 32.7)scale(.72727)"><circle cx="200" cy="363.5" r="10"/><circle cx="200" cy="416.5" r="10"/><path d="M200 334a29.5 29.5 0 0 1 0 59 23.5 23.5 0 0 0 0 47v6a29.5 29.5 0 0 1 0-59 23.5 23.5 0 0 0 0-47z"/></g></mask><rect x="60" y="270" width="95" height="95" mask="url(#mf${i})"/>`,
 rect2:()=>'<path d="M70.3 359.9H143v14.6H70.3Z"/>',tri2:()=>'<path d="M70.3 381.7H143L106.7 403.5Z"/>',pl:()=>'<path d="M26.7 229H63v174.5H26.7Z"/>',pr:()=>'<path d="M150.3 229h36.4v174.5h-36.4Z"/>'};
let _n=0;
// parts n (one name or 'all') with their centre in the middle of the plate; s = px per flag unit
const PT=(n,s,k=1,css='')=>{const i=_n=(_n+1)%900,[x,y]=C[n],z=s*k,l=n==='all'?Object.keys(D):[n];return `<svg class="a" width="1000" height="1000" viewBox="-500 -500 1000 1000" style="left:50%;top:50%;margin:-500px 0 0 -500px;max-width:none;overflow:visible;filter:drop-shadow(0 0 ${f1(5*Math.sqrt(s))}px rgba(181,18,42,.75));${css}"><defs><linearGradient id="gw${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${n==='all'?76:y-45}" x2="0" y2="${n==='all'?404:y+45}"><stop offset=".2" stop-color="#F5F0E6"/><stop offset="1" stop-color="#E4DCCD"/></linearGradient></defs><g transform="scale(${z.toFixed(4)}) translate(${-x} ${-y})" fill="url(#gw${i})">${l.map((q,j)=>D[q](i*10+j)).join('')}</g></svg>`;};
const Z=(t,d,a=1,b=1.08)=>lerp(a,b,clamp(t/d));
const T1=(tx,fs=60,cls='g')=>COL(`<div class="ln" style="font-size:${fs}px;line-height:1"><span class="${cls}" style="display:inline-block">${tx}</span></div>`);
const HEAD=(tx,t,fs=78,top=70)=>`<div class="col" style="justify-content:flex-start;padding-top:${top}px;${IN(t,.08)}">${LN(tx,fs,'g')}</div>`;
const w1=(k,w,n=0,b='')=>W(k,w,n)-(b?W(k,b):0);
const td=w1('s3','дарна',0,'дайснаа');
return [
// ---------- cover ----------
{k:'hook',p:{y:858,w:900,h:930,p:1.05,th:1.3,r:.52},top:true,u:(t,d)=>`<div class="a" style="inset:0;top:255px;height:675px;-webkit-mask-image:linear-gradient(180deg,#000 62%,rgba(0,0,0,.25) 96%);mask-image:linear-gradient(180deg,#000 62%,rgba(0,0,0,.25) 96%)">${PT('all',1.92,Z(t,d,1,1.04))}</div>`,
  c:()=>`<div class="col" style="justify-content:flex-start;padding-top:80px">${LN('Соёмбын хэсэг бүр',82,'g')}${LN('юу гэсэн үг вэ?',82,'gd','margin-top:2px')}</div>`},
{k:'hook',w:'хэсэг',p:{x:540,y:800,w:390,h:800,p:.95,th:1},top:true,u:(t,d)=>PT('all',1.9,Z(t,d)),
  sat:[[205,600,'fire',3.5,'өөр',0],[875,600,'sun',2.3,'өөр',0],[205,1000,'tri',2.5,'өөр',1],[875,1000,'fish',2.55,'өөр',1]].map(([x,y,part,s,w,n],i)=>({at:w1('hook',w,n,'хэсэг')-.12+(i%2)*.09,p:{x,y,w:270,h:300,r:.5,a:x<540?180:0,p:.85,th:.9},u:()=>'',c:()=>PT(part,s)}))},
// ---------- flame: the plate flares up from a spark ----------
{k:'s1',g:[1,1],p:t=>{const k=lerp(.36,1.02,spr(t-.1,.6,5));return {x:540,y:800,w:760*k,h:800*k,p:lerp(.8,1.2,clamp(k)),th:1.25};},top:true,u:(t,d)=>{const k=lerp(.36,1.02,spr(t-.1,.6,5));return GROW(760,800,k,`<div class="a" style="inset:0;top:128px">${PT('fire',8.5,Z(t,d))}</div>`);},c:t=>GROW(760,800,lerp(.36,1.02,spr(t-.1,.6,5)),HEAD('Гурван дөл',t,100))},
// past, now, future: every plate is bigger than the one before
{k:'s1',w:'өнгөрсөн',p:t=>({x:540,y:625,w:520,h:470,a:90,p:lerp(.9,1.3,eo((t-w1('s1','мандан',0,'өнгөрсөн'))/.5)),th:1.2}),top:true,u:(t,d)=>PT('fire',6.3,Z(t,d)),
  sat:[['Өнгөрсөн','өнгөрсөн',188,262,150,48],['Одоо','одоо',480,286,200,74],['Ирээдүй','ирээдүй',826,370,250,76]].map(([tx,w,x,sw,sh,fs],i)=>({at:Math.max(.02,w1('s1',w,0,'өнгөрсөн')-.06),from:{x:540,y:700,w:160,h:110},p:{x,y:1040,w:sw,h:sh,r:.5,a:90,p:[.55,.85,1.2][i],th:.9},c:()=>T1(tx,fs)})),
  pop:[0,w1('s1','одоо',0,'өнгөрсөн'),w1('s1','ирээдүй',0,'өнгөрсөн')],hit:[w1('s1','мандан',0,'өнгөрсөн')]},
// ---------- sun and moon, eternal sky ----------
{k:'s2',p:{x:540,y:800,w:800,h:780,a:270,p:.95,th:1.1},top:true,u:(t,d)=>PT('sun',7.1,Z(t,d)),
  sat:[{at:W('s2','нар')-.05,from:{x:760,y:600},p:{x:872,y:560,w:240,h:130,r:.5,a:0,p:.95,th:.8},c:()=>T1('нар',70)},{at:W('s2','сар')-.05,from:{x:320,y:980},p:{x:206,y:1070,w:240,h:130,r:.5,a:180,p:.7,th:.8},c:()=>T1('сар',70)}],pop:[W('s2','нар'),W('s2','сар')]},
{k:'s2',w:'мөнх',p:{x:540,y:800,w:920,h:740,a:90,p:1.1,th:1.35},top:true,u:(t,d)=>`<div class="a" style="inset:0;top:-250px">${PT('sun',3.4,Z(t,d))}</div>`,
  c:t=>`<div class="col" style="justify-content:flex-end;padding-bottom:88px"><div style="${IN(t,.1)}">${LN('Мөнх тэнгэр шиг',80,'gd')}</div><div style="${IN(t,w1('s2','үүрд',0,'мөнх'))}">${LN('үүрд',160,'g','line-height:.98')}</div></div>`},
// ---------- triangles point down: the plate drops with them ----------
{k:'s3',p:t=>({x:540,y:lerp(620,860,spr(t-.12,.5,8)),w:900,h:480,a:90,p:.95,th:1}),top:true,u:(t,d)=>`<div class="a" style="inset:0;top:90px">${PT('tri',9,Z(t,d))}</div>`,c:t=>`<div class="col" style="justify-content:flex-start;padding-top:44px;${IN(t,w1('s3','жад'))}">${LN('жад, сумны үзүүр',66,'g')}</div>`,pop:[W('s3','жад')]},
// "presses down": the plate is flattened
{k:'s3',w:'дайснаа',g:[1,1],p:t=>{const k=spr(t-td,.45,11);return {x:540,y:lerp(800,880,k),w:lerp(700,950,k),h:lerp(560,330,k),a:90,p:lerp(.9,1.35,clamp(k)),th:1.3};},hit:[td+.1],c:t=>{const k=eo((t-td)/.22);return `<div class="col" style="opacity:${f3(1-k)};transform:translateY(${f1(120*k)}px) scaleY(${f3(1-.5*k)})"><div style="${IN(t,0)}">${LN('Дайснаа',150,'g')}</div></div><div class="col" style="opacity:${f3(eo((t-td)/.12))};transform:translateY(${f1(-260*(1-spr(t-td,.5,13)))}px)">${LN('дарна',230,'g','line-height:.95;letter-spacing:-.05em')}</div>`;}},
// two level bars
{k:'s3',w:'хэвтээ',p:{x:540,y:640,w:930,h:310,r:.5,a:180,p:.9,th:.9},top:true,u:(t,d)=>`<div class="a" style="inset:0;top:-100px">${PT('rect',8.6,Z(t,d,1,1.03))}</div>`,c:t=>`<div class="col" style="justify-content:flex-end;padding-bottom:36px;${IN(t,w1('s3','шударга',0,'хэвтээ'))}">${LN('шударга',88,'g')}</div>`,
  sat:[{at:.12,from:{x:540,y:760,w:500,h:160},p:{x:540,y:985,w:930,h:310,r:.5,a:0,p:.9,th:.9},c:t=>`<div class="a" style="inset:0;top:-100px">${PT('rect2',8.6,1.02)}</div><div class="col" style="justify-content:flex-end;padding-bottom:36px;${IN(t+.12,w1('s3','тэгш',1,'хэвтээ'))}">${LN('тэгш',88,'g')}</div>`}],pop:[w1('s3','шударга',0,'хэвтээ'),w1('s3','тэгш',1,'хэвтээ')]},
// ---------- two fish that never close their eyes ----------
{k:'s4',p:{x:540,y:800,w:800,h:800,a:45,p:.95,th:1.05},top:true,u:(t,d)=>PT('fish',9,Z(t,d))+[297.06,335.6].map(y=>{const q=t-W('s4','нүдээ'),k=q/.4,e=q*1.4%1,yy=f1((y-316.4)*9*Z(t,d));return k<=0?'':`<div class="a" style="left:50%;top:calc(50% + ${yy}px);width:0;height:0"><div class="a" style="left:-64px;top:-64px;width:128px;height:128px;border-radius:64px;background:radial-gradient(circle at 50% 46%,#F5F0E6 0 25%,#260306 29% 100%);box-shadow:0 0 0 5px rgba(181,18,42,.95),0 0 46px 6px rgba(200,32,60,.6);opacity:${f3(eo(k))};transform:scale(${f3(.4+.6*spr(q,.5,10))})"></div><div class="a" style="left:-64px;top:-64px;width:128px;height:128px;border-radius:64px;border:4px solid rgba(181,18,42,${f3(.8*(1-e))});transform:scale(${f3(1+e*.9)})"></div></div>`;}).join(''),
  sat:[{at:W('s4','сонор')-.05,from:{x:540,y:1060},p:{x:540,y:1180,w:560,h:150,r:.5,a:90,p:.95,th:.85},c:()=>T1('Сонор сэрэмж',72)}],pop:[W('s4','нүдээ'),W('s4','сонор')]},
// two pillars: a wall, then friendship pulls them together
...(()=>{const f0=w1('s4','нөхөрлөл',0,'хоёр')-(W('s4','хоёр',1)-W('s4','хоёр')),fb=w1('s4','бат',0,'хоёр')-(W('s4','хоёр',1)-W('s4','хоёр')),xw=W('s4','хэрэм')-W('s4','хоёр',1);
  const PL=(s)=>t=>{const k=spr(t-f0,.6,7),q=eo((t-f0)/.6);return {x:540+s*lerp(270,166,k),y:760,w:326,h:800,r:.5,a:s<0?lerp(180,0,q):lerp(360,180,q),p:lerp(.55,1.25,q),th:lerp(.8,1.25,q)};};
  const HW=t=>`<div class="col" style="opacity:${f3(eo((t-xw)/.3)*(1-eo((t-f0)/.3)))}"><div class="ln" style="font-size:88px;transform:rotate(-90deg);color:#3a0206;letter-spacing:.06em">хэрэм</div></div>`;
  return [{k:'s4',w:'хоёр',n:1,p:PL(-1),top:true,u:()=>PT('pl',4),c:HW,hit:[fb],sat:[{p:PL(1),c:t=>PT('pr',4)+HW(t),from:{x:640,y:760,w:200,h:500}},{at:f0,from:{x:540,y:1040,w:200,h:90},p:t=>({x:540,y:1186,w:640,h:160,r:.5,a:90,p:lerp(.8,1.25,eo((t+f0-fb)/.4)),th:.9}),c:()=>T1('Нөхөрлөл: хэрмээс бат',55)}],pop:[xw,f0]}];})(),
// ---------- follow ----------
{k:'cta',cta:true,p:CTAP,c:(t,d)=>CTA(t,d,W('cta','биднийг')-.1)},
];};
