// New Year greeting 2027. Real photo: Amar square, Erdenet, New Year's Eve 31.12.2023 (Enkhgerele, CC0), sky cut away.
window.ART=()=>{const F=!!window.FEED,TY=F?1205:1350,W=1430,H=W*1250/1280,X=540-W/2,Y=F?560:590,R=Array.from({length:120},(_,i)=>{const r=1.6+rnd(i,1)*5.4;return `<circle cx="${f1(rnd(i,2)*1080)}" cy="${f1(rnd(i,4)*1500)}" r="${f1(r)}" fill="#fff" opacity="${f3(.18+.55*rnd(i,6))}" ${r>5?'filter="url(#sb)"':''}/>`;}).join('');
return {light:blob(540,900,1700,1300,'#F9572F',.95)+blob(540,760,900,800,'#FFB07A',.6),
html:BIG('2027',540,F?352:382,FITW('2027',1010,560))
+`<div class="a" style="left:${X}px;top:${Y}px;width:${W}px;height:${f1(H)}px;background:url('${PIC('tree.webp')}') center/100% 100% no-repeat;filter:drop-shadow(0 10px 26px rgba(20,4,8,.55))"></div>`
+`<div class="a" style="left:0;top:${TY-70}px;width:1080px;height:690px;background:linear-gradient(180deg,rgba(26,12,18,0),rgba(40,13,16,.86) 26%,rgba(34,11,15,.97) 48%,#1A0C12)"></div>`
+blob(540,1900,1500,520,'#F9572F',.5)
+SVG('<defs><filter id="sb"><feGaussianBlur stdDeviation="1.6"/></filter></defs>'+R)
+BIG('Шинэ жилийн',540,TY,FITW('Шинэ жилийн',860,170))+BIG('мэнд хүргэе!',540,TY+120,FITW('мэнд хүргэе!',860,170))
+`<div class="a" style="left:0;width:1080px;top:${F?2200:TY+300}px;text-align:center;font-size:27px;font-weight:600;letter-spacing:-.01em;color:#FFE2D2">@mongolmag</div>`};};
