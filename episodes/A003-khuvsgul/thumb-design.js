// A003 thumbnail — Хөвсгөл: Монголын цэнгэг усны 70 хувь яагаад ганц нууранд байдаг вэ? | 21 аймаг №3
// hero: Lake Khövsgöl (Yaan, CC BY-SA 3.0, Wikimedia Commons), cover-cropped photo in a light mount, credit printed under it.
// words (all said in the video): «21 АЙМАГ №3» badge · «Хөвсгөл» · «Усны 70%» · «яагаад энд?» · pill «Хөвсгөл нуур · 262 м»
(() => { const { COL, LOGO, PILL } = __TH;
const SKY = '#4FA8D8', GOLD = '#F2C14E', SERIES = { name: '21 АЙМАГ', no: 3, acc: SKY };
const SRC = '../../episodes/A003-khuvsgul/img/lake-blue.jpg';
THUMBS['A003-khuvsgul'] = { planet: false, mood: [SKY, .2, '72% 44%'], html: () => {
  const bx = 1060, by = 130, bw = 770, bh = 700;
  return `<div class="a" style="left:${bx - 12}px;top:${by - 12}px;width:${bw + 24}px;height:${bh + 24}px;border-radius:22px;background:rgba(255,255,255,.9);box-shadow:0 40px 110px rgba(0,0,0,.7),0 0 120px ${SKY}33"></div>
   <div class="a" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;border-radius:14px;overflow:hidden"><img class="a" src="${SRC}" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:42% 50%"></div>
   <div class="a" style="left:${bx}px;top:${by + bh + 22}px;width:${bw}px;text-align:center;font-size:23px;font-weight:500;color:rgba(240,240,236,.8);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.9)">Хөвсгөл нуур · Зураг: Wikimedia Commons · Yaan · CC BY-SA 3.0</div>
   ${LOGO}
   ${V.badge(92, 208, 27, SERIES)}
   ${COL(86, 320, [['Хөвсгөл', 150, SKY, 0], ['Усны 70%', 124, GOLD, 26], ['яагаад энд?', 120, null, 10]])}
   ${PILL(92, 810, 'Хөвсгөл нуур · 262 м гүн', 40, SKY)}`;
} };
})();
