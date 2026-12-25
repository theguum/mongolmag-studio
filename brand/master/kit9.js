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

// ================= film helpers (engine/poster9.html, "engine":"v9" in script.json) =================
// where the glow stands for each kind of frame; none = the bare wall (under a photo)
const G9={none:{x:960,y:620,w:1500,k:0,v:.5},obj:{x:1340,y:520,w:1500,k:1,v:.5},type:{x:960,y:1180,w:1700,k:.9,v:.3},data:{x:1400,y:560,w:1300,k:.8,v:.5},card:{x:1380,y:540,w:1300,k:.7,v:.5},mid:{x:960,y:560,w:1500,k:1,v:.5}};
// --- motion: calm. Letters arrive as one soft wave and leave together ---
const SOFT9=(t,at=0,st=.013)=>i=>{const a=t-at-i*st,k=eo(a/.6);return {y:(1-k)*.2,o:clamp(a/.34),b:(1-k)*.03};};
const GONE9=(t,at=0)=>()=>{const a=Math.max(0,t-at),k=ei(a/.26);return {y:-k*.1,o:1-clamp(a/.22),b:k*.02};};
const _sm9=(s,x,y,fs,c,a,ctr)=>s?`<div class="a${ctr?'':' n'}" style="${ctr?'left:0;right:0;text-align:center':`left:${x}px`};top:${f1(y+(1-eo(a/.5))*16)}px;font-size:${fs}px;font-weight:600;letter-spacing:-.02em;color:${c};opacity:${f3(clamp(a/.35))}">${s}</div>`:'';
const _pick9=(t,S)=>{let i=-1;S.forEach((q,j)=>{if(t>=q[0])i=j;});return i;},_eq9=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// any block arrives: fades in and rises a little. h = html with stage coordinates
const IN9=(t,at,h,o={})=>{const a=t-at,d=o.d??.6;if(a<=0)return '';return a>=d?h:`<div class="a" style="inset:0;opacity:${f3(clamp(a/(d*.55)))};transform:translateY(${f1((1-eo(a/d))*(o.dy??34))}px)">${h}</div>`;};
// words from the left margin: a small line, then one to three big lines. S=[[time, small, line | [lines]], …]: a later entry takes the place of the one before it.
// o: x left edge (112), w widest line (860), fs biggest size (160), cy middle of the block (500), sf small size (40)
const HEAD9=(t,S,o={})=>{const x=o.x??112,w=o.w??860,max=o.fs??160,cy=o.cy??500,sf=o.sf??40,i=_pick9(t,S);if(i<0)return '';
 const lay=q=>{const ls=[].concat(q[2]),fs=Math.min(...ls.map(s=>FITW(s,w,max))),top=q[1]?sf+12:0,y=cy-(top+ls.length*fs*1.05)/2;return {ls,fs,y,by:y+top};};
 const q=S[i],A=lay(q),a=t-q[0],p=i?S[i-1]:null,B=p&&lay(p),sb=p&&_eq9(p[2],q[2]),ss=p&&p[1]===q[1]&&Math.abs(B.y-A.y)<1,d=p?.14:0;let h='';
 if(p&&a<.3){if(!ss&&p[1])h+=`<div class="a" style="inset:0;opacity:${f3(1-clamp(a/.2))}">${_sm9(p[1],x,B.y,sf,PEACH,9)}</div>`;if(!sb)h+=B.ls.map((s,n)=>BL(s,x-6,B.by+n*B.fs*1.05,B.fs,{f:GONE9(a)})).join('');}
 return h+_sm9(q[1],x,A.y,sf,PEACH,ss?9:a-d)+A.ls.map((s,n)=>BL(s,x-6,A.by+n*A.fs*1.05,A.fs,sb?{}:{f:SOFT9(a,d+.08+n*.1)})).join('');};
