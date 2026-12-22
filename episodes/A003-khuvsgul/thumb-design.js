// A003 thumbnail — Хөвсгөл | 21 аймаг №3. hero: Lake Khövsgöl (Yaan, CC BY-SA 3.0, Wikimedia Commons).
// Series look chosen by the user on 12/22 (A001 option 2): full-bleed photo + «… аймгийг 5 минутад».
(() => { const { COL, LOGO, PILL } = __TH;
const ACC = '#4FA8D8', GOLD = '#F2C14E', SERIES = { name: '21 АЙМАГ', no: 3, acc: ACC };
THUMBS['A003-khuvsgul'] = { planet: false, mood: [ACC, .12, '72% 44%'], html: () => `
  <img class="a" src="../../episodes/A003-khuvsgul/img/lake-blue.jpg" style="left:560px;top:0;width:1360px;height:1080px;object-fit:cover;object-position:40% 60%">
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0a0b0d 0%,#0a0b0d 31%,rgba(10,11,13,.86) 42%,rgba(10,11,13,.35) 58%,rgba(10,11,13,0) 72%)"></div>
  <div class="a" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,rgba(10,11,13,0),rgba(10,11,13,.8))"></div>
  <div class="a" style="right:44px;top:1022px;text-align:right;font-size:23px;font-weight:500;color:rgba(240,240,236,.88);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Хөвсгөл нуур · Зураг: Yaan · CC BY-SA 3.0 · Wikimedia Commons</div>
  ${LOGO}
  ${V.badge(92, 208, 27, SERIES)}
  ${COL(86, 320, [['Хөвсгөл', 122, ACC, 0], ['аймгийг', 112, null, 30], ['5 минутад', 124, GOLD, 8]])}
  ${PILL(92, 860, 'Хөвсгөл нуур · Цаатан · Буган хөшөө', 40, GOLD)}` };
})();
