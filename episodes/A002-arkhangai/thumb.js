// A002 «Архангай» cover in the v8 look. Taikhar rock: Chinneeb, CC BY-SA 3.0; saddled yak: Josep Renalias, CC BY 4.0 (Wikimedia Commons), cut out only.
window.ART=()=>{const K=(src,a,cx,yb,w)=>`<div class="a" style="left:${f1(cx-w*.46)}px;top:${f1(yb-36)}px;width:${f1(w*.92)}px;height:66px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,4,8,.62),rgba(20,4,8,0))"></div><div class="a" style="left:${f1(cx-w/2)}px;top:${f1(yb-w*a)}px;width:${w}px;height:${f1(w*a)}px;background:url('${PIC(src)}') center/100% 100% no-repeat;filter:drop-shadow(0 30px 32px rgba(20,4,8,.55))"></div>`,
 L=[['Та',250],['Архангайг',200],['хэр сайн',200],['мэдэх вэ?',200]],X=70;
 return {light:blob(1420,600,1500,1300,'#F9572F',.95)+RAY(1500,300,1200,18,-22,.5),
  html:K('taikhar.webp',1.0779,1540,960,720)+K('ty.webp',1.7393,1200,1040,420)
   +L.map(([s,m],i)=>{const w=[260,900,790,860][i],fs=FITW(s,w,m);return BIG(s,X+w/2,[150,350,545,740][i],fs);}).join('')
   +TG('Адуу, үхрээр Монголд №1',430,1000,52,'o',9,0,{st0:1,r:-2})+CRED('Chinneeb · CC BY-SA 3.0 · Josep Renalias · CC BY 4.0')};};
