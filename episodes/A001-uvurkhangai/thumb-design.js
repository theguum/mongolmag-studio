// A001 thumbnail — Өвөрхангай: Эзэнт гүрний нийслэл яагаад яг энд байсан бэ? | 21 аймаг №1   (big real photos, user request 12/24)
// Words by the user (12/24), the same on every province: «Та <НЭР-г> хэр сайн мэдэх вэ?» (the name in the accusative, see episodes/aimag-series.md). Tag: one fact the video says.
// Two real photos of the same place, Kharkhorin: the stupas of Erdene Zuu (Aloxe, 2007, CC BY-SA 3.0) and, in front of them, the stone
// turtle of Karakorum (François Philipp, 21.09.2011, CC BY 2.0), which does stand outside that wall. Both from Wikimedia Commons.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/A001-uvurkhangai/img/', BG = [330, -20, 1650, 1100], TU = [976, 584, 922, 483], GRN = '#6FD06F', GOLD = '#FFC22E';
THUMBS['A001-uvurkhangai'] = { planet: false, html: () => `
  ${FULL(DIR + 'erdene-zuu-stupas2.jpg', BG, 'filter:brightness(1.02) saturate(1.75) contrast(1.3)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,14,70,.5) 0%,rgba(6,18,80,.18) 30%,rgba(255,160,60,.06) 46%,rgba(8,10,16,.62) 66%,rgba(8,10,16,.95) 92%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;filter:drop-shadow(0 0 26px rgba(255,190,90,.6)) drop-shadow(0 18px 26px rgba(0,0,0,.7))">${FULL(DIR + 'thumb-turtle-only.webp', TU, 'filter:brightness(1.4) contrast(1.12) saturate(1.2)')}</div>
  ${SIDE('8,10,16', 33, 60)}${FOOT('8,10,16', 220, .8)}
  ${LOGO}
  ${V.badge(262, 84, 27, { name: '21 АЙМАГ', no: 1, acc: GRN })}
  ${COL(86, 206, [['Та', 112, null, 0], ['Өвөрхангайг', 122, GOLD, 10], ['хэр сайн', 142, null, 18], ['мэдэх вэ?', 142, null, 6]])}
  ${TAG(92, 884, 'Эзэнт гүрний нийслэл энд байсан', 48, '#E5262C', '#fff')}
  ${CREDIT('François Philipp, CC BY 2.0 · Aloxe, CC BY-SA 3.0 · Wikimedia Commons')}` };
})();
