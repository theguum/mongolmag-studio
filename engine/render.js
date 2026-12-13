// Usage: node render.js <episodeDir> [fps] [--preview t1,t2,...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const ep = path.resolve(process.argv[2]); const fps = +(process.argv[3] || 30);
  const pv = process.argv.indexOf('--preview');
  const script = JSON.parse(fs.readFileSync(path.join(ep, 'script.json')));
  const timing = JSON.parse(fs.readFileSync(path.join(ep, 'timing.json')));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, 'short.html')); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(([s, t]) => setup(s, t), [script, timing]);
  if (pv > 0) {
    for (const t of process.argv[pv + 1].split(',').map(Number)) {
      await p.evaluate(t => render(t), t); await p.screenshot({ path: path.join(ep, `preview_${t}.png`) });
    }
    await b.close(); return;
  }
  const fdir = path.join(ep, 'frames'); fs.rmSync(fdir, { recursive: true, force: true }); fs.mkdirSync(fdir);
  const total = Math.ceil((timing.duration + 0.8) * fps);
  for (let f = 0; f < total; f++) {
    await p.evaluate(t => render(t), f / fps);
    await p.screenshot({ path: path.join(fdir, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(fdir, '%05d.jpg'), '-i', path.join(ep, 'voice.mp3'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-af', 'apad', '-shortest', path.join(ep, 'short.mp4')]);
  fs.rmSync(fdir, { recursive: true, force: true });
  console.log('done', path.join(ep, 'short.mp4'));
})();
