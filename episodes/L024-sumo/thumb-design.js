// L024 thumbnail — Монгол бөхчүүд Японы сүмог яаж эзэлсэн бэ?
// hero: drawn dohyō seen at an angle, one gold wrestler pictogram on it, row of eight dots (six gold) = «8-аас 6»
// big words: «Монгол бөхчүүд · СҮМОГ · ЯАЖ ЭЗЭЛСЭН?» · pill: the fact said in the intro and chapter 4
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#FFD21A';
const riki = (x, y, s, col, glow) => { const w = 32, kx = 47, tw = 19.8, aw = 13.3, dk = 'rgba(0,0,0,.5)';
  return `<svg class="a" style="left:${x - s / 2}px;top:${y - s}px;overflow:visible" width="${s}" height="${s}" viewBox="-50 -100 100 100"><g fill="${col}" stroke="${col}" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 ${glow}px ${col})">
  <circle cx="0" cy="-84" r="12.2" stroke="none"/><rect x="-4.5" y="-100" width="9" height="8" rx="3" stroke="none"/><ellipse cx="0" cy="-52" rx="${w}" ry="26" stroke="none"/>
  <path d="M-14.4,-34 L${-kx},-29 L${-kx + 1},-6 M14.4,-34 L${kx},-29 L${kx - 1},-6" fill="none" stroke-width="${tw}"/>
  <path d="M-27.2,-66 L${-kx - 1},-37 M27.2,-66 L${kx + 1},-37" fill="none" stroke-width="${aw}"/>
  <ellipse cx="${-kx - 1}" cy="-3" rx="14.3" ry="3.6" stroke="none"/><ellipse cx="${kx + 1}" cy="-3" rx="14.3" ry="3.6" stroke="none"/></g>
  <rect x="-26.2" y="-42" width="52.4" height="7" rx="3" fill="${dk}"/><rect x="-5" y="-42" width="10" height="17" rx="3" fill="${dk}"/></svg>`; };
THUMBS['L024-sumo'] = { mood: [GOLD, .2, '74% 50%'], flare: 560, html: () => {
  const cx = 1450, cy = 810; let bales = '';
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; bales += `<ellipse cx="${(cx + 350 * Math.cos(a)).toFixed(1)}" cy="${(cy + 104 * Math.sin(a)).toFixed(1)}" rx="42" ry="14" fill="#EADBAE" stroke="rgba(90,60,20,.55)" stroke-width="2" transform="rotate(${(Math.atan2(104 * Math.cos(a), -350 * Math.sin(a)) * 180 / Math.PI).toFixed(1)} ${(cx + 350 * Math.cos(a)).toFixed(1)} ${(cy + 104 * Math.sin(a)).toFixed(1)})"/>`; }
  let dots = ''; [1, 1, 1, 1, 0, 1, 1, 0].forEach((m, i) => dots += `<circle cx="${1135 + i * 90}" cy="150" r="30" fill="${m ? GOLD : 'rgba(255,255,255,.2)'}" stroke="${m ? '#fff' : 'rgba(255,255,255,.55)'}" stroke-width="4" ${m ? `style="filter:drop-shadow(0 0 14px ${GOLD})"` : ''}/>`);
  return `<div class="a" style="left:1000px;top:230px;width:800px;height:640px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,210,26,.26),rgba(255,210,26,.08) 60%,transparent)"></div>
   <svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">
    <path d="M${cx - 410},${cy - 135} L${cx + 410},${cy - 135} L${cx + 470},${cy + 150} L${cx - 470},${cy + 150} Z" fill="#9C7446" stroke="rgba(255,255,255,.5)" stroke-width="4" style="filter:drop-shadow(0 30px 50px rgba(0,0,0,.7))"/>
    <ellipse cx="${cx}" cy="${cy}" rx="350" ry="104" fill="#D2AE77"/>${bales}
    <rect x="${cx - 70}" y="${cy - 22}" width="12" height="44" rx="4" fill="#fff"/><rect x="${cx + 58}" y="${cy - 22}" width="12" height="44" rx="4" fill="#fff"/>
    ${dots}
   </svg>
   ${riki(cx, cy + 34, 540, GOLD, 34)}
   ${LOGO}
   ${COL(88, 200, [['Монгол бөхчүүд', 104, null, 0], ['СҮМОГ', 232, GOLD, 10], ['ЯАЖ ЭЗЭЛСЭН?', 112, null, 6]])}
   ${PILL(92, 830, 'Сүүлийн 8 их аваргын 6 нь монгол', 44, GOLD)}`;
} };
})();