// words alone in the middle: S=[[time, small, line | [lines], line under], …]. o: w (1560), fs (200), cy (474), sf (44)
const TYPE9=(t,S,o={})=>{const w=o.w??1560,max=o.fs??200,cy=o.cy??474,sf=o.sf??44,i=_pick9(t,S);if(i<0)return '';
 const lay=q=>{const ls=[].concat(q[2]),fs=Math.min(...ls.map(s=>FITW(s,w,max))),top=q[1]?sf+12:0,H=top+ls.length*fs*1.05+(q[3]?38+sf:0),y=cy-H/2;return {ls,fs,y,by:y+top,sy:y+top+ls.length*fs*1.05+38};};
 const q=S[i],A=lay(q),a=t-q[0],p=i?S[i-1]:null,B=p&&lay(p),sb=p&&_eq9(p[2],q[2])&&Math.abs(B.by-A.by)<1,k1=sb&&p[1]===q[1],k3=sb&&p[3]===q[3],d=p?.14:0;let h='';
 if(p&&a<.3){h+=`<div class="a" style="inset:0;opacity:${f3(1-clamp(a/.2))}">${k1?'':_sm9(p[1],0,B.y,sf,PEACH,9,1)}${k3?'':_sm9(p[3],0,B.sy,sf,DIM,9,1)}</div>`;if(!sb)h+=B.ls.map((s,n)=>BC(s,B.by+n*B.fs*1.05,B.fs,{f:GONE9(a)})).join('');}
 return h+_sm9(q[1],0,A.y,sf,PEACH,k1?9:a-d,1)+A.ls.map((s,n)=>BC(s,A.by+n*A.fs*1.05,A.fs,sb?{}:{f:SOFT9(a,d+.08+n*.1)})).join('')+_sm9(q[3],0,A.sy,sf,DIM,k3?9:a-d-(sb?0:.5),1);};
