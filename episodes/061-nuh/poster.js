// 061 «Улаанбаатараас доош шулуун нүх ухвал хаана гарах вэ?» Story structure (engine/storyreel.js).
// Facts: the point opposite Ulaanbaatar (47.92N 106.92E) is 47.92S 73.08W, in Aysén, Chilean Patagonia, about 36 km from Caleta Tortel (47.80S 73.53W).
// About 15 % of land is opposite land (en.wikipedia.org/wiki/Antipodes). Opposites of Moscow, London, Astana computed: all in the South Pacific.
GLOBE.load();
{const UB=[106.92,47.92],CL=[-73.08,-47.92],A=GLOBE.top(UB,[17,0]),B=GLOBE.view(-68,-27),X=540,Y=1144,D=530,SUN=[-.45,.6,.66],IM=f=>'../episodes/061-nuh/img/'+f;
const NOTE=s=>`<div class="crd">${s}</div>`,NASA=NOTE('Дэлхийн зураг: NASA Blue Marble');
const PIN=(x,y,t,r=22,c='#E4401C',k=1)=>{if(k<=0)return '';const g=q=>{const p=(t*.55+q)%1;return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r+p*r*3)}" fill="none" stroke="#fff" stroke-width="${f1(6*(1-p))}" opacity="${f3(.8*(1-p))}"/>`;};return g(0)+g(.5)+`<circle cx="${f1(x)}" cy="${f1(y+6)}" r="${f1(r*k+4)}" fill="rgba(20,4,8,.45)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*k)}" fill="#fff"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.5*k)}" fill="${c}"/>`;};
// the hole, dug from the top edge down the axis: a dark bore with a lit rim; the rest of the way is a dotted line
const HOLE=(t,q,o=1)=>{const y0=Y-D/2,y1=Y+D/2,y=lerp(y0,y1,clamp(q));return o<=0?'':`<g opacity="${f3(o)}"><path d="M${X} ${f1(y)}V${y1}" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 20" opacity="${q<1?.95:0}"/>`
 +(q>0?`<path d="M${X} ${y0}V${f1(y)}" stroke="#FFF0DC" stroke-width="30"/><path d="M${X} ${y0}V${f1(y)}" stroke="#1A0A0E" stroke-width="20"/><path d="M${X+5} ${y0}V${f1(y)}" stroke="#5B2A22" stroke-width="5"/>`:'')+(q>0&&q<1?`<circle cx="${X}" cy="${f1(y)}" r="${f1(34+Math.sin(t*30)*4)}" fill="#FFF6D8" opacity=".35"/><circle cx="${X}" cy="${f1(y)}" r="17" fill="#FFF6D8"/>`:'')+'</g>';};
const CORE=(t,q,o={})=>GLOBE.img(X,Y,D,A,{sun:SUN,cut:.5})+SVG(HOLE(t,q)+PIN(X,Y-D/2,t,22,'#E4401C'),'z-index:1')+TG('Улаанбаатар',X+236,Y-D/2+16,50,'o',t,0,{r:0,st0:1});
const QM=(t,s=1)=>`<div class="a" style="left:${X-62}px;top:${Y+D/2-62}px;width:124px;height:124px;border-radius:44px;display:flex;align-items:center;justify-content:center;font-family:'Inter Display';font-weight:800;font-size:98px;color:#fff;background:linear-gradient(180deg,#FF7650,#E4482A);box-shadow:0 26px 46px rgba(20,4,8,.55),inset 0 3px 0 rgba(255,226,210,.5);transform:scale(${f3(s)}) rotate(${f1(Math.sin(t*3)*3)}deg)">?</div>`;
// one wide photo with its two words
const ROW=(t,src,y,at,o)=>{const k=spr(t-at,.74,7);if(k<=0)return '';const n=o.night||0;return PHOTO(IM(src),540,y+(1-k)*900,980,272,{r:54,z0:1.05,z1:1.16,d:6,t:t-at,at:o.at,po:o.po,f:n?`brightness(${f3(1-.66*n)}) saturate(${f3(1-.35*n)})`:'',
 over:(n?`<div class="a" style="inset:0;background:linear-gradient(180deg,rgba(18,16,62,${f3(.62*n)}),rgba(20,8,30,${f3(.45*n)}))">${Array.from({length:26},(_,i)=>`<div class="a" style="left:${f1(rnd(i,3)*960)}px;top:${f1(rnd(i,4)*92)}px;width:${f1(3+rnd(i,5)*4)}px;height:${f1(3+rnd(i,5)*4)}px;border-radius:50%;background:#fff;opacity:${f3(n*(.5+.5*Math.sin(t*3+i)))}"></div>`).join('')}<div class="a" style="left:800px;top:26px;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 40% 38%,#FFFDF0,#E8DCC2);box-shadow:0 0 40px rgba(255,244,214,.7);opacity:${f3(n)}"></div></div>`:'')+'<div class="a" style="inset:0;background:linear-gradient(90deg,rgba(20,6,10,.5),transparent 60%)"></div>'});};
window.EP=()=>STORYREEL({ask:[['Улаанбаатараас доош шулуун'],['Нүх ухвал',1],['хаана гарах вэ?']],pin:'Улаанбаатараас доош нүх ухвал хаана гарах вэ?',cred:'NASA Blue Marble',
hero:a=>(t,st)=>CORE(t,.34)+QM(t),
hook:{pop:[W('hook','доош'),W('hook','хаана')]},
hookc:(a,t,d)=>{const g=W('hook','доош')-.1,w=W('hook','хаана')-.1;return a.ASK()+CORE(t,lerp(.34,.9,eio(clamp((t-g)/2.1))))+QM(t,1+.28*bump(t,w,.5))+a.RING(X,Y+D/2,t-w,260)+CRED('NASA Blue Marble');},
beats:a=>{const am=W('a','Өмнөд')-.15,wi=W('s1','Манайд')-.15,dn=W('s1','Манайд',1)-.1;return [
a.B('a',{x:'none',hit:[.12],pop:[am+.9]},t=>{const q=eio(clamp((t-am)/1.25)),V=GLOBE.mix(A,B,q),d=lerp(D,600,q),y=lerp(Y,1150,q),[px,py,f]=GLOBE.at(X,y,d,V,...CL),[ux,uy,uf]=GLOBE.at(X,y,d,V,...UB),o=1-clamp((t-am)/.25);
 return a.HD(t,[[0,'Чили',a.CH('Хариулт')+'Дэлхийн нөгөө тал'],[am,'Патагони','Өмнөд Америк, Чили']])+GLOBE.img(X,y,d,V,{sun:SUN,cut:.5*(1-clamp((t-am)/.55))})+SVG(HOLE(t,.9+t*1.4,o)+(uf>-.02?PIN(ux,uy,t,20,'#E4401C',o):'')+PIN(px,py,t,24),'z-index:1')
 +(o>0?`<div style="opacity:${f3(o)}">${TG('Улаанбаатар',X+236,Y-D/2+16,50,'d',t,0,{r:0,st0:1})}</div>`:'')+(t<am+.2?TG('Чили',X+150,Y+D/2-6,64,'o',t,.03,{r:0}):TG('Энд гарна',px+30,py+96,54,'o',t,am+.95,{r:0}))+NASA;}),
a.B('s1',{pop:[wi+.1,W('s1','зун.'),dn+.1,W('s1','шөнө.')]},t=>{const n=eo(clamp((t-W('s1','шөнө.')+.25)/.6)),d1=t>=dn,two=t>wi-.05;
 return a.HD(t,[[-9,'Патагони','Өмнөд Америк, Чили'],[0,'Эсрэгээрээ',a.CH('1')+'Нөгөө талд бүх юм']])
 +(!two?CORE(t,1.01)+SVG(PIN(X,Y+D/2,t+.5,22),'z-index:1')+TG('Патагони',X+206,Y+D/2-4,50,'o',t,0,{r:0,st0:1}):'')
 +(two?ROW(t,'ub-winter.jpg',1002,wi,{at:'50% 62%',po:'64% 50%'})+ROW(t,'tortel-fjord.jpg',1298,wi+.14,{at:'50% 46%',po:'40% 60%',night:n})
  +TG('Улаанбаатар',196,908,40,'d',t,wi+.2,{r:0})+TG('Патагони',166,1204,40,'d',t,wi+.34,{r:0,ph:1})
  +(d1?TG('Өдөр',190,1046,66,'o',t,W('s1','өдөр')-.1,{r:0})+TG('Шөнө',196,1342,66,'d',t,W('s1','шөнө.')-.1,{r:0,ph:1}):TG('Өвөл',190,1046,66,'d',t,W('s1','өвөл')-.1,{r:0})+TG('Зун',172,1342,66,'o',t,W('s1','зун.')-.1,{r:0,ph:1}))
  +NOTE('Зураг: Einar Fredriksen · CC BY-SA 2.0 | Vanefernandez · CC BY-SA 4.0'):NASA);}),
a.B('s2',{pop:[W('s2','Тэнд')]},t=>{const z=W('s2','Тэнд')-.1;return a.HD(t,[[-9,'Эсрэгээрээ',a.CH('1')+'Нөгөө талд бүх юм'],[0,'Калета Тортел',a.CH('2')+'Ойролцоох тосгон'],[z,'Модон зам','Гудамжны оронд']])
 +(t<z+.5?a.PC(IM('tortel-fjord.jpg'),t,{y:1152,h:580,at:'40% 60%',z0:1.06,z1:1.2,d:4,po:'30% 62%'}):'')+(t>z?a.PC(IM('tortel-walk.jpg'),t,{at0:z,y:1152,h:580,at:'50% 70%',z0:1.04,z1:1.16,d:4,po:'30% 90%',ph:1}):'')
 +CRED(t<z+.2?'Vanefernandez · CC BY-SA 4.0':'Negrorodrigo · CC BY-SA 3.0');}),
a.B('s3',{pop:[.3,.55,.8,W('s3','Бид')],hit:[W('s3','азтай')]},t=>{const b=W('s3','Бид')-.1,d=600,y=1150,V=GLOBE.view(-106-12*(1-eo(clamp(t/1.6))),-40),PT=(n,lo,la,at,dx,dy)=>{const [x,Y1]=GLOBE.at(X,y,d,V,lo,la),k=clamp((t-at)/.2);return k<=0?'':SVG(`<circle cx="${f1(x)}" cy="${f1(Y1+4)}" r="16" fill="rgba(4,4,30,.5)"/><circle cx="${f1(x)}" cy="${f1(Y1)}" r="13" fill="#CFE6FF"/>`,'z-index:1')+TG(n,x+dx,Y1+dy,44,'d',t,at,{r:0,css:`opacity:${f3(1-.7*clamp((t-b)/.3))};`});};
 const [ux,uy]=GLOBE.at(X,y,d,V,...CL);
 return a.HD(t,[[-9,'Модон зам','Гудамжны оронд'],[0,'Далайд гарна',a.CH('3')+'Ихэнх орноос ухвал'],[b,'Бид азтай','Хуурай газар дээр гардаг']])+GLOBE.img(X,y,d,V,{sun:[-.35,.55,.75]})
 +PT('Лондон',0-180,-51.5,.35,-56,-64)+PT('Москва',37.6-180,-55.75,.6,64,74)+PT('Астана',71.4-180,-51.1,.85,-10,-66)
 +(t>b?SVG(PIN(ux,uy,t,24),'z-index:1')+TG('Улаанбаатар',ux+10,uy-96,56,'o',t,b+.1,{r:0,ph:2})+a.RING(ux,uy,t-b-.15,300):'')+NASA;}),
];}})();}
