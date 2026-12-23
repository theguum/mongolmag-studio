// L012 thumbnail — real photo (user request 12/24): the Chinggis Khaan equestrian statue at Tsonjin Boldog, close-up
// (Christopher Michel, CC BY 2.0, Wikimedia Commons); sky darkened, warm light behind the head. «800 жил», «нууц» are in the video's opening.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const BOX = [-262, -96, 2208, 1656];
THUMBS['L012-chingis-bulsh'] = { planet: false, html: () => `
  ${FULL('../../episodes/L012-chingis-bulsh/img/thumb-statue.jpg', BOX, 'filter:brightness(.42) saturate(1.25) contrast(1.1)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(620px 560px at 1500px 330px,rgba(255,190,70,.82) 0%,rgba(255,140,30,.42) 38%,rgba(255,120,20,0) 74%)"></div>
  ${FULL('../../episodes/L012-chingis-bulsh/img/thumb-statue-cut.webp', BOX, 'filter:contrast(1.22) saturate(1.1) brightness(.98) drop-shadow(0 0 26px rgba(255,170,50,.6))')}
  ${SIDE('7,10,20', 27, 60)}${FOOT('7,10,20', 300, .85)}
  ${LOGO}
  ${COL(86, 214, [['Чингис хааны', 128, null, 0], ['булш', 270, '#FFC22E', -10], ['хаана вэ?', 158, null, 16]])}
  ${TAG(92, 884, '800 жилийн нууц', 58, '#FFC22E', '#14110a')}
  ${CREDIT('Christopher Michel · CC BY 2.0 · Wikimedia Commons')}` };
})();
