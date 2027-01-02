// 057 «Цаг байхгүй үед малчид цагийг яаж мэддэг байсан бэ?» Story structure (engine/storyreel.js). Facts: L020. Photos: L020, L045 (toono).
{const H='../episodes/L020-mongol-ger/img/',TN='../episodes/L045-tsag-hugatsaa/img/toono.jpg',CX=540,CY=1140,GR=272,OR=166,RA=228;
// plan of a ger seen from above, north up, the door at the bottom. g: where the light falls, 0 morning (west) … 1 evening (east); on: its strength;
// o.st: already standing · o.lab: the three time chips · o.arc 0..1: the way a person walks inside, sunwise · o.door 0..1: the door lit
const ANG=g=>Math.PI-.42-(Math.PI-.84)*g,P=(a,r)=>[CX+Math.cos(a)*r,CY-Math.sin(a)*r];
const PLAN=(t,g,on,o={})=>{const k=o.st?1:spr(t-.02,.76,6.5),[x,y]=P(ANG(g),OR),v=clamp(on),dr=clamp(o.door||0),L=o.lab;
 const chip=(tx,gi,at)=>{const [cx,cy]=P(ANG(gi),GR+18);return TG(tx,cx,cy,42,v>.5&&Math.abs(g-gi)<.17?'o':'d',t,at,{r:0,st0:o.st,ph:gi*3+1});};
 let arc='';if(o.arc>0){const s=clamp(o.arc),a0=-Math.PI/2-.5,sp=Math.PI*1.5-1,n=Math.max(2,Math.ceil(44*s)),pt=i=>P(a0-i/n*s*sp,RA),e=pt(n),p=pt(n-.6),d=Math.atan2(e[1]-p[1],e[0]-p[0]),hd=q=>`${f1(e[0]-34*Math.cos(d-q*.55))} ${f1(e[1]-34*Math.sin(d-q*.55))}`;
  arc=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M${Array.from({length:n+1},(_,i)=>pt(i).map(f1).join(' ')).join('L')}" stroke="rgba(20,4,8,.5)" stroke-width="20"/><path d="M${Array.from({length:n+1},(_,i)=>pt(i).map(f1).join(' ')).join('L')}M${hd(1)}L${f1(e[0])} ${f1(e[1])}L${hd(-1)}" stroke="#FFF3EA" stroke-width="11"/></g>`;}
 return `<div class="a" style="inset:0;transform:translateY(${f1((1-k)*900)}px)">
 <div class="a" style="left:${CX-GR-26}px;top:${CY-GR-26}px;width:${2*GR+52}px;height:${2*GR+52}px;border-radius:50%;background:linear-gradient(160deg,#FFF6EF,#D9B9A4);box-shadow:0 50px 80px rgba(20,4,8,.6)"></div>
 <div class="a" style="left:${CX-GR}px;top:${CY-GR}px;width:${2*GR}px;height:${2*GR}px;border-radius:50%;overflow:hidden;background:#1B0B10"><img class="a" src="${H}felt.jpg" style="left:-1272px;top:-740px;height:1300px;filter:brightness(.6) sepia(.25)"><div class="a" style="inset:0;border-radius:50%;box-shadow:inset 0 0 110px rgba(20,4,8,.85),inset 0 24px 40px rgba(20,4,8,.6)"></div>
 <div class="a" style="left:${f1(x-CX+GR-100)}px;top:${f1(y-CY+GR-100)}px;width:200px;height:200px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,244,214,${f3(.98*v)}) 0 52%,rgba(255,214,140,${f3(.6*v)}) 68%,transparent);mix-blend-mode:screen;filter:blur(5px)"></div><div class="a" style="left:${f1(x-CX+GR-200)}px;top:${f1(y-CY+GR-200)}px;width:400px;height:400px;background:radial-gradient(closest-side,rgba(255,196,120,${f3(.5*v)}),transparent);mix-blend-mode:screen"></div></div>
 ${SVG(`<path d="M${CX} ${CY}L${f1(x)} ${f1(y)}" stroke="#FFE9C4" stroke-width="112" stroke-linecap="round" opacity="${f3(.13*v)}" style="filter:blur(14px)"/>${arc}<circle cx="${CX}" cy="${CY+8}" r="50" fill="rgba(20,4,8,.55)"/><circle cx="${CX}" cy="${CY}" r="44" fill="#33191C"/><circle cx="${CX}" cy="${CY}" r="29" fill="#E4401C"/><circle cx="${CX}" cy="${CY}" r="16" fill="#FFB56B"/>${dr>0?`<rect x="${CX-66-14*dr}" y="${CY+GR-16-10*dr}" width="${132+28*dr}" height="${52+20*dr}" rx="16" fill="#FFD9B8" opacity="${f3(.5*dr*(.6+.4*Math.sin(t*5)))}" style="filter:blur(10px)"/>`:''}<rect x="${CX-66}" y="${CY+GR-16}" width="132" height="52" rx="12" fill="#E4401C"/><text x="${CX}" y="${CY+GR+20}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="31" fill="#fff">Хаалга</text>`)}
 ${L?chip('Өглөө',0,L[0])+chip('Үд дунд',.5,L[1])+chip('Орой',1,L[2]):''}</div>`;};
const FELT='Rob Oo · CC BY 2.0 · дээрээс харсан бүдүүвч';
window.EP=()=>STORYREEL({ask:[['Цаг байхгүй үед малчид'],['Цагийг яаж',1],['мэддэг байсан бэ?']],pin:'Цаггүй үед цагийг яаж мэддэг байсан бэ?',cred:'Sergio Tittarini · CC BY 2.0',
hero:a=>(t,st)=>a.PC(H+'herder.jpg',t,{st0:st,y:1150,h:570,z0:1.1,z1:1.22,at:'42% 60%',po:'40% 55%'}),
beats:a=>{const m=W('a','Монгол')-.1,DA=T.scenes[2].start-T.scenes[1].start;return [
a.B('a',{hit:[W('a','нарны')]},t=>a.HD(t,[[0,'Гэрээ хараад',a.CH('Хариулт')+'Цаг хэрэггүй'],[m,'Нарны цаг','Монгол гэр бол том']])
 +a.PC(H+'herder.jpg',t,{y:1152,h:580,z0:1.5,z1:1.75,at:'42% 60%',po:'30% 62%',o:1-clamp((t-m-.5)/.2)})+a.PC(TN,t,{at0:m,y:1152,h:580,z0:1.04,z1:1.5,d:9,at:'46% 50%',po:'46% 48%'})+CRED(t<m+.3?'Sergio Tittarini · CC BY 2.0':'Orgio89 · CC0')),
a.B('s1',{x:'up',pop:[W('s1','толбо')]},t=>a.HD(t,[[-9,'Нарны цаг','Монгол гэр бол том'],[0,'Гэрлийн толбо',a.CH('1')+'Тооноор нар орно']])
 +a.PC(TN,t,{st0:1,at0:m-DA,y:1152,h:580,z0:1.04,z1:1.5,d:9,at:'46% 50%',po:'46% 48%',over:(q=>`<div class="a" style="left:96px;top:330px;width:330px;height:210px;border-radius:50%;transform:rotate(-16deg) scale(${f3(.5+.5*spr(q,.6,9))});opacity:${f3(clamp(q/.15))};background:radial-gradient(closest-side,rgba(255,246,214,.98) 0 38%,rgba(255,214,140,.55) 66%,transparent);mix-blend-mode:screen;filter:blur(6px)"></div>`)(t-W('s1','толбо')+.1)})
 +TG('Толбо',470,1318,46,'o',t,W('s1','толбо')+.05,{r:0,ph:2})+CRED('Orgio89 · CC0')),
a.B('s2',{x:'none',pop:[W('s2','өглөө'),W('s2','үд'),W('s2','орой')]},t=>{const n=W('s2','үд')-.25,e=W('s2','орой')-.25,g=.5*eio(clamp((t-n)/.7))+.5*eio(clamp((t-e)/.7));
 return a.HD(t,[[-9,'Гэрлийн толбо',a.CH('1')+'Тооноор нар орно'],[0,'Тойрч нүүнэ',a.CH('2')+'Толбо өдөржин']])+PLAN(t,g,(t-.35)/.35,{lab:[W('s2','өглөө')-.05,n+.2,e+.2]})+CRED(FELT);}),
a.B('s3',{pop:[W('s3','урагш')]},t=>{const u=W('s3','хаана')-.1;return a.HD(t,[[-9,'Тойрч нүүнэ',a.CH('2')+'Толбо өдөржин'],[0,'Урагшаа',a.CH('3')+'Хаалга нь үргэлж'],[u,'Зөв заана','Хаана ч буусан']])
 +a.PC(H+'setup.jpg',t,{y:1152,h:580,at:'44% 50%',z0:1.2,z1:1.5,d:5,po:'38% 56%'})+CRED('NuclearApples · CC BY-SA 4.0');}),
a.B('s4',{pop:[W('s4','нар')]},t=>a.HD(t,[[-9,'Зөв заана','Хаана ч буусан'],[0,'Нар зөв','Гэрт орсон хүн ч']])+PLAN(t,eio(clamp((t-.3)/3)),(t-.3)/.3,{arc:(t-.55)/2.6,door:1-clamp((t-1.2)/.5)})+CRED(FELT)),
];}})();}
