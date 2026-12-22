// L028 thumbnail — «Есөн ес»: full-bleed winter photo on the right, big two-line title left, pill «9 × 9 = 81 хоног».
// hero: Mongolian winter, frost-covered tree, 2008 (Alex Ang, CC BY-SA 3.0, Wikimedia Commons; img/winter-steppe.jpg), credit printed bottom right.
(() => { const { COL, LOGO, PILL } = __TH;
const ICE = '#9FD8FF';
THUMBS['L028-yusun-yus'] = { planet: false, mood: [ICE, .12, '72% 44%'], html: () => `
  <img class="a" src="../../episodes/L028-yusun-yus/img/winter-steppe.jpg" style="left:300px;top:0;width:1621px;height:1080px">
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0a0b0d 0%,#0a0b0d 27%,rgba(10,11,13,.86) 37%,rgba(10,11,13,.34) 50%,rgba(10,11,13,0) 62%)"></div>
  <div class="a" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,rgba(10,11,13,0),rgba(10,11,13,.8))"></div>
  <div class="a" style="right:44px;top:1022px;text-align:right;font-size:23px;font-weight:500;color:rgba(240,240,236,.88);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: Alex Ang · CC BY-SA 3.0 · Wikimedia Commons</div>
  ${LOGO}
  ${COL(86, 240, [['Есөн', 200, null, 0], ['ес', 230, ICE, 0], ['хамгийн хүйтэн нь аль вэ?', 66, null, 36]])}
  ${PILL(92, 870, '9 × 9 = 81 хоног', 42, ICE)}` };
})();
