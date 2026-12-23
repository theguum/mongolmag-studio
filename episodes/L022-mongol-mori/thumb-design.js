// L022 thumbnail — «Монгол морь» (words by the user, 12/22; big real photo in the 12/24 look).
// One real photo, nothing added: a herd charging through a river in western Mongolia, 28.07.2022, Bfreeproductions, CC BY-SA 4.0, Wikimedia Commons
// («Two brothers lead a herd of horses across a river in Western Mongolia»); cropped to the horses, brighter and warmer.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L022-mongol-mori/img/', S = 1.6, PH = [660, -206, 900 * S, 850 * S], GOLD = '#FFC22E';
THUMBS['L022-mongol-mori'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#090c10"></div>
  ${FULL(DIR + 'thumb-herd.webp', PH, 'filter:brightness(1.12) contrast(1.16) saturate(1.38)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(900px 420px at 1420px 60px,rgba(255,196,110,.34),rgba(255,170,60,0) 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(9,12,16,.3) 0%,rgba(9,12,16,0) 26%,rgba(9,12,16,0) 78%,rgba(9,12,16,.66) 100%)"></div>
  ${SIDE('9,12,16', 35, 60)}
  ${LOGO}
  ${COL(86, 196, [['Монгол', 158, null, 0], ['морь', 212, GOLD, 4], ['дэлхийг яаж', 108, null, 22], ['ялсан бэ?', 108, null, 4]])}
  ${TAG(92, 890, 'Өндөр нь ердөө 128 см', 48, '#E5262C', '#fff')}
  ${CREDIT('Bfreeproductions, CC BY-SA 4.0 · Wikimedia Commons')}` };
})();
