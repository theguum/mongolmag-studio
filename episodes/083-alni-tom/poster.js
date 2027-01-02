// 083 «Аль нь том бэ?» A quiz without a narrator (engine/quizreel.js). While the count runs both pieces look equally big; with the answer they take their true size, both in the same scale.
// Areas: lake Khuvsgul 2 760, Luxembourg 2 586; Khuvsgul province 100 629, Iceland 103 000 (CIA); Ulaanbaatar 4 704, Greater London 1 572; Mongolia 1 564 116, France (in Europe) 543 940 + Germany 357 588 + Spain 505 990 = 1 407 518 km².
// Pictures: wooden pieces cut along true outlines (engine/shapes.py: Natural Earth, public domain; Ulaanbaatar: OpenStreetMap), lit in Blender with Poly Haven light.
{const IM=f=>'../episodes/083-alni-tom/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,{PILL,OKI,RV}=QUIZ;
// piece: file, height/width of the picture, km across the picture, width while the count runs, middle (x, y) now and with the answer
const P={nuur:['nuur',1000/600,92.2],lux:['lux',1000/600,68.8],khu:['khuvsgul',.84,631.8],ice:['iceland',.84,610.5],ub:['ub',.84,195.2],lon:['london',.84,75.2],mon:['mongolia',1000/1100,2969.2],trio:['trio',1000/1100,2678.2]};
const OBJ=(k,x,y,w,css='')=>{const [f,ar]=P[k],h=w*ar;return `<img src="${IM(f+'.webp')}" style="position:absolute;left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;${css}">`;};
// a pair: who, names, areas, winner (0 left, 1 right), widths while counting, km for one pixel with the answer, places
const R=[
 {p:['nuur','lux'],n:['Хөвсгөл нуур','Люксембург'],v:['2 760 км²','2 586 км²'],w:0,q:[430,390],s:.224,x:[285,785],X:[285,785],a:['Хөвсгөл нуур','Бүтэн улсаас том']},
 {p:['khu','ice'],n:['Хөвсгөл аймаг','Исланд улс'],v:['100 600 км²','103 000 км²'],w:1,q:[580,580],s:1.09,x:[280,798],X:[278,800],a:['Исланд','Бараг тэнцүү, ялимгүй том нь']},
 {p:['ub','lon'],n:['Улаанбаатар','Лондон'],v:['4 704 км²','1 572 км²'],w:0,q:[570,470],s:.27,x:[276,812],X:[372,862],a:['Улаанбаатар','3 дахин том нь']},
 {p:['mon','trio'],n:['Монгол','Франц + Герман<br>+ Испани'],v:['1,56 сая км²','1,41 сая км²'],w:0,q:[640,640],s:4.25,x:[290,800],X:[318,812],a:['Монгол','Гурвууланг нь нийлүүлснээс том']}];
const Y=1110,NY=1424,NF=[46,46];
// t = time in the round, r = since the answer
const PAIR=(i,t,r,st)=>{const q=R[i],z=r<0?0:spr(r,.62,7.5),k=st?1:[0,1].map(j=>spr(t-.02-j*.09,.72,7));
 return [0,1].map(j=>{const o=P[q.p[j]],w0=q.q[j],w1=o[2]/q.s,w=lerp(w0,w1,z),win=j===q.w,e=st?1:k[j],x=lerp(q.x[j],q.X[j],z)+(1-e)*(j?700:-700),sw=Math.sin(t*1.1+j*2)*5;
  return OBJ(q.p[j],x,Y+sw,w*(win?1+.03*z:1),win||r<0?'':`filter:brightness(${f3(1-.38*clamp(z))})`);}).join('')
 +[0,1].map(j=>{const win=j===q.w,e=st?1:spr(t-.22-j*.09,.58,10),x=lerp(j?795:285,q.X[j],clamp(z)),two=q.n[j].includes('<br>'),fs=two?42:NF[j];
  return PILL(r<0?q.n[j]:(win?OKI:'')+q.v[j],x,NY,r<0?fs:54,r<0?e:.72+.28*spr(r-.05*j,.5,11),r>=0&&win?'o':'d',two&&r<0?'line-height:1.14;text-align:center;':'');}).join('');};
window.EP=()=>QUIZREEL({ask:[['Монгол уу, гурван улс уу?'],['Аль нь том бэ?',1]],hs:230,cy:1590,tease:'4 асуулт. Хэдийг нь таах вэ?',cred:'Газрын зураг: Natural Earth, © OpenStreetMap',
hero:a=>(t,st)=>{const g=st?t:t-CD();return PAIR(3,g,-1,1);},
hook:{pop:[],hit:[]},
rounds:a=>R.map((q,i)=>({q:['Аль нь том бэ?',''],a:q.a,c:(t,r)=>PAIR(i,t,r)}))})();}
