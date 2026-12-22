// L022 thumbnail — «Монгол морь» (user request 12/22): full-bleed photo zoomed on the horse, big title, «дэлхийг яаж ялав?», pill «Сэрвээгээрээ ≈128 см».
// hero: Mongolian horses at Gorkhi-Terelj, 2010 (Marcin Konsek, CC BY-SA 4.0, Wikimedia Commons; 1920 px version of img/horses-terelj.jpg), credit printed bottom right.
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#F2C14E';
THUMBS['L022-mongol-mori'] = { planet: false, mood: [GOLD, .12, '72% 44%'], html: () => `
  <img class="a" src="../../episodes/L022-mongol-mori/img/horses-terelj-1920.jpg" style="left:-300px;top:-560px;width:2700px;height:1800px">
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0a0b0d 0%,#0a0b0d 29%,rgba(10,11,13,.84) 39%,rgba(10,11,13,.3) 51%,rgba(10,11,13,0) 61%)"></div>
  <div class="a" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,rgba(10,11,13,0),rgba(10,11,13,.8))"></div>
  <div class="a" style="right:44px;top:1022px;text-align:right;font-size:23px;font-weight:500;color:rgba(240,240,236,.88);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: Marcin Konsek · CC BY-SA 4.0 · Wikimedia Commons</div>
  ${LOGO}
  ${COL(86, 250, [['Монгол', 168, null, 0], ['морь', 200, GOLD, 4], ['дэлхийг яаж ялав?', 70, null, 34]])}
  ${PILL(92, 860, 'Сэрвээгээрээ ≈128 см', 40, GOLD)}` };
})();
