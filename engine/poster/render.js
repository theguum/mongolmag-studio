// Постерыг зураг болгон рендерлэнэ.
// Usage: node engine/poster/render.js <posterDir> [variant ...] [--scale 2] [--png] [--q 93]
//   <posterDir>/poster.js  ->  const POSTER={name?,content:{...},heads:{...},variants:{name:{template,w,h,...}}}   (kit: poster.html)
//   <posterDir>/cut/*.png (cutout.py), <posterDir>/layers/*.png (prep.py)
//   -> <posterDir>/out/[<POSTER.name>-]<variant>.jpg   (--png: PNG хэвээр үлдээнэ)
// JPEG-ийг Chromium-аар биш Pillow-оор 4:4:4 (өнгө шахахгүй) гаргана: 4:2:0 дээр улаан/хар нарийн үрэл бүдгэрч бараан болдог.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), { execFileSync } = require('child_process');
const args = process.argv.slice(2), dir = path.resolve(args[0]);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i > 0 ? args[i + 1] : def; };
const flag = name => args.includes('--' + name);
const scale = +opt('scale', 2), q = +opt('q', 93);
const TOJPG = 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=int(sys.argv[3]),subsampling=0,optimize=True)';
const names = args.slice(1).filter((a, i, arr) => !a.startsWith('--') && !(arr[i - 1] || '').match(/^--(scale|q)$/));
(async () => {
  const out = path.join(dir, 'out'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });   // CSS mask-image нь file:// зургийг CORS-оор шалгадаг
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: scale });
  p.on('console', m => console.log('[page]', m.text())); p.on('pageerror', e => console.log('[error]', e.message));
  await p.goto(pathToFileURL(path.join(__dirname, 'poster.html')).href);
  await p.evaluate(([d, k]) => { DIR = d; S.scale = k; }, [pathToFileURL(dir).href, scale]);
  await p.addScriptTag({ path: path.join(dir, 'poster.js') });
  const { all, prefix } = await p.evaluate(() => ({ all: Object.keys(POSTER.variants), prefix: POSTER.name ? POSTER.name + '-' : '' }));
  for (const n of (names.length ? names : all)) {
    const [w, h] = await p.evaluate(n => render(n), n);
    await p.setViewportSize({ width: w, height: h });
    await p.waitForTimeout(150);
    const png = path.join(out, prefix + n + '.png');
    let f = png;
    await p.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: h }, type: 'png' });
    if (!flag('png')) {
      f = png.replace(/\.png$/, '.jpg');
      execFileSync('python3', ['-c', TOJPG, png, f, String(q)]);
      fs.unlinkSync(png);
    }
    console.log(`${n}: ${w * scale}x${h * scale} -> ${f} (${Math.round(fs.statSync(f).size / 1024)} KB)`);
  }
  await b.close();
})();
