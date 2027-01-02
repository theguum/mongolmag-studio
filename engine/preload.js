// Pictures drawn as CSS backgrounds (strips of frames) are not in document.images, so nobody waits for them. Every picture in the episode's img/ folder is loaded before the first frame, and the browser never draws a frame without a picture it has not unpacked yet (FLAGS).
const fs = require('fs'), path = require('path');
const FLAGS = ['--disable-checker-imaging'];
const preload = async (p, ep) => {
  const d = path.join(path.resolve(ep), 'img'); if (!fs.existsSync(d)) return 0;
  const L = fs.readdirSync(d).filter(f => /\.(webp|jpe?g|png)$/i.test(f)).map(f => 'file://' + path.join(d, f));
  return p.evaluate(L => Promise.all(L.map(u => new Promise(r => { const i = new Image(); (window.__keep = window.__keep || []).push(i); i.onload = () => r(1); i.onerror = () => r(0); i.src = u; }))).then(a => a.length), L);
};
module.exports = { FLAGS, preload };