// a real photo over the whole stage, slowly coming closer; dark on the side where the words stand, under the logo and under the captions.
// o: at 'x% y%' the part to keep, side 'l' | 'r' | '' where the words are, z0 zs zoom, po centre of the zoom, dk darkness of the side, wd how far it reaches (1 = 64 % of the stage), fx css filter
const SHADE9=(sd='l',dk=.9,wd=1)=>`<div class="a" style="inset:0;background:${sd?`linear-gradient(${sd==='l'?90:270}deg,rgba(13,6,9,${dk}) 0%,rgba(13,6,9,${f3(dk*.71)}) ${f1(32*wd)}%,rgba(13,6,9,0) ${f1(64*wd)}%),`:''}linear-gradient(180deg,rgba(13,6,9,.62) 0,rgba(13,6,9,0) 20%),linear-gradient(0deg,rgba(13,6,9,.9) 0,rgba(13,6,9,0) 30%)"></div>`;
const PHOTO9=(src,t,o={})=>`<div class="a" style="inset:0;overflow:hidden;background:#0d0609"><img src="${PIC(src)}" class="a" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.at||'50% 50%'};transform:scale(${f3((o.z0??1.02)+(o.zs??.007)*t)});transform-origin:${o.po||'62% 50%'};${o.fx?`filter:${o.fx};`:''}"></div>`+SHADE9(o.side??'l',o.dk??.9,o.wd??1);
// a photo as a card on the wall (portraits, small pictures): the brand shadow falls down-right. o: at time, pos object-position, po zoom centre, r radius
const PCARD9=(src,x,y,w,h,t,o={})=>{const a=t-(o.at||0);if(a<=0)return '';const k=eo(a/.7);return `<div class="a" style="left:${x}px;top:${f1(y+(1-k)*40)}px;width:${w}px;height:${h}px;border-radius:${o.r??40}px;overflow:hidden;background:#120709;opacity:${f3(clamp(a/.4))};${SHD}"><img src="${PIC(src)}" class="a" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos||'50% 50%'};transform:scale(${f3(1.02+.006*a)});transform-origin:${o.po||'50% 40%'}"></div>`;};
// a 3D object: it is drawn once and held; it arrives as a picture (fades in, rises a little). fn(G) places it, o: at, ox oy centre of the move in %
const OBJ9=(t,fn,o={})=>{const a=t-(o.at||0);if(a<=0)return '';const k=eo(a/.8);return GLS(fn,a>=.8?'':`opacity:${f3(clamp(a/.45))};transform:translateY(${f1((1-k)*30)}px) scale(${f3(.975+.025*k)});transform-origin:${o.ox??70}% ${o.oy??50}%`);};
// pieces for the data cards
const LBL9=(s,op=.62)=>`<div style="font-size:32px;font-weight:600;letter-spacing:-.02em;opacity:${op};margin-bottom:20px">${s}</div>`;
const NUM9=(a,b,hot,fs=84)=>`<div style="font-size:${fs}px;font-weight:800;letter-spacing:-.05em;line-height:1;display:flex;align-items:center;font-variant-numeric:tabular-nums;white-space:nowrap">${a}${b?`<span style="margin-left:${a?10:0}px;padding:6px 14px 8px;border-radius:20px;${hot?`background:${ORG};color:#fff`:'background:rgba(34,18,26,.08)'}">${b}</span>`:''}</div>`;
// a round-ended button
const PILL9=(s,o={})=>{const h=o.h??150;return `<div style="height:${h}px;min-width:${o.mw??0}px;padding:0 ${f1(h*.44)}px;border-radius:${h/2}px;background:${o.bg??PAPER};color:${o.c??PLUM};display:flex;align-items:center;justify-content:center;gap:${f1(h*.15)}px;font-size:${o.fs??64}px;font-weight:700;letter-spacing:-.03em;white-space:nowrap;${SHD}transform:scale(${f3(o.s??1)})">${s}</div>`;};
const THUMB9='<svg width=".95em" height=".95em" viewBox="0 0 24 24" fill="currentColor"><path d="M2 10h4v11H2zM8 21V10l5-8c1.6 0 2.6 1.3 2.2 2.9L14 9h6.2c1.3 0 2.2 1.2 1.9 2.4l-2 8C19.8 20.4 19 21 18 21z"/></svg>';
// «Лайк дараад, манай сувгийг дагаарай»: two buttons, each pressed when its word is spoken
const LIKE9=(k,o={})=>BT(k,0,r=>{const a=r(o.w1||'лайк'),b=r(o.w2||'дагаарай'),pr=(t,at)=>1-.07*bump(t,at,.28),row=(t,d,h)=>`<div style="opacity:${f3(clamp((t-d)/.3))};transform:translateY(${f1((1-eo((t-d)/.6))*30)}px)">${h}</div>`;
 return {nochap:true,g:G9.mid,keys:[a+.06,b+.06],c:t=>{const on1=t>a+.1,on2=t>b+.1;return `<div class="a" style="left:0;right:0;top:455px;display:flex;justify-content:center;gap:48px">`
  +row(t,0,PILL9(THUMB9+'Лайк',{bg:on1?ORG:PAPER,c:on1?'#fff':PLUM,s:pr(t,a),mw:430}))+row(t,.12,PILL9(on2?'Дагалаа':'+ Дагах',{bg:on2?ORG:PAPER,c:on2?'#fff':PLUM,s:pr(t,b),mw:430}))+'</div>'+_sm9('@mongolmag',0,664,40,DIM,t-.3,1);}};});
