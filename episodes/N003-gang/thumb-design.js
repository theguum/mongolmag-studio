// N003 thumbnail — Ганг: Трэш метал хамтлагийн гитарчин яаж «Халамцуу салхи»-ыг бичсэн бэ? | Намтар №3
// There is no free photo of Ганг, so no face and no figure here: the hero is a credited stock photo of an electric guitar
// (Wikimedia Commons · Elmschrat · CC BY-SA 4.0), shown whole as a print, not edited or recoloured, with its credit printed under it;
// under it a drawn waveform (decoration, not a recording).  Bottom-right corner kept clear of YouTube's duration badge.
// words: «НАМТАР №3» badge · «Ганг» · «Халамцуу салхи» · pill: «Метал гитарчнаас ая зохиогч»
(() => { const { COL, LOGO, PILL } = __TH;
const SEP = '#D9B57A', SERIES = { name: 'НАМТАР', no: 3, acc: SEP };
const SRC = '../../episodes/N003-gang/img/electric-guitar.jpg', PW = 1920, PH = 1440;
THUMBS['N003-gang'] = { planet: false, mood: [SEP, .24, '72% 44%'], html: () => {
  const bw = 800, bh = bw * PH / PW, bx = 1010, by = 130;
  let bars = ''; const n = 44, wx = 1030, ww = 620, wy = 836, wh = 96;
  for (let i = 0; i < n; i++) { const v = .22 + .78 * Math.abs(Math.sin(i * .47 + .6) * Math.sin(i * .19 + 1.1)), hh = wh * v;
    bars += `<rect x="${(wx + i * ww / n).toFixed(1)}" y="${(wy + (wh - hh) / 2).toFixed(1)}" width="${(ww / n * .56).toFixed(1)}" height="${hh.toFixed(1)}" rx="4" fill="${SEP}" fill-opacity="${(.4 + .55 * v).toFixed(2)}"/>`; }
  return `<div class="a" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;transform:rotate(2.2deg)">
     <div class="a" style="inset:-14px;border-radius:4px;background:#F2EADB;box-shadow:0 40px 110px rgba(0,0,0,.7),0 0 120px rgba(217,181,122,.22)"></div>
     <img class="a" src="${SRC}" style="left:0;top:0;width:${bw}px;height:${bh}px">
     <div class="a" style="left:0;top:${bh + 28}px;width:${bw}px;text-align:center;font-size:23px;font-weight:500;letter-spacing:.02em;color:rgba(246,238,222,.82);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.9)">Зураг: Wikimedia Commons · Elmschrat · CC BY-SA 4.0</div></div>
   <svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><g style="filter:drop-shadow(0 0 10px ${SEP}88)">${bars}</g></svg>
   ${LOGO}
   ${V.badge(92, 208, 27, SERIES)}
   ${COL(86, 306, [['Ганг', 280, SEP, 0], ['Халамцуу салхи', 84, null, 16]])}
   ${PILL(92, 790, 'Метал гитарчнаас ая зохиогч', 40, SEP)}`;
} };
})();
