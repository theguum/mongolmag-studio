// L023 — Монголчууд яагаад овгоо мартсан бэ? Бараг бүгд «Боржигон» болсон түүх  (16:9, engine/long/long.html — v3 kit)
const GOLD='#FFD21A',VIO='#A77BFF',GREEN='#3BD16F',ORA='#FF8A3D',CYAN='#4FD8FF',PINK='#FF6FAE',COAL='#B9B9C6',PAP='#EEDFC2',INK='#3B2A18',SEP='#D9B57A';
const IMGDIR='../../episodes/L023-ovog/img/';
// photos: PD / CC files, see img/credits.json. f file, w/h px, c credit line (shown under the photo), cap subject
const IMG={
 urga:{f:'urga-jugder-1913.jpg',w:1280,h:671,c:'Зураг: Wikimedia Commons · нийтийн өмч',cap:'Их Хүрээ · Жүгдэрийн зураг, 1913 он',pos:'50% 50%'},
 gandan:{f:'gandan-1913.jpg',w:960,h:692,c:'Зураг: Stéphane Passet, 1913 · Wikimedia Commons · нийтийн өмч',cap:'Хүрээ, 1913 он',pos:'50% 55%'},
 rev1921:{f:'sukhbaatar-choibalsan-1921.jpg',w:1280,h:1200,c:'Зураг: Wikimedia Commons · нийтийн өмч',cap:'Д. Сүхбаатар, В. Хува, Х. Чойбалсан · Хүрээ, 1921 он',pos:'50% 38%'},
 library:{f:'library-2017.jpg',w:960,h:640,c:'Зураг: Wikimedia Commons · Gary Todd · CC0',cap:'Үндэсний номын сан, Улаанбаатар · 2017 оны зураг',pos:'50% 50%'},
};
Object.assign(IMG,window.__IMG_TEST||{});
const _src=im=>IMGDIR+im.f;
const _cr=c=>String(c).split(' · ').map(x=>`<span style="white-space:nowrap">${x}</span>`).join(' · ');
const PCRED=(im,x,y,op,anc='middle',mw=600,cap='')=>`<div class="a" style="left:${x}px;top:${y}px;width:${mw}px;transform:translateX(${anc=='middle'?-50:anc=='end'?-100:0}%);text-align:${anc=='middle'?'center':anc=='end'?'right':'left'};font-size:15px;line-height:1.25;font-weight:500;color:rgba(246,238,222,.74);text-shadow:0 2px 8px rgba(0,0,0,.95);opacity:${clamp(op).toFixed(3)}">${cap?`<div style="font-size:19px;font-weight:700;color:rgba(246,238,222,.95);margin-bottom:3px">${cap}</div>`:''}${_cr(im.c)}</div>`;
// Ken Burns photo in a paper mount (cover-fit): zoom 1 → o.z1, pan o.pos → o.pos1
const _pos=(a,b,u)=>{const A=a.split(' ').map(parseFloat),B=b.split(' ').map(parseFloat);return `${lerp(A[0],B[0],u).toFixed(2)}% ${lerp(A[1],B[1],u).toFixed(2)}%`;};
const KB=(key,x,y,w,h,k,u=0,o={})=>{const im=IMG[key];if(!im)return '';const p0=o.pos||im.pos||'50% 50%',p=o.pos1?_pos(p0,o.pos1,clamp(u)):p0,a=eo(clamp(k))*(o.op??1),cap=o.cap===false?'':o.cap||im.cap||'';
  if(a<=0.001)return '';
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${a.toFixed(3)};transform:translateY(${((1-eo(clamp(k)))*26).toFixed(1)}px) rotate(${o.rot||0}deg)"><div class="a" style="inset:-9px;border-radius:3px;background:#F2EADB;box-shadow:0 30px 80px rgba(0,0,0,.6)"></div><div class="a" style="inset:0;overflow:hidden;background:#111"><img class="a" src="${_src(im)}" style="left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${p};transform:scale(${lerp(o.z0??1,o.z1??1.08,clamp(u)).toFixed(4)});transform-origin:${p};${o.f?`filter:${o.f}`:''}"></div></div>`
   +PCRED(im,o.cx??x+w/2,o.cy??y+h+23,a,o.anc||'middle',o.mw??Math.max(w,520),cap);};
// full-bleed archive photo behind a beat: darkened, masked in from the right; credit top-right under the progress bar
const BGPH=(key,k,u=0,o={})=>{const im=IMG[key];if(!im)return '';const a0=eo(clamp(k)),a=a0*(o.op??.55),p=o.pos||im.pos||'50% 50%',mk=`linear-gradient(90deg,transparent ${o.m0??26}%,#000 ${o.m1??58}%)`;
  if(a<=0.001)return '';
  return `<div class="a" style="inset:0;opacity:${a.toFixed(3)};-webkit-mask-image:${mk};mask-image:${mk}"><img class="a" src="${_src(im)}" style="left:0;top:0;width:1920px;height:1080px;object-fit:cover;object-position:${p};filter:${o.f||'saturate(.8) brightness(.62) contrast(1.06)'};transform:scale(${lerp(1.02,1.09,clamp(u)).toFixed(4)});transform-origin:${p}"></div>`
   +`<div class="a" style="inset:0;background:linear-gradient(180deg,rgba(3,3,3,.6) 0,transparent 24%,transparent 66%,rgba(3,3,3,.8) 100%);opacity:${a0.toFixed(3)}"></div>`
   +PCRED(im,1848,150,a0,'end',820,o.cap===false?'':o.cap||im.cap||'');};
const SVGF=(inner,op=1)=>`<svg class="a" style="left:0;top:0;overflow:visible;opacity:${clamp(op).toFixed(3)}" width="1920" height="1080">${inner}</svg>`;
const ST=(x,y,tx,fs,col,op=1,anc='middle',w=800)=>`<text x="${x}" y="${y}" fill="${col}" opacity="${clamp(op).toFixed(3)}" font-size="${fs}" font-weight="${w}" text-anchor="${anc}" style="paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:5px">${tx}</text>`;
const SRC=(x,y,txt,k,fs=22)=>`<div class="meta a" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${ap(k)}">${txt}</div>`;
const LT=(x,y,txt,k,fs=40,col='')=>`<div class="a lt" style="left:${x}px;top:${y}px;font-size:${fs}px;white-space:nowrap;${col?`color:${col};`:''}opacity:.92;${ap(k)}">${txt}</div>`;
const NODE=(x,y,txt,k,col,fs=36)=>`<div class="a" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)"><div class="lg pg" style="position:relative;font-size:${fs}px;font-weight:700;gap:${fs*.4}px;padding:${fs*.5}px ${fs*.85}px;white-space:nowrap;box-shadow:0 0 40px ${col}66,inset 0 0 0 2px ${col};${ap(k)}">${txt}</div></div>`;
const LINK=(x1,y1,x2,y2,k,col='#fff',w=5,dash='')=>{k=eo(clamp(k));if(k<=0)return '';return `<line x1="${x1}" y1="${y1}" x2="${lerp(x1,x2,k).toFixed(1)}" y2="${lerp(y1,y2,k).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''} opacity="${clamp(k*4).toFixed(3)}"/>`};
const ARR=(x1,y1,x2,y2,k,col='#fff',w=6)=>{k=eo(clamp(k));if(k<=0)return '';const x=lerp(x1,x2,k),y=lerp(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),s=20;
  return `<g opacity="${clamp(k*4).toFixed(3)}"><line x1="${x1}" y1="${y1}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x},${y} L${x-s*Math.cos(a-.5)},${y-s*Math.sin(a-.5)} M${x},${y} L${x-s*Math.cos(a+.5)},${y-s*Math.sin(a+.5)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/></g>`};
