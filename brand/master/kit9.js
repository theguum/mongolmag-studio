// МонголМааг «эх загвар»: prototype helpers for the sample frames
const INK='#FFF6F0',PEACH='#FFC9B0',DIM='rgba(255,236,226,.6)',ORG='#F15A3A',PAPER='#F4ECE4',PLUM='#22121A';
const WHITE9='background-image:linear-gradient(180deg,#FFFFFF 25%,#FFEDE2 95%);';
const BL=(s,x,y,fs,o={})=>BIG(s,x+HL(s).w*fs/2,y,fs,{lc:WHITE9,...o});      // big line, left edge at x
const BC=(s,y,fs,o={})=>BIG(s,VW/2,y,fs,{lc:WHITE9,...o});                 // big line, centred
const SL=(s,x,y,fs=40,c=PEACH)=>`<div class="a n" style="left:${x}px;top:${y}px;font-size:${fs}px;font-weight:600;letter-spacing:-.02em;color:${c}">${s}</div>`;
const SC=(s,y,fs=40,c=PEACH)=>`<div class="a" style="left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;font-weight:600;letter-spacing:-.02em;color:${c}">${s}</div>`;
const BG9=(o={})=>{const {x=1300,y=520,w=1500,k=1,c='#F9572F',v=.5}=o;return `<div class="a" style="inset:0;background:#190B11"></div>`+blob(x,y,w*1.35,w*1.0,'#7A2A1E',1*k)+blob(x-40,y-20,w*.78,w*.6,c,1*k)+blob(x-120,y-90,w*.36,w*.28,'#FF9B77',.7*k)
 +`<div class="a" style="inset:0;background:radial-gradient(125% 100% at ${f1(x/VW*100)}% ${f1(y/VH*100)}%,transparent 45%,rgba(10,4,8,${v}) 100%)"></div>`;};
