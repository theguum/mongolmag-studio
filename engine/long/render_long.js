// Render a long (16:9) episode to MP4. --tail N adds N seconds after narration (end screen).
// Usage: node render.js <episodeDir> [--fps 30] [--workers 3] [--preview t1,t2,...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const ep = path.resolve(args[0]);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i > 0 ? args[i + 1] : def; };
const fps = +opt('fps', 30), workers = +opt('workers', 3), preview = opt('preview', null);
const script = JSON.parse(fs.readFileSync(path.join(ep, 'script.json')));
const timing = JSON.parse(fs.readFileSync(path.join(ep, 'timing.json'))); timing.tail = +opt('tail', 0.8);

async function openPage() {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(__dirname, 'long.html'));
  const sc = path.join(ep, 'scenes.js');
  if (fs.existsSync(sc)) await p.addScriptTag({ path: sc });   // episode-specific scenes
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(([s, t]) => setup(s, t), [script, timing]);
  return { b, p };
}

(async () => {
  if (preview) {
    const { b, p } = await openPage();
    for (const t of preview.split(',').map(Number)) {
      await p.evaluate(t => { render(t); return Promise.all([...document.images].map(i => i.decode().catch(() => {}))); }, t);
      await p.screenshot({ path: path.join(ep, `preview_${t}.png`) });
    }
    await b.close();
    return;
  }
  // each worker pipes JPEG frames straight into its own ffmpeg segment (no frames on disk)
  const { spawn } = require('child_process');
  const total = Math.ceil((timing.duration + timing.tail) * fps);
  const per = Math.ceil(total / workers);
  let done = 0; const t0 = Date.now();
  const segs = [...Array(workers).keys()].map(w => path.join(ep, `.seg${w}.mp4`));
  await Promise.all([...Array(workers).keys()].map(async w => {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', segs[w]], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise(r => ff.on('close', r));
    const { b, p } = await openPage();
    for (let f = w * per; f < Math.min(total, (w + 1) * per); f++) {
      await p.evaluate(t => { render(t); return Promise.all([...document.images].map(i => i.decode().catch(() => {}))); }, f / fps);
      const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (++done % 300 === 0) console.log(`${done}/${total} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await closed; await b.close();
  }));
  const list = path.join(ep, '.segs.txt'); fs.writeFileSync(list, segs.map(s => `file '${s}'`).join('\n'));
  const out = path.join(ep, opt('out', 'youtube.mp4'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', path.join(ep, 'voice.mp3'),
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-af', 'apad', '-shortest', '-movflags', '+faststart', out]);
  segs.concat([list]).forEach(f => fs.rmSync(f, { force: true }));
  console.log('done', out, `${((Date.now() - t0) / 1000).toFixed(0)}s`);
})();