// the logo between the hook and chapter 1 (also set window.STING='<scene>' for its sound)
const STING9=k=>({k,nocap:true,nologo:true,nochap:true,g:{...G9.mid,y:600,w:1700},c:t=>`<img src="../brand/logo/logo-mark-orange.svg" class="a" style="left:960px;top:262px;height:300px;transform:translateX(-50%) scale(${f3(.94+.06*eo(t/.9)+.004*t)});opacity:${f3(clamp(t/.45))}">`+BC('Өдөр бүр нэг шинэ мэдлэг',640,84,{f:SOFT9(t,.55,.012)})});
// the last beat of every long film: «Дагаарай», the button, then two empty cards where YouTube puts its end-screen videos (740×416 at x 560 and 1360, top 560)
const END9=(k,word='биднийг',w2='дагаарай')=>BT(k,word,r=>({cta:true,nocap:true,nochap:true,nologo:true,g:{x:960,y:380,w:1500,k:.9,v:.5},pop:[2.9,3.2],keys:[r(w2)+.3],c:t=>{const on=t>r(w2)+.35,z=eio((t-2.2)/1.1),
 card=(x,at,s)=>{const a=t-at;if(a<=0)return '';const q=eo(a/.7),op=f3(clamp(a/.35));return `<div class="a" style="left:${x-370}px;top:${f1(560+(1-q)*40)}px;width:740px;height:416px;border-radius:40px;background:#2B161D;opacity:${op};${SHD}"></div><div class="a" style="left:${x-370}px;width:740px;top:${f1(496+(1-q)*40)}px;text-align:center;font-size:34px;font-weight:600;letter-spacing:-.02em;color:${PEACH};opacity:${op}">${s}</div>`;};
 return `<img src="../brand/logo/logo-mark-orange.svg" class="a" style="left:960px;top:${f1(lerp(120,36,z))}px;height:${f1(lerp(200,92,z))}px;transform:translateX(-50%);opacity:${f3(clamp(t/.3))}">`+BC('Дагаарай',lerp(390,164,z),Math.round(lerp(230,150,z)),{f:SOFT9(t,.1,.02)})
  +(z<1?`<div class="a" style="left:0;right:0;top:690px;display:flex;justify-content:center;opacity:${f3((1-z)*clamp((t-.5)/.3))}">${PILL9(on?'Дагалаа':'+ Дагах',{bg:on?ORG:PAPER,c:on?'#fff':PLUM,s:1-.07*bump(t,r(w2)+.25,.28),h:130,fs:58,mw:400})}</div>`:'')
  +`<div class="a" style="left:0;right:0;top:${f1(lerp(880,346,z))}px;text-align:center;font-size:38px;font-weight:600;letter-spacing:-.02em;color:${DIM};opacity:${f3(clamp((t-.7)/.4))}">@mongolmag · Өдөр бүр нэг шинэ мэдлэг</div>`+card(560,2.9,'Үзээд үзээрэй')+card(1360,3.2,'Үргэлжлүүлэн үзээрэй');}}));

