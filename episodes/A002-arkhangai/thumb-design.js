// A002 thumbnail — Архангай: Хархорумаас өмнөх нийслэл хаана байсан бэ? | 21 аймаг №2
// hero: Khorgo volcano crater (Bernard Gagnon, CC0, Wikimedia Commons), cover-cropped in a light mount, credit printed under it.
// words (all said in the video): «21 АЙМАГ №2» badge · «Архангай» · «Хархорумаас өмнөх нийслэл?» · pill «Хар балгас · 744–840»
(() => { const { COL, LOGO, PILL } = __TH;
const GRN = '#5DBB63', GOLD = '#F2C14E', SERIES = { name: '21 АЙМАГ', no: 2, acc: GRN };
const HERO = { src: '../../episodes/A002-arkhangai/img/khorgo-02.jpg', cap: 'Хорго галт уул · Wikimedia Commons · Bernard Gagnon · CC0', pos: '40% 50%' };
THUMBS['A002-arkhangai'] = { planet: false, mood: [GRN, .2, '72% 44%'], html: () => {
  const bx = 1060, by = 130, bw = 770, bh = 700;
  return `<div class="a" style="left:${bx - 12}px;top:${by - 12}px;width:${bw + 24}px;height:${bh + 24}px;border-radius:22px;background:rgba(255,255,255,.9);box-shadow:0 40px 110px rgba(0,0,0,.7),0 0 120px ${GRN}33"></div>
   <div class="a" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;border-radius:14px;overflow:hidden"><img class="a" src="${HERO.src}" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${HERO.pos}"></div>
   <div class="a" style="left:${bx}px;top:${by + bh + 22}px;width:${bw}px;text-align:center;font-size:23px;font-weight:500;color:rgba(240,240,236,.8);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.9)">${HERO.cap}</div>
   ${LOGO}
   ${V.badge(92, 208, 27, SERIES)}
   ${COL(86, 320, [['Архангай', 122, GRN, 0], ['Хархорумаас', 104, null, 26], ['өмнөх нийслэл?', 92, GOLD, 10]])}
   ${PILL(92, 800, 'Хар балгас · 744–840', 40, GOLD)}`;
} };
})();
