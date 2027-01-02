// 092 «Чоныг ол»: three flocks of felt sheep, in each of them one animal that is no sheep. No narrator. First a wolf, then a goat, last a wolf in a sheepskin.
{const IM=f=>'../episodes/092-chono-ol/img/'+f,ABS='class="a"',{PILL,COUNT,OKI}=QUIZ,W0=1000,P0=760,H0=690,CX=540,CY=1164;                        // P0 = height of the picture itself, H0 = of its frame
// p = where the odd one stands in the picture, n = which part of the picture its close-up shows (left, top, width), both printed by real.py; R = the ring that holds the whole animal
const ODD=[{p:[.33827,.31389],n:[.10795,.07826,.46],R:184},{p:[.6752,.21521],n:[.44554,0,.46],R:172},{p:[.55072,.69844],n:[.32084,.46196,.46],R:220}];
const Z=2.2;
// one flock in its frame; q = how far the page has gone in, r = the ring round the animal (0…1), dx = where the card stands on its way in or out
const FLOCK=(i,q,r=0,dx=0,t=0,dy=0)=>{if(Math.abs(dx)>1090)return '';const {p,n}=ODD[i],e=eio(clamp(q)),s=lerp(1.035+.012*Math.sin(t*.5),Z,e),w=W0*s,h=P0*s,ox=clamp(W0/2-p[0]*w,W0-w,0)*e+(W0-w)/2*(1-e),oy=clamp(H0/2-p[1]*h,H0-h,0)*e+(H0-h)/2*(1-e),m=f1(7*(1-e)),tx=ox+p[0]*w,ty=oy+p[1]*h,R=ODD[i].R,k=clamp(r);
 return `<div ${ABS} style="left:${f1(CX-W0/2+dx)}px;top:${f1(CY-H0/2+dy)}px;width:${W0}px;height:${H0}px;border-radius:76px;overflow:hidden;box-shadow:0 40px 80px rgba(16,2,6,.5)">`
  +`<img src="${IM('herd'+i+'.webp')}" style="position:absolute;left:${f1(ox)}px;top:${f1(oy)}px;width:${f1(w)}px;height:${f1(h)}px;max-width:none">`
  +(e>.02?`<img src="${IM('near'+i+'.webp')}" style="position:absolute;left:${f1(ox+n[0]*w)}px;top:${f1(oy+n[1]*h)}px;width:${f1(n[2]*w)}px;height:${f1(n[2]*h)}px;max-width:none;opacity:${f3(clamp(e*4))};-webkit-mask:linear-gradient(90deg,transparent,#000 ${m}%,#000 ${f1(100-m)}%,transparent),linear-gradient(transparent,#000 ${m}%,#000 ${f1(100-m)}%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect">`:'')
  +(k>0?`<div ${ABS} style="left:0;top:0;width:${W0}px;height:${H0}px;background:radial-gradient(circle at ${f1(tx)}px ${f1(ty)}px,transparent ${R}px,rgba(26,5,9,${f3(.66*k)}) ${R+70}px)"></div><div ${ABS} style="left:${f1(tx-R)}px;top:${f1(ty-R)}px;width:${2*R}px;height:${2*R}px;border-radius:50%;border:11px solid #FF6A42;box-shadow:0 0 34px rgba(255,106,66,.8),inset 0 0 24px rgba(255,106,66,.45);opacity:${f3(clamp(k*2))};transform:scale(${f3(1.5-.5*spr(r*.6,.5,12))})"></div>`:'')
  +`<div ${ABS} style="left:0;top:0;width:${W0}px;height:${H0}px;border-radius:76px;box-shadow:inset 0 0 0 4px rgba(255,226,210,.22),inset 0 3px 0 4px rgba(255,236,224,.16)"></div></div>`;};
const RV=[.3+3*.85,.3+4,.3+5];
window.EP=()=>{const at0=k=>T.scenes.find(x=>x.k===k).start,CD=()=>T.end-at0('cta')+.05,SL=(t,a)=>(1-spr(t-.02,.78,7))*a;
const L=STORYREEL({ask:[['Хонин сүрэгт нуугдсан'],['Чоныг ол',1]],hs:220,pin:' ',bars:0,
 hero:a=>(t,st)=>{const d=CD();return FLOCK(0,0,0,0,st?t:t-d,st?0:18*(1-eio(clamp((t-d+.5)/.45))))+(st?PILL('3 зураг. Хэдийг нь олох вэ?',540,1588,54,1,'d'):'');},
 hook:{pop:[],hit:[]},
 beats:a=>{const B=(k,o,f)=>a.B(k,{x:'none',nocap:true,...o},f),G=i=>({tick:[0,1,2,3,4].slice(0,[3,4,5][i]).map(j=>.3+j*[.85,1,1][i]),hit:[RV[i]+.05],good:[RV[i]+.25]});
  const SHOW=(t,i,from)=>{const u=t-RV[i],dx=i?SL(t,1120):0;return (i&&t<.9?FLOCK(i-1,1,1,dx-1120):'')+FLOCK(i,clamp(u/.75),clamp((u-.55)/.5),dx,t+(i?0:at0('r1')))+COUNT(t,540,1592,92,[3,4,5][i],[.85,1,1][i]);};
  return [
  B('r1',G(0),t=>a.HD(t,[[-9,'Чоныг ол','Хонин сүрэгт нуугдсан'],[RV[0]+.35,'Энд байна!','Саарал зүстэй, урт хоншоортой']],{max:220})+SHOW(t,0)),
  B('r2',G(1),t=>a.HD(t,[[-9,'Энд байна!','Саарал зүстэй, урт хоншоортой'],[0,'Ямааг ол','Одоо арай хэцүү'],[RV[1]+.35,'Ямаа энд!','Эвэр, сахлаар нь танина']],{max:220})+SHOW(t,1)),
  B('r3',G(2),t=>a.HD(t,[[-9,'Ямаа энд!','Эвэр, сахлаар нь танина'],[0,'Чоныг ол','Хонины арьс нөмөрсөн'],[RV[2]+.35,'Энэ чоно!','Чих нь босоо байна']],{max:220})+SHOW(t,2)),
  B('score',{pop:[.1,.2,.3],hit:[]},t=>a.HD(t,[[-9,'Энэ чоно!','Чих нь босоо байна'],[0,'Хэдийг олов?','Гурван зургаас']],{max:205})+(t<.9?FLOCK(2,1,1,-1120+SL(t,1120)):'')
   +ODD.map((o,i)=>{const k=spr(t-.06-i*.10,.62,9),x=540+(i-1)*330,D=300,w=D*W0*Z/(2*o.R)*.72;return k<=0?'':`<div ${ABS} style="left:${f1(x-D/2)}px;top:${f1(1010-D/2)}px;width:${D}px;height:${D}px;border-radius:50%;overflow:hidden;border:9px solid #FF6A42;box-sizing:border-box;box-shadow:0 24px 48px rgba(16,2,6,.5);opacity:${f3(clamp(k*2))};transform:translateY(${f1((1-k)*120)}px) scale(${f3(.5+.5*k)})"><img src="${IM('near'+i+'.webp')}" style="position:absolute;max-width:none;width:${f1(w*o.n[2])}px;left:${f1(D/2-9-(o.p[0]-o.n[0])*w)}px;top:${f1(D/2-9-(o.p[1]-o.n[1])*w*P0/W0)}px"></div>`;}).join('')
   +[0,1,2,3].map(j=>{const k=spr(t-.45-j*.09,.55,9),h=bump(t,1.05+j*.14,.3);return k<=0?'':`<div class="tag ${h>.25||j===3&&t>1.6?'o':'d'}" style="left:${f1(540+(j-1.5)*196)}px;top:1290px;width:150px;height:150px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;font-size:86px;transform:translate(-50%,-50%) translateY(${f1((1-k)*90)}px) scale(${f3((.5+.5*k)*(1+.1*h))});opacity:${f3(clamp(k*2))}">${j}</div>`;}).join('')+PILL('Сэтгэгдэлд бичээрэй',540,1480,54,spr(t-1,.55,9),'d')),
 ];}})();
 window.OVER=t=>{const N=['r1','r2','r3'],t0=at0('r1'),e=at0('score');if(t<t0||t>e+.3)return '';let i=2;while(i>0&&t<at0(N[i]))i--;const u=t-at0(N[i]),an=u>=RV[i]+.35,s=an?u-RV[i]-.35:u,k=spr(s,.58,12),o=clamp((t-t0)/.12)*(1-clamp((t-e)/.25));
  return `<div class="tag ${an?'o':'d'}" style="left:540px;top:418px;font-size:40px;padding:.44em .95em .48em;white-space:nowrap;opacity:${f3(o)};transform:translate(-50%,-50%) scale(${f3(.8+.2*k)})">${an?OKI+'Оллоо':(i+1)+'-р зураг'}</div>`;};
 return L;};}
