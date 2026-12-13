// node star-seq.js outDir N size  -> outDir/00.png.. one full gentle sway loop
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=__dirname;const types={'.html':'text/html','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const port=srv.address().port;const [out,N,size]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:+size,height:+size}});
 await p.goto(`http://127.0.0.1:${port}/star.html?w=${size}&h=${size}`);await p.waitForFunction(()=>window.ready);
 for(let i=0;i<+N;i++){const a=i/N*Math.PI*2;
  await p.evaluate(([ry,rx,rz])=>draw(ry,rx,rz),[-0.1+0.6*Math.sin(a),0.2+0.12*Math.cos(a),0.06*Math.sin(a*2)]);
  await p.screenshot({path:path.join(out,String(i).padStart(2,'0')+'.png'),omitBackground:true});}
 await b.close();srv.close();});
