// A003 «Хөвсгөл» cover in the v8 look. Reindeer: Bernard Gagnon, CC0 (Wikimedia Commons), cut out only.
window.ART=()=>{const K=(src,a,cx,yb,w)=>`<div class="a" style="left:${f1(cx-w*.46)}px;top:${f1(yb-36)}px;width:${f1(w*.92)}px;height:66px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,4,8,.62),rgba(20,4,8,0))"></div><div class="a" style="left:${f1(cx-w/2)}px;top:${f1(yb-w*a)}px;width:${w}px;height:${f1(w*a)}px;background:url('${PIC(src)}') center/100% 100% no-repeat;filter:drop-shadow(0 30px 32px rgba(20,4,8,.55))"></div>`,
 L=[['Та',250],['Хөвсгөлийг',200],['хэр сайн',200],['мэдэх вэ?',200]],X=70;
 return {light:blob(1420,600,1500,1300,'#F9572F',.95)+RAY(1500,300,1200,18,-22,.5),
  html:K('thumb-reindeer.webp',.7270,1385,1010,1040)
   +L.map(([s,m],i)=>{const w=[260,900,790,860][i],fs=FITW(s,w,m);return BIG(s,X+w/2,[95,335,528,720][i],fs);}).join('')
   +TG('Цэнгэг усны ≈ 70% энд',440,985,52,'o',9,0,{st0:1,r:-2})+CRED('Bernard Gagnon · CC0')};};
