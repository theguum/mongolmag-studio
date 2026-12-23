// L032 thumbnail — Монгол Улс 10 сая хүнтэй бол ямар байх вэ?   (big real photo, user request 12/24)
// One real photo: wrestlers standing shoulder to shoulder, 15.07.2013, photo by Gereltuv Dashdoorov (uploaded by Ulaanbaatour), CC BY-SA 4.0, Wikimedia Commons («WrestlersSmall.jpg»).
// Only cropped and brightened. Tag is said in the video: «Гурван сая зургаан зуун мянгуул».
(() => { const { COL, LOGO, FULL, SIDE, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L032-10-saya-hun/img/', GOLD = '#FFC22E', S = 1.2, PH = [338, -2, 1920 * S, 904 * S];
THUMBS['L032-10-saya-hun'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#0c0a2a"></div>
  ${FULL(DIR + 'thumb-crowd.webp', PH, 'filter:brightness(1.08) contrast(1.14) saturate(1.3)')}
  ${SIDE('12,10,42', 35, 51)}
  ${LOGO}
  ${COL(86, 196, [['10 сая', 234, GOLD, 0], ['хүнтэй', 162, null, 14], ['Монгол', 162, null, 4]])}
  ${TAG(92, 884, 'Одоо ердөө 3.6 сая', 50, '#E5262C', '#fff')}
  ${CREDIT('Gereltuv Dashdoorov / Ulaanbaatour, CC BY-SA 4.0 · Wikimedia Commons')}` };
})();
