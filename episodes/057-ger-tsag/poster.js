// 057 The ger as a sundial. Photos and voice from L020 / L022; the plan in s2 is drawn over a photo of a felt rug.
{const H='../episodes/L020-mongol-ger/img/',CX=540,CY=1122,GR=286;
// plan of a ger, north up, door at the bottom; g = 0 west (morning) … 1 east (evening)
const PLAN=(t,g,on)=>{const k=spr(t-.02,.76,6.5),a=Math.PI*(1-g),x=CX+Math.cos(a)*176,y=CY-Math.sin(a)*176,v=clamp(on);
 return `<div class="a" style="inset:0;transform-origin:${CX}px ${CY}px;transform:translateY(${f1((1-k)*900)}px)">
 <div class="a" style="left:${CX-GR-26}px;top:${CY-GR-26}px;width:${2*GR+52}px;height:${2*GR+52}px;border-radius:50%;background:linear-gradient(160deg,#FFF6EF,#D9B9A4);box-shadow:0 50px 80px rgba(20,4,8,.6)"></div>
 <div class="a" style="left:${CX-GR}px;top:${CY-GR}px;width:${2*GR}px;height:${2*GR}px;border-radius:50%;overflow:hidden;background:#1B0B10"><img class="a" src="${H}felt.jpg" style="left:-150px;top:-12px;height:608px;filter:brightness(.62) sepia(.25)"><div class="a" style="inset:0;border-radius:50%;box-shadow:inset 0 0 110px rgba(20,4,8,.85),inset 0 24px 40px rgba(20,4,8,.6)"></div>
 <div class="a" style="left:${f1(x-CX+GR-105)}px;top:${f1(y-CY+GR-105)}px;width:210px;height:210px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,244,214,${f3(.98*v)}) 0 52%,rgba(255,214,140,${f3(.6*v)}) 68%,transparent);mix-blend-mode:screen;filter:blur(5px)"></div><div class="a" style="left:${f1(x-CX+GR-210)}px;top:${f1(y-CY+GR-210)}px;width:420px;height:420px;background:radial-gradient(closest-side,rgba(255,196,120,${f3(.5*v)}),transparent);mix-blend-mode:screen"></div></div>
 ${SVG(`<path d="M${CX} ${CY}L${f1(x)} ${f1(y)}" stroke="#FFE9C4" stroke-width="120" stroke-linecap="round" opacity="${f3(.13*v)}" style="filter:blur(14px)"/><circle cx="${CX}" cy="${CY+8}" r="52" fill="rgba(20,4,8,.55)"/><circle cx="${CX}" cy="${CY}" r="46" fill="#33191C"/><circle cx="${CX}" cy="${CY}" r="30" fill="#E4401C"/><circle cx="${CX}" cy="${CY}" r="17" fill="#FFB56B"/><rect x="${CX-66}" y="${CY+GR-16}" width="132" height="52" rx="12" fill="#E4401C"/><text x="${CX}" y="${CY+GR+20}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="31" fill="#fff">Хаалга</text>`)}
 </div>`;};
window.EP=()=>PHOTOREEL({q:'Монгол гэр бол том',h:'Нарны цаг',hs:270,cred:'Sergio Tittarini · CC BY 2.0',
hero:a=>(t,st)=>a.PC(H+'herder.jpg',t,{st0:st,y:1110,h:690,z0:1.12,z1:1.24,at:'42% 60%',po:'40% 55%'}),
tags:(t,at,st0)=>TG('Цаггүйгээр',290,1665,56,'d',t,at,{st0,ph:1})+TG('Цаг мэддэг',780,1665,56,'o',t,at+(st0?0:.05),{st0,ph:2}),
scenes:a=>[
a.Z('s1',{pop:[a.W('s1','урагшаа')]},t=>a.HD(t,[[0,'Хаалга','Гэрийн'],[a.W('s1','урагшаа')-.08,'Урагшаа','Хаалга нь нар луу хардаг']])+a.PC(H+'setup.jpg',t,{at:'44% 50%',z0:1.25,z1:1.45,po:'36% 50%'})+CRED('NuclearApples · CC BY-SA 4.0')),
a.Z('s2',{pop:[a.W('s2','өглөө'),a.W('s2','үд'),a.W('s2','орой')]},t=>{const m=a.W('s2','өглөө')-.1,n=a.W('s2','үд')-.1,e=a.W('s2','орой')-.1,u=a.W('s2','өдөржин'),g=t<u?.02+.48*eio(clamp((t-n+.35)/.7))+.48*eio(clamp((t-e+.35)/.7)):.98-.96*eio(clamp((t-u)/.6))+.96*eio(clamp((t-u-.7)/1.5));
 return a.HD(t,[[0,'Тооно','Гэрэл орох нүх'],[m,'Өглөө','Гэрлийн толбо баруун талд'],[n,'Үд дунд','Гэрлийн толбо хойморт'],[e,'Орой','Гэрлийн толбо зүүн талд'],[u,'Өдөржин','Аажмаар тойрон нүүнэ']],{max:250})+PLAN(t,g,(t-m+.5)/.4)
 +TG('Баруун',168,1130,44,g<.25&&t>m?'o':'d',t,.35,{r:0})+TG('Хоймор',540,828,44,g>.25&&g<.75?'o':'d',t,.42,{r:0})+TG('Зүүн',912,1130,44,g>.75?'o':'d',t,.49,{r:0})+CRED('Rob Oo · CC BY 2.0 · дээрээс харсан бүдүүвч');}),
a.Z('s3',{pop:[a.W('s3','цагийг')]},t=>a.HD(t,[[0,'Малчид','Гэрлийг хараад'],[a.W('s3','цагийг')-.08,'Хэдэн цаг?','Ойролцоогоор мэддэг байсан'],],{max:250})+a.PC('../episodes/L022-mongol-mori/img/ger-interior.jpg',t,{at:'20% 80%',z0:1.35,z1:1.75,po:'12% 92%'})+CRED('Bernard Gagnon · CC0')),
]})();}
