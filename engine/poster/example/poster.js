// Загвар: posters/<event>/poster.js болгож хуулаад агуулга, байрлалаа тааруулна (engine/poster/README.md).
// Хэмжээс бүгд 1080px өргөнтэй зохиомжийн px. Зургууд: cut/hero.png, layers/g1-red.png …, layers/logo-venue.png …
const CONTENT = {
  title: 'ARTIST NAME', script: 'Birthday', sub: 'CELEBRATION',
  guestsLabel: 'SPECIAL GUEST ARTISTS',
  guests: ['GUEST 01', 'GUEST 02', 'GUEST 03', 'GUEST 04', 'GUEST 05', 'GUEST 06'],
  dateBig: 'SATURDAY, 01', dateSmall: 'JANUARY',
  resLabel: 'RESERVATION', phones: ['0000-0000', '0000-0000'],
  addrLabel: 'ADDRESS', address: ['VENUE NAME · DISTRICT · STREET', 'CITY, COUNTRY'],
};
// толгойн төв (x,y) ба өндөр (h) — тасдсан зургийн өргөн/өндрийн хувиар (зураг бүрт хэмжиж бичнэ)
const HEADS = {
  hero: { x: .49, y: .19, h: .165 }, g1: { x: .50, y: .19, h: .22 }, g2: { x: .51, y: .20, h: .26 }, g3: { x: .32, y: .17, h: .27 },
  g4: { x: .50, y: .22, h: .20 }, g5: { x: .40, y: .12, h: .18 }, g6: { x: .53, y: .165, h: .21 },
};
const POSTER = { name: 'event', content: CONTENT, heads: HEADS, variants: {} };

/* ---------- 4:5 улаан: гол дүр голд, зочид эргэн тойронд ---------- */
POSTER.variants['4x5-red'] = {
  template: 'collage', w: 1080, h: 1350, tone: 'red',
  bg: { cy: 28 },
  halftone: [{ mask: 'radial-gradient(60% 45% at 88% 10%,#000 0%,transparent 100%)', op: .9 }, { mask: 'radial-gradient(55% 40% at 8% 30%,#000 0%,transparent 100%)', op: .7 }],
  people: [   // арын эгнээнээс урагш: сүүлд бичсэн нь дээр нь гарна
    { id: 'g5', x: 318, y: 36, h: 740 },
    { id: 'g2', x: 792, y: 30, h: 690 },
    { id: 'g3', x: 178, y: 318, h: 640 },
    { id: 'g6', x: 948, y: 330, h: 700 },
    { id: 'g1', x: 122, y: 548, h: 640 },
    { id: 'g4', x: 952, y: 520, h: 700 },
  ],
  hero: { x: 534, y: 190, h: 1000 },
  fade: 'transparent 56%,rgba(0,0,0,.5) 70%,rgba(0,0,0,.9) 83%,#000 92%',
  grain: { op: .5 },
  shade: [{ x: 540, y: 846, w: 1200, h: 400, op: .42 }],
  lock: { x: 540, y: 712, w: 880, script: { font: 'Whisper' } },
  guests: { x: 80, y: 1090, w: 480 },
  date: { x: 648, y: 1084, w: 352 },
  info: { x: 80, y: 1252 },
  logos: [{ name: 'venue', x: 540, y: 34, h: 62, center: 1 }, { name: 'sponsor1', x: 648, y: 1236, h: 74 }, { name: 'sponsor2', x: 872, y: 1230, h: 80 }],
};

/* ---------- 4:5 хар-цагаан: зочид хар-цагаан «тамга», гол дүр өнгөтэй ---------- */
POSTER.variants['4x5-mono'] = {
  template: 'collage', w: 1080, h: 1350, tone: 'mono',
  bg: { cy: 26 },
  halftone: [{ mask: 'radial-gradient(60% 45% at 10% 8%,#000 0%,transparent 100%)', color: 'rgba(0,0,0,.20)', op: .9 }, { mask: 'radial-gradient(55% 40% at 95% 34%,#000 0%,transparent 100%)', color: 'rgba(0,0,0,.20)', op: .8 }],
  people: [
    { id: 'g2', x: 300, y: 28, h: 690 },
    { id: 'g3', x: 800, y: 20, h: 720 },
    { id: 'g6', x: 130, y: 322, h: 700 },
    { id: 'g5', x: 962, y: 330, h: 720 },
    { id: 'g4', x: 122, y: 520, h: 700 },
    { id: 'g1', x: 958, y: 548, h: 640 },
  ],
  hero: { x: 534, y: 190, h: 1000, sha: .7 },
  fade: 'transparent 50%,rgba(0,0,0,.42) 62%,rgba(0,0,0,.88) 78%,#000 90%',
  grain: { op: .45 },
  shade: [{ x: 540, y: 840, w: 1200, h: 420, op: .62, mid: .645 }],   // цайвар дэвсгэр дээр цагаан гарчиг уншигдахын тулд
  lock: { x: 540, y: 712, w: 880, script: { font: 'Whisper' }, sha: .75, sh: 26 },
  guests: { x: 80, y: 1090, w: 480 },
  date: { x: 648, y: 1084, w: 352 },
  info: { x: 80, y: 1252 },
  logos: [{ name: 'venue', x: 540, y: 34, h: 62, center: 1, filter: 'brightness(0)', op: .92 }, { name: 'sponsor1', x: 648, y: 1236, h: 74 }, { name: 'sponsor2', x: 872, y: 1230, h: 80 }],
};

