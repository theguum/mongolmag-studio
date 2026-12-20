// L018 thumbnail — Улаанбаатар яагаад дэлхийн хамгийн хүйтэн нийслэл вэ?
// hero: the freezing face over an icy glow · big words: «−30°C ердийн шөнө» (said in the opening line) · pill: annual mean
(() => { const { COL, LOGO, PILL } = __TH;
const ICE = '#7FD6FF';
THUMBS['L018-huiten-niislel'] = { mood: [ICE, .22, '74% 44%'], flare: 560, html: () => {
  return `<div class="a" style="left:1150px;top:170px;width:680px;height:680px;border-radius:50%;background:radial-gradient(circle,rgba(127,214,255,.34),rgba(127,214,255,.08) 55%,transparent 70%)"></div>
   <div class="a" style="left:1160px;top:220px;width:660px;height:620px;font-size:490px;line-height:1;text-align:center">🥶</div>
   ${LOGO}
   ${COL(88, 230, [['−30°C', 250, ICE, 0], ['ердийн', 130, null, 18], ['шөнө', 170, null, 6]])}
   ${PILL(92, 830, 'Улаанбаатар · жилийн дундаж ≈ −1 °C', 44, ICE)}`;
} };
})();
