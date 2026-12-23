// A003 thumbnail — Хөвсгөл: Монголын цэнгэг усны 70 хувь яагаад ганц нууранд байдаг вэ? | 21 аймаг №3   (big real photos, user request 12/24)
// Words by the user (12/24), the same on every province: «Та <НЭР-г> хэр сайн мэдэх вэ?» (the name in the accusative, see episodes/aimag-series.md). Tag: one fact the video says.
// Two real photos of the same place: Lake Khövsgöl with the mountains behind it (Richard Mortel, 17.08.2018, CC BY 2.0) and a reindeer photographed
// by that lake (Bernard Gagnon, 27.06.2023, CC0; cut out and mirrored so that it looks towards the words). Both from Wikimedia Commons.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/A003-khuvsgul/img/', LAKE = [260, -240, 2040, 1320], S = .94, DEER = [1012, 56, 1465 * S, 1065 * S], GRN = '#6FD06F', GOLD = '#FFC22E';
THUMBS['A003-khuvsgul'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#071226"></div>
  ${FULL(DIR + 'thumb-lake.webp', LAKE, 'filter:brightness(.94) saturate(1.45) contrast(1.42)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,14,70,.34) 0%,rgba(6,18,80,0) 40%,rgba(5,14,40,0) 66%,rgba(5,12,34,.82) 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;filter:drop-shadow(0 0 30px rgba(255,255,255,.35)) drop-shadow(0 14px 30px rgba(0,0,0,.6))">${FULL(DIR + 'thumb-reindeer.webp', DEER, 'filter:brightness(1.2) contrast(1.06) saturate(1.15)')}</div>
  <div class="a" style="left:0;top:800px;width:1920px;height:280px;background:linear-gradient(180deg,rgba(5,12,34,0),rgba(5,12,34,.86))"></div>
  ${SIDE('7,14,34', 33, 60)}
  ${LOGO}
  ${V.badge(262, 84, 27, { name: '21 АЙМАГ', no: 3, acc: GRN })}
  ${COL(86, 206, [['Та', 112, null, 0], ['Хөвсгөлийг', 134, GOLD, 8], ['хэр сайн', 142, null, 16], ['мэдэх вэ?', 142, null, 6]])}
  ${TAG(92, 884, 'Монголын цэнгэг усны 70% энд', 48, '#E5262C', '#fff')}
  ${CREDIT('Bernard Gagnon, CC0 · Richard Mortel, CC BY 2.0 · Wikimedia Commons')}` };
})();
