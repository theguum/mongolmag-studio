// L036 cover in the v8 look. Great Pyramid of Giza: Maurizio Ceol (CC BY 3.0), only cut out.
window.ART=()=>({light:blob(1450,500,1500,1300,'#F9572F',.95)+RAY(1450,200,1200,18,-22,.5),
 html:THING('pyr.webp',1330,175,1420,.639,{sh:.6,fx:'brightness(1.1) saturate(1.2) '})
  +'<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,rgba(26,12,18,1) 33%,rgba(26,12,18,.6) 43%,rgba(26,12,18,0) 60%)"></div>'
  +[['Пирамидыг',170,860,250],['яаж',345,520,270],['барьсан бэ?',600,860,250]].map(([s,y,w,m])=>BIG(s,70+w/2,y,FITW(s,w,m))).join('')
  +TG('2 минутад 1 чулуу',360,900,58,'o',9,0,{st0:1,r:-2})+'<div class="a n" style="left:74px;bottom:20px;font-size:21px;color:rgba(255,226,210,.8)">Зураг: Маурицио Чеол · CC BY 3.0 · Wikimedia Commons</div>'});
