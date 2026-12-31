// 059 «Зүүн гар» нэртэй улс яагаад баруун талд байсан бэ? Story structure (engine/storyreel.js). Facts and wording: L016.
// Three pictures only: the map (question), the confederation and its two wings (answer and steps), the map again (so what). The wings are a diagram of belonging,
// never laid on the map: which wing stood on which side is not shown. The lands are soft glows, not borders.
{const M=MAPREEL({zg:[84,45.3],oi:[87.5,46.8],mn:[104,46.7]},{yc:1150,m0:770,m1:930,m2:1370,m3:1490}),C0=[679,470,.86],C1=M.cam('oi',1.22,150,10);
const REL='Газрын зураг: Natural Earth, SRTM · байршил ойролцоо',NOTE=s=>`<div class="crd">${s}</div>`;
// west and east named above the two ends of the map; k 0..1: struck out
const DIR=(t,at,k=0,on=0)=>{const one=(tx,x,ph,lit)=>TG(tx,x,872,42,lit?'o':'d',t,at,{r:0,ph,st0:at<0,css:`opacity:${f3(1-.62*k)};`})+(k>0?`<div class="a" style="left:${x-118}px;top:869px;width:${f1(236*clamp(k*1.6))}px;height:6px;border-radius:3px;background:#FFF3EA;opacity:${f3(.9*clamp(k*3))}"></div>`:'');
 return one('← Баруун',176,1,on)+one('Зүүн →',904,2,0);};
// a land as a soft patch of colour on the map (rx, ry in map px), and the name above it
const LAND=(c,k,rx,ry,col,op,ln=.6)=>{if(op<=.01)return '';const [x,y]=M.at(c,k),X=rx*c[2],Y=ry*c[2];return `<div class="a" style="left:${f1(x-X)}px;top:${f1(y-Y)}px;width:${f1(2*X)}px;height:${f1(2*Y)}px;border-radius:50%;background:radial-gradient(closest-side,rgba(${col},${f3(op)}) 0 58%,rgba(${col},${f3(op*.6)}) 82%,rgba(${col},${f3(op*.25)}));box-shadow:0 0 ${f1(26*c[2])}px rgba(${col},${f3(op*.5)});border:3px dashed rgba(255,243,234,${f3(ln*clamp(op*2))});box-sizing:border-box"></div>`;};
const LANDS=(c,t,zo=.92,oo=0)=>M.map(c)+LAND(c,'oi',240,150,'255,196,120',oo*.34,.5)+LAND(c,'zg',150,100,'255,122,56',zo*(1+.05*Math.sin(t*2.2)),.75);
const ZG=(c,t,at,o={})=>M.lb(c,'zg','Зүүнгар',0,-(100*c[2]+46),'o',t,at,{fs:54,...o}),OI=(c,t,at,up=1)=>M.lb(c,'oi','Ойрадын холбоо',up?70:0,up?-(150*c[2]+76):150*c[2]+52,'d',t,at,{fs:48,ph:2});
// the confederation and its two wings. lit 0..1: the left wing is singled out; j 0..1: «Зүүн гар» closes up into «Зүүнгар»
const WING=(tx,x,k,lit,dim,j=0)=>{const w=440,h=236,fs=FITW('Баруун гар',350,74,-.05),g=lerp(.24,0,eio(j));
 const s=tx==='Зүүн гар'?`Зүүн<span style="display:inline-block;width:${f3(g)}em"></span>гар`:tx;
 return `<div class="a" style="left:${x-w/2}px;top:${f1(1136+(1-k)*900)}px;width:${w}px;height:${h}px;border-radius:56px;display:flex;align-items:center;justify-content:center;font-size:${fs}px;font-weight:800;letter-spacing:-.05em;color:#fff;white-space:nowrap;opacity:${f3(1-.6*dim)};transform:scale(${f3(1+.07*lit)}) rotate(${f1((x<540?-1:1)*1.5*(1-lit))}deg);background:${lit>.02?`linear-gradient(180deg,rgba(255,118,80,${f3(lit)}),rgba(228,72,42,${f3(lit)})),rgba(26,12,18,.78)`:'rgba(26,12,18,.78)'};box-shadow:0 40px 70px rgba(20,4,8,.5),inset 0 0 0 2px rgba(255,226,210,${f3(.2+.25*lit)})">${s}</div>`;};
const TREE=(t,o)=>{const k0=spr(t-.05,.74,7),ln=(x,q)=>q<=0?'':`<path d="M540 996C540 1080 ${x} 1050 ${x} 1136" stroke="#FFE2D2" stroke-width="7" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f3(1-eio(clamp(q)))}" opacity="${f3(x<540?1:1-.6*o.lit)}"/>`;
 return SVG(ln(292,(t-o.l+.15)/.4)+ln(788,(t-o.r+.15)/.4))
 +`<div class="a" style="left:220px;top:${f1(872+(1-k0)*900)}px;width:640px;height:124px;border-radius:44px;display:flex;align-items:center;justify-content:center;font-size:60px;font-weight:700;letter-spacing:-.04em;color:#FFF3EB;background:rgba(26,12,18,.78);box-shadow:0 30px 60px rgba(20,4,8,.45),inset 0 0 0 2px rgba(255,226,210,.2)">Ойрадын холбоо</div>`
 +WING('Баруун гар',788,spr(t-o.r,.72,8),0,o.lit)+WING('Зүүн гар',292,spr(t-o.l,.72,8),o.lit,0,o.j||0);};
window.EP=()=>STORYREEL({ask:[['«Зүүн гар» нэртэй улс яагаад'],['Баруун талд',1],['байсан бэ?']],pin:'«Зүүн гар» улс яагаад баруун талд байсан бэ?',cred:REL,
hero:a=>(t,st)=>LANDS(C0,t+1)+ZG(C0,t,0,{st0:1})+M.lb(C0,'mn','Монгол',0,10,'d',t,0,{st0:1,ph:1,fs:46})+DIR(t,-1,0,1),
hook:{pop:[W('hook','баруун')]},hookc:(a,t,d,first)=>{const g=W('hook','баруун')-.1,[x,y]=M.at(C0,'zg');return first(t)+a.RING(x,y,t-g,300);},
beats:a=>{const nb=W('a','биш,')-.1,jg=W('a','жигүүрийг')-.1;return [
a.B('a',{pop:[nb],hit:[jg+.2]},t=>{const c=M.go(C0,C1,(t-jg)/1.5);return a.HD(t,[[0,'Зүг чиг биш',a.CH('Хариулт')+'Энэ нэр'],[jg,'Жигүүр','Харин нэг холбооны']])
 +LANDS(c,t+1,.92,clamp((t-jg-.2)/.7))+ZG(c,t,0,{st0:1})+OI(c,t,jg+.55)+(t<jg+.4?M.lb(c,'mn','Монгол',0,10,'d',t,0,{st0:1,ph:1,fs:46}):'')+(t<jg+.5?`<div style="opacity:${f3(1-clamp((t-jg)/.4))}">${DIR(t,-1,clamp((t-nb)/.35),1)}</div>`:'')+NOTE(REL);}),
a.B('s1',{x:'none',pop:[W('s1','баруун',1),W('s1','зүүн')]},t=>a.HD(t,[[-9,'Жигүүр','Харин нэг холбооны'],[0,'Хоёр жигүүр',a.CH('1')+'Холбоо дотроо']])+TREE(t,{r:W('s1','баруун',1)-.1,l:W('s1','зүүн')-.1,lit:0})),
a.B('s2',{pop:[W('s2','зүүн')],hit:[W('s2','Зүүнгар')+.15]},t=>{const z=W('s2','зүүн')-.1,g=W('s2','Зүүнгар')-.1,lit=eo(clamp((t-z)/.4));
 return a.HD(t,[[-9,'Хоёр жигүүр',a.CH('1')+'Холбоо дотроо'],[0,'Зүүн жигүүр',a.CH('2')+'Цорос ноёдын удирдсан'],[g,'Зүүнгар','Нэр нь эндээс гарсан']])+TREE(t+30,{r:0,l:0,lit,j:(t-g)/.4})+(t>g?a.RING(292,1254,t-g-.1,300):'');}),
a.B('s3',{pop:[W('s3','баруун')],hit:[W('s3','таарсан')]},t=>{const z=W('s3','тэдний')-.1,c=M.go(C1,C0,t/1.6);
 return a.HD(t,[[-9,'Зүүнгар','Нэр нь эндээс гарсан'],[0,'Баруун талд',a.CH('3')+'Ойрадууд өөрсдөө'],[z,'Мөн л баруунд','Тэдний зүүн гар ч']])
 +LANDS(c,t+1,.4+.52*clamp((t-z)/.5),1)+(t<z?OI(c,t,.5,0):ZG(c,t,z+.05))+M.lb(c,'mn','Монгол',0,10,'d',t,.9,{ph:1,fs:46})+DIR(t,1.1,0,1)+NOTE(REL);}),
];}})();}
