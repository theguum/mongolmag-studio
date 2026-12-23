// L010 thumbnail — real photo (user request 12/24): Sükhbaatar Square at dusk, 2025 (Jonathan Konrath, CC BY 4.0, Wikimedia Commons).
// «2050» stands behind the skyline: the same photo is laid over the digits, clipped to the city below the horizon.
(() => { const { LOGO, word } = __TH;
const GOLD = '#FFC22E', IMG = '../../episodes/L010-2050/img/thumb-ub-evening.jpg', TOP = -150;
const SKY = [[0,602],[8,602],[10,640],[62,640],[64,618],[131,618],[133,645],[200,640],[260,645],[376,645],[378,600],[490,600],[492,650],[583,650],[585,648],[682,648],[683,634],[763,634],[764,645],[900,655],[1000,655],[1120,655],[1122,641],[1132,641],[1133,648],[1148,641],[1157,641],[1158,652],[1285,650],[1287,645],[1320,645],[1322,648],[1375,648],[1377,640],[1397,640],[1400,645],[1500,640],[1656,632],[1658,552],[1665,552],[1667,632],[1760,628],[1920,615],[1920,1440],[0,1440]];
const PH = (extra = '') => `<img class="a" src="${IMG}" style="left:0;top:${TOP}px;width:1920px;height:1440px;filter:saturate(1.25) contrast(1.08);${extra}">`;
THUMBS['L010-2050'] = { planet: false, html: () => `
  ${PH()}
  <div class="a" style="left:0;top:0;width:1920px;height:620px;background:linear-gradient(180deg,rgba(4,10,30,.55),rgba(4,10,30,.08) 70%,transparent)"></div>
  <div class="a bd" style="left:0;top:38px;width:1920px;text-align:center;font-size:640px;line-height:1;letter-spacing:-.045em;color:${GOLD};background:linear-gradient(180deg,#fff3c4 8%,${GOLD} 46%,#ff7a1a 88%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 0 60px rgba(255,150,30,.55)) drop-shadow(0 10px 30px rgba(0,0,0,.45))">2050</div>
  ${PH(`clip-path:polygon(${SKY.map(([x, y]) => `${x}px ${y}px`).join(',')})`)}
  <div class="a" style="left:0;top:560px;width:1920px;height:520px;background:linear-gradient(180deg,transparent,rgba(5,7,14,.55) 38%,rgba(5,7,14,.92))"></div>
  <div class="a" style="left:88px;top:816px">${word('Монгол ямар болох вэ?', 122, null)}</div>
  <div class="a" style="left:92px;top:1012px;font-size:24px;font-weight:500;color:rgba(240,240,236,.85);white-space:nowrap;text-shadow:0 2px 8px #000">Зураг: Jonathan Konrath · CC BY 4.0 · Wikimedia Commons</div>
  ${LOGO}` };
})();
