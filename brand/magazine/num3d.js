// A number as a real 3D object on a transparent ground: node brand/magazine/num3d.js <number> <out.png> [--color #F5F0E6] [--ry -12] [--rx 5]
// or the logo: node brand/magazine/num3d.js logo <out.png> --svg brand/logo/logo-mark-ivory.svg --color <letters> --c2 <Gol>
// lit and shadowed by engine/gl9.js (the master look); 1920×1080 px, the figure ≈1700 px wide for three digits
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),R=path.join(__dirname,'../..'),A=process.argv,opt=(k,d)=>{const i=A.indexOf('--'+k);return i>0?A[i+1]:d;};
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('page error:',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
 await p.goto('file://'+path.join(R,'engine/poster9.html')+'?long');await p.addScriptTag({path:path.join(__dirname,'glyphs.js')});await p.addScriptTag({path:path.join(__dirname,'logo3d.js')});
 const svg=opt('svg',null);await p.evaluate(o=>{window.GLN=40;if(o.svg){LOGO3D(o);return;}const adv=[...o.n].map(c=>GLY[c][0]),tr=-52,W=adv.reduce((a,x)=>a+x+tr,-tr);
  GL.obj('num',T=>{const g=new T.Group(),m=new T.MeshPhysicalMaterial({color:new T.Color(o.color),roughness:.34,clearcoat:.5,clearcoatRoughness:.22,envMapIntensity:1.1});m.userData.keep=true;let x=-W/2;
   [...o.n].forEach((c,i)=>{const s=new T.Mesh(SOLID(T,PATHS(T,GLY[c][1]),{depth:o.depth,bevel:15,seg:10,curve:40,cx:-x,cy:-364}),m);g.add(s);x+=adv[i]+tr;});return g;});
  const z=Math.min(1,1660/W);window.EP=()=>[{k:'a',nocap:true,nochap:true,l:()=>'',c:()=>GLS(G=>{G.wall(-o.depth-60,.55);G.put('num',{x:940,y:520,s:z,rx:o.rx,ry:o.ry});})}];
  setup({id:'x',title:'',chapters:[],scenes:[{k:'a',id:'a',text:'',lines:['']}]},{duration:5,chapters:[],scenes:[{k:'a',start:0}],words:[],tail:20});},{n:A[2],color:opt('color','#F5F0E6'),rx:+opt('rx',5),ry:+opt('ry',-12),depth:+opt('depth',150),svg:svg&&[...fs.readFileSync(svg,'utf8').matchAll(/fill="(#\w+)"[^>]*? d="([^"]+)"/g)].map(m=>m[2]),c2:opt('c2','#FFF6EC')}).catch(e=>console.log(e.message));
 await p.evaluate(()=>render(.02));const d=await p.evaluate(()=>{const c=document.querySelector('[data-gl] canvas');return c&&c.toDataURL('image/png');});
 if(!d)console.log('no canvas');else{fs.writeFileSync(A[3],Buffer.from(d.split(',')[1],'base64'));console.log(A[3],fs.statSync(A[3]).size);}await b.close();})();
