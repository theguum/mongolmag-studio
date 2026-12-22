// L027 thumbnail — 1911: тусгаар тогтнолоо яаж сэргээсэн бэ?
// full-bleed style: Богд хааны хөрөг (Б. Шарав, public domain) right, big two-line title left, short pill, credit bottom right
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#F2C14E';
THUMBS['L027-1911-tusgaar-togtnol'] = { planet: false, mood: [GOLD, .14, '74% 44%'], html: () => `
  <img class="a" src="../../episodes/L027-1911-tusgaar-togtnol/img/bogd-sharav.jpg" style="left:900px;top:-90px;width:1020px;height:1281px">
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0a0b0d 0%,#0a0b0d 40%,rgba(10,11,13,.86) 48%,rgba(10,11,13,.34) 58%,rgba(10,11,13,0) 68%)"></div>
  <div class="a" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,rgba(10,11,13,0),rgba(10,11,13,.82))"></div>
  <div class="a" style="right:44px;top:1022px;text-align:right;font-size:23px;font-weight:500;color:rgba(240,240,236,.88);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: Б. Шарав «Богд хаан» · Public domain · Wikimedia Commons</div>
  ${LOGO}
  ${COL(86, 190, [['1911', 330, GOLD, 0], ['Тусгаар тогтнолоо', 92, null, 8], ['яаж сэргээсэн бэ?', 92, null, 10]])}
  ${PILL(92, 860, '12 сарын 29 · баярын өдөр', 42, GOLD)}` };
})();
