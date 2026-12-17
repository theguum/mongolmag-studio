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
