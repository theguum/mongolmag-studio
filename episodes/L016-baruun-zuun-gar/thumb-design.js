// L016 thumbnail — two real photos (user request 12/24): statue of Galdan Boshugtu, khan of the Zuungar, Ölziit sum, Arkhangai
// (HorseBro the hemionus, CC0; touched up by thumb-cut.py) in front of the Tavan Bogd range, the far west of Mongolia
// (Michael Karavanov, CC BY-SA 3.0), both Wikimedia Commons. «Зүүн гар гэсэн нэртэй улс яагаад баруун талд байсан бол?»,
// «хариулт нь хоёр мянган жилийн настай …» — the video's opening.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L016-baruun-zuun-gar/img/', POS = 'left:470px;top:30px;width:1640px;';
THUMBS['L016-baruun-zuun-gar'] = { planet: false, html: () => `
  ${FULL(DIR + 'thumb-tavan-bogd.jpg', [-560, -432, 2880, 1730], 'filter:contrast(1.25) saturate(1.7) brightness(.86)')}
  <img class="a" src="${DIR}thumb-galdan-cut.webp" style="${POS}filter:contrast(1.08) saturate(1.22) brightness(1.08) drop-shadow(0 0 40px rgba(0,0,0,.6))">
  ${SIDE('12,10,16', 24, 51)}${FOOT('12,10,16', 260, .85)}
  ${LOGO}
  ${COL(86, 208, [['Зүүнгар', 208, '#FFC22E', 0], ['яагаад', 124, null, 2], ['баруунд', 176, '#FF4B3E', 0], ['байсан бэ?', 124, null, 4]])}
  ${TAG(92, 884, 'Хариулт нь 2000 жилийн настай', 48, '#FFC22E', '#14110a')}
  ${CREDIT('HorseBro the hemionus, CC0 · Michael Karavanov, CC BY-SA 3.0 · Wikimedia Commons')}` };
})();
