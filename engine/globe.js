// A real Earth for the v8 reels: NASA «Blue Marble: land, shallow water, shaded topography» (public domain, engine/assets/earth.jpg) drawn as a ball seen from far away.
// poster.js: GLOBE.load() at the top (every renderer waits for it). A view is {r,u,o}: unit vectors right, up, towards us.
//   V=GLOBE.view(lon,lat,roll)        this place in the middle, north up (roll: degrees clockwise)
//   V=GLOBE.top([lon,lat],[lon,lat])  the first place on the upper edge, the second roughly in the middle (the point opposite the first is then on the lower edge)
//   V=GLOBE.mix(V0,V1,q)              turning from one to the other
//   GLOBE.img(x,y,d,V,{sun:[x,y,z],night:1,cut:0..1,ca:-12,halo})   the picture; sun in screen directions (x right, y up, z to us); night: a real night side; cut: opens the ball like a cake, the cut runs along the vertical axis
//   GLOBE.at(x,y,d,V,lon,lat,h=1) -> [X,Y,front]   where a place is on the stage
window.GLOBE=(()=>{
let TX=null,W=0,H=0;const R=Math.PI/180,C=new Map();
const load=()=>{if(TX)return;const p=window.EPWAIT;window.EPWAIT=Promise.all([p,new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=W=i.width;c.height=H=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);TX=x.getImageData(0,0,W,H).data;r(1);};i.onerror=()=>{console.log('NO EARTH');r(0);};i.src='assets/earth.jpg';})]);};
const P=(lon,lat)=>[Math.cos(lat*R)*Math.cos(lon*R),Math.cos(lat*R)*Math.sin(lon*R),Math.sin(lat*R)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l);};
const view=(lon,lat,roll=0)=>{const o=P(lon,lat),e=[-Math.sin(lon*R),Math.cos(lon*R),0],n=cr(o,e),c=Math.cos(roll*R),s=Math.sin(roll*R);return {r:e.map((v,i)=>v*c+n[i]*s),u:n.map((v,i)=>v*c-e[i]*s),o};};
const top=(a,b)=>{const u=P(...a),v=P(...b),d=dot(u,v),o=nm(v.map((q,i)=>q-d*u[i]));return {r:cr(u,o),u,o};};
// turning: quaternions of the two views
const Q=v=>{const m=[v.r,v.u,v.o],t=m[0][0]+m[1][1]+m[2][2];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[s/4,(m[2][1]-m[1][2])/s,(m[0][2]-m[2][0])/s,(m[1][0]-m[0][1])/s];}else if(m[0][0]>m[1][1]&&m[0][0]>m[2][2]){const s=Math.sqrt(1+m[0][0]-m[1][1]-m[2][2])*2;q=[(m[2][1]-m[1][2])/s,s/4,(m[0][1]+m[1][0])/s,(m[0][2]+m[2][0])/s];}else if(m[1][1]>m[2][2]){const s=Math.sqrt(1+m[1][1]-m[0][0]-m[2][2])*2;q=[(m[0][2]-m[2][0])/s,(m[0][1]+m[1][0])/s,s/4,(m[1][2]+m[2][1])/s];}else{const s=Math.sqrt(1+m[2][2]-m[0][0]-m[1][1])*2;q=[(m[1][0]-m[0][1])/s,(m[0][2]+m[2][0])/s,(m[1][2]+m[2][1])/s,s/4];}return q;};
const mix=(A,B,k)=>{if(k<=0)return A;if(k>=1)return B;const a=Q(A);let b=Q(B),d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(d<0){b=b.map(v=>-v);d=-d;}const th=Math.acos(Math.min(1,d)),s=Math.sin(th),f=s<1e-4?1-k:Math.sin((1-k)*th)/s,g=s<1e-4?k:Math.sin(k*th)/s,[w,x,y,z]=a.map((v,i)=>v*f+b[i]*g);
 return {r:[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y)],u:[2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x)],o:[2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)]};};
