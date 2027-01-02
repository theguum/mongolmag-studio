// L046 cover in the master look («эх загвар»): the desk globe with the empire in orange, the opening words in big letters, the main fact as the tag
window.ART=()=>{const L=['Монголын','эзэнт гүрэн'],fs=Math.min(...L.map(s=>FITW(s,900,214)));
 return {light:BG9({x:1470,y:540,w:1650}),html:SL('Хэрэв өнөөдөр байсан бол',112,268,48)+L.map((s,n)=>BL(s,104,336+n*fs*1.02,fs)).join('')
  +`<div class="a n" style="left:112px;top:${Math.round(336+2*fs*1.02+44)}px;height:96px;padding:0 40px;border-radius:48px;background:${ORG};color:#fff;display:flex;align-items:center;font-size:46px;font-weight:700;letter-spacing:-.03em;${SHD}">Дэлхийн 4 хүн тутмын 1 нь иргэн нь</div>`
  +GLS(G=>{G.put('gl',{x:1478,y:508,s:1.26,rx:8,ry:-8,fl:true});})};};
