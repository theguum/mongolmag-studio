// L002 cover in the v8 look: banknotes and coins (12/25: new covers for every published video)
const TUGF=T=>TEXC(T,512,512,(x,w)=>{const g=x.createRadialGradient(200,170,30,256,256,300);g.addColorStop(0,'#FFE9C2');g.addColorStop(.55,'#F6B25C');g.addColorStop(1,'#C9702A');x.fillStyle=g;x.fillRect(0,0,w,w);x.strokeStyle='rgba(120,44,14,.55)';x.lineWidth=13;x.beginPath();x.arc(256,256,206,0,7);x.stroke();x.fillStyle='#8A3512';x.textAlign='center';x.textBaseline='middle';x.font='800 320px Inter,Arial';x.fillText('₮',256,276);}),
 TUG=T=>{const g=new T.Group(),go=MAT.gold(T),m=new T.MeshPhysicalMaterial({map:TUGF(T),roughness:.35,metalness:.35,clearcoat:.6}),b=new T.Mesh(new T.CylinderGeometry(200,200,36,100),go),r=new T.Mesh(new T.TorusGeometry(196,13,20,100),go),f=new T.Mesh(new T.CircleGeometry(188,90),m);b.rotation.x=Math.PI/2;r.position.z=16;f.position.z=20;g.add(b,r,f);return g;};
window.EPGL=()=>{GL.obj('a',T=>CASH3(T));GL.obj('b',T=>TUG(T));GL.obj('c',T=>TUG(T));};
window.ART=()=>({light:blob(1420,620,1600,1300,'#F9572F',.95)+RAY(1520,300,1200,18,-22,.5),
 html:GLS(G=>{G.put('a',{ord:'XYZ',x:1450,y:800,s:2.15,rx:26,ry:-26});})+GLS(G=>{G.put('b',{ord:'XYZ',x:1300,y:400,s:.78,rx:6,ry:-28,rz:-8});G.put('c',{ord:'XYZ',x:1680,y:330,s:.6,rx:-10,ry:24,rz:12});})
  +[["Мөнгө", 180, 720, 270], ["хэвлээд", 435, 820, 250], ["баяжих уу?", 680, 850, 230]].map(([s,y,w,m])=>BIG(s,70+w/2,y,FITW(s,w,m))).join('')
  +TG('Герман, 1923 оны сургамж',1410,960,50,'o',9,0,{st0:1,r:-2})});
