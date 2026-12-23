// L029 thumbnail — Улаанбаатар яагаад 20 гаруй удаа нүүсэн бэ?   (big real photo, user request 12/24)
// One real photo: a family moving with loaded camels, 30.03.2019, DAriunbolor, CC BY-SA 4.0, Wikimedia Commons («Nomadic family, using camels to move.jpg»).
// The photographer's signature «АриунБолор» (top centre of the photo) stays whole and uncovered: the photo starts at the top edge, the dark side ends left of it.
// Tag is said in the video: «нэг удаа бүр Өвөр Монгол хүртэл».
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L029-ub-nuudel/img/', GOLD = '#FFC22E', S = 1.36, PH = [309, 0, 1280 * S, 853 * S];
THUMBS['L029-ub-nuudel'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#07142c"></div>
  ${FULL(DIR + 'camels-move.jpg', PH, 'filter:contrast(1.18) saturate(1.45) brightness(1.0)')}
  ${SIDE('7,20,44', 36, 56)}
  ${LOGO}
  ${COL(86, 204, [['Нийслэл', 158, null, 0], ['20+ удаа', 184, GOLD, 12], ['нүүсэн!', 158, null, 14]])}
  ${TAG(92, 884, 'Нэг удаа Өвөр Монгол хүртэл', 48, '#E5262C', '#fff')}
  ${CREDIT('DAriunbolor, CC BY-SA 4.0 · Wikimedia Commons')}` };
})();
