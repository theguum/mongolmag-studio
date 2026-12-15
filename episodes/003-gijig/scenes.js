// №003 Яагаад өөрийгөө гижигдэж чаддаггүй вэ?  — design v3 (engine/short3.html; "engine":"v3" in script.json)
const RED='#FF1F1F',BLU='#2F8CFF',GRN='#3BD16F';
// 3D feather; its tip is the top-right corner of the box (flip -> top-left).  rot turns it around the quill end
const FEA=(x,y,s,rot,k=1,flip=false,op=1)=>`<div class="a" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;${ap(k,0)}"><div style="width:100%;height:100%;opacity:${op};${flip?'transform:scaleX(-1)':''}"><div style="width:100%;height:100%;font-size:${s}px;line-height:1;transform-origin:12% 94%;transform:rotate(${rot.toFixed(2)}deg);filter:drop-shadow(0 ${s*.05}px ${s*.08}px rgba(0,0,0,.5))">🪶</div></div></div>`;
// expanding rings (touch / signal); n rings of colour col around (cx,cy), radius r0..r1, phase from t
const RINGS=(cx,cy,r0,r1,t,col,n=3,op=1,sp=.8)=>{let s='';for(let i=0;i<n;i++){const p=((t*sp+i/n)%1+1)%1,r=lerp(r0,r1,p);s+=`<div class="a" style="left:${cx-r}px;top:${cy-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;box-shadow:inset 0 0 0 3px ${col};opacity:${((1-p)*op).toFixed(3)}"></div>`;}return s};
// 3D brain (faces left) with the cerebellum drawn over its back/underside; it lights up red with hot 0..1
// cerebellum centre on stage = (x + .675*s, y + .783*s)
const BRAIN=(x,y,s,hot,pulse,k)=>`<div class="a" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;${ap(k,40)}">
 <div class="a" style="inset:0;font-size:${s}px;line-height:1;filter:drop-shadow(0 ${s*.05}px ${s*.07}px rgba(0,0,0,.5)) saturate(${lerp(1,.6,hot).toFixed(2)}) brightness(${lerp(1,.72,hot).toFixed(2)})">🧠</div>
 <svg class="a" viewBox="0 0 600 600" width="${s}" height="${s}" style="left:0;top:0;overflow:visible">
  <defs><radialGradient id="cbh" cx=".36" cy=".26" r=".9"><stop offset="0" stop-color="#ffd0bf"/><stop offset=".45" stop-color="#ff3a28"/><stop offset="1" stop-color="#8e0805"/></radialGradient>
   <radialGradient id="cbc" cx=".36" cy=".26" r=".9"><stop offset="0" stop-color="#ffb3e0"/><stop offset=".5" stop-color="#ee62c0"/><stop offset="1" stop-color="#a02c86"/></radialGradient></defs>
  <g transform="rotate(-12 405 470)" style="filter:drop-shadow(0 0 ${(6+46*hot).toFixed(0)}px rgba(255,40,20,${(.9*hot).toFixed(2)}))">
   <ellipse cx="405" cy="470" rx="${118+pulse*6}" ry="${76+pulse*4}" fill="url(#cbc)"/>
   <ellipse cx="405" cy="470" rx="${118+pulse*6}" ry="${76+pulse*4}" fill="url(#cbh)" opacity="${hot.toFixed(3)}"/>
   <ellipse cx="405" cy="470" rx="${118+pulse*6}" ry="${76+pulse*4}" fill="none" stroke="rgba(255,255,255,${(.35+.5*hot).toFixed(2)})" stroke-width="3"/>
   <path d="M318 424 Q405 408 492 424 M300 448 Q405 432 510 448 M292 472 Q405 458 518 472 M298 496 Q405 484 512 496 M316 520 Q405 510 494 520" stroke="rgba(${hot>.5?'255,255,255':'120,20,96'},.5)" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  </g></svg></div>`;

