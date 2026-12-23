// L015 thumbnail — real photo (user request 12/24): letter of Öljeitü khan in Mongolian script, 1305 (photo PHGCOM, CC BY-SA 4.0, Wikimedia Commons).
// «700 жил» = the video's opening line («долоон зуу гаруй жил хэрэглэсэн бичгээ солихоор шийджээ»), «1941» = the year of the decision.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
THUMBS['L015-kirill'] = { planet: false, html: () => `
  ${FULL('../../episodes/L015-kirill/img/thumb-oljeitu.jpg', [392, -262, 2048, 1742], 'filter:saturate(1.35) contrast(1.2) brightness(1.04)')}
  ${SIDE('16,5,6', 31, 60)}${FOOT('16,5,6', 260, .7)}
  ${LOGO}
  ${COL(86, 226, [['700 жилийн', 146, null, 0], ['бичгээ', 214, '#FFC22E', 2], ['яагаад', 134, null, 10], ['сольсон бэ?', 134, null, 2]])}
  ${TAG(92, 884, '1941 он', 62, '#E5262A', '#fff')}
  ${CREDIT('PHGCOM · CC BY-SA 4.0 · Wikimedia Commons')}` };
})();
