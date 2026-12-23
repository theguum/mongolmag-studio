// N002 thumbnail — Бямбын Ринчен: Сталины хөшөө байсан газарт яагаад түүний хөшөөг босгосон бэ? | Намтар №2   (big real photos, user request 12/24)
// Two real photos of the same spot in front of the National Library, Ulaanbaatar: behind, the Stalin statue that stood there (1971, Fortepan 100602 /
// Ormos Imre Alapítvány, CC BY-SA 3.0; darkened, red); in front, Rinchen's own statue (2010, Brücke-Osteuropa, public domain), cut out, lighter, not altered.
// The words are said in the video («цаазын ялаас амьд гарсан хоригдол»), and so is the tag: his statue was put up in 2005 where Stalin's had stood.
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const DIR = '../../episodes/N002-rinchen/img/', GOLD = '#FFC22E';
const S = 1.52, RI = [1075, 36, 670 * S, 740 * S];
THUMBS['N002-rinchen'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:#100705"></div>
  ${FULL(DIR + 'thumb-stalin-1971.webp', [0, 0, 1920, 1080], 'filter:grayscale(1) sepia(1) hue-rotate(-32deg) saturate(3.2) brightness(.62) contrast(1.3)')}
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(620px 620px at 1600px 380px,rgba(255,170,80,.4),rgba(255,120,40,.1) 60%,rgba(0,0,0,0) 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;filter:drop-shadow(0 0 26px rgba(255,196,120,.6)) drop-shadow(0 16px 30px rgba(0,0,0,.75))">${FULL(DIR + 'thumb-rinchen.webp', RI, 'filter:brightness(1.5) contrast(1.12) saturate(1.05)')}</div>
  ${SIDE('16,7,5', 38, 57)}${FOOT('16,7,5', 200, .7)}
  ${LOGO}
  ${V.badge(262, 84, 27, { name: 'НАМТАР', no: 2, acc: '#D9B57A' })}
  ${COL(86, 232, [['Цаазын ялаас', 118, null, 0], ['амьд гарсан', 132, null, 6], ['Ринчен', 236, GOLD, 10]])}
  ${TAG(92, 884, 'Хөшөө нь Сталины оронд босжээ', 48, '#E5262C', '#fff')}
  ${CREDIT('Fortepan / Ormos Imre Alapítvány, CC BY-SA 3.0 · Brücke-Osteuropa')}` };
})();
