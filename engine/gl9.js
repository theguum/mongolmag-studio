/* МонголМааг «эх загвар» (master look, 12/25): the same 3D objects as gl.js, lit and shadowed like a photograph.
   Loaded AFTER gl.js by poster9.html; it replaces the renderer inside GL and leaves every object library as it is.
   - ONE soft key light from the upper left (the brand light), a weak sky light that darkens corners, a calm studio in the reflections
   - real shadows: on the object itself, on a wall just behind it, and on a floor under it when G.put(...,{fl:true})
   - every frame is the average of N slightly different renders: soft shadow edges, smooth outlines (window.GLN, default 16)
   - lacquer is toned down to satin when an object is registered, so the old objects lose their toy shine (userData.keep = leave as is)
   Extra: G.wall(z|false, darkness) · G.light({az,el,soft,key,sky,env,exp}) · G.put(name,{fl:true|dy}) · MAT9.* materials
   Hold frames: a layer in which nothing changed since it was drawn (same places, turns, hands, light) is shown again without drawing it anew;
   a film where the object stands still costs one render, not one per frame. userData.dyn=true on an object = always draw. window.GLHOLD=false switches it off.
   Everything is still a pure function of the time: the same sample pattern in every frame, so nothing flickers. */
(()=>{
 const T=THREE,W=typeof VW>'u'?1080:VW,H=typeof VH>'u'?1920:VH,D=3000,rad=Math.PI/180;
 let R,cam,sc,key,sky,rtA,rtS,qsc,qcam,mAdd,mOut,wall,floor,ready=false,q=[],fno=0;const kept=[],O={};   // kept = drawn layers {s what was in it, c canvas, f frame it was last shown in}
 // the brand light: from the upper left, in front. az = degrees to the left (-) of the camera, el = height, soft = size of the lamp in degrees
 const BRAND={az:-40,el:44,soft:5,key:3.8,sky:.8,env:.42,ks:.82,ss:.6,exp:1,dark:.62,gap:40};let L={...BRAND},wz=null,won=true,fon=false;
 const hal=(i,b)=>{let f=1,x=0;while(i>0){f/=b;x+=f*(i%b);i=Math.floor(i/b);}return x;};
 const dirOf=(az,el)=>new T.Vector3(Math.sin(az*rad)*Math.cos(el*rad),Math.sin(el*rad),Math.cos(az*rad)*Math.cos(el*rad));
 const QX=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2);
 // what the objects reflect: a dark room, the glow of our backdrop low behind them, one big soft box upper left, a thin strip right, a hair light
 const studio=()=>{const s=new T.Scene();
  s.add(new T.Mesh(new T.SphereGeometry(20,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 p;void main(){float h=p.y*.5+.5;vec3 lo=vec3(.40,.12,.055),mid=vec3(.10,.055,.06),hi=vec3(.045,.035,.045);vec3 k=mix(mix(lo,mid,smoothstep(0.,.45,h)),hi,smoothstep(.45,1.,h));k+=vec3(.30,.09,.04)*smoothstep(.2,1.,-p.z)*(1.-h)*1.2;gl_FragColor=vec4(k,1.);}'})));
  [[-7,8,7,9,7,0xfff6ee,7.5],[9,1.5,5,2,8,0xffe9dc,1.3],[3,9,-5,8,2,0xffffff,2.2]].forEach(([x,y,z,w,h,c,i])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);});return s;};
 const init=()=>{if(ready)return;ready=true;const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.setPixelRatio(1);R.setClearColor(0,0);
  R.toneMapping=T.NeutralToneMapping||T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type={basic:T.BasicShadowMap,pcf:T.PCFShadowMap,soft:T.PCFSoftShadowMap,vsm:T.VSMShadowMap}[(window.GLOPT||{}).shadow||'soft'];
  sc=new T.Scene();cam=new T.PerspectiveCamera(2*Math.atan(H/2/D)*180/Math.PI,W/H,50,9000);cam.position.set(0,0,D);
  sc.environment=new T.PMREMGenerator(R).fromScene(studio(),.03).texture;
  const lamp=(c,size)=>{const l=new T.DirectionalLight(c,1);l.castShadow=true;l.shadow.mapSize.set(size,size);l.shadow.bias=-.0003;l.shadow.normalBias=2.2;sc.add(l,l.target);return l;};
  key=lamp(0xfff3e8,2048);sky=lamp(0xffeadd,1024);
  const SM=()=>new T.ShadowMaterial({color:0x16070b,opacity:.5,transparent:true,depthWrite:false});
  wall=new T.Mesh(new T.PlaneGeometry(12000,8000),SM());wall.receiveShadow=true;wall.renderOrder=-2;sc.add(wall);
  floor=new T.Mesh(new T.PlaneGeometry(12000,12000),SM());floor.receiveShadow=true;floor.renderOrder=-1;sc.add(floor);
  const o={type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter};rtA=new T.WebGLRenderTarget(W,H,{...o,depthBuffer:true});rtS=new T.WebGLRenderTarget(W,H,{...o,depthBuffer:false});
  qsc=new T.Scene();qcam=new T.OrthographicCamera(-1,1,1,-1,0,1);const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  mAdd=new T.ShaderMaterial({uniforms:{t:{value:null},k:{value:1}},vertexShader:vs,fragmentShader:'uniform sampler2D t;uniform float k;varying vec2 u;void main(){gl_FragColor=texture2D(t,u)*k;}',blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,depthTest:false,depthWrite:false,transparent:true,toneMapped:false});
  mOut=new T.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:vs,fragmentShader:'uniform sampler2D t;varying vec2 u;void main(){vec4 c=texture2D(t,u);float a=clamp(c.a,0.,1.);gl_FragColor=vec4(c.a>.0001?c.rgb/c.a:vec3(0.),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor=vec4(gl_FragColor.rgb*a,a);}',blending:T.NoBlending,depthTest:false,depthWrite:false});
  qsc.add(new T.Mesh(new T.PlaneGeometry(2,2),mAdd));};
 // lacquer -> satin; everything throws and takes shadows
 const satin=o=>{o.traverse(m=>{if(!m.isMesh)return;let cast=true;(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{if(!x)return;if(x.transparent&&!(x.alphaTest>0))cast=false;
   if(x.isMeshPhysicalMaterial&&!o.userData.keep&&!x.userData.keep){if(x.metalness<.6){x.clearcoat*=.3;x.roughness=Math.max(x.roughness,.5);}else x.roughness=Math.max(x.roughness,.3);}});m.castShadow=cast;m.receiveShadow=true;});};
 const G={get T(){return T;},
  put(n,p){const o=O[n];if(!o){console.log('NO OBJ',n);return null;}o.visible=true;o.position.set((p.x??W/2)-W/2,H/2-(p.y??H/2),p.z||0);o.rotation.order=p.ord||'YXZ';o.rotation.set((p.rx||0)*rad,(p.ry||0)*rad,-(p.rz||0)*rad);const s=p.s??1;if(Array.isArray(s))o.scale.set(...s);else o.scale.setScalar(s);
   if(p.fl!==undefined&&p.fl!==false){o.updateMatrixWorld(true);const b=o.userData._bb;floor.position.set((b.min.x+b.max.x)/2,b.min.y+(p.fl===true?0:p.fl),(b.min.z+b.max.z)/2).applyMatrix4(o.matrixWorld);floor.quaternion.copy(o.quaternion).multiply(QX);floor.visible=true;fon=true;}return o;},
  get env(){return sc.environment;},env0:i=>{sc.environmentIntensity=i*L.env;},spin:(y,x=0)=>{sc.environmentRotation.set(x,y,0);},
  wall:(z,dark)=>{if(z===false)won=false;else{won=true;wz=z??null;if(dark!==undefined)L.dark=dark;}},light:o=>{Object.assign(L,o);sc.environmentIntensity=L.env;}};
 // everything that decides how a layer looks, as one string: the light, the wall and the floor, every visible part's place, colour and picture
 const sigOf=N=>{const a=[N,JSON.stringify(L),wz,won,fon,sc.environmentRotation.x,sc.environmentRotation.y,sc.environmentIntensity];let dyn=false;
  for(const n in O){const o=O[n];if(!o.visible)continue;a.push(n);if(o.userData.dyn)dyn=true;o.traverseVisible(m=>{const e=m.matrixWorld.elements;for(let i=0;i<16;i++)a.push(Math.round(e[i]*1e3));
   if(m.isMesh)(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{if(!x)return;a.push(Math.round((x.opacity??1)*1e3));if(x.color)a.push(x.color.getHex());if(x.emissive)a.push(x.emissive.getHex(),x.emissiveIntensity);if(x.map)a.push(x.map.version);});});}
  return dyn?null:a.join(',');};
 // a canvas no kept layer needs: the one shown longest ago, never one that is on the stage in this frame
 const spare=()=>{let j=-1;if(kept.length>=4)kept.forEach((z,i)=>{if(z.f!==fno&&(j<0||z.f<kept[j].f))j=i;});if(j>=0)return kept.splice(j,1)[0].c;
  const c=document.createElement('canvas');c.width=W;c.height=H;c.style.cssText='position:absolute;left:0;top:0;width:'+W+'px;height:'+H+'px';return c;};
 const flush=root=>{const E=root.querySelectorAll('[data-gl]');if(!E.length)return;init();fno++;const N=window.GLN||16,V=T.Vector3;
  E.forEach((e,i)=>{const t0=performance.now();Object.values(O).forEach(o=>{o.visible=false;});L={...BRAND};wz=null;won=true;fon=false;floor.visible=false;sc.environmentRotation.set(0,0,0);sc.environmentIntensity=L.env;q[+e.dataset.gl](G);
   const box=new T.Box3(),b1=new T.Box3();Object.values(O).forEach(o=>{if(!o.visible)return;o.updateMatrixWorld(true);box.union(b1.copy(o.userData._bb).applyMatrix4(o.matrixWorld));});
   const sg=window.GLHOLD===false?null:sigOf(N),old=sg&&kept.find(z=>z.s===sg);
   if(old){if(old.f===fno){const c2=spare(),x2=c2.getContext('2d');x2.clearRect(0,0,W,H);x2.drawImage(old.c,0,0);kept.push({s:null,c:c2,f:fno});e.append(c2);}else{old.f=fno;e.append(old.c);}if(window.GLT)console.log('GL9 layer',i,'held');return;}
   const c=spare(),x=c.getContext('2d');x.clearRect(0,0,W,H);kept.push({s:sg,c,f:fno});e.append(c);if(box.isEmpty())return;
   const ctr=box.getCenter(new V()),br=box.getSize(new V()).length()/2;
   wall.visible=won&&!(fon&&wz===null);wall.position.set(0,0,wz??(box.min.z-L.gap));wall.material.opacity=floor.material.opacity=L.dark;
   const fit=(l,ext)=>{const s=l.shadow.camera;s.left=-ext;s.right=ext;s.top=ext;s.bottom=-ext;s.near=10;s.far=br*8+4000;s.updateProjectionMatrix();l.target.position.copy(ctr);l.target.updateMatrixWorld();};
   fit(key,br*1.06+30);fit(sky,br*1.06+30);key.intensity=L.key;sky.intensity=L.sky;key.shadow.intensity=L.ks;sky.shadow.intensity=L.ss;R.toneMappingExposure=L.exp;
   const d0=dirOf(L.az,L.el),ax=new V().crossVectors(new V(0,1,0),d0).normalize(),ay=new V().crossVectors(d0,ax),sr=Math.tan(L.soft*rad),s0=new V(0,.5,.87).normalize(),bx=new V(1,0,0),by=new V().crossVectors(s0,bx),far=br*3+1800;
   R.setRenderTarget(rtS);R.clear();qsc.children[0].material=mAdd;mAdd.uniforms.t.value=rtA.texture;mAdd.uniforms.k.value=1/N;
   for(let k=0;k<N;k++){const u=Math.sqrt((k+.5)/N),a=k*2.39996323,v=Math.sqrt(hal(k+1,2))*Math.sin(62*rad),w=2*Math.PI*hal(k+1,3);
    key.position.copy(d0).addScaledVector(ax,u*Math.cos(a)*sr).addScaledVector(ay,u*Math.sin(a)*sr).normalize().multiplyScalar(far).add(ctr);
    sky.position.copy(s0).multiplyScalar(Math.sqrt(1-v*v)).addScaledVector(bx,v*Math.cos(w)).addScaledVector(by,v*Math.sin(w)).multiplyScalar(far).add(ctr);
    cam.setViewOffset(W,H,hal(k+1,5)-.5,hal(k+1,7)-.5,W,H);R.setRenderTarget(rtA);R.clear();R.render(sc,cam);
    R.setRenderTarget(rtS);R.autoClear=false;R.render(qsc,qcam);R.autoClear=true;}
   cam.clearViewOffset();R.setRenderTarget(null);qsc.children[0].material=mOut;mOut.uniforms.t.value=rtS.texture;R.render(qsc,qcam);x.drawImage(R.domElement,0,0);if(window.GLT)console.log('GL9 layer',i,'N',N,Math.round(performance.now()-t0),'ms');});};
 Object.assign(GL,{obj(n,b){init();const o=b(T);o.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(o);if(bb.isEmpty())bb.set(new T.Vector3(-1,-1,-1),new T.Vector3(1,1,1));o.userData._bb=bb;satin(o);o.visible=false;sc.add(o);O[n]=o;return o;},
  get:n=>O[n],init,layer(fn,css=''){q.push(fn);return `<div class="a" data-gl="${q.length-1}" style="inset:0;${css}"></div>`;},reset(){q=[];},flush});
 window.GL9=true;
})();
