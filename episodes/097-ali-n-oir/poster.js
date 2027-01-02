// 097 «Аль нь ойр вэ?» A quiz without a narrator (engine/quizreel.js): round maps with their real heights, the city one stands in is the middle; a ring runs out from it and the threads show which city it meets first.
// Straight distances between the city centres (WGS84): Zamyn-Uud – Beijing 564, Ulaanbaatar 607; Murun – Irkutsk 413, Ulaanbaatar 532; Dalanzadgad – Ulaanbaatar 521, Hohhot 676; Choibalsan – Seoul 1 545, Ulgii 1 810 km.
// Maps: heights USGS, Mapzen Terrain Tiles; border of Mongolia: Natural Earth (public domain); real.py prints the places of the pins.
{const IM=f=>'../episodes/097-ali-n-oir/img/'+f,ABS='class="a"',{PILL,RV}=QUIZ,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05;
const PW=1050,PH_=PW*.7818,PX=540-PW/2,PY=742,UNIT=PW*.2682;                                      // the picture on the page; one unit of the scene in pixels
// city one stands in, the two others; pins: heads and feet [left, top] of the picture; radius of the map in km
const Q=[
 {from:'Замын-Үүд',ask:'Замын-Үүдээс',to:['Улаанбаатар','Бээжин'],km:[607,564],rad:760,hit:1,say:['Бээжин','Улаанбаатараас 43 км ойр'],p:[[.5,.3941],[.2942,.1821],[.7522,.6112],[.5,.4657]]},
 {from:'Мөрөн',ask:'Мөрөн хотоос',to:['Улаанбаатар','Эрхүү'],km:[532,413],rad:675,hit:1,say:['Эрхүү','Улаанбаатараас 119 км ойр'],p:[[.5,.3933],[.8557,.4881],[.6793,.2384],[.5,.4601]]},
 {from:'Даланзадгад',ask:'Даланзадгадаас',to:['Хөх хот','Улаанбаатар'],km:[676,521],rad:850,hit:1,say:['Улаанбаатар','Энэ удаа нийслэл ойр'],p:[[.5,.3924],[.8496,.5179],[.5927,.1983],[.5,.4588]]},
 {from:'Чойбалсан',ask:'Чойбалсан хотоос',to:['Өлгий','Сөүл'],km:[1810,1545],rad:2250,hit:1,say:['Сөүл','Өлгийгөөс 265 км ойр'],p:[[.5,.3904],[.1493,.329],[.7414,.5803],[.5,.4709]]}];
const KM=n=>n>999?`${Math.floor(n/1000)} ${String(n%1000).padStart(3,'0')}`:String(n),AT=([u,v])=>[PX+u*PW,PY+v*PH_];
const PIC=(f,o=1,css='')=>o<=.004?'':`<div ${ABS} style="left:${f1(PX)}px;top:${PY}px;width:${PW}px;height:${f1(PH_)}px;background:url(${IM(f+'.webp')}) 0 0/100% 100% no-repeat;opacity:${f3(o)};${css}"></div>`;
// labels stand over the heads; dx, dy move one aside where two would touch
const LAB=(q,i,tx,k,c,fs)=>{const [x,y]=AT(q.p[i]),[dx,dy]=(q.d||[])[i]||[0,0];const hw=tx.length*fs*.285+46;return PILL(tx,clamp(x+dx,hw+22,1058-hw),y-58+dy,fs,k,c);};
const MAP=(i,k,r,lab=1)=>{const q=Q[i],w=clamp(k*2),v=q.km[q.hit]/.52,rho=Math.max(0,r)*v,px=rho*1.7/q.rad*UNIT,[hx,hy]=AT(q.p[0]),[fx,fy]=AT(q.p[3]),meet=j=>r>0?spr(r-q.km[j]/v,.55,10):0,far=1-q.hit;
 const ring=(d,o)=>{const u=px-d;return r<=0||u<=0?'':`<ellipse cx="${f1(fx)}" cy="${f1(fy)}" rx="${f1(u)}" ry="${f1(u*.655)}" fill="none" stroke="#FFE9D8" stroke-width="${f1(7-2*clamp(u/400))}" opacity="${f3(o*clamp(1.25-u/(UNIT*1.62)))}"/>`;};
 return `<div ${ABS} style="left:0;top:0;width:1080px;height:1920px;opacity:${f3(w)};transform:translateY(${f1((1-k)*240)}px) scale(${f3(.9+.1*k)});transform-origin:540px 1180px">`+PIC('r'+(i+1))+(r>0?PIC('r'+(i+1)+'t',1,`clip-path:ellipse(${f1(px)}px ${f1(px*.655)}px at ${f1(hx-PX)}px ${f1(hy-PY)}px)`):'')
  +`<svg ${ABS} style="left:0;top:0;overflow:visible" width="1" height="1">${ring(0,.95)+ring(70,.5)}</svg>`
  +(lab?LAB(q,0,q.from,1,'o',40)+[0,1].map(j=>{const m=meet(j);return LAB(q,j+1,m>.02?`${q.to[j]} · ${KM(q.km[j])} км`:q.to[j],m>.02?.8+.2*m:1,j===q.hit&&m>.02?'o':'d',j===q.hit&&m>.02?46:42);}).join(''):'')+'</div>';};
window.EP=()=>QUIZREEL({ask:[['Замын-Үүдээс'],['Аль нь ойр вэ?',1],['Улаанбаатар уу, Бээжин үү?']],hs:190,cy:1612,max:190,tease:'4 асуулт. Хэдийг таах вэ?',cred:'Газрын зураг: USGS, Mapzen, Natural Earth',
hero:a=>(t,st)=>{const g=t-CD();return MAP(0,st?1:spr(g+.6,.72,8),-1);},
hook:{pop:[],hit:[]},
rounds:a=>Q.map((q,i)=>({q:['Аль нь ойр вэ?',q.ask],a:q.say,c:(t,r,d)=>MAP(i,i?spr(t-.02,.72,7):1,r)}))})();}
