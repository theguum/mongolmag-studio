// Still pictures in the v7 look: profile, covers, thumbnails.
// node brand/v7/shot.js <art.js> <out.png|jpg> [scale] [name=value …]
// The glass itself (plates, text styles, dial, star) is taken from engine/plate.html, so films and stills always match.
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
(async()=>{const [art,out,scale='1',...kv]=process.argv.slice(2),root=path.resolve(__dirname,'../..');
  const src=fs.readFileSync(path.join(root,'engine/plate.html'),'utf8');
  const css=src.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/html,body\{[^}]*\}/,'').replace(/url\(assets/g,'url(../../engine/assets');
  const js=src.split('// ---------- maths ----------')[1].split('// ---------- timeline ----------')[0];
  const page0=path.join(root,'brand/v7/.still-'+process.pid+'.html');
  const code=fs.readFileSync(path.resolve(art),'utf8');
  fs.writeFileSync(page0,`<!doctype html><html><head><meta charset="utf-8"><style>${css}
html,body{overflow:hidden;color:#F5F0E6;font-family:Manrope,Inter,sans-serif;font-weight:600;letter-spacing:-.02em;position:relative;background:#0a0809}
#art{position:absolute;inset:0;overflow:hidden}</style></head><body><div id="art"></div><script>${js}
S={id:''};const ARG=${JSON.stringify(Object.fromEntries(kv.map(x=>x.split('='))))};
const P=(p,o={})=>plate(norm(p),o.under||'',o.c||'',o);
const HERO=(p,BG,o={})=>P(p,o);
const LOGO=(x,y,h,st='')=>'<img src="'+${JSON.stringify(pathToFileURL(path.join(root,'brand/logo/logo-mark-ivory.svg')).href)}+'" class="a" style="left:'+x+'px;top:'+y+'px;height:'+h+'px;transform:translateX(-50%);'+st+'">';
const BEAM=()=>'',AIR=()=>'';
const IMG=p=>${JSON.stringify(pathToFileURL(root+'/').href)}+p;
${code}
</script></body></html>`);
  const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:+scale});p.on('console',m=>console.log('page:',m.text()));p.on('pageerror',e=>console.log('page error:',e.message));
  await p.goto(pathToFileURL(page0).href);const {w,h}=await p.evaluate(()=>({w:ART.w,h:ART.h}));await p.setViewportSize({width:w,height:h});
  await p.evaluate(async()=>{await document.fonts.ready;document.body.style.width=ART.w+'px';document.body.style.height=ART.h+'px';document.getElementById('art').innerHTML=ART.html();await Promise.all([...document.images].map(i=>i.decode().catch(()=>console.log('no picture',i.src))));});
  await p.waitForTimeout(150);await p.screenshot({path:out,...(/\.jpe?g$/.test(out)?{type:'jpeg',quality:94}:{})});
  await b.close();fs.unlinkSync(page0);console.log(out,w*scale+'×'+h*scale,Math.round(fs.statSync(out).size/1024)+' KB');})();
