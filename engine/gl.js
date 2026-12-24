/* МонголМааг v8: real 3D objects for the poster films (three.js, MIT). Needs THREE (assets/lib/three.bundle.js) before it.
   GL.obj(name, build)      build(THREE) -> Object3D, made once
   GLS(fn, css)             a layer inside a beat: fn(G) places objects for this frame; G.put(name,{x,y,z,s,rx,ry,rz,...}) in stage pixels (y down), degrees
   Everything stays a pure function of the time, so frames can be rendered in any order. */
const GL=(()=>{let R,cam,sc,pool=[],q=[],O={},ready=false;const W=1080,H=1920,D=3000;
 const studio=T=>{const s=new T.Scene();   // soft boxes of a photo studio in our colours: white key above left, peach strips, orange floor, dark plum room
  const room=new T.Mesh(new T.SphereGeometry(20,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=p.y*.5+.5;vec3 a=vec3(.95,.20,.05),b=vec3(.20,.045,.045),c=vec3(.10,.035,.05);vec3 k=mix(mix(a,b,smoothstep(.0,.52,h)),c,smoothstep(.5,1.,h));float f=smoothstep(.45,1.,p.z);vec3 g=mix(vec3(.92,.30,.12),vec3(2.5,2.0,1.55),smoothstep(-.42,.34,p.y+p.x*-.35));k=mix(k,g,f);gl_FragColor=vec4(k*1.05,1.);}'}));s.add(room);
  [[-5,7,5,7,4,0xffffff,8.5],[-8,1,3,1.6,9,0xffe6d6,6.5],[8,2.5,2.5,1.4,9,0xffb492,6.5],[3.5,8,-4,6,2,0xffffff,4.5],[0,-8,3,9,3,0xff6a3a,3.2],[1.6,3.4,9,1.1,3.4,0xffffff,2.4]].forEach(([x,y,z,w,h,c,i])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);});return s;};
 const init=()=>{if(ready)return;ready=true;const T=THREE,cv=document.createElement('canvas');cv.width=W;cv.height=H;R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.setPixelRatio(1);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.setClearColor(0,0);
  sc=new T.Scene();cam=new T.PerspectiveCamera(2*Math.atan(H/2/D)*180/Math.PI,W/H,50,9000);cam.position.set(0,0,D);const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(studio(T),.025).texture;
  const key=new T.DirectionalLight(0xfff2e6,1.6);key.position.set(-700,1100,1500);sc.add(key);const rim=new T.DirectionalLight(0xff7a45,2.2);rim.position.set(900,200,-700);sc.add(rim);};
 const G={get T(){return THREE;},put(n,p){const o=O[n];if(!o){console.log('NO OBJ',n);return null;}const r=Math.PI/180;o.visible=true;o.position.set((p.x??540)-W/2,H/2-(p.y??960),p.z||0);o.rotation.order=p.ord||'YXZ';o.rotation.set((p.rx||0)*r,(p.ry||0)*r,-(p.rz||0)*r);const s=p.s??1;if(Array.isArray(s))o.scale.set(...s);else o.scale.setScalar(s);return o;},get env(){return sc.environment;},env0:i=>{sc.environmentIntensity=i;},spin:(y,x=0)=>{sc.environmentRotation.set(x,y,0);}};
 return {obj(n,b){init();const o=b(THREE);o.visible=false;sc.add(o);O[n]=o;return o;},get:n=>O[n],init,
  layer(fn,css=''){q.push(fn);return `<div class="a" data-gl="${q.length-1}" style="inset:0;${css}"></div>`;},reset(){q=[];},
  flush(root){const L=root.querySelectorAll('[data-gl]');if(!L.length)return;init();L.forEach((e,i)=>{Object.values(O).forEach(o=>{o.visible=false;});sc.environmentIntensity=1;sc.environmentRotation.set(0,0,0);q[+e.dataset.gl](G);R.render(sc,cam);
   let c=pool[i];if(!c){c=pool[i]=document.createElement('canvas');c.width=W;c.height=H;c.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px';}const x=c.getContext('2d');x.clearRect(0,0,W,H);x.drawImage(R.domElement,0,0);e.append(c);});}};})();
const GLS=(fn,css)=>GL.layer(fn,css);
// ---------- materials and shapes ----------
const MAT={gold:(T,o={})=>new T.MeshPhysicalMaterial({color:0xffb45a,metalness:1,roughness:.24,clearcoat:.35,clearcoatRoughness:.2,envMapIntensity:1.25,...o}),
 ivory:(T,o={})=>new T.MeshPhysicalMaterial({color:0xfff0e2,metalness:0,roughness:.32,clearcoat:.8,clearcoatRoughness:.18,envMapIntensity:.8,...o}),
 plum:(T,o={})=>new T.MeshPhysicalMaterial({color:0x2a1218,metalness:.1,roughness:.34,clearcoat:1,clearcoatRoughness:.12,...o}),
 orange:(T,o={})=>new T.MeshPhysicalMaterial({color:0xf4512c,metalness:.05,roughness:.32,clearcoat:1,clearcoatRoughness:.14,...o})};
// 2D outlines (y down, as in SVG) -> a bevelled solid centred on (cx,cy)
const SOLID=(T,shapes,o={})=>{const {cx=0,cy=0,depth=18,bevel=3,seg=6,curve=28,crease=.55}=o;let g=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelOffset:o.out?0:-bevel,bevelSegments:seg,curveSegments:curve});g.translate(-cx,-cy,-depth/2);g.scale(1,-1,1);
 const ix=g.index;if(!ix){const p=g.attributes.position.array;for(let i=0;i<p.length;i+=9){for(let k=0;k<3;k++){const a=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=a;}}g.deleteAttribute('normal');g.deleteAttribute('uv');}   // mirrored: turn the triangles round
 g=T.toCreasedNormals(g,crease);
 // front and back faces: a very soft dome instead of a dead flat mirror, so light runs over them as a gradient
 const p=g.attributes.position,n=g.attributes.normal;g.computeBoundingBox();const b=g.boundingBox,R=Math.max(b.max.x-b.min.x,b.max.y-b.min.y)/2,zm=b.max.z-1e-3*depth-1e-4,dm=(o.dome??.30)/R,A=new T.Vector3();
 for(let i=0;i<p.count;i+=3){const s=p.getZ(i)>zm&&p.getZ(i+1)>zm&&p.getZ(i+2)>zm?1:p.getZ(i)<-zm&&p.getZ(i+1)<-zm&&p.getZ(i+2)<-zm?-1:0;if(s)for(let k=0;k<3;k++){A.set(p.getX(i+k)*dm,p.getY(i+k)*dm,s).normalize();n.setXYZ(i+k,A.x,A.y,A.z);}}
 return g;};
const PATHS=(T,d)=>new T.SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths.flatMap(p=>(p.toShapes?p.toShapes():T.SVGLoader.createShapes(p)));
const POLY=(T,pts,holes=[])=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));holes.forEach(h=>s.holes.push(new T.Path(h.map(p=>new T.Vector2(...p)))));return s;};
const ARCP=(cx,cy,r,a0,a1,n=48)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];});
// ---------- ready-made objects ----------
// a letter (outline from engine/glyph.py, 1 em = 1000) as a thick bevelled solid, 1 unit = 1/100 em
const LETTER3=(T,d,w,o={})=>SOLID(T,PATHS(T,d),{cx:w/2,cy:-363,depth:150,bevel:22,seg:8,curve:26,dome:.24,...o});
// a picture drawn with 2D canvas, as a texture
const TEXC=(T,w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
// a sheet of paper that can bend: G.get(name).userData.bend(fn) with fn(u,v)->[dx,dy,dz], u,v in 0..1
const SHEET=(T,w,h,tex,o={})=>{const g=new T.PlaneGeometry(w,h,36,48),b=g.attributes.position.array.slice(),m=new T.MeshPhysicalMaterial({map:tex,roughness:.82,metalness:0,side:T.DoubleSide,envMapIntensity:.62,...o}),s=new T.Mesh(g,m);s.userData.bend=f=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1],d=f(x/w+.5,.5-y/h);p.setXYZ(i,x+d[0],y+d[1],d[2]);}p.needsUpdate=true;g.computeVertexNormals();};return s;};
// a round campaign button: enamel dome in a metal rim
const PIN3=(T,face,rim,r=100)=>{const g=new T.Group(),pts=[];for(let i=0;i<=20;i++){const a=i/20*Math.PI/2;pts.push(new T.Vector2(r*.93*Math.sin(a),r*.30*Math.cos(a)));}const dome=new T.Mesh(new T.LatheGeometry(pts,72),face);
 const uv=dome.geometry.attributes.uv,p=dome.geometry.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/(2*r*.93),.5-p.getZ(i)/(2*r*.93));dome.rotation.x=Math.PI/2;const ring=new T.Mesh(new T.TorusGeometry(r*.93,r*.07,18,90),rim),back=new T.Mesh(new T.CylinderGeometry(r*.93,r*.9,r*.1,72),rim);back.rotation.x=Math.PI/2;back.position.z=-r*.05;g.add(dome,ring,back);return g;};
