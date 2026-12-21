// L023 thumbnail — Монголчууд яагаад овгоо мартсан бэ? Бараг бүгд «Боржигон» болсон түүх
// hero: three drawn ID-style cards (generic design, no real person) that all carry the same clan name
// big words: «Бараг бүгд · НЭГ ОВОГ?» (the card answers: БОРЖИГОН) · pill: the two years the video explains
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#FFD21A', BLU = '#2F8CFF';
const card = (x, y, w, rot, op, big) => { const h = w * .62;
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);opacity:${op}">
   <div class="a" style="inset:0;border-radius:${w * .045}px;background:linear-gradient(160deg,#23262e,#101116);box-shadow:0 40px 90px rgba(0,0,0,.7),inset 0 0 0 3px rgba(255,255,255,.28)"></div>
   <div class="a" style="left:0;right:0;top:0;height:${h * .17}px;border-radius:${w * .045}px ${w * .045}px 0 0;background:linear-gradient(90deg,${BLU},rgba(47,140,255,.25))"></div>
   <div class="a" style="left:${w * .05}px;top:${h * .045}px;font-size:${w * .034}px;font-weight:700;letter-spacing:.2em;color:#fff;white-space:nowrap">ИРГЭНИЙ ҮНЭМЛЭХ · ЗАГВАР</div>
   <div class="a" style="left:${w * .05}px;top:${h * .26}px;width:${w * .25}px;height:${h * .62}px;border-radius:${w * .02}px;background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 2px rgba(255,255,255,.3);overflow:hidden"><svg width="${w * .25}" height="${h * .62}" viewBox="0 0 200 310"><ellipse cx="100" cy="122" rx="48" ry="56" fill="rgba(255,255,255,.45)"/><path d="M10,310 C14,232 52,196 100,192 C148,196 186,232 190,310 Z" fill="rgba(255,255,255,.45)"/></svg></div>
   <div class="a" style="left:${w * .35}px;top:${h * .25}px;width:${w * .6}px;height:${h * .34}px;border-radius:${w * .02}px;background:rgba(255,210,26,.16);box-shadow:inset 0 0 0 ${big ? 5 : 3}px ${GOLD},0 0 ${big ? 46 : 0}px rgba(255,210,26,.45)"></div>
   <div class="a" style="left:${w * .38}px;top:${h * .285}px;font-size:${w * .032}px;font-weight:700;letter-spacing:.16em;color:rgba(255,255,255,.75);white-space:nowrap">УРГИЙН ОВОГ</div>
   <div class="a bd" style="left:${w * .38}px;top:${h * .37}px;font-size:${w * .092}px;line-height:1;white-space:nowrap;color:${GOLD};text-shadow:0 0 30px rgba(255,210,26,.5)">БОРЖИГОН</div>
   <div class="a" style="left:${w * .35}px;top:${h * .68}px;width:${w * .44}px;height:${h * .07}px;border-radius:99px;background:rgba(255,255,255,.3)"></div>
   <div class="a" style="left:${w * .35}px;top:${h * .81}px;width:${w * .3}px;height:${h * .07}px;border-radius:99px;background:rgba(255,255,255,.2)"></div>
  </div>`; };
THUMBS['L023-ovog'] = { mood: [GOLD, .2, '72% 44%'], flare: 560, html: () =>
  `<div class="a" style="left:980px;top:180px;width:860px;height:700px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,210,26,.22),rgba(47,140,255,.10) 62%,transparent)"></div>
   ${card(1130, 150, 640, 7, .6, 0)}
   ${card(1040, 300, 700, -6, .82, 0)}
   ${card(1010, 440, 800, 2.5, 1, 1)}
   ${LOGO}
   ${COL(88, 236, [['Бараг бүгд', 124, null, 0], ['НЭГ', 220, GOLD, 12], ['ОВОГ?', 220, GOLD, -4]])}
   ${PILL(92, 840, 'Мартагдсан овог · 1925 → 1997', 44, GOLD)}`
};
})();