/* ---------- 1:1 улаан: налуу зурвасууд, голд нь гол дүр өнгөтэй ---------- */
POSTER.variants['1x1-red'] = {
  template: 'lineup', w: 1080, h: 1080, tone: 'red',
  bg: { cy: 20, ry: 90 },
  halftone: [{ mask: 'radial-gradient(70% 50% at 85% 8%,#000 0%,transparent 100%)', op: .9 }],
  strip: {
    x0: -62, y: 348, h: 476, gap: 9, slant: 92, head: 128, hy: 150, bg: '#0a0102',
    heroBg: 'radial-gradient(90% 70% at 50% 30%,#ff2a30 0%,#c90d14 55%,#5a0206 100%)',
    items: [
      { id: 'g1', w: 132 }, { id: 'g5', w: 132 }, { id: 'g2', w: 132 },
      { id: 'hero', w: 226, hero: 1, head: 168, hy: 158, dy: -22, dh: 44 },
      { id: 'g3', w: 132 }, { id: 'g6', w: 132 }, { id: 'g4', w: 132 },
    ],
  },
  // дээд хэсгийг харлуулна: улаан гарын үсэг улаан дэвсгэр дээр уншигдахгүй (эсвэл under-ийг аваад script.color:'#160002')
  under: [`<div class="fill" style="background:linear-gradient(180deg,rgba(8,0,1,.9) 0%,rgba(30,0,3,.72) 14%,rgba(60,0,5,.35) 26%,transparent 36%)"></div>`],
  fade: 'transparent 70%,rgba(0,0,0,.55) 80%,#000 93%',
  grain: { op: .5 },
  lock: { x: 540, y: 44, w: 950, script: { font: 'Whisper', dy: 44 }, sub: { dy: 232, size: 46, track: '.48em', dx: 12 } },
  guests: { x: 62, y: 852, w: 470, size: 39 },
  date: { x: 664, y: 846, w: 354 },
  info: { x: 62, y: 1000, vs: 12.6 },
  logos: [{ name: 'venue', x: 606, y: 1003, h: 44 }, { name: 'sponsor1', x: 784, y: 990, h: 66 }, { name: 'sponsor2', x: 924, y: 986, h: 70 }],
};

/* ---------- 9:16 story: 4:5 улаан найрлага, story-ийн аюулгүй бүсэд (дээд/доод ~250px-д бичвэргүй) ---------- */
POSTER.variants['9x16-story'] = {
  template: 'collage', w: 1080, h: 1920, tone: 'red',
  bg: { cy: 30, ry: 70 },
  halftone: [{ mask: 'radial-gradient(60% 40% at 88% 12%,#000 0%,transparent 100%)', op: .9 }, { mask: 'radial-gradient(55% 36% at 8% 34%,#000 0%,transparent 100%)', op: .7 }],
  people: [
    { id: 'g5', x: 312, y: 286, h: 800 },
    { id: 'g2', x: 800, y: 280, h: 745 },
    { id: 'g3', x: 172, y: 590, h: 690 },
    { id: 'g6', x: 956, y: 604, h: 750 },
    { id: 'g1', x: 116, y: 836, h: 690 },
    { id: 'g4', x: 960, y: 806, h: 750 },
  ],
  hero: { x: 520, y: 448, h: 1057 },
  fade: 'transparent 54.4%,rgba(0,0,0,.5) 64.2%,rgba(0,0,0,.9) 73.3%,#000 79.7%',
  grain: { op: .5 },
  shade: [{ x: 540, y: 1146, w: 1200, h: 430, op: .42 }],
  lock: { x: 540, y: 1000, w: 930, script: { font: 'Whisper' } },
  guests: { x: 80, y: 1392, w: 500, size: 43 },
  date: { x: 632, y: 1386, w: 368 },
  info: { x: 80, y: 1578 },
  logos: [{ name: 'venue', x: 540, y: 196, h: 72, center: 1 }, { name: 'sponsor1', x: 640, y: 1560, h: 78 }, { name: 'sponsor2', x: 868, y: 1554, h: 84 }],
};

