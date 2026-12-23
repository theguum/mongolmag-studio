// L009 thumbnail — real photo (user request 12/24): blasting in the Erdenet open-pit copper mine (Alex Ang, CC BY-SA 3.0, Wikimedia Commons).
// The question is the video's own: «ийм баялаг дээр сууж байгаа улс яагаад баян биш байна вэ?»; «≈80 төрлийн ашигт малтмал» opens it.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
THUMBS['L009-baylag'] = { planet: false, html: () => `
  ${FULL('../../episodes/L009-baylag/img/thumb-erdenet-blast.jpg', [392, -8, 1651, 1238], 'filter:contrast(1.08) saturate(1.12) brightness(.96)')}
  ${SIDE('14,9,5', 26, 62)}${FOOT('14,9,5', 260, .8)}
  ${LOGO}
  ${COL(86, 212, [['Ийм баялагтай', 118, null, 0], ['яагаад', 118, null, 2], ['баян', 236, '#FFC22E', -8], ['биш вэ?', 170, '#FFC22E', -8]])}
  ${TAG(92, 884, '≈80 төрлийн ашигт малтмал', 50, '#FFC22E', '#14110a')}
  ${CREDIT('Alex Ang · CC BY-SA 3.0 · Wikimedia Commons')}` };
})();
