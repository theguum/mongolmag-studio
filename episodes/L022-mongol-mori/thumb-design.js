// L022 thumbnail — Монгол морь яагаад жижигхэн мөртлөө дэлхийг байлдан дагуулсан бэ?
// hero: a real photo of Mongolian horses (Wikimedia Commons, credit printed under it) in a light mount, with the «≈128 см» height mark.
// words (all said in the video): «Жижиг морь» · «ДЭЛХИЙГ» · «яаж ялав?» · pill «Сэрвээгээрээ ≈128 см»
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#F2C14E', SAND = '#E6C99A';
const SRC = '../../episodes/L022-mongol-mori/img/naadam-riders.jpg', CRED = 'Зураг: Marcin Konsek · CC BY-SA 4.0 · Wikimedia Commons', POS = '62% 40%', ZOOM = 1.38, ORG = '100% 62%';
THUMBS['L022-mongol-mori'] = { planet: false, mood: [GOLD, .2, '72% 44%'], html: () => {
  const bx = 1040, by = 130, bw = 790, bh = 700;
  return `<div class="a" style="left:${bx - 12}px;top:${by - 12}px;width:${bw + 24}px;height:${bh + 24}px;border-radius:22px;background:rgba(255,255,255,.9);box-shadow:0 40px 110px rgba(0,0,0,.7),0 0 120px ${GOLD}33"></div>
   <div class="a" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;border-radius:14px;overflow:hidden"><img class="a" src="${SRC}" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${POS};transform:scale(${ZOOM});transform-origin:${ORG}"></div>
   <div class="a" style="left:${bx}px;top:${by + bh + 22}px;width:${bw}px;text-align:center;font-size:21px;font-weight:500;color:rgba(240,240,236,.8);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.9)">${CRED}</div>
   ${LOGO}
   ${COL(86, 250, [['Жижиг морь', 118, null, 0], ['ДЭЛХИЙГ', 176, GOLD, 16], ['яаж ялав?', 136, GOLD, 4]])}
   ${PILL(92, 812, 'Сэрвээгээрээ ≈128 см', 44, GOLD)}`;
} };
})();