/* ════════ Дуо хэв маяг: цайвар цаас + уран зураас + хоёр өнгийн (gradient map) хөрөг ════════
   Гол дүрийн доод бие дугуй «бөмбөлөг» болж, дотор нь зочид; гарчиг баруун дээд буланд (эхний үсэг уран бичгээр).
   Тааруулах дараалал: 1) fig.x/y/head — толгойн байрлал · 2) fig.circle — мөрний ирмэгтэй нийлэхээр (top = нийлэх y, fill = дугуйг бүтэн дүүргэх y)
   3) inner.people — толгойн төвөөр · 4) swashes — [x, y, өргөн] цэгүүд; гарчиг, нүүрийг дайрахгүй · 5) --scale 1-ээр үзээд 2×-ээр шалгана. */
const [DAY, DAYNUM] = CONTENT.dateBig.split(', ');
const INK = '#2a1b19', HAIR = { a: 35, k: .85 };   // HAIR: нарийн зураас (өргөн үзэгний нөлөө их)
POSTER.variants['4x5-duo'] = {
  template: 'duo', w: 1080, h: 1350, paper: '#ece8e2', ink: INK, pen: { a: 35, k: .5 },
  // duo: { stops: [[0,'#0b1020'],[.5,'#2447b8'],[1,'#e8f0ff']] }   // өөр өнгө хэрэгтэй бол (анхдагч: улаан)
  swashes: [
    { layer: 'back', pts: [[-60, 420, 10], [40, 250, 70], [230, 95, 120], [470, 25, 100], [720, -10, 50], [930, -40, 10]] },
    { layer: 'back', pen: HAIR, pts: [[-30, 650, 8], [50, 490, 16], [200, 360, 22], [350, 290, 16], [470, 265, 6]] },
    { layer: 'mid', pts: [[1140, 455, 14], [1020, 500, 70], [850, 620, 118], [650, 800, 132], [450, 960, 120], [260, 1050, 92], [90, 1080, 52], [-50, 1072, 10]] },
    { layer: 'back', pts: [[900, 1260, 50], [1010, 1080, 92], [1066, 860, 80], [1100, 680, 36], [1125, 570, 8]] },
  ],
  fig: { id: 'hero', ar: 1320 / 1648, x: 505, y: 206, head: 300, circle: { cx: 518, cy: 852, r: 475, top: 640, fill: 720 } },   // ar = cut/hero.png-ийн өргөн/өндөр
  inner: {
    from: 500, to: 650, dark: .8, head: 120, f0: 60, f1: 100,
    glow: [{ x: 518, y: 820, rx: 560, ry: 430, op: .7 }],
    people: [   // арын эгнээ, дараа нь урд эгнээ
      { id: 'g5', x: 248, y: 722 }, { id: 'g2', x: 518, y: 708, head: 126 }, { id: 'g6', x: 792, y: 726 },
      { id: 'g1', x: 236, y: 906, head: 138 }, { id: 'g3', x: 518, y: 912, head: 138 }, { id: 'g4', x: 808, y: 902, head: 138 },
    ],
    haze: [{ from: 1060, to: 1185, op: .6, v: 0 }],
  },
  band: { y: 1180 },
  title: {
    x: 866, y: 92, size: 76, maxW: 330, accent: '#b3160f', subW: 300,   // maxW: урт нэр баруун захаас гарахгүйгээр өөрөө жижгэрнэ
    initial: { mr: .05 },   // уран эхний үсэг: font (анхдагч 'Imperial Script'), k (хэмжээ), dx/dy (шилжилт), mr (дараагийн үсэг хүртэлх зай) — үсэг бүрт нүдээр тааруулна
    date: [{ t: DAY, size: 15, track: '.62em', weight: 700, color: INK }, { t: `${DAYNUM} ${CONTENT.dateSmall}`, w: 300, track: '.02em', gap: 9 }],
  },
  guests: { x: 60, y: 1206, w: 450, size: 38, ink: 'color:#f6f2ec', lc: '#ff5a36' },
  info: { x: 574, y: 1208, vs: 11.6, ls: 17.5 },
  logos: [{ name: 'venue', x: 866, y: 410, h: 40, center: 1, filter: 'brightness(0)', op: .88 }, { name: 'sponsor1', x: 806, y: 1272, h: 50 }, { name: 'sponsor2', x: 934, y: 1266, h: 58 }],
};