const CAP9=(s,n,top=946)=>`<div class="a" style="left:0;right:0;top:${top}px;display:flex;justify-content:center"><div style="height:80px;padding:0 38px;border-radius:40px;background:rgba(16,7,10,.7);display:flex;align-items:center;font-size:44px;font-weight:700;letter-spacing:-.035em;white-space:nowrap">${s.split(' ').map((x,i)=>`<span style="color:${i<n?'#FFF6F0':'rgba(255,232,220,.42)'}">${x}&nbsp;</span>`).join('')}</div></div>`;
const CH9=(n,s)=>`<div class="a n" style="left:64px;top:60px;display:flex;align-items:center;gap:14px;font-size:27px;font-weight:600;letter-spacing:-.02em;color:rgba(255,236,226,.74)"><span style="width:42px;height:42px;border-radius:13px;background:${ORG};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800">${n}</span>${s}</div>`;
const TAG9=(s,x,y,fs=30)=>`<div class="a n" style="left:${x}px;top:${y}px;height:${f1(fs*1.9)}px;padding:0 ${f1(fs*.8)}px;border-radius:${f1(fs*.95)}px;background:rgba(255,240,232,.1);box-shadow:inset 0 0 0 1.5px rgba(255,240,232,.16);display:flex;align-items:center;font-size:${fs}px;font-weight:600;letter-spacing:-.02em;color:#FFE2D2">${s}</div>`;
const SHD='box-shadow:26px 34px 70px rgba(6,2,4,.5),8px 11px 20px rgba(6,2,4,.32);';     // the brand light on flat cards: shadow falls down-right
const CARD9=(x,y,w,h,inner,o={})=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${o.r??40}px;background:${o.bg??PAPER};color:${o.c??PLUM};${SHD}${o.css||''}">${inner}</div>`;
const CRD9=s=>`<div class="a n" style="right:64px;top:902px;font-size:20px;font-weight:500;color:rgba(255,236,226,.55)">${s}</div>`;
// a wall clock made like a real one: white case, printed dial, thin black hands, orange second hand
const CLOCK9=T=>{const g=new T.Group(),K=o=>{const m=new T.MeshPhysicalMaterial(o);m.userData.keep=true;return m;};
 const wh=K({color:0xf2ece4,roughness:.5,clearcoat:.15,clearcoatRoughness:.45}),bk=K({color:0x1b1517,roughness:.45}),og=K({color:0xee4f2c,roughness:.42,clearcoat:.2});
 const P=[[0,-34],[250,-34],[262,-26],[264,-10],[264,22],[260,31],[251,35],[243,32],[239,25],[238,12]].map(p=>new T.Vector2(...p)),cs=new T.Mesh(new T.LatheGeometry(P,128),wh);cs.rotation.x=Math.PI/2;g.add(cs);
 const tx=TEXC(T,1536,1536,(x,w)=>{const c=w/2,u=w/476;x.fillStyle='#f6f1ea';x.fillRect(0,0,w,w);x.translate(c,c);x.fillStyle='#1b1517';
  for(let i=0;i<60;i++){x.save();x.rotate(i*Math.PI/30);const b=i%5===0;x.fillRect(-(b?3.2:1.3)*u,-228*u,(b?6.4:2.6)*u,(b?22:11)*u);x.restore();}
  x.textAlign='center';x.textBaseline='middle';x.font=`600 ${44*u}px "Inter Display"`;for(let i=1;i<=12;i++){const a=i*Math.PI/6;x.fillText(String(i),Math.sin(a)*176*u,-Math.cos(a)*176*u+2*u);}
  x.font=`700 ${15*u}px "Inter Display"`;x.fillStyle='#6b4a44';x.fillText('monmag',0,-86*u);});
 const dial=new T.Mesh(new T.CircleGeometry(238.4,128),K({map:tx,roughness:.78,envMapIntensity:.7}));dial.position.z=12.4;g.add(dial);
 const hand=(w,l0,l1,z,m,th=4)=>{const h=new T.Group(),b=new T.Mesh(RBOX(T,w,l0+l1,th,w/2-.5,1),m);b.position.set(0,(l1-l0)/2,z);h.add(b);g.add(h);return h;};
 const hh=hand(13,26,132,19,bk),mh=hand(9,30,198,25,bk),sh=hand(3.4,58,206,31,og,3);const cw=new T.Mesh(new T.CylinderGeometry(9,9,3,40),og);cw.rotation.x=Math.PI/2;cw.position.set(0,-44,31);sh.add(cw);
 const cap=new T.Mesh(new T.CylinderGeometry(11,11,10,48),bk);cap.rotation.x=Math.PI/2;cap.position.z=31;g.add(cap);const pin=new T.Mesh(new T.CylinderGeometry(4.5,4.5,6,32),og);pin.rotation.x=Math.PI/2;pin.position.z=36;g.add(pin);
 g.userData.set=(h,m,s)=>{hh.rotation.z=-(h%12+m/60)*Math.PI/6;mh.rotation.z=-(m+s/60)*Math.PI/30;sh.rotation.z=-s*Math.PI/30;};g.userData.set(10,9,36);return g;};
