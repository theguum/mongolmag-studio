(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#FFC857', ICE = '#9FD8FF';
// ten people = ten million; the gold ones live here today (3.59 million)
const man = (x, y, h, f) => `<g transform="translate(${x},${y}) scale(${h / 17})" fill="${f}"><circle cx="5" cy="2.9" r="2.7"/><path d="M.6 17V10.6a4.4 4.4 0 0 1 8.8 0V17z"/></g>`;
const row = [...Array(10).keys()].map(i => { const x = 92 + i * 88, y = 664, h = 132;
  return man(x, y, h, i < 3 ? GOLD : i == 3 ? 'url(#mix)' : ICE); }).join('');
THUMBS['L032-10-saya-hun'] = { planet: false, mood: [GOLD, .1, '72% 44%'], html: () => `
  <img class="a" src="../../episodes/L032-10-saya-hun/img/square-evening-2025.jpg" style="left:470px;top:-96px;width:1600px;height:1200px">
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#070a10 0%,#070a10 26%,rgba(7,10,16,.88) 42%,rgba(7,10,16,.36) 60%,rgba(7,10,16,.02) 78%)"></div>
  <div class="a" style="left:0;top:800px;width:1920px;height:280px;background:linear-gradient(180deg,rgba(7,10,16,0),rgba(7,10,16,.86))"></div>
  <div class="a" style="right:44px;top:1022px;text-align:right;font-size:23px;font-weight:500;color:rgba(240,240,236,.88);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: Jonathan Konrath · CC BY 4.0 · Wikimedia Commons</div>
  ${LOGO}
  ${COL(86, 206, [['10 сая', 262, GOLD, 0], ['хүнтэй Монгол', 118, null, 14]])}
  <svg class="a" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 8px 18px rgba(0,0,0,.6))" width="1920" height="1080"><defs><linearGradient id="mix"><stop offset=".59" stop-color="${GOLD}"/><stop offset=".59" stop-color="${ICE}"/></linearGradient></defs>${row}</svg>
  ${PILL(92, 866, 'Давчуу болох уу?', 46, GOLD)}` };
})();
