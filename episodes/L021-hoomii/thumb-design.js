// L021 thumbnail — Хөөмий: нэг хүн яаж хоёр дуугаар дуулдаг вэ?
// hero: one head in profile, two sounds leaving the mouth (thin gold whistle + thick violet drone)
// big words: «Нэг хүн · ХОЁР ДУУ?» (the opening question) · pill: UNESCO 2010 (said in chapter 6)
(() => { const { COL, LOGO, PILL } = __TH;
const GOLD = '#FFD21A', VIO = '#A77BFF';
const wave = (x, y, w, amp, cyc, n = 260) => { let d = ''; for (let q = 0; q <= n; q++) { const u = q / n; d += (q ? 'L' : 'M') + (x + u * w).toFixed(1) + ',' + (y + amp * Math.sin(2 * Math.PI * u * cyc)).toFixed(1); } return d; };
THUMBS['L021-hoomii'] = { mood: [GOLD, .2, '72% 46%'], flare: 560, html: () => {
  const sc = .8, ox = 880, oy = 236;            // head box 600×760 → screen
  const mx = ox + 486 * sc, my = oy + 462 * sc;  // lips
  return `<div class="a" style="left:1000px;top:250px;width:760px;height:620px;border-radius:50%;background:radial-gradient(closest-side,rgba(167,123,255,.28),rgba(255,210,26,.10) 60%,transparent)"></div>
   <svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">
    <g transform="translate(${ox} ${oy}) scale(${sc})">
     <path d="M300,20 C160,20 70,110 70,260 C70,360 110,430 150,480 L175,600 L180,760 L400,760 L395,610 C400,575 420,560 455,552 C485,548 500,530 498,505 C497,490 488,482 480,478 C492,470 494,458 484,450 L470,447 C488,440 494,428 486,418 C480,410 482,402 490,396 C515,388 528,372 516,356 C505,330 490,300 480,270 C478,250 486,230 478,210 C460,100 390,20 300,20 Z" fill="rgba(255,255,255,.10)" stroke="#fff" stroke-width="7" stroke-linejoin="round" style="filter:drop-shadow(0 0 24px rgba(255,255,255,.35))"/>
     <path d="M338,650 C330,560 318,500 322,452 C326,420 345,405 380,402 C420,400 450,410 474,446" fill="none" stroke="rgba(255,111,174,.75)" stroke-width="50" stroke-linecap="round" style="filter:drop-shadow(0 0 30px rgba(255,111,174,.8))"/>
     <path d="M345,578 C330,520 324,472 343,446 C362,428 384,446 404,440 C424,420 440,411 456,417 C468,428 464,446 454,456 C445,470 422,482 410,490 C392,505 372,540 365,580 Z" fill="#E8577C" stroke="#fff" stroke-width="4"/>
     <path d="M314,640 L362,640 M314,652 L362,652" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/>
    </g>
    <path d="${wave(mx + 24, my - 66, 1838 - mx - 24, 15, 11)}" fill="none" stroke="${GOLD}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 16px ${GOLD})"/>
    <path d="${wave(mx + 24, my + 74, 1838 - mx - 24, 52, 1.75)}" fill="none" stroke="${VIO}" stroke-width="20" stroke-linecap="round" style="filter:drop-shadow(0 0 18px ${VIO})"/>
   </svg>
   ${LOGO}
   ${COL(88, 214, [['Нэг хүн', 132, null, 0], ['ХОЁР', 214, GOLD, 12], ['ДУУ?', 214, GOLD, -4]])}
   ${PILL(92, 830, 'Хөөмий · ЮНЕСКО-гийн өв · 2010', 44, GOLD)}`;
} };
})();
