// L045 Цаг хугацаа үнэхээр байдаг уу? («эх загвар» v9, 16:9): 10 real photos (5 over the whole stage, 5 as cards), 6 frames of words, 4 data frames, 4 frames with a real-looking object (wall clocks, a sundial)
window.STING='c0b3';window.BTNEXT=1;window.GLN=32;   // 32 light samples: the soft shadows have no steps
window.EPGL=()=>{GL.obj('ck',T=>CLOCK9(T));GL.obj('ck2',T=>CLOCK9(T));GL.obj('sd',T=>SUNDIAL9(T));};
window.EP=()=>{
const PD='нийтийн өмч',CRX={st:'Sergio Tittarini · CC BY 2.0',to:'Orgio89 · CC0',at:'NIST · '+PD,nw:'Godfrey Kneller, 1689 · '+PD,ei:'Lucien Chavan, 1904 · '+PD,gp:'NASA · '+PD,is:'NASA · '+PD,su:'NASA/SDO · '+PD,an:'Adam Evans · CC BY 2.0',eg:'UnknownNet Photography · CC BY-SA 2.0'};
// a quartz second hand: jumps, then rests (p = seconds between two jumps); a clock that rests is drawn once and held
const tick=(t,p=1)=>Math.floor(t/p);
const clk=(G,n,o,s)=>G.put(n,{ord:'XYZ',rx:3,ry:-9,...o}).userData.set(10,9,36+s);
const note=(s,t,at)=>IN9(t,at,`<div class="a n" style="right:64px;top:902px;font-size:20px;font-weight:500;color:rgba(255,236,226,.55)">${s}</div>`,{dy:0});
const tag=(s,x,y,t,at,fs=30)=>IN9(t,at,TAG9(s,x,y,fs),{dy:18});
const card=(t,at,x,y,w,h,inner,o)=>IN9(t,at,CARD9(x,y,w,h,inner,o));
const PT=[1150,190,590,710];   // the frame of a portrait card
return [
// ===== 0 Эхлэл =====
{k:'c0b0',nocap:true,g:{x:1290,y:540,w:1500,k:1},c:t=>HEAD9(t+2,[[0,'Физикийн баримт',['Толгой хөлөөсөө','хурдан хөгширдөг']],[W('c0b0','энэ')+1.9,'Онигоо биш · хэмжсэн баримт',['Толгой хөлөөсөө','хурдан хөгширдөг']]],{w:880})
  +GLS(G=>{clk(G,'ck',{x:1290,y:330,s:.56},tick(t,.8)+7);clk(G,'ck2',{x:1290,y:756,s:.56},tick(t,1));})+TAG9('Толгойн өндөрт',1478,301)+TAG9('Хөлийн түвшинд',1478,727)+note('Зөрүүг томруулж үзүүлэв',t+2,0)},
{k:'c0b1',c:t=>TYPE9(t,[[.12,'Тэгвэл',['Цаг хугацаа','гэж юу вэ?'],' '],[W('c0b1','үнэхээр')-.1,'Тэгвэл',['Цаг хугацаа','гэж юу вэ?'],'Үнэхээр байдаг юм уу?']])},
LIKE9('c0b2'),
STING9('c0b3'),
// ===== 1 Анхны цаг бол тэнгэр =====
{k:'c1b0',l:t=>PHOTO9('../episodes/L020-mongol-ger/img/thumb-night-ger.jpg',t,{at:'50% 46%'}),c:t=>HEAD9(t,[[.3,'Хүний анхны цаг','Тэнгэр']],{fs:216})+CRED(CRX.st)},
{k:'c1b1',l:t=>PHOTO9('toono.jpg',t,{z0:1.3,zs:.008,po:'0% 58%'}),c:t=>HEAD9(t,[[.3,'Монгол гэр',['Нарны','цаг']],[W('c1b1','тооноор')-.1,'Тооноор туссан гэрлээр',['Нарны','цаг']]],{fs:216})+CRED(CRX.to)},
{k:'c1b2',g:{x:1330,y:560,w:1600,k:1},c:(t,d)=>HEAD9(t,[[.2,'Цаг гэдэг ердөө л',['Дэлхийн','эргэлт']]])+OBJ9(t,G=>{G.light({az:lerp(-80,-50,clamp(Math.floor(t*15)/15/d)),el:22,ks:.92,env:.36,sky:.7});G.put('sd',{x:1350,y:590,s:1.12,rx:56,ry:-20,fl:true});},{at:.05})},
// ===== 2 Секунд гэж юу вэ? =====
{k:'c2b0',c:t=>TYPE9(t,[[.1,'Өнөөдөр секундийг','Атомаас авдаг',' '],[W('c2b0','цезийн')-.1,'Нэг секунд гэдэг нь','9\u2004192\u2004631\u2004770','цезийн атом ийм олон удаа хэлбэлзэх хугацаа']])},
{k:'c2b1',g:G9.card,c:t=>HEAD9(t,[[.15,'Атомын цаг',['300 сая жилд','1 секунд']]],{w:800})+PCARD9('atom-clock.jpg',1000,251,808,578,t,{at:.1,pos:'50% 40%'})+CRED(CRX.at)},
{k:'c2b2',c:t=>TYPE9(t,[[.1,'Бид цагийг','Маш нарийн хэмждэг'],[W('c2b2','яг')-.15,'Гэхдээ',['Юуг хэмжээд','байна вэ?']]])},
// ===== 3 Хүн бүрийн цаг өөр =====
{k:'c3b0',g:G9.card,c:t=>HEAD9(t,[[.15,'Исаак Ньютон · 1687',['Цаг нэгэн жигд','урсдаг']]],{w:900})+PCARD9('newton.jpg',...PT,t,{at:.1,pos:'50% 22%'})+CRED(CRX.nw)},
{k:'c3b1',g:G9.card,c:t=>HEAD9(t,[[.15,'Альберт Эйнштейн','1905'],[W('c3b1','хурдан')-.15,'Хурдан хөдлөх тусам',['Цаг','удааширна']],[W('c3b1','хожим')-.1,'Таталцал их байх тусам',['Цаг','удааширна']]],{w:900,fs:200})+PCARD9('einstein.jpg',...PT,t,{at:.1,pos:'50% 18%'})+CRED(CRX.ei)},
{k:'c3b2',g:G9.data,pop:[W('c3b2','атомын'),W('c3b2','атомын')+.15,W('c3b2','яг')],c:t=>{const a=W('c3b2','атомын')-.1,z=W('c3b2','зөрсөн')-.2,q=eo((t-z)/1.1),th=W('c3b2','яг')-.1,v=(n,sg)=>(q>0?sg:'')+Math.round(n*q),val=(a,w)=>`<div style="display:flex;align-items:center;gap:22px;font-variant-numeric:tabular-nums"><span style="font-size:84px;font-weight:800;letter-spacing:-.05em;line-height:1">${a} нс</span><span style="font-size:34px;font-weight:700;letter-spacing:-.02em;padding:9px 18px 11px;border-radius:18px;background:rgba(34,18,26,.08);opacity:${f3(clamp((q-.6)/.3))}">${w}</span></div>`;
  return HEAD9(t,[[.1,'1971 он · Хафеле, Китинг нарын туршилт','Цагийг онгоцоор тойруулав']],{fs:112,cy:281,w:1696})
  +card(t,a,112,440,820,236,`<div style="padding:46px 56px">${LBL9('Зүүн тийш ниссэн цаг')}${val(v(59,'−'),'хоцорсон')}</div>`)+card(t,a+.15,988,440,820,236,`<div style="padding:46px 56px">${LBL9('Баруун тийш ниссэн цаг')}${val(v(273,'+'),'түрүүлсэн')}</div>`)
  +card(t,th,112,724,1696,150,`<div style="padding:0 56px;height:150px;display:flex;align-items:center;justify-content:space-between;font-size:36px;font-weight:600;letter-spacing:-.02em"><span style="opacity:.75">Онолын тооцоо: −40 ба +275 нс</span><span style="display:flex;align-items:center;gap:20px;font-size:52px;font-weight:800;letter-spacing:-.04em;color:#fff"><i style="width:26px;height:26px;border-radius:13px;background:${ORG}"></i>Онолтой таарсан</span></div>`,{bg:'#2B161D',c:'#FFE2D2',r:36});}},
// ===== 4 Таны утас үүнийг мэднэ =====
{k:'c4b0',l:t=>PHOTO9('gps.jpg',t,{at:'50% 22%'}),c:t=>HEAD9(t,[[.2,'Энэ бол онол төдий биш',['Таны утас']],[W('c4b0','хиймэл')-.15,'Хиймэл дагуулын дохиогоор',['Байршлаа','олдог']]])+CRED(CRX.gp)},
{k:'c4b1',g:G9.data,pop:[.5,1.2,W('c4b1','үүнийг')],c:t=>{const a=W('c4b1','38')-.1,q=eo((t-a)/1.4),z=W('c4b1','үүнийг')-.1,w=eio((t-z-.5)/2.6);
  return HEAD9(t,[[.1,'Тэнд цаг өдөр бүр','GPS-ийн цаг түрүүлдэг']],{fs:112,cy:281,w:1696})
  +card(t,.5,112,440,820,236,`<div style="padding:46px 56px">${LBL9('Газар дээрх цаг')}${NUM9('12:00:00.000','000',0)}</div>`)+card(t,1.2,988,440,820,236,`<div style="padding:46px 56px">${LBL9('Хиймэл дагуул дээрх цаг')}${NUM9('12:00:00.000',String(Math.round(38*q)).padStart(3,'0'),q>.02)}</div>`)
  +card(t,z,112,724,1696,150,`<div style="padding:0 56px;height:150px;display:flex;align-items:center;gap:36px;font-size:36px;font-weight:600;letter-spacing:-.02em"><span style="opacity:.75">Засахгүй бол</span><div style="flex:1;height:26px;border-radius:13px;background:rgba(255,240,232,.12)"><div style="width:${f1(72*w)}%;min-width:26px;height:26px;border-radius:13px;background:${ORG}"></div></div><span style="font-size:52px;font-weight:800;letter-spacing:-.04em;color:#fff">өдөрт ≈10 км зөрнө</span></div>`,{bg:'#2B161D',c:'#FFE2D2',r:36});}},
{k:'c4b2',g:G9.card,c:t=>HEAD9(t,[[.15,'Сансрын станцад 1 жил болбол',['0,01 секундээр','залуу']]],{w:800})+PCARD9('iss.jpg',1000,251,808,578,t,{at:.1,pos:'50% 50%'})+CRED(CRX.is)},
{k:'c4b3',g:{x:1370,y:560,w:1500,k:1},c:t=>{const r=W('c4b3','өргөхөд')-.25,q=eio((t-r)/1.1),y2=lerp(700,410,q),m=W('c4b3','33')-.15;
  return HEAD9(t,[[.15,'Эхэнд хэлсэн баримт','2010 он'],[m,'Цагийг ердөө','33 см']],{fs:216})+tag('өргөхөд л хурдан явсан',116,640,t,W('c4b3','хурдан')-.1)
  +OBJ9(t,G=>{clk(G,'ck',{x:1180,y:700,s:.5},tick(t,1));clk(G,'ck2',{x:1560,y:y2,s:.5},tick(t,q>.99?.8:1)+3);},{at:.05})
  +(q>.02?SVG(`<g stroke="#FFE2D2" stroke-width="3" stroke-linecap="round" opacity="${f3(clamp(q*3))}"><path d="M1332 700H1408M1332 ${f1(y2)}H1408M1370 700V${f1(y2)}" stroke-dasharray="1 9"/></g>`)+(q>.6?tag('33 см',1394,566,t,r+.75,34):''):'')+note('Зөрүүг томруулж үзүүлэв',t,r+1.2);}},
// ===== 5 Нийтийн «одоо» гэж байхгүй =====
{k:'c5b0',l:t=>`<div class="a" style="inset:0;background:#000"></div><img src="${PIC('sun.jpg')}" class="a" style="left:890px;top:-60px;width:1257px;height:1200px;transform:scale(${f3(1+.006*t)})">`+SHADE9('l',.9),c:t=>HEAD9(t,[[.15,'Орчлонд нэг нийтийн',['«Одоо»','байхгүй']],[W('c5b0','таны')-.15,'Таны харж буй нар',['8 минутын','өмнөх']]])+CRED(CRX.su)},
{k:'c5b1',l:t=>PHOTO9('andromeda.jpg',t,{at:'50% 45%',po:'56% 45%'}),c:t=>HEAD9(t,[[.15,'Шөнийн тэнгэр',['Өнгөрсний','зураг']],[W('c5b1','андромедын')-.15,'Андромедын гэрэл',['2 сая гаруй','жил аялсан']]])+CRED(CRX.an)},
// ===== 6 Яагаад ганц тийш урсдаг вэ? =====
{k:'c6b0',g:G9.card,c:t=>HEAD9(t,[[.15,'Хагарсан өндөг',['Буцаж бүтэн','болдоггүй']],[W('c6b0','гэтэл')-.15,'Гэтэл физикийн хуульд',['Урагш, хойш','ялгаагүй']]],{w:800})+PCARD9('egg.jpg',1000,251,808,578,t,{at:.1,pos:'50% 55%'})+CRED(CRX.eg)},
{k:'c6b1',g:G9.data,c:t=>{const s=W('c6b1','тэр')-.2,q=eio((t-s)/4.6),ar=W('c6b1','цаг')-.2,N=84,X0=112,Y0=440,CW=1696,CH=430;
  const dots=Array.from({length:N},(_,i)=>{const c=i%12,r=Math.floor(i/12),x0=110+c*42,y0=62+r*42,x1=80+rnd(i,1)*(CW-160),y1=62+rnd(i,2)*(CH-196),k=eio(clamp(q*1.25-rnd(i,3)*.25));return `<circle cx="${f1(lerp(x0,x1,k))}" cy="${f1(lerp(y0,y1,k))}" r="13" fill="${i%7===3?ORG:'#FFE2D2'}" opacity="${i%7===3?1:.82}"/>`;}).join('');
  return HEAD9(t,[[.1,'Ялгааг гаргадаг ганц зүйл','Эмх замбараагүй байдал']],{fs:112,cy:281,w:1696})
  +card(t,.5,X0,Y0,CW,CH,`<svg class="a" style="left:0;top:0" width="${CW}" height="${CH}">${dots}</svg><div class="a n" style="left:56px;top:${CH-78}px;font-size:32px;font-weight:600;letter-spacing:-.02em;opacity:${f3(.7*(1-q))}">Эмх цэгцтэй</div><div class="a n" style="right:56px;top:${CH-78}px;font-size:32px;font-weight:600;letter-spacing:-.02em;opacity:${f3(.7*q)}">Замбараагүй</div>`
   +(t>ar?`<div class="a" style="left:330px;right:330px;top:${CH-62}px;height:4px;border-radius:2px;background:rgba(255,226,210,.3)"><div style="width:${f1(100*eo((t-ar)/1.6))}%;height:4px;border-radius:2px;background:${ORG}"></div></div><div class="a" style="left:0;right:0;top:${CH-112}px;text-align:center;font-size:30px;font-weight:600;letter-spacing:-.02em;color:#fff;opacity:${f3(clamp((t-ar)/.4))}">Цаг хугацааны урсгал →</div>`:''),{bg:'#2B161D',c:'#FFE2D2'});}},
// ===== 7 Тэгээд байдаг юм уу? =====
{k:'c7b0',c:t=>TYPE9(t,[[.1,'1967 он','Орчлонгийн тэгшитгэл',' '],[W('c7b0','тэгшитгэл')-.15,'Уилер–ДеВиттийн тэгшитгэл · 1967','HΨ = 0',' '],[W('c7b0','түүнд')-.1,'Уилер–ДеВиттийн тэгшитгэл · 1967','HΨ = 0','Үүнд цаг хугацаа огт байхгүй']])},
{k:'c7b1',g:G9.data,pop:[.6,W('c7b1','зарим',1)],c:t=>{const b=W('c7b1','зарим',1)-.15,in1=(a,bt,c)=>`<div style="padding:50px 56px">${LBL9(a)}<div style="font-size:66px;font-weight:800;letter-spacing:-.045em;line-height:1.05">${bt}</div></div><div class="a n" style="left:56px;bottom:44px;font-size:30px;font-weight:600;letter-spacing:-.02em;opacity:.6">${c}</div>`;
  return HEAD9(t,[[.1,'Физикчид хоёр хуваагддаг','Хоёр үзэл']],{fs:112,cy:281,w:1696})
  +card(t,.6,112,440,820,360,in1('Нэг тал','Температур шиг<br>төрдөг үзэгдэл','К. Ровелли нар'))+card(t,b,988,440,820,360,in1('Нөгөө тал','Орчлонгийн хамгийн<br>бодит зүйл','Л. Смолин нар'),{bg:'#2B161D',c:'#FFE2D2'});}},
{k:'c7b2',c:t=>TYPE9(t,[[.1,'Үнэнийг хэлэхэд','Хариулт алга','одоогоор']])},
// ===== 8 Нэг зүйл тодорхой =====
{k:'c8b0',g:{x:1340,y:500,w:1500,k:1},c:t=>HEAD9(t,[[.15,'Нэг зүйл тодорхой',['Секунд','буцахгүй']],[W('c8b0','тиймээс')-.15,'Тиймээс цагаа',['Хайртай','зүйлдээ']]])+OBJ9(t,G=>clk(G,'ck',{x:1400,y:524,s:1.17},tick(t,1)),{at:.05})},
{k:'c8b1',c:t=>TYPE9(t,[[.1,'Таны бодлоор',['Цаг хугацаа','гэж юу вэ?'],'Сэтгэгдэлд бичээрэй']])},
END9('c8b1')];};
