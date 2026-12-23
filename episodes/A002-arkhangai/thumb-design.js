// A002 thumbnail — Архангай: Хархорумаас өмнөх нийслэл хаана байсан бэ? | 21 аймаг №2   (big real photo, user request 12/24)
// Words by the user (12/24), the same on every province: «Та <НЭР-г> хэр сайн мэдэх вэ?» (the name in the accusative, see episodes/aimag-series.md). Tag: one fact the video says (2024 livestock census).
// One real photo, nothing added: saddled yaks in front of Taikhar rock, Ikh-Tamir, Arkhangai. Josep Renalias, 9.08.2024, CC BY 4.0, Wikimedia Commons.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/A002-arkhangai/img/', S = .648, PH = [1920 - 1800 * S, 0, 1800 * S, 1668 * S], GRN = '#6FD06F', GOLD = '#FFC22E';
THUMBS['A002-arkhangai'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#0a0e14"></div>
  ${FULL(DIR + 'thumb-taikhar-yak.webp', PH, 'filter:brightness(1.18) saturate(1.45) contrast(1.12)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(6,12,30,.35) 0%,rgba(6,12,30,0) 34%,rgba(8,10,16,0) 70%,rgba(8,10,16,.72) 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0a0e14 0%,#0a0e14 ${PH[0] / 19.2}%,rgba(10,14,20,.82) ${PH[0] / 19.2 + 6}%,rgba(10,14,20,.25) ${PH[0] / 19.2 + 15}%,rgba(10,14,20,0) ${PH[0] / 19.2 + 22}%)"></div>
  ${LOGO}
  ${V.badge(262, 84, 27, { name: '21 АЙМАГ', no: 2, acc: GRN })}
  ${COL(86, 206, [['Та', 112, null, 0], ['Архангайг', 144, GOLD, 8], ['хэр сайн', 142, null, 14], ['мэдэх вэ?', 142, null, 6]])}
  ${TAG(92, 884, 'Адуу, үхрээр Монголд №1', 48, '#E5262C', '#fff')}
  ${CREDIT('Josep Renalias, CC BY 4.0 · Wikimedia Commons · Тайхар чулуу')}` };
})();
