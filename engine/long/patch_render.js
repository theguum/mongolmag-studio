// Re-render only the changed beats of a finished long video and splice them in (minutes instead of a full render).
// Use it when scenes.js changed but script.json, timing.json and the sound did not.
// Usage: node engine/long/patch_render.js <episodeDir> --src <finished.mp4> --out <new.mp4> --beats c0b3,c1b0 [--tail 20] [--workers 2]
//    or: … --times 4.6-14.2,20.7-25.7   (seconds) when only some moments changed, such as one misspelt word in the captions
// How: each changed beat (plus its cross-fade) is widened to the source's own keyframes, only those frames are drawn again,
// the rest of the picture and the whole sound track are copied from the source untouched.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync, spawn } = require('child_process');

const args = process.argv.slice(2), ep = path.resolve(args[0]);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i > 0 ? args[i + 1] : d; };
const src = path.resolve(opt('src')), out = path.resolve(opt('out')), beats = opt('beats', '').split(',').filter(Boolean), times = opt('times', '').split(',').filter(Boolean), workers = +opt('workers', 2), fps = 30, TR = 0.45;
if (src === out) throw new Error('--out must differ from --src');
const script = JSON.parse(fs.readFileSync(path.join(ep, 'script.json')));
const timing = JSON.parse(fs.readFileSync(path.join(ep, 'timing.json'))); timing.tail = +opt('tail', 20);
const probe = a => execFileSync('ffprobe', ['-v', 'error', ...a, src], { maxBuffer: 1 << 28 }).toString();

const nFrames = +probe(['-select_streams', 'v:0', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0']).trim();
const expected = Math.ceil((timing.duration + timing.tail) * fps);
if (nFrames !== expected) throw new Error(`source has ${nFrames} frames, timing.json gives ${expected}: do a full render instead`);
const keys = probe(['-select_streams', 'v:0', '-show_entries', 'packet=pts_time,flags', '-of', 'csv=p=0']).split('\n')
  .filter(l => /,K/.test(l)).map(l => Math.round(parseFloat(l) * fps)).sort((a, b) => a - b).concat([nFrames]);

// changed frames -> whole groups of pictures -> merged
let ranges = beats.map(b => { const i = timing.scenes.findIndex(s => s.k === b); if (i < 0) throw new Error('no beat ' + b);
  const s = timing.scenes[i].start, e = i + 1 < timing.scenes.length ? timing.scenes[i + 1].start + TR : timing.duration + timing.tail;
  const f0 = Math.max(0, Math.floor(s * fps) - 1), f1 = Math.min(nFrames, Math.ceil(e * fps) + 2);
  return [f0, f1]; })
  .concat(times.map(r => { const [a, b] = r.split('-').map(Number); if (!(b > a)) throw new Error('bad time range ' + r); return [Math.max(0, Math.floor(a * fps)), Math.min(nFrames, Math.ceil(b * fps) + 1)]; }))
  .map(([f0, f1]) => [keys.filter(k => k <= f0).pop(), keys.find(k => k >= f1)]).sort((a, b) => a[0] - b[0]);
if (!ranges.length) throw new Error('give --beats or --times');
ranges = ranges.reduce((r, x) => { const l = r[r.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else r.push([...x]); return r; }, []);
const todo = ranges.reduce((a, [x, y]) => a + y - x, 0);
console.log('redraw', ranges.map(([a, b]) => `${(a / fps).toFixed(2)}–${(b / fps).toFixed(2)}s`).join(', '), `= ${todo} of ${nFrames} frames`);

(async () => {
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), '.patch-')), t0 = Date.now(); let done = 0;
  try {
    // jobs: each range cut into chunks at the source's keyframes, so the workers stay busy
    const jobs = [];
    ranges.forEach(([a, b], ri) => { const ks = keys.filter(k => k >= a && k < b).concat([b]); for (let i = 0; i + 1 < ks.length; i++) jobs.push({ a: ks[i], b: ks[i + 1], ri }); });
    const queue = [...jobs];
    await Promise.all([...Array(workers)].map(async () => {
      const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
      await p.goto('file://' + path.join(__dirname, 'long.html'));
      await p.addScriptTag({ path: path.join(ep, 'scenes.js') });
      await p.evaluate(() => document.fonts.ready); await p.evaluate(([s, t]) => setup(s, t), [script, timing]);
      for (let j; (j = queue.shift());) {
        j.file = path.join(tmp, `new-${String(j.a).padStart(6, '0')}.mp4`);
        const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
          '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', j.file], { stdio: ['pipe', 'inherit', 'inherit'] });
        const closed = new Promise(r => ff.on('close', r));
        for (let f = j.a; f < j.b; f++) {
          await p.evaluate(t => { render(t); return Promise.all([...document.images].map(i => i.decode().catch(() => {}))); }, f / fps);
          const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
          if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
          if (++done % 300 === 0) console.log(`${done}/${todo} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
        }
        ff.stdin.end(); if (await closed) throw new Error('encoder failed');
      }
      await br.close();
    }));
    // split the source at the range edges (all of them keyframes), swap the changed pieces, join, put the old sound back
    const cuts = [...new Set(ranges.flat())].filter(f => f > 0 && f < nFrames).sort((a, b) => a - b), edges = [0, ...cuts, nFrames];
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-map', '0:v:0', '-c', 'copy', '-f', 'segment', '-segment_frames', cuts.join(','), '-reset_timestamps', '1', path.join(tmp, 'old-%03d.mp4')]);
    const list = [];
    for (let i = 0; i + 1 < edges.length; i++) { const r = ranges.findIndex(([a]) => a === edges[i]);
      if (r >= 0) jobs.filter(j => j.ri === r).sort((x, y) => x.a - y.a).forEach(j => list.push(j.file)); else list.push(path.join(tmp, `old-${String(i).padStart(3, '0')}.mp4`)); }
    const lf = path.join(tmp, 'list.txt'); fs.writeFileSync(lf, list.map(f => `file '${f}'`).join('\n'));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lf, '-i', src, '-map', '0:v:0', '-map', '1:a:0', '-c', 'copy', '-movflags', '+faststart', out]);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  const n = +execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', out]).toString().trim().replace(/,$/, '');
  console.log(n === nFrames ? 'done' : `!! frame count ${n}, expected ${nFrames}`, out, `${((Date.now() - t0) / 1000).toFixed(0)}s`);
  if (n !== nFrames) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
