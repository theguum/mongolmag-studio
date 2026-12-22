// L025 thumbnail — full-bleed photo right, big two-line title left (long-video style).
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#F2C14E';
THUMBS['L025-tsagaan-sar'] = { planet: false, mood: [GOLD, .12, '72% 44%'], html: () => `
  <img class="a" src="../../episodes/L025-tsagaan-sar/img/festival.jpg" style="left:800px;top:0;width:1120px;height:1080px;object-fit:cover;object-position:50% 34%">
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0a0b0d 0%,#0a0b0d 38%,rgba(10,11,13,.86) 46%,rgba(10,11,13,.32) 56%,rgba(10,11,13,0) 66%)"></div>
  <div class="a" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,rgba(10,11,13,0),rgba(10,11,13,.8))"></div>
  <div class="a" style="right:44px;top:1022px;text-align:right;font-size:23px;font-weight:500;color:rgba(240,240,236,.88);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: Syced · CC0 · Wikimedia Commons</div>
  ${LOGO}
  ${COL(86, 250, [['Цагаан', 190, null, 0], ['сар', 210, GOLD, 4], ['яагаад нүүдэг вэ?', 74, null, 34]])}
  ${PILL(92, 860, 'Жил бүр өөр өдөр', 40, GOLD)}` };
})();
