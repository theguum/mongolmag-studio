// node shot.js <feed|story> <picture.png> <out.jpg|png> [scale]
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const [f, bg, out, sc = 2] = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: f === 'feed' ? 1350 : 1920 }, deviceScaleFactor: +sc });
  p.on('pageerror', e => console.log('page error:', e.message));
  await p.goto(`file://${__dirname}/poster.html?f=${f}&bg=${encodeURIComponent('file://' + path.resolve(bg))}`); await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  await p.screenshot({ path: out, ...(/jpe?g$/.test(out) ? { type: 'jpeg', quality: 95 } : {}) }); await b.close(); console.log(out);
})();
