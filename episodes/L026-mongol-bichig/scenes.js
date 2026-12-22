// L026 — Монгол бичиг яагаад дээрээс доош бичигддэг вэ?  (16:9, engine/long/long.html — v3 kit)
// Photos: Wikimedia Commons, PD / CC0 / CC BY-SA only, credit line under each photo. No next-video card.
// Mongolian-script text is real Unicode set in Noto Sans Mongolian (SIL OFL 1.1, engine/assets/fonts) with writing-mode:vertical-lr.
// Only short attested words are shown: ᠮᠣᠩᠭᠣᠯ монгол · ᠪᠢᠴᠢᠭ бичиг · ᠬᠠᠭᠠᠨ хаан · ᠠᠭᠤᠯᠠ агула · ᠤᠯᠠᠭᠠᠨ улаган, plus single letters.
// Uyghur / Sogdian / Syriac / Aramaic stages are labelled cards and abstract strokes — no letters drawn from memory.
(()=>{const s=document.createElement('style');s.textContent="@font-face{font-family:'MNG';src:url('../assets/fonts/NotoSansMongolian-Regular.woff2') format('woff2')}";document.head.appendChild(s);document.fonts.load("80px MNG","\u182e\u1823\u1829\u182d\u1823\u182f");})();
const GOLD='#FFD21A',ROSE='#FF5A6E',GREEN='#3BD16F',CYAN='#4FD8FF',SAND='#E9D9AE',INK='#231d14';
const IMGDIR='../../episodes/L026-mongol-bichig/img/';
// @IMG-BEGIN
const IMG={
 stele:{"f": "stele.jpg", "w": 1280, "h": 2344, "c": "Зураг: Wikimedia Commons · Netelo · CC BY-SA 4.0", "cap": "Чингисийн чулууны бичиг (Есүнхэйн хөшөө), Эрмитаж", "pos": "50% 38%"},
 guyuk_seal:{"f": "guyuk-seal.jpg", "w": 434, "h": 434, "c": "Зураг: Wikimedia Commons · нийтийн өмч", "cap": "Гүюг хааны тамга, 1246 (П. Пеллио, 1923)", "pos": "50% 50%"},
 guyuk_letter:{"f": "guyuk-letter.jpg", "w": 495, "h": 2593, "c": "Зураг: Wikimedia Commons · нийтийн өмч", "cap": "Гүюг хаанаас Ромын пап IV Иннокентид илгээсэн захидал, 1246", "pos": "50% 50%"},
 arghun:{"f": "arghun.jpg", "w": 1280, "h": 865, "c": "Зураг: Wikimedia Commons · нийтийн өмч", "cap": "Аргун хаанаас Францын хаан IV Филиппт илгээсэн захидал, 1289", "pos": "50% 50%"},
 oljeitu:{"f": "oljeitu.jpg", "w": 1280, "h": 1089, "c": "Зураг: Wikimedia Commons · PHGCOM · CC BY-SA 4.0", "cap": "Өлзийт хаанаас Францын хаан IV Филиппт илгээсэн захидал, 1305", "pos": "50% 50%"},
 kangxi_letter:{"f": "kangxi-letter.png", "w": 960, "h": 680, "c": "Зураг: Wikimedia Commons · Энх-Амгалан хааны ордон (1716); Cambridge University Library · CC0", "cap": "Энх-Амгалан хааны «Улаан зарлиг» — манж, хятад, латин гурван хэлээр, 1716", "pos": "50% 50%"},
 manchu_alphabet:{"f": "manchu-alphabet.jpg", "w": 500, "h": 813, "c": "Зураг: Wikimedia Commons · нийтийн өмч", "cap": "Манж цагаан толгой — «Encyclopédie», XVIII зуун", "pos": "50% 20%"},
 store_sign:{"f": "store-sign.jpg", "w": 1280, "h": 960, "c": "Зураг: Wikimedia Commons · K.F. · CC BY-SA 4.0", "cap": "Улсын их дэлгүүрийн монгол бичгийн хаяг, Улаанбаатар (2025)", "pos": "50% 55%"},
 calligrapher:{"f": "calligrapher.jpg", "w": 500, "h": 667, "c": "Зураг: Wikimedia Commons · Генос · CC BY-SA 4.0", "cap": "Монгол бичгийн уран бичээч ажиллаж байна (2023)", "pos": "50% 100%"},
 unen_1920:{"f": "unen-1920.png", "w": 330, "h": 466, "c": "Зураг: Wikimedia Commons · нийтийн өмч", "cap": "«Монголын үнэн» сонин, 1920-иод он", "pos": "50% 20%"},
};
// @IMG-END
const _src=im=>IMGDIR+im.f;
const SVGF=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1920" height="1080">${inner}</svg>`;
const PCRED=(im,x,y,op,anc='middle',mw=600,cap='')=>`<div class="a" style="left:${x}px;top:${y}px;width:${mw}px;transform:translateX(${anc=='middle'?-50:anc=='end'?-100:0}%);text-align:${anc=='middle'?'center':anc=='end'?'right':'left'};font-size:15px;line-height:1.25;font-weight:500;color:rgba(240,240,236,.74);text-shadow:0 2px 8px rgba(0,0,0,.95);opacity:${clamp(op).toFixed(3)}">${cap?`<div style="font-size:19px;font-weight:700;color:rgba(246,246,240,.95);margin-bottom:3px">${cap}</div>`:''}${im.c}</div>`;
// reg=[fx,fy,fw,fh]: show only that part of the picture (fractions of its width/height), cover-fitted
const FIMG=(im,x,y,w,h,u=0,pos,reg)=>{const p=pos||im.pos||'50% 50%';let img;
  if(reg){const [fx,fy,fw,fh]=reg,sc=Math.max(w/(fw*im.w),h/(fh*im.h)),iw=im.w*sc,ih=im.h*sc;
    img=`<img class="a" src="${_src(im)}" style="left:${(w/2-(fx+fw/2)*iw).toFixed(1)}px;top:${(h/2-(fy+fh/2)*ih).toFixed(1)}px;width:${iw.toFixed(1)}px;height:${ih.toFixed(1)}px;max-width:none">`;}
  else img=`<img class="a" src="${_src(im)}" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${p};transform:scale(${lerp(1,1.07,clamp(u)).toFixed(4)});transform-origin:${p}">`;
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="a" style="inset:-7px;border-radius:16px;background:rgba(255,255,255,.88);box-shadow:0 30px 80px rgba(0,0,0,.6)"></div><div class="a" style="inset:0;border-radius:10px;overflow:hidden;background:#111">${img}</div></div>`};
const ARG=[0.012,0.268,0.976,0.708];   // arghun.jpg: the enlarged detail inside the black frame
const PHOTO=(key,x,y,w,h,k,u=0,o={})=>{const im=IMG[key];if(!im)return '';const cap=o.cap===false?'':o.cap||im.cap||'';
  return `<div class="a" style="left:0;top:0;${ap(k)};${o.op!=null?`opacity:${(eo(clamp(k))*o.op).toFixed(3)};`:''}">${FIMG(im,x,y,w,h,u,o.pos,o.reg)}</div>`+PCRED(im,o.cx??x+w/2,y+h+16,eo(clamp(k))*(o.op??1),o.anc||'middle',o.mw??Math.max(w,560),cap);};
const GRAD={
  l:'linear-gradient(180deg,rgba(0,0,0,.66) 0,rgba(0,0,0,0) 240px),linear-gradient(0deg,rgba(0,0,0,.8) 0,rgba(0,0,0,0) 300px),linear-gradient(90deg,rgba(4,4,4,.92) 0%,rgba(4,4,4,.72) 34%,rgba(4,4,4,.22) 62%,rgba(4,4,4,.04) 100%)',
  d:'linear-gradient(180deg,rgba(0,0,0,.66) 0,rgba(0,0,0,0) 240px),linear-gradient(0deg,rgba(0,0,0,.82) 0,rgba(0,0,0,0) 320px),linear-gradient(90deg,rgba(4,4,4,.9),rgba(4,4,4,.74))',
};
const FULL=(key,u,o={})=>{const im=IMG[key];if(!im)return '';const p=o.pos||im.pos||'50% 50%',v=clamp(u);
  const z=lerp(o.z0??1.05,o.z1??1.14,v),x=lerp(o.x0??0,o.x1??0,v),y=lerp(o.y0??0,o.y1??0,v);
  return `<div class="a" style="inset:0;overflow:hidden;opacity:${(o.op??1).toFixed(3)}"><img class="a" src="${_src(im)}" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${p};transform:translate(${x.toFixed(3)}%,${y.toFixed(3)}%) scale(${z.toFixed(4)})"></div>`;};
const SHADE=(g='l',op=1)=>`<div class="a" style="inset:0;background:${GRAD[g]};opacity:${op}"></div>`;
// dim full-bleed photo behind a scene; its credit sits bottom-right above the caption band
const BG=(t,d,key,op=.3,cap)=>IMG[key]?FULL(key,t/Math.max(3,d),{op:op*eio(clamp(t/0.8+1))})+SHADE('d')+PCRED(IMG[key],1840,880,1,'end',820,cap||IMG[key].cap):'';
const TAG=(x,y,txt,k,fs=30,col=GOLD,o={})=>`<div class="a" style="${o.r?`right:${1920-x}px`:`left:${x}px`};top:${y}px;${o.c?'transform:translateX(-50%)':''}"><div style="display:flex;align-items:center;gap:${(fs*.45).toFixed(1)}px;padding:${(fs*.4).toFixed(1)}px ${(fs*.75).toFixed(1)}px;border-radius:${(fs*.5).toFixed(1)}px;background:linear-gradient(180deg,${col}33,${col}10);box-shadow:inset 0 0 0 1.6px ${col}b8,0 10px 30px rgba(0,0,0,.35);font-size:${fs}px;font-weight:${o.w||600};color:color-mix(in srgb,${col} 35%,#fff);white-space:nowrap;${ap(k)}">${o.dot!==false?`<i style="display:block;flex:none;width:${(fs*.3).toFixed(1)}px;height:${(fs*.3).toFixed(1)}px;border-radius:50%;background:${col};box-shadow:0 0 ${fs*.4}px ${col}"></i>`:''}${txt}</div></div>`;
const LT=(x,y,txt,k,fs=40,o={})=>`<div class="a lt" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:${o.wrap?'normal':'nowrap'};${o.w?`width:${o.w}px;`:''}${o.col?`color:${o.col};`:''}line-height:1.25;opacity:.94;${ap(k)}">${txt}</div>`;
const META=(x,y,txt,k,fs=24,col=GOLD)=>`<div class="a meta" style="left:${x}px;top:${y}px;font-size:${fs}px;color:${col};white-space:nowrap;${ap(k)}">${txt}</div>`;
const NCARD=(x,y,w,h,k,n,l,s,col)=>V.card(x,y,w,h,k,`<div class="bd" style="position:absolute;left:28px;top:14px;font-size:${h*.42}px;line-height:1;${V.grad(col)}">${n}</div><div class="bd" style="position:absolute;left:30px;right:20px;top:${h*.56}px;font-size:${Math.min(38,(w-56)/(l.length*.72)).toFixed(1)}px;white-space:nowrap">${l}</div><div class="lt" style="position:absolute;left:30px;right:10px;top:${h*.56+50}px;font-size:${Math.min(25,(w-52)/(s.length*.7)).toFixed(1)}px;opacity:.82;white-space:nowrap">${s}</div>`,30,`box-shadow:inset 0 0 0 2px ${col}66,0 0 50px ${col}22`);
// question card: big value, label, sub
const QCARD=(x,y,w,h,k,big,l,s,col)=>V.card(x,y,w,h,k,`<div class="bd" style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${h*.36}px;line-height:1;${V.grad(col)}">${big}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.56}px;text-align:center;font-size:${Math.min(44,(w-40)/(l.length*.7)).toFixed(1)}px;white-space:nowrap">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.56+62}px;text-align:center;font-size:28px;opacity:.8">${s}</div>`:''}`,34,`box-shadow:inset 0 0 0 2px ${col}55,0 0 50px ${col}22`);
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));if(k<=0)return '';const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=22;
  return `<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(k*4)}" width="1920" height="1080"><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" style="filter:drop-shadow(0 0 8px ${col})"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></svg>`};
const RND=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};

// ---------- Mongolian script ----------
const M={mongol:'\u182e\u1823\u1829\u182d\u1823\u182f',bichig:'\u182a\u1822\u1834\u1822\u182d',khaan:'\u182c\u1820\u182d\u1820\u1828',agula:'\u1820\u182d\u1824\u182f\u1820',ulagan:'\u1824\u182f\u1820\u182d\u1820\u1828'};
M.mb=M.mongol+' '+M.bichig; M.mk=M.mongol+' '+M.khaan;
const ZJ='\u200d',INI=c=>c+ZJ,MED=c=>ZJ+c+ZJ,FIN=c=>ZJ+c;
const LA='\u1820',LI='\u1822',LO='\u1823',LU='\u1824',LOE='\u1825',LUE='\u1826',LTT='\u1832',LD='\u1833';
const MF="font-family:'MNG';letter-spacing:normal;font-weight:400;font-style:normal;text-transform:none;";
const CJK="font-family:'IPAGothic','IPAPGothic',sans-serif;letter-spacing:normal;font-weight:400;";
const RTLF="font-family:'DejaVu Sans','FreeSerif',sans-serif;letter-spacing:normal;font-weight:400;";
const AR='\u0639\u0631\u0628\u064a',HE='\u05e2\u05d1\u05e8\u05d9\u05ea';   // «араб», «еврей» гэсэн үг
// one vertical run; k = written fraction (top → bottom)
const MB=(txt,fs,col='#fff',k=1,extra='')=>`<div style="${MF}writing-mode:vertical-lr;font-size:${fs}px;line-height:1.15;white-space:nowrap;color:${col};clip-path:inset(-10% -30% ${((1-eo(clamp(k)))*104-2).toFixed(1)}% -30%);${extra}">${txt}</div>`;
const MBA=(x,y,txt,fs,col,k=1,extra='')=>`<div class="a" style="left:${x}px;top:${y}px">${MB(txt,fs,col,k,extra)}</div>`;
// paper sheet
const PAPER=(x,y,w,h,k,inner,o={})=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${ap(k)}"><div class="a" style="inset:0;border-radius:${o.r??14}px;background:linear-gradient(160deg,#F6ECD2,#E3D2A6);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 0 0 1.5px rgba(120,90,40,.4)"></div>${inner}</div>`;
const NUM=(n,col=ROSE,s=40,rot=0)=>`<div style="flex:none;width:${s}px;height:${s}px;border-radius:50%;background:${col};color:#fff;font:800 ${s*.56}px Inter,sans-serif;display:flex;align-items:center;justify-content:center;writing-mode:horizontal-tb;transform:rotate(${rot}deg);box-shadow:0 3px 8px rgba(0,0,0,.35)">${n}</div>`;
// columns on a sheet: cols = strings; kf(i) = written fraction; o.cjk → Chinese (columns run right → left)
const COLS=(cols,fs,kf,o={})=>`<div class="a" style="left:${o.px??34}px;right:${o.px??34}px;top:${o.py??26}px;bottom:${o.py??26}px;display:flex;flex-direction:${o.cjk?'row-reverse':'row'};justify-content:space-around;align-items:flex-start">${cols.map((c,i)=>{const k=eo(clamp(kf(i)));
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:${o.gap??12}px">${o.num?`<div style="opacity:${clamp(kf(i)*6+ (o.numOn?1:0))}">${NUM(i+1,o.ncol?o.ncol(i):ROSE,o.ns||38,o.rot||0)}</div>`:''}<div style="${o.cjk?CJK:MF}flex:none;writing-mode:vertical-lr;font-size:${fs}px;line-height:${o.cjk?1.1:1.15};white-space:nowrap;color:${o.col?o.col(i):INK};clip-path:inset(-10% -30% ${((1-k)*104-2).toFixed(1)}% -30%)">${c}</div></div>`}).join('')}</div>`;
// abstract writing: rows of stroke-like bars (no real letters). dir -1 = written right → left
const BARS=(w,h,n,kf,o={})=>{let s='';const lh=h/n,bh=o.bh||Math.min(18,lh*.34);for(let i=0;i<n;i++){const k=clamp(kf(i));let x=0,j=0;const segs=[];
    while(x<w-30){const sw=Math.min(w-x,(o.min||40)+RND(i*17+j*3+(o.seed||0))*(o.var||90));segs.push([x,sw]);x+=sw+(o.sp||16);j++;}
    const tot=x-(o.sp||16),cut=tot*k;
    segs.forEach(([sx,sw])=>{const vis=clamp((cut-sx)/sw);if(vis<=0)return;const ww=sw*vis,xx=o.dir==-1?w-sx-ww:sx;
      s+=`<div style="position:absolute;left:${xx.toFixed(1)}px;top:${(i*lh+(lh-bh)/2).toFixed(1)}px;width:${ww.toFixed(1)}px;height:${bh}px;border-radius:${bh/2}px;background:${o.col||INK};opacity:${o.op||.82}"></div>`;});}
  return s;};
// labelled script-stage card (for stages we do not draw letters of)
const SCARD=(x,y,w,h,k,name,cent,dir,col,o={})=>V.card(x,y,w,h,k,`<div class="meta" style="position:absolute;left:0;right:0;top:${h*.09}px;text-align:center;font-size:22px;color:${col}">${cent}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.2}px;text-align:center;font-size:${Math.min(o.fs||58,(w-40)/(name.length*.72)).toFixed(1)}px;white-space:nowrap">${name}</div>${o.mid||''}<div class="lt" style="position:absolute;left:0;right:0;bottom:${h*.08}px;text-align:center;font-size:${o.ds||30}px;white-space:nowrap;color:${col}">${dir}</div>`,30,`box-shadow:inset 0 0 0 2px ${col}66,0 0 50px ${col}22`);
// golden seal (own drawing, blank face)
const SEAL=(x,y,s,k)=>`<div class="a" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;${ap(k)}"><div class="a" style="inset:-22%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,210,26,.28),transparent)"></div><div class="a" style="left:${s*.31}px;top:0;width:${s*.38}px;height:${s*.36}px;border-radius:${s*.14}px ${s*.14}px 4px 4px;background:linear-gradient(180deg,#FFF0A0,#C99A1E)"></div><div class="a" style="left:0;top:${s*.3}px;width:${s}px;height:${s*.7}px;border-radius:${s*.07}px;background:linear-gradient(160deg,#FFEFA0,#E3B02A 52%,#9C720E);box-shadow:inset 0 0 0 ${s*.03}px rgba(120,80,0,.5),0 20px 40px rgba(0,0,0,.5)"></div><div class="a" style="left:${s*.15}px;top:${s*.43}px;width:${s*.7}px;height:${s*.44}px;border-radius:${s*.03}px;box-shadow:inset 0 0 0 ${s*.025}px rgba(110,74,0,.55)"></div><div class="a" style="left:${s*.27}px;top:${s*.53}px;width:${s*.46}px;height:${s*.24}px;border-radius:${s*.02}px;box-shadow:inset 0 0 0 ${s*.02}px rgba(110,74,0,.4)"></div></div>`;
// maps
const MAPX=(...a)=>`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(180deg,transparent 0,transparent 112px,#000 170px);mask-image:linear-gradient(180deg,transparent 0,transparent 112px,#000 170px)">${MAP(...a)}</div>`;
const DOT=(P,ll,k,col=GOLD,r=9)=>{const p=P(ll);if(!p||k<=0)return '';const q=(GT*.6)%1;return `<circle cx="${p[0]}" cy="${p[1]}" r="${(r+34*q).toFixed(1)}" fill="none" stroke="${col}" stroke-width="2.5" opacity="${(clamp(k)*(1-q)).toFixed(3)}"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#fff" opacity="${clamp(k)}" style="filter:drop-shadow(0 0 12px ${col})"/>`;};
const SILK={type:'merc',box:[[30,26],[112,52]],rect:[60,190,1800,600]};
const KHAR=[102.8,47.2],TURF=[89.2,42.9],SAMA=[66.97,39.65],EDES=[38.8,37.15],DAMA=[36.3,33.5];
const ROUTE=[KHAR,TURF,SAMA,EDES,DAMA];
const STAGES=[['МОНГОЛ',KHAR,GOLD,0,-26,'middle'],['УЙГУР',TURF,'#fff',0,44,'middle'],['СОГД',SAMA,'#fff',0,-26,'middle'],['СИРИ',EDES,'#fff',18,-22,'start'],['АРАМЕЙ',DAMA,'#fff',-4,46,'middle']];
const SILKMAP=(kl,ks,op=.4)=>MAPX(SILK,{[MN]:{fill:GOLD,op,stroke:GOLD,sw:2.2}},(P,path)=>{let s=LINE(path,ROUTE,kl,GOLD,5,'12 9');
  STAGES.forEach(([n,ll,col,dx,dy,anc],i)=>{const k=ks(i);s+=DOT(P,ll,k,i?'#fff':GOLD,i?8:10)+LBL(P,ll,n,dx,dy,i?28:30,col,eo(clamp(k)),anc,800);});return s;},110,{land:'rgba(255,255,255,.07)'});

