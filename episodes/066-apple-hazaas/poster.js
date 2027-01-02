// 066 «Apple-ийн алим яагаад хазагдсан байдаг вэ?» Story structure (engine/storyreel.js).
// Rob Janoff drew the logo in 1977 and has said he added the bite so that a small apple is not taken for a cherry; that "bite" sounds like "byte" he heard only afterwards (CreativeBits interview 2009).
// The logo appears only as photographed on real things: a Newton badge, an embroidered patch, the shop in New York.
{const IM=f=>'../episodes/066-apple-hazaas/img/'+f,CY=1152,CW=1000,CH0=580,DSP="font-family:'Inter Display';";
const CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const svg=(w,h,c,css='')=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;overflow:visible;${css}">${c}</svg>`;
// a ring that draws the eye to one spot, with a wave going out
const MARK=(x,y,r,t,k=1,w=13)=>{if(k<=0)return '';const q=((t*.62)%1+1)%1;return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r+q*r*.55)}" fill="none" stroke="#FFE2D2" stroke-width="${f1(w*.7*(1-q))}" opacity="${f3(.85*(1-q)*clamp(k))}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*(1.5-.5*clamp(k)))}" fill="none" stroke="rgba(20,4,8,.4)" stroke-width="${f1(w+7)}" opacity="${f3(clamp(k))}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*(1.5-.5*clamp(k)))}" fill="none" stroke="#FF6A3C" stroke-width="${f1(w)}" opacity="${f3(clamp(k))}"/>`;};
// the badge photo (1920 x 1080): logo centre 907,504; middle of the bite 1290,506
const BX=1290,BY=506,LX=907,LY=504,S0=CH0/1080,X0=(CW-1920*S0)/2,BXC=X0+BX*S0,BYC=BY*S0,ZM=g=>1.06+.017*g;
const BADGE=(s,x,y,css='')=>`<img src="${IM('badge.jpg')}" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(1920*s)}px;height:${f1(1080*s)}px;${css}">`;
const HERO=(a,g,st0)=>{const z=ZM(g),s=S0*z;return a.PC(IM('badge.jpg'),st0?g:g+20,{st0:1,w:CW,h:CH0,y:CY,z0:1,z1:1,over:BADGE(s,BXC-BX*s,BYC-BY*s)+svg(CW,CH0,MARK(BXC,BYC,122,g))});};
// two rounded tiles side by side
const TILE=(x,w,h,html,o={})=>`<div class="a" style="left:${f1(x)}px;top:${f1(CY-h/2+(o.dy||0))}px;width:${f1(w)}px;height:${f1(h)}px;border-radius:64px;overflow:hidden;background:${o.bg||'#1a1012'};transform:perspective(1900px) rotateY(${f1(o.ry||0)}deg) rotate(${f1(o.r||0)}deg);box-shadow:0 50px 90px rgba(20,4,8,.6),0 0 0 2px rgba(255,226,210,.22)">${html}</div>`;
const CHIP=(x,y,k,g,c='linear-gradient(180deg,#FF7650,#E4482A)')=>k<=0?'':`<div class="a" style="left:${x-82}px;top:${y-82}px;width:164px;height:164px;border-radius:50%;background:${c};box-shadow:0 26px 44px rgba(20,4,8,.5),inset 0 3px 0 rgba(255,226,210,.5),0 0 0 9px rgba(36,10,16,.9);transform:scale(${f3(k)});z-index:3">${svg(164,164,g)}</div>`;
const EQ=(n=0)=>`<path d="M50 66H114M50 98H114" stroke="#fff" stroke-width="15" stroke-linecap="round" fill="none"/>${n>0?`<path d="M${f1(104)} 40L${f1(104-44*n)} ${f1(40+84*n)}" stroke="#fff" stroke-width="15" stroke-linecap="round"/>`:''}`;
window.EP=()=>STORYREEL({ask:[['Apple-ийн алим яагаад'],['Хазагдсан',1],['байдаг вэ?']],pin:'Apple-ийн алим яагаад хазагдсан байдаг вэ?',cred:'Binarysequence · CC BY-SA 4.0',
hero:a=>(t,st)=>HERO(a,st?t:t-CD(),1),
hook:{pop:[W('hook','хазагдсан')]},
beats:a=>{const ne=W('a','харагдахгүйн')-.1,si=W('s2','интоортой')-.05,qu=W('s2','андуурч')-.1,hz=W('s2','Хазсан')-.12,al=W('s2','алим',1)-.12,eq=W('s3','адил')-.3,zg=W('s3','зүгээр')-.12,tn=W('s4','танигддаг')-.1,A0=T.scenes.find(x=>x.k==='a').start;return [
// the badge card makes room for the cherries
a.B('a',{pop:[.15,ne+.1]},t=>{const q=eio(clamp(t/.55)),z=ZM(A0+t),s=lerp(S0*z,.47,q),w=lerp(CW,478,q),x=lerp(BXC-BX*S0*z,478/2-LX*.47,q),y=lerp(BYC-BY*S0*z,236-LY*.47,q),k=spr(t-.12,.74,7.4),n=spr(t-ne,.6,9),m=`-webkit-mask-image:linear-gradient(180deg,#000 ${f1(1080*s-60*q-1)}px,transparent ${f1(1080*s)}px);mask-image:linear-gradient(180deg,#000 ${f1(1080*s-60*q-1)}px,transparent ${f1(1080*s)}px)`;
 return a.HD(t,[[0,'Харагдахгүйн тулд',a.CH('Хариулт')+'Интоор шиг']])
 +TILE(40,w,CH0,`<img src="${IM('badge.jpg')}" style="position:absolute;left:-1700px;top:-330px;width:2304px;opacity:${f3(q)}">`+BADGE(s,x,y,m),{bg:'#2c3532'})
 +(k>0?TILE(562+(1-k)*620,478,CH0,`<img src="${IM('cherry2.jpg')}" style="position:absolute;left:${f1(44)}px;top:${f1(8+Math.sin(t*1.3)*3)}px;width:390px;transform:rotate(${f1(Math.sin(t*1.5)*1.6)}deg);transform-origin:70% 4%">`,{bg:'#FEFEFE',r:(1-k)*6}):'')
 +TG('Алим',250,CY+204,46,'o',t,.35,{r:0})+TG('Интоор',830,CY+204,46,'d',t,.45,{r:0})+CHIP(540,CY+190,n,EQ(eo(clamp((t-ne-.18)/.25))))+CRED('Binarysequence (CC BY-SA 4.0), Paolo Neo');}),
// the patch: the stripes get their colours one after another, from the bottom up
a.B('s1',{pop:[.5,.84,1.18,1.52,1.86,2.2]},t=>{const Y=[532,464,412,348,291,227,20],n=6,f=Y[0]+(()=>{let d=0;for(let i=0;i<n;i++)d+=(Y[i+1]-Y[i])*eio(clamp((t-.42-i*.34)/.34));return d;})(),on=t>.42&&t<2.5;
 return a.HD(t,[[0,'1977\u2004он',a.CH('1')+'Роб Яноф зурсан']])
 +a.PC(IM('patch.jpg'),t,{w:CW,h:CH0,y:CY,z0:1,z1:1,over:`<div class="a" style="inset:0;transform:scale(${f3(1.02+.018*t)});transform-origin:47% 50%"><img src="${IM('patch.jpg')}" style="position:absolute;left:0;top:0;width:1000px;height:580px"><div style="position:absolute;left:0;top:0;width:1000px;height:${f1(Math.max(0,f))}px;overflow:hidden"><img src="${IM('thread.webp')}" style="position:absolute;left:0;top:0;width:1000px;height:580px"></div>${on?`<div style="position:absolute;left:250px;top:${f1(f-5)}px;width:450px;height:10px;border-radius:6px;background:linear-gradient(90deg,transparent,#fff 20% 80%,transparent);opacity:.85;filter:blur(3px)"></div>`:''}</div>`})+CRED('Marcin Wichary · CC BY 2.0');}),
// big they are easy to tell apart; small, both are just a round shape with a stem
a.B('s2',{pop:[si+.1,qu+.1,hz+.1,al+.1]},t=>{const q=eio(clamp((t-si+.25)/.6)),c=clamp((t-si-.2)/.25),e=clamp((t-hz)/.2),OB=(f,ar,w0,w1,x,yb0,yb1,d,s)=>{const w=lerp(w0,w1,q),yb=lerp(yb0,yb1,q),h=w*ar,G=clamp((q-.15)/.5)*.13;return `<img src="${IM(f)}" style="position:absolute;left:${f1(x-w0/2)}px;top:${f1(yb0-w0*ar)}px;width:${w0}px;opacity:${f3(G)};filter:grayscale(1)"><div style="position:absolute;left:${f1(x-w*.46)}px;top:${f1(yb-h*.06)}px;width:${f1(w*.92)}px;height:${f1(h*.13)}px;border-radius:50%;background:rgba(74,26,20,.34);filter:blur(${f1(4+w*.03)}px)"></div><img src="${IM(f)}" style="position:absolute;left:${f1(x-w/2)}px;top:${f1(yb-h)}px;width:${f1(w)}px;opacity:${f3(1-c)}">`+(c>0?`<img src="${IM(s[0])}" style="position:absolute;left:${f1(x-w*s[1]/2)}px;top:${f1(yb-w*s[1]*s[2]+w*s[3])}px;width:${f1(w*s[1])}px;opacity:${f3(c)}">`:'');};
 const lab=(s,x,at,cls)=>TG(s,x,CY+212,42,cls,t,at,{r:0});
 return a.HD(t,[[0,'Интоор шиг',a.CH('2')+'Жижигхэн бүтэн алим'],[hz,'Алим гэж хэлнэ','Хазсан ором нь']])
 +a.PC(IM('bitten.jpg'),t,{w:CW,h:CH0,y:CY,z0:1,z1:1,over:`<div class="a" style="inset:0;background:radial-gradient(90% 90% at 50% 30%,#FBF5EF,#E9DCD0 62%,#D6C3B4)"></div>`+OB('apple.webp',709/674,352,128,290,432,366,0,['apple-s-d.webp',1.1,416/360,.05])+OB('cherry.webp',593/235,172,122,710,436,366,0,['cherry-s-d.webp',1.14,1.34,.04])
   +(e>0?`<div class="a" style="inset:0;opacity:${f3(e)};background:#000"><img src="${IM('bitten.jpg')}" style="position:absolute;left:0;top:-46px;width:1000px;transform:scale(${f3(1.01+.02*(t-hz))});transform-origin:42% 60%"></div>`:'')})
 +(t<hz?lab('Алим',330,.25,'o')+lab('Интоор',750,.35,'d'):'')
 +(t>qu&&t<hz?CHIP(540,CY-6,spr(t-qu,.6,9),`<text x="82" y="118" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="104" fill="#fff">?</text>`):'')
 +(t>al-.2?[['bite-s-l.webp',712,'Алим','o',0],['cherry-s-l.webp',908,'Интоор','d',.14]].map(([f,x,s,cls,d])=>{const k=spr(t-al+.1-d,.66,8.5);return k<=0?'':`<img class="a" src="${IM(f)}" style="left:${f1(x-62)}px;top:${f1(CY-112)}px;width:124px;transform:scale(${f3(k)});transform-origin:50% 90%">`+TG(s,x,CY+98,33,cls,t,al+.1+d,{r:0});}).join(''):'')
 +CRED(t<hz+.1?'A. Tembhekar (CC BY 2.0), Paolo Neo':'Pink Sherbet Photography · CC BY 2.0');}),
a.B('s3',{pop:[.1,eq+.1,zg+.1]},t=>{const k=spr(t,.74,7),k2=spr(t-.1,.74,7),z=eio(clamp((t-zg)/.5)),wd=(w,m)=>`<div class="a" style="inset:0;background:linear-gradient(180deg,transparent 46%,rgba(16,4,8,.82))"></div><div class="a" style="left:0;right:0;bottom:84px;text-align:center;${DSP}font-weight:800;font-size:118px;letter-spacing:-.04em;line-height:1;color:#fff">${w}</div><div class="a" style="left:0;right:0;bottom:34px;text-align:center;font-weight:600;font-size:42px;line-height:1;color:#FFE2D2">${m}</div>`;
 return a.HD(t,[[0,'Байттай адил',a.CH('3')+'Англиар хазах нь'],[zg,'Тохиолдол','Гэхдээ энэ нь зүгээр л']])
 +TILE(40-(1-k)*700-z*16,478,CH0,`<img src="${IM('bitten.jpg')}" style="position:absolute;left:-60px;top:-60px;height:${f1(600+t*7)}px">`+wd('bite','хазах'),{r:-z*2.4})
 +TILE(562+(1-k2)*700+z*16,478,CH0,`<img src="${IM('board.jpg')}" style="position:absolute;left:${f1(-200-t*7)}px;top:0;height:580px">`+wd('byte','байт'),{r:z*2.4})
 +CHIP(540,CY+142,spr(t-eq,.6,9)*(1+.1*bump(t,zg,.3)),EQ())+(t>zg+.1?TG('Санаатай биш',540,CY-206,46,'o',t,zg+.2,{r:0}):'')+CRED('Pink Sherbet (CC BY 2.0), Ходус Владимир (CC BY-SA 4.0)');}),
// from the logo on the glass out to the whole street: it gets small and is still known at once
a.B('s4',{pop:[tn+.1]},t=>{const q=eio(clamp((t-.1)/1.75)),s=1.2*Math.pow(.35/1.2,q),x=clamp(500-1466*s,1000-2880*s,0),y=clamp(290-832*s,580-1912*s,0),lx=x+1466*s,ly=y+832*s;
 return a.HD(t,[[0,'Танигддаг','Сайн лого жижигхэн ч']])+a.PC(IM('store.jpg'),t,{w:CW,h:CH0,y:CY,z0:1,z1:1,over:`<img src="${IM('store.jpg')}" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(2880*s)}px">`+svg(CW,CH0,MARK(lx,ly,Math.max(78,190*s),t,eo(clamp((t-.5)/.4)),11))})+CRED('Jorge Láscar · CC BY 2.0');}),
];}})();}
