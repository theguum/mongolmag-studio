// 089 «Энэ бичлэгийг үзэх 25 секундэд Монголд юу болох вэ?» No narrator: four numbers really count from the first frame on and stop at 25.0 s.
// Per second, averaged: young animals 19.2 million raised in 2026 (National Statistics Office, 9 months = the whole season) / 365 days; budget 41.5 trillion ₮ for 2027 / 365 days;
// coal exports 94.6 million t in January-November 2026 / 334 days; births 39 149 in January-September 2026 / 273 days = one in 10 minutes.
{const IM=f=>'../episodes/089-25-sekund/img/'+f,DAY=86400,END=25,RATE={tol:19.2e6/365/DAY,tug:41.5e12/365/DAY,coal:94.6e6/334/DAY,kid:39149/273/DAY};
const at0=k=>T.scenes.find(x=>x.k===k).start,NOW=(k,t)=>Math.min(END,at0(k)+t),CTA=()=>at0('cta'),CD=()=>T.end-CTA()+.05,{PILL}=QUIZ,ABS='class="a"';
const sp=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+$)/g,' ');
const SPR=(f,ar,x,y,w,css='',o=1)=>o<=.004||w<=0?'':`<img src="${IM(f)}" style="position:absolute;left:${f1(x-w/2)}px;top:${f1(y-w*ar/2)}px;width:${f1(w)}px;opacity:${f3(o)};${css}">`;
const STRIP=(f,cols,rows,i,x,y,w,h,o=1)=>o<=.004?'':`<div ${ABS} style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;opacity:${f3(o)};background:url(${IM(f)}) ${f3(i%cols/(cols-1)*100)}% ${f3(Math.floor(i/cols)/(rows-1)*100)}%/${cols*100}% ${rows*100}% no-repeat"></div>`;
// a number that counts: every digit has the same room, so nothing trembles
const CW={},cw=c=>CW[c]??=HL(c,0).w,DW=()=>Math.max(...'0123456789'.split('').map(cw))-.035,cell=c=>/\d/.test(c)?DW():c===' '?.17:cw(c)-.05;
const WID=s=>[...s].reduce((a,c)=>a+cell(c),0),NUM=(s,x,y,fs,css='')=>{let q=0,h='';for(const c of s){const w=cell(c);if(c!==' ')h+=LTR(c,(q+(w-cw(c))/2)*fs,fs,{},'big','');q+=w;}return `<div ${ABS} style="left:${f1(x-q*fs/2)}px;top:${f1(y)}px;width:${f1(q*fs)}px;height:${f1(fs)}px;${css}">${h}</div>`;};
const TOP=(t,small,num,widest)=>{const fs=Math.min(215,980/WID(widest)),k=spr(t-.03,.7,8),q=eo(clamp((t-.05)/.35));return TX(small,540,478,Math.min(70,FITW(small,960,70,-.03)),'sm',`opacity:${f3(q)};transform:translateX(-50%) translateY(${f1((1-q)*40)}px);`)+NUM(num,540,690-fs*.52,fs,`opacity:${f3(clamp(k*2))};transform:translateY(${f1((1-k)*70)}px) scale(${f3(.8+.2*k)})`);};
// at the start of a scene the things that happened since the first frame hurry in, then everything runs in real time
const RUN=(k,t,key)=>{const n=RATE[key]*NOW(k,t);return t<.9?n*eo(clamp(t/.9)):n;};
const LOW=(s,t,at=.55,y=1552)=>PILL(s,540,y,54,spr(t-at,.58,9),'d');
// the stopwatch: the middle of its dial lies at (.5, .5543) of the picture; one unit = w/2.7
const WATCH=(x,y,w,sec,part=0)=>{const u=w/2.7,a=sec*6,r=.70*u,A=Math.min(150,a)*Math.PI/180,sec1=(A1,c)=>A1<=.002?'':`<path d="M0 0L0 ${f1(-r)}A${f1(r)} ${f1(r)} 0 ${A1>Math.PI?1:0} 1 ${f1(r*Math.sin(A1))} ${f1(-r*Math.cos(A1))}Z" fill="${c}"/>`;
 return SPR('watch.webp',1.16,x,y-w*(.5543-.5)*1.16-w*0,w)+`<svg ${ABS} style="left:${f1(x)}px;top:${f1(y)}px;overflow:visible;mix-blend-mode:multiply" width="1" height="1">${sec1(150*Math.PI/180,'#FFD9C4')}${sec1(A,'#FF9A74')}</svg>`
  +`<div ${ABS} style="left:0;top:0;width:1080px;height:1920px;filter:drop-shadow(9px 14px 7px rgba(40,10,8,.42))">${SPR('hand.webp',1,x,y,1.7*u,`transform:rotate(${f1(a)}deg);`)}</div>`;};
