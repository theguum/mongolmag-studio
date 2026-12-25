// the logo mark as a real 3D object: thick letters, the handwritten Gol lies on top of them
window.LOGO3D=o=>{const K=(T,c)=>{const m=new T.MeshPhysicalMaterial({color:new T.Color(c),roughness:.34,clearcoat:.5,clearcoatRoughness:.22,envMapIntensity:1.1});m.userData.keep=true;return m;};
 GL.obj('logo',T=>{const g=new T.Group(),a=new T.Mesh(SOLID(T,PATHS(T,o.svg[0]),{depth:o.depth,bevel:7,seg:8,curve:24,cx:647,cy:473}),K(T,o.color)),b=new T.Mesh(SOLID(T,PATHS(T,o.svg[1]),{depth:16,bevel:2.2,seg:4,curve:24,out:1,cx:647,cy:473}),K(T,o.c2));b.position.z=o.depth/2+34;g.add(a,b);return g;});
 window.EP=()=>[{k:'a',nocap:true,nochap:true,l:()=>'',c:()=>GLS(G=>{G.wall(-o.depth-50,.5);G.put('logo',{x:940,y:450,s:.8,rx:o.rx,ry:o.ry});})}];
 setup({id:'x',title:'',chapters:[],scenes:[{k:'a',id:'a',text:'',lines:['']}]},{duration:5,chapters:[],scenes:[{k:'a',start:0}],words:[],tail:20});};
