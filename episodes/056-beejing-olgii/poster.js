// 056 Beijing is closer to Ulaanbaatar than Olgii. One relief map (map.py), the camera glides from scene to scene. Great-circle distances: UB-Olgii 1253, UB-Beijing 1170, UB-Irkutsk 520, UB-Dalanzadgad 521, Olgii-Urumqi 599 km.
const PT={ub:[106.917,47.918],ol:[89.963,48.968],bj:[116.407,39.904],ir:[104.305,52.287],dz:[104.425,43.571],ur:[87.617,43.825]};
const MP=(()=>{const f=LAEA9(102.5,45.5,2250,800,525);return k=>f(PT[k]);})();
const CAMS={all:[800,470,1.0],west:[530,440,1.42],mid:[850,425,1.5],wide:[800,440,1.12]};
const CM=(a,b,q)=>{const e=eio(clamp(q));return CAMS[a].map((v,i)=>lerp(v,CAMS[b][i],e));},YC=1080;
const AT=(c,k)=>{const [x,y]=typeof k==='string'?MP(k):k;return [540+(x-c[0])*c[2],YC+(y-c[1])*c[2]];};
const MAPB=c=>`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(180deg,transparent 660px,#000 850px,#000 1330px,transparent 1500px)"><img class="a" src="../episodes/056-beejing-olgii/img/map.webp" style="left:0;top:0;width:1600px;height:1100px;transform-origin:0 0;transform:translate(${f1(540-c[0]*c[2])}px,${f1(YC-c[1]*c[2])}px) scale(${f3(c[2])})"></div>`;
const LN=(c,a,b,q,col='#FFF3EA',w=11)=>{if(q<=0)return '';const [x,y]=AT(c,a),[X,Y]=AT(c,b),e=eio(clamp(q)),u=lerp(x,X,e),v=lerp(y,Y,e);return `<path d="M${f1(x)} ${f1(y+9)}L${f1(u)} ${f1(v+9)}" stroke="rgba(20,4,8,.5)" stroke-width="${w+5}" stroke-linecap="round"/><path d="M${f1(x)} ${f1(y)}L${f1(u)} ${f1(v)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;};
const DOT=(c,k,t,at,big)=>{const q=spr(t-at,.6,9);if(q<=0)return '';const [x,y]=AT(c,k),r=(big?21:16)*q,p=((t*.7)%1);return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r+p*34)}" fill="#fff" opacity="${f3(.28*(1-p))}"/><circle cx="${f1(x)}" cy="${f1(y+6)}" r="${f1(r+4)}" fill="rgba(20,4,8,.45)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.5)}" fill="#E4401C"/>`;};
const LB=(c,k,tx,dx,dy,cl,t,at,o={})=>{const [x,y]=AT(c,k);return TG(tx,x+dx,y+dy,o.fs||46,cl,t,at,{r:0,ph:o.ph||0,st0:o.st0});};
const NUM=(n,q)=>String(Math.round(n*eo(clamp(q)))).replace(/\B(?=(\d{3})+$)/g,' ')+' км',REL='Газрын зураг: Natural Earth, SRTM · шулуун зай';
const BASE=(c,t,st)=>DOT(c,'ub',st?9:t,0,1);
window.EP=()=>PHOTOREEL({q:'Улаанбаатараас Бээжин, Өлгий',h:'Аль нь ойр?',hs:300,cred:REL,
hero:a=>(t,st)=>{const c=CAMS.all,T0=st?9:t;return MAPB(c)+SVG(LN(c,'ub','ol',T0)+LN(c,'ub','bj',T0,'#FFD23F')+DOT(c,'ub',st?t+9:t,0,1)+DOT(c,'ol',st?t+9:t,0)+DOT(c,'bj',st?t+9:t,0))+LB(c,'ub','Улаанбаатар',20,-84,'d',t,0,{st0:1})+LB(c,'ol','Өлгий',10,-84,'d',t,0,{st0:1,ph:1})+LB(c,'bj','Бээжин',-10,86,'o',t,0,{st0:1,ph:2});},
hook:{hit:[W('hook','ойр')]},hookc:(a,t,d,first)=>{const g=W('hook','ойр')-.08;if(t<g)return first();const q=t-g,c=CAMS.all;return a.HD(q,[[0,'Бээжин!','Улаанбаатарт илүү ойр']])+MAPB(c)+SVG(LN(c,'ub','ol',9)+LN(c,'ub','bj',9,'#FFD23F',11+9*bump(q,0,.5))+DOT(c,'ub',t+9,0,1)+DOT(c,'ol',t+9,0)+DOT(c,'bj',t+9,0))+a.RING(...AT(c,'bj'),q,300)+LB(c,'ub','Улаанбаатар',20,-84,'d',t,0,{st0:1})+LB(c,'ol','Өлгий',10,-84,'d',t,0,{st0:1,ph:1})+LB(c,'bj','Бээжин',-10,86,'o',t,0,{st0:1,ph:2})+CRED(REL);},
scenes:a=>{const Q=(k,o,f)=>a.Z(k,{x:'none',L:{x:0,y:0,k:1},l:a.R1,...o},f);return [
Q('s1',{pop:[W('s1','өлгий')],hit:[W('s1','далан')]},t=>{const o=W('s1','өлгий')-.1,b=W('s1','бээжин')-.1,m=W('s1','далан')+.35,c=CAMS.all,q=eio(clamp((t-m)/.75)),[ux,uy]=MP('ub'),[bx,by]=MP('bj'),[ox,oy]=MP('ol');
 // the Beijing line swings over to Olgii and falls short; its length on the map is set by the real ratio 1170 : 1253
 const A0=Math.atan2(by-uy,bx-ux),A1=Math.atan2(oy-uy,ox-ux),R0=Math.hypot(bx-ux,by-uy),R1=Math.hypot(ox-ux,oy-uy)*1170/1253,an=lerp(A0,A1<A0?A1+2*Math.PI:A1,q),R=lerp(R0,R1,q),e=[ux+Math.cos(an)*R,uy+Math.sin(an)*R];
 return a.HD(t,[[0,'Хэмжье','Шулуун зайгаар'],[o,'1 253 км','Өлгий хүртэл'],[b,'1 170 км','Бээжин хүртэл'],...(d=>[[m+.45,'83 км ойр','Бээжин Өлгийгөөс']])()],{max:210})+MAPB(c)
 +SVG(LN(c,'ub','ol',t<o?0:(t-o)/.9,q>0?'rgba(255,243,234,.55)':'#FFF3EA',q>0?22:11)+LN(c,'ub',t<m?'bj':e,t<b?0:t<m?(t-b)/.9:1,'#FFD23F',12)+DOT(c,'ub',t+9,0,1)+DOT(c,'ol',t+9,0)+DOT(c,'bj',t+9,0))
 +LB(c,'ub','Улаанбаатар',20,-84,'d',t,0,{st0:1})+LB(c,'ol','Өлгий',10,-84,'d',t,0,{st0:1,ph:1})+LB(c,'bj','Бээжин',-10,86,'o',t,0,{st0:1,ph:2})+CRED(REL);}),
Q('s2',{pop:[W('s2','эрхүү'),W('s2','даланзадгад')],hit:[W('s2','хорин')]},t=>{const i=W('s2','эрхүү')-.1,n=W('s2','тав')-.1,z=W('s2','даланзадгад')-.1,c=CM('all','mid',t/1);
 return a.HD(t,[[0,'Хойшоо','Бүр ойр хот байна'],[i,'Эрхүү','Оросын хот'],[n,'520 км','Эрхүү хүртэл'],[z,'Яг адилхан','Даланзадгад хүртэл ч 520 км']],{max:220})+MAPB(c)+SVG(LN(c,'ub','ir',t<i?0:(t-i)/.6,'#FFD23F')+LN(c,'ub','dz',t<z?0:(t-z)/.6)+DOT(c,'ub',t+9,0,1)+DOT(c,'ir',t,i+.3)+DOT(c,'dz',t,z+.3))
 +LB(c,'ub','Улаанбаатар',215,0,'d',t,0,{st0:1})+LB(c,'ir','Эрхүү',150,0,'o',t,i+.35,{ph:1,fs:54})+LB(c,'dz','Даланзадгад',-10,88,'d',t,z+.35,{ph:2,fs:50})+CRED(REL);}),
Q('s3',{pop:[W('s3','өрөмч')],hit:[W('s3','зургаан')]},t=>{const u=W('s3','өрөмч')-.1,n=W('s3','зургаан')-.1,h=W('s3','нийслэлээсээ')-.1,c=t<h?CM('mid','west',t/1):CM('west','all',(t-h)/.9);
 return a.HD(t,[[0,'Өлгийгөөс','Тэгвэл'],[u,'Өрөмч','Хятадын хот'],[n,'600 км','Өрөмч хүртэл ердөө'],[h,'2 дахин ойр','Улаанбаатараас']],{max:220})+MAPB(c)+SVG(LN(c,'ol','ub',t<h?0:(t-h-.5)/.8)+LN(c,'ol','ur',t<u?0:(t-u)/.6,'#FFD23F')+DOT(c,'ol',t,.35,1)+DOT(c,'ur',t,u+.3)+(t>h?DOT(c,'ub',t,h+.5):''))
 +LB(c,'ol','Өлгий',20,-90,'d',t,.4,{fs:52})+LB(c,'ur','Өрөмч',50,92,'o',t,u+.35,{ph:1,fs:54})+(t>h?LB(c,'ub','Улаанбаатар',20,-84,'d',t,h+.6,{ph:2}):'')+CRED(REL);}),
Q('s4',{pop:[W('s4','өргөн')]},t=>{const c=CM('all','wide',t/1.4);return a.HD(t,[[0,'Уудам','Монгол орон']],{max:250})+MAPB(c)+SVG(DOT(c,'ub',t+9,0,1)+DOT(c,'ol',t+9,0))+LB(c,'ub','Улаанбаатар',20,-84,'d',t,0,{st0:1})+LB(c,'ol','Өлгий',20,-84,'d',t,0,{st0:1})+CRED(REL);}),
];}})();
