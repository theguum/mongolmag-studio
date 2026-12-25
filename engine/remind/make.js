// node engine/remind/make.js -> engine/remind/remind.mov (520x180, 30 fps, see-through)
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
(async()=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'rem-')),b=await chromium.launch(),p=await b.newPage({viewport:{width:520,height:180}});p.on('pageerror',e=>console.log('page error',e.message));
 await p.goto('file://'+path.join(__dirname,'remind.html'));await p.evaluate(()=>render(4));await p.evaluate(()=>document.fonts.ready);const n=Math.round(await p.evaluate(()=>DUR)*30);
 for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:path.join(d,String(i).padStart(4,'0')+'.png'),omitBackground:true});}
 await b.close();execFileSync('ffmpeg',['-v','error','-y','-framerate','30','-i',path.join(d,'%04d.png'),'-c:v','png','-pix_fmt','rgba',path.join(__dirname,'remind.mov')]);fs.rmSync(d,{recursive:true});console.log('frames',n);})();