// the Earth in our colours: golden land on dark lacquer (needs C110 from long/geo.js)
const GLOBE3=(T,r=300,o={})=>{const W=4096,H=2048,land=(x,fill,line)=>{(window.C50||window.C110).forEach(f=>{const G=f.geometry,P=G.type==='Polygon'?[G.coordinates]:G.coordinates;P.forEach(p=>{x.beginPath();p.forEach(rg=>{rg.forEach(([a,b],i)=>{const X=(a+180)/360*W,Y=(90-b)/180*H;i?x.lineTo(X,Y):x.moveTo(X,Y);});x.closePath();});x.fillStyle=fill;x.fill('evenodd');if(line){x.strokeStyle=line;x.lineWidth=2;x.stroke();}});});};
 const map=TEXC(T,W,H,(x)=>{x.fillStyle=o.sea||'#2a0f16';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,155,119,.16)';x.lineWidth=2;for(let i=0;i<36;i++){x.beginPath();x.moveTo(i*W/36,0);x.lineTo(i*W/36,H);x.stroke();}for(let i=1;i<18;i++){x.beginPath();x.moveTo(0,i*H/18);x.lineTo(W,i*H/18);x.stroke();}land(x,o.land||'#FFC27A','rgba(150,60,20,.55)');});
 const rm=TEXC(T,W/2,H/2,x=>{x.scale(.5,.5);x.fillStyle='rgb(0,70,40)';x.fillRect(0,0,W,H);land(x,'rgb(0,96,235)');});rm.colorSpace='';const bm=TEXC(T,W/2,H/2,x=>{x.scale(.5,.5);x.fillStyle='#000';x.fillRect(0,0,W,H);land(x,'#fff');});bm.colorSpace='';
 return new T.Mesh(new T.SphereGeometry(r,128,80),new T.MeshPhysicalMaterial({map,roughnessMap:rm,metalnessMap:rm,roughness:1,metalness:1,bumpMap:bm,bumpScale:2.2,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:1.15}));};
// a keyboard key: rounded, narrower at the top, legend printed on it. u = width in keys
const KEYCAP=(T,label,o={})=>{const u=o.u||1,s=100,w=s*u-8,d=s-8,h=o.h||62,g=new T.RoundedBoxGeometry(w,h,d,7,o.r||13),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=(p.getY(i)/h+.5),t=1-.0*k,ix=lerp(0,11,k),iz=lerp(0,11,k);p.setX(i,p.getX(i)-Math.sign(p.getX(i))*Math.min(Math.abs(p.getX(i)),ix)*Math.min(1,Math.abs(p.getX(i))/(w/2-14)));p.setZ(i,p.getZ(i)-Math.sign(p.getZ(i))*Math.min(Math.abs(p.getZ(i)),iz)*Math.min(1,Math.abs(p.getZ(i))/(d/2-14))-2*k);}g.computeVertexNormals();
 const G=new T.Group(),b=new T.Mesh(g,o.mat);G.add(b);if(label){const cw=Math.round(256*(w-22)/(d-22)),tx=TEXC(T,cw*2,512,(x,W,H)=>{x.fillStyle=o.ink||'#2A1614';x.textAlign='center';x.textBaseline='middle';x.font=`${o.wt||700} ${o.fs||(label.length>1?190:300)}px "Inter Display"`;x.fillText(label,W/2,H/2+14);});
  const m=new T.Mesh(new T.PlaneGeometry(w-22,d-22),new T.MeshPhysicalMaterial({map:tx,transparent:true,roughness:.4,metalness:0,envMapIntensity:.5,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.position.set(0,h/2+.6,-2);G.add(m);}return G;};
