// L024 thumbnail (spelling «сумо», user 12/24) — real photo (user request 12/24: «бодит зураг»): Hoshoryu, the Mongolian yokozuna, ring-entering ceremony, Nov 2025
// (A2B48, CC BY 4.0, Wikimedia Commons); the arena behind him is the same photo, softened and darkened.
// «Сүүлийн 8 их аваргын 6 нь монгол» is said in the intro and in chapter 4.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L024-sumo/img/';
THUMBS['L024-sumo'] = { planet: false, html: () => `
  ${FULL(DIR + 'thumb-arena.jpg', [742, -62, 1310, 1965], 'filter:brightness(.52) saturate(1.25) contrast(1.1);-webkit-mask-image:linear-gradient(180deg,#000 30%,transparent 43%)')}
  ${FULL(DIR + 'thumb-arena.jpg', [-567, -62, 1310, 1965], 'transform:scaleX(-1);filter:brightness(.52) saturate(1.25) contrast(1.1);-webkit-mask-image:linear-gradient(180deg,#000 28%,transparent 40%)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(760px 700px at 1430px 420px,rgba(255,60,40,.62) 0%,rgba(200,20,20,.34) 45%,rgba(120,0,0,0) 78%)"></div>
  <img class="a" src="${DIR}thumb-hoshoryu-cut.webp" style="left:742px;top:-62px;width:1310px;filter:contrast(1.1) saturate(1.12) brightness(1.04) drop-shadow(0 0 26px rgba(255,180,90,.55)) drop-shadow(0 0 60px rgba(0,0,0,.5))">
  ${SIDE('14,5,7', 27, 55)}${FOOT('14,5,7', 260, .85)}
  ${LOGO}
  ${COL(86, 214, [['Монголчууд', 126, null, 0], ['сумог', 262, '#FFC22E', -6], ['яаж эзэлсэн?', 126, null, 18]])}
  ${TAG(92, 884, 'Сүүлийн 8 их аваргын 6 нь монгол', 48, '#E5262C', '#fff')}
  ${CREDIT('A2B48 · CC BY 4.0 · Wikimedia Commons')}` };
})();
