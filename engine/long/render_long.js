// Render a long (16:9) episode to MP4. --tail N adds N seconds after narration (end screen).
// Usage: node render.js <episodeDir> [--fps 30] [--workers 3] [--preview t1,t2,...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const ep = path.resolve(args[0]);
const PRE = require('../preload.js');
const opt = (name, def) => { const i = args.indexOf('--' + name); return i > 0 ? args[i + 1] : def; };
const fps = +opt('fps', 30), workers = +opt('workers', 3), preview = opt('preview', null);
const script = JSON.parse(fs.readFileSync(path.join(ep, 'script.json')));
const timing = JSON.parse(fs.readFileSync(path.join(ep, 'timing.json'))); timing.tail = +opt('tail', 0.8);

const V9 = script.engine === 'v9', V8 = script.engine === 'v8' || V9;   // "engine":"v8" in script.json -> the orange look (engine/poster.html + <ep>/poster.js); "v9" -> the master look (engine/poster9.html), same pipeline
async function openPage() {
  const b = await chromium.launch(V8 ? { args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', ...PRE.FLAGS] } : {});
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + (V8 ? path.join(__dirname, V9 ? '../poster9.html' : '../poster.html') + '?long' : path.join(__dirname, 'long.html')));
  const sc = path.join(ep, V8 ? 'poster.js' : 'scenes.js');
  if (fs.existsSync(sc)) await p.addScriptTag({ path: sc });   // episode-specific scenes
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => Promise.resolve(window.EPWAIT).then(() => 0));   // photos used as 3D textures
  await PRE.preload(p, ep);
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
  let done = 0; const t0 = Date.now();
  // pieces of 10 s, taken from one queue: no worker waits for another, and --resume keeps the pieces that are already finished
  const PIECE = 300, dir = path.join(ep, '.segs'), resume = args.includes('--resume');
  if (!resume) fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const segs = [...Array(Math.ceil(total / PIECE)).keys()].map(i => path.join(dir, `s${String(i).padStart(3, '0')}.mp4`)), queue = segs.map((_, i) => i).filter(i => !fs.existsSync(segs[i]));
  done = total - queue.reduce((a, i) => a + Math.min(total, (i + 1) * PIECE) - i * PIECE, 0);
  const col = V8 ? ['-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp+bicubic', '-x264-params', 'aq-mode=3:aq-strength=0.9:deblock=1,1', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709'] : [];
  await Promise.all([...Array(workers).keys()].map(async w => {
    const { b, p } = await openPage();
    for (let i; (i = queue.shift()) !== undefined;) {
      const tmp = segs[i].replace('.mp4', '.part.mp4');
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', V8 ? '17' : '18', '-pix_fmt', 'yuv420p', ...col, tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
      const closed = new Promise(r => ff.on('close', r));
      for (let f = i * PIECE; f < Math.min(total, (i + 1) * PIECE); f++) {
        await p.evaluate(t => { render(t); return Promise.all([...document.images].map(i => i.decode().catch(() => {}))); }, f / fps);
        const buf = await p.screenshot({ type: 'jpeg', quality: V8 ? 95 : 92 });
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (++done % 300 === 0) console.log(`${done}/${total} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
      }
      ff.stdin.end(); if (await closed) throw new Error('ffmpeg failed on piece ' + i); fs.renameSync(tmp, segs[i]);
    }
    await b.close();
  }));
  const list = path.join(ep, '.segs.txt'); fs.writeFileSync(list, segs.map(s => `file '${s}'`).join('\n'));
  const out = path.join(ep, opt('out', 'youtube.mp4'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', path.join(ep, 'voice.mp3'),
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-af', 'apad', '-shortest', '-movflags', '+faststart', out]);
  fs.rmSync(dir, { recursive: true, force: true }); fs.rmSync(list, { force: true });
  console.log('done', out, `${((Date.now() - t0) / 1000).toFixed(0)}s`);
})();
