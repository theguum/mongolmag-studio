// A001 thumbnail — Өвөрхангай: Эзэнт гүрний нийслэл яагаад яг энд байсан бэ? | 21 аймаг №1
// hero: Tövkhön monastery (Bernard Gagnon, CC0, Wikimedia Commons), cover-cropped photo in a light mount, credit printed under it.
// words (all said in the video): «21 АЙМАГ №1» badge · «Өвөрхангай» · «Нийслэл яагаад энд?» · pill «Хархорум · 1235–1260»
(() => { const { COL, LOGO, PILL } = __TH;
const GRN = '#5DBB63', GOLD = '#F2C14E', SERIES = { name: '21 АЙМАГ', no: 1, acc: GRN };
const SRC = '../../episodes/A001-uvurkhangai/img/tovkhon.jpg';
THUMBS['A001-uvurkhangai'] = { planet: false, mood: [GRN, .2, '72% 44%'], html: () => {
  const bx = 1060, by = 130, bw = 770, bh = 700;
  return `<div class="a" style="left:${bx - 12}px;top:${by - 12}px;width:${bw + 24}px;height:${bh + 24}px;border-radius:22px;background:rgba(255,255,255,.9);box-shadow:0 40px 110px rgba(0,0,0,.7),0 0 120px ${GRN}33"></div>
   <div class="a" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;border-radius:14px;overflow:hidden"><img class="a" src="${SRC}" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%"></div>
   <div class="a" style="left:${bx}px;top:${by + bh + 22}px;width:${bw}px;text-align:center;font-size:23px;font-weight:500;color:rgba(240,240,236,.8);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.9)">Төвхөн хийд · Зураг: Wikimedia Commons · нийтийн өмч</div>
   ${LOGO}
   ${V.badge(92, 208, 27, SERIES)}
   ${COL(86, 320, [['Өвөрхангай', 122, GRN, 0], ['Нийслэл', 120, GOLD, 26], ['яагаад энд?', 120, null, 10]])}
   ${PILL(92, 800, 'Хархорум · 1235–1260', 40, GOLD)}`;
} };
})();
