// node star3d.js out.png [ry rx rz] [size]
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=__dirname;const types={'.html':'text/html','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const port=srv.address().port;const a=process.argv.slice(2);const size=+(a[4]||1000);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:size,height:size}});p.on('console',m=>console.log('page:',m.text()));p.on('pageerror',e=>console.log('err:',e.message));
 await p.goto(`http://127.0.0.1:${port}/star.html?w=${size}&h=${size}`);await p.waitForFunction(()=>window.ready,null,{timeout:20000});
 await p.evaluate(([ry,rx,rz])=>draw(ry,rx,rz),[+(a[1]||-0.35),+(a[2]||0.18),+(a[3]||0)]);
 await p.screenshot({path:a[0],omitBackground:true});await b.close();srv.close();});
