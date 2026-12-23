// L028 thumbnail — real photo (new picture, user request 12/24): a family moving camp with camels over the snow
// (DAriunbolor, CC BY-SA 4.0, Wikimedia Commons). The author's signature at the top of the photo stays whole and uncovered.
(() => { const { COL, LOGO, FULL, SIDE, TAG, CREDIT } = __TH;
const ICE = '#7CC8FF';
THUMBS['L028-yusun-yus'] = { planet: false, html: () => `
  ${FULL('../../episodes/L028-yusun-yus/img/camels-move.jpg', [299, 0, 1621, 1080], 'filter:saturate(1.22) contrast(1.08)')}
  ${SIDE('6,16,34', 20, 62)}
  ${LOGO}
  ${COL(86, 178, [['Есөн', 212, null, 0], ['ес', 292, ICE, -30], ['Хамгийн хүйтэн', 80, null, 14], ['нь аль вэ?', 80, null, 0]])}
  ${TAG(92, 886, '9 × 9 = 81 хоног', 60, ICE, '#06142a')}
  ${CREDIT('DAriunbolor · CC BY-SA 4.0 · Wikimedia Commons')}` };
})();
