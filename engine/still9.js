// Still picture (thumbnail, poster) with everything the film engine can do, 3D objects included.
// node engine/still.js <episodeDir> <art.js> <out.png|jpg> [--tall] [--scale .6667]    art.js: window.EPGL (optional) + window.ART=()=>({light:'…',html:'…'})
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
(async () => {
  const [ep, art, out] = process.argv.slice(2), tall = process.argv.includes('--tall'), si = process.argv.indexOf('--scale'), sc = si > 0 ? +process.argv[si + 1] : tall ? 1 : 2 / 3;
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: tall ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 }, deviceScaleFactor: sc });
  p.on('pageerror', e => console.log('page error:', e.message)); p.on('console', m => (m.type() === 'error' || /^GL9/.test(m.text())) && console.log(m.text()));
  await p.goto('file://' + path.join(__dirname, 'poster9.html') + (tall ? '' : '?long'));
  const E = path.resolve(ep), pj = path.join(E, 'poster.js'); if (fs.existsSync(pj)) await p.addScriptTag({ path: pj });
  const ni = process.argv.indexOf('--n'); await p.evaluate(n => { window.GLN = n; }, ni > 0 ? +process.argv[ni + 1] : 32); await p.addScriptTag({ path: path.resolve(art) }); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => Promise.resolve(window.EPWAIT).then(() => 0));
  await p.evaluate(([s, t]) => { const f = window.EP; window.EP = () => [{ k: t.scenes[0].k, nocap: true, nochap: true, l: () => ART().light || '', c: () => ART().html }]; window.EPOLD = f; setup(s, t); render(.02); }, [JSON.parse(fs.readFileSync(path.join(E, 'script.json'))), { ...JSON.parse(fs.readFileSync(path.join(E, 'timing.json'))), tail: 20 }]);
  await p.evaluate(() => { render(.02); return Promise.all([...document.images].map(i => i.decode().catch(() => console.log('no picture', i.src)))); });
  await p.screenshot({ path: out, ...(/\.jpe?g$/.test(out) ? { type: 'jpeg', quality: 94 } : {}) }); await b.close(); console.log(out, Math.round(fs.statSync(out).size / 1024) + ' KB');
})();
