// L003 Допамин — баримт карт (FB + IG carousel, 12/16 09:00).  Render: node engine/cards.js episodes/L003-dopamin
// Баримт бүр L003-ын script.md-д хэлэгдсэн, шалгагдсан зүйл.
const tile=(x,e,lbl,col,ch)=>C.card(x,524,430,330,`<div style="position:absolute;left:130px;top:40px;width:170px;height:170px;font-size:170px;line-height:1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45))">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:246px;text-align:center;font-size:36px;line-height:1;color:${col}">${lbl}</div>`+C.badge(336,20,col,ch,72),40,col==GREEN?`box-shadow:0 0 60px ${GREEN}44,inset 0 0 0 2px ${GREEN}`:'');
const CARDS={label:'Допамин',slides:[
{mood:'#FF2A1A',moodOp:.2,html:()=>
  C.title(250,[['Допамины тухай','lt',64],['4 баримт','bd',168,GOLD]])
  +C.emo(330,548,420,'🧠','rgba(255,90,60,.32)')
  +C.chip(84,1092,'Өнөө орой 19:00 · бүтэн бичлэг YouTube-д',RED,34)},
{mood:'#FFB02E',html:()=>
  C.meta(84,240,'Баримт 01')
  +C.title(286,[['«Аз жаргалын даавар» гэдэг нь','lt',50],['Буруу ойлголт','bd',104,RED]])
  +tile(84,'😊','Аз жаргал',RED,'✗')+tile(566,'🎯','Хүсэл тэмүүлэл',GREEN,'✓')
  +C.card(84,894,912,290,C.p(44,42,824,'Допамин чамайг баярлуулдаггүй. Харин ямар нэг зүйлийн төлөө <b>хөдлөхөд чамайг түлхдэг</b>.',45))},
{mood:'#FFD23F',moodOp:.13,html:()=>
  C.meta(84,240,'Баримт 02')
  +C.title(286,[['Тархи шагналын төлөө биш','lt',50],['Хүлээлтийн төлөө','bd',84,GOLD],['ажилладаг','bd',84]])
  +C.card(84,556,912,300,
     `<div style="position:absolute;left:56px;top:60px;width:180px;height:180px;font-size:180px;line-height:1">🐒</div>
      <div class="bd" style="position:absolute;left:330px;width:210px;top:22px;text-align:center;font-size:27px;line-height:1;color:${GOLD}">допамин ⚡</div>
      <div style="position:absolute;left:360px;top:64px;width:150px;height:150px;font-size:150px;line-height:1;filter:drop-shadow(0 0 34px rgba(255,214,70,.7))">💡</div>
      <div class="bd" style="position:absolute;left:330px;width:210px;top:236px;text-align:center;font-size:30px;line-height:1;color:${GOLD}">Гэрэл асна</div>
      <div style="position:absolute;left:560px;top:96px;font-size:72px;line-height:1;font-weight:300;color:rgba(255,255,255,.7)">→</div>
      <div style="position:absolute;left:680px;top:64px;width:150px;height:150px;font-size:150px;line-height:1;opacity:.9">🧃</div>
      <div class="bd" style="position:absolute;left:650px;width:210px;top:236px;text-align:center;font-size:30px;line-height:1;color:rgba(255,255,255,.75)">Шүүс ирнэ</div>`)
  +C.card(84,890,912,300,C.p(44,40,824,'Сармагчин дүрмийг ойлгосны дараа допамин шүүсэн дээр биш, <b>гэрэл асах мөчид</b> ялгардаг болжээ.',43)+C.meta(44,246,'Schultz нар · 1997',19))},
{mood:'#8B2CFF',html:()=>{
  const B=[[0,.07],[25,.58],[50,1],[75,.58],[100,.07]];
  return C.meta(84,240,'Баримт 03')
  +C.title(286,[['Магадгүйн хүч','lt',50],['50 / 50','bd',150,GOLD]])
  +C.card(84,524,912,330,C.meta(40,26,'Шагнал гарах магадлал → допамины идэвх (бүдүүвч)',19)
     +B.map(([p,v],i)=>{const x=76+i*160,h=Math.round(190*v),on=p==50;
        return `<div style="position:absolute;left:${x}px;top:${268-h}px;width:120px;height:${h}px;border-radius:16px 16px 6px 6px;background:${on?'linear-gradient(180deg,#FFE680,#FF9A00)':'linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.2))'};${on?'box-shadow:0 0 44px rgba(255,190,40,.7)':''}"></div>
        <div class="bd" style="position:absolute;left:${x-20}px;width:160px;top:280px;text-align:center;font-size:30px;line-height:1;color:${on?GOLD:'rgba(255,255,255,.75)'}">${p}%</div>`}).join(''))
  +C.card(84,884,912,316,C.p(44,36,824,'Шагнал гарах магадлал <b>тал тал</b> байхад допамины эсүүд хамгийн удаан идэвхжиж байжээ. Казино, нийгмийн сүлжээ яг энэ зарчмаар ажилладаг 🎰',41)+C.meta(44,268,'Fiorillo нар · 2003',19))}},
{mood:'#2F8CFF',html:()=>
  C.meta(84,240,'Баримт 04')
  +C.title(286,[['«Допамин детокс»','lt',50],['Боломжгүй','bd',128,RED]])
  +C.emo(390,528,300,'🔕','rgba(80,160,255,.3)')
  +C.card(84,884,912,316,C.p(44,40,824,'Допаминыг тархинаас гаргах боломжгүй, бас хэрэггүй. Харин <b>хямд өдөөлтөө цөөлж</b> болно: утасныхаа хэрэггүй мэдэгдлийг унтраа.',43))},
{mood:'#FF2A1A',moodOp:.14,html:()=>C.end({kicker:'Бүтэн бичлэг · өнөө орой 19:00',title:'Допамин чамайг хэрхэн удирддаг вэ?',sub:'YouTube · МонголМааг',src:'Эх сурвалж: Berridge & Robinson (1998) · Schultz нар (1997) · Fiorillo нар (2003)'})},
]};
