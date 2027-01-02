// Collect sound-effect cue times by stepping the scene renderer (no screenshots).
// usage: node events.js <episodeDir> [--long] [--tail N]  -> <ep>/sfx_events.json
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const args = process.argv.slice(2), ep = path.resolve(args[0]), long = args.includes('--long');
const ti = args.indexOf('--tail'), tail = ti > 0 ? +args[ti + 1] : 0.8;
(async () => {
  const script = JSON.parse(fs.readFileSync(path.join(ep, 'script.json'))), timing = JSON.parse(fs.readFileSync(path.join(ep, 'timing.json')));
  const V9 = script.engine === 'v9', V8 = script.engine === 'v8' || V9;   // v9 = the master look: engine/poster9.html, otherwise handled like v8
  timing.tail = tail;
  const b = await chromium.launch(V8 ? { args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] } : {}); const p = await b.newPage({ viewport: long ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, long && !V8 ? 'long/long.html' : V9 ? 'poster9.html' : V8 ? 'poster.html' : script.engine === 'v7' ? 'plate.html' : script.engine === 'v3' ? 'short3.html' : 'short.html') + (long && V8 ? '?long' : ''));
  const sc = path.join(ep, V8 ? 'poster.js' : script.engine === 'v7' ? 'plate.js' : 'scenes.js'); if (fs.existsSync(sc)) await p.addScriptTag({ path: sc });
  await p.evaluate(() => Promise.resolve(window.EPWAIT).then(() => 0));   // photos used as 3D textures
  await p.evaluate(([s, t]) => setup(s, t), [script, timing]);
  const end = timing.duration + tail, fps = 30;
  const ev = await p.evaluate(([end, fps]) => { if (window.__fast) return window.__ev; for (let f = 0; f < end * fps; f++) render(f / fps); return window.__ev; }, [end, fps]);
  // brand-sting scene: the page knows which one is flagged (SC.<key>.sting); older pages/episodes use c0b1
  const stingKey = await p.evaluate(() => (window.__stingKey ? window.__stingKey() : 'c0b1'));
  const mv = await p.evaluate(() => ({ moves: window.__mv || [], hits: window.__hits || [], keys: window.__keys || [], clank: window.__clank || [], ding: window.__ding || [], crunch: window.__crunch || [], tick: window.__tick || [], good: window.__good || [] }));   // v7: every slide of the plate, every jolt
  await b.close();
  const out = { ...mv,  pops: ev.map(x => +x.toFixed(3)), scenes: timing.scenes.map(s => s.start), duration: end,
    cta: ([...timing.words].reverse().find(w => /^биднийг/i.test(w.w)) || (long && [...timing.words].reverse().find(w => /^дараагийн/i.test(w.w) && w.s >= timing.scenes[timing.scenes.length - 1].start)) || {}).s ?? null, chapters: (timing.chapters || []).map(c => c.start), sting: (timing.scenes.find(s => s.k == stingKey) || {}).start ?? null };
  fs.writeFileSync(path.join(ep, 'sfx_events.json'), JSON.stringify(out));
  console.log(path.basename(ep), 'pops', out.pops.length, 'scenes', out.scenes.length, 'cta', out.cta);
})();