// ================= maps and the globe (need C50 / C110 from engine/long/geo.js) =================
// The Mongol Empire about 1294: our own rough outline after published maps (about 25 million km² with the inland seas; Taagepera gives 24.0 for the land).
// Korea, Tibet, Anatolia and the Rus lands are inside as tributaries. [lon, lat]
const MGL1294=[[29,45],[26,48.5],[28,52],[33,55.5],[38,57.3],[45,58.2],[55,58.6],[66,59],[75,59],[85,58],[95,57],[105,56],[112,55],[120,54],[128,53.2],[135,52.3],[140.8,52],[140.5,50],[138,46.5],[133,43],[130,42],[129.5,37],[129,35],[126.3,34.3],[126,37],[124.5,39.8],[121,39],[118,39],[119.5,37.2],[122.3,37],[119.3,35],[121.8,31],[122,29.8],[120.3,27],[119,25],[116.5,23],[113.5,22.2],[110.3,21.3],[108.5,21.6],[106.7,22.8],[104.5,22.6],[102,21.5],[100,21.7],[98.5,24],[97.5,27.5],[94,27.8],[90,27.9],[86,28],[82,30],[79,32.5],[76.5,35.5],[74,34.5],[71,32],[68,28],[66,26],[62,25.3],[57.5,25.8],[54,26.7],[50.5,29.5],[48.5,30.2],[47,31.5],[44,33],[41,34.5],[38.5,36.3],[36.2,36.5],[34,37],[31.5,37.5],[30,39.5],[31.5,41],[36,41.5],[41.5,41.4],[41,43.5],[38,45],[36.5,45.3],[33.5,44.5],[32.5,46],[30.5,46.3]];
// the four uluses after the 1260s (rough): gi Golden Horde / Ilkhanate, gc Golden Horde / Chagatai, ci Chagatai / Ilkhanate, cy Chagatai / Yuan, gy Golden Horde / Yuan
const KHAN1294=(()=>{const gi=[[36,44.5],[40,43.5],[45,42.5],[48.5,41.2],[51,41.5],[54,42],[59,42.5]],gc=[[59,42.5],[62,45],[68,46],[74,46.5],[80,47.5],[88,49.5]],ci=[[59,42.5],[62,40],[64.5,38.5],[67,37.2],[70,36.5],[72,35]],cy=[[88,49.5],[91,46],[93,43],[92,40],[88,37],[82,36],[78,35.5],[72,35]],gy=[[88,49.5],[89,53],[88,58],[87,66]],rv=a=>a.slice().reverse();
 return {gold:[[5,44.5],...gi,...gc.slice(1),...gy.slice(1),[87,80],[5,80]],il:[[5,44.5],...gi,...ci.slice(1),[72,8],[5,8]],chag:[...gc,...cy.slice(1),...rv(ci).slice(1,-1)],yuan:[[87,80],...rv(gy),...cy.slice(1),[72,8],[165,8],[165,80]],lines:[gi,gc,ci,cy,gy]};})();
