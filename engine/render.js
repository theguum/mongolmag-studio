// Render an episode Short to MP4.
// Usage: node render.js <episodeDir> [--fps 30] [--workers 3] [--preview t1,t2,...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const ep = path.resolve(args[0]);
const PRE = require('./preload.js');
const opt = (name, def) => { const i = args.indexOf('--' + name); return i > 0 ? args[i + 1] : def; };
const fps = +opt('fps', 30), workers = +opt('workers', 3), preview = opt('preview', null);
const script = JSON.parse(fs.readFileSync(path.join(ep, 'script.json')));
const timing = JSON.parse(fs.readFileSync(path.join(ep, 'timing.json')));

async function openPage() {
  const b = await chromium.launch(script.engine === 'v8' ? { args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', ...PRE.FLAGS] } : {});   // v8 can hold real 3D objects (WebGL)
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, script.engine === 'v8' ? 'poster.html' : script.engine === 'v7' ? 'plate.html' : script.engine === 'v3' ? 'short3.html' : 'short.html'));   // "engine":"v3" in script.json -> design v3
  const sc = path.join(ep, script.engine === 'v8' ? 'poster.js' : script.engine === 'v7' ? 'plate.js' : 'scenes.js');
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
  const fdir = path.join(ep, 'frames');
  fs.rmSync(fdir, { recursive: true, force: true }); fs.mkdirSync(fdir);
  const total = Math.ceil((timing.duration + 0.8) * fps);
  const v8 = script.engine === 'v8', SUB = +opt('blur', 1), Q = v8 ? 97 : 92;   // v8: fast moments are drawn several times inside one frame and averaged = real motion blur
  let done = 0, next = 0; const t0 = Date.now();
  await Promise.all([...Array(workers).keys()].map(async w => {
    const { b, p } = await openPage();
    for (let f; (f = next++) < total;) {   // each browser takes the next free frame, so none of them waits for the slowest part
      const n = v8 && SUB && f > 0 ? Math.max(1, Math.round(SUB * await p.evaluate(t => +window.__fast(t), f / fps))) : 1, name = String(f).padStart(5, '0');
      for (let j = 0; j < n; j++) {
        await p.evaluate(t => { render(t); return Promise.all([...document.images].map(i => i.decode().catch(() => {}))); }, (f + (n > 1 ? .55 * ((j + .5) / n - .5) : 0)) / fps);
        await p.screenshot({ path: path.join(fdir, n > 1 ? `s${name}_${j}.jpg` : name + '.jpg'), type: 'jpeg', quality: Q });
      }
      if (++done % 100 === 0) console.log(`${done}/${total} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    await b.close();
  }));
  if (v8) execFileSync('python3', [path.join(__dirname, 'blur.py'), fdir], { stdio: 'inherit' });
  const out = path.join(ep, 'short.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(fdir, '%05d.jpg'),
    '-i', path.join(ep, 'voice.mp3'), '-c:v', 'libx264', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-crf', v8 ? '16' : '18', ...(v8 ? ['-x264-params', 'aq-mode=3:aq-strength=0.9:deblock=1,1', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp+bicubic'] : []),
    '-c:a', 'aac', '-b:a', '192k', '-af', 'apad', '-shortest', '-movflags', '+faststart', out]);
  fs.rmSync(fdir, { recursive: true, force: true });
  console.log('done', out, `${((Date.now() - t0) / 1000).toFixed(0)}s`);
})();
