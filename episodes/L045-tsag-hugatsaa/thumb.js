// L045 cover in the master look («эх загвар»): one wall clock in real light, the question in big words, the measured fact as the tag
window.ART=()=>{const L=['Цаг хугацаа','байдаг уу?'],fs=Math.min(...L.map(s=>FITW(s,950,214)));
 return {light:BG9({x:1440,y:540,w:1650}),html:SL('Физикчид одоо ч маргадаг',112,268,48)+L.map((s,n)=>BL(s,104,336+n*fs*1.02,fs)).join('')
  +`<div class="a n" style="left:112px;top:${Math.round(336+2*fs*1.02+44)}px;height:96px;padding:0 40px;border-radius:48px;background:${ORG};color:#fff;display:flex;align-items:center;font-size:48px;font-weight:700;letter-spacing:-.03em;${SHD}">Толгой хөлөөсөө хурдан хөгширдөг</div>`
  +GLS(G=>{G.put('ck',{ord:'XYZ',x:1476,y:556,s:1.27,rx:3,ry:-9}).userData.set(10,9,36);})};};