const at=(x,y,d,V,lon,lat,h=1)=>{const p=P(lon,lat);return [x+dot(p,V.r)*d/2*h,y-dot(p,V.u)*d/2*h,dot(p,V.o)];};
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
// what is inside: radius (1 = surface) -> colour
const IN=[[0,255,250,226],[.17,255,240,178],[.19,255,214,104],[.5,255,150,46],[.546,250,118,34],[.56,214,70,28],[.8,168,44,26],[.985,112,26,24],[.99,60,14,18],[1,40,12,16]];
const inside=r=>{let i=1;while(i<IN.length-1&&r>IN[i][0])i++;const a=IN[i-1],b=IN[i],q=Math.max(0,Math.min(1,(r-a[0])/(b[0]-a[0])));return [a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q,a[3]+(b[3]-a[3])*q];};
const hash=(x,y)=>{const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v);},noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=u*u*(3-2*u),g=v*v*(3-2*v);return (hash(a,b)*(1-f)+hash(a+1,b)*f)*(1-g)+(hash(a,b+1)*(1-f)+hash(a+1,b+1)*f)*g;};
const draw=(d,V,o={})=>{d=Math.round(d);const key=d+'|'+[...V.r,...V.u].map(v=>v.toFixed(4)).join()+'|'+JSON.stringify(o);if(C.has(key))return C.get(key);
 const cv=document.createElement('canvas');cv.width=cv.height=d;const cx=cv.getContext('2d'),im=cx.createImageData(d,d),D=im.data,h=d/2,[r0,r1,r2]=V.r,[u0,u1,u2]=V.u,[o0,o1,o2]=V.o,S=nm(o.sun||[-.5,.55,.68]),Hv=nm([S[0],S[1],S[2]+1]),N=o.night,K=W/(2*Math.PI),KH=H/Math.PI;
 const cut=o.cut||0,ca=(o.ca??-12)*R,hw=cut*50*R,aL=ca-hw,aR=ca+hw,tL=Math.tan(aL),tR=Math.tan(aR);
 for(let j=0,k=0;j<d;j++){const Y=(h-j-.5)/h;for(let i=0;i<d;i++,k+=4){const X=(i+.5-h)/h,q=X*X+Y*Y;if(q>1.01)continue;const Z=Math.sqrt(Math.max(0,1-q));
  if(cut>0){const az=Math.atan2(X,Z);if(az>aL&&az<aR){const z=X>=0?X/tR:X/tL,rr=Math.sqrt(q+z*z);if(rr<1){const c=inside(rr),n=.9+.2*noise(Math.sqrt(X*X+z*z)*(X<0?-1:1)*26+50,Y*26+50)*(rr>.2?1:.3),sh=(X<0?1.06:.84)*n*(1-.28*Math.exp(-Math.abs(X)*26)*(rr>.25?1:.2));D[k]=c[0]*sh;D[k+1]=c[1]*sh;D[k+2]=c[2]*sh;D[k+3]=255;continue;}}}
  const px=X*r0+Y*u0+Z*o0,py=X*r1+Y*u1+Z*o1,pz=X*r2+Y*u2+Z*o2;let fx=(Math.atan2(py,px)+Math.PI)*K-.5,fy=(Math.PI/2-Math.asin(Math.max(-1,Math.min(1,pz))))*KH-.5;if(fy<0)fy=0;const x0=Math.floor(fx),y0=Math.min(H-2,Math.floor(fy)),a=fx-x0,b=Math.min(1,fy-y0),xa=(x0+W)%W,xb=(x0+1+W)%W,p=(y0*W+xa)*4,pp=(y0*W+xb)*4,s=p+W*4,t=pp+W*4,w1=(1-a)*(1-b),w2=a*(1-b),w3=(1-a)*b,w4=a*b;
  let r=TX[p]*w1+TX[pp]*w2+TX[s]*w3+TX[t]*w4,g=TX[p+1]*w1+TX[pp+1]*w2+TX[s+1]*w3+TX[t+1]*w4,l=TX[p+2]*w1+TX[pp+2]*w2+TX[s+2]*w3+TX[t+2]*w4;
  const sea=ss(6,40,l-r)*ss(150,70,g),dd=X*S[0]+Y*S[1]+Z*S[2],lit=N?ss(-.10,.30,dd):.2+.95*Math.pow(Math.max(0,dd*.62+.38),1.15),sp=Math.pow(Math.max(0,X*Hv[0]+Y*Hv[1]+Z*Hv[2]),20)*.2*sea*lit,f=Math.pow(1-Z,2.7)*.62*Math.min(1,lit+.06);
  r=Math.pow(r/255,.86)*255*1.06;g=Math.pow(g/255,.86)*255*1.06;l=Math.pow(l/255,.86)*255*1.04;
  if(N){const n=1-lit;r=r*lit+(r*.10+14)*n;g=g*lit+(g*.10+10)*n;l=l*lit+(l*.13+22)*n;}else{r*=lit;g*=lit;l*=lit;}
  D[k]=r+(255-r)*sp+(186-r)*f;D[k+1]=g+(244-g)*sp+(214-g)*f;D[k+2]=l+(226-l)*sp+(255-l)*f;D[k+3]=255;}}
 cx.putImageData(im,0,0);const s=cv.toDataURL('image/jpeg',.93);if(C.size>6)C.delete(C.keys().next().value);C.set(key,s);return s;};
const img=(x,y,d,V,o={})=>{const {halo=1,op=1,tf='',...q}=o,g=(a,b,c)=>`<div class="a" style="left:${(x-a*d).toFixed(1)}px;top:${(y-a*d).toFixed(1)}px;width:${(2*a*d).toFixed(1)}px;height:${(2*a*d).toFixed(1)}px;border-radius:50%;background:${b}${c||''}"></div>`;
 return `<div class="a" style="inset:0;opacity:${op};${tf?`transform:${tf};transform-origin:${x}px ${y}px;`:''}">`+(halo?g(.62,`radial-gradient(closest-side,transparent 79%,rgba(196,220,255,${.42*halo}) 80.6%,rgba(170,200,255,${.16*halo}) 87%,transparent)`):'')
 +`<img src="${draw(d,V,q)}" class="a" style="left:${(x-d/2).toFixed(1)}px;top:${(y-d/2).toFixed(1)}px;width:${d}px;height:${d}px;border-radius:50%;box-shadow:0 ${(d*.05).toFixed(0)}px ${(d*.12).toFixed(0)}px rgba(20,4,8,.55)"></div>`;};
// a line on the surface, [[lon,lat],…] -> SVG path of the visible part
const line=(x,y,d,V,L,h=1.002)=>{let s='',on=false;L.forEach(([a,b])=>{const [X,Y,z]=at(x,y,d,V,a,b,h);if(z<.01){on=false;return;}s+=(on?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1);on=true;});return s;};
return {load,view,top,mix,at,img,line,P,dot,cr,nm};})();
