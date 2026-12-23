// L023 thumbnail — real picture (user request 12/24: «бодит зураг»): the 14th-century court portrait of Chinggis Khaan
// (Album of Yuan Emperor Portraits, National Palace Museum; public domain, Wikimedia Commons), cut out in front of a wall
// where every name is the same — «Боржигон». Opening: «Боржигон. Энэ бол Чингис хааны овог. Тэгвэл бид бүгд Чингис хааны удам юм уу?»
(() => { const { COL, LOGO, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L023-ovog/img/';
const wall = Array.from({ length: 13 }, (_, i) => `<div style="margin-left:${i % 2 ? -170 : 0}px;white-space:nowrap">${'Боржигон&nbsp; '.repeat(7)}</div>`).join('');
THUMBS['L023-ovog'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(115deg,#1c0508 0%,#5d0c14 52%,#a3151c 100%)"></div>
  <div class="a" style="left:560px;top:-40px;width:1500px;font-size:74px;line-height:92px;font-weight:800;letter-spacing:.01em;color:#FFC96B;opacity:.34;transform:rotate(-4deg)">${wall}</div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(560px 560px at 1440px 420px,rgba(255,205,110,.78) 0%,rgba(255,140,50,.34) 46%,rgba(255,100,30,0) 78%)"></div>
  <img class="a" src="${DIR}thumb-chinggis-cut.webp" style="left:838px;top:-40px;width:1200px;-webkit-mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.25) 90px,#000 300px);filter:contrast(1.22) saturate(1.28) brightness(1.02) drop-shadow(0 0 34px rgba(60,0,0,.75))">
  ${SIDE('20,5,8', 27, 57)}${FOOT('20,5,8', 280, .88)}
  ${LOGO}
  ${COL(86, 214, [['Бид бүгд', 138, null, 0], ['Чингисийн', 160, '#FFC22E', 6], ['<span style="letter-spacing:-.085em">у</span>дам уу?', 190, null, 10]])}
  ${TAG(92, 884, 'Бараг бүгд «Боржигон» овогтой', 47, '#FFC22E', '#14110a')}
  ${CREDIT('Юань гүрний хөрөг, XIV зуун · нийтийн өмч · Wikimedia Commons')}` };
})();
