// 3D things for films about horses: stirrup, composite bow, arrow. Loaded by poster.js through window.STIRRUP3 / BOW3 / ARROW3
const STIRRUP3=(T,o={})=>{const st=new T.MeshPhysicalMaterial({color:o.c||0xe9dccf,metalness:1,roughness:.3,clearcoat:.5,envMapIntensity:1.25}),go=MAT.gold(T),le=new T.MeshPhysicalMaterial({color:0x7a3318,roughness:.55,clearcoat:.35,clearcoatRoughness:.4}),g=new T.Group();
 // the bow of the stirrup: an arch that widens to the foot plate
 const P=[];for(let i=0;i<=40;i++){const a=lerp(-28,208,i/40)*Math.PI/180;P.push(new T.Vector3(150*Math.cos(a),165*Math.sin(a)*(Math.sin(a)>0?1.05:.9),0));}
 g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),120,17,18),st));
 const pl=new T.Mesh(new T.CylinderGeometry(148,132,24,72),st);pl.scale.z=.62;pl.position.y=-88;g.add(pl);const pr=new T.Mesh(new T.TorusGeometry(142,7,14,90),go);pr.rotation.x=Math.PI/2;pr.scale.y=.62;pr.position.y=-76;g.add(pr);
 for(let i=-3;i<=3;i++){const b=new T.Mesh(new T.CylinderGeometry(4,4,150*Math.sqrt(1-(i/4.2)**2),12),go);b.rotation.x=Math.PI/2;b.position.set(i*32,-75,0);g.add(b);}
 const ey=new T.Mesh(new T.RoundedBoxGeometry(92,56,34,5,12),st);ey.position.y=192;g.add(ey);const sl=new T.Mesh(new T.RoundedBoxGeometry(60,16,40,3,6),MAT.plum(T));sl.position.y=196;g.add(sl);
 [-1,1].forEach(s=>{const d=new T.Mesh(new T.SphereGeometry(23,32,24),go);d.position.set(s*118,120,0);g.add(d);});
 const str=new T.Mesh(new T.RoundedBoxGeometry(56,900,13,4,5),le);str.position.y=640;g.add(str);[1,-1].forEach(s=>{const q=new T.Mesh(new T.CylinderGeometry(2.2,2.2,880,8),go);q.position.set(s*20,640,8);g.add(q);});return g;};
// composite bow, set(d) d 0..1 = how far the string is drawn; axis upright, string on the left (-x), arrow flies to +x
const BOW3=T=>{const g=new T.Group(),horn=new T.MeshPhysicalMaterial({color:0x2a1210,roughness:.25,clearcoat:1}),wood=new T.MeshPhysicalMaterial({color:0xc4682f,roughness:.42,clearcoat:.7}),sin=new T.MeshPhysicalMaterial({color:0xf1ddc4,roughness:.55,clearcoat:.3}),go=MAT.gold(T),sm=new T.MeshPhysicalMaterial({color:0xfff0e2,roughness:.4}),parts=[],N=46;
 const curve=d=>{const f=d;return s=>{ // s 0..1 from the grip to the tip; returns x,y
   const y=lerp(330,262,f)*s*(1-.10*s*s),bx=Math.sin(s*Math.PI*.86)*lerp(34,18,f)-Math.pow(s,2)*lerp(92,196,f)+Math.pow(Math.max(0,s-.74)/.26,1.6)*lerp(66,44,f);return [bx,y];};};
 const mk=(r0,r1,off,m,s0,s1,w)=>{[1,-1].forEach(sd=>{const me=new T.Mesh(new T.BufferGeometry(),m);me.userData={r0,r1,off,s0,s1,sd,w};parts.push(me);g.add(me);});};
 mk(15,10,0,wood,0,1,1.35);mk(9,6,-11,horn,.05,.8,1.5);mk(8,5,11,sin,.05,.8,1.45);mk(17,17,0,go,.115,.145,1.45);mk(14,13,0,go,.77,.80,1.45);
 const grip=new T.Mesh(new T.CapsuleGeometry(23,66,10,28),new T.MeshPhysicalMaterial({color:0x6d261f,roughness:.6,clearcoat:.3}));g.add(grip);const str=new T.Mesh(new T.BufferGeometry(),sm);g.add(str);
 g.userData.set=d=>{const c=curve(clamp(d));parts.forEach(p=>{const u=p.userData,P=[];for(let i=0;i<=N;i++){const s=lerp(u.s0,u.s1,i/N),[x,y]=c(s);P.push(new T.Vector3(x+u.off,u.sd*y,0));}const cv=new T.CatmullRomCurve3(P),t=new T.TubeGeometry(cv,N,1,14),a=t.attributes.position,n=t.attributes.normal;for(let i=0;i<=N;i++){const r=lerp(u.r0,u.r1,i/N),q=cv.getPointAt(i/N);for(let j=0;j<=14;j++){const k=i*15+j;a.setXYZ(k,q.x+n.getX(k)*r*.72,q.y+n.getY(k)*r*.72,n.getZ(k)*r*u.w);}}t.computeVertexNormals();p.geometry.dispose();p.geometry=t;});
  const [tx,ty]=c(.985),nx=lerp(tx-2,-330,clamp(d));g.userData.nock=nx;str.geometry.dispose();str.geometry=MERGE(T,[STICK(T,[tx,ty,0],[nx,0,0],3,8),STICK(T,[nx,0,0],[tx,-ty,0],3,8)]);return g;};g.userData.set(0);return g;};
const ARROW3=T=>{const g=new T.Group(),wd=new T.MeshPhysicalMaterial({color:0xe7b27c,roughness:.45,clearcoat:.5}),st=new T.MeshPhysicalMaterial({color:0xf0e2d8,metalness:1,roughness:.22,envMapIntensity:1.3}),fe=new T.MeshPhysicalMaterial({color:0xf4512c,roughness:.6,side:2});
 const s=new T.Mesh(new T.CylinderGeometry(6,6,430,16),wd);s.rotation.z=Math.PI/2;s.position.x=215;const h=new T.Mesh(new T.ConeGeometry(17,66,4),st);h.rotation.z=-Math.PI/2;h.scale.z=.45;h.position.x=460;g.add(s,h);
 for(let i=0;i<3;i++){const q=new T.Shape();q.moveTo(0,5);q.lineTo(24,30);q.lineTo(96,26);q.lineTo(118,5);const m=new T.Mesh(new T.ShapeGeometry(q),fe);m.position.x=14;m.rotation.x=i*Math.PI*2/3;g.add(m);}return g;};
