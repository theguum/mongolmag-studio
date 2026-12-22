// L026 thumbnail — full-bleed photo style: Arghun Khan's letter (1289, public domain) on the right, title on the left.
// The picture is shown zoomed on the enlarged detail inside its black frame; nothing on it is covered or altered.
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#F2C14E';
THUMBS['L026-mongol-bichig'] = { planet: false, mood: [GOLD, .12, '72% 44%'], html: () => `
  <img class="a" src="../../episodes/L026-mongol-bichig/img/arghun.jpg" style="left:-312px;top:-409px;width:2259px;height:1527px;max-width:none">
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0a0b0d 0%,#0a0b0d 30%,rgba(10,11,13,.86) 40%,rgba(10,11,13,.32) 52%,rgba(10,11,13,0) 62%)"></div>
  <div class="a" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,rgba(10,11,13,0),rgba(10,11,13,.8))"></div>
  <div class="a" style="right:44px;top:1022px;text-align:right;font-size:23px;font-weight:500;color:rgba(240,240,236,.9);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: Аргун хааны захидал, 1289 · нийтийн өмч · Wikimedia Commons</div>
  ${LOGO}
  ${COL(86, 250, [['Монгол', 168, null, 0], ['бичиг', 200, GOLD, 4], ['яагаад босоо вэ?', 70, null, 34]])}
  ${PILL(92, 860, 'Нууц нь — 90°', 44, GOLD)}` };
})();
