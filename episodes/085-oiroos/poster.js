// 085 «Ойроос харвал энэ юу вэ?» A quiz without a narrator (engine/quizreel.js): a thing of home under a magnifying glass; with the answer the glass flies away and the whole thing is seen.
// Sea buckthorn: 275 mg vitamin C in 100 g, orange 50 mg (pmc.ncbi.nlm.nih.gov/articles/PMC9763470). Felt is pressed, not woven. The golden drops on milk tea are melted butter.
// Pictures: our own models (real.py: Blender, light and wood: Poly Haven, CC0). The close picture is an exact part of the whole one: same camera, longer lens.
{const IM=f=>'../episodes/085-oiroos/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,{PILL,RV}=QUIZ;
const LX=540,LY=1150,LR=292;                                             // the opening of the glass
// things: file, how many times the close picture is larger, its point in the whole picture (share of the width from the middle), width and middle of the whole picture with the answer
const O=[['berry',10,-.020,.102,1240,540,1190],['buuz',5,0,.045,1120,540,1150],['boot',6,-.066,.222,1040,590,1204],['tea',7,-.094,.054,1180,540,1130]],AR=1083/1300;
const GLASS=(x,y,k,o=1,r=0)=>`<img src="${IM('loupe.webp')}" style="position:absolute;left:${f1(x-LR*2*k)}px;top:${f1(y-LR*2*k)}px;width:${f1(LR*4*k)}px;opacity:${f3(o)};transform:rotate(${f1(r)}deg);filter:drop-shadow(0 26px 30px rgba(16,2,6,.5))">`;
// one thing at the zoom s with its point at (x, y)
const AT=([f,Z,u,v,w],s,x,y)=>{const W0=w*s,m=W0/Z,o=clamp((s-1.25)/.6);return `<img src="${IM(f+'.webp')}" style="position:absolute;left:${f1(x-(.5+u)*W0)}px;top:${f1(y-(AR/2-v)*W0)}px;width:${f1(W0)}px">`+(o>0?`<img src="${IM('m-'+f+'.webp')}" style="position:absolute;left:${f1(x-m/2)}px;top:${f1(y-m/2)}px;width:${f1(m)}px;opacity:${f3(o)}">`:'');};
const INGLASS=(html,x,y,R,dark=1)=>`<div class="a" style="inset:0;clip-path:circle(${f1(R)}px at ${f1(x)}px ${f1(y)}px)"><div class="a" style="inset:0;background:rgba(40,10,14,${f3(.55*dark)})"></div>${html}<div class="a" style="left:${f1(x-R)}px;top:${f1(y-R)}px;width:${f1(2*R)}px;height:${f1(2*R)}px;border-radius:50%;opacity:${f3(dark)};box-shadow:inset 0 0 70px rgba(20,4,8,.6),inset 0 16px 34px rgba(255,240,225,.16);background:radial-gradient(ellipse 62% 38% at 36% 17%,rgba(255,246,236,.30),rgba(255,246,236,0) 70%)"></div></div>`;
const S0=i=>LR*2.08*O[i][1]/O[i][4];                                     // the close picture just fills the glass
const LOOK=(i,t,x=LX,y=LY)=>INGLASS(AT(O[i],S0(i)*(1+.16*Math.exp(-t*.55)),x,y),x,y,LR+2);
// t = time in the round, r = since the answer
const SHOW=(i,t,r)=>{const q=O[i],e=spr(t-.02,.72,7),x=LX+Math.sin(t*1.3)*5,y=LY+(1-e)*1000+Math.sin(t*1.7)*5;
 if(r<0)return LOOK(i,t,x,y)+GLASS(x,y,1,1,Math.sin(t*1.1)*1.2+(1-e)*-14);
 const f=eio(clamp(r/.78)),s=Math.exp(lerp(Math.log(S0(i)*(1+.16*Math.exp(-RV*.55))),0,f)),X=lerp(x,q[5]+q[2]*q[4],f),Y=lerp(y,q[6]-q[3]*q[4],f),R=LR+2+1500*eo(clamp(r/.5)),g=clamp(r/.5),b=1+.02*Math.sin(t*1.5)*f;
 return INGLASS(AT(q,s*b,X,Y+Math.sin(t*1.4)*6*f),x,y,R,1-clamp(r/.14))+STEAM(i,t,clamp((r-.55)/.8))+(g<1?GLASS(x-ei(g)*900,y+ei(g)*900,1+.9*g,1-clamp((g-.5)/.5),-30*g):'');};
// steam over the dumplings (out of their holes) and over the tea
const STEAM=(i,t,o)=>{const P={1:[[540,1096,330],[316,956,250],[752,956,250]],3:[[452,1030,260],[540,1010,330],[632,1032,280]]}[i];return !P||o<=0?'':`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;filter:blur(15px);opacity:${f3(o)}">${P.map(([x,y,h],j)=>[0,1,2,3].map(n=>{const q=(t*.30+n/4+j*.19)%1,w=t*1.2+n*1.9+j*2.3,g=10+34*q,X=x+Math.sin(w*.8)*26*q,Y=y-q*h,l=34+26*q;return `<path d="M${f1(X)} ${f1(Y)}c${f1(g*Math.sin(w))} ${f1(-l*.5)} ${f1(-g*Math.sin(w+.7))} ${f1(-l)} ${f1(g*.5*Math.sin(w+1.4))} ${f1(-l*1.6)}s${f1(-g*Math.sin(w+2.1))} ${f1(-l)} ${f1(g*.4*Math.sin(w+2.8))} ${f1(-l*1.5)}" stroke="#FFF6EC" stroke-width="${f1(16+40*q)}" fill="none" stroke-linecap="round" opacity="${f3(.52*Math.pow(Math.sin(Math.PI*q),.8))}"/>`;}).join('')).join('')}</svg>`;};
const Q=[['Чацаргана','С витамин жүржээс 5 дахин их'],['Бууз','Дээрх нүхээр нь уур гардаг'],['Эсгий гутал','Нэхдэггүй, шахаж хийдэг'],['Сүүтэй цай','Алтан дусал нь шар тос']];
window.EP=()=>QUIZREEL({ask:[['Ойроос нь харвал'],['Энэ юу вэ?',1]],hs:250,cy:1600,under:1,
hero:a=>(t,st)=>{const g=st?t:Math.max(0,t-CD()),p=Math.min(3.999,g/.62),i=st&&t>.5?Math.floor(p):0;return LOOK(i%4,1.2+g)+GLASS(LX,LY,1,1,Math.sin(t*1.1)*1.2);},
hook:{pop:[],hit:[]},
rounds:a=>Q.map(([n,f],i)=>({q:['Энэ юу вэ?',['Жижигхэн, шүүслэг','Цагаан сард заавал байдаг','Өвөл хөл дулаацуулдаг','Өглөө бүр уудаг'][i]],a:[n,f],c:(t,r)=>SHOW(i,t,r)}))})();}
