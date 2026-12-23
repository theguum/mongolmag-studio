// L018 thumbnail — two real photos (user request 12/24): Ulaanbaatar from Zaisan on a December morning, power-station smoke over the snow
// (Einar Fredriksen, CC BY-SA 2.0), graded to a cold blue, and frost flowers on a window pane (Schnobby, CC BY-SA 3.0) in the digits and
// round the edge, both Wikimedia Commons. «Хасах гучин градус … Улаанбаатарын өвлийн ердийн нэг шөнө» opens the video.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT, SHD } = __TH;
const ICE = '#A9DDFF', DIR = '../../episodes/L018-huiten-niislel/img/';
THUMBS['L018-huiten-niislel'] = { planet: false, html: () => `
  ${FULL(DIR + 'thumb-ub-winter.jpg', [-560, -190, 2560, 1707], 'filter:contrast(1.85) brightness(.74) saturate(1.05)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#0b3a80,#1a66b6 46%,#092656);mix-blend-mode:soft-light;opacity:.95"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#1557ab,#5aa6e6);mix-blend-mode:color;opacity:.66"></div>
  <img class="a" src="${DIR}thumb-frost.jpg" style="left:0;top:-100px;width:1920px;height:1280px;transform:scaleX(-1);mix-blend-mode:screen;opacity:.95;filter:contrast(1.5) brightness(.95) saturate(1.2);-webkit-mask-image:radial-gradient(1010px 660px at 740px 660px,transparent 62%,rgba(0,0,0,.6) 86%,#000 108%)">
  ${SIDE('4,14,36', 22, 60)}${FOOT('4,14,36', 240, .8)}
  ${LOGO}
  <div class="a bd" style="left:74px;top:196px;font-size:344px;line-height:1.02;white-space:nowrap;letter-spacing:-.03em;color:transparent;background:linear-gradient(180deg,rgba(255,255,255,.93),rgba(214,240,255,.72) 60%,rgba(150,214,255,.7)),url(${DIR}thumb-frost.jpg) 0 -120px/1500px auto;-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 34px rgba(90,180,255,.65)) ${SHD}">−30°C</div>
  ${COL(86, 556, [['Ердийн шөнө', 132, null, 0]])}
  ${TAG(92, 776, 'Дэлхийн хамгийн хүйтэн нийслэл', 54, ICE, '#06142a')}
  ${CREDIT('Einar Fredriksen, CC BY-SA 2.0 · Schnobby, CC BY-SA 3.0 · Wikimedia Commons')}` };
})();
