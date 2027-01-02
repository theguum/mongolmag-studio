// L046 Монголын эзэнт гүрэн өнөөдөр байсан бол? («эх загвар» v9, 16:9): 4 real photos over the whole stage, 5 pictures as cards, 6 frames of words,
// 8 data frames (4 of them one and the same flat map), 2 frames with a real-looking object (a desk globe, two wall clocks)
window.STING='c0b3';window.BTNEXT=1;window.GLN=32;
window.EPGL=()=>{GL.obj('gl',T=>GLOBE9(T,{hi:[MGL1294]}));GL.obj('ck',T=>CLOCK9(T));GL.obj('ck2',T=>CLOCK9(T));};
window.EP=()=>{
const PD='нийтийн өмч',CRX={kb:'Хубилай хааны хөрөг, 1294 · '+PD,kh:'Bernard Gagnon · CC0',bj:'N509FZ · CC BY-SA 4.0',pu:'Диезийн цомог, XIV зуун · '+PD,hd:'Quinn Mattingly · CC BY 2.0',cv:'Каталан атлас, 1375 · '+PD,po:'«Гайхамшгийн ном», 1410-аад он · '+PD,gg:'Gary Todd · CC0 · музейн үзмэрийн хуулбар',sq:'Jonathan Konrath · CC BY 4.0'};
const MAPNOTE='Газрын зураг: XIII зууны сүүл үеийн хил, ойролцоогоор',SUMNOTE='Зурмал: өнөөгийн улсуудын тоог нийлүүлсэн ойролцоо тооцоо';
const tick=t=>Math.floor(t);
const clk=(G,n,o,h,m,s)=>G.put(n,{ord:'XYZ',rx:3,ry:-9,...o}).userData.set(h,m,s);
const tag=(s,x,y,t,at,fs=30)=>IN9(t,at,TAG9(s,x,y,fs),{dy:18});
const ctag=(s,cx,y,t,at,fs=27)=>IN9(t,at,`<div class="a" style="left:${cx-260}px;width:520px;top:${y}px;display:flex;justify-content:center"><div class="n" style="height:${f1(fs*1.9)}px;padding:0 ${f1(fs*.8)}px;border-radius:${f1(fs*.95)}px;background:rgba(255,240,232,.1);box-shadow:inset 0 0 0 1.5px rgba(255,240,232,.16);display:flex;align-items:center;font-size:${fs}px;font-weight:600;letter-spacing:-.02em;color:#FFE2D2">${s}</div></div>`,{dy:18});
const card=(t,at,x,y,w,h,inner,o)=>IN9(t,at,CARD9(x,y,w,h,inner,o));
const head=(t,S)=>HEAD9(t,S,{fs:112,cy:281,w:1696});
const PT=[1150,190,590,710],PL=[1000,251,808,578];   // the frames of a portrait card and of a landscape card

// ---------- the flat map: one card, the same equal-area view in every map frame ----------
const MX=932,MY=214,MW=876,MH=640,MK=540;
const PR=LAEA9(85,43,MK,MW/2,MH/2+8),P2=LAEA9(85,43,MK*2,MW,MH+16);
const mi=(key,draw)=>IMG9('l46'+key,MW*2,MH*2,draw);
const iLand=()=>mi('land',x=>{x.fillStyle='#DCCFC2';LAND9(x,P2);x.fill('evenodd');});
const iEmp=()=>mi('emp',(x,w,h)=>ONLAND9(x,w,h,P2,[MGL1294],ORG));
const iBord=()=>mi('bord',x=>{x.save();x.beginPath();RING9(x,P2,MGL1294);x.clip();x.strokeStyle='#FFE4D6';x.lineWidth=2.6;x.lineJoin='round';LAND9(x,P2);x.stroke();x.restore();});
const KHC={yuan:'#F15A3A',gold:'#FFA583',chag:'#C4472D',il:'#8E3324'};
const iKhan=()=>mi('khan',(x,w,h)=>{Object.keys(KHC).forEach(k=>ONLAND9(x,w,h,P2,[KHAN1294[k]],KHC[k],[MGL1294]));x.save();x.beginPath();RING9(x,P2,MGL1294);x.clip();x.strokeStyle=PAPER;x.lineWidth=7;x.lineJoin='round';x.lineCap='round';
  KHAN1294.lines.forEach(l=>{x.beginPath();l.forEach((q,i)=>{const [X,Y]=P2(q);i?x.lineTo(X,Y):x.moveTo(X,Y);});x.stroke();});x.restore();});
const MIMG=(u,op=1)=>op<=.003?'':`<img src="${u}" class="a" style="left:0;top:0;width:${MW}px;height:${MH}px;opacity:${f3(clamp(op))}">`;
const mapCard=(t,inner,at=.1)=>IN9(t,at,CARD9(MX,MY,MW,MH,MIMG(iLand())+inner,{css:'overflow:hidden'}));
const pin=(s,lon,lat,t,at,o={})=>{const a=t-at;if(a<=0)return '';const [x,y]=PR([lon,lat]),k=eo(a/.5);return `<div class="a" style="left:${f1(MX+x+(o.dx||0))}px;top:${f1(MY+y+(o.dy||0))}px;transform:translate(-50%,-50%) scale(${f3(.8+.2*k)});opacity:${f3(clamp(a/.25)*(o.op??1))}"><div class="n" style="height:46px;padding:0 20px;border-radius:23px;background:${PLUM};color:#FFE2D2;display:flex;align-items:center;font-size:25px;font-weight:700;letter-spacing:-.02em;box-shadow:6px 9px 18px rgba(6,2,4,.35)">${s}</div></div>`;};
// the shortest way over the globe between two places, as points on the map card (stage px)
const gcirc=(a,b,n=56)=>{const r=Math.PI/180,v=([l,p])=>[Math.cos(p*r)*Math.cos(l*r),Math.cos(p*r)*Math.sin(l*r),Math.sin(p*r)],A=v(a),B=v(b),w=Math.acos(A[0]*B[0]+A[1]*B[1]+A[2]*B[2]);
  return Array.from({length:n+1},(_,i)=>{const f=i/n,s1=Math.sin((1-f)*w)/Math.sin(w),s2=Math.sin(f*w)/Math.sin(w),X=s1*A[0]+s2*B[0],Y=s1*A[1]+s2*B[1],Z=s1*A[2]+s2*B[2],[px,py]=PR([Math.atan2(Y,X)/r,Math.asin(Z)/r]);return [MX+px,MY+py];});};
const SEOUL=[126.98,37.57],KYIV=[30.52,50.45],FL=gcirc(SEOUL,KYIV),FLD=FL.map((p,i)=>i?Math.hypot(p[0]-FL[i-1][0],p[1]-FL[i-1][1]):0),FLL=FLD.reduce((a,b)=>a+b,0);
const flight=(q,op=1)=>{if(op<=.003)return '';let s=q*FLL,i=1;while(i<FL.length-1&&s>FLD[i]){s-=FLD[i];i++;}const f=FLD[i]?clamp(s/FLD[i]):0,px=lerp(FL[i-1][0],FL[i][0],f),py=lerp(FL[i-1][1],FL[i][1],f),d='M'+FL.map(p=>f1(p[0])+' '+f1(p[1])).join('L');
  return SVG(`<g opacity="${f3(op)}"><path d="${d}" fill="none" stroke="${PLUM}" stroke-opacity=".28" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 11"/><path d="${d}" fill="none" stroke="${PLUM}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${f1(FLL)}" stroke-dashoffset="${f1(FLL*(1-q))}"/>`
   +`<circle cx="${f1(FL[0][0])}" cy="${f1(FL[0][1])}" r="9" fill="${PLUM}"/>${q>.985?`<circle cx="${f1(FL[FL.length-1][0])}" cy="${f1(FL[FL.length-1][1])}" r="9" fill="${PLUM}"/>`:''}<circle cx="${f1(px)}" cy="${f1(py)}" r="13" fill="#fff" stroke="${PLUM}" stroke-width="5"/></g>`);};
// ---------- two outlines at one scale ----------
const KS=305,NAM=/^(Canada|United States of America|Mexico|Greenland|Guatemala|Belize|Honduras|El Salvador|Nicaragua|Costa Rica|Panama|Cuba|Haiti|Dominican Rep\.|Jamaica|Bahamas|Puerto Rico)$/,SW=820,SH=424;
const PE=LAEA9(84,41,KS,SW/2,SH/2+12),PE2=LAEA9(84,41,KS*2,SW,SH+24);
const sEmp=()=>IMG9('l46se',SW*2,SH*2,(x,w,h)=>{ONLAND9(x,w,h,PE2,[MGL1294],ORG);x.fillStyle=PLUM;LAND9(x,PE2,/^Mongolia$/);x.fill('evenodd');});
const sNA=()=>IMG9('l46sn',SW*2,SH*2,(x,w,h)=>{const p=LAEA9(-97,49,KS*2,w/2+64,h/2+44);x.fillStyle='#B9A696';x.beginPath();C50.forEach(f=>{if(!NAM.test(f.properties.name))return;_polys9(f).forEach(pl=>{if(pl[0][0][1]<30&&pl[0][0][0]<-140)return;pl.forEach(rg=>RING9(x,p,rg));});});x.fill('evenodd');});
const shape=u=>`<img src="${u}" class="a" style="left:0;top:0;width:${SW}px;height:${SH}px">`;
const mnPin=(t,at)=>{const a=t-at;if(a<=0)return '';const [mx,my]=PE([103.6,47]),[,ty]=PE([103.6,66.5]);return `<div class="a" style="inset:0;opacity:${f3(clamp(a/.3))}"><div class="a" style="left:${f1(mx-1)}px;top:${f1(ty+18)}px;width:2px;height:${f1(my-ty-18)}px;background:${PLUM}"></div><div class="a" style="left:${f1(mx)}px;top:${f1(ty)}px;transform:translate(-50%,-50%)"><div class="n" style="height:42px;padding:0 18px;border-radius:21px;background:${PLUM};color:#FFE2D2;display:flex;align-items:center;font-size:23px;font-weight:700;letter-spacing:-.02em">Өнөөгийн Монгол Улс</div></div></div>`;};
const under=(x,name,num,t,at)=>IN9(t,at,`<div class="a n" style="left:${x+10}px;top:846px;font-size:34px;font-weight:600;letter-spacing:-.02em;color:${PEACH}">${name}</div><div class="a n" style="left:${x}px;width:${SW-10}px;top:834px;text-align:right;font-size:50px;font-weight:800;letter-spacing:-.045em;color:#fff">${num}</div>`,{dy:14});
// ---------- rows of bars: [name, value, orange?, words, time it comes] ----------
const bars=(t,rows,max,unit)=>`<div style="padding:38px 56px 0">${rows.map(([nm,v,hot,tx,at])=>{const a=t-at,q=eo(a/1.1);return `<div style="display:flex;align-items:center;height:92px;opacity:${f3(clamp(a/.3))}"><div class="n" style="width:330px;font-size:38px;font-weight:700;letter-spacing:-.025em">${nm}</div><div style="flex:1;height:40px;position:relative"><div style="position:absolute;left:0;top:0;height:40px;width:${f1(100*v/max*q)}%;min-width:40px;border-radius:20px;background:${hot?ORG:'rgba(34,18,26,.2)'}"></div></div><div class="n" style="width:400px;text-align:right;font-size:54px;font-weight:800;letter-spacing:-.045em;font-variant-numeric:tabular-nums">${tx}</div></div>`;}).join('')}</div>`+(unit?`<div class="a n" style="right:56px;top:22px;font-size:24px;font-weight:600;letter-spacing:-.01em;opacity:.5">${unit}</div>`:'');
return [
// ===== 0 Эхлэл =====
{k:'c0b0',nocap:true,g:{x:1340,y:540,w:1500,k:1},c:t=>{const q=eio(Math.floor(t*15)/15/2.6);
  return HEAD9(t+2,[[0,'Хэрэв өнөөдөр байсан бол',['Монголын','эзэнт гүрэн']],[W('c0b0','дэлхийн')+1.85,'Түүний иргэн байх байсан нь',['4 хүн','тутмын 1']]],{w:800})
  +GLS(G=>{G.put('gl',{x:1350,y:474,s:1.15,rx:8,ry:-8,fl:true}).userData.ball.rotation.y=(-90-lerp(22,85,q))*Math.PI/180;})+CRED(MAPNOTE);}},
{k:'c0b1',c:t=>TYPE9(t,[[.12,'Тэр улс','Ямар байх вэ?',' '],[W('c0b1','өнөөдрийн')-.1,'Тэр улс','Ямар байх вэ?','Өнөөдрийн тоогоор бодоод үзье']])},
LIKE9('c0b2'),
STING9('c0b3'),
// ===== 1 Хэр том бэ? =====
{k:'c1b0',g:G9.card,pop:[.1],c:t=>HEAD9(t,[[.15,'Оргил үедээ · XIII зууны сүүл',['24 сая','км²']],[W('c1b0','энэ')-.15,'Дэлхийн хуурай газрын',['Зургааны','нэг']]],{w:760})+mapCard(t,MIMG(iEmp(),eo((t-.45)/.9)))+CRED(MAPNOTE)},
{k:'c1b1',g:G9.data,pop:[.5,W('c1b1','хойд')-.3],c:t=>{const n=W('c1b1','хойд')-.15;
  return head(t,[[.1,'Өнөөгийн Монголоос','15 дахин том'],[n,'Хойд Америк тивтэй','Бараг тэнцүү']])
  +card(t,.5,112,396,SW,SH,shape(sEmp())+mnPin(t,1.15))+under(112,'Монголын эзэнт гүрэн','24,0 сая км²',t,.75)
  +card(t,n-.3,988,396,SW,SH,shape(sNA()))+under(988,'Хойд Америк','24,7 сая км²',t,n-.05)+CRED('Зурмал: хоёр дүрс ижил масштабтай, тэнцүү талбайн проекц');}},
{k:'c1b2',x:'none',g:G9.card,c:t=>HEAD9(t,[[.15,'Нэг захаас нөгөө зах',['Онгоцоор','≈10 цаг']]],{w:760})+mapCard(t,MIMG(iEmp()))+(t>.7?flight(eio((t-.8)/2.4)):'')+pin('Сөүл',...SEOUL,t,.75,{dx:6,dy:44})+pin('Киев',...KYIV,t,2.9,{dx:-10,dy:-46})+CRED(MAPNOTE)},
{k:'c1b3',g:G9.card,pop:['хятад','орос','солонгос','иран','казахстан'].map(w=>W('c1b3',w)),c:t=>{const o=1-clamp(t/.35),P=(s,w,lo,la,d)=>pin(s,lo,la,t,W('c1b3',w)-.05,d);
  return HEAD9(t,[[-1,'Нэг захаас нөгөө зах',['Онгоцоор','≈10 цаг']],[.05,'Тэр нутагт өнөөдөр',['20 орчим','улс']]],{w:760})+mapCard(t,MIMG(iEmp())+MIMG(iBord(),eo(t/.8)),-9)+flight(1,o)+pin('Сөүл',...SEOUL,t,-9,{dx:6,dy:44,op:o})+pin('Киев',...KYIV,t,-9,{dx:-10,dy:-46,op:o})
  +P('Хятад','хятад',105,33.5)+P('Орос','орос',96,54.6)+P('Солонгос','солонгос',127.8,36.2,{dx:-6,dy:54})+P('Иран','иран',54.5,32.3)+P('Казахстан','казахстан',67,48)+P('Монгол','гээд',103.5,46.8)+CRED(MAPNOTE);}},
// ===== 2 Хоёр тэрбум хүн =====
{k:'c2b0',g:G9.data,pop:[.5],c:t=>head(t,[[.1,'Хүн амыг нь нийлүүлбэл','≈2 тэрбум хүн']])
  +card(t,.5,112,440,1696,352,bars(t,[['Эзэнт гүрэн',2.0,1,'≈2,0 тэрбум',.6],['Энэтхэг',1.43,0,'1,43 тэрбум',W('c2b0','энэтхэг')-.75],['Хятад',1.40,0,'1,40 тэрбум',W('c2b0','энэтхэг')-.45]],2.0))+CRED(SUMNOTE)},
{k:'c2b1',g:G9.card,c:t=>HEAD9(t,[[.15,'Сонирхолтой нь','XIII зуунд ч'],[W('c2b1','дэлхийн')-.15,'Дэлхийн хүн амын',['Дөрөвний','нэг']]],{w:900})+PCARD9('khubilai.jpg',...PT,t,{at:.1,pos:'50% 30%'})+tag('Хубилай хаан · 1215–1294',112,726,t,1.2)+CRED(CRX.kb)},
// ===== 3 Хэр баян бэ? =====
{k:'c3b0',g:G9.data,pop:[.5],c:t=>head(t,[[.1,'Эдийн засаг нь','≈30 их наяд доллар'],[W('c3b0','америкийн')-.15,'Америкийн дараа','Дэлхийд хоёрт'],[W('c3b0','дэлхийн')-.15,'Дэлхийн эдийн засгийн','Бараг дөрөвний нэг']])
  +card(t,.5,112,440,1696,352,bars(t,[['АНУ',32.6,0,'32,6',.6],['Эзэнт гүрэн',30,1,'≈30',.8],['Герман',5.5,0,'5,5',1]],32.6,'их наяд ам.доллар · 2026'))+CRED('Зурмал: ОУВС-гийн 2026 оны тоо · өнөөгийн улсуудын нийлбэр, ойролцоогоор')},
{k:'c3b1',c:t=>TYPE9(t,[[.1,'Нэг хүнд ногдох нь','≈15\u2004000 $','дэлхийн дундажтай л ойролцоо'],[W('c3b1','том')-.12,'Том байх нь',['Баян гэсэн','үг биш'],' ']])},
// ===== 4 Нийслэл хаана байх вэ? =====
{k:'c4b0',l:t=>PHOTO9('kharkhorin.jpg',t,{at:'50% 62%'}),c:t=>HEAD9(t,[[.2,'Эзэнт гүрний нийслэл байсан','Хархорум'],[W('c4b0','өнөөдөр')-.15,'Өнөөдөр',['≈15\u2004000','хүн']]])+CRED(CRX.kh)},
{k:'c4b1',l:t=>PHOTO9('beijing.jpg',t,{at:'50% 42%',z0:1.2,po:'0% 46%'}),c:t=>HEAD9(t,[[.2,'Хубилай хааны нийслэл','Бээжин'],[W('c4b1','хорин')-.15,'Өнөөдөр',['≈22 сая','хүн']],[W('c4b1','анх')-.15,'Тэр үеэс л',['Бүх Хятадын','нийслэл']]])+CRED(CRX.bj)},
{k:'c4b2',g:{x:1380,y:520,w:1560,k:1},c:t=>HEAD9(t,[[.15,'Улс нь тийм өргөн',['7 цагийн','зөрүү']]],{w:760})
  +OBJ9(t,G=>{clk(G,'ck',{x:1150,y:496,s:.6},23,0,tick(t)+41);clk(G,'ck2',{x:1610,y:496,s:.6},6,0,tick(t)+12);},{at:.05})
  +ctag('Баруун зах · шөнийн 23:00',1150,706,t,W('c4b2','баруун')-.1)+ctag('Зүүн зах · өглөөний 06:00',1610,706,t,W('c4b2','зүүн')-.1)},
// ===== 5 Монголчууд цөөнх =====
{k:'c5b0',g:G9.data,pop:[.5,W('c5b0','хоёр')],c:t=>{const h=W('c5b0','хоёр')-.1,HOT=92,dots=Array.from({length:200},(_,i)=>{const c=i%25,r=Math.floor(i/25),a=t-.6-(c+r*1.6)*.022,hot=i===HOT&&t>h;return `<circle cx="${82+c*63.8}" cy="${66+r*42.6}" r="${f1((hot?15+5*bump(t,h+.05,.4):13)*eo(a/.35))}" fill="${hot?ORG:'#FFE2D2'}" opacity="${hot?1:t>h?.5:.82}"/>`;}).join('');
  return head(t,[[.1,'Хамгийн сонин нь','Монголчууд өөрсдөө цөөнх'],[W('c5b0','дэлхийн')-.15,'Дэлхийн ≈10 сая монгол хүн','200 иргэн тутмын 1']])
  +card(t,.5,112,440,1696,430,`<svg class="a" style="left:0;top:0" width="1696" height="430">${dots}</svg>`,{bg:'#2B161D',c:'#FFE2D2'})+CRED(SUMNOTE);}},
{k:'c5b1',g:G9.card,c:t=>HEAD9(t,[[.15,'Тэр үед ч ялгаагүй',['≈1 сая','монгол']],[W('c5b1','зуу')-.15,'Захирч байсан хүн ам',['100 гаруй','сая']]],{w:800})+PCARD9('pursuit.jpg',...PL,t,{at:.1,pos:'50% 46%'})+CRED(CRX.pu)},
// ===== 6 Яагаад тэссэнгүй вэ? =====
{k:'c6b0',g:G9.card,pop:[.1,W('c6b0','мянга')+.25],c:t=>{const s=W('c6b0','мянга')-.15,k=eio((t-s-.12)/.8),P=(nm,lo,la,i,o)=>pin(nm,lo,la,t,s+.5+i*.14,o);
  return HEAD9(t,[[.15,'Тийм ч учраас',['Удаан','тэссэнгүй']],[s,'1260-аад оноос',['Дөрвөн','улс']]],{w:760})+mapCard(t,MIMG(iEmp(),1-k)+MIMG(iKhan(),k))
  +P('Алтан Орд',58,52.5,0)+P('Ил Хаант улс',52.5,32.8,1,{dx:-8,dy:22})+P('Цагаадайн улс',73.5,41.5,2,{dx:16,dy:-8})+P('Юань улс',106,36,3)+CRED(MAPNOTE);}},
{k:'c6b1',l:t=>PHOTO9('herder.jpg',t,{at:'50% 58%'}),c:t=>HEAD9(t,[[.2,'Хамгийн хурдан элч ч',['Хэдэн долоо','хоног']]])+tag('нэг захаас нөгөөд',116,690,t,W('c6b1','нэг')-.1)+CRED(CRX.hd)},
{k:'c6b2',c:t=>TYPE9(t,[[.1,'Олон зуун хэл · олон шашин','2 тэрбум хүн',' '],[W('c6b2','нэг')-.12,'Нэг төвөөс удирдах нь',['Өнөөдөр ч','бараг боломжгүй'],' ']])},
// ===== 7 Жинхэнэ өв =====
{k:'c7b0',c:t=>TYPE9(t,[[.1,'Эзэнт гүрний жинхэнэ өв нь',['Газар нутаг','биш'],' ']])},
BT('c7b0','худалдаачид',r=>({g:G9.card,c:t=>HEAD9(t,[[.15,'Худалдаачид, элч нар',['Номхон далайгаас','Хар тэнгис хүртэл']],[r('харьцангуй')-.15,'Харьцангуй',['Аюулгүй','зорчдог болсон']]],{w:800})+PCARD9('caravan.jpg',...PL,t,{at:.1,pos:'50% 40%'})+CRED(CRX.cv)})),
BT('c7b0','марко',r=>({g:G9.card,c:t=>HEAD9(t,[[.15,'Марко Поло ч энэ замаар',['Хубилай хааны','ордонд']]],{w:800})+PCARD9('polo-khubilai.jpg',...PL,t,{at:.1,pos:'50% 50%'})+CRED(CRX.po)})),
{k:'c7b1',g:{x:1400,y:540,w:1300,k:1},c:t=>HEAD9(t,[[.15,'Гэрэгэ буюу пайз',['Замын','үнэмлэх']],[W('c7b1','өртөө')-.15,'Өртөө бүрээс',['Морь,','хоол']]],{w:800})
  +IN9(t,.1,`<img src="${PIC('gerege.webp')}" class="a" style="left:1292px;top:128px;height:740px;transform:rotate(-6deg);filter:drop-shadow(24px 32px 34px rgba(6,2,4,.6)) drop-shadow(7px 10px 10px rgba(6,2,4,.42))">`,{dy:40,d:.8})+CRED(CRX.gg)},
// ===== 8 Монголчууд үлдсэн =====
{k:'c8b0',l:t=>PHOTO9('square.jpg',t,{at:'50% 66%'}),c:t=>HEAD9(t,[[.2,'Эзэнт гүрэн алга болсон ч',['Монголчууд','үлдсэн']],[W('c8b0','найман')-.15,'800 жилийн дараа ч',['Өөрийн','улстай']],[W('c8b0','дэлхийн')-.15,'Нутгийн хэмжээгээр',['Дэлхийд','18-д']]])+CRED(CRX.sq)},
{k:'c8b1',c:t=>TYPE9(t,[[.1,'Таны бодлоор',['Ийм аварга улсад','амьдрах уу?'],'Сэтгэгдэлд бичээрэй']])},
END9('c8b1')];};
