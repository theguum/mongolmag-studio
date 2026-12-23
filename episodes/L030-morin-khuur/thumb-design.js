// L030 thumbnail — Морин хуур яагаад морины толгойтой вэ? Хоёрхон утасны нууц   (big real photo, user request 12/24)
// Hero: the carved horse heads of a real morin khuur, 2024, MN5, CC0, Wikimedia Commons («Head of morinkhuur mongolia.jpg»): only cut out of the ger wall behind it, brightened.
// Tag is said in the video: «Хоёрхон утас … морь шиг янцгааж».
(() => { const { COL, LOGO, SIDE, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L030-morin-khuur/img/', GOLD = '#FFC22E', S = .9, HX = 868, HY = -4;
THUMBS['L030-morin-khuur'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(1150px 900px at 72% 42%,#1d8f86 0%,#0f5e5f 38%,#073338 68%,#041c21 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;filter:drop-shadow(0 0 5px rgba(255,236,190,.95)) drop-shadow(0 0 46px rgba(255,196,84,.55)) drop-shadow(0 26px 40px rgba(0,0,0,.55))">
    <img class="a" src="${DIR}thumb-head.webp" style="left:${HX}px;top:${HY}px;width:${1190 * S}px;height:${1430 * S}px;filter:brightness(1.22) contrast(1.12) saturate(1.28)"></div>
  ${SIDE('4,26,30', 30, 52)}
  ${LOGO}
  ${COL(86, 196, [['Морин', 176, null, 0], ['хуур', 236, GOLD, 4], ['яагаад морины', 84, null, 26], ['толгойтой вэ?', 84, null, 6]])}
  ${TAG(92, 884, 'Хоёрхон утсаар янцгаадаг', 48, '#E5262C', '#fff')}
  ${CREDIT('MN5, CC0 · Wikimedia Commons')}` };
})();
