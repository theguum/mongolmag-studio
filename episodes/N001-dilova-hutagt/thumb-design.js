// N001 thumbnail — Дилова хутагт: Монгол хутагт яаж Америкт очсон бэ? | Намтар №1
// hero: the 1960 photo by Owen Lattimore (© American Center for Mongolian Studies), shown as a print, not edited or recoloured.
// It is cropped above its © corner (that corner would sit under YouTube's duration badge), so the credit is printed under it.
// words: «НАМТАР №1» badge · «Дилова хутагт» · pill: «Америкт амьдарсан монгол хутагт»
(() => { const { COL, LOGO, PILL } = __TH;
const SEP = '#D9B57A', SERIES = { name: 'НАМТАР', no: 1, acc: SEP };
const SRC = '../../episodes/N001-dilova-hutagt/photo-1960.png', PW = 1904, PH = 2048;
THUMBS['N001-dilova-hutagt'] = { planet: false, mood: [SEP, .22, '72% 44%'], html: () => {
  // crop window in photo fractions (x0,x1,y0,y1): head to hands, © corner (y > 0.96) left out
  const c = [0.06, 0.94, 0.02, 0.84], bx = 958, by = 104, bw = 862, bh = bw * ((c[3] - c[2]) * PH) / ((c[1] - c[0]) * PW);
  const iw = bw / (c[1] - c[0]), ih = iw * PH / PW;
  return `<div class="a" style="left:${bx - 14}px;top:${by - 14}px;width:${bw + 28}px;height:${bh + 28}px;border-radius:4px;background:#F2EADB;box-shadow:0 40px 110px rgba(0,0,0,.7),0 0 120px rgba(217,181,122,.22)"></div>
   <div class="a" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh.toFixed(1)}px;overflow:hidden;background:#111">
     <img src="${SRC}" style="position:absolute;left:${(-c[0] * iw).toFixed(1)}px;top:${(-c[2] * ih).toFixed(1)}px;width:${iw.toFixed(1)}px;height:${ih.toFixed(1)}px"></div>
   <div class="a" style="left:${bx - 14}px;top:${(by + bh + 26).toFixed(1)}px;font-size:23px;font-weight:500;letter-spacing:.02em;color:rgba(246,238,222,.8);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.9)">Гэрэл зураг: Оуэн Латтимор, 1960 · © ACMS</div>
   ${LOGO}
   ${V.badge(92, 208, 27, SERIES)}
   ${COL(86, 318, [['Дилова', 178, SEP, 0], ['хутагт', 178, null, 6]])}
   ${PILL(92, 742, 'Америкт амьдарсан монгол хутагт', 40, SEP)}`;
} };
})();
