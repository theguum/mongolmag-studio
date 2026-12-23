// N001 thumbnail — Дилова хутагт: Монгол хутагт яаж Америкт очсон бэ? | Намтар №1   (big real photo, user request 12/24)
// The 1960 photo by Owen Lattimore (© American Center for Mongolian Studies): only its background is darkened and its left side faded;
// the person is as photographed. The photo's own «© American Center for Mongolian Studies» mark (bottom right) is whole and untouched:
// the dark layer and the glow both stop above it. The credit is printed bottom left too, clear of YouTube's duration badge.
// «хоёр удаа дүрвэсэн» is said in the chapter «Маккартигийн шуурга».
(() => { const { COL, LOGO, SIDE, TAG } = __TH;
const DIR = '../../episodes/N001-dilova-hutagt/', X = 860, Y = -60, W = 1060, H = 1140, GOLD = '#FFC22E';
const P = (src, css = '') => `<img class="a" src="${DIR}${src}" style="left:${X}px;top:${Y}px;width:${W}px;height:${H}px;${css}">`;
const ABOVE = '-webkit-mask-image:linear-gradient(180deg,#000 80%,transparent 90%)';
THUMBS['N001-dilova-hutagt'] = { planet: false, html: () => `
  ${P('photo-1960-1080.jpg')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;${ABOVE}">
    <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:rgba(13,8,8,.66)"></div>
    <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(640px 620px at 1385px 330px,rgba(255,176,66,.62) 0%,rgba(230,110,30,.3) 42%,rgba(200,80,20,0) 76%)"></div>
    <div class="a" style="left:0;top:0;width:1920px;height:1080px;filter:drop-shadow(0 0 24px rgba(255,190,90,.6))">${P('img/thumb-dilova-cut.webp')}</div>
  </div>
  ${P('img/thumb-dilova-cut.webp')}
  ${SIDE('13,8,8', 40, 58)}
  <div class="a" style="left:0;top:760px;width:1300px;height:320px;background:linear-gradient(180deg,rgba(13,8,8,0),rgba(13,8,8,.92));-webkit-mask-image:linear-gradient(90deg,#000 62%,transparent 100%)"></div>
  ${LOGO}
  ${V.badge(262, 84, 27, { name: 'НАМТАР', no: 1, acc: '#D9B57A' })}
  ${COL(86, 212, [['Монгол', 130, null, 0], ['хутагт', 226, GOLD, -8], ['Америкт яаж', 118, null, 14], ['очсон бэ?', 118, null, 2]])}
  ${TAG(92, 890, 'Коммунистуудаас 2 удаа дүрвэсэн', 48, '#E5262C', '#fff')}
  <div class="a" style="left:92px;top:1016px;font-size:23px;font-weight:500;color:rgba(240,240,236,.88);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: Оуэн Латтимор, 1960 · © American Center for Mongolian Studies</div>` };
})();