Object.assign(SC,{
// ───────── 0 Эхлэл
c0b0(t,d,si){
  const tk=W(si,'кирилл'),ta=W(si,'араб'),tm=W(si,'гэтэл'),td=W(si,'дээрээс');
  let h=META(110,160,'БИЧГИЙН ЧИГЛЭЛ',(t-0.1)/0.4,26);
  // row A: left → right
  const ka=eo(clamp((t-tk)/1.4)),kb=eo(clamp((t-ta)/1.4));
  h+=V.card(110,206,1060,220,(t-0.15)/0.4,`<div class="meta" style="position:absolute;left:36px;top:24px;font-size:24px;color:${CYAN}">КИРИЛЛ · ЛАТИН</div>
    <div class="bd" style="position:absolute;left:36px;top:70px;font-size:84px;line-height:1.1;white-space:nowrap;clip-path:inset(0 ${((1-ka)*100).toFixed(1)}% 0 0)">Монгол · Mongol</div>
    <div class="lt" style="position:absolute;right:36px;top:22px;font-size:26px;opacity:${ka.toFixed(3)}">зүүнээс баруун тийш</div>`,30,`box-shadow:inset 0 0 0 2px ${CYAN}55`);
  h+=ARR(150,400,150+980*ka,400,(t-tk)/0.3,CYAN,6);
  // row B: right → left
  h+=V.card(110,452,1060,220,(t-0.4)/0.4,`<div class="meta" style="position:absolute;right:36px;top:24px;font-size:24px;color:${ROSE}">АРАБ · ЕВРЕЙ</div>
    <div dir="rtl" style="position:absolute;right:36px;top:62px;font-size:92px;line-height:1.15;white-space:nowrap;${RTLF}clip-path:inset(0 0 0 ${((1-kb)*100).toFixed(1)}%)">${AR} · ${HE}</div>
    <div class="lt" style="position:absolute;left:36px;top:22px;font-size:26px;opacity:${kb.toFixed(3)}">баруунаас зүүн тийш</div>`,30,`box-shadow:inset 0 0 0 2px ${ROSE}55`);
  h+=ARR(1130,646,1130-980*kb,646,(t-ta)/0.3,ROSE,6);
  // row C
  h+=V.txt(110,704,'ДЭЭРЭЭС ДООШ',(t-td+0.2)/0.45,{col:GOLD,fs:112});
  h+=LT(114,836,'монгол бичиг — бороо шиг',(t-td-0.3)/0.4,34);
  // right panel: horizontal «lines» first, then the vertical script rains down
  const km=eio(clamp((t-tm)/0.7));
  h+=V.card(1230,170,580,710,(t-0.2)/0.4,`<div style="position:absolute;left:44px;top:60px;width:492px;height:590px;opacity:${(1-km).toFixed(3)}">${BARS(492,590,9,i=>i<5?(t-0.5-i*0.42)/0.8:(t-ta+0.2-(i-5)*0.4)/0.8,{dir:1,col:'#fff',op:.5,seed:3,bh:20})}</div>
    <div class="meta" style="position:absolute;left:44px;top:24px;font-size:22px;opacity:${(1-km).toFixed(3)}">ХЭВТЭЭ МӨР</div>
    <div class="meta" style="position:absolute;left:44px;top:24px;font-size:22px;color:${GOLD};opacity:${km.toFixed(3)}">МОНГОЛ БИЧИГ</div>
    <div style="position:absolute;left:40px;top:70px;display:flex;gap:6px;opacity:${km.toFixed(3)}">${[0,1,2,3].map(i=>MB(M.mb,98,i==0?GOLD:'#fff',(t-tm-0.15-i*0.38)/1.5,i==0?`filter:drop-shadow(0 0 16px ${GOLD}88)`:'opacity:.9')).join('')}</div>`,34,`box-shadow:inset 0 0 0 2px ${GOLD}${km>0.5?'88':'22'}`);
  return h;
},
c0b1(t,d,si){
  const tb=W(si,'баруунаас'),tz=W(si,'зүүнээс'),tx=W(si,'харин'),to=W(si,'өнөөдөр'),ts=W(si,'салбарласан');
  let h=META(110,160,'ХЯТАД · ЯПОН — БОСОО',(t-0.1)/0.4,26,ROSE)+META(990,160,'МОНГОЛ — БОСОО',(t-0.3)/0.4,26,GOLD);
  h+=PAPER(110,204,820,500,(t-0.1)/0.45,COLS(Array(6).fill('一二三四五六'),60,i=>(t-0.5-i*0.42)/0.7,{cjk:1,num:1,ns:40}));
  h+=PAPER(990,204,820,500,(t-0.3)/0.45,COLS(Array(6).fill(M.mb),66,i=>(t-tx-i*0.42)/0.8,{num:1,ns:40,ncol:()=>'#B8860B'}));
  h+=ARR(880,740,160,740,(t-tb)/0.9,ROSE,7)+LT(330,756,'мөр баруунаас зүүн тийш',(t-tb-0.2)/0.4,30,{col:'#FFC2CA'});
  h+=ARR(1040,740,1760,740,(t-tz)/0.9,GOLD,7)+LT(1210,756,'мөр зүүнээс баруун тийш',(t-tz-0.2)/0.4,30,{col:'#FFE98A'});
  h+=TAG(110,812,'Өнөөгийн амьд бичгүүдээс ингэж бичдэг нь — <b style="font-weight:800;margin-left:.3em">монгол бичиг</b>',(t-to-0.6)/0.4,30,GOLD);
  h+=TAG(1810,814,'+ түүнээс салбарласан цөөн бичиг',(t-ts)/0.4,26,'#fff',{r:1});
  return h;
},
c0b2(t,d,si){
  const th=W(si,'хариулт'),tl=W(si,'лайк'),ts=W(si,'субскрайб');
  let h=HEAD(t,110,150,[['Яагаад ийм онцгой вэ?','lt',54,'',-0.4]]);
  [['1204','Олзны бичээч','хэн байв?',GOLD,th],['90°','Эргүүлсэн хуудас','яагаад босоо вэ?',CYAN,th+0.7],['2025','Хос бичиг','өнөөдөр хаана байна?',GREEN,th+1.4]].forEach(([b,l,s,col,at],i)=>h+=QCARD(110+i*580,250,540,330,(t-at)/0.4,b,l,s,col));
  h+=V.likesub(t,tl,ts,110,690,46);
  return h;
},
c0b3(t,d){return STING(t,d);},
// ───────── 1 Найманы тамгач
c1b0(t,d,si){
  const tn=W(si,'найман'),tt=W(si,'тулааны'),ta=W(si,'алтан'),tx=W(si,'тататунга'),tu=W(si,'уйгур');
  const NMV={type:'merc',box:[[84,40.5],[121,53.5]],rect:[900,200,910,620]},TEM=[109.6,48.3],NAI=[92.2,47.4];
  let h=MAPX(NMV,{[MN]:{fill:GOLD,op:.3,stroke:GOLD,sw:2}},(P,path)=>POLY(P,[[87.2,48.6],[90.5,50.2],[95.5,49.8],[98,48],[97.2,45.6],[93,44.6],[88.8,45.4]],ROSE,ROSE,.32*eo(clamp((t-tn+0.3)/0.5)),2.5,'9 7')
     +LBL(P,NAI,'НАЙМАН',0,10,34,'#fff',eo(clamp((t-tn+0.2)/0.4)),'middle',800)+LBL(P,NAI,'ойролцоо нутаг',0,44,20,'rgba(255,255,255,.75)',eo(clamp((t-tn)/0.4)),'middle',600)
     +LINE(path,[TEM,[101,49.2],NAI],clamp((t-tn-0.2)/1.6),GOLD,6,'14 10')+DOT(P,TEM,(t-0.9)/0.4)+LBL(P,TEM,'ТЭМҮЖИН',0,-26,28,GOLD,eo(clamp((t-0.9)/0.4)),'middle',800),50,{land:'rgba(255,255,255,.07)'});
  h+=V.stat(110,180,(t-0.9)/0.45,{v:'1204',unit:'он',col:GOLD,fs:210});
  h+=TAG(110,430,'Тулааны дараа — нэг хүнийг барьж авчирсан гэдэг',(t-tt)/0.4,30,'#fff');
  h+=SEAL(120,540,210,(t-ta+0.4)/0.5);
  h+=LT(380,540,'Найманы хааны',(t-ta)/0.4,32)+V.txt(376,584,'АЛТАН ТАМГА',(t-ta+0.1)/0.45,{col:GOLD,fs:60});
  h+=V.txt(376,676,'ТАТАТУНГА',(t-tx)/0.45,{col:'#fff',fs:88});
  h+=TAG(380,790,'уйгур гаралтай бичээч',(t-tu)/0.4,32,GOLD);
  return h;
},
c1b1(t,d,si){
  const tz=W(si,'зарлиг'),tb=W(si,'бичиг'),td=W(si,'тататунгад'),tu=W(si,'уйгур'),tx=W(si,'хятадын');
  let h=PHOTO('guyuk_seal',1250,200,540,540,(t-tz+0.6)/0.5,(t-tz)/(d-tz),{cap:'Хааны тамганы дардас — хожмын жишээ: Гүюг хаан, 1246'});
  if(t<tz-0.6)h+=SEAL(1380,300,300,(t-0.2)/0.5).replace('class="a" style="','class="a" style="opacity:'+(1-eo(clamp((t-tz+1.1)/0.4))).toFixed(3)+';');
  h+=TAG(110,180,'«Энэ тамга юунд хэрэгтэй вэ?»',(t-0.3)/0.4,40,'#fff');
  h+=TAG(110,284,'«Хааны зарлиг үнэн болохыг батална»',(t-tz+0.3)/0.4,40,GOLD);
  [['ЗАРЛИГ',0],['ТАМГА',0.35],['БИЧИГ',0.7]].forEach(([l,dl],i)=>{h+=V.card(110+i*360,420,300,120,(t-tb-dl)/0.4,`<div class="bd" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:52px;${i==2?V.grad(GOLD):V.white}">${l}</div>`,26,i==2?`box-shadow:inset 0 0 0 2.5px ${GOLD}aa,0 0 40px ${GOLD}33`:'');
    if(i<2)h+=`<div class="a bd" style="left:${420+i*360}px;top:446px;font-size:52px;color:${GOLD};${ap((t-tb-dl-0.2)/0.3)}">→</div>`;});
  h+=LT(114,560,'Бичиг үсэггүй төр уддаггүй',(t-tb-0.9)/0.4,34);
  h+=V.txt(110,640,'УЙГУР ҮСГЭЭР',(t-tu+0.2)/0.45,{col:'#fff',fs:76})+V.txt(110,728,'МОНГОЛ ХЭЛ',(t-tu-0.6)/0.45,{col:GOLD,fs:76});
  h+=TAG(700,668,'хан хөвгүүдэд заалгасан',(t-td-0.6)/0.4,30,'#fff');
  h+=META(114,836,'ЭХ СУРВАЛЖ · ХЯТАДЫН «ЮАНЬ УЛСЫН СУДАР»',(t-tx)/0.4,22);
  return h;
},
c1b2(t,d,si){
  const tu=W(si,'уйгур'),tg=W(si,'гэхдээ'),th=W(si,'хаанаас');
  const kq=(t-tg)/0.45,pu=1+0.04*Math.sin(t*4);
  let h=V.card(110,230,520,560,(t-0.1)/0.4,`<div class="bd" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:${(300*pu).toFixed(0)}px;opacity:${(0.12+0.88*eo(clamp(kq))).toFixed(3)};${V.grad(GOLD)}">?</div><div class="meta" style="position:absolute;left:0;right:0;bottom:44px;text-align:center;font-size:24px;opacity:${eo(clamp((t-th)/0.4)).toFixed(3)}">ХААНААС АВСАН БЭ?</div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}${t>tg?'99':'22'};border-style:dashed`);
  h+=SCARD(700,230,520,560,(t-tu+0.5)/0.45,'УЙГУР БИЧИГ','VIII–IX ЗУУНААС','↓ босоо · мөр →','#fff',{mid:`<div style="position:absolute;left:110px;top:230px;width:300px;height:210px;transform:rotate(90deg) scaleY(-1);opacity:.5">${BARS(300,210,4,i=>(t-tu+0.2-i*0.25)/0.8,{col:'#fff',op:.7,seed:11,bh:18})}</div>`});
  h+=V.card(1290,230,520,560,(t-tu-0.3)/0.45,`<div class="meta" style="position:absolute;left:0;right:0;top:50px;text-align:center;font-size:22px;color:${GOLD}">XIII ЗУУНААС</div><div class="bd" style="position:absolute;left:0;right:0;top:112px;text-align:center;font-size:54px;white-space:nowrap">МОНГОЛ БИЧИГ</div>
    <div style="position:absolute;left:150px;top:196px;display:flex;gap:26px">${MB(M.mongol,92,GOLD,(t-tu-0.4)/1.0,`filter:drop-shadow(0 0 14px ${GOLD}88)`)}${MB(M.bichig,92,'#fff',(t-tu-1.0)/1.0)}</div>
    <div class="lt" style="position:absolute;left:0;right:0;bottom:45px;text-align:center;font-size:30px;color:${GOLD}">↓ босоо · мөр →</div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}88,0 0 50px ${GOLD}22`);
  h+=`<div class="a bd" style="left:642px;top:470px;font-size:56px;color:${GOLD};${ap((t-tg-0.2)/0.3)}">→</div><div class="a bd" style="left:1232px;top:470px;font-size:56px;color:${GOLD};${ap((t-tu)/0.3)}">→</div>`;
  h+=TAG(960,810,'монгол бичиг уйгур бичгээс төрсөн гэж үздэг',(t-tu-0.9)/0.4,30,'#fff',{c:1});
  return h;
},
// ───────── 2 Арамейгаас Монгол хүртэл
c2b0(t,d,si){
  const tu=W(si,'уйгурууд'),ts=W(si,'согдуудаас'),tsi=W(si,'сири'),ta=W(si,'арамей');
  const T4=[0.2,tu,ts-0.5,tsi-0.3,ta-0.6];
  // line progress through 4 segments
  let kl=0;for(let i=1;i<5;i++)kl+=clamp((t-T4[i]+0.5)/0.9)/4;
  let h=SILKMAP(kl,i=>(t-T4[i])/0.4);
  h+=META(110,160,'ТОРГОНЫ ЗАМ · БИЧГИЙН МӨР',(t-0.1)/0.4,26);
  const N=['МОНГОЛ','УЙГУР','СОГД','СИРИ','АРАМЕЙ'];
  N.forEach((n,i)=>{const x=110+i*344,k=(t-T4[i])/0.4;h+=V.card(x,800,300,76,k,`<div class="bd" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:38px;${i==0?V.grad(GOLD):V.white}">${n}</div>`,22,i==0?`box-shadow:inset 0 0 0 2px ${GOLD}aa`:'');
    if(i<4)h+=`<div class="a bd" style="left:${x+308}px;top:806px;font-size:44px;color:${GOLD};${ap((t-T4[i+1]+0.2)/0.3)}">←</div>`;});
  return h;
},
c2b1(t,d,si){
  const t2=W(si,'хоёр'),tg=W(si,'газар'),tx=W(si,'худалдаачид'),tl=W(si,'лам'),tb=W(si,'бичээч'),tm=W(si,'монголын');
  let h=`<div class="a" style="inset:0;opacity:.5">${SILKMAP(1,i=>i==0?1:0,.25)}</div><div class="a" style="inset:0;background:linear-gradient(90deg,rgba(4,4,4,.82),rgba(4,4,4,.35) 60%,rgba(4,4,4,.5))"></div>`;
  h+=V.stat(110,170,(t-t2+0.2)/0.45,{v:'2 000+',unit:'жил',col:GOLD,fs:190,meta:'МОНГОЛ БИЧГИЙН ӨВӨГ ДЭЭДЭС'});
  h+=LT(114,430,'Газар дундын тэнгисийн эргээс — Монголын тал хүртэл',(t-tg)/0.4,34);
  // timeline (even spacing, dates approximate)
  const P=[['АРАМЕЙ','МЭӨ ≈ X зуун'],['СИРИ','≈ I зуун'],['СОГД','≈ IV зуун'],['УЙГУР','≈ VIII зуун'],['МОНГОЛ','XIII зуун']];
  const kk=eio(clamp((t-tg)/Math.max(2,tm-tg)));const X0=190,X1=1730,Y=610;
  h+=SVGF(`<line x1="${X0}" y1="${Y}" x2="${X1}" y2="${Y}" stroke="rgba(255,255,255,.16)" stroke-width="6" stroke-linecap="round"/><line x1="${X0}" y1="${Y}" x2="${(X0+(X1-X0)*kk).toFixed(1)}" y2="${Y}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${GOLD})"/>`
    +P.map(([n,c],i)=>{const x=X0+(X1-X0)*i/4,o=clamp((kk-i/4)*12+0.15);return `<g opacity="${o.toFixed(3)}"><circle cx="${x}" cy="${Y}" r="${i==4?17:13}" fill="${i==4?GOLD:'#fff'}" stroke="#000" stroke-width="3"/><text x="${x}" y="${Y-34}" fill="${i==4?GOLD:'#fff'}" font-size="36" font-weight="800" text-anchor="middle">${n}</text><text x="${x}" y="${Y+54}" fill="rgba(255,255,255,.8)" font-size="25" font-weight="600" text-anchor="middle">${c}</text></g>`}).join(''));
  [['Худалдаачид',tx],['Лам нар',tl],['Бичээч нар',tb]].forEach(([l,at],i)=>h+=TAG(110+i*330,740,l,(t-at)/0.4,32,'#fff'));
  h+=TAG(1810,740,'Монголын талд хүрчээ',(t-tm)/0.4,32,GOLD,{r:1});
  h+=LT(114,826,'Он цаг ойролцоо · шугам масштабгүй',(t-tg-1)/0.4,20,{col:'rgba(255,255,255,.6)'});
  return h;
},
c2b2(t,d,si){
  const ta=W(si,'араб'),tkh=W(si,'холын'),tg=W(si,'гэхдээ'),th=W(si,'хэвтээ');
  let h=V.card(660,170,600,116,(t-0.1)/0.4,`<div class="bd" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:54px;${V.grad(GOLD)}">АРАМЕЙ БИЧИГ</div>`,26,`box-shadow:inset 0 0 0 2px ${GOLD}aa`);
  const kL=eo(clamp((t-0.5)/0.7));
  h+=SVGF([[370,ta],[960,ta-0.5],[1500,0.5]].map(([x,at])=>{const k=eo(clamp((t-at+0.4)/0.6));return `<path d="M960,286 C960,340 ${x},330 ${x},396" fill="none" stroke="${GOLD}" stroke-width="4" stroke-dasharray="1000" stroke-dashoffset="${(1000*(1-k)).toFixed(1)}" opacity="${k>0?.8:0}"/>`}).join(''));
  const kd=(t-th)/0.4;
  const dirB=(txt,col,k)=>`<div class="bd" style="position:absolute;left:0;right:0;bottom:30px;text-align:center;font-size:38px;color:${col};opacity:${eo(clamp(k)).toFixed(3)}">${txt}</div>`;
  h+=V.card(110,400,520,400,(t-ta+0.2)/0.4,`<div class="meta" style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:26px">ЕВРЕЙ</div><div dir="rtl" style="position:absolute;left:0;right:0;top:100px;text-align:center;font-size:130px;line-height:1.2;${RTLF}">${HE}</div>${dirB('← ХЭВТЭЭ',ROSE,kd)}`,30);
  h+=V.card(700,400,520,400,(t-ta-0.3)/0.4,`<div class="meta" style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:26px">АРАБ</div><div dir="rtl" style="position:absolute;left:0;right:0;top:86px;text-align:center;font-size:140px;line-height:1.2;${RTLF}">${AR}</div>${dirB('← ХЭВТЭЭ',ROSE,kd-0.3)}`,30);
  h+=V.card(1290,400,520,400,(t-0.6)/0.4,`<div class="meta" style="position:absolute;left:36px;top:34px;font-size:26px;color:${GOLD}">МОНГОЛ</div><div class="lt" style="position:absolute;left:36px;top:84px;font-size:26px;line-height:1.5;opacity:.85">сири →<br>согд →<br>уйгур →</div>
    <div style="position:absolute;left:290px;top:40px">${MB(M.mongol,104,GOLD,(t-0.8)/1.2,`filter:drop-shadow(0 0 14px ${GOLD}88)`)}</div>${`<div class="bd" style="position:absolute;left:36px;bottom:30px;font-size:38px;color:${GOLD};opacity:${eo(clamp(kd-0.9)).toFixed(3)}">↓ БОСОО</div>`}`,30,`box-shadow:inset 0 0 0 2px ${GOLD}88,0 0 50px ${GOLD}22`);
  h+=TAG(110,196,'Холын хамаатан',(t-tkh)/0.4,36,'#fff');
  h+=TAG(1810,196,'Нэг том ялгаа',(t-tg)/0.4,36,ROSE,{r:1});
  return h;
},
// ───────── 3 Ерэн градус
c3b0(t,d,si){
  const tb=W(si,'баруунаас'),tg=W(si,'гэтэл'),te=W(si,'ерэн'),tbo=W(si,'босоогоор'),tx=W(si,'хөрш');
  const kr=eio(clamp((t-te)/1.7)),ang=-90*kr,S=520,cx=1380,cy=520;
  let h=META(110,170,'СОГД БИЧИГ · АНХ',(t-0.1)/0.4,26);
  h+=V.txt(110,214,'ХЭВТЭЭ',(t-0.2)/0.45,{col:'#fff',fs:150});
  h+=LT(114,376,'баруунаас зүүн тийш — араб үсэг шиг',(t-tb)/0.4,34);
  h+=V.txt(110,470,'90°',(t-te+0.2)/0.45,{col:GOLD,fs:200});
  h+=LT(510,500,'хожим согд, уйгур бичээчид',(t-tg)/0.4,28)+LT(510,544,'хуудсаа эргүүлж,',(t-te)/0.4,36)+V.txt(506,600,'БОСООГООР',(t-tbo)/0.45,{col:GOLD,fs:62});
  h+=TAG(110,760,'Хөрш Хятадын босоо бичгийн нөлөө — гэж судлаачид үздэг',(t-tx)/0.4,30,'#fff');
  // the sheet: abstract strokes written right → left, then turned 90° anticlockwise
  h+=`<div class="a" style="left:${cx-S/2}px;top:${cy-S/2}px;width:${S}px;height:${S}px;${ap((t-0.15)/0.45)}"><div class="a" style="inset:0;transform:rotate(${ang.toFixed(2)}deg)"><div class="a" style="inset:0;border-radius:14px;background:linear-gradient(160deg,#F6ECD2,#E3D2A6);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 0 0 1.5px rgba(120,90,40,.4)"></div>
     <div class="a" style="left:40px;top:44px;width:${S-130}px;height:${S-88}px">${BARS(S-130,S-88,6,i=>(t-0.7-i*0.55)/1.2,{dir:-1,seed:5,bh:20})}</div>
     ${[0,1,2,3,4,5].map(i=>`<div class="a" style="right:26px;top:${44+i*(S-88)/6+(S-88)/12-19}px;opacity:${clamp((t-0.5-i*0.55)*5)}">${NUM(i+1,ROSE,38,-ang)}</div>`).join('')}</div></div>`;
  const kA=(1-kr),kB=kr;
  if(kA>0.02)h+=`<div class="a" style="left:0;top:0;opacity:${kA.toFixed(3)}">${ARR(cx+230,cy-298,cx-230,cy-298,(t-tb)/0.8,ROSE,7)}</div>`;
  if(kB>0.5)h+=`<div class="a" style="left:0;top:0;opacity:${((kB-.5)*2).toFixed(3)}">${ARR(cx-302,cy-230,cx-302,cy+230,(t-te-1.4)/0.8,GOLD,7)}</div>`;
  // turn indicator
  if(t>te-0.2&&kr<1)h+=SVGF(`<path d="M ${cx+300} ${cy-90} A 315 315 0 0 0 ${cx+90} ${cy-302}" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 10" opacity="${(Math.sin(kr*Math.PI)*.9+.1).toFixed(3)}"/>`);
  h+=LT(cx-200,cy+S/2+24,kr<0.5?'← хэвтээ мөр':'↓ босоо мөр · эхний мөр зүүн талд',(t-tb)/0.4,28,{col:kr<0.5?'#FFC2CA':'#FFE98A'});
  return h;
},
c3b1(t,d,si){
  const tb=W(si,'баруунаас'),tn=W(si,'нарны'),tu=W(si,'үсгүүд'),th=W(si,'харин'),tz=W(si,'зүүн',1);
  const kr=eio(clamp((t-tn-0.3)/2.2)),ang=90*(1-kr),S=520,cx=1380,cy=520;
  let h=META(110,160,'ТУРШИЛТ',(t-0.1)/0.4,28);
  const STEP=(y,n,txt,k,on)=>V.card(110,y,820,124,k,`<div class="bd" style="position:absolute;left:24px;top:22px;width:80px;height:80px;border-radius:50%;box-shadow:inset 0 0 0 4px ${on?GOLD:'rgba(255,255,255,.4)'};display:flex;align-items:center;justify-content:center;font-size:46px;color:${on?GOLD:'#fff'}">${n}</div><div class="bd" style="position:absolute;left:132px;top:0;bottom:0;display:flex;align-items:center;font-size:${Math.min(40,660/(txt.replace(/<[^>]+>/g,'').length*.75)).toFixed(1)}px;white-space:nowrap">${txt}</div>`,28,on?`box-shadow:inset 0 0 0 2px ${GOLD}88,0 0 40px ${GOLD}22`:'');
  const cur=t<tn?1:t<tu?2:t<th?3:4;
  h+=STEP(210,1,'Баруунаас зүүн тийш бичсэн хуудас',(t-tb+0.3)/0.4,cur==1);
  h+=STEP(354,2,`Нарны эсрэг <span style="color:${GOLD};margin:0 .25em">90°</span> эргүүл`,(t-tn)/0.4,cur==2);
  h+=STEP(498,3,'Үсгүүд дээрээс доош цувна',(t-tu)/0.4,cur==3);
  h+=STEP(642,4,'Дээд мөр → хамгийн зүүн багана',(t-th-0.4)/0.4,cur==4);
  // the sheet (real Mongolian-script words; before the turn it lies on its side, i.e. lines run right → left)
  const hl=eo(clamp((t-th)/0.5));
  h+=`<div class="a" style="left:${cx-S/2}px;top:${cy-S/2}px;width:${S}px;height:${S}px;${ap((t-0.2)/0.45)}"><div class="a" style="inset:0;transform:rotate(${ang.toFixed(2)}deg)"><div class="a" style="inset:0;border-radius:14px;background:linear-gradient(160deg,#F6ECD2,#E3D2A6);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 0 0 1.5px rgba(120,90,40,.4)"></div>
     <div class="a" style="left:22px;top:20px;width:112px;bottom:20px;border-radius:12px;background:${GOLD};opacity:${(hl*.45).toFixed(3)};box-shadow:0 0 30px ${GOLD}"></div>
     ${COLS([M.mb,M.mk,M.mb,M.mk],70,i=>(t-0.5-i*0.3)/0.7,{num:1,numOn:1,ns:40,rot:-ang,px:22,py:22,gap:10,ncol:i=>i==0?'#D11':'#8a7a55'})}</div></div>`;
  if(kr<0.5)h+=`<div class="a" style="left:0;top:0;opacity:${(1-kr*2).toFixed(3)}">${ARR(cx+230,cy-296,cx-230,cy-296,(t-tb)/0.8,ROSE,7)}</div>`+LT(cx-150,cy-350,'← бичих чиглэл',(t-tb-0.2)/0.4,28,{col:'#FFC2CA'}).replace('opacity:.94','opacity:'+(.94*(1-kr*2)).toFixed(3));
  if(kr>0.6){h+=ARR(cx-300,cy-230,cx-300,cy+230,(t-tu)/0.8,GOLD,7);
    h+=ARR(cx-220,cy+300,cx+230,cy+300,(t-tz+0.3)/0.9,GOLD,7)+LT(cx-170,cy+312,'мөрийн дараалал: 1 → 2 → 3 → 4',(t-tz)/0.4,26,{col:'#FFE98A'});}
  if(t>tn&&kr<1)h+=SVGF(`<path d="M ${cx+305} ${cy-80} A 315 315 0 0 0 ${cx+80} ${cy-305}" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 10" opacity="${(Math.sin(kr*Math.PI)*.9+.1).toFixed(3)}"/>`)+`<div class="a bd" style="left:${cx+250}px;top:${cy-330}px;font-size:54px;color:${GOLD};opacity:${Math.sin(kr*Math.PI).toFixed(3)}">${Math.round(90*kr)}°</div>`;
  h+=LT(110,790,'Жишээнд монгол бичгийн үгсийг хэвтүүлж үзүүлэв',(t-tb)/0.4,22,{col:'rgba(255,255,255,.6)'});
  return h;
},
c3b2(t,d,si){
  const tm=W(si,'монгол'),te=W(si,'эргүүлсэн'),tx=W(si,'хятад'),tmo=W(si,'монгол',1),tbs=W(si,'босож');
  let h=META(110,160,'НУУЦ НЬ ЭНЭ',(t-0.1)/0.4,26);
  h+=V.txt(110,196,'ЭРГҮҮЛСЭН ХУУДАСНЫ УЛ МӨР',(t-te+0.3)/0.45,{col:GOLD,fs:78});
  const card=(x,k,name,col,page,rows,verdict,kv)=>V.card(x,320,820,480,k,`${page}<div class="bd" style="position:absolute;left:420px;top:40px;font-size:60px;${col==GOLD?V.grad(GOLD):V.white}">${name}</div>${rows.map((r,i)=>`<div class="lt" style="position:absolute;left:422px;top:${134+i*52}px;font-size:28px;white-space:nowrap">${r}</div>`).join('')}<div class="bd" style="position:absolute;left:420px;right:20px;top:290px;font-size:36px;line-height:1.15;color:${col};opacity:${eo(clamp(kv)).toFixed(3)}">${verdict}</div>`,30,`box-shadow:inset 0 0 0 2px ${col}77`);
  const pg=(inner)=>`<div style="position:absolute;left:30px;top:30px;width:360px;height:420px"><div class="a" style="inset:0;border-radius:12px;background:linear-gradient(160deg,#F6ECD2,#E3D2A6);box-shadow:inset 0 0 0 1.5px rgba(120,90,40,.4)"></div>${inner}</div>`;
  h+=card(110,(t-tm+0.2)/0.45,'МОНГОЛ',GOLD,pg(COLS(Array(4).fill(M.mb),54,i=>(t-tm-i*0.3)/0.7,{num:1,ns:32,px:16,py:16,gap:8,ncol:()=>'#B8860B'})),['↓ дээрээс доош','→ мөр зүүнээс баруун'],'ХЭВТЭЭГЭЭСЭЭ<br>БОСОЖ ИРСЭН',(t-tbs+0.4)/0.4);
  // right slot: a real letter first, then the Chinese card
  const kx=eio(clamp((t-tx+0.5)/0.6));
  if(kx<1)h+=`<div class="a" style="left:0;top:0;opacity:${(1-kx).toFixed(3)}">${PHOTO('arghun',1000,330,800,420,(t-0.3)/0.5,t/d,{reg:ARG,cap:'Жинхэнэ жишээ: Аргун хааны захидал, 1289 — багана зүүнээс баруун тийш'})}</div>`;
  if(kx>0)h+=`<div class="a" style="left:0;top:0;opacity:${kx.toFixed(3)}">${card(990,1,'ХЯТАД','#fff',pg(COLS(Array(4).fill('一二三四五'),58,i=>(t-tx-i*0.3)/0.7,{cjk:1,num:1,ns:32,px:16,py:16,gap:8})),['↓ дээрээс доош','← мөр баруунаас зүүн'],'АНХНААСАА<br>БОСОО',(t-tx-1.0)/0.4)}</div>`;
  return h;
},
// ───────── 4 Нэг үсэг — гурван хэлбэр
c4b0(t,d,si){
  const tu=W(si,'үсэг'),te=W(si,'эхэнд'),td=W(si,'дунд'),ta=W(si,'адагт'),tar=W(si,'араб');
  let h=META(110,170,'ОНЦЛОГ 2',(t-0.9)/0.4,26);
  h+=V.txt(110,214,'НЭГ ҮСЭГ',(t-1.0)/0.45,{col:'#fff',fs:120})+V.txt(110,340,'ГУРВАН ХЭЛБЭР',(t-tu)/0.45,{col:GOLD,fs:76});
  h+=V.card(110,470,620,330,(t-1.5)/0.45,`<div class="meta" style="position:absolute;left:36px;top:30px;font-size:24px">ЖИШЭЭ · «А» ҮСЭГ</div><div class="bd" style="position:absolute;left:40px;top:96px;font-size:170px;line-height:1;${V.white}">А</div><div class="bd" style="position:absolute;left:226px;top:150px;font-size:70px;color:${GOLD}">=</div><div style="position:absolute;left:330px;top:60px">${MB(LA,200,GOLD,1,`filter:drop-shadow(0 0 16px ${GOLD}88)`)}</div><div class="lt" style="position:absolute;right:30px;bottom:26px;font-size:22px;opacity:.7">дангаараа</div>`,30);
  [['ЭХЭНД',INI(LA),te],['ДУНД',MED(LA),td],['АДАГТ',FIN(LA),ta]].forEach(([l,g,at],i)=>{const on=eo(clamp((t-at+0.15)/0.4)),x=800+i*340;
    h+=V.card(x,200,320,600,(t-1.2-i*0.15)/0.45,`<div class="meta" style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:30px;color:${on>0.5?GOLD:'rgba(255,255,255,.6)'}">${l}</div>
      <div style="position:absolute;left:50%;top:110px;bottom:110px;width:3px;margin-left:-1.5px;background:repeating-linear-gradient(180deg,rgba(255,255,255,.25) 0 10px,transparent 10px 20px)"></div>
      <div class="bd" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:150px;opacity:${(.2*(1-on)).toFixed(3)}">?</div>
      <div style="position:absolute;left:0;right:0;top:150px;height:300px;display:flex;align-items:center;justify-content:center;opacity:${on.toFixed(3)};transform:scale(${lerp(.8,1,on).toFixed(3)})">${MB(g,230,'#fff',1,`transform:translateX(.1775em);filter:drop-shadow(0 0 18px ${GOLD}aa)`)}</div>
      <div class="lt" style="position:absolute;left:0;right:0;bottom:40px;text-align:center;font-size:28px;opacity:${(.3+.7*on).toFixed(3)}">үгийн ${l.toLowerCase()}</div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}${on>0.5?'99':'22'}`);});
  h+=TAG(110,818,'Араб бичигтэй адил',(t-tar)/0.4,30,'#fff');
  return h;
},
c4b1(t,d,si){
  const tn=W(si,'нуруу'),tam=W(si,'амьд'),tng=W(si,'нэг',1),tde=W(si,'дээрээс'),th=W(si,'хурдан');
  const T5=[W(si,'титэм'),W(si,'шүд'),W(si,'гэдэс'),W(si,'шилбэ'),W(si,'сүүл')];
  // big word written in one stroke; the spine («нуруу») marked on it
  const kw=t<tng?(t-0.2)/1.6:(t-tde+0.4)/2.2;
  let h=V.card(110,170,330,700,(t-0.1)/0.45,`<div style="position:absolute;left:66px;top:50px">${MB(M.mongol,196,'#fff',kw)}</div>
    <div style="position:absolute;left:140px;top:64px;width:8px;height:${(560*eo(clamp((t-tn+0.3)/0.8))).toFixed(1)}px;border-radius:4px;background:${GOLD};opacity:.55;box-shadow:0 0 18px ${GOLD}"></div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}44`);
  h+=TAG(470,176,'НУРУУ — үсгүүдийг холбосон босоо зураас',(t-tn)/0.4,32,GOLD);
  h+=META(474,262,'ЗУРЛАГЫН НЭРС',(t-T5[0]+0.9)/0.4,24);
  [['ТИТЭМ',INI(LA),'«а» эхэнд'],['ШҮД',MED(LA),'«а» дунд'],['ГЭДЭС',MED(LO),'«о, у» дунд'],['ШИЛБЭ',MED(LI),'«и» дунд'],['СҮҮЛ',FIN(LA),'«а» адагт']].forEach(([l,g,s],i)=>{
    h+=V.card(470+i*270,304,250,330,(t-T5[i]+0.1)/0.4,`<div style="position:absolute;left:0;right:0;top:20px;height:170px;display:flex;align-items:center;justify-content:center">${MB(g,130,'#fff',1,`transform:translateX(.1775em);filter:drop-shadow(0 0 14px ${GOLD}88)`)}</div><div class="bd" style="position:absolute;left:0;right:0;top:206px;text-align:center;font-size:44px;${V.grad(GOLD)}">${l}</div><div class="lt" style="position:absolute;left:0;right:0;top:268px;text-align:center;font-size:24px;opacity:.75">${s}</div>`,26,`box-shadow:inset 0 0 0 2px ${GOLD}55`);});
  h+=LT(474,660,'Яг л амьд биеийн хэсэг шиг',(t-tam+0.4)/0.4,34);
  h+=TAG(470,736,'Нэг үгийг үзгээ өргөлгүй шахам, дээрээс доош татна',(t-tng)/0.4,30,'#fff');
  h+=V.txt(470,806,'ГАР БИЧМЭЛ НЬ МАШ ХУРДАН',(t-th+0.9)/0.45,{col:GOLD,fs:60});
  return h;
},
c4b2(t,d,si){
  const to=W(si,'о'),toe=W(si,'ө'),tt=W(si,'т'),tya=W(si,'яг'),tu=W(si,'уншигч');
  let h=V.txt(110,170,'БЭРХШЭЭЛ',(t-0.9)/0.45,{col:ROSE,fs:104});
  const eqk=eo(clamp((t-tya)/0.4));
  [['О','У',MED(LO),MED(LU),'үгийн дунд',to],['Ө','Ү',MED(LOE),MED(LUE),'үгийн дунд',toe],['Т','Д',INI(LTT),INI(LD),'үгийн эхэнд',tt]].forEach(([a,b,ga,gb,s,at],i)=>{
    h+=V.card(110+i*580,310,540,400,(t-at+0.2)/0.4,`<div style="position:absolute;left:60px;top:36px;width:160px;height:200px;display:flex;align-items:center;justify-content:center">${MB(ga,150,'#fff',1,'transform:translateX(.1775em)')}</div><div style="position:absolute;right:60px;top:36px;width:160px;height:200px;display:flex;align-items:center;justify-content:center">${MB(gb,150,'#fff',1,'transform:translateX(.1775em)')}</div>
      <div class="bd" style="position:absolute;left:0;right:0;top:92px;text-align:center;font-size:84px;color:${ROSE};opacity:${(.25+.75*eqk).toFixed(3)};transform:scale(${(1+.2*Math.exp(-Math.pow((t-tya-0.3-i*0.15)*6,2))).toFixed(3)})">=</div>
      <div class="bd" style="position:absolute;left:60px;width:160px;top:250px;text-align:center;font-size:64px">${a}</div><div class="bd" style="position:absolute;right:60px;width:160px;top:250px;text-align:center;font-size:64px">${b}</div>
      <div class="lt" style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:26px;opacity:.75">${s}</div>`,30,`box-shadow:inset 0 0 0 2px ${ROSE}55`);});
  h+=TAG(1810,196,'зарим байрлалд яг адилхан',(t-tya)/0.4,34,ROSE,{r:1});
  h+=V.txt(110,738,'УТГААР НЬ ТАНИНА',(t-tu)/0.45,{col:GOLD,fs:92});
  return h;
},
// ───────── 5 Олон аялгуу — нэг бичиг
c5b0(t,d,si){
  const ta=W(si,'агула'),tuu=W(si,'уул'),tul=W(si,'улаган'),tua=W(si,'улаан'),ty=W(si,'яагаад'),tdu=W(si,'дуудлагыг');
  let h=META(110,170,'ОНЦЛОГ 3',(t-0.9)/0.4,26);
  h+=V.txt(110,206,'БИЧНЭ ≠ УНШИНА',(t-1.0)/0.45,{col:'#fff',fs:92});
  const WC=(x,k,word,wr,rd,kr,emo)=>V.card(x,340,820,400,k,`<div style="position:absolute;left:70px;top:36px">${MB(word,118,GOLD,k*0.45,`filter:drop-shadow(0 0 16px ${GOLD}88)`)}</div>
    <div class="meta" style="position:absolute;left:290px;top:52px;font-size:24px">БИЧНЭ</div><div class="bd" style="position:absolute;left:286px;top:86px;font-size:84px;${V.white}">${wr}</div>
    <div class="meta" style="position:absolute;left:290px;top:222px;font-size:24px;color:${GREEN};opacity:${eo(clamp(kr)).toFixed(3)}">УНШИНА</div><div class="bd" style="position:absolute;left:286px;top:256px;font-size:96px;opacity:${eo(clamp(kr)).toFixed(3)};transform:translateY(${((1-eo(clamp(kr)))*20).toFixed(1)}px);${V.grad(GREEN)}">${rd}</div>
    <div style="position:absolute;right:44px;top:130px;font-size:130px;line-height:1;opacity:${eo(clamp(kr)).toFixed(3)}">${emo}</div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}66`);
  h+=WC(110,(t-ta+0.6)/0.45,M.agula,'агула','уул',(t-tuu+0.1)/0.4,'⛰️');
  h+=WC(990,(t-tul+0.4)/0.45,M.ulagan,'улаган','улаан',(t-tua+0.1)/0.4,'🔴');
  h+=TAG(110,772,'Олон зуун жилийн өмнөх монгол хэлний дуудлагыг хадгалсан',(t-tdu+0.8)/0.4,32,GOLD);
  return h;
},
c5b1(t,d,si){
  const tg=W(si,'гэхдээ'),tb=W(si,'бичнэ'),thn=W(si,'хүн',1),tt=W(si,'тиймээс'),tgu=W(si,'гүүр');
  const DL=[['ХАЛХ',[104.5,46.9],W(si,'халх'),0,-24,'middle'],['БУРИАД',[108.2,52.1],W(si,'буриад'),0,-24,'middle'],['ОЙРАД',[89.5,46.6],W(si,'ойрад'),0,-24,'middle'],['ӨВӨР МОНГОЛ',[111.9,41.4],W(si,'өвөр'),0,44,'middle']];
  const DV={type:'merc',box:[[82,37.5],[122,55]],rect:[70,190,1090,660]},C=[101,47.4];
  const kc=clamp((t-tg)/1.2);
  let h=MAPX(DV,{[MN]:{fill:GOLD,op:.26,stroke:GOLD,sw:2}},(P,path)=>DL.map(([n,ll,at,dx,dy,anc])=>LINE(path,[ll,C],kc,GOLD,3.5,'8 7')+DOT(P,ll,(t-at+0.2)/0.4,GOLD,9)+LBL(P,ll,n,dx,dy,28,'#fff',eo(clamp((t-at+0.2)/0.4)),anc,800)).join('')
    +(kc>0.6?PT(P,C,16,GOLD,22,clamp((kc-.6)*3)):''),50,{land:'rgba(255,255,255,.07)'});
  h+=V.txt(1230,176,'ОЛОН АЯЛГУУ',(t-0.9)/0.45,{col:'#fff',fs:76});
  h+=LT(1234,270,'нэг үгийг өөр өөрөөр дуудна',(t-DL[0][2])/0.4,30);
  h+=V.txt(1230,340,'НЭГ БИЧИГ',(t-tg-0.2)/0.45,{col:GOLD,fs:92});
  h+=V.card(1230,460,580,330,(t-tb+0.5)/0.45,`<div style="position:absolute;left:44px;top:26px;display:flex;gap:10px">${MB(M.mongol,92,GOLD,(t-tb+0.3)/1.0,`filter:drop-shadow(0 0 14px ${GOLD}88)`)}${MB(M.bichig,92,'#fff',(t-tb-0.3)/1.0)}</div>
    <div class="lt" style="position:absolute;left:296px;top:44px;font-size:28px;line-height:1.35;opacity:${eo(clamp((t-thn)/0.4)).toFixed(3)}">Хүн бүр<br>өөрийн аялгуугаар<br>уншаад<br><b style="font-weight:800;color:${GOLD}">ойлголцдог</b></div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}88,0 0 50px ${GOLD}22`);
  h+=TAG(1810,808,'Олон аялгууг нэгтгэдэг гүүр — гэж судлаачид тайлбарладаг',(t-tgu+0.9)/0.4,27,GOLD,{r:1});
  return h;
},
// ───────── 6 Чулуунаас хаант улс хүртэл
c6b0(t,d,si){
  const tch=W(si,'чингисийн'),tm=W(si,'мянга'),te=W(si,'есүнхэй'),tg=W(si,'гурван'),tkh=W(si,'харваж'),ts=W(si,'санкт');
  let h=PHOTO('stele',1330,176,400,630,(t-0.9)/0.5,t/d,{mw:520});
  h+=META(110,170,'ХАМГИЙН ЭРТНИЙ МОНГОЛ БИЧЭЭС',(t-1.0)/0.4,26);
  h+=V.txt(110,210,'ЧИНГИСИЙН',(t-tch+0.3)/0.45,{col:'#fff',fs:96})+V.txt(110,314,'ЧУЛУУНЫ БИЧИГ',(t-tch)/0.45,{col:GOLD,fs:96});
  h+=V.stat(110,450,(t-tm)/0.45,{v:'≈1224–1225',unit:'он',col:'#fff',fs:92});
  h+=TAG(110,574,'Есүнхэй харваач',(t-te)/0.4,34,GOLD);
  h+=V.stat(110,654,(t-tg)/0.45,{v:'335',unit:'алд',col:GOLD,fs:150});
  // the shot
  const ks=eio(clamp((t-tkh+0.3)/1.3)),ax=lerp(560,1180,ks);
  h+=SVGF(`<g opacity="${eo(clamp((t-tg-0.2)/0.4)).toFixed(3)}"><line x1="560" y1="760" x2="1200" y2="760" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="10 9"/><path d="M548,700 Q508,760 548,820" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/><line x1="548" y1="700" x2="548" y2="820" stroke="rgba(255,255,255,.6)" stroke-width="2"/>
    <circle cx="1210" cy="760" r="34" fill="none" stroke="#fff" stroke-width="4"/><circle cx="1210" cy="760" r="18" fill="none" stroke="${ROSE}" stroke-width="5"/><circle cx="1210" cy="760" r="6" fill="${ROSE}"/>
    <g transform="translate(${ax.toFixed(1)} ${(760-Math.sin(ks*Math.PI)*46).toFixed(1)}) rotate(${(-(1-2*ks)*10).toFixed(1)})"><line x1="-70" y1="0" x2="0" y2="0" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M0,0 l-16,-8 M0,0 l-16,8" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></g>`);
  h+=TAG(110,832,'Одоо: Эрмитаж музей · Санкт-Петербург',(t-ts+0.6)/0.4,28,'#fff');
  return h;
},
c6b1(t,d,si){
  const tg=W(si,'гүюг'),ti=W(si,'ил'),tv=W(si,'ватикан'),tp=W(si,'парисын');
  let h=FULL('oljeitu',t/d,{op:.2})+SHADE('d');
  h+=V.txt(110,164,'ДЭЛХИЙГЭЭР АЯЛАВ',(t-0.9)/0.45,{col:'#fff',fs:84});
  h+=PHOTO('guyuk_seal',110,290,400,400,(t-tg+0.6)/0.5,t/d,{cap:'Гүюг хааны тамга, 1246 · Ромын папад',mw:480});
  h+=PHOTO('arghun',590,290,680,400,(t-ti+0.3)/0.5,t/d,{reg:ARG,cap:'Аргун хааны захидал, 1289 · Францын хаанд'});
  h+=PHOTO('oljeitu',1350,290,460,400,(t-ti-1.4)/0.5,t/d,{cap:'Өлзийт хааны захидал, 1305 · Францын хаанд',mw:480});
  h+=TAG(110,790,'Ватикан',(t-tv)/0.4,38,GOLD)+TAG(590,790,'Парис',(t-tp)/0.4,38,GOLD);
  h+=LT(830,800,'архивт өнөөдөр хадгалагдаж байна',(t-tp-0.5)/0.4,32);
  return h;
},
c6b2(t,d,si){
  const tm=W(si,'мянга'),tma=W(si,'манжууд'),tch=W(si,'чин'),tm2=W(si,'мянга',1),tz=W(si,'зая'),tt=W(si,'тод');
  let h=FULL('kangxi_letter',t/d,{op:.22})+SHADE('d');
  h+=V.txt(110,164,'ҮР УДАМ',(t-0.9)/0.45,{col:'#fff',fs:84});
  h+=V.card(110,300,300,500,(t-1.0)/0.45,`<div class="meta" style="position:absolute;left:0;right:0;top:26px;text-align:center;font-size:22px;color:${GOLD}">МОНГОЛ БИЧИГ</div><div style="position:absolute;left:44px;top:70px;display:flex;gap:6px">${MB(M.mongol,96,GOLD,(t-1.1)/1.2,`filter:drop-shadow(0 0 14px ${GOLD}88)`)}${MB(M.bichig,96,'#fff',(t-1.5)/1.2)}</div><div class="lt" style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:24px;opacity:.8">XIII зуун</div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}88,0 0 50px ${GOLD}22`);
  h+=SVGF([[tm,360],[tm2,360]].map(([at,y],i)=>{const k=eo(clamp((t-at+0.3)/0.6));return i==0?`<path d="M410,470 C450,470 440,${y} 480,${y}" fill="none" stroke="${GOLD}" stroke-width="4" stroke-dasharray="200" stroke-dashoffset="${(200*(1-k)).toFixed(1)}"/>`:''}).join(''));
  // Manchu branch
  h+=META(490,262,'МАНЖ БИЧИГ',(t-tm)/0.4,26)+V.txt(486,296,'1599',(t-tm-0.1)/0.45,{col:GOLD,fs:120});
  h+=LT(490,432,'монгол үсгээс зохиосон',(t-tma)/0.4,25);
  h+=PHOTO('manchu_alphabet',490,490,250,300,(t-tma-0.4)/0.5,t/d,{pos:'50% 12%',cap:'Манж цагаан толгой, XVIII зуун',mw:330});
  h+=PHOTO('kangxi_letter',870,360,470,333,(t-tma-1.2)/0.5,t/d,{cap:'Чин гүрний төрийн бичиг — хааны зарлиг, 1716'});
  // Clear script branch
  h+=V.card(1400,250,410,420,(t-tm2+0.2)/0.45,`<div class="meta" style="position:absolute;left:34px;top:30px;font-size:26px;color:${CYAN}">ТОД БИЧИГ</div><div class="bd" style="position:absolute;left:30px;top:70px;font-size:120px;line-height:1;${V.grad(CYAN)}">1648</div><div class="bd" style="position:absolute;left:34px;top:216px;font-size:44px;opacity:${eo(clamp((t-tz)/0.4)).toFixed(3)}">Зая бандида</div><div class="lt" style="position:absolute;left:34px;top:284px;font-size:28px;line-height:1.3;opacity:${eo(clamp((t-tz-0.6)/0.4)).toFixed(3)}">ойрадуудад зориулж<br>зохиосон</div>`,30,`box-shadow:inset 0 0 0 2px ${CYAN}88,0 0 50px ${CYAN}22`);
  h+=TAG(1400,700,'Вагиндра · 1905 · буриад',(t-tt-0.2)/0.4,28,'#fff');
  return h;
},
// ───────── 7 Утсан дээр багтахгүй бичиг
c7b0(t,d,si){
  const tk=W(si,'кирилл'),tx=W(si,'харин'),to=W(si,'өнөөг');
  const IV={type:'merc',box:[[88,37],[124,52.5]],rect:[1000,200,820,560]},HOH=[111.7,40.8];
  let h=MAPX(IV,{[MN]:{fill:CYAN,op:.3,stroke:CYAN,sw:2}},(P,path)=>LBL(P,[103.5,46.6],'МОНГОЛ УЛС',0,0,30,'#fff',eo(clamp((t-1)/0.4)),'middle',800)+LBL(P,[103.5,46.6],'кирилл',0,36,26,CYAN,eo(clamp((t-tk)/0.4)),'middle',700)
    +DOT(P,HOH,(t-tx)/0.4,GOLD,10)+LBL(P,HOH,'ӨВӨР МОНГОЛ',0,48,30,GOLD,eo(clamp((t-tx)/0.4)),'middle',800)+LBL(P,HOH,'монгол бичиг',0,82,26,'#FFE98A',eo(clamp((t-to+0.4)/0.4)),'middle',700),50,{land:'rgba(255,255,255,.07)'});
  h+=PHOTO('unen_1920',110,190,330,466,(t-0.9)/0.5,t/d,{cap:'«Монголын үнэн» сонин, 1920-иод он',anc:'start',cx:104,mw:560});
  h+=META(500,200,'XX ЗУУН',(t-1.0)/0.4,26);
  h+=V.txt(496,236,'1941',(t-tk+0.4)/0.45,{col:CYAN,fs:150});
  h+=LT(500,400,'Монгол Улс',(t-tk)/0.4,32)+V.txt(496,446,'КИРИЛЛ',(t-tk)/0.45,{col:'#fff',fs:72});
  h+=LT(500,540,'үсэгт шилжих шийдвэр',(t-tk-0.3)/0.4,28);
  h+=TAG(500,760,'Өвөр Монголд өнөөг хүртэл хэрэглэсээр байна',(t-to)/0.4,28,GOLD);
  return h;
},
c7b1(t,d,si){
  const tk=W(si,'компьютер'),tm=W(si,'монгол'),tu=W(si,'юникод'),tbr=W(si,'бэрхшээл'),tbo=W(si,'босоо'),thl=W(si,'хэлбэрээ'),tad=W(si,'адилхан');
  // phone
  const km=eio(clamp((t-tm)/0.7));
  let h=`<div class="a" style="left:110px;top:170px;width:350px;height:700px;${ap((t-0.9)/0.45)}"><div class="a" style="inset:0;border-radius:48px;background:#0c0d10;box-shadow:inset 0 0 0 3px rgba(255,255,255,.5),0 30px 80px rgba(0,0,0,.6)"></div><div class="a" style="left:16px;top:16px;right:16px;bottom:16px;border-radius:34px;background:linear-gradient(180deg,#1b2130,#10131b);overflow:hidden">
     <div class="a" style="left:120px;top:14px;width:78px;height:20px;border-radius:10px;background:#000"></div>
     <div class="a" style="left:28px;top:70px;width:262px;height:560px;opacity:${(1-km).toFixed(3)}">${BARS(262,560,12,i=>(t-tk+0.3-i*0.22)/0.6,{col:'#fff',op:.6,seed:21,bh:16,min:30,var:70})}</div>
     <div class="a" style="left:22px;top:60px;display:flex;gap:2px;opacity:${km.toFixed(3)}">${[0,1,2].map(i=>MB(M.mb,82,i==0?GOLD:'#fff',(t-tm-0.2-i*0.4)/1.2)).join('')}</div></div></div>`;
  h+=V.txt(520,176,'ДИЖИТАЛ ЭРИН',(t-0.9)/0.45,{col:'#fff',fs:78});
  h+=TAG(520,284,'Дэлгэц — хэвтээ мөрөнд зориулагдсан',(t-tk-0.4)/0.4,28,'#fff');
  h+=V.stat(520,390,(t-tu+1.4)/0.45,{v:'1999',unit:'он',col:GOLD,fs:170,meta:'UNICODE СТАНДАРТ'});
  h+=TAG(520,650,'U+1800 – U+18AF',(t-tu)/0.4,34,GOLD);
  h+=LT(524,744,'бэрхшээл дуусаагүй',(t-tbr)/0.4,34,{col:'#FFC2CA'});
  // right: a laptop screen with horizontal lines, then the three difficulties
  const kc=eio(clamp((t-tbo+0.5)/0.5));
  if(kc<1)h+=`<div class="a" style="left:1240px;top:230px;width:570px;height:420px;opacity:${(1-kc).toFixed(3)};${ap((t-tk+0.2)/0.45)}"><div class="a" style="left:0;top:0;right:0;height:360px;border-radius:20px;background:linear-gradient(180deg,#1b2130,#10131b);box-shadow:inset 0 0 0 3px rgba(255,255,255,.5)"></div><div class="a" style="left:-30px;right:-30px;top:372px;height:16px;border-radius:0 0 16px 16px;background:rgba(255,255,255,.5)"></div>
     <div class="a" style="left:36px;top:36px;width:498px;height:290px">${BARS(498,290,7,i=>(t-tk-0.2-i*0.3)/0.7,{col:'#fff',op:.6,seed:31,bh:16})}</div></div>`;
  const CH=(y,k,n,l,inner)=>V.card(1240,y,570,206,k,`<div class="bd" style="position:absolute;left:26px;top:20px;font-size:40px;color:${ROSE}">${n}</div><div class="bd" style="position:absolute;left:76px;top:24px;font-size:${Math.min(34,300/(l.length*.6)).toFixed(1)}px;white-space:nowrap">${l}</div>${inner}`,26,`box-shadow:inset 0 0 0 2px ${ROSE}55`);
  h+=CH(176,(t-tbo)/0.4,1,'Босоо мөр',`<div style="position:absolute;right:40px;top:14px">${MB(M.bichig,62,'#fff',(t-tbo)/0.8)}</div><div class="bd" style="position:absolute;left:76px;top:92px;font-size:70px;color:${GOLD}">↓</div>`);
  h+=CH(400,(t-thl)/0.4,2,'Хэлбэрээ сольдог үсэг',`<div style="position:absolute;left:76px;right:30px;top:80px;display:flex;gap:56px;align-items:center">${[INI(LA),MED(LA),FIN(LA)].map(g=>MB(g,84,'#fff')).join('')}</div>`);
  h+=CH(624,(t-tad)/0.4,3,'Адилхан ч өөр кодтой',`<div style="position:absolute;left:76px;top:78px;display:flex;gap:26px;align-items:center"><div style="display:flex;align-items:center;gap:8px">${MB(MED(LO),70,'#fff')}<span class="meta" style="font-size:22px;color:${GOLD}">U+1823</span></div><div class="bd" style="font-size:40px;color:${ROSE}">≠</div><div style="display:flex;align-items:center;gap:8px">${MB(MED(LU),70,'#fff')}<span class="meta" style="font-size:22px;color:${GOLD}">U+1824</span></div></div>`);
  return h;
},
c7b2(t,d,si){
  const tm=W(si,'монгол'),th=W(si,'хоёр'),tkh=W(si,'хос'),tm2=W(si,'монгол',2),tyu=W(si,'юнеско'),tya=W(si,'яаралтай');
  let h=V.txt(110,166,'СЭРГЭЛТ',(t-0.9)/0.45,{col:GREEN,fs:110});
  h+=META(114,296,'МОНГОЛ ХЭЛНИЙ ТУХАЙ ХУУЛЬ',(t-tm)/0.4,24);
  h+=V.txt(110,332,'2025.01.01',(t-th)/0.45,{col:'#fff',fs:104});
  h+=LT(114,452,'төрийн байгууллагууд албан хэргээ',(t-th-1.6)/0.4,28);
  h+=V.card(110,510,640,330,(t-tkh+0.8)/0.45,`<div class="meta" style="position:absolute;left:36px;top:26px;font-size:24px;color:${GREEN}">ХОС БИЧГЭЭР</div><div class="bd" style="position:absolute;left:36px;top:100px;font-size:62px;${V.white}">Монгол</div><div class="lt" style="position:absolute;left:40px;top:186px;font-size:28px;opacity:.8">кирилл</div><div class="bd" style="position:absolute;left:346px;top:98px;font-size:64px;color:${GREEN}">+</div>
    <div style="position:absolute;left:440px;top:26px">${MB(M.mongol,96,GOLD,(t-tkh+0.5)/1.1,`filter:drop-shadow(0 0 14px ${GOLD}88)`)}</div><div class="lt" style="position:absolute;left:36px;bottom:24px;font-size:26px;opacity:.85">хөтөлж эхэлсэн</div>`,30,`box-shadow:inset 0 0 0 2px ${GREEN}88,0 0 50px ${GREEN}22`);
  h+=PHOTO('store_sign',1180,190,630,400,(t-1.0)/0.5,t/d,{cap:'Улсын их дэлгүүрийн монгол бичгийн хаяг, Улаанбаатар (2025)'});
  // UNESCO: calligraphy, small photo framed on the hands
  h+=TAG(800,200,'ЮНЕСКО · 2013',(t-tyu+0.3)/0.4,34,GOLD);
  h+=LT(804,288,'Монгол уран бичлэг',(t-tm2)/0.4,27);
  h+=PHOTO('calligrapher',810,350,290,330,(t-tm2-0.3)/0.5,t/d,{reg:[0,0.40,0.78,0.60],cap:'Уран бичээч, 2023',mw:400});
  h+=TAG(1180,690,'Яаралтай хамгаалах соёлын өвийн жагсаалт',(t-tya)/0.4,27,'#fff');
  return h;
},
// ───────── 8 Дүгнэлт
c8b0(t,d,si){
  const ts=W(si,'санамсаргүй'),to=W(si,'ойрх'),te=W(si,'ерэн'),tu=W(si,'үсэг'),tb=W(si,'бичлэг'),tol=W(si,'олон');
  let h=HEAD(t,110,150,[['Дүгнэвэл','lt',54,'',0.5]]);
  h+=V.txt(110,222,'САНАМСАРГҮЙ БИШ',(t-ts+0.3)/0.45,{col:GOLD,fs:92});
  [[1,'ТОРГОНЫ ЗАМ','арамей → согд → уйгур',to],[2,'90° ЭРГҮҮЛСЭН','хэвтээгээс босоо болсон',te],[3,'3 ХЭЛБЭР','эхэнд · дунд · адагт',tu],[4,'ЭРТНИЙ ДУУДЛАГА','бичлэгтээ хадгалсан',tb]].forEach(([n,l,s,at],i)=>h+=NCARD(110+i*362,360,344,260,(t-at)/0.4,n,l,s,i==1?GOLD:'#fff'));
  h+=V.txt(110,660,'ОЛОН АЯЛГУУ — НЭГ ХУУДАС',(t-tol)/0.45,{col:'#fff',fs:74});
  h+=LT(114,760,'монголчуудыг нэг хуудсан дээр уулзуулдаг',(t-tol-0.8)/0.4,32);
  h+=V.card(1570,170,240,700,(t-1.0)/0.45,`<div style="position:absolute;left:46px;top:40px">${MB(M.mb,110,GOLD,(t-1.2)/3.5,`filter:drop-shadow(0 0 18px ${GOLD}88)`)}</div>`,30,`box-shadow:inset 0 0 0 2px ${GOLD}66,0 0 60px ${GOLD}22`);
  return h;
},
c8b1(t,d,si){return V.outro(t,si,{q:'Чи нэрээ монгол бичгээр бичиж чадах уу?',cw:.7,tq:W(si,'чи'),tn:W(si,'сэтгэгдэлд'),c:'Сэтгэгдэлдээ бичээрэй'});},
});
SC.c0b3.sting=true;
SC.c0b0.mood=GOLD;SC.c3b1.mood=GOLD;SC.c3b2.mood=GOLD;SC.c4b0.mood=GOLD;SC.c5b0.mood=GOLD;SC.c7b2.mood=GREEN;SC.c8b0.mood=GOLD;
