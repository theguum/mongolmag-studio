// Still pictures in the v8 look. node brand/v8/shot.js <art.js> <out.png|jpg> [scale]
// Orange light on a dark plum canvas, one huge headline, one real object standing in front of it, small rounded tags. No grain.
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
(async()=>{const [art,out,scale='1']=process.argv.slice(2),root=path.resolve(__dirname,'../..'),tmp=path.join(root,'brand/v8/.still-'+process.pid+'.html');
  fs.writeFileSync(tmp,`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="look.css"><body><div id="art"></div><script src="look.js"></script><script>const ROOT=${JSON.stringify(pathToFileURL(root+'/').href)};</script><script>${fs.readFileSync(path.resolve(art),'utf8')}</script>`);
  const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:+scale});p.on('console',m=>console.log('page:',m.text()));p.on('pageerror',e=>console.log('page error:',e.message));
  await p.goto(pathToFileURL(tmp).href);const {w,h}=await p.evaluate(()=>({w:ART.w,h:ART.h}));await p.setViewportSize({width:w,height:h});
  await p.evaluate(async()=>{const a=document.getElementById('art');a.style.cssText='position:absolute;inset:0;overflow:hidden';a.innerHTML=ART.html();await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>console.log('no picture',i.src))));});
  await p.waitForTimeout(150);await p.screenshot({path:out,...(/\.jpe?g$/.test(out)?{type:'jpeg',quality:94}:{})});await b.close();fs.unlinkSync(tmp);console.log(out,w*scale+'×'+h*scale,Math.round(fs.statSync(out).size/1024)+' KB');})();
