// L020 thumbnail — real photo (user request 12/24: «бодит зураг»): a ger under star trails, Orkhon valley
// (Sergio Tittarini, CC BY 2.0, Wikimedia Commons). Opening: «Хадаас, тоосго, цементгүй байшин. Хоёрхон цагийн дотор босгочихно …
// хасах дөчин хэмийн хүйтэнд ч дотор нь дулаахан», «Хадаасгүй мөртлөө яагаад салхинд нурдаггүй вэ?»
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const BOX = [476, -272, 2030, 1355], SRC = '../../episodes/L020-mongol-ger/img/thumb-night-ger.jpg';
THUMBS['L020-mongol-ger'] = { planet: false, html: () => `
  ${FULL(SRC, BOX, 'filter:contrast(1.16) brightness(1.12) saturate(1.2)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;mix-blend-mode:color;background:linear-gradient(180deg,rgba(40,90,220,.75) 0%,rgba(40,90,220,.55) 44%,rgba(40,90,220,0) 60%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;mix-blend-mode:screen;background:radial-gradient(760px 420px at 1440px 830px,rgba(255,150,50,.42) 0%,rgba(255,120,30,.16) 55%,rgba(0,0,0,0) 80%)"></div>
  ${SIDE('5,8,20', 25, 57)}${FOOT('5,8,16', 170, .8)}
  ${LOGO}
  ${COL(86, 214, [['Хадаасгүй', 164, '#FFC22E', 0], ['байшин', 164, null, 4], ['яагаад', 104, null, 18], ['нурдаггүй вэ?', 104, null, 2]])}
  ${TAG(92, 884, '2 цагт босно · −40°C-д дулаахан', 47, '#FFC22E', '#14110a')}
  ${CREDIT('Sergio Tittarini · CC BY 2.0 · Wikimedia Commons')}` };
})();
