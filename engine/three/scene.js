// node scene.js page.html out.png W H [query]
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=__dirname;const types={'.html':'text/html','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const port=srv.address().port;const [pg,out,W,H,qs]=process.argv.slice(2);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('pageerror',e=>console.log('err:',e.message));p.on('console',m=>console.log('page:',m.text()));
 await p.goto(`http://127.0.0.1:${port}/${pg}?w=${W}&h=${H}&${qs||''}`);await p.waitForFunction(()=>window.done,null,{timeout:120000});
 await p.screenshot({path:out,omitBackground:true});await b.close();srv.close();});