const ICARD=(x,y,w,h,k,e,l,s,col,es=130)=>V.card(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:${h*.1}px;text-align:center;font-size:${es}px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:0;right:0;top:${h*.1+es+22}px;text-align:center;font-size:${Math.min(46,(w-40)/(l.length*.72)).toFixed(1)}px;white-space:nowrap;${V.grad(col)}">${l}</div>${s?`<div class="lt" style="position:absolute;left:0;right:0;top:${h*.1+es+86}px;text-align:center;font-size:28px;white-space:nowrap;opacity:.85">${s}</div>`:''}`);
// person bust (svg fragment), centre-bottom at (x,y), height s
const FIG=(x,y,s,col,op=1,glow=0)=>{const w=s*.84;return `<g transform="translate(${(x-w/2).toFixed(1)} ${(y-s).toFixed(1)}) scale(${(s/240).toFixed(4)})" opacity="${clamp(op).toFixed(3)}" ${glow?`style="filter:drop-shadow(0 0 ${glow}px ${col})"`:''}><ellipse cx="100" cy="78" rx="46" ry="54" fill="${col}"/><path d="M12,240 C16,176 52,148 100,144 C148,148 184,176 188,240 Z" fill="${col}"/></g>`};
// small tag (svg) above a figure
const TAGS=(x,y,tx,k,col=GOLD,fs=24)=>{const a=eo(clamp(k));if(a<=0)return '';const w=tx.length*fs*.62+26;return `<g opacity="${a.toFixed(3)}" transform="translate(${x} ${(y+(1-a)*14).toFixed(1)})"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.5}" rx="${fs*.75}" fill="rgba(10,10,12,.86)" stroke="${col}" stroke-width="2"/><text x="0" y="${fs*.12}" fill="${col}" font-size="${fs}" font-weight="800" text-anchor="middle">${tx}</text></g>`};
// drawn ID-style card (generic, not a real document): rows [[label,value,k,hl]]
const IDCARD=(x,y,w,k,rows,o={})=>{const h=w*.63,rh=h*.2;
  return V.card(x,y,w,h,k,`<div class="a" style="left:0;right:0;top:0;height:${h*.17}px;border-radius:34px 34px 0 0;background:linear-gradient(90deg,rgba(47,140,255,.5),rgba(47,140,255,.12))"></div>
   <div class="a meta" style="left:${w*.05}px;top:${h*.05}px;font-size:${w*.03}px;color:#fff;letter-spacing:.2em">ИРГЭНИЙ ҮНЭМЛЭХ · ЗАГВАР</div>
   <div class="a" style="left:${w*.05}px;top:${h*.27}px;width:${w*.26}px;height:${h*.6}px;border-radius:14px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25);overflow:hidden"><svg width="${w*.26}" height="${h*.6}" viewBox="0 0 200 290"><ellipse cx="100" cy="112" rx="46" ry="54" fill="rgba(255,255,255,.4)"/><path d="M12,290 C16,216 52,184 100,180 C148,184 184,216 188,290 Z" fill="rgba(255,255,255,.4)"/></svg></div>
   ${rows.map(([lab,val,rk,hl],i)=>{const a=eo(clamp(rk)),g=clamp(hl||0);return `<div class="a" style="left:${w*.36}px;top:${h*.25+i*rh*1.12}px;width:${w*.59}px;height:${rh}px;border-radius:14px;opacity:${(.3+.7*a).toFixed(3)};background:rgba(255,210,26,${(.16*g).toFixed(3)});box-shadow:inset 0 0 0 ${(3*g).toFixed(1)}px ${GOLD}"><div class="meta" style="position:absolute;left:${w*.02}px;top:${rh*.1}px;font-size:${w*.026}px;white-space:nowrap">${lab}</div><div class="bd" style="position:absolute;left:${w*.02}px;top:${rh*.4}px;font-size:${w*.052}px;line-height:1;white-space:nowrap;${g>.5?V.grad(GOLD):V.white}">${val}</div></div>`}).join('')}`)};
// paper sheet
const PAPER=(x,y,w,h,k,inner,rot=0)=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${ap(k)}"><div class="a" style="inset:0;transform:rotate(${rot}deg)"><div class="a" style="inset:0;border-radius:6px;background:linear-gradient(165deg,#F3E8D0,#E0CDA8);box-shadow:0 30px 80px rgba(0,0,0,.6)"></div>${inner}</div></div>`;
const PROW=(x,y,lab,val,op=1,strike=0,col=INK)=>`<div class="a" style="left:${x}px;top:${y}px;opacity:${clamp(op).toFixed(3)};white-space:nowrap"><span style="font-size:30px;font-weight:600;color:rgba(59,42,24,.6);letter-spacing:.08em">${lab}</span> &nbsp;<span style="position:relative;font-size:80px;line-height:1;font-weight:800;color:${col}">${val}<i style="position:absolute;left:-6px;top:54%;height:6px;width:${(clamp(strike)*108).toFixed(1)}%;background:#C22;border-radius:3px"></i></span></div>`;
// timeline: horizontal bar x..x+w at y, fill fraction f, ticks [[frac,label,k,col]]
const TLINE=(x,y,w,f,ticks,k=1)=>{const a=eo(clamp(k));if(a<=0)return '';let s=`<line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="rgba(255,255,255,.22)" stroke-width="8" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${(x+w*clamp(f)).toFixed(1)}" y2="${y}" stroke="${GOLD}" stroke-width="8" stroke-linecap="round" style="filter:drop-shadow(0 0 12px ${GOLD})"/>`;
  ticks.forEach(([fr,lab,tk,col])=>{const b=eo(clamp(tk));s+=`<circle cx="${x+w*fr}" cy="${y}" r="${(16*b).toFixed(1)}" fill="${col||'#fff'}" style="filter:drop-shadow(0 0 14px ${col||'#fff'})"/>`+ST(x+w*fr,y-40,lab,54,col||'#fff',b)});
  return SVGF(s,a)};
// grid of figures: n cols × m rows, colour by index
const CROWD=(x,y,cols,rows,s,gx,gy,colF,t,k0,stag=0.02)=>{let g='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,a=eo(clamp((t-k0-i*stag)/0.3));if(a<=0)continue;g+=FIG(x+c*gx,y+r*gy,s,colF(i),a)}return SVGF(g)};
const DIM='rgba(255,255,255,.26)';
// drawn name card (neutral silhouette, no portrait)
const HERO=(x,y,w,h,k,name,sub)=>V.card(x,y,w,h,k,`<div class="a" style="inset:0;border-radius:34px;background:radial-gradient(60% 50% at 50% 40%,rgba(255,210,26,.24),transparent)"></div><svg class="a" style="left:0;top:0;overflow:visible" width="${w}" height="${h}">${FIG(w/2,h*.66,h*.5,GOLD,1,18)}</svg><div class="a bd" style="left:0;right:0;top:${h*.7}px;text-align:center;font-size:${(w*.1).toFixed(1)}px;line-height:1.1;white-space:nowrap;${V.grad(GOLD)}">${name}</div><div class="a lt" style="left:0;right:0;top:${h*.85}px;text-align:center;font-size:${(w*.062).toFixed(1)}px;white-space:nowrap;opacity:.85">${sub}</div>`);

Object.assign(SC,{
// 0 Hook
c0b0(t,d,si){
  const t3=W(si,'гурван'),tn=W(si,'чиний'),ta=W(si,'аав'),to=W(si,'ургийн');
  let h=HEAD(t,110,150,[['Иргэний үнэмлэх дээр','lt',54,'',-0.6]]);
  h+=V.txt(110,240,'3 НЭР',(t-t3)/0.45,{col:GOLD,fs:200});
  h+=V.chip(114,500,'Нэр',(t-tn)/0.4,BLU,44)+V.chip(114,610,'Эцэг / эхийн нэр',(t-ta)/0.4,CYAN,44)+V.chip(114,720,'Ургийн овог',(t-to)/0.4,GOLD,44);
  h+=IDCARD(900,215,900,(t+0.1)/0.6,[['УРГИЙН ОВОГ','?',(t-to)/0.4,(t-to)/0.4],['ЭЦЭГ / ЭХИЙН НЭР','Дорж',(t-ta)/0.4,(t-ta)/0.3*(t<to?1:0)],['НЭР','Бат',(t-tn)/0.4,(t-tn)/0.3*(t<ta?1:0)]]);
  return h;
},
c0b1(t,d,si){
  const ta=W(si,'асуугаад'),ti=W(si,'ижил'),tb=W(si,'боржигон'),tc=W(si,'чингис');
  let h=HEAD(t,110,150,[['Найзуудаасаа асуугаад үз','lt',54,'',-0.6]]);
  const cols=6,rows=2,gx=180,gy=250,x0=200,y0=470;let g='';
  for(let i=0;i<cols*rows;i++){const c=i%cols,r=(i/cols)|0,x=x0+c*gx,y=y0+r*gy,on=(t-ti-i*0.13)/0.3,isB=i!=3&&i!=10;
    g+=FIG(x,y,150,on>0&&isB?GOLD:'rgba(255,255,255,.5)',eo(clamp((t+0.2-i*0.04)/0.4)),on>0&&isB?14:0);
    g+=TAGS(x,y-172,isB?'Боржигон':(i==3?'Бэсүд':'Олхонуд'),on,isB?GOLD:'#fff',24);}
  h+=SVGF(g);
  h+=V.txt(110,760,'БОРЖИГОН',(t-tb)/0.45,{col:GOLD,fs:110});
  h+=HERO(1340,250,440,490,(t-tc+0.2)/0.5,'Чингис хаан','XIII зуун');
  h+=V.chip(1340,790,'Чингис хааны овог',(t-tc)/0.4,GOLD,40);
  return h;
},
c0b2(t,d,si){
  const tu=W(si,'үгүй'),tm=W(si,'монголчууд'),td=W(si,'далан'),tf=W(si,'мартсан'),ts=W(si,'сонгох');
  let h=HEAD(t,110,150,[['Бид бүгд Чингис хааны удам уу?','bd',76,'',-0.4]]);
  h+=V.txt(110,270,'ҮГҮЙ',(t-tu)/0.4,{col:RED,fs:230});
  const f=clamp((t-td+0.4)/2.2);
  h+=TLINE(1000,520,700,f,[[0,'1925',1,'#fff'],[1,'1990-ээд',(t-td-1.6)/0.4,GOLD]],(t-tm)/0.5);
  h+=`<div class="a" style="left:1000px;width:700px;top:560px;text-align:center;${ap((t-td)/0.4)}"><span class="bd" style="font-size:92px;${V.grad(GOLD)}">≈70 жил</span></div>`;
  h+=`<div class="a lt" style="left:1000px;width:700px;top:690px;text-align:center;font-size:40px;opacity:.92;${ap((t-td-0.3)/0.4)}">овгоо албан ёсоор хэрэглээгүй</div>`;
  h+=V.chip(114,560,'Олонх нь бүр мартсан',(t-tf)/0.4,ORA,44);
  h+=V.chip(114,680,'Дараа нь овгоо өөрсдөө сонгосон',(t-ts)/0.4,GREEN,44);
  return h;
},
c0b3(t,d,si){
  const ty=W(si,'яагаад'),tw=W(si,'яаж'),tt=W(si,'одоо'),tl=W(si,'лайк'),ts=W(si,'субскрайб');
  let h=HEAD(t,110,150,[['Өнөөдөр','lt',54,'',-0.6]]);
  h+=[['⏳','Яагаад мартсан?',BLU,ty],['↩️','Яаж буцсан?',GREEN,tw],['🧬','Юунд хэрэгтэй?',GOLD,tt]].map(([e,l,col,at],i)=>ICARD(110+i*580,250,540,300,(t-at)/0.4,e,l,'',col,140)).join('');
  h+=V.likesub(t,tl,ts,110,700,46);
  return h;
},
c0b4(t,d){return STING(t,d);},
// 1 What a clan is
c1b0(t,d,si){
  const tn=W(si,'нэг'),te=W(si,'эцгээс'),th=W(si,'хэдэн');
  let h=V.txt(110,170,'ОВОГ',(t+0.2)/0.45,{col:GOLD,fs:210});
  h+=LT(114,420,'= нэг өвөг эцгийн үр удам',(t-tn)/0.4,48);
  h+=V.chip(114,560,'Эцгээс хүүхдэд дамжина',(t-te)/0.4,CYAN,42)+V.chip(114,680,'Хэдэн зуун жил хадгалагдана',(t-th)/0.4,GREEN,42);
  // family tree growing downwards: 1 → 2 → 4 → 8
  const X0=1330,Y=[250,430,610,790];let g='';
  const lvl=[[X0],[X0-230,X0+230],[X0-345,X0-115,X0+115,X0+345],[...Array(8)].map((_,i)=>X0-402+i*115)];
  for(let L=1;L<4;L++)lvl[L].forEach((x,i)=>{g+=LINK(lvl[L-1][i>>1],Y[L-1]-40,x,Y[L]-[150,120,92][L-1],(t-tn-(L-1)*0.9-i*0.05)/0.6,'rgba(255,210,26,.7)',4)});
  for(let L=0;L<4;L++)lvl[L].forEach((x,i)=>{g+=FIG(x,Y[L],[170,140,112,86][L],L==0?GOLD:'rgba(255,225,120,'+(.95-L*.14)+')',eo(clamp((t-tn+0.5-L*0.9-i*0.05)/0.4)),L==0?18:0)});
  h+=SVGF(g)+SRC(1330-60,820,'ОВОГ',(t-tn-2.6)/0.4,26);
  return h;
},
c1b1(t,d,si){
  const tm=W(si,'монголын'),names=[['Боржигин',W(si,'боржигин'),GOLD],['Хонгирад',W(si,'хонгирад'),CYAN],['Олхонуд',W(si,'олхонуд'),GREEN],['Жалайр',W(si,'жалайр'),ORA],['Тайчууд',W(si,'тайчууд'),PINK],['Бэсүд',W(si,'бэсүд'),VIO]];
  const tl=W(si,'гээд'),more=['Барулас','Урианхан','Мангуд','Хатагин','Салжиуд','Баарин'];
  let h=HEAD(t,110,150,[['XIII зуун','lt',54,'',-0.6]]);
  // drawn book
  h+=`<div class="a" style="left:110px;top:250px;width:520px;height:600px;${ap((t-tm+0.3)/0.5)}"><div class="a" style="inset:0;border-radius:8px 22px 22px 8px;background:linear-gradient(90deg,#2a1206 0 7%,#5B2A12 9%,#3d1b0b);box-shadow:0 34px 80px rgba(0,0,0,.65),inset 0 0 0 2px ${SEP}66"></div><div class="a" style="left:60px;right:36px;top:40px;bottom:40px;box-shadow:inset 0 0 0 2px ${SEP}88;border-radius:6px"></div><div class="a bd" style="left:60px;right:36px;top:170px;text-align:center;font-size:58px;line-height:1.12;${V.grad(SEP)}">МОНГОЛЫН<br>НУУЦ<br>ТОВЧОО</div><div class="a meta" style="left:60px;right:36px;top:450px;text-align:center;font-size:24px;color:${SEP}">XIII ЗУУН</div></div>`;
  const P=[[740,290],[1110,250],[1470,300],[740,450],[1110,420],[1470,460]];
  names.forEach(([n,at,col],i)=>{h+=V.chip(P[i][0],P[i][1],n,(t-at)/0.35,col,46)});
  const Q=[[740,640],[1010,630],[1300,650],[1560,640],[870,750],[1210,760]];
  h+=`<div class="a" style="inset:0;opacity:${lerp(.38,1,eo(clamp((t-tl+0.3)/0.5))).toFixed(3)}">`+more.map((n,i)=>V.chip(Q[i][0],Q[i][1],n,(t-0.9-i*0.2)/0.4,'rgba(255,255,255,.6)',34)).join('')+`</div>`;
  h+=SRC(760,180,'ОЛОН АРВАН ОВГИЙН НЭР',(t-W(si,'олон'))/0.4,26);
  return h;
},
c1b2(t,d,si){
  const tt=W(si,'тэмүжин'),tb=W(si,'бөртэ'),tx=W(si,'хонгирад'),to=W(si,'өэлүн'),ty=W(si,'олхонуд'),th=W(si,'хатуу');
  let h=HEAD(t,110,150,[['Овог = хүний таних тэмдэг','lt',54,'',-0.6]]);
  h+=HERO(110,270,500,530,(t+0.1)/0.5,'Тэмүжин','Чингис хаан · XIII зуун');
  const A=[985,420],B=[1590,420],C=[1285,690];
  h+=SVGF(LINK(A[0]+225,A[1],B[0]-235,B[1],(t-to)/0.6,'rgba(255,255,255,.7)',4,'10 10')+LINK(A[0]+40,A[1]+70,C[0]-60,C[1]-70,(t-tb)/0.6,'rgba(255,255,255,.7)',4,'10 10'));
  h+=NODE(A[0],A[1],`<span style="opacity:.8;font-weight:500">Тэмүжин</span> · <b style="color:${GOLD}">БОРЖИГИН</b>`,(t-tt)/0.4,GOLD,35);
  h+=NODE(C[0],C[1],`<span style="opacity:.8;font-weight:500">эхнэр Бөртэ</span>${t>tx-0.1?` · <b style="color:${CYAN}">ХОНГИРАД</b>`:''}`,(t-tb)/0.4,CYAN,35);
  h+=NODE(B[0],B[1],`<span style="opacity:.8;font-weight:500">ээж Өэлүн</span>${t>ty-0.1?` · <b style="color:${GREEN}">ОЛХОНУД</b>`:''}`,(t-to)/0.4,GREEN,35);
  h+=V.chip(1000,790,'Тохиолдол биш — хатуу дүрэм',(t-th+0.6)/0.4,RED,44);
  return h;
},
// 2 One clan — one family
c2b0(t,d,si){
  const tg=W(si,'гэрлэдэггүй'),tb=W(si,'бэрийг'),to=W(si,'өөр'),ta=W(si,'ах');
  let h=HEAD(t,110,150,[['Дүрэм','lt',54,'',-0.6]]);
  const pair=(x,y,c1,c2,n1,n2,k,ok,km)=>{const a=eo(clamp(k));let s=SVGF(FIG(x+150,y+330,230,c1,a)+FIG(x+500,y+330,230,c2,a)+TAGS(x+150,y+60,n1,k,c1,30)+TAGS(x+500,y+60,n2,k,c2,30));
    return V.card(x,y,650,470,k,'')+s+`<div class="a bd" style="left:${x+265}px;top:${y+130}px;width:120px;text-align:center;font-size:120px;line-height:1;color:${ok?GREEN:RED};text-shadow:0 0 30px ${ok?GREEN:RED};${ap(km)}">${ok?'✓':'✕'}</div><div class="a lt" style="left:${x}px;width:650px;top:${y+372}px;text-align:center;font-size:40px;${ap(km)}">${ok?'Өөр овог — гэрлэж болно':'Нэг овог — гэрлэхгүй'}</div>`};
  h+=pair(110,250,GOLD,GOLD,'Боржигин','Боржигин',(t-0.6)/0.5,0,(t-tg+0.3)/0.4);
  h+=pair(830,250,GOLD,CYAN,'Боржигин','Хонгирад',(t-tb)/0.5,1,(t-to)/0.4);
  h+=V.chip(1520,420,'Нэг овог',(t-ta+0.8)/0.4,GOLD,40)+V.chip(1520,530,'= ах дүү',(t-ta)/0.4,GOLD,40);
  return h;
},
c2b1(t,d,si){
  const to=W(si,'ойрын'),tn=W(si,'нуугдмал'),ti=W(si,'илрэх'),ta=W(si,'ажиглаж');
  let h=HEAD(t,110,150,[['Шинжлэх ухааны тайлбар','lt',54,'',-0.6]]);
  // DNA helix (left)
  let g='';const hx=330,hy0=250,hh=600,N=26;
  for(let i=0;i<=N;i++){const u=i/N,y=hy0+u*hh,ph=u*Math.PI*3+t*0.8,x1=hx+110*Math.sin(ph),x2=hx-110*Math.sin(ph),z=Math.cos(ph),a=eo(clamp((t+0.3-u*0.8)/0.4));
    g+=`<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,${(.18*a).toFixed(3)})" stroke-width="4"/><circle cx="${x1.toFixed(1)}" cy="${y.toFixed(1)}" r="${(9+4*z).toFixed(1)}" fill="${CYAN}" opacity="${(a*(.55+.4*z)).toFixed(3)}"/><circle cx="${x2.toFixed(1)}" cy="${y.toFixed(1)}" r="${(9-4*z).toFixed(1)}" fill="${PINK}" opacity="${(a*(.55-.4*z)).toFixed(3)}"/>`;}
  h+=SVGF(g);
  // pedigree: two related carriers → child
  const half=(x,y,r,k,full)=>{const a=eo(clamp(k));return `<g opacity="${a.toFixed(3)}"><circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="4"/>${full?`<circle cx="${x}" cy="${y}" r="${r-8}" fill="${RED}" style="filter:drop-shadow(0 0 18px ${RED})"/>`:`<path d="M${x},${y-r+8} A${r-8},${r-8} 0 0 0 ${x},${y+r-8} Z" fill="${RED}"/>`}</g>`};
  const kc=(t-ti)/0.5;
  h+=SVGF(half(720,400,70,(t-to)/0.4)+half(1020,400,70,(t-to-0.3)/0.4)+LINK(790,400,950,400,(t-to-0.4)/0.4,'#fff',5)+LINK(870,400,870,540,(t-ti+0.5)/0.5,'#fff',5)+half(870,620,80,kc,1)
    +ST(720,300,'ойрын төрөл',32,'#fff',eo(clamp((t-to)/0.4)))+ST(1020,300,'ойрын төрөл',32,'#fff',eo(clamp((t-to-0.3)/0.4)))+ST(870,748,'хүүхэд',34,'#fff',eo(clamp(kc))));
  h+=V.chip(1200,360,'Нуугдмал ген — хоёуланд нь',(t-tn)/0.4,RED,36);
  h+=V.chip(1200,580,'Илрэх эрсдэл нэмэгдэнэ',(t-ti)/0.4,ORA,40);
  h+=V.chip(620,790,'Өвөг дээдэс үр дагаврыг нь ажиглаж мэдсэн',(t-ta)/0.4,GREEN,38);
  return h;
},
c2b2(t,d,si){
  const tq=W(si,'овгийг'),ti=W(si,'ижил'),to=W(si,'өөр');
  let h=BGPH('gandan',(t+0.1)/0.8,t/11,{op:.5,m0:30,m1:70});
  h+=HEAD(t,110,150,[['Уудам тал · алслагдсан айлууд','lt',54,'',-0.6]]);
  h+=V.txt(110,250,'«Овог чинь?»',(t-tq+0.3)/0.45,{col:GOLD,fs:120});
  h+=V.card(110,470,640,300,(t-ti)/0.4,`<div class="meta" style="position:absolute;left:40px;top:34px;font-size:26px">ИЖИЛ ОВОГ</div><div class="bd" style="position:absolute;left:40px;top:90px;font-size:120px;line-height:1;${V.grad(ORA)}">ТӨРӨЛ</div><div class="lt" style="position:absolute;left:40px;top:226px;font-size:32px">гэрлэж болохгүй</div>`);
  h+=V.card(790,470,640,300,(t-to)/0.4,`<div class="meta" style="position:absolute;left:40px;top:34px;font-size:26px">ӨӨР ОВОГ</div><div class="bd" style="position:absolute;left:40px;top:90px;font-size:104px;line-height:1.1;${V.grad(GREEN)}">ХУД УРАГ</div><div class="lt" style="position:absolute;left:40px;top:226px;font-size:32px">болж болно</div>`);
  return h;
},
c2b3(t,d,si){
  const tu=W(si,'ургийн'),t7=W(si,'долоо'),t9=W(si,'есөн');
  let h=V.txt(110,170,'УРГИЙН БИЧИГ',(t-tu+0.4)/0.45,{col:GOLD,fs:120});
  const lab=['Би','Эцэг','Өвөг','Элэнц','Хуланц','','','',''];let g='';
  for(let i=0;i<9;i++){const x=200+i*190,y=560,a=eo(clamp((t-tu-i*0.22)/0.35)),hl=(i<7&&t>t7)||(t>t9),col=hl?GOLD:'rgba(255,255,255,.55)';
    if(i)g+=LINK(x-190+52,y,x-52,y,(t-tu-i*0.22+0.1)/0.3,'rgba(255,255,255,.45)',5);
    g+=`<g opacity="${a.toFixed(3)}"><circle cx="${x}" cy="${y}" r="52" fill="rgba(255,255,255,.07)" stroke="${col}" stroke-width="5" ${hl?`style="filter:drop-shadow(0 0 14px ${GOLD})"`:''}/><text x="${x}" y="${y+17}" fill="${col}" font-size="48" font-weight="800" text-anchor="middle">${i+1}</text></g>`+ST(x,y+110,lab[i],32,'#fff',a,'middle',600);}
  h+=SVGF(g);
  h+=V.chip(1180,740,'7 үе',(t-t7)/0.35,GOLD,54)+V.chip(1450,740,'9 үе',(t-t9)/0.35,GOLD,54);
  h+=LT(114,380,'үе бүрийг нэрээр нь тэмдэглэнэ',(t-tu-0.5)/0.4,42);
  h+=SRC(114,760,'ЗАРИМ НУТАГТ · «ГЭДЭГ»',(t-t7)/0.4,24);
  return h;
},
// 3 The clan name disappears
c3b0(t,d,si){
  const tm=W(si,'манжийн'),th=W(si,'хошууных'),tt=W(si,'тайж'),ta=W(si,'ард'),t2=W(si,'тайж',1);
  let h=BGPH('urga',(t+0.1)/0.8,t/13,{op:.6});
  h+=HEAD(t,110,150,[['Манжийн үе','lt',54,'',-0.6]]);
  h+=V.txt(110,236,'Овгоор биш',(t-tm-1.2)/0.45,{fs:110});
  h+=V.chip(114,440,'Аль хошууных вэ?',(t-th)/0.4,CYAN,46)+V.chip(114,560,'Тайж уу?',(t-tt)/0.4,GOLD,46)+V.chip(420,560,'Ард уу?',(t-ta)/0.4,COAL,46);
  h+=V.card(110,690,880,150,(t-t2)/0.4,`<div class="lt" style="position:absolute;left:36px;top:26px;font-size:34px">Тайж нар</div><div class="bd" style="position:absolute;left:36px;top:74px;font-size:42px;line-height:1;white-space:nowrap;${V.grad(GOLD)}">= Боржигин овгийн язгууртан</div>`);
  return h;
},
c3b1(t,d,si){
  const t1=W(si,'1921')||0.1,t5=W(si,'таван'),to=W(si,'овгийн');
  let h=KB('rev1921',1130,215,640,600,(t+0.1)/0.6,t/9,{z1:1.07});
  h+=V.stat(110,200,(t-t1+0.2)/0.45,{meta:'АРДЫН ХУВЬСГАЛ',v:'1921',unit:'он',col:BLU,fs:130});
  h+=V.txt(110,440,'1925',(t-t5+0.5)/0.45,{col:GOLD,fs:250});
  h+=V.chip(114,740,'Овгийн нэрийг хэрэглэхээ больсон гэдэг',(t-to)/0.4,RED,36);
  return h;
},
c3b2(t,d,si){
  const t1=W(si,'нэгдүгээрт'),t2=W(si,'хоёрдугаарт');
  let h=HEAD(t,110,150,[['Яагаад?','bd',90,'',-0.4]])+SRC(114,262,'СУДЛААЧДЫН ТАЙЛБАР · ХОЁР ШАЛТГААН',(t-1.2)/0.4,26);
  const badge=(n,col)=>`<div class="bd" style="position:absolute;left:30px;top:26px;width:80px;height:80px;border-radius:50%;background:${col};color:#111;font-size:48px;line-height:80px;text-align:center">${n}</div>`;
  const dimw=(k,inner)=>`<div class="a" style="inset:0;opacity:${lerp(.3,1,eo(clamp(k))).toFixed(3)}">${inner}</div>`;
  h+=dimw((t-t1)/0.4,V.card(110,330,820,480,(t-1.0)/0.4,badge(1,GOLD)+`<div style="position:absolute;left:0;right:0;top:60px;text-align:center;font-size:150px;line-height:1">⚖️</div><div class="bd" style="position:absolute;left:0;right:0;top:250px;text-align:center;font-size:54px;${V.grad(GOLD)}">Удмын ялгааг арилгах</div><div class="lt" style="position:absolute;left:0;right:0;top:340px;text-align:center;font-size:36px">язгууртан · ард гэж ялгахгүй</div>`));
  h+=dimw((t-t2)/0.4,V.card(990,330,820,480,(t-1.3)/0.4,badge(2,CYAN)+`<div style="position:absolute;left:0;right:0;top:60px;text-align:center;font-size:150px;line-height:1">🗂️</div><div class="bd" style="position:absolute;left:0;right:0;top:250px;text-align:center;font-size:54px;${V.grad(CYAN)}">Бүртгэлийг хялбарчлах</div><div class="lt" style="position:absolute;left:0;right:0;top:340px;text-align:center;font-size:36px">хүн амын бүртгэл · татвар</div>`));
  return h;
},
c3b3(t,d,si){
  const to=W(si,'овгийн'),te=W(si,'эцгийн');
  let h=HEAD(t,110,150,[['Бичиг баримтад','lt',54,'',-0.6]]);
  h+=PAPER(560,250,800,560,(t+0.1)/0.5,`<div class="a" style="left:60px;top:44px;font-size:28px;font-weight:700;letter-spacing:.2em;color:rgba(59,42,24,.55)">БҮРТГЭЛ</div><div class="a" style="left:60px;right:60px;top:96px;height:3px;background:rgba(59,42,24,.3)"></div>`
    +PROW(60,140,'ОВОГ','Боржигин',1-0.55*clamp((t-to-0.2)/0.5),(t-to)/0.5)+PROW(60,280,'ЭЦГИЙН НЭР','Дорж',eo(clamp((t-te)/0.4)),0,'#1d4fa0')+PROW(60,420,'НЭР','Бат',1),-2);
  return h;
},
// 4 Father's name is not a family name
c4b0(t,d,si){
  const tj=W(si,'доржийн'),tb=W(si,'бат',1),tt=W(si,'товчлохдоо'),tu=W(si,'үсгийг');
  let h=HEAD(t,110,150,[['Өнөөдрийн монгол нэр','lt',54,'',-0.6]]);
  const td=W(si,'дорж'),tb0=W(si,'бат'),fi=eo(clamp((t-0.3)/0.4))*(1-eo(clamp((t-tj+0.5)/0.3)));
  h+=SVGF(FIG(740,700,330,t>td-0.1?CYAN:DIM,1,t>td-0.1?16:0)+FIG(1180,700,260,t>tb0-0.1?'#fff':DIM,1)+TAGS(740,340,'аав · Дорж',(t-td)/0.3,CYAN,36)+TAGS(1180,410,'хүү · Бат',(t-tb0)/0.3,'#fff',36)+ARR(890,570,1070,570,(t-tb0+0.5)/0.4,'#fff',6),fi);
  const o1=eo(clamp((t-tj-0.5)/0.4)).toFixed(3),o2=eo(clamp((t-tb)/0.4)).toFixed(3);
  const col=(w,c,lab,o,fs)=>`<div style="text-align:center"><div class="bd" style="font-size:${fs}px;line-height:1.1;white-space:nowrap;${c==CYAN?V.grad(CYAN):V.white}">${w}</div>${lab?`<div style="height:24px;margin:8px 10px 0;border:5px solid ${c};border-top:0;opacity:${o}"></div><div style="font-size:44px;font-weight:800;color:${c};margin-top:12px;opacity:${o}">${lab}</div>`:''}</div>`;
  h+=`<div class="a" style="left:0;width:1920px;top:250px;display:flex;justify-content:center;align-items:flex-start;gap:70px;${ap((t-tj+0.2)/0.45)}">${col('Доржийн',CYAN,'эцгийн нэр',o1,190)}${col('Бат','#fff','өөрийн нэр',o2,190)}</div>`;
  h+=`<div class="a" style="left:0;width:1920px;top:650px;display:flex;justify-content:center;align-items:center;gap:44px;${ap((t-tt)/0.45)}"><span class="lt" style="font-size:60px;opacity:.8;white-space:nowrap">товчоор →</span>${col('Д.',CYAN,'',1,150)}${col('Бат','#fff','',1,150)}</div>`;
  return h;
},
c4b1(t,d,si){
  const tw=W(si,'барууны',1),tm=W(si,'манайд'),tg=W(si,'гурвуулаа'),te=W(si,'эхнэр');
  let h=HEAD(t,110,150,[['Энэ бол барууны утгаар овог биш','lt',54,'',-0.6]]);
  const col3=(x,title,tc,names,cols,k0,hl)=>{let s=V.card(x,250,800,510,(t-(x<500?0.2:0.5))/0.4,`<div class="meta" style="position:absolute;left:40px;top:30px;font-size:28px;color:${tc}">${title}</div>`
     +names.map((n,i)=>`<div style="position:absolute;left:${40+i*240}px;top:100px;width:240px;text-align:center;${ap((t-k0-0.1-i*0.6)/0.4)}"><svg width="130" height="156" viewBox="0 0 200 240"><ellipse cx="100" cy="78" rx="46" ry="54" fill="${cols[i]}"/><path d="M12,240 C16,176 52,148 100,144 C148,148 184,176 188,240 Z" fill="${cols[i]}"/></svg><div class="meta" style="font-size:22px;margin-top:10px">${['ӨВӨӨ','ААВ','ХҮҮ'][i]}</div><div class="bd" style="font-size:40px;line-height:1.12;white-space:nowrap;margin-top:6px">${n}</div></div>`).join('')
     +`<div class="lt" style="position:absolute;left:0;right:0;top:436px;text-align:center;font-size:34px;${ap((t-hl)/0.4)}">${title=='БАРУУНД'?'нэг овог үеэс үед':'овог үе бүрт солигдоно'}</div>`);return s};
  h+=col3(110,'БАРУУНД',BLU,['John<br><span style="color:#6FB4FF">Smith</span>','Tom<br><span style="color:#6FB4FF">Smith</span>','Sam<br><span style="color:#6FB4FF">Smith</span>'],['#6FB4FF','#6FB4FF','#6FB4FF'],tw,tw+2.2);
  h+=col3(1010,'МОНГОЛД',GOLD,['<span style="opacity:.55">…</span><br>Дорж',`<span style="color:${GOLD}">Доржийн</span><br>Бат`,`<span style="color:${GREEN}">Батын</span><br>Анар`],[GOLD,GREEN,PINK],tm,tg);
  h+=V.chip(560,788,'Эхнэр нөхрийнхөө нэрийг авдаггүй',(t-te)/0.4,PINK,38);
  return h;
},
c4b2(t,d,si){
  const tb=W(si,'бөглөхөд'),to=W(si,'овог'),tn=W(si,'нэр'),tx=W(si,'будлиан');
  let h=HEAD(t,110,150,[['Гадаадын маягт','lt',54,'',-0.6]]);
  const fld=(y,lab,val,k,q)=>`<div class="a" style="left:60px;right:60px;top:${y}px;height:130px;border-radius:14px;background:rgba(59,42,24,.06);box-shadow:inset 0 0 0 2px rgba(59,42,24,.3)"><div style="position:absolute;left:24px;top:12px;font-size:24px;font-weight:700;letter-spacing:.12em;color:rgba(59,42,24,.6)">${lab}</div><div style="position:absolute;left:24px;top:48px;font-size:60px;font-weight:800;color:${INK};white-space:nowrap;opacity:${eo(clamp(k)).toFixed(3)}">${val} <span style="color:#C22">${q}</span></div></div>`;
  h+=PAPER(360,250,820,520,(t-0.2)/0.5,`<div class="a" style="left:60px;top:36px;font-size:28px;font-weight:700;letter-spacing:.2em;color:rgba(59,42,24,.55)">APPLICATION FORM</div>`+fld(110,'SURNAME / FAMILY NAME','Dorj',(t-to)/0.3,'?')+fld(280,'GIVEN NAME','Bat',(t-tn)/0.3,'?'),-1.5);
  h+=V.txt(1280,330,'?',(t-tx+0.3)/0.4,{col:RED,fs:330});
  h+=V.chip(1240,700,'Байнгын будлиан',(t-tx)/0.4,RED,44);
  return h;
},
c4b3(t,d,si){
  const tg=W(si,'ганцхан'),td=W(si,'далаад'),t3=W(si,'гурван'),tm=W(si,'мартжээ'),t6=W(si,'жар'),ts=W(si,'сэржээ');
  let h=HEAD(t,110,150,[['Эцгийн нэр = ганцхан үе','lt',54,'',-0.6]]);
  const f=clamp((t-td+0.3)/2.4);
  h+=TLINE(140,360,820,f,[[0,'1925',1,'#fff'],[1,'1990-ээд',(t-td-2)/0.4,GOLD]],(t-0.3)/0.5);
  let g='';[0,1,2].forEach(i=>{const x=280+i*270,a=eo(clamp((t-t3-i*0.35)/0.4));g+=FIG(x,640,190,['#fff',COAL,'rgba(255,255,255,.35)'][i],a)+ST(x,690,['1-р үе','2-р үе','3-р үе'][i],32,'#fff',a,'middle',600)+ST(x,430,['мэднэ','сонссон','?'][i],36,[GREEN,ORA,RED][i],a)});
  h+=SVGF(g);
  h+=V.chip(150,760,'Олон айл овгоо мартжээ',(t-tm)/0.4,ORA,42);
  h+=V.stat(1130,230,(t-t6+0.3)/0.45,{meta:'ОВГОО МЭДЭХГҮЙ',v:'≈60',unit:'%',col:RED,fs:230});
  h+=V.people(t,1135,530,10,4,36,12,i=>[0,1,2,3,10,11,12,13,20,21,22,23,30,31,32,33].includes(i)?'#fff':RED,t6,0.02);
  h+=SRC(1135,832,'Ж. СЭРЖЭЭГИЙН ТООЦОО · 2000 ОН ОРЧИМ (AP)',(t-ts)/0.4,22);
  return h;
},
// 5 The clan name comes back
c5b0(t,d,si){
  const t0=W(si,'1990')||0.1,tu=W(si,'уг'),t7=W(si,'1997'),th=W(si,'хуулиар');
  let h=HEAD(t,110,150,[['Овог буцаж ирсэн нь','lt',54,'',-0.6]]);
  h+=V.stat(110,230,(t-t0+0.2)/0.45,{meta:'АРДЧИЛСАН НИЙГЭМ',v:'1990',unit:'он',col:BLU,fs:150});
  h+=V.chip(114,500,'Уг гарвалаа дахин сонирхов',(t-tu)/0.4,GREEN,42);
  h+=SVGF(ARR(820,380,960,380,(t-t7+0.4)/0.4,'#fff',7));
  h+=V.stat(1010,230,(t-t7+0.2)/0.45,{meta:'ХУУЛЬ',v:'1997',unit:'он',col:GOLD,fs:150});
  h+=V.chip(1014,500,'Иргэн бүр ургийн овогтой байх',(t-th+0.6)/0.4,GOLD,42);
  let g='';for(let i=0;i<14;i++){const a=eo(clamp((t-tu-i*0.06)/0.4));g+=FIG(180+i*120,820,120,i%3==0?GOLD:DIM,a)}
  h+=SVGF(g);
  return h;
},
c5b1(t,d,si){
  const th=W(si,'хэн'),ts=W(si,'шинэ'),tb=W(si,'бичүүлэх'),tm=W(si,'миний');
  let h=HEAD(t,110,150,[['Шинэ иргэний үнэмлэх','lt',54,'',-0.6]]);
  const bl=t>tb?(.5+.5*Math.sin(t*5)):0;
  h+=IDCARD(110,240,860,(t+0.1)/0.6,[['УРГИЙН ОВОГ',t>tb?'_ _ _ _ _ _':'',(t-tb)/0.3,bl],['ЭЦЭГ / ЭХИЙН НЭР','Дорж',1,0],['НЭР','Бат',1,0]]);
  h+=V.chip(1060,270,'Эхэндээ бараг хэн ч тоосонгүй',(t-th+0.6)/0.4,COAL,36);
  h+=V.chip(1060,380,'Овгоо заавал бичүүлнэ',(t-tb)/0.4,GOLD,42);
  h+=V.txt(1060,520,'Миний овог',(t-tm+0.2)/0.45,{fs:110});
  h+=V.txt(1060,650,'юу вэ?',(t-tm)/0.45,{col:GOLD,fs:150});
  return h;
},
c5b2(t,d,si){
  const tl=W(si,'лавлах'),t1=W(si,'ахмадуудаасаа'),t2=W(si,'олдохгүй'),t3=W(si,'эсвэл');
  let h=KB('library',110,215,620,414,(t+0.1)/0.6,t/16,{z1:1.07,mw:620});
  h+=V.card(110,720,620,130,(t-tl+0.4)/0.4,`<div style="position:absolute;left:28px;top:22px;font-size:84px;line-height:1">📖</div><div class="bd" style="position:absolute;left:140px;top:22px;font-size:40px;white-space:nowrap">Овгийн лавлах ном</div><div class="lt" style="position:absolute;left:140px;top:76px;font-size:28px;white-space:nowrap">Ж. Сэржээ · хэл шинжээч</div>`);
  h+=SRC(820,168,'ГУРВАН ЗАМ',(t-W(si,'гурван'))/0.4,28);
  const row=(i,k,col,ti,su)=>V.card(820,215+i*215,990,195,k,`<div class="bd" style="position:absolute;left:30px;top:50px;width:96px;height:96px;border-radius:50%;background:${col};color:#111;font-size:58px;line-height:96px;text-align:center">${i+1}</div><div class="bd" style="position:absolute;left:160px;top:36px;font-size:50px;white-space:nowrap;${V.grad(col)}">${ti}</div><div class="lt" style="position:absolute;left:160px;top:112px;font-size:32px;white-space:nowrap">${su}</div>`);
  h+=row(0,(t-t1)/0.4,GOLD,'Ахмадуудаасаа асуу','нутгийнхаа түүхийг судал')+row(1,(t-t2)/0.4,CYAN,'Нутгийнхаа овгийг ав','түгээмэл овгоос сонго')+row(2,(t-t3)/0.4,GREEN,'Шинэ овог үүсгэ','ажил мэргэжил · нутаг · хоч');
  return h;
},
c5b3(t,d,si){
  const t4=W(si,'дөрвөн'),t9=W(si,'ерэн');
  let h=V.stat(110,200,(t-t4+0.3)/0.45,{meta:'ОВОГТОЙ БОЛСОН',v:'90',unit:'% +',col:GREEN,fs:260});
  h+=V.chip(114,600,'2004 он гэхэд',(t-t4)/0.4,GOLD,46);
  h+=V.people(t,960,240,10,5,62,18,i=>i<46?GREEN:'rgba(255,255,255,.3)',t9-0.4,0.025);
  h+=SRC(114,730,'ТЭР ҮЕИЙН МЭДЭЭ · AP, 2004 ОН',(t-t9)/0.4,24);
  return h;
},
// 6 Sansar and Borjigon
c6b0(t,d,si){
  const tg=W(si,'гүррагчаа'),tn=W(si,'нисгэгч'),th=W(si,'хайгаад'),ts=W(si,'сансар',1)||d-1.2;
  let h=HEAD(t,110,150,[['Хүмүүс юу сонгосон бэ?','lt',54,'',-0.6]]);
  // orbit + rocket
  const cx=1390,cy=540,ang=t*0.5,rx=330,ry=120;let g=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="6 12" transform="rotate(-18 ${cx} ${cy})"/>`;
  h+=SVGF(g,(t-0.2)/0.5)+`<div class="a" style="left:${cx-150}px;top:${cy-150}px;font-size:300px;line-height:1;${ap((t-0.2)/0.5)}">🌍</div>`;
  const rxp=cx+rx*Math.cos(ang)*Math.cos(-.314)-ry*Math.sin(ang)*Math.sin(-.314),ryp=cy+rx*Math.cos(ang)*Math.sin(-.314)+ry*Math.sin(ang)*Math.cos(-.314);
  h+=`<div class="a" style="left:${(rxp-55).toFixed(1)}px;top:${(ryp-55).toFixed(1)}px;font-size:110px;line-height:1;${ap((t-0.7)/0.5)}">🚀</div>`;
  h+=V.stat(110,230,(t-tn+0.2)/0.45,{meta:'МОНГОЛЫН АНХНЫ САНСРЫН НИСГЭГЧ',v:'1981',unit:'он',col:BLU,fs:130});
  h+=V.chip(114,470,'Ж. Гүррагчаа',(t-tg)/0.4,CYAN,48);
  h+=V.chip(114,590,'Жинхэнэ овгоо хайгаад олоогүй гэдэг',(t-th)/0.4,COAL,36);
  h+=SRC(114,700,'СОНГОСОН ОВОГ',(t-ts+0.3)/0.4,26)+V.txt(110,730,'САНСАР',(t-ts+0.2)/0.4,{col:GOLD,fs:130});
  return h;
},
c6b1(t,d,si){
  const tn=W(si,'нутаг'),tu=W(si,'уул'),ta=W(si,'ажил');
  let h=HEAD(t,110,150,[['Шинэ овгууд','lt',54,'',-0.6]]);
  h+=[['🏕️','Төрсөн нутаг','нутгийн нэрээр',GREEN,tn-0.3],['🏔️','Уул','уулын нэрээр',CYAN,tu-0.2],['🌊','Ус, гол','голын нэрээр',BLU,tu+0.3],['⛏️','Ажил мэргэжил','өвөг дээдсийн ажлаар',ORA,ta-0.3]].map(([e,l,s,col,at],i)=>ICARD(110+i*425,280,400,380,(t-at)/0.4,e,l,s,col,150)).join('');
  return h;
},
c6b2(t,d,si){
  const tb=W(si,'боржигон'),tt=W(si,'тал'),th=W(si,'хэдэн'),te=W(si,'эмэгтэй');
  let h=HEAD(t,110,150,[['Хамгийн олон хүний сонголт','lt',54,'',-0.6]]);
  h+=V.txt(110,230,'БОРЖИГОН',(t-tb+0.2)/0.45,{col:GOLD,fs:170});
  h+=CROWD(170,580,16,3,96,104,108,i=>(t>tt-0.2+((i*7)%48)*0.03&&(i*7)%48<24)?GOLD:DIM,t,0.3,0.012);
  h+=V.chip(114,812,'«Хүн амын тал нь Боржигон болсон юм шиг» — нэгэн эмэгтэй, 2004 оны сурвалжлага (AP)',(t-te-0.6)/0.4,COAL,28);
  h+=V.card(1290,215,520,190,(t-th)/0.4,`<div class="meta" style="position:absolute;left:34px;top:26px;font-size:22px">ӨНӨӨДӨР · «ГЭДЭГ»</div><div class="bd" style="position:absolute;left:34px;top:62px;font-size:56px;line-height:1.05;white-space:nowrap;${V.grad(GOLD)}">хэдэн зуун<br>мянган хүн</div>`);
  h+=SRC(1296,416,'≈700 000 ГЭХ ТОО БИЙ',(t-th-0.4)/0.4,20)+SRC(1296,444,'WIKIPEDIA «BORJIGIN» · 2026 ОНД ҮЗСЭН',(t-th-0.4)/0.4,17);
  return h;
},
c6b3(t,d,si){
  const t1=W(si,'нэгдүгээрт'),t2=W(si,'хоёрдугаарт'),tg=W(si,'гэхдээ');
  let h=HEAD(t,110,150,[['Яагаад Боржигон?','bd',90,'',-0.4]]);
  h+=HERO(110,290,440,440,(t-t1+0.2)/0.5,'Чингис хаан','Боржигин овог');
  const badge=(n,col)=>`<div class="bd" style="position:absolute;left:30px;top:40px;width:90px;height:90px;border-radius:50%;background:${col};color:#111;font-size:54px;line-height:90px;text-align:center">${n}</div>`;
  h+=V.card(640,290,1170,180,(t-t1)/0.4,badge(1,GOLD)+`<div class="bd" style="position:absolute;left:160px;top:34px;font-size:52px;white-space:nowrap;${V.grad(GOLD)}">Чингис хааны овог</div><div class="lt" style="position:absolute;left:160px;top:108px;font-size:34px">нэр хүнд</div>`);
  h+=V.card(640,500,1170,180,(t-t2)/0.4,badge(2,CYAN)+`<div class="bd" style="position:absolute;left:160px;top:34px;font-size:52px;white-space:nowrap;${V.grad(CYAN)}">Тайж нарын удам олон</div><div class="lt" style="position:absolute;left:160px;top:108px;font-size:34px">үнэхээр Боржигин удмынхан ч бий</div>`);
  h+=V.chip(640,730,'Гэхдээ бүгд биш',(t-tg)/0.4,RED,48);
  return h;
},
// 7 Conclusion
c7b0(t,d,si){
  const th=W(si,'хэдэн'),tb=W(si,'боржигон'),tx=W(si,'хамаагүй'),to=W(si,'өөр'),tu=W(si,'үеэлүүд');
  let h=HEAD(t,110,150,[['Нэг асуудал','lt',54,'',-0.6]]);
  h+=V.card(110,250,820,520,(t-0.3)/0.4,'')+V.card(990,250,820,520,(t-0.6)/0.4,'');
  const k1=(t-tb+0.2)/0.4,k2=(t-to+0.2)/0.4,f1=eo(clamp((t-0.5)/0.4)),f2=eo(clamp((t-0.8)/0.4)),G='rgba(255,255,255,.4)',c1=t>tb-0.2?GOLD:G;
  h+=V.chip(1130,146,'Хэдэн зуун мянган хүн · нэг овог',(t-th)/0.4,GOLD,34);
  h+=SVGF(FIG(340,600,250,c1,f1)+FIG(700,600,250,c1,f1)+TAGS(340,310,'Боржигон',k1,GOLD,30)+TAGS(700,310,'Боржигон',k1,GOLD,30)
    +LINK(420,480,620,480,(t-tx)/0.4,RED,6,'4 16')
    +FIG(1220,600,250,t>to-0.2?VIO:G,f2)+FIG(1580,600,250,t>to-0.2?GREEN:G,f2)+TAGS(1220,310,'Бэсүд',k2,VIO,30)+TAGS(1580,310,'Олхонуд',k2,GREEN,30)
    +LINK(1300,480,1500,480,(t-tu)/0.4,GREEN,7));
  h+=`<div class="a lt" style="left:110px;width:820px;top:650px;text-align:center;font-size:40px;${ap((t-tx)/0.4)}">огт хамаагүй хүмүүс байж болно</div>`;
  h+=`<div class="a lt" style="left:990px;width:820px;top:650px;text-align:center;font-size:40px;${ap((t-tu)/0.4)}">үеэлүүд байж ч мэднэ</div>`;
  h+=V.chip(520,800,'Овог төрлийг ялгах үүргээ гүйцэтгэхээ больсон',(t-tu-1)/0.4,ORA,36);
  return h;
},
c7b1(t,d,si){
  const tu=W(si,'ургийн'),ta=W(si,'аав'),tv=W(si,'өвөө'),ts=W(si,'өнөөдөр'),tm=W(si,'мэдлэг');
  let h=V.txt(110,170,'УРГИЙН БИЧИГ',(t-tu+0.3)/0.45,{col:GOLD,fs:92});
  h+=LT(114,310,'жинхэнэ хариулт',(t-tu)/0.4,44);
  // ancestor tree upward
  const X0=1340,Y=[820,650,490,340];let g='';
  const lvl=[[X0],[X0-220,X0+220],[X0-330,X0-110,X0+110,X0+330],[...Array(8)].map((_,i)=>X0-385+i*110)];
  const at=[0,ta,tv,tv+1.2];
  for(let L=1;L<4;L++)lvl[L].forEach((x,i)=>{g+=LINK(lvl[L-1][i>>1],Y[L-1]-[150,128,100][L-1],x,Y[L]-4,(t-at[L]-i*0.05)/0.5,'rgba(255,210,26,.6)',4)});
  for(let L=0;L<4;L++)lvl[L].forEach((x,i)=>{const a=eo(clamp((t-at[L]+0.3-i*0.05)/0.4));g+=FIG(x,Y[L],[150,128,100,76][L],L==0?GOLD:L==3?'rgba(255,255,255,.3)':'rgba(255,225,120,'+(.95-L*.15)+')',a);if(L==3)g+=ST(x,Y[L]-86,'?',40,RED,a)});
  g+=ST(X0+95,805,'Чи',38,GOLD,eo(clamp((t+0.3)/0.4)),'start')+ST(X0-300,625,'аав · ээж',32,'#fff',eo(clamp((t-ta)/0.4)),'end')+ST(X0-400,465,'өвөө · эмээ',32,'#fff',eo(clamp((t-tv)/0.4)),'end');
  h+=SVGF(g);
  h+=V.chip(114,430,'Аав, ээжийн хоёр талаар',(t-ta)/0.4,CYAN,40);
  h+=V.chip(114,560,'Өнөөдөр л асуу',(t-ts)/0.4,GOLD,52);
  h+=V.chip(114,710,'Тэр мэдлэг хамт алга болно',(t-tm-0.6)/0.4,RED,36);
  return h;
},
c7b2(t,d,si){
  const to=W(si,'овог'),th=W(si,'хорьдугаар'),tm=W(si,'мартаж'),ts=W(si,'сонгосон'),ta=W(si,'алдартайг'),tb=W(si,'боржигон');
  let h=HEAD(t,110,150,[['Дүгнэвэл','bd',90,'',-0.4]]);
  const N=[[350,410,'ОВОГ','төрлөө таних арга',GOLD,to],[960,410,'1925','хэрэглэхээ больсон',RED,th],[1570,410,'≈70 ЖИЛ','олонх нь мартсан',ORA,tm],[350,690,'1997','хуулиар шаардсан',CYAN,ts-0.8],[960,690,'СОНГОЛТ','хамгийн алдартайг нь',GREEN,ta],[1570,690,'БОРЖИГОН','хаа сайгүй',GOLD,tb]];
  let g='';N.forEach(([x,y,a,b,col,at],i)=>{h+=V.card(x-240,y-115,480,230,(t-at)/0.4,`<div class="bd" style="position:absolute;left:0;right:0;top:36px;text-align:center;font-size:${a.length>7?58:72}px;line-height:1;white-space:nowrap;${V.grad(col)}">${a}</div><div class="lt" style="position:absolute;left:0;right:0;top:138px;text-align:center;font-size:30px;white-space:nowrap">${b}</div>`);
    if(i%3)g+=ARR(x-355,y,x-262,y,(t-at+0.2)/0.3,'#fff',6);});
  h+=SVGF(g);
  return h;
},
c7b3(t,d,si){return V.outro(t,si,{q:'Танай овог юу вэ?',cw:.62,tq:W(si,'танай'),tn:W(si,'сэтгэгдэлд'),c:'Сэтгэгдэлдээ бичээрэй'});},
});
SC.c0b4.sting=true;
SC.c0b1.mood=GOLD;SC.c1b0.mood=GOLD;SC.c2b1.mood=VIO;SC.c3b1.mood=RED;SC.c4b3.mood=RED;SC.c5b3.mood=GREEN;SC.c6b0.mood=VIO;SC.c6b2.mood=GOLD;SC.c7b1.mood=GOLD;