Object.assign(scenes,{
hook(t,d,si){
  const tb=W(si,'бүтэхгүй'),tu=W(si,'үүний'),tt=W(si,'таны');
  const A=1-eo((t-tu+0.2)/0.4),B=eo((t-tu+0.15)/0.4);
  let h='';
  if(A>0){
    const wig=Math.sin(t*11)*7+Math.sin(t*4.3)*3,str=Math.sin(t*5.5)*14;        // quick tickling strokes the face ignores
    h+=`<div class="a" style="inset:0;opacity:${A};transform:scale(${lerp(.95,1,A)});transform-origin:50% 40%">
     ${V.emo(170,335,420,'😐',(t+0.3)/0.4,{glow:'rgba(255,70,40,.26)',bob:5})}
     ${FEA(540+str*.5,612-str,370,wig,(t+0.2)/0.4,true)}
     ${TITLE(t+0.4,84,862,[['Өөрийгөө','lt',84,'',0.1],['Гижигдээд','bd',132,'',0.2],['үз','bd',132,`color:${RED}`,0.3]])}
     ${V.chip(84,1262,'Бүтэхгүй байгаа биз?',(t-tb+0.1)/0.4,RED,44)}</div>`;
  }
  if(B>0){   // same brain, same place as the next scene: the cut only changes the words
    h+=`<div class="a" style="inset:0;opacity:${B}">
     ${TITLE(t-tu,84,330,[['Буруутан нь','lt',56,'',0.05],['Таны тархи','bd',134,`color:${RED}`,tt-tu-0.1]])}
     ${RINGS(460,820,210,470,t-tu,'rgba(255,60,40,.42)',3,eo((t-tu)/0.6),.5)}
     ${BRAIN(170,505+Math.sin(GT*1.3)*6,580,0,0,(t-tu+0.25)/0.45)}</div>`;
  }
  return h;
},
s1(t,d,si){
  const tb=W(si,'бага'),tc=W(si,'урьдчилан');
  const hot=eo((t-tb+0.1)/0.6),pulse=t>tc?Math.max(0,Math.sin((t-tc)*7)):0,bx=170,by=505+Math.sin(GT*1.3)*6,bs=580,ccx=bx+.675*bs,ccy=by+.783*bs;
  let h=TITLE(t+0.25,84,330,[['Тархины арын хэсэгт','lt',56,'',0.05],['Бага тархи','bd',134,`color:${RED}`,0.15]]);
  if(t>tc)h+=RINGS(ccx,ccy,90,215,t-tc,'rgba(255,70,48,.7)',3,eo((t-tc)/0.4),.9);
  h+=BRAIN(bx,by,bs,hot,pulse,(t+0.2)/0.5);
  h+=`<svg class="a" style="left:0;top:0;overflow:visible;${ap((t-tb)/0.4,0)}" width="1080" height="1920"><path d="M${ccx+104} ${ccy-18} L812 888 L872 888" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1-eo((t-tb)/0.5)).toFixed(3)}"/><circle cx="${ccx+104}" cy="${ccy-18}" r="8" fill="#fff"/></svg>`;
  h+=`<div class="a meta" style="left:806px;top:842px;font-size:24px;letter-spacing:.13em;color:#fff;${ap((t-tb-0.2)/0.4)}">Cerebellum</div>`;
  h+=V.chip(84,1388,'Хөдөлгөөн бүрийг урьдчилан тооцоолдог',(t-tc+0.1)/0.4,RED,36);
  return h;
},
s2(t,d,si){
  const th=W(si,'гараа'),tm=W(si,'мэдрэмж'),tk=W(si,'мэдчихсэн');
  const pa=eio((t-th)/0.85),pb=clamp((t-th)/(tk-th)),hit=eo((t-tk)/0.4),gh=eo((t-tm)/0.5);
  const ox=84,oy=600,x0=200,x1=704,ya=176,yb=366;                 // card origin; track span; row heights
  let h=TITLE(t+0.25,84,330,[['Тархи аль хэдийн','lt',56,'',0.05],['Мэдчихсэн','bd',128,'',0.15]]);
  let c=`<div class="meta" style="position:absolute;left:40px;top:30px;font-size:22px">Хэн түрүүлж хүрэх вэ?</div>`;
  // the skin that will be touched (right edge) + rows
  c+=`<div style="position:absolute;left:${x1+34}px;top:84px;width:22px;height:356px;border-radius:11px;background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.18));box-shadow:0 0 ${20+60*hit}px rgba(255,255,255,${.25+.5*hit})"></div>`;
  const row=(y,p,col,dash,lab,dy)=>`<div style="position:absolute;left:${x0}px;top:${y-3}px;width:${x1-x0}px;height:6px;border-radius:3px;background:rgba(255,255,255,.1)"></div>
    <svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="480"><line x1="${x0}" y1="${y}" x2="${lerp(x0,x1,p)}" y2="${y}" stroke="${col}" stroke-width="8" stroke-linecap="round" ${dash?'stroke-dasharray="20 16"':''} style="filter:drop-shadow(0 0 10px ${col})"/></svg>
    <div class="bd" style="position:absolute;left:${x0}px;top:${y-dy}px;font-size:30px;letter-spacing:.02em;color:${col}">${lab}</div>`;
  c+=row(ya,pa,'#FF4A3A',true,'Таамаг',72);
  c+=row(yb,pb,'#fff',false,'Гар',106);
  // predicted sensation waits at the skin as a dashed ghost; the real touch lands on it
  c+=`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="480">
    <circle cx="${x1}" cy="${ya}" r="${14+3*Math.sin(t*6)}" fill="#FF4A3A" opacity="${pa>=1?1:0}" style="filter:drop-shadow(0 0 14px #FF3A2A)"/>
    ${[0,1,2].map(i=>`<path d="M${x1+70+i*26} ${yb-44-i*14} Q${x1+96+i*30} ${yb} ${x1+70+i*26} ${yb+44+i*14}" fill="none" stroke="#FF4A3A" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 10" opacity="${(gh*(1-hit*.2)).toFixed(2)}"/>`).join('')}
    ${[0,1,2].map(i=>`<path d="M${x1+70+i*26} ${yb-44-i*14} Q${x1+96+i*30} ${yb} ${x1+70+i*26} ${yb+44+i*14}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${eo((t-tk-i*0.08)/0.3).toFixed(2)}"/>`).join('')}</svg>`;
  h+=V.card(ox,oy,912,480,(t+0.1)/0.5,c,44);
  h+=V.emo(ox+44,oy+ya-66,128,'🧠',(t-0.1)/0.4,{bob:4});
  h+=V.emo(ox+lerp(44,x1-104,pb),oy+yb-62,128,'👉',(t-th+0.3)/0.4,{bob:0,extra:`transform:translateY(${(Math.sin(t*9)*3*(pb<1?1:0)).toFixed(1)}px)`});
  h+=`<div class="a bd" style="left:${ox+560}px;top:${oy+20}px;display:flex;align-items:center;gap:12px;font-size:40px;color:${GRN};${ap((t-tk)/0.35)}"><span style="font-size:52px;line-height:1">✅</span>Таарлаа</div>`;
  h+=V.chip(84,1388,'Хүрэхээс өмнө мэдрэмжийг нь таачихдаг',(t-tm)/0.4,RED,36);
  return h;
},
s3(t,d,si){
  const ts=W(si,'сулруулж'),lv=lerp(1,.1,eio((t-ts+0.3)/1.4));
  let h=TITLE(t+0.25,84,330,[['Өөрийн хүрэлтийг','lt',56,'',0.05],['Сулруулдаг','bd',124,'',0.15]]);
  let c=`<div class="meta" style="position:absolute;left:40px;top:30px;font-size:22px">Мэдрэмжийн хүч</div>`;
  const N=13,bx=330,bw=530,by=372,bh=250;
  for(let i=0;i<N;i++){const base=.42+.58*Math.pow(Math.sin((i+.5)/N*Math.PI),.8),j=.78+.22*Math.sin(t*(5+i*.7)+i*1.9),hh=Math.max(12,bh*base*j*lv),on=lv>.25;
    c+=`<div style="position:absolute;left:${bx+i*bw/N}px;top:${by-hh}px;width:${bw/N-12}px;height:${hh}px;border-radius:10px;background:${on?`linear-gradient(180deg,#FF8A76,#FF1F1F 55%,#A30808)`:'linear-gradient(180deg,#8a8a92,#4a4a52)'};box-shadow:${on?`0 0 ${26*lv}px rgba(255,40,24,${.55*lv})`:'none'},inset 0 2px 0 rgba(255,255,255,.35)"></div>`;}
  c+=`<div style="position:absolute;left:${bx}px;top:414px;width:${bw-12}px;height:8px;border-radius:4px;background:rgba(255,255,255,.14)"><div style="width:${lv*100}%;height:100%;border-radius:4px;background:linear-gradient(90deg,#FF1F1F,#FF7A66)"></div><div style="position:absolute;left:${lv*100}%;top:-13px;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:#fff;box-shadow:0 0 18px rgba(255,255,255,.7)"></div></div>`;
  h+=V.card(84,600,912,480,(t+0.1)/0.5,c,44);
  h+=RINGS(84+170,600+250,70,70+150*lv,t,`rgba(255,70,48,${(.25+.6*lv).toFixed(2)})`,3,eo(t/0.5),.9);
  h+=V.emo(84+60,600+140,220,'✋',(t+0.05)/0.45,{bob:4});
  h+=V.emo(84+770,600+24,104,lv>.66?'🔊':lv>.33?'🔉':'🔈',(t-0.1)/0.4,{bob:0});
  h+=V.chip(84,1388,'Тархи өөрөө дууг нь багасгадаг',(t-ts)/0.4,RED,36);
  return h;
},
s4(t,d,si){
  const tz=W(si,'хэзээ'),tx=W(si,'хаана'),tl=W(si,'инээлгэдэг');
  const cx=540,cy=850,P=[[0.95,205],[1.6,-4],[2.3,178],[3.0,24],[3.7,214],[4.5,6],[5.2,190],[5.9,206],[6.4,0]];   // [time, direction the feather comes from (deg)]
  let h=TITLE(t+0.25,84,330,[['Бусдын хүрэлтийг','lt',56,'',0.05],['Таах боломжгүй','bd',88,'',0.15]]);
  let fe='',q='',shake=0;
  P.forEach(([at,ang])=>{const u=t-at;if(u<-0.05||u>0.95)return;
    const k=eo(u/0.16)*(1-eo((u-0.62)/0.3)),a=ang*Math.PI/180,dist=lerp(600,176,k),wig=Math.sin(u*38)*7*k;
    const px=cx+Math.cos(a)*dist,py=cy-Math.sin(a)*dist;                       // feather tip
    // the tip is the box's top-right corner and points up-right (-45deg): turn it to face the centre
    fe+=`<div class="a" style="left:${(px-260).toFixed(1)}px;top:${py.toFixed(1)}px;width:260px;height:260px;opacity:${clamp(k*1.5).toFixed(2)};transform-origin:100% 0;transform:rotate(${(225-ang+wig).toFixed(1)}deg)"><div style="font-size:260px;line-height:1;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))">🪶</div></div>`;
    if(u>0.12&&u<0.75)shake=Math.sin(u*46)*7*(1-u);
    if(t<tl)q+=`<div class="a" style="left:${(cx+Math.cos(a+.5)*250-50).toFixed(1)}px;top:${(cy-Math.sin(a+.5)*250-50-50*eo(u/0.5)).toFixed(1)}px;font-size:100px;line-height:1;opacity:${(clamp(u*8)*(1-eo((u-0.45)/0.4))).toFixed(2)};transform:rotate(${(Math.cos(a)*14).toFixed(0)}deg)">❓</div>`;});
  const lg=eo((t-tl)/0.3),face=t>=tl?'🤣':t>=P[0][0]+0.1?'😲':'😐',bounce=t>=tl?Math.abs(Math.sin((t-tl)*9))*22:0;
  h+=`<div class="a" style="left:${cx-330}px;top:${cy-330}px;width:660px;height:660px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,150,40,${(.2+.2*lg).toFixed(2)}),transparent)"></div>`;
  h+=`<div class="a" style="left:${cx-180}px;top:${cy-180}px;width:360px;height:360px;${ap((t+0.15)/0.45,40)}"><div style="font-size:360px;line-height:1;transform:translate(${shake.toFixed(1)}px,${(-bounce).toFixed(1)}px) rotate(${(shake*.6+(t>=tl?Math.sin((t-tl)*9)*6:0)).toFixed(1)}deg);filter:drop-shadow(0 22px 30px rgba(0,0,0,.5))">${face}</div></div>`;
  h+=fe+q;
  const qo=1-eo((t-tl+0.35)/0.3);
  h+=`<div class="a" style="inset:0;opacity:${qo}">${V.txt(84,628,'Хэзээ?',(t-tz)/0.3,{fs:82,col:'#FFB02E'})}${V.txt(672,1020,'Хаана?',(t-tx)/0.3,{fs:82,col:'#FFB02E'})}</div>`;
  [[120,610,-13,0,132],[735,640,11,.2,108],[705,985,-7,.4,108]].forEach(([x,y,r,dl,fs])=>{const k=eo((t-tl-dl)/0.22),b=Math.abs(Math.sin((t-tl-dl)*8))*14;
    if(t>tl+dl)h+=`<div class="a" style="left:${x}px;top:${(y-b).toFixed(1)}px;display:flow-root;opacity:${k};transform:rotate(${r}deg) scale(${lerp(.5,1,k).toFixed(3)})"><div class="bd" style="font-size:${fs}px;line-height:1;${V.grad(RED)}">Ха!</div></div>`;});
  return h;
},
s5(t,d,si){
  const th=W(si,'хувцас'),tu=W(si,'үс'),tg=W(si,'гар'),tc=W(si,'цочоох');
  const cx=540,cy=835;
  let h=TITLE(t+0.25,84,330,[['Энэ систем биднийг','lt',56,'',0.05],['Хамгаалдаг','bd',124,'',0.15]]);
  h+=`<div class="a" style="left:${cx-340}px;top:${cy-340}px;width:680px;height:680px;border-radius:50%;background:radial-gradient(closest-side,rgba(47,140,255,.26),transparent)"></div>`;
  h+=RINGS(cx,cy,200,340,t,'rgba(120,180,255,.4)',2,eo(t/0.6),.35);
  // things that touch us all day fly in, hit the shield and stay outside
  const IT=[['👕','Хувцас',th,-1,-125],['💇','Үс',tu,1,-30],['✋','Гар',tg,-1,118]];
  let hitK=0,it='';
  IT.forEach(([e,lab,at,side,dy])=>{const u=t-at;if(u<0)return;
    const k=eo(u/0.3),back=eo((u-0.3)/0.45),x=cx+side*lerp(lerp(660,240,k),338,back),y=cy+dy+Math.sin(t*1.6+dy)*5*back,im=Math.exp(-Math.pow((u-0.3)*9,2));hitK=Math.max(hitK,im);
    it+=`<div class="a" style="left:${(x-78).toFixed(1)}px;top:${(y-78).toFixed(1)}px;width:156px;height:156px;font-size:156px;line-height:1;opacity:${clamp(u*7).toFixed(2)};transform:rotate(${(side*lerp(-20,5,back)).toFixed(1)}deg);filter:drop-shadow(0 14px 20px rgba(0,0,0,.5))">${e}</div>
      <div class="a" style="left:${(x-130).toFixed(1)}px;top:${(y+84).toFixed(1)}px;width:260px;display:flex;justify-content:center;opacity:${back.toFixed(2)}"><div class="lg pg" style="position:relative;font-size:34px;font-weight:700;padding:11px 28px">${lab}</div></div>
      <div class="a" style="left:${cx+side*196-70}px;top:${(y*.6+cy*.4-70).toFixed(1)}px;width:140px;height:140px;border-radius:50%;background:radial-gradient(closest-side,#fff,rgba(140,200,255,.75) 38%,transparent);opacity:${im.toFixed(2)};transform:scale(${(.5+im).toFixed(2)})"></div>`;});
  h+=`<div class="a" style="left:${cx-205}px;top:${cy-205}px;width:410px;height:410px;${ap((t+0.15)/0.5,40)}"><div style="font-size:410px;line-height:1;transform:translateY(${(Math.sin(t*1.4)*6).toFixed(1)}px) scale(${(1+.05*hitK).toFixed(3)});filter:drop-shadow(0 24px 34px rgba(0,0,0,.5)) drop-shadow(0 0 ${(30+50*hitK).toFixed(0)}px rgba(60,150,255,.5))">🛡️</div></div>`;
  h+=it;
  h+=V.chip(84,1388,'Эс тэгвэл бүгд биднийг цочооно',(t-tc+0.1)/0.4,BLU,36);
  return h;
},
cta(t,d,si){
  // teaser for the next video: an onion gets chopped, tears follow
  const tm=W(si,'биднийг'),tk=W(si,'хэрчихэд'),tn=W(si,'нулимс'),o=1-eo((t-tm+0.55)/0.3);
  let h='';
  if(o>0){const chop=Math.max(0,Math.sin((t-tk)*10))*(t>tk&&t<tk+0.95?1:0);
    h+=`<div class="a" style="inset:0;opacity:${o}">
     <div class="a" style="left:${640-chop*26}px;top:${575+chop*44}px;width:230px;height:230px;font-size:230px;line-height:1;transform:rotate(${(-58-chop*14).toFixed(1)}deg);filter:drop-shadow(0 14px 20px rgba(0,0,0,.5));${ap((t-tk+0.15)/0.3,0)}">🔪</div>`;
    [[430,960,0],[560,985,.16],[690,955,.32]].forEach(([x,y,dl])=>{const u=t-tn-dl;if(u<0)return;const f=(u*0.9)%1;
      h+=`<div class="a" style="left:${x}px;top:${(y+f*110).toFixed(1)}px;font-size:74px;line-height:1;opacity:${(clamp(f*6)*(1-eo((f-.6)/.4))).toFixed(2)}">💧</div>`;});
    h+=`</div>`;}
  return h+CTA(t,si,['Сонгино хэрчихэд яагаад','нулимс гардаг вэ?',null,'🧅']);
},
});
scenes.hook.mood='#FF2A1A';scenes.s1.mood='#FF2A1A';scenes.s2.mood='#2F8CFF';scenes.s2.moodOp=.13;scenes.s4.mood='#FF8A00';scenes.s4.moodOp=.13;scenes.s5.mood='#2F8CFF';scenes.s5.moodOp=.14;
