// L017 thumbnail — real photos (user request 12/24: «бодит зураг»): a silver paiza / gerege, the messenger's pass of the Mongol Empire
// (museum copy, National Museum of Mongolia; Gary Todd, CC0) standing in the steppe like a signal tower, one rider galloping to it
// (Tengis Bilegsaikhan, CC BY 2.0; the row of spectators at the race is retouched out), both Wikimedia Commons. «Хариулт нь морь, хонх, нэгэн жижиг төмөр хавтанд нуугдаж байгаа» — the opening.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/L017-urtuu/img/', CX = 1588, CY = 312;
const arc = (r, w, o) => [180, 0].map(c => { const p = d => `${(CX + r * Math.cos((c + d) * Math.PI / 180)).toFixed(1)} ${(CY + r * Math.sin((c + d) * Math.PI / 180)).toFixed(1)}`;
  return `<path d="M${p(-40)} A${r} ${r} 0 0 1 ${p(40)}" fill="none" stroke="#FFD75E" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`; }).join('');
THUMBS['L017-urtuu'] = { planet: false, html: () => `
  ${FULL(DIR + 'thumb-steppe-rider.jpg', [330, -440, 1920, 1566], 'filter:brightness(.74) saturate(1.25) contrast(1.22)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(6,14,52,.86) 0%,rgba(16,30,86,.6) 17%,rgba(255,140,40,.42) 27%,rgba(60,34,0,.28) 45%,rgba(10,12,0,.35) 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(620px 520px at ${CX}px ${CY}px,rgba(255,206,96,.62) 0%,rgba(255,150,40,.26) 45%,rgba(255,140,30,0) 78%)"></div>
  <svg class="a" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 0 16px rgba(255,190,60,.95))" width="1920" height="1080">${arc(236, 24, 1)}${arc(326, 24, .86)}${arc(416, 24, .62)}</svg>
  <div class="a" style="left:1330px;top:978px;width:470px;height:70px;border-radius:50%;background:rgba(0,0,0,.6);filter:blur(20px)"></div>
  <div class="a" style="left:1400px;top:14px;width:322px;transform:rotate(6deg);filter:drop-shadow(0 0 26px rgba(255,196,90,.65))"><img src="${DIR}thumb-gerege-cut.webp" style="width:322px;display:block;filter:contrast(1.2) saturate(1.15) brightness(1.06);-webkit-mask-image:linear-gradient(180deg,#000 94%,transparent 99.5%)"></div>
  ${SIDE('8,10,20', 25, 58)}${FOOT('8,10,14', 240, .85)}
  ${LOGO}
  ${COL(86, 214, [['800 жилийн', 138, null, 0], ['өмнөх', 138, null, 2], ['интернэт', 196, '#FFC22E', 2]])}
  ${TAG(92, 884, '30–40 км тутамд шинэ морь', 50, '#FFC22E', '#14110a')}
  ${CREDIT('Gary Todd, CC0 · Tengis Bilegsaikhan, CC BY 2.0 · Wikimedia Commons')}` };
})();