// young animals: where the k-th one stands (feet), its width and which picture
const TOL=[[318,1356,500,0],[792,1384,500,2],[566,1120,410,1],[196,1100,380,2],[884,1108,390,0]];
const HERD=(t,n,born)=>TOL.map((p,i)=>({p,i})).sort((a,b)=>a.p[1]-b.p[1]).map(({p:[x,y,w,k],i})=>{const q=t-born(i);if(q<=0)return '';const s=spr(q,.5,9),hop=-Math.abs(Math.sin(Math.max(0,q-.25)*7))*26*Math.exp(-3*Math.max(0,q-.25))*(q>.25?1:0),h=w*.921;
  return `<div ${ABS} style="left:${f1(x-w/2)}px;top:${f1(y-h*.80+hop)}px;width:${f1(w)}px;height:${f1(h)}px;transform-origin:50% 82%;transform:scale(${f3(.25+.75*s)},${f3((.25+.75*s)*(1+.05*Math.sin(q*9)*Math.exp(-3*q)))});opacity:${f3(clamp(q*7))}"><img src="${IM('lamb'+k+'.webp')}" style="width:100%"></div>`;}).join('');
// coins: 500 000 ₮ each, three piles of twelve
const COIN=5e5,PX=[236,540,844],CWI=262/.652,TH=.112*.909*262;
const PILES=(t,n)=>{let h='';for(let p=0;p<3;p++)for(let j=0;j<12;j++){const i=p*12+j,q=n-i;if(q<=0)continue;const f=clamp(q/.55),y1=1380-j*TH,y=y1-(1-f*f)*Math.min(520,y1-850),jx=(rnd(i,3)-.5)*11;h+=SPR(j?`coin${1+i%2}.webp`:'coin0.webp',440/700,PX[p]+jx,y,CWI,'',clamp(f*5));}return h;};
// coal: how full the wagon is (1 = 70 t), pictures at these levels
const FILL=[0,.15,.30,.45,.58,.64,.70,.76,.82,.88,1.17],CAR=(x,y,w,q)=>{let i=0;while(i<FILL.length-2&&q>=FILL[i+1])i++;const f=clamp((q-FILL[i])/(FILL[i+1]-FILL[i])),h=w*.76;return STRIP('wagon.webp',4,3,i,x,y,w,h)+STRIP('wagon.webp',4,3,i+1,x,y,w,h,f);};
const RAIN=(t,x,y0,y1,w,n=13)=>Array.from({length:n},(_,i)=>{const T0=.62,u=t/T0+i/n*1.0+rnd(i,1)*.3,c=Math.floor(u),q=u-c,X=x+(rnd(i*7+c,2)-.5)*w,s=46+rnd(i*5+c,4)*34;return t<.15+i*.02?'':SPR(`chunk${(i+c)%2}.webp`,1,X,lerp(y0,y1,q*q),s,`transform:rotate(${f1(rnd(i+c,5)*360+q*190)}deg);`,clamp(q*6)*clamp((1-q)*9));}).join('');
const BABY=(t,x,yb,w)=>{const h=w*860/700;return `<div ${ABS} style="left:${f1(x-w/2)}px;top:${f1(yb-h*.84)}px;width:${f1(w)}px;height:${f1(h)}px;transform-origin:50% 83%;transform:rotate(${f1(Math.sin(t*1.7)*3.4)}deg)"><img src="${IM('baby.webp')}" style="width:100%"></div>`;};
const GLOWR=(x,y,R,o)=>`<div ${ABS} style="left:${f1(x-R)}px;top:${f1(y-R)}px;width:${2*R}px;height:${2*R}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,180,${f3(o)}),rgba(255,160,110,${f3(o*.4)}) 55%,transparent)"></div>`;
// the last picture: four cards, their numbers still run until the clock stops
const CARD=(x,y,k,dx,hot,pic,num,unit)=>k<=0?'':`<div ${ABS} style="left:${f1(x-237+(1-k)*dx)}px;top:${f1(y-146)}px;width:474px;height:292px;border-radius:58px;overflow:hidden;background:${hot?'linear-gradient(165deg,#FF7A52,#DD4023)':'linear-gradient(165deg,rgba(74,26,32,.94),rgba(34,12,18,.94))'};box-shadow:0 26px 54px rgba(16,2,6,.5),inset 0 2px 0 rgba(255,226,210,${hot?.5:.2})">${pic}<div ${ABS} style="left:212px;top:72px;width:244px;text-align:center;font-weight:800;font-size:${String(num).length>3?84:112}px;letter-spacing:-.05em;line-height:1;color:#FFF6EE;font-variant-numeric:tabular-nums">${num}</div><div ${ABS} style="left:212px;top:184px;width:244px;text-align:center;font-weight:600;font-size:42px;letter-spacing:-.02em;line-height:1;color:#FFE2D2">${unit}</div></div>`;
window.EP=()=>{const L=STORYREEL({ask:[['Энэ бичлэгийг үзэх'],['25 секундэд',1],['Монголд юу болох вэ?']],hs:200,pin:' ',bars:0,
hero:a=>(t,st)=>{const d=CD(),s=st?t:t<d-.75?END:lerp(END,60,eio(clamp((t-d+.75)/.5)))%60;return WATCH(540,1196,560,s)+(st?PILL('Цаг явж эхэллээ',540,1552,54,1,'d'):'');},
hook:{pop:[],hit:[]},
beats:a=>{const B=(k,o,f)=>a.B(k,{x:'none',nocap:true,...o},f),t1=at0('s1'),bornAt=i=>{const b=(i+1)/RATE.tol-t1;return b<0?.12+i*.1:b;};
 return [
 B('s1',{pop:TOL.map((_,i)=>bornAt(i)).filter(x=>x<5.5)},t=>TOP(t,'Малчид бойжуулна',sp(RUN('s1',t,'tol')+1e-6)+' төл','15 төл')+HERD(t,0,bornAt)+LOW('Дунджаар 1,6 секунд тутамд нэг',t)),
 B('s2',{tick:Array.from({length:10},(_,i)=>.95+i*.38)},t=>TOP(t,'Улсын төсвөөс зарцуулна',sp(RUN('s2',t,'tug'))+' ₮','32 898 909 ₮')+PILES(t,RUN('s2',t,'tug')/COIN)+LOW('Секунд тутамд 1,3 сая төгрөг',t)),
 B('s3',{crunch:[.15]},t=>{const q=RUN('s3',t,'coal');return TOP(t,'Нүүрс экспортолно',sp(Math.round(q))+' тонн','82 тонн')+`<div ${ABS} style="left:0;top:0;transform:translateX(${f1((1-spr(t,.72,7))*1100)}px)">`+CAR(540,1190,930,q/70)+RAIN(t,540,800,1080-Math.min(1,q/70)*34,470)+'</div>'+LOW('Нэг вагон 21 секундэд дүүрнэ',t);}),
 B('s4',{good:[.5]},t=>TOP(t,'Харин шинээр төрнө','0 хүүхэд','0 хүүхэд')+GLOWR(540,1130,430,.34*eo(clamp(t/.8)))+`<div ${ABS} style="left:0;top:0;transform:translateY(${f1((1-spr(t-.02,.72,7))*900)}px)">`+BABY(t,540,1420,640)+'</div>'+LOW('10 минут тутамд нэг л төрдөг',t,.8)),
 B('sum',{pop:[.1,.22,.34,.46],good:[END-at0('sum')]},t=>{const n=NOW('sum',t),K=i=>spr(t-.05-i*.12,.72,7),y1=1000,y2=1318;return a.HD(t,[[0,'Хүн','Хамгийн ховор нь']],{max:230})
  +CARD(291,y1,K(0),-700,0,SPR('lamb0.webp',.921,118,150,250),sp(RATE.tol*n+1e-6),'төл')+CARD(789,y1,K(1),700,0,[0,1,2,3].map(j=>SPR(j?`coin${1+j%2}.webp`:'coin0.webp',440/700,118+(j%2?4:-3),196-j*20,262)).join(''),(RATE.tug*n/1e6).toFixed(1).replace('.',','),'сая төгрөг')
  +CARD(291,y2,K(2),-700,0,STRIP('wagon.webp',4,3,10,114,150,240,182),sp(Math.round(RATE.coal*n)),'тонн нүүрс')+CARD(789,y2,K(3),700,1,SPR('baby.webp',860/700,118,142,232),'0','хүүхэд')+LOW('Аль тоо нь гайхшруулав?',t,1.5,1566);}),
 ];}})();
 // under the logo: the running clock
 window.OVER=t=>{const t0=at0('s1'),e=CTA();if(t<t0||t>e+.3)return '';const n=Math.min(END,t),dn=t>=END,k=spr(t-t0-.03,.62,11),o=clamp((t-t0)/.12)*(1-clamp((t-e)/.25)),b=1+.10*bump(t,END-.02,.3),R=17,c=2*Math.PI*R;
  return `<div class="tag ${dn?'o':'d'}" style="left:540px;top:418px;width:300px;height:78px;padding:0;justify-content:center;gap:16px;font-size:42px;font-variant-numeric:tabular-nums;opacity:${f3(o)};transform:translate(-50%,-50%) translateY(${f1((1-k)*46)}px) scale(${f3((.62+.38*k)*b)})"><svg width="44" height="44"><circle cx="22" cy="22" r="${R}" fill="none" stroke="rgba(255,226,210,.25)" stroke-width="7"/><circle cx="22" cy="22" r="${R}" fill="none" stroke="${dn?'#fff':'#FF6A42'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${f1(c*n/END)} ${f1(c)}" transform="rotate(-90 22 22)"/></svg><span>${n.toFixed(1).replace('.',',')} сек</span></div>`;};
 return L;};}
