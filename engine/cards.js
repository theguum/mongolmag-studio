// Render an episode's fact cards (4:5 image carousel for Facebook / Instagram) to JPEG.
// Usage: node engine/cards.js <episodeDir> [--file cards.js] [--out cards]
//   <episodeDir>/cards.js defines  const CARDS={label,slides:[{mood,html()}]}  (kit: C.title / C.p / C.card / C.chip / C.emo / C.txt / C.end, see cards.html)
//   -> <episodeDir>/cards/01.jpg, 02.jpg, ...  + sheet.jpg (contact sheet for a quick look)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const args = process.argv.slice(2), ep = path.resolve(args[0]);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i > 0 ? args[i + 1] : def; };
const file = path.join(ep, opt('file', 'cards.js')), out = path.join(ep, opt('out', 'cards'));
(async () => {
  execFileSync('node', [path.join(__dirname, 'emoji_sync.js')], { stdio: 'ignore' });   // 3D images for any new emoji
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + path.join(__dirname, 'cards.html'));
  await p.addScriptTag({ path: file });
  await p.evaluate(() => document.fonts.ready);
  const n = await p.evaluate(() => CARDS.slides.length), files = [];
  for (let i = 0; i < n; i++) {
    await p.evaluate(i => { renderCard(i); return Promise.all([...document.images].map(im => im.decode().catch(() => {}))); }, i);
    const f = path.join(out, String(i + 1).padStart(2, '0') + '.jpg');
    await p.screenshot({ path: f, type: 'jpeg', quality: 94 }); files.push(f);
  }
  await b.close();
  const ins = files.flatMap(f => ['-i', f]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...ins, '-filter_complex',
    files.map((_, i) => `[${i}]scale=360:-1[s${i}]`).join(';') + ';' + files.map((_, i) => `[s${i}]`).join('') + `hstack=${n}`, path.join(out, 'sheet.jpg')]);
  console.log(`cards: ${n} -> ${out}`);
})();
