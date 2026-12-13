const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for(const [f,w,h] of [['guide',2000,1125],['thumb',1280,720],['short-cover',1080,1920]]){
 const p=await b.newPage({viewport:{width:w,height:h}});await p.goto('file://'+__dirname+'/'+f+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:__dirname+'/out/'+f+'.png'});}
await b.close();})();
