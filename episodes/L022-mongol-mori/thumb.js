// L022 «Монгол морь» cover in the v8 look. Rider: Marcin Konsek, CC BY-SA 4.0 (Wikimedia Commons), cut out only.
window.ART=()=>{const A=.8841,w=LONG?940:1010,h=w*A,cx=LONG?1390:560,yb=LONG?1030:1560,
 rider=`<div class="a" style="left:${f1(cx-w/2)}px;top:${f1(yb-h)}px;width:${w}px;height:${f1(h)}px;background:url('${PIC('rider.webp')}') center/100% 100% no-repeat;filter:drop-shadow(0 34px 34px rgba(20,4,8,.55))"></div>`,
 floor=`<div class="a" style="left:${f1(cx-w*.42)}px;top:${f1(yb-46)}px;width:${f1(w*.84)}px;height:74px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,4,8,.62),rgba(20,4,8,0))"></div>`;
 if(LONG)return {light:blob(1340,640,1700,1300,'#F9572F',.95)+RAY(1540,300,1200,18,-22,.5),
  html:BIG('Монгол',560,170,FITW('Монгол',980,330))+BIG('морь',470,462,FITW('морь',670,300))+floor+rider
   +TG('Ердөө 128 см',330,870,66,'o',9,0,{st0:1,r:-4})+TG('Дэлхийг эзэлсэн',520,985,56,'d',9,0,{st0:1,r:2})+CRED('Marcin Konsek · CC BY-SA 4.0')};
 return {light:blob(540,1200,1500,1200,'#F9572F',.95)+RAY(860,520,1300,18,-26,.5),
  html:BIG('Монгол',540,420,FITW('Монгол',980,330))+BIG('морь',540,660,330)+floor+rider+TG('Ердөө 128 см',300,1690,64,'o',9,0,{st0:1,r:-4})+TG('Дэлхийг эзэлсэн',730,1790,56,'d',9,0,{st0:1,r:2})+CRED('Marcin Konsek · CC BY-SA 4.0')};};
