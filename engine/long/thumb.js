// YouTube thumbnails (1280×720) for the long videos, drawn by engine/long/thumbs.js on the engine page (design v3).
//   node engine/long/thumb.js episodes/L004-singapur [more episode dirs…]   -> <episode>/thumbnail.png
//   node engine/long/thumb.js --all                                          -> every episode that has a design
//   … --out <dir>   write <key>.png there instead (drafts);   --sheet <file.jpg>   contact sheet of the results
// The page is rendered at 2× (3840×2160) and scaled down, so text and edges stay clean.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const opt = name => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : null; };
const outDir = opt('out'), sheet = opt('sheet');
const EPS = path.resolve(__dirname, '../../episodes');
const dirs = args.filter((a, i) => !a.startsWith('--') && !['--out', '--sheet'].includes(args[i - 1])).map(a => path.resolve(a));

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() == 'error') errs.push(m.text()); });
  await p.goto('file://' + path.join(__dirname, 'long.html'));
  await p.addScriptTag({ path: path.join(__dirname, 'thumbs.js') });
  // optional per-episode design (keeps parallel work out of the shared thumbs.js)
  for (const d of (args.includes('--all') ? fs.readdirSync(EPS).map(n => path.join(EPS, n)) : dirs)) {
    const f = path.join(d, 'thumb-design.js'); if (fs.existsSync(f)) await p.addScriptTag({ path: f }); }
  await p.evaluate(() => document.fonts.ready);
  const keys = await p.evaluate(() => Object.keys(THUMBS));
  const todo = args.includes('--all') ? keys.map(k => path.join(EPS, k)) : dirs;
  if (!todo.length) { console.log('designs:', keys.join(', ')); await b.close(); return; }
  if (outDir) fs.mkdirSync(outDir, { recursive: true });
  const done = [];
  for (const ep of todo) {
    const key = path.basename(ep);
    if (!keys.includes(key)) { console.log(`!! no thumbnail design for ${key} (add it to engine/long/thumbs.js)`); continue; }
    await p.evaluate(async k => { __thumb(k); await document.fonts.ready;
      await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, key);
    const big = path.join(outDir || ep, `.thumb-${key}@2x.png`), out = outDir ? path.join(outDir, key + '.png') : path.join(ep, 'thumbnail.png');
    await p.screenshot({ path: big });
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', big, '-vf', 'scale=1280:720:flags=lanczos', '-frames:v', '1', '-update', '1', out]);
    fs.rmSync(big, { force: true });
    const kb = fs.statSync(out).size / 1024;
    console.log(`${key} -> ${out}  ${kb.toFixed(0)} KB${kb > 1950 ? '  !! over YouTube\'s 2 MB limit' : ''}`);
    done.push(out);
  }
  await b.close();
  if (errs.length) console.log('ERRORS:\n' + errs.join('\n'));
  if (sheet && done.length) {   // contact sheet: 3 per row at 640 px, for a quick look
    const cols = Math.min(3, done.length), rows = Math.ceil(done.length / cols);
    const stack = done.length > 1 ? done.map((_, i) => `[v${i}]`).join('') +
      `xstack=inputs=${done.length}:layout=${done.map((_, i) => `${(i % cols) * 644}_${Math.floor(i / cols) * 364}`).join('|')}:fill=0x202020[o]` : '[v0]null[o]';
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...done.flatMap(f => ['-i', f]), '-filter_complex',
      done.map((_, i) => `[${i}:v]scale=640:360:flags=lanczos[v${i}]`).join(';') + ';' + stack,
      '-map', '[o]', '-frames:v', '1', '-update', '1', '-q:v', '2', sheet]);
    console.log('sheet ->', sheet, `${cols}x${rows}`);
  }
})();
