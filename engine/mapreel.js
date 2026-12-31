// Map reels: one relief map (episodes/056-beejing-olgii/img/map.webp, made by its map.py: Natural Earth borders, SRTM relief, Lambert equal-area 102.5E 45.5N) under a gliding camera.
// const M=MAPREEL({ub:[lon,lat],…}); a camera is [map x, map y, zoom]; M.cam('ub',1.4,dx,dy) looks at a place; M.go(c0,c1,q) glides; M.map(c), M.ln, M.dot, M.lb, M.glow draw on it. Second argument: {yc: screen y of the map centre, m0…m3: where the map fades in and out}. Never a second picture: every scene passes a camera.
window.MAPREEL=(P,o={})=>{const f=LAEA9(102.5,45.5,2250,800,525),YC=o.yc||1080,xy=k=>typeof k==='string'?f(P[k]):k;
const at=(c,k)=>{const [x,y]=xy(k);return [540+(x-c[0])*c[2],YC+(y-c[1])*c[2]];};
return {xy,at,YC,all:[800,470,1],
cam:(k,z,dx=0,dy=0)=>{const [x,y]=xy(k);return [x+dx,y+dy,z];},
go:(a,b,q)=>{const e=eio(clamp(q));return a.map((v,i)=>lerp(v,b[i],e));},
map:c=>`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(180deg,transparent ${o.m0||660}px,#000 ${o.m1||850}px,#000 ${o.m2||1330}px,transparent ${o.m3||1500}px)"><img class="a" src="../episodes/056-beejing-olgii/img/map.webp" style="left:0;top:0;width:1600px;height:1100px;transform-origin:0 0;transform:translate(${f1(540-c[0]*c[2])}px,${f1(YC-c[1]*c[2])}px) scale(${f3(c[2])})"></div>`,
ln:(c,a,b,q,col='#FFF3EA',w=11)=>{if(q<=0)return '';const [x,y]=at(c,a),[X,Y]=at(c,b),e=eio(clamp(q)),u=lerp(x,X,e),v=lerp(y,Y,e);return `<path d="M${f1(x)} ${f1(y+9)}L${f1(u)} ${f1(v+9)}" stroke="rgba(20,4,8,.5)" stroke-width="${w+5}" stroke-linecap="round"/><path d="M${f1(x)} ${f1(y)}L${f1(u)} ${f1(v)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;},
dot:(c,k,t,t0,big)=>{const q=spr(t-t0,.6,9);if(q<=0)return '';const [x,y]=at(c,k),r=(big?21:16)*q,p=((t*.7)%1);return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r+p*34)}" fill="#fff" opacity="${f3(.28*(1-p))}"/><circle cx="${f1(x)}" cy="${f1(y+6)}" r="${f1(r+4)}" fill="rgba(20,4,8,.45)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.5)}" fill="#E4401C"/>`;},
lb:(c,k,tx,dx,dy,cl,t,t0,q={})=>{const [x,y]=at(c,k);return TG(tx,x+dx,y+dy,q.fs||46,cl,t,t0,{r:0,ph:q.ph||0,st0:q.st0});},
// a soft pool of light over a region: r in map px
glow:(c,k,r,op,col='255,210,63')=>{const [x,y]=at(c,k),R=r*c[2];return `<div class="a" style="left:${f1(x-R)}px;top:${f1(y-R*.72)}px;width:${f1(2*R)}px;height:${f1(1.44*R)}px;border-radius:50%;background:radial-gradient(closest-side,rgba(${col},${f3(op)}),rgba(${col},${f3(op*.55)}) 55%,transparent);mix-blend-mode:screen"></div>`;}};};
