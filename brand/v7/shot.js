// Still pictures in the v7 "red glass" look: profile, covers, thumbnails.
// node brand/v7/shot.js <art.js> <out.png|jpg> [scale] [name=value …]
// The glass itself (plates, text styles, dial, star) is taken from engine/plate.html, so films and stills always match.
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
(async()=>{const [art,out,scale='1',...kv]=process.argv.slice(2),root=path.resolve(__dirname,'../..');
  const src=fs.readFileSync(path.join(root,'engine/plate.html'),'utf8');
  const css=src.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/html,body\{[^}]*\}/,'');
  const js=src.split('// ---------- maths ----------')[1].split('// ---------- timeline ----------')[0].replace('box-shadow:${out}"','box-shadow:${o.noOut?"none":out}"');
  const page0=path.join(root,'brand/v7/.still-'+process.pid+'.html');
  const code=fs.readFileSync(path.resolve(art),'utf8');
  fs.writeFileSync(page0,`<!doctype html><html><head><meta charset="utf-8"><style>${css}
html,body{overflow:hidden;color:#F5F0E6;font-family:'Inter Display',Inter,sans-serif;font-weight:600;letter-spacing:-.035em;position:relative;background:#0b0b0b}
#art{position:absolute;inset:0;overflow:hidden}</style></head><body><div id="art"></div><script>${js}
S={id:''};const ARG=${JSON.stringify(Object.fromEntries(kv.map(x=>x.split('='))))};
const P=(p,o={})=>plate(norm(p),o.under||'',o.c||'',o);
// main plate of a still: its glow is a real blurred shape (box-shadow shows a faint straight edge at this strength); BG = the backdrop, painted again inside the glass
const HERO=(p,BG,o={})=>{const s=norm(p),m=Math.min(s.w,s.h),u=m/760*(o.u||1),A=s.a*Math.PI/180,dx=Math.cos(A),dy=Math.sin(A),R=s.r*m,c=s.c,q=s.p;
  const g=(of,sg,sp,col)=>'<div class="sq" style="left:'+f1(s.x-s.w/2-sp*u+dx*of*u)+'px;top:'+f1(s.y-s.h/2-sp*u+dy*of*u)+'px;width:'+f1(s.w+2*sp*u)+'px;height:'+f1(s.h+2*sp*u)+'px;border-radius:'+f1(R)+'px;--k:'+s.k+';background:'+col+';filter:blur('+f1(sg*u)+'px)"></div>';
  return g(-16,36,-12,'rgba(244,238,234,'+f3(.30*s.t)+')')+g(90,70,-60,rgb(c,5,HOT.far*q))+g(52,24,-40,rgb(c,5,HOT.out*1.5*q))
   +'<div class="sq" style="left:'+f1(s.x-s.w/2)+'px;top:'+f1(s.y-s.h/2)+'px;width:'+f1(s.w)+'px;height:'+f1(s.h)+'px;border-radius:'+f1(R)+'px;--k:'+s.k+';overflow:hidden"><div class="a" style="left:'+f1(-(s.x-s.w/2))+'px;top:'+f1(-(s.y-s.h/2))+'px;width:'+ART.w+'px;height:'+ART.h+'px">'+BG+'</div></div>'+plate(s,o.under||'',o.c||'',{...o,u:o.u,noOut:true});};
const LOGO=(x,y,h,st='')=>'<img src="'+${JSON.stringify(pathToFileURL(path.join(root,'brand/logo/logo-mark-ivory.svg')).href)}+'" class="a" style="left:'+x+'px;top:'+y+'px;height:'+h+'px;transform:translateX(-50%);'+st+'">';
const BEAM=(x,y,w,h,rot,op,blur=72,red=0)=>'<div class="a" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;transform:rotate('+rot+'deg);background:linear-gradient(180deg,transparent,'+(red?'rgba(128,0,32,.55) 22%,rgba(181,18,42,.80) 50%,rgba(128,0,32,.55) 78%':'rgba(168,162,158,.20) 22%,rgba(244,238,234,.42) 50%,rgba(168,162,158,.20) 78%')+',transparent);filter:blur('+blur+'px);opacity:'+op+'"></div>';
const AIR=(x,y,rx,ry,al,al2)=>'<div class="a" style="inset:0;background:radial-gradient('+rx+'px '+ry+'px at '+x+'px '+y+'px,rgba(181,18,42,'+al+'),rgba(62,0,16,'+(al2??al*.5)+') 48%,transparent 100%)"></div>';
const IMG=p=>${JSON.stringify(pathToFileURL(root+'/').href)}+p;
${code}
</script></body></html>`);
  const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:+scale});p.on('console',m=>console.log('page:',m.text()));p.on('pageerror',e=>console.log('page error:',e.message));
  await p.goto(pathToFileURL(page0).href);const {w,h}=await p.evaluate(()=>({w:ART.w,h:ART.h}));await p.setViewportSize({width:w,height:h});
  await p.evaluate(async()=>{await document.fonts.ready;document.body.style.width=ART.w+'px';document.body.style.height=ART.h+'px';document.getElementById('art').innerHTML=ART.html();await Promise.all([...document.images].map(i=>i.decode().catch(()=>console.log('no picture',i.src))));});
  await p.waitForTimeout(150);await p.screenshot({path:out,...(/\.jpe?g$/.test(out)?{type:'jpeg',quality:94}:{})});
  await b.close();fs.unlinkSync(page0);console.log(out,w*scale+'×'+h*scale,Math.round(fs.statSync(out).size/1024)+' KB');})();
