// A004 «Өмнөговь» cover in the v8 look. Bactrian camel: Rob Oo, CC BY 2.0 (Wikimedia Commons), cut out only; the nest is our own 3D model.
window.EPGL=()=>{GL.obj('nest',T=>NEST3(T));};
window.ART=()=>{const L=[['Та',250],['Өмнөговийг',200],['хэр сайн',200],['мэдэх вэ?',200]],X=70;
 return {light:blob(1420,600,1500,1300,'#F9572F',.95)+RAY(1500,300,1200,18,-22,.5),
  html:`<div class="a" style="left:1210px;top:890px;width:640px;height:70px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,4,8,.62),rgba(20,4,8,0))"></div><div class="a" style="left:1100px;top:120px;width:810px;height:811px;background:url('${PIC('camel.webp')}') center/100% 100% no-repeat;filter:drop-shadow(0 30px 32px rgba(20,4,8,.55))"></div>`
   +GLS(G=>{G.put('nest',{ord:'XYZ',x:1250,y:905,s:.56,rx:34,ry:20}).userData.set(1,.15);},'filter:drop-shadow(0 40px 40px rgba(20,4,8,.5));')
   +L.map(([s,m],i)=>{const w=[260,1010,790,860][i],fs=FITW(s,w,m);return BIG(s,X+w/2,[150,350,545,740][i],fs);}).join('')
   +TG('Үлэг гүрвэлийн анхны өндөг',470,1000,52,'o',9,0,{st0:1,r:-2})+CRED('Rob Oo · CC BY 2.0')};};
