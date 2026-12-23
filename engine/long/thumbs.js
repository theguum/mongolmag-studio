// YouTube thumbnails for the long videos — design v3, drawn with the engine kit on the 1920×1080 grid.
//   node engine/long/thumb.js episodes/L00N-slug      -> <episode>/thumbnail.png (1280×720)
// Loaded into long.html after the engine script, so MAP, V.*, _GT, RED … are in scope.  Keys = episode folder names.
// House rules: ≤ 5 big words (key word in colour), ONE hero object, one fact in the pill, logo top-left,
// nothing that matters in the bottom-right corner (YouTube prints the duration there).
// Every word and number must be something the video itself says.
// Widths: bold caps run ≈ 0.66–0.74 em per letter (Ж, Ш, М, Д are the wide ones) — check the sheet, don't trust the estimate.
(() => {
const SHD = 'drop-shadow(0 10px 26px rgba(0,0,0,.75))';
// display word: gradient ink + soft colour glow + dark shadow, so it holds over any backdrop
const word = (tx, fs, col) => `<div style="display:flow-root"><div class="bd" style="white-space:nowrap;width:max-content;font-size:${fs}px;line-height:1;${col ? _GT(col, 0) : _WT};filter:${col ? `drop-shadow(0 0 ${Math.round(fs * .13)}px ${col}70) ` : ''}${SHD}">${tx}</div></div>`;
// text column: rows [text | [[text,colour],…], size, colour, marginTop]
const COL = (x, y, rows) => `<div class="a" style="left:${x}px;top:${y}px">${rows.map(([tx, fs, col, mt]) => `<div style="margin-top:${mt || 0}px">${
  Array.isArray(tx) ? `<div style="display:flex;gap:${fs * .27}px">${tx.map(([a, c]) => word(a, fs, c)).join('')}</div>` : word(tx, fs, col)}</div>`).join('')}</div>`;
const LOGO = `<img class="a" src="../../brand/logo/logo-mark.svg" style="left:88px;top:58px;height:96px;filter:drop-shadow(0 4px 18px rgba(0,0,0,.6))">`;
// glass pill with one fact; side 'right' anchors it to the right edge instead
const PILL = (x, y, txt, fs = 46, dot = RED, side = 'left') => `<div class="lg pg" style="${side}:${x}px;top:${y}px;font-size:${fs}px;font-weight:600;gap:${fs * .42}px;padding:${fs * .46}px ${fs * .9}px ${fs * .46}px ${fs * .78}px"><i style="width:${fs * .42}px;height:${fs * .42}px;background:${dot};box-shadow:0 0 ${fs * .5}px ${dot}"></i>${txt}</div>`;
const rimY = x => 6946 - Math.sqrt(6000 * 6000 - (x - 960) * (x - 960));   // planet horizon height at x

window.THUMBS = {
// ---------------------------------------------------------------- L001  Монгол Улс далайд гарцтай байсан бол?
// full-bleed map: Mongolia + the imagined corridor in red, the sea in blue, a ship leaving "our" port
'L001-dalai-garts': { planet: false, html: () => {
  const v = { type: 'merc', box: [[87.7, 41.6], [119.9, 52.1]], rect: [430, 150, 773, 372] };
  const COR = [[115.5, 45.5], [118.2, 46.6], [122.3, 41.4], [122.0, 40.9], [120.9, 40.3], [120.0, 40.6], [118.8, 43.6]];
  const ROUTE = [[121.6, 40.3], [121.1, 38.7], [123.2, 37.3], [124.2, 34.6], [126.3, 32.5], [130, 30.6], [137, 27], [146, 23.2]];
  const P = proj(v), port = P([121.6, 40.3]), ship = P([123.3, 36.9]);
  const map = MAP(v, { [MN]: { fill: RED, stroke: '#fff', sw: 3.5, glow: 50 } }, (P, path) =>
    `<polygon points="${COR.map(ll => P(ll).join(',')).join(' ')}" fill="#FF4A3A" fill-opacity=".78" stroke="#fff" stroke-width="3.5" stroke-dasharray="13 9" stroke-linejoin="round" style="filter:drop-shadow(0 0 22px ${RED})"/>
     <path d="${path({ type: 'LineString', coordinates: ROUTE })}" fill="none" stroke="#e3f1ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 19" opacity=".95"/>
     <circle cx="${port[0]}" cy="${port[1]}" r="13" fill="#fff" style="filter:drop-shadow(0 0 14px #9fd0ff)"/>`,
    50, { land: 'rgba(16,15,20,.93)', sea: 'url(#t1sea)' });
  return `<svg width="0" height="0" style="position:absolute"><defs><radialGradient id="t1sea" gradientUnits="userSpaceOnUse" cx="${port[0] + 110}" cy="${port[1] + 100}" r="880"><stop offset="0" stop-color="#3a8ff8"/><stop offset=".38" stop-color="#1759c6"/><stop offset="1" stop-color="#071f4d"/></radialGradient></defs></svg>
   ${map}
   ${V.emo(ship[0] - 75, ship[1] - 84, 150, '🚢', 1, { bob: 0, glow: 'rgba(170,215,255,.5)' })}
   ${LOGO}
   ${COL(88, 590, [['Далайтай', 176, BLU, 0], ['Монгол?', 176, null, 2]])}
   ${PILL(84, 62, 'Ойрын боомт хүртэл ~1 700 км', 46, BLU, 'right')}`;
} },
// ---------------------------------------------------------------- L002  Мөнгө хэвлээд баяжих уу?
'L002-mungu-hevleh': { mood: ['#FF1F1F', .2, '74% 46%'], flare: 1560, html: () => {
  const NOTE = (x, y, w, rot, blur = 0, op = 1) => { const h = w * .47; return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);opacity:${op};${blur ? `filter:blur(${blur}px);` : ''}border-radius:${w * .05}px;background:linear-gradient(140deg,#fffaf0 0%,#efe6d2 45%,#cdbf9f 100%);box-shadow:0 ${w * .06}px ${w * .14}px rgba(0,0,0,.6),0 0 ${w * .2}px rgba(255,40,20,.18),inset 0 0 0 ${w * .012}px rgba(255,255,255,.75),inset 0 0 0 ${w * .03}px rgba(176,24,18,.62);overflow:hidden">
     <div style="position:absolute;inset:${w * .055}px;border-radius:${w * .028}px;box-shadow:inset 0 0 0 ${Math.max(1.5, w * .006)}px rgba(176,24,18,.35)"></div>
     <div style="position:absolute;left:50%;top:50%;width:${h * .62}px;height:${h * .62}px;margin:${-h * .31}px 0 0 ${-h * .31}px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#ff6a55,#d01208 62%,#8f0a05);box-shadow:0 ${w * .01}px ${w * .03}px rgba(90,0,0,.45),inset 0 ${w * .006}px 0 rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:${h * .42}px;line-height:1">₮</div>
     <div style="position:absolute;left:${w * .085}px;top:${w * .075}px;font-weight:800;font-size:${w * .075}px;line-height:1;color:#a51610;letter-spacing:.02em">20 000</div>
     <div style="position:absolute;right:${w * .085}px;bottom:${w * .075}px;font-weight:800;font-size:${w * .075}px;line-height:1;color:#a51610;letter-spacing:.02em">20 000</div>
     <div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.5),transparent 30%,transparent 70%,rgba(120,90,40,.18))"></div></div>`; };
  return `${NOTE(1196, 196, 170, -24, 3, .8)}${NOTE(1730, 250, 180, 26, 3, .8)}
   ${NOTE(1470, 372, 250, -8)}
   ${V.emo(1370, 40, 400, '🖨️', 1, { bob: 0 })}
   ${NOTE(1300, 474, 290, 14)}${NOTE(1580, 520, 300, -18)}${NOTE(1160, 612, 330, -10)}${NOTE(1690, 668, 300, 24)}
   ${NOTE(1420, 690, 370, 9)}${NOTE(1080, 806, 380, 16)}${NOTE(1500, 872, 430, -12, 1.2)}
   ${LOGO}
   ${COL(88, 214, [['Мөнгө', 196, null, 0], ['хэвлээд', 196, RED, 2], ['баяжих уу?', 128, null, 14]])}
   ${PILL(92, 806, '1$ = 4 200 000 000 000 марк', 44)}`;
} },
// ---------------------------------------------------------------- L003  Допамин чамайг хэрхэн удирддаг вэ?
'L003-dopamin': { mood: ['#3D9BFF', .2, '76% 44%'], flare: 600, html: () => {
  const DOPA = '#3D9BFF';
  const nt = [['❤️', '24 хүн лайк дарлаа'], ['💬', 'Шинэ мессеж (3)'], ['🔥', 'Одоо трэнд боллоо'], ['🎬', 'Чамд таарах видео'], ['📣', 'Шууд дамжуулалт']];
  const phone = `<div class="a" style="left:1322px;top:74px;width:480px;height:950px;transform:rotate(7deg);border-radius:72px;background:linear-gradient(160deg,#111119,#050507);box-shadow:inset 0 0 0 5px rgba(255,255,255,.36),inset 0 0 0 13px #0d0d12,0 50px 110px rgba(0,0,0,.7),0 0 130px rgba(61,155,255,.38);overflow:hidden">
    <div style="position:absolute;left:50%;top:30px;width:150px;height:40px;margin-left:-75px;border-radius:22px;background:#000;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)"></div>
    <div style="position:absolute;left:0;right:0;top:94px;text-align:center;font-weight:300;font-size:112px;line-height:1;letter-spacing:-.02em">9:41</div>
    ${nt.map(([ic, tx], i) => `<div style="position:absolute;left:30px;right:30px;top:${252 + i * 134}px;height:116px;border-radius:30px;background:rgba(255,255,255,.13);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.17);display:flex;align-items:center;gap:20px;padding:0 24px"><div style="font-size:62px;line-height:1">${ic}</div><div style="font-size:31px;font-weight:700;white-space:nowrap">${tx}</div></div>`).join('')}
    <div style="position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,255,255,.1),transparent 34%)"></div></div>`;
  const badge = `<div class="a" style="left:1722px;top:32px;width:176px;height:176px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#FF8A75,#F01408 58%,#B00A04);box-shadow:0 0 70px rgba(255,30,20,.85),0 14px 30px rgba(0,0,0,.5),inset 0 3px 0 rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:78px;letter-spacing:-.03em">99+</div>`;
  return `${phone}${badge}
   ${V.emo(1004, 626, 320, '🧠', 1, { bob: 0, glow: 'rgba(61,155,255,.55)' })}
   ${LOGO}
   ${COL(88, 226, [['Чамайг', 124, null, 0], ['Допамин', 208, DOPA, 6], [[['удирддаг', null], ['?', RED]], 124, null, 14]])}
   ${PILL(92, 800, 'Утсаа өдөрт ~200 удаа шалгадаг', 44)}`;
} },
// ---------------------------------------------------------------- L004  Сингапур хэрхэн баян улс болсон бэ?
'L004-singapur': { mood: ['#FF1F1F', .17, '80% 50%'], flare: 1625, html: () => {
  const base = 872, bh = 600, bx = 1462, bw = 294, sx = 1206, sw = 168;
  const win = 'repeating-linear-gradient(0deg,transparent 0 30px,rgba(60,0,0,.16) 30px 36px),repeating-linear-gradient(90deg,transparent 0 43px,rgba(60,0,0,.16) 43px 49px)';
  const ex = bx - 30, ey = base - bh + 66, dx = 116, dy = -68, dl = Math.hypot(dx, dy), ux = dx / dl, uy = dy / dl;   // arrow end + direction
  return `<div class="a" style="left:1170px;top:${base}px;width:680px;height:3px;border-radius:2px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5) 18%,rgba(255,255,255,.5) 82%,transparent)"></div>
   <div class="a" style="left:${bx}px;top:${base - bh}px;width:${bw}px;height:${bh}px;border-radius:26px 26px 6px 6px;background:${win},linear-gradient(180deg,color-mix(in srgb,${RED} 62%,#fff),${RED} 42%,color-mix(in srgb,${RED} 60%,#000));box-shadow:0 0 90px rgba(255,31,31,.5),inset 0 3px 0 rgba(255,255,255,.5),inset 0 0 0 2px rgba(255,255,255,.14)"></div>
   <div class="a" style="left:${sx}px;top:${base - 13}px;width:${sw}px;height:13px;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,#f0f0f4,#9a9aa4);box-shadow:0 0 24px rgba(255,255,255,.35)"></div>
   <div class="a bd" style="left:${sx - 90}px;width:${sw + 180}px;top:${base - 118}px;text-align:center;font-size:84px;line-height:1;color:#dcdce3;filter:${SHD}">$516</div>
   <div class="a bd" style="left:${sx - 90}px;width:${sw + 180}px;top:${base + 24}px;text-align:center;font-size:46px;line-height:1;color:rgba(255,255,255,.7)">1965</div>
   <div class="a bd" style="left:${bx - 90}px;width:${bw + 180}px;top:${base + 24}px;text-align:center;font-size:46px;line-height:1">2024</div>
   <div class="a" style="left:${bx + bw / 2 - 400}px;width:800px;top:${base - bh - 142}px;display:flex;justify-content:center">${word('$90 700', 118)}</div>
   <svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><path d="M${sx + sw / 2},${base - 140} C${sx + sw / 2 + 4},${base - 380} ${ex - dx},${ey - dy} ${ex},${ey}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 18" opacity=".88"/>
     <polygon points="${ex + ux * 34},${ey + uy * 34} ${ex - uy * 21},${ey + ux * 21} ${ex + uy * 21},${ey - ux * 21}" fill="#fff"/></svg>
   ${LOGO}
   <div class="a" style="left:90px;top:214px;font-size:108px;line-height:1">🇸🇬</div>
   ${COL(88, 348, [['Сингапур', 190, null, 0], [[['яаж', null], ['баяжсан?', RED]], 126, null, 10]])}
   ${PILL(92, 748, 'Ус ч, баялаг ч байгаагүй', 46)}`;
} },
// ---------------------------------------------------------------- L005  Монголчууд яагаад цөөхүүлээ вэ?
'L005-tsuuhun': { mood: ['#FF1F1F', .14, '76% 58%'], flare: 560, html: () => {
  const cx = 1440, cy = 650, a = 410, b = 210, th = 40;
  const pT = [cx, cy - b], pR = [cx + a, cy], pB = [cx, cy + b], pL = [cx - a, cy];
  const at = (u, w) => [pT[0] + u * (pR[0] - pT[0]) + w * (pL[0] - pT[0]), pT[1] + u * (pR[1] - pT[1]) + w * (pL[1] - pT[1])];
  const pts = arr => arr.map(p => p.join(',')).join(' '), dn = p => [p[0], p[1] + th];
  let grid = ''; for (let i = 1; i < 10; i++) { const k = i / 10, a1 = at(k, 0), a2 = at(k, 1), b1 = at(0, k), b2 = at(1, k);
    grid += `<line x1="${a1[0]}" y1="${a1[1]}" x2="${a2[0]}" y2="${a2[1]}"/><line x1="${b1[0]}" y1="${b1[1]}" x2="${b2[0]}" y2="${b2[1]}"/>`; }
  const plot = `<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><defs>
     <linearGradient id="t5top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#43160f"/><stop offset=".55" stop-color="#1f0d0b"/><stop offset="1" stop-color="#130909"/></linearGradient>
     <radialGradient id="t5lit" cx="50%" cy="42%" r="58%"><stop offset="0" stop-color="#ff5a3c" stop-opacity=".34"/><stop offset="1" stop-color="#ff5a3c" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="${cx}" cy="${cy + th + 46}" rx="${a * 1.02}" ry="${b * .7}" fill="rgba(255,40,20,.26)" style="filter:blur(46px)"/>
    <polygon points="${pts([pL, pB, dn(pB), dn(pL)])}" fill="#2c0e0b" stroke="rgba(255,255,255,.4)" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="${pts([pB, pR, dn(pR), dn(pB)])}" fill="#190808" stroke="rgba(255,255,255,.4)" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="${pts([pT, pR, pB, pL])}" fill="url(#t5top)"/><polygon points="${pts([pT, pR, pB, pL])}" fill="url(#t5lit)"/>
    <g stroke="rgba(255,255,255,.12)" stroke-width="1.5">${grid}</g>
    <polygon points="${pts([pT, pR, pB, pL])}" fill="none" stroke="rgba(255,255,255,.88)" stroke-width="4" stroke-linejoin="round" style="filter:drop-shadow(0 0 14px rgba(255,90,70,.85))"/></svg>`;
  const person = (p, e, s) => `<div class="a" style="left:${p[0] - s * .3}px;top:${p[1] - s * .07}px;width:${s * .6}px;height:${s * .14}px;border-radius:50%;background:rgba(0,0,0,.65);filter:blur(7px)"></div><div class="a" style="left:${p[0] - s / 2}px;top:${p[1] - s * .95}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 0 22px rgba(255,255,255,.28))">${e}</div>`;
  const ang = Math.atan2(b, a) * 180 / Math.PI;
  const lab = (p, q, r) => `<div class="a meta" style="left:${(p[0] + q[0]) / 2 - 150}px;top:${(p[1] + q[1]) / 2 + th + 16}px;width:300px;text-align:center;font-size:40px;font-weight:600;letter-spacing:.14em;color:rgba(255,255,255,.88);transform:rotate(${r}deg)">1 км</div>`;
  return `${plot}${lab(pL, pB, ang)}${lab(pB, pR, -ang)}
   ${person(at(.72, .30), '🧍‍♀️', 204)}${person(at(.30, .68), '🧍‍♂️', 204)}
   <div class="a" style="right:92px;top:168px;display:flex;flex-direction:column;align-items:flex-end"><div class="lt" style="font-size:62px;line-height:1;white-space:nowrap;text-shadow:0 4px 24px rgba(0,0,0,.85)">1 км²-т ердөө</div><div style="margin-top:6px">${word('2 хүн', 150, RED)}</div></div>
   ${LOGO}
   ${COL(88, 228, [['Монголчууд', 140, null, 0], ['яагаад', 112, null, 12], ['цөөн?', 250, RED, 0]])}
   ${PILL(92, 808, 'Дэлхийн хамгийн сийрэг улс', 46)}`;
} },
// ---------------------------------------------------------------- L006  Монгол төгрөг яагаад сулардаг вэ?
// the dollar's price in tögrög climbing from 40 to 3 545 — a glowing red line, a banknote at the start
'L006-tugrug': { mood: ['#FF1F1F', .16, '74% 46%'], flare: 560, html: () => {
  const R = [[1992, 40], [1994, 420], [1997, 794], [2008, 1166], [2009, 1437], [2013, 1818], [2014, 1970], [2017, 2378], [2025, 3545]];
  const X = y => 1010 + (y - 1992) / 33 * 700, Y = v => 840 - v / 3545 * 560;
  const d = R.map(([y, v], i) => `${i ? 'L' : 'M'}${X(y).toFixed(1)},${Y(v).toFixed(1)}`).join('');
  const ex = X(2025), ey = Y(3545);
  return `<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080"><defs><linearGradient id="t6a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${RED}" stop-opacity=".42"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></linearGradient></defs>
     <line x1="990" x2="1760" y1="840" y2="840" stroke="rgba(255,255,255,.35)" stroke-width="3"/>
     <path d="${d}L${ex},840L${X(1992)},840Z" fill="url(#t6a)"/>
     <path d="${d}" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 26px ${RED})"/>
     <circle cx="${ex}" cy="${ey}" r="34" fill="${RED}" opacity=".35"/><circle cx="${ex}" cy="${ey}" r="20" fill="#fff" style="filter:drop-shadow(0 0 18px ${RED})"/></svg>
   <div class="a" style="right:120px;top:130px">${word('3 545₮', 132, RED)}</div>
   <div class="a bd" style="left:990px;top:760px;font-size:60px;line-height:1;color:#e8e8ee;filter:${SHD}">40₮</div>
   <div class="a" style="left:1040px;top:250px;font-size:220px;line-height:1;transform:rotate(-12deg);filter:drop-shadow(0 18px 30px rgba(0,0,0,.6))">💵</div>
   ${LOGO}
   ${COL(88, 220, [['Төгрөг', 190, null, 0], ['яагаад', 112, null, 8], ['сулардаг?', 150, RED, 6]])}
   ${PILL(92, 790, '1 доллар: 40₮ → 3 545₮', 46)}`;
} },
// ---------------------------------------------------------------- L007  Хүн яагаад ажлаа хойшлуулдаг вэ?
// the answer the video gives ("not laziness") + the clock that keeps getting pushed to "tomorrow"
'L007-hoishluulah': { mood: ['#FF1F1F', .17, '76% 44%'], flare: 560, html: () => {
  const stamp = `<div class="a bd" style="left:1146px;top:590px;padding:22px 50px 28px;border-radius:30px;font-size:104px;line-height:1;white-space:nowrap;transform:rotate(-8deg);background:radial-gradient(circle at 30% 20%,#FF7A66,#E00000 70%);box-shadow:0 0 90px rgba(255,30,20,.75),0 24px 50px rgba(0,0,0,.55),inset 0 3px 0 rgba(255,255,255,.45)">Маргааш…</div>`;
  return `${V.emo(1210, 96, 580, '⏰', 1, { bob: 0, glow: 'rgba(255,60,40,.45)', extra: 'transform:rotate(10deg)' })}${stamp}
   ${LOGO}
   ${COL(88, 236, [['Залхуурал', 170, null, 0], ['биш', 300, RED, 0]])}
   ${PILL(92, 812, 'Оюутнуудын 80–95% хойшлуулдаг', 44)}`;
} },
// ---------------------------------------------------------------- L008  Улаанбаатар яагаад ийм түгжрэлтэй болсон бэ?
// the number the video opens with (9 km/h at rush hour) over a packed jam of cars
'L008-tugjrel': { mood: ['#FF1F1F', .17, '74% 50%'], flare: 560, html: () => {
  const CARS = [['🚙', '🚕', '🚌', '🚗'], ['🚗', '🚐', '🚙', '🚕'], ['🚌', '🚗', '🚕', '🚙']];
  let jam = '';
  CARS.forEach((row, r) => row.forEach((e, i) => { const s = 150 + r * 26, x = 1090 + i * (s + 14) - r * 46 + (r == 1 ? 50 : 0), y = 400 + r * 138;
    jam += `<div class="a" style="left:${x}px;top:${y + s * .78}px;width:${s}px;height:${s * .16}px;border-radius:50%;background:rgba(0,0,0,.6);filter:blur(8px)"></div><div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1;filter:drop-shadow(0 0 20px rgba(255,60,40,.35))">${e}</div>`; }));
  return `${jam}
   <div class="a" style="right:92px;top:128px;display:flex;flex-direction:column;align-items:flex-end"><div class="lt" style="font-size:54px;line-height:1;white-space:nowrap;text-shadow:0 4px 24px rgba(0,0,0,.85)">Оргил цагийн хурд</div><div style="margin-top:8px">${word('9 км/цаг', 150, RED)}</div></div>
   ${LOGO}
   ${COL(88, 228, [['Улаанбаатар', 124, null, 0], ['яагаад', 112, null, 10], ['түгжирдэг?', 136, RED, 6]])}
   ${PILL(92, 808, 'Гүйж яваа хүний хурдтай тэнцүү', 44)}`;
} },
// ---------------------------------------------------------------- L009  Монголын газар доорх баялаг хэр их вэ?
// Mongolia lit in gold, sparkling mineral points under it; the two giant deposits named
'L009-baylag': { mood: ['#FFB020', .16, '72% 46%'], flare: 560, html: () => {
  const v = { type: 'merc', box: [[87.7, 41.6], [119.9, 52.1]], rect: [960, 250, 880, 470] };
  const PTS = [[[106.86, 43.0], '#FF8A4C', 'ОЮУ ТОЛГОЙ', -26, 52, 'end'], [[105.5, 43.6], '#E6E6F0', 'ТАВАНТОЛГОЙ', -30, -30, 'end'], [[104.07, 49.03], '#FF8A4C', '', 0, 0], [[106.2, 48.75], '#FFD21A', '', 0, 0], [[114.3, 48.4], '#5BE36A', '', 0, 0], [[110.3, 43.9], '#5BE36A', '', 0, 0], [[98.5, 47.2], '#FFD21A', '', 0, 0], [[92.5, 48.6], '#A77BFF', '', 0, 0]];
  const map = MAP(v, { [MN]: { fill: '#F2A516', stroke: '#fff', sw: 3.5, glow: 46 } }, (P) => PTS.map(([ll, c, l, dx, dy, an], i) => {
    const big = i < 2; return PT(P, ll, big ? 40 : 22, c, 30, .45) + PT(P, ll, big ? 17 : 10, '#fff', 18) + (l ? LBL(P, ll, l, dx, dy, 40, '#fff', 1, an, 800) : ''); }).join(''), 50);
  return `${map}
   ${LOGO}
   ${COL(88, 236, [['Монголын', 112, null, 0], ['баялаг', 200, '#FFC21A', 4], ['хэр их вэ?', 118, null, 10]])}
   ${PILL(92, 812, '≈80 төрлийн ашигт малтмал', 44, '#FFC21A')}`;
} },
// ---------------------------------------------------------------- L010  Монгол Улс 2050 онд ямар байх вэ?
// Mongolia glowing blue-green with a giant "2050" over it
'L010-2050': { mood: ['#2F8CFF', .18, '72% 46%'], flare: 560, html: () => {
  const v = { type: 'merc', box: [[87.7, 41.6], [119.9, 52.1]], rect: [960, 270, 880, 470] };
  const map = MAP(v, { [MN]: { fill: '#2F6BFF', stroke: '#fff', sw: 3.5, glow: 46 } }, (P) => PT(P, [106.92, 47.92], 34, '#3BD16F', 30, .45) + PT(P, [106.92, 47.92], 14, '#fff', 18), 50);
  return `${map}
   <div class="a" style="left:1060px;top:400px;width:700px;text-align:center"><div style="display:inline-block">${word('2050', 250, '#FFD21A')}</div></div>
   ${LOGO}
   ${COL(88, 236, [['Монгол Улс', 120, null, 0], ['ямар', 200, '#FFD21A', 4], ['байх вэ?', 130, null, 10]])}
   ${PILL(92, 812, '≈4.5 сая хүн · илүү халуун · зэс, нар', 42, '#3BD16F')}`;
} },
'L011-ezent-guren': { mood: ['#E5484D', .18, '70% 46%'], flare: 560, html: () => {
  const v = { type: 'merc', box: [[27, 18], [142, 59]], rect: [1000, 280, 900, 460] };
  const Y_OUT=[[90,58],[105,57],[120,55],[135,54],[140,48],[135,44],[131,42.5],[129.5,41],[129,37],[129,35],[126,34.5],[126.5,37.5],[124.5,40],[121.5,39],[118,39],[119,37.5],[122.5,37],[119.5,35],[121.5,31.5],[122,30],[120,27],[119,25],[116,23],[113,22],[110,20.5],[108,21.5],[103,22.5],[98,25],[92,28],[86,29],[80,31]];
  const YU=[...Y_OUT,[80,36],[90,40],[92,46],[88,50]], CH=[[80,36],[74,36.5],[68,36],[64,37.5],[61,41.5],[62,43.5],[68,45],[75,47],[82,48],[88,50],[92,46],[90,40]], IL=[[34,41.8],[40,41.3],[45,42],[49,41.5],[49.5,37.6],[54,37],[57,39.5],[61,41.5],[64,37.5],[68,36],[66,31],[62,29],[61,25.5],[57,27],[52,27.8],[49,30],[47,31.5],[44,33],[41,35],[39,36.5],[36,37],[32,37],[30,38.5],[31,40.5]], GH=[[28.5,45.5],[27,48.5],[30,52],[31,56],[35,58.5],[45,60],[60,60],[75,59],[90,58],[88,50],[82,48],[75,47],[68,45],[62,43.5],[59,44],[55,45],[52,46.5],[49,46],[47,44.5],[48,42.5],[49,41.5],[45,42],[40,43.5],[37.5,45],[36,45.2],[33.5,44.6],[33,46],[30.5,46.3]];
  const map = MAP(v, {}, (P) => POLY(P, YU, '#E5484D', '#fff', .9, 3) + POLY(P, GH, '#FFD21A', '#fff', .9, 3) + POLY(P, CH, '#3BD16F', '#fff', .9, 3) + POLY(P, IL, '#A77BFF', '#fff', .9, 3), 110);
  return `${map}
   ${LOGO}
   ${COL(88, 236, [['Эзэнт гүрэн', 112, null, 0], ['яагаад', 200, '#FFD21A', 4], ['задарсан бэ?', 112, null, 10]])}
   ${PILL(92, 812, '24 сая км² → дөрвөн улс', 44, '#E5484D')}`;
} },
'L012-chingis-bulsh': { mood: ['#FFD21A', .16, '72% 46%'], flare: 560, html: () => {
  const v = { type: 'merc', box: [[87.7, 41.6], [119.9, 52.1]], rect: [960, 270, 880, 470] };
  const map = MAP(v, { [MN]: { fill: '#2F6BFF', stroke: '#fff', sw: 3.5, glow: 46 } }, (P) => PT(P, [109, 48.75], 120, '#FFD21A', 40, .4), 50);
  return `${map}
   <div class="a" style="left:1330px;top:215px;width:400px;text-align:center"><div style="display:inline-block">${word('?', 330, '#FFD21A')}</div></div>
   ${LOGO}
   ${COL(88, 236, [['Чингис хааны', 108, null, 0], ['булш', 230, '#FFD21A', 4], ['хаана вэ?', 130, null, 10]])}
   ${PILL(92, 812, '800 жил · хиймэл дагуул ч олоогүй', 42, '#E5484D')}`;
} },
'L013-govi-uleg': { mood: ['#FF8A3D', .2, '72% 46%'], flare: 560, html: () => {
  return `${V.emo(1300, 220, 540, '🦖', 1, { bob: 0, glow: 'rgba(255,138,61,.3)' })}${V.emo(1130, 640, 200, '🥚', 1, { bob: 0 })}
   ${LOGO}
   ${COL(88, 236, [['Монголын говь', 104, null, 0], ['үлэг гүрвэл', 158, '#FFD21A', 4], ['яагаад олон бэ?', 100, null, 10]])}
   ${PILL(92, 812, 'Анхны өндөг · Велоцираптор · Аварга гар', 40, '#FF8A3D')}`;
} },
'L014-takhi': { mood: ['#FFD21A', .18, '72% 46%'], flare: 560, html: () => {
  return `${V.emo(1280, 230, 560, '🐴', 1, { bob: 0, glow: 'rgba(255,210,26,.3)' })}
   ${LOGO}
   ${COL(88, 236, [['Устсан тахь', 128, null, 0], ['яаж эргэж', 150, '#FFD21A', 4], ['ирсэн бэ?', 150, '#FFD21A', 6]])}
   ${PILL(92, 812, '1969: 0  →  өнөөдөр ≈1000', 44, '#FFD21A')}`;
} },
'L015-kirill': { mood: ['#FFD21A', .18, '72% 46%'], flare: 560, html: () => {
  return `<div class="a bd" style="left:1180px;top:250px;width:560px;height:560px;border-radius:110px;display:flex;align-items:center;justify-content:center;font-size:330px;line-height:1;text-transform:none;color:#FFD21A;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 6px #FFD21A,0 0 120px rgba(255,210,26,.35)">Өү</div>
   ${LOGO}
   ${COL(88, 236, [['Яагаад', 128, null, 0], ['кирилл', 190, '#FFD21A', 4], ['үсэг вэ?', 150, '#FFD21A', 6]])}
   ${PILL(92, 812, '1941: 2 сарын дотор 2 шийдвэр', 44, '#FFD21A')}`;
} },
'L016-baruun-zuun-gar': { mood: ['#FFD21A', .18, '72% 46%'], flare: 560, html: () => {
  return `<div class="a bd" style="left:1240px;top:270px;width:520px;height:520px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:300px;line-height:1;color:#FFD21A;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 6px #FFD21A,0 0 120px rgba(255,210,26,.35)">←?</div>
   ${LOGO}
   ${COL(88, 236, [['Зүүнгар', 190, '#FFD21A', 0], ['яагаад', 128, null, 4], ['баруунд вэ?', 140, '#FFD21A', 6]])}
   ${PILL(92, 812, 'Зүүн гар · баруун гар: 2000 жилийн ёс', 44, '#FFD21A')}`;
} },
'L017-urtuu': { mood: ['#FFD21A', .2, '72% 46%'], flare: 560, html: () => {
  return `<div class="a" style="left:1180px;top:250px;width:620px;height:560px;font-size:400px;line-height:1;text-align:center">🏇</div>
   ${LOGO}
   ${COL(88, 236, [['800 жилийн', 120, null, 0], ['өмнөх', 120, null, 4], ['ИНТЕРНЭТ', 180, '#FFD21A', 6]])}
   ${PILL(92, 812, 'Өртөө: 30–40 км тутамд шинэ морь', 44, '#FFD21A')}`;
} },
};

// helpers for per-episode designs in episodes/<ep>/thumb-design.js (loaded by thumb.js after this file):
//   (() => { const { COL, LOGO, PILL, word, SHD, rimY } = __TH; THUMBS['L0NN-slug'] = { mood, flare, html: () => `…` }; })();
// real-photo thumbnails (12/24): photo full-bleed, dark side behind the words, solid tag instead of the glass pill (still legible
// at phone size), credit bottom LEFT because YouTube prints the duration over the bottom-right corner.
const FULL = (src, box, css = '') => `<img class="a" src="${src}" style="left:${box[0]}px;top:${box[1]}px;width:${box[2]}px;height:${box[3]}px;${css}">`;
const SIDE = (ink = '10,11,13', a = 26, b = 66, side = 'left') => `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(${side == 'left' ? 90 : 270}deg,rgb(${ink}) 0%,${
  [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1].map(t => `rgba(${ink},${(.985 * (1 - t * t * (3 - 2 * t))).toFixed(3)}) ${(a + (b - a) * 1.18 * t).toFixed(1)}%`).join(',')})"></div>`;   // eased, so no seam shows on a bright sky
const FOOT = (ink = '10,11,13', h = 300, o = .82) => `<div class="a" style="left:0;top:${1080 - h}px;width:1920px;height:${h}px;background:linear-gradient(180deg,rgba(${ink},0),rgba(${ink},${o}))"></div>`;
const TAG = (x, y, txt, fs = 54, bg = '#FFC22E', ink = '#111216') => `<div class="a" style="left:${x}px;top:${y}px;background:${bg};color:${ink};font-weight:800;font-size:${fs}px;line-height:1;letter-spacing:-.01em;white-space:nowrap;padding:${fs * .32}px ${fs * .46}px ${fs * .34}px;border-radius:${fs * .24}px;box-shadow:0 14px 34px rgba(0,0,0,.5)">${txt}</div>`;
const CREDIT = (txt, x = 92, y = 1018) => `<div class="a" style="left:${x}px;top:${y}px;font-size:23px;font-weight:500;color:rgba(240,240,236,.86);white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.95)">Зураг: ${txt}</div>`;
window.__TH = { word, COL, LOGO, PILL, SHD, rimY, FULL, SIDE, FOOT, TAG, CREDIT };

// draw one thumbnail on the engine page (engine/long/thumb.js takes the screenshot)
window.__thumb = key => { const d = THUMBS[key]; if (!d) return false;
  GT = d.t ?? 3; _ambient(GT);
  for (const id of ['hdr', 'cap', 'wipe', 'prev']) document.getElementById(id).style.display = 'none';
  document.getElementById('planet').style.display = d.planet === false ? 'none' : '';
  const fl = document.getElementById('flare'), fx = d.flare ?? _FX;
  fl.style.display = d.planet === false || d.flare === false ? 'none' : '';
  fl.style.transform = `translate(${fx}px,${rimY(fx)}px) rotate(${Math.asin((fx - 960) / 6000) * 180 / Math.PI}deg)`;
  const md = document.getElementById('mood');
  md.style.background = d.mood ? `radial-gradient(70% 78% at ${d.mood[2] || '72% 46%'},${d.mood[0]},transparent 72%)` : 'none'; md.style.opacity = d.mood ? d.mood[1] : 0;
  const st = document.getElementById('stage'); st.style.opacity = 1; st.style.transform = 'none'; st.innerHTML = _emo(d.html());
  return true; };
})();
