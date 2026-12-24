// L003 cover in the v8 look: brain and a phone (12/25: new covers for every published video)
window.EPGL=()=>{GL.obj('a',T=>BRAIN3(T));GL.obj('b',T=>PHONE3(T,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#FFF1E6');g.addColorStop(1,'#FFC9A8');x.fillStyle=g;x.fillRect(0,0,w,h);x.textBaseline='middle';['24 лайк','3 мессеж','Шинэ видео','+1 дагагч'].forEach((s,i)=>{const y=h*(.2+i*.185);x.fillStyle=i%2?'#FFFFFF':'#F4512C';x.beginPath();x.roundRect(w*.08,y-h*.06,w*.84,h*.13,w*.07);x.fill();x.fillStyle=i%2?'#3A1518':'#fff';x.font=`800 ${w*.105}px Inter,Arial`;x.textAlign='left';x.fillText(s,w*.15,y+h*.006);});}));};
window.ART=()=>({light:blob(1420,620,1600,1300,'#F9572F',.95)+RAY(1520,300,1200,18,-22,.5),
 html:GLS(G=>{G.put('b',{ord:'XYZ',x:1640,y:560,s:1.12,rx:6,ry:-26,rz:8});})+GLS(G=>{G.put('a',{ord:'XYZ',x:1310,y:600,s:.98,rx:8,ry:-32});})
  +[["Допамин", 190, 1000, 290], ["чамайг", 465, 680, 250], ["удирддаг", 690, 860, 240]].map(([s,y,w,m])=>BIG(s,70+w/2,y,FITW(s,w,m))).join('')
  +TG('Утсаа өдөрт ≈200 удаа',1420,960,52,'o',9,0,{st0:1,r:-2})});
