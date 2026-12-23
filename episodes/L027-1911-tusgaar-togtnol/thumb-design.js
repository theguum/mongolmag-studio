// L027 thumbnail — 1911: Монголчууд 220 жилийн дараа тусгаар тогтнолоо яаж сэргээсэн бэ?   (big real photo, user request 12/24)
// Hero: a real portrait of чин ван М. Ханддорж, who led the 1911 delegation to St Petersburg and became foreign minister (author unknown, public domain,
// Wikimedia Commons «Ханддорж.jpg»), cut out, face untouched. Behind him, as a texture, his ministry's own letter telling the powers of Mongolia's
// independence, 18.11.1912 (public domain, Wikimedia Commons «Mongolia letter of independence 1912 p1.png»). Tag is said in the video: «буу бараг дуугаргалгүйгээр».
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L027-1911-tusgaar-togtnol/img/', GOLD = '#FFC22E';
const S = 1.76, KH = [1010, 14, 500 * S, 711 * S];
THUMBS['L027-1911-tusgaar-togtnol'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(900px 820px at 1440px 430px,#3E8BEA 0%,#1D58B4 36%,#0D2C66 68%,#07142F 100%)"></div>
  ${FULL(DIR + 'thumb-letter-1912.webp', [690, -70, 1240, 1253], 'filter:invert(1) contrast(1.9) brightness(.8) sepia(1) saturate(2.4);mix-blend-mode:screen;opacity:.3')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(520px 520px at 1440px 400px,rgba(255,226,150,.5),rgba(255,200,90,.12) 60%,rgba(0,0,0,0) 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;filter:drop-shadow(0 0 20px rgba(255,232,180,.65)) drop-shadow(0 14px 30px rgba(0,0,0,.6))">${FULL(DIR + 'thumb-khanddorj.webp', KH, 'filter:brightness(1.16) contrast(1.1) saturate(1.1);-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0%,#000 15%);mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0%,#000 15%)')}</div>
  ${SIDE('6,14,34', 33, 58)}${FOOT('6,14,34', 200, .72)}
  ${LOGO}
  ${COL(86, 190, [['1911', 330, GOLD, 0], ['Эрх чөлөөгөө', 122, null, 10], ['яаж авсан бэ?', 122, null, 6]])}
  ${TAG(92, 884, 'Бараг буун дуугүйгээр', 50, '#E5262C', '#fff')}
  ${CREDIT('Чин ван М. Ханддорж · нийтийн өмч · Wikimedia Commons')}` };
})();
