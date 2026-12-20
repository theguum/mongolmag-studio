// L020 thumbnail — Монгол гэр яагаад дугуй вэ? Хоёр цагт босдог байшингийн нууц
// hero: one ger, "x-ray" cut — the left part wears its white felt cover, the right part shows the frame
//       (khana lattice, uni poles, toono) — the "secret" the video explains
// big words: «Хадаасгүй байшин» (hook: "Хадаас, тоосго, цементгүй байшин", "Хадаасгүй мөртлөө…")
// pill: «Хоёр цагт босно · −40°C-д дулаахан» (hook: "Хоёрхон цагийн дотор босгочихно … хасах дөчин хэмийн хүйтэнд ч дотор нь дулаахан")
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#FFD21A', WOOD = '#E3A25F', DOORC = '#E8762B', BAG = '#D9472B', ROPE = '#8C6B4A', ORN = '#2F5FB3';
const GER = (cx, cy, s, cut) => {
  const R = 260 * s, hw = 150 * s, hr = 125 * s, rt = 46 * s, e = R * .11, yW = cy - hw, yT = yW - hr, et = e * rt / R, xc = cx + cut * R;
  const wallP = `M${cx - R} ${yW} Q${cx} ${yW + 2 * e} ${cx + R} ${yW} L${cx + R} ${cy} Q${cx} ${cy + 2 * e} ${cx - R} ${cy} Z`;
  const nrm = (x1, y1, x2, y2, d) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); return [(x1 + x2) / 2 + dy / L * d, (y1 + y2) / 2 - dx / L * d]; };
  const [qlx, qly] = nrm(cx - R, yW, cx - rt, yT, 10 * s), [qrx, qry] = nrm(cx + rt, yT, cx + R, yW, 10 * s);
  const roofP = `M${cx - R} ${yW} Q${qlx} ${qly} ${cx - rt} ${yT} Q${cx} ${yT + 2 * et} ${cx + rt} ${yT} Q${qrx} ${qry} ${cx + R} ${yW} Q${cx} ${yW + 2 * e} ${cx - R} ${yW} Z`;
  let lat = ''; const H = hw + 3 * e; for (let x = cx - R - H; x < cx + R + 3 * e; x += 30 * s) lat += `M${x} ${cy + 2 * e}L${x + H} ${yW - e}M${x + H} ${cy + 2 * e}L${x} ${yW - e}`;
  let ub = '', uf = ''; for (let i = 0; i < 30; i++) { const th = i / 30 * Math.PI * 2 + Math.PI / 30, sn = Math.sin(th), cs = Math.cos(th);
    const l = `<line x1="${(cx + R * cs).toFixed(1)}" y1="${(yW + e * sn).toFixed(1)}" x2="${(cx + rt * cs).toFixed(1)}" y2="${(yT + et * sn).toFixed(1)}"/>`; if (sn < 0) ub += l; else uf += l; }
  let rp = ''; for (const f of [.34, .6, .84]) rp += `<path d="M${cx - R} ${yW + hw * f} Q${cx} ${yW + hw * f + 2 * e} ${cx + R} ${yW + hw * f}" fill="none"/>`;
  for (const th of [.42, 1.05, 2.09, 2.72]) rp += `<line x1="${cx + rt * Math.cos(th)}" y1="${yT + et * Math.sin(th)}" x2="${cx + R * Math.cos(th)}" y2="${yW + e * Math.sin(th)}"/>`;
  const dw = .3 * R, dh = .76 * hw, dy = cy + e, bx = rt * .42, px = cx + rt * .3;
  let smoke = ''; for (let i = 0; i < 6; i++) { const p = i / 6 + .08; smoke += `<circle cx="${px + 6 * s + Math.sin(i * 2.1) * 10 * s + p * 46 * s}" cy="${yT - 62 * s - p * 190 * s}" r="${(9 + p * 30) * s}" fill="rgba(225,225,232,${(1 - p) * .3})"/>`; }
  return `<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><defs>
     <linearGradient id="tgc" x1="0" x2="1"><stop offset="0" stop-color="#A39C90"/><stop offset=".3" stop-color="#F7F4EE"/><stop offset=".62" stop-color="#ECE7DD"/><stop offset="1" stop-color="#8E877C"/></linearGradient>
     <linearGradient id="tgr" x1="0" x2="1"><stop offset="0" stop-color="#BDB6AA"/><stop offset=".36" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#EFEAE1"/><stop offset="1" stop-color="#A09A8F"/></linearGradient>
     <clipPath id="tgw"><path d="${wallP}"/></clipPath><clipPath id="tgl"><rect x="${cx - R - 40}" y="0" width="${xc - cx + R + 40}" height="1080"/></clipPath>
     <radialGradient id="tgg"><stop offset="0" stop-color="rgba(255,210,26,.30)"/><stop offset="1" stop-color="rgba(255,210,26,0)"/></radialGradient></defs>
    <ellipse cx="${cx}" cy="${cy - hw * .6}" rx="${R * 1.25}" ry="${R * .95}" fill="url(#tgg)"/>
    <ellipse cx="${cx}" cy="${cy + e * .7}" rx="${R * 1.22}" ry="${e * 1.5}" fill="rgba(0,0,0,.45)"/>
    <path d="M${cx - R} ${yW} Q${cx} ${yW - 2 * e} ${cx + R} ${yW}" fill="none" stroke="${WOOD}" stroke-width="${3 * s}" opacity=".6"/>
    <g stroke="${WOOD}" stroke-width="${3.6 * s}" opacity=".6">${ub}</g>
    <rect x="${cx - bx - 5 * s}" y="${yT}" width="${10 * s}" height="${cy + e * .4 - yT}" rx="${3 * s}" fill="${BAG}"/><rect x="${cx + bx - 5 * s}" y="${yT}" width="${10 * s}" height="${cy + e * .4 - yT}" rx="${3 * s}" fill="${BAG}"/>
    <g clip-path="url(#tgw)"><path d="${lat}" stroke="${WOOD}" stroke-width="${4.2 * s}" fill="none" style="filter:drop-shadow(0 0 6px rgba(227,162,95,.5))"/></g>
    <g stroke="${WOOD}" stroke-width="${4.4 * s}" style="filter:drop-shadow(0 0 6px rgba(227,162,95,.5))">${uf}</g>
    <ellipse cx="${cx}" cy="${yT}" rx="${rt}" ry="${et}" fill="none" stroke="${DOORC}" stroke-width="${8 * s}"/>
    <path d="M${cx - rt * .9} ${yT}Q${cx} ${yT - 40 * s} ${cx + rt * .9} ${yT}" fill="none" stroke="${DOORC}" stroke-width="${5 * s}"/>
    <g clip-path="url(#tgl)" style="filter:drop-shadow(0 18px 40px rgba(0,0,0,.55))">
     <path d="${wallP}" fill="url(#tgc)"/><path d="${roofP}" fill="url(#tgr)"/>
     <path d="M${cx - R} ${yW + 10 * s} Q${cx} ${yW + 2 * e + 10 * s} ${cx + R} ${yW + 10 * s}" fill="none" stroke="${ORN}" stroke-width="${13 * s}"/>
     <path d="M${cx - R} ${yW + 10 * s} Q${cx} ${yW + 2 * e + 10 * s} ${cx + R} ${yW + 10 * s}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="${4 * s}" stroke-dasharray="${4 * s} ${10 * s}"/>
     <path d="M${cx - R} ${cy - 16 * s} Q${cx} ${cy + 2 * e - 16 * s} ${cx + R} ${cy - 16 * s}" fill="none" stroke="${BAG}" stroke-width="${8 * s}" opacity=".9"/>
     <g stroke="${ROPE}" stroke-width="${4 * s}">${rp}</g>
     <ellipse cx="${cx}" cy="${yT}" rx="${rt}" ry="${et}" fill="#3b2a1d" stroke="${DOORC}" stroke-width="${5 * s}"/></g>
    <line x1="${xc}" y1="${yT - 30}" x2="${xc}" y2="${cy + 2 * e + 10}" stroke="${GOLD}" stroke-width="5" stroke-dasharray="14 10" style="filter:drop-shadow(0 0 12px ${GOLD})"/>
    <rect x="${cx - dw / 2 - 6 * s}" y="${dy - dh - 6 * s}" width="${dw + 12 * s}" height="${dh + 6 * s}" rx="${4 * s}" fill="#7a3a12"/><rect x="${cx - dw / 2}" y="${dy - dh}" width="${dw}" height="${dh}" rx="${3 * s}" fill="${DOORC}"/>
    <rect x="${cx - dw / 2 + 8 * s}" y="${dy - dh + 8 * s}" width="${dw - 16 * s}" height="${dh - 16 * s}" rx="${2 * s}" fill="none" stroke="${GOLD}" stroke-width="${2.5 * s}" opacity=".85"/>
    <rect x="${px}" y="${yT - 58 * s}" width="${11 * s}" height="${60 * s}" rx="${2 * s}" fill="#5b5b60"/>${smoke}</svg>`;
};
THUMBS['L020-mongol-ger'] = { mood: [GOLD, .18, '72% 46%'], flare: 560, html: () => {
  return `${GER(1440, 800, 1.42, .2)}
   ${LOGO}
   ${COL(88, 250, [['Хадаасгүй', 156, GOLD, 0], ['байшин', 156, null, 8]])}
   ${PILL(92, 812, 'Хоёр цагт босно · −40°C-д дулаахан', 44, GOLD)}`;
} };
})();