// a stone sundial for the latitude of Ulaanbaatar (47.9°): the brass gnomon throws a real shadow across the hour lines
const SUNDIAL9=T=>{const g=new T.Group(),K=o=>{const m=new T.MeshPhysicalMaterial(o);m.userData.keep=true;return m;},LAT=47.9*Math.PI/180,R=300,RI=R-30,FZ=92;
 const P=[[0,0],[R-6,0],[R,5],[R,36],[R-4,44],[R-11,47],[R-24,47],[R-28,43],[0,43]].map(p=>new T.Vector2(...p));
 g.add(new T.Mesh(new T.LatheGeometry(P,160),K({color:0xcfc3b4,roughness:.95})));
 const paint=bump=>(x,w)=>{const c=w/2,u=c/RI;x.fillStyle=bump?'#8a8a8a':'#d2c7b8';x.fillRect(0,0,w,w);let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<260;i++){const px=rn()*w,py=rn()*w,r=30+rn()*150,d=rn()<.5,a=.03+rn()*.05,gr=x.createRadialGradient(px,py,0,px,py,r),k=bump?(d?'60,60,60':'180,180,180'):(d?'96,74,58':'255,248,238');gr.addColorStop(0,`rgba(${k},${a})`);gr.addColorStop(1,`rgba(${k},0)`);x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r);}
  for(let i=0;i<16000;i++){const d=rn()<.55,a=.05+rn()*.12;x.fillStyle=bump?(d?`rgba(40,40,40,${a})`:`rgba(215,215,215,${a})`):(d?`rgba(74,56,44,${a})`:`rgba(255,250,242,${a})`);x.beginPath();x.arc(rn()*w,rn()*w,.5+rn()*2.4,0,7);x.fill();}
  const cut=f=>{if(bump){x.strokeStyle=x.fillStyle='rgba(0,0,0,.9)';f(1.5);return;}x.save();x.translate(2.4,2.8);x.strokeStyle=x.fillStyle='rgba(255,250,242,.5)';f(1);x.restore();x.strokeStyle=x.fillStyle='rgba(58,42,33,.8)';f(1);};
  x.lineCap='round';cut(k=>{x.lineWidth=3.2*u*k;[250,202].forEach(r=>{x.beginPath();x.arc(c,c,r*u,0,7);x.stroke();});});
  const N=['VI','VII','VIII','IX','X','XI','XII','I','II','III','IV','V','VI'];
  for(let h=6;h<=18;h++){const a=h===6?-Math.PI/2:h===18?Math.PI/2:Math.atan(Math.sin(LAT)*Math.tan((h-12)*Math.PI/12)),dx=Math.sin(a),dz=-Math.cos(a);
   const b=FZ*dz,tt=-b+Math.sqrt(b*b-(FZ*FZ-202*202)),ex=dx*tt,ez=FZ+dz*tt;
   cut(k=>{x.lineWidth=(h%6===0?3.6:2.6)*u*k;x.beginPath();x.moveTo(c+dx*30*u,c+(FZ+dz*30)*u);x.lineTo(c+ex*u,c+ez*u);x.stroke();});
   const an=Math.atan2(ex,-ez),nx=Math.sin(an)*226,nz=-Math.cos(an)*226;cut(k=>{x.save();x.translate(c+nx*u,c+nz*u);x.rotate(an);x.textAlign='center';x.textBaseline='middle';x.font=`${k>1?800:600} ${31*u}px "Inter Display"`;x.fillText(N[h-6],0,1*u);x.restore();});}
  cut(k=>{x.textAlign='center';x.textBaseline='middle';x.font=`${k>1?800:600} ${15*u}px "Inter Display"`;x.fillText('УЛААНБААТАР · 47.9°',c,c+178*u);});};
 const top=new T.Mesh(new T.CircleGeometry(RI,160),K({map:TEXC(T,2048,2048,paint(false)),bumpMap:TEXC(T,2048,2048,paint(true)),bumpScale:2.2,roughness:.92}));top.rotation.x=-Math.PI/2;top.position.y=43.3;g.add(top);
 const L=178,Hh=L*Math.tan(LAT),s=new T.Shape();s.moveTo(0,0);s.lineTo(L,0);s.lineTo(L,Hh*.2);s.quadraticCurveTo(L*.84,Hh*.56,L*.985,Hh);s.lineTo(0,0);
 const gm=new T.Mesh(new T.ExtrudeGeometry(s,{depth:14,bevelEnabled:true,bevelThickness:1.8,bevelSize:1.8,bevelSegments:3,curveSegments:24}),K({color:0xc09450,metalness:1,roughness:.34}));
 gm.rotation.y=Math.PI/2;gm.position.set(-7,43.3,FZ);g.add(gm);return g;};
