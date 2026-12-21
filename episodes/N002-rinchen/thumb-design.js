// N002 thumbnail — Бямбын Ринчен: Сталины хөшөө байсан газарт яагаад түүний хөшөөг босгосон бэ? | Намтар №2
// hero: the 2010 photo of his statue in front of the old National Library building (Wikimedia Commons, public domain: PD-self, FoP-Mongolia),
// shown as a print, whole (nothing cropped), not edited or recoloured, with its credit printed under it.
// Bottom edge kept clear of YouTube's duration badge.  Next to it: a dashed line-art pedestal for the Stalin statue that stood there (no likeness).
// words: «НАМТАР №2» badge · «Бямбын Ринчен» · pill: «Сталины хөшөө байсан газарт»
(() => { const { COL, LOGO, PILL } = __TH;
const SEP = '#D9B57A', SERIES = { name: 'НАМТАР', no: 2, acc: SEP };
const SRC = '../../episodes/N002-rinchen/img/statue-2010.jpg', PW = 960, PH = 2191;
THUMBS['N002-rinchen'] = { planet: false, mood: [SEP, .22, '72% 44%'], html: () => {
  // the whole photo: box height bh, width from the file's own aspect; right edge kept at x=1820
  const bh = 820, bw = bh * PW / PH, bx = 1820 - bw, by = 92;
  // ghost pedestal (same outline as the video's line art), dashed, left of the photo
  const cx = 1190, b = 880, s = 1.25, P = 'rgba(238,223,194,.62)';
  const ped = `<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><g fill="none" stroke="${P}" stroke-width="4" stroke-dasharray="9 12" stroke-linejoin="round" stroke-linecap="round">
    <rect x="${cx - 58 * s}" y="${b - 150 * s}" width="${116 * s}" height="${136 * s}" rx="3"/><rect x="${cx - 80 * s}" y="${b - 14 * s}" width="${160 * s}" height="${14 * s}"/><rect x="${cx - 70 * s}" y="${b - 164 * s}" width="${140 * s}" height="${14 * s}"/>
    <path d="M${cx - 36 * s},${b - 164 * s} L${cx - 44 * s},${b - 318 * s} Q${cx},${b - 346 * s} ${cx + 44 * s},${b - 318 * s} L${cx + 36 * s},${b - 164 * s} Z"/><circle cx="${cx}" cy="${b - 372 * s}" r="${27 * s}"/></g>
    <path d="M${cx + 150},${b - 240} L${bx - 60},${b - 240}" stroke="${SEP}" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round" style="filter:drop-shadow(0 0 8px ${SEP})"/>
    <path d="M${bx - 60},${b - 240} l-24,-16 M${bx - 60},${b - 240} l-24,16" stroke="${SEP}" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
  return `${ped}
   <div class="a" style="left:${cx - 200}px;top:${b + 18}px;width:400px;text-align:center"><div style="display:inline-block;font-size:44px;font-weight:800;letter-spacing:.1em;color:#FF5A4A;text-shadow:0 0 24px rgba(255,60,40,.55),0 4px 14px rgba(0,0,0,.8)">СТАЛИН</div></div>
   <div class="a" style="left:${(bx - 14).toFixed(1)}px;top:${by - 14}px;width:${(bw + 28).toFixed(1)}px;height:${bh + 28}px;border-radius:4px;background:#F2EADB;box-shadow:0 40px 110px rgba(0,0,0,.7),0 0 120px rgba(217,181,122,.22)"></div>
   <img class="a" src="${SRC}" style="left:${bx.toFixed(1)}px;top:${by}px;width:${bw.toFixed(1)}px;height:${bh}px">
   <div class="a" style="left:${(bx + bw / 2 - 300).toFixed(1)}px;top:${by + bh + 26}px;width:600px;text-align:center;font-size:23px;font-weight:500;letter-spacing:.02em;color:rgba(246,238,222,.8);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.9)">Зураг: Wikimedia Commons · нийтийн өмч</div>
   ${LOGO}
   ${V.badge(92, 208, 27, SERIES)}
   ${COL(86, 318, [['Бямбын', 178, null, 0], ['Ринчен', 178, SEP, 6]])}
   ${PILL(92, 742, 'Сталины хөшөө байсан газарт', 40, SEP)}`;
} };
})();
