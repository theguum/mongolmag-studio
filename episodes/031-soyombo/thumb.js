// 031 Соёмбо: the reel cover (1080×1920; everything important stays inside the 3:4 profile crop, y 240–1680)
window.ART=()=>{const k=Math.PI/180,r={x:540,y:1185,s:2.45,rx:5,ry:-22},
 pose=(G,n)=>{const v=new G.T.Vector3((PC[n][0]-C0[0])*r.s,-(PC[n][1]-C0[1])*r.s,0).applyEuler(new G.T.Euler(r.rx*k,r.ry*k,0,'YXZ'));return {x:r.x+v.x,y:r.y-v.y,z:v.z,s:r.s,rx:r.rx,ry:r.ry,rz:0};};
 return {light:blob(540,1200,1300,1300,'#F9572F',.9)+blob(540,1130,620,760,'#FF8A2A',.45)+RAY(860,560,1300,18,-26,.5),
  html:TX('Хэсэг бүр юу гэсэн үг вэ?',540,408,58,'sm')+BIG('Соёмбо',540,490,FITW('Соёмбо',980,330))
   +GLS(G=>{PN.forEach(n=>G.put(n,pose(G,n)));},'filter:drop-shadow(0 40px 44px rgba(20,4,8,.6));')
   +TG('1686 он',205,960,58,'o',9,0,{st0:1,r:-5})+TG(ARR+'Занабазар',850,905,52,'d',9,0,{st0:1,r:4})};};
