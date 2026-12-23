// L031 thumbnail — Монголчууд шинэ жилийг хэзээнээс тэмдэглэх болсон бэ?   (big real photo, user request 12/24)
// One real photo: Дед Мороз and Снегурочка in costume, 30.11.2016, Altaydedmoroz, CC BY-SA 4.0, Wikimedia Commons («Dedmoroz2.jpg»); cropped to the two of them, a little brighter.
// Words and tag are said in the video: «Монголын анхны ёолк хэзээ болсон бэ?», «Санта Клауст Цасан охин байдаггүй».
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L031-shine-jil/img/', GOLD = '#FFC22E';
THUMBS['L031-shine-jil'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#0b0910"></div>
  ${FULL(DIR + 'thumb-dedmoroz.webp', [466, -1, 1512, 1083.6], 'filter:brightness(1.1) contrast(1.1) saturate(1.2)')}
  ${SIDE('11,9,16', 40, 60)}${FOOT('11,9,16', 220, .6)}
  ${LOGO}
  ${COL(86, 204, [['Монголын анхны', 91, null, 0], ['ёолк', 292, GOLD, 44], ['хэзээ болсон бэ?', 91, null, 28]])}
  ${TAG(92, 884, 'Санта Клауст Цасан охин байдаггүй', 46, '#E5262C', '#fff')}
  ${CREDIT('Altaydedmoroz, CC BY-SA 4.0 · Wikimedia Commons')}` };
})();
