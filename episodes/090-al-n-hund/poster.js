// 090 «Аль нь хүнд вэ?» A quiz without a narrator (engine/quizreel.js): one brass balance, two pans in every round. While counting the beam only trembles; with the answer the heavier side sinks and the names turn into weights.
// Facts: 1 l of water 1000 g, 1 l of ice 917 g (water grows by 9 % when it freezes); 20 quadrillion ants, together about a fifth of the biomass of all people (Schultheiss et al., PNAS 2022), 20e15 / 8e9 people = 2.5 million each;
// an ordinary fair-weather cloud of 1 km3 holds about 500 t of water = 100 elephants (USGS, EarthDate). Pictures: real.py (Blender with Poly Haven light; the elephant is a Poly Haven model).
{const IM=f=>'../episodes/090-al-n-hund/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,{PILL,OKI}=QUIZ,f2=v=>v.toFixed(2),RAD=Math.PI/180;
const X0=540,Y0=886,U=302,ABS='class="a"';                                // the pivot of the beam; one unit of real.py = U pixels
const R=[
 {p:['wool','gold'],n:['Ноос','Алт'],v:['1 кг','1 кг'],w:-1,h:'Нэг кг ноос уу, нэг кг алт уу?',a:['Адилхан','Хоёулаа яг нэг килограмм'],g:'Овор нь л өөр'},
 {p:['water','icy'],n:['Ус','Мөс'],v:['1000 г','917 г'],w:0,h:'Нэг литр ус уу, нэг литр мөс үү?',a:['Ус','Мөс болохдоо 9 хувь тэлдэг'],g:'Тиймээс мөс хөвдөг'},
 {p:['ants','people'],n:['Шоргоолж','Хүн'],v:['20 000 их наяд','8 тэрбум'],w:1,h:'Бүх шоргоолж уу, бүх хүн үү?',a:['Хүн','Нэг хүнд 2,5 сая шоргоолж ноогдоно'],g:'Хүн 5 дахин хүнд'},
 {p:['cloud','elephant'],n:['Үүл','Заан'],v:['500 тонн','5 тонн'],w:0,h:'Нэг үүл үү, нэг заан уу?',a:['Үүл','Агаарт хөвдөг 500 тонн ус'],g:'Нэг үүл = 100 заан'}];
// how far the beam leans (degrees, + = the right side sinks): a slow trembling, then the answer
const LEAN=(q,t,r)=>{const i=1.5*Math.sin(t*1.7)+.7*Math.sin(t*2.9+1);return r<0?i:lerp(i*Math.exp(-1.6*r),q.w<0?0:q.w?13.5:-13.5,q.w<0?clamp(r*1.5):spr(r,.36,5.2));};
const BAL=(i,t,r,st)=>{const q=R[i],a=LEAN(q,t,r),c=Math.cos(a*RAD),s=Math.sin(a*RAD),v=r<0?0:(LEAN(q,t,r)-LEAN(q,t-.04,Math.max(0,r-.04)))/.04,e=j=>st?1:spr(t-.02-j*.09,.72,7);
 const hook=j=>{const d=j?1:-1;return [X0+U*(d*c-.102*s),Y0+U*(d*s+.102*c)];};
 const pan=j=>{const [x,y]=hook(j),w=1.5*U,h=w*740/750,o=h/2-(1.048-.47)*.9816*U,k=e(j),sw=clamp(-v*.07,-7,7)+(1-k)*(j?-26:26)+.9*Math.sin(t*1.9+j*2.2);
  return `<div ${ABS} style="left:${f1(x-w/2+(1-k)*(j?760:-760))}px;top:${f1(y-o)}px;width:${f1(w)}px;height:${f1(h)}px;transform-origin:50% ${f1(o)}px;transform:rotate(${f2(sw)}deg);filter:drop-shadow(0 26px 22px rgba(24,4,8,.34))"><img src="${IM(q.p[j]+'.webp')}" style="width:100%"></div>`;};
 const name=j=>{const [x,y]=hook(j),win=r>=0&&(q.w<0||j===q.w),k=st?1:spr(t-.22-j*.09,.58,10);return PILL(r<0?q.n[j]:(win&&q.w>=0?OKI:'')+q.v[j],clamp(x,j?0:214,j?866:1080),y+402,r<0?50:52,r<0?k:.72+.28*spr(r-.05*j,.5,11),win?'o':'d');};
 return `<img src="${IM('stand.webp')}" ${ABS} style="left:${f1(X0-.95*U)}px;top:${f1(Y0+.86*.9816*U-.95*U*1000/850)}px;width:${f1(1.9*U)}px">`+pan(0)+pan(1)
  +`<img src="${IM('beam.webp')}" ${ABS} style="left:${f1(X0-1.12*U)}px;top:${f1(Y0-1.12*U*640/1120)}px;width:${f1(2.24*U)}px;transform:rotate(${f2(a)}deg);filter:drop-shadow(0 16px 12px rgba(24,4,8,.34))">`+name(0)+name(1)
  +(r<.45?'':PILL(q.g,540,1596,64,spr(r-.45,.5,10),'d'));};
window.EP=()=>QUIZREEL({ask:[['Нэг үүл үү, нэг заан уу?'],['Аль нь хүнд вэ?',1]],hs:215,cy:1596,tease:'4 асуулт. Хэдийг нь таах вэ?',
hero:a=>(t,st)=>BAL(3,st?t:t-CD(),-1,1),
hook:{pop:[],hit:[]},
rounds:a=>R.map((q,i)=>({q:['Аль нь хүнд вэ?',q.h],a:q.a,c:(t,r)=>BAL(i,t,r)}))})();}
