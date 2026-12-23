// L011 thumbnail — real photo (user request 12/24): horsemen of the Mongolian Armed Forces in historical armour, opening of Khaan Quest 07
// (Sgt. G. S. Thomas, U.S. Marine Corps, public domain, Wikimedia Commons). Only the plain white sky behind them is replaced:
// one realm, red and blue, split by a crack. Words are the video's own: «Гадны дайсан ялаагүй. Өөрсдөө хуваагдсан. Яагаад?», «24 сая км²».
(() => { const { COL, LOGO, FULL, SIDE, FOOT, TAG, CREDIT } = __TH;
const BOX = [530, -26, 1632, 1218];                       // photo box on the 1920 grid (scale .85)
const CR = [[1476, -10], [1452, 96], [1500, 170], [1440, 268], [1486, 352], [1428, 470], [1470, 560], [1420, 690], [1452, 1090]];
const line = CR.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('');
THUMBS['L011-ezent-guren'] = { planet: false, html: () => `
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(760px 720px at 1120px 330px,#ff6a2b 0%,#c4201c 34%,#5c0c10 66%,#16060a 100%)"></div>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;clip-path:polygon(${CR.map(p => p.join('px ') + 'px').join(',')},1920px 1090px,1920px -10px);background:radial-gradient(640px 760px at 1740px 380px,#5fb6ff 0%,#1d63b8 36%,#0a2a5c 70%,#061330 100%)"></div>
  <svg class="a" style="left:0;top:0" width="1920" height="1080"><g fill="none" stroke-linejoin="bevel">
    <path d="${line}" stroke="#ffb35c" stroke-width="42" opacity=".5" style="filter:blur(16px)"/>
    <path d="${line}" stroke="#ffd9a0" stroke-width="15" style="filter:drop-shadow(0 0 16px #ff8a2c)"/><path d="${line}" stroke="#fff" stroke-width="7"/></g></svg>
  ${FULL('../../episodes/L011-ezent-guren/img/thumb-riders.jpg', BOX, 'mix-blend-mode:multiply;filter:contrast(1.25) brightness(1.1)')}
  ${FULL('../../episodes/L011-ezent-guren/img/thumb-riders-cut.webp', BOX, 'filter:contrast(1.12) saturate(1.22) brightness(1.04) drop-shadow(0 0 22px rgba(0,0,0,.55))')}
  ${SIDE('14,5,8', 24, 57)}${FOOT('10,5,8', 240, .75)}
  ${LOGO}
  ${COL(86, 236, [['Дайсан', 148, null, 0], ['ялаагүй', 148, null, 2], ['Яагаад', 116, '#FFC22E', 34], ['задарсан бэ?', 116, '#FFC22E', 2]])}
  ${TAG(92, 884, '24 сая км² эзэнт гүрэн', 52, '#E5262A', '#fff')}
  ${CREDIT('Sgt. G. S. Thomas, USMC · Public domain · Wikimedia Commons')}` };
})();