// one equal-area view of the Earth (Lambert azimuthal): prj([lon,lat]) -> [x,y] px. k = px per Earth radius, (cx,cy) = where (l0,p0) lands. prj.near = not on the far side
const LAEA9=(l0,p0,k,cx,cy)=>{const r=Math.PI/180,s0=Math.sin(p0*r),c0=Math.cos(p0*r),cc=([l,p])=>s0*Math.sin(p*r)+c0*Math.cos(p*r)*Math.cos((l-l0)*r),f=([l,p])=>{const dl=(l-l0)*r,sp=Math.sin(p*r),cp=Math.cos(p*r),m=Math.sqrt(2/Math.max(.02,1+s0*sp+c0*cp*Math.cos(dl)));return [cx+k*m*cp*Math.sin(dl),cy-k*m*(c0*sp-s0*cp*Math.cos(dl))];};f.near=q=>cc(q)>-.35;return f;};
const _polys9=f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
// RING9: one closed line; LAND9: every country (or those whose name passes the test) as one path, ready for fill('evenodd') or stroke()
const RING9=(x,prj,rg)=>{rg.forEach((q,i)=>{const [X,Y]=prj(q);i?x.lineTo(X,Y):x.moveTo(X,Y);});x.closePath();};
const LAND9=(x,prj,test)=>{x.beginPath();(window.C50||window.C110).forEach(f=>{if(test&&!test.test(f.properties.name))return;_polys9(f).forEach(p=>p.forEach(rg=>{if(rg.every(prj.near))RING9(x,prj,rg);}));});};
// rings filled with one colour and cut to the land (and to `inside`, when given): for regions drawn by hand
const ONLAND9=(x,w,h,prj,rings,fill,inside)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const y=c.getContext('2d');y.fillStyle=fill;y.beginPath();rings.forEach(rg=>RING9(y,prj,rg));y.fill();y.globalCompositeOperation='destination-in';y.fillStyle='#000';LAND9(y,prj);y.fill('evenodd');if(inside){y.beginPath();inside.forEach(rg=>RING9(y,prj,rg));y.fill();}x.drawImage(c,0,0);};
// a canvas drawn once and used as a picture in every frame: IMG9(key,w,h,draw) -> url
const _img9={};
const IMG9=(key,w,h,draw)=>{if(_img9[key])return _img9[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const d=c.toDataURL('image/png'),b=atob(d.slice(d.indexOf(',')+1)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return _img9[key]=URL.createObjectURL(new Blob([u],{type:'image/png'}));};
// the land on a 2:1 map for a globe; rings that cross 180° are unrolled and drawn on both edges
const _eqland9=(x,W,H)=>{x.beginPath();(window.C50||window.C110).forEach(f=>_polys9(f).forEach(p=>{const cross=p[0].some(([a,b],i)=>i&&b>-60&&Math.abs(a-p[0][i-1][0])>180);(cross?[-W,0,W]:[0]).forEach(D=>p.forEach(rg=>{let o=0;rg.forEach(([a,b],i)=>{if(cross&&i){const d=a-rg[i-1][0];if(d>180)o-=360;else if(d<-180)o+=360;}const X=(a+o+180)/360*W+D,Y=(90-b)/180*H;i?x.lineTo(X,Y):x.moveTo(X,Y);});x.closePath();}));}));};
// a desk globe in real materials: matt paper seas, clay land, one region in orange (o.hi = rings, cut to the land), resting in a brass dish.
// o: r (300), lon lat = the point turned to the viewer (85, 40), sea land hiC colours. userData.ball = the sphere (turn it about y to spin the Earth)
const GLOBE9=(T,o={})=>{const r=o.r||300,W=4096,H=2048,K=p=>{const m=new T.MeshPhysicalMaterial(p);m.userData.keep=true;return m;},g=new T.Group();
 const map=TEXC(T,W,H,x=>{x.fillStyle=o.sea||'#EDE4DA';x.fillRect(0,0,W,H);x.strokeStyle='rgba(70,48,40,.09)';x.lineWidth=2;for(let i=0;i<24;i++){x.beginPath();x.moveTo(i*W/24,0);x.lineTo(i*W/24,H);x.stroke();}for(let i=1;i<12;i++){x.beginPath();x.moveTo(0,i*H/12);x.lineTo(W,i*H/12);x.stroke();}
  x.fillStyle=o.land||'#B7A394';_eqland9(x,W,H);x.fill('evenodd');
  if(o.hi){const c=document.createElement('canvas');c.width=W;c.height=H;const y=c.getContext('2d');y.fillStyle=o.hiC||'#F15A3A';y.beginPath();o.hi.forEach(rg=>{rg.forEach(([a,b],i)=>{const X=(a+180)/360*W,Y=(90-b)/180*H;i?y.lineTo(X,Y):y.moveTo(X,Y);});y.closePath();});y.fill();y.globalCompositeOperation='destination-in';y.fillStyle='#000';_eqland9(y,W,H);y.fill('evenodd');x.drawImage(c,0,0);}});
 const bm=TEXC(T,W/2,H/2,x=>{x.scale(.5,.5);x.fillStyle='#000';x.fillRect(0,0,W,H);x.fillStyle='#fff';_eqland9(x,W,H);x.fill('evenodd');});bm.colorSpace='';
 const ball=new T.Mesh(new T.SphereGeometry(r,160,100),K({map,bumpMap:bm,bumpScale:1.4,roughness:.86}));ball.rotation.y=(-90-(o.lon??85))*Math.PI/180;const tip=new T.Group();tip.add(ball);tip.rotation.x=(o.lat??40)*Math.PI/180;g.add(tip);g.userData.ball=ball;
 const P=[[0,-1.075],[.6,-1.075],[.625,-1.06],[.632,-1.03],[.632,-.875],[.62,-.853],[.6,-.843],[.562,-.84],[.5,-.9],[0,-.9]].map(([a,b])=>new T.Vector2(a*r,b*r));g.add(new T.Mesh(new T.LatheGeometry(P,128),K({color:0xc09450,metalness:1,roughness:.36})));return g;};
