// L013 thumbnail — two real photos (user request 12/24): Tarbosaurus skull MPC-D 100/60 (Jordi Payà, CC BY-SA 2.0) in front of the
// Flaming Cliffs (Баянзаг) at sunset (Rob Oo, CC BY 2.0), both Wikimedia Commons. «Тарбозавр … арав гаруй метр» is in the video.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
THUMBS['L013-govi-uleg'] = { planet: false, html: () => `
  ${FULL('../../episodes/L013-govi-uleg/img/thumb-bayanzag.jpg', [-60, -118, 2040, 1360], 'filter:contrast(1.2) saturate(1.45) brightness(.74)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(700px 640px at 1440px 520px,rgba(255,120,30,.62) 0%,rgba(255,80,10,.28) 46%,rgba(255,80,10,0) 78%)"></div>
  ${SIDE('20,7,4', 24, 62)}${FOOT('16,6,4', 280, .85)}
  <img class="a" src="../../episodes/L013-govi-uleg/img/thumb-tarbosaurus-cut.webp" style="left:1052px;top:-34px;width:780px;transform:rotate(5deg);transform-origin:50% 45%;filter:contrast(1.16) saturate(1.12) brightness(1.1) drop-shadow(0 26px 40px rgba(0,0,0,.75)) drop-shadow(0 0 34px rgba(255,120,30,.55))">
  ${LOGO}
  ${COL(86, 204, [['Үлэг гүрвэл', 142, null, 0], ['яагаад', 112, null, 6], ['говьд', 246, '#FF7A2E', -14], ['их олддог вэ?', 112, null, 14]])}
  ${TAG(92, 884, 'Тарбозавр · 10+ метр', 56, '#FF7A2E', '#1a0b04')}
  ${CREDIT('Jordi Payà, CC BY-SA 2.0 · Rob Oo, CC BY 2.0 · Wikimedia Commons')}` };
})();
