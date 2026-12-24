// Objects for films about writing: paper slab with any drawing, calligraphy brush, phone. (T = THREE)
// Mongolian words on a canvas: vertical, top to bottom. x,y = top centre of the column.
const MGW={mongol:'\u182e\u1823\u1829\u182d\u1823\u182f',bichig:'\u182a\u1822\u1834\u1822\u182d',khaan:'\u182c\u1820\u182d\u1820\u1828',agula:'\u1820\u182d\u1824\u182f\u1820',ulagan:'\u1824\u182f\u1820\u182d\u1820\u1828'};
const MGC=(x,s,X,Y,fs,c='#2A1216')=>{x.save();x.translate(X,Y);x.rotate(Math.PI/2);x.font=`${fs}px "Noto Sans Mongolian"`;x.fillStyle=c;x.textAlign='left';x.textBaseline='middle';x.fillText(s,0,0);const w=x.measureText(s).width;x.restore();return w;};
// a page full of columns, left to right
const MGPAGE=(x,w,h,o={})=>{const {n=6,fs=86,m=70,c='#2A1216',seal=true,skip=0}=o,K=['mongol','bichig','khaan','ulagan','agula'],st=(w-2*m)/n;for(let i=0;i<n;i++){if(i<skip)continue;let y=m,j=i*2;const X=m+st*(i+.5),end=h-m-(i===n-1?h*.38:0);while(y<end-fs*2.2){y+=MGC(x,MGW[K[j++%5]],X,y,fs,c)+fs*.45;}}
 if(seal){const s=st*1.05,X=w-m-s,Y=h-m-s;x.strokeStyle='#E8451F';x.lineWidth=s*.08;x.strokeRect(X,Y,s,s);x.fillStyle='#E8451F';for(let i=0;i<3;i++){x.fillRect(X+s*(.2+i*.25),Y+s*.18,s*.09,s*.64);x.fillRect(X+s*.2,Y+s*(.2+i*.26),s*.6,s*.08);}}};
const PAPER3=(T,o={})=>{const {w=520,h=680,d=16,draw,bg='#FFEBD8',px=2}=o,g=new T.Group(),tx=TEXC(T,w*px,h*px,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);const q=x.createRadialGradient(W/2,H/2,W*.2,W/2,H/2,W*.95);q.addColorStop(0,'rgba(180,90,50,0)');q.addColorStop(1,'rgba(150,60,30,.32)');x.fillStyle=q;x.fillRect(0,0,W,H);draw&&draw(x,W,H);});
 const b=new T.Mesh(RBOX(T,w+14,h+14,d,18,4),MAT.ivory(T,{color:0xffd9bd,roughness:.6}));g.add(b);b.geometry.computeBoundingBox();const z=b.geometry.boundingBox.max.z+1;
 const f=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshPhysicalMaterial({map:tx,roughness:.8,metalness:0,envMapIntensity:.55}));f.position.z=z;g.add(f);g.userData.z=z;return g;};
// BRUSH3: calligraphy brush; the tip is at (0,0,0), the handle goes up
const BRUSH3=T=>{const g=new T.Group(),L=(P,m,n=60)=>{const k=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(P.map(p=>new T.Vector2(...p))).getPoints(50),n),m);g.add(k);return k;};
 L([[.5,0],[5,16],[13,44],[21,82],[24,112],[21,134]],new T.MeshPhysicalMaterial({color:0x241014,roughness:.42,clearcoat:.6,specularIntensity:.7}));
 L([[23,128],[27,132],[27,178],[23,184]],MAT.gold(T));L([[19,180],[21,220],[17,420],[14,600],[12,640],[5,652],[.1,653]],MAT.orange(T,{color:0xd8391a}));
 const r=new T.Mesh(new T.TorusGeometry(16,3.6,14,40,Math.PI*1.7),MAT.gold(T));r.position.y=668;g.add(r);return g;};
// PHONE3: a phone with a drawing on its screen
const PHONE3=(T,draw,o={})=>{const g=new T.Group(),w=360,h=740,b=new T.Mesh(RBOX(T,w,h,34,58,7),MAT.orange(T,{color:0xd8421e}));g.add(b);b.geometry.computeBoundingBox();const z=b.geometry.boundingBox.max.z;
 const tx=TEXC(T,672,1432,(x,W,H)=>{x.beginPath();x.roundRect(0,0,W,H,92);x.clip();const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2a1016');q.addColorStop(1,o.c2||'#7a2c20');x.fillStyle=q;x.fillRect(0,0,W,H);x.fillStyle='#0d0407';x.beginPath();x.roundRect(W/2-95,34,190,50,25);x.fill();draw&&draw(x,W,H);});
 const s=new T.Mesh(new T.PlaneGeometry(336,716),new T.MeshPhysicalMaterial({map:tx,transparent:true,roughness:.25,clearcoat:.6,envMapIntensity:.5}));s.position.z=z+1.5;g.add(s);[[120,60],[30,96]].forEach(([y,H])=>{const k=new T.Mesh(RBOX(T,8,H,14,4,2),MAT.gold(T));k.position.set(w/2+6,y,0);g.add(k);});return g;};
