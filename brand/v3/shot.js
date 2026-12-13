const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for(const a of process.argv.slice(2)){const [f,w,h]=a.split(':');
 const p=await b.newPage({viewport:{width:+w,height:+h}});await p.goto('file://'+__dirname+'/'+f+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:__dirname+'/out/'+f+'.png'});}
await b.close();})();
