// 086 «Үнэн үү, худал уу?» A quiz without a narrator (engine/quizreel.js): four things everybody has heard; two buttons, 3-2-1, the right one lights up.
// Rice: Apple itself says not to put a wet iPhone in rice, small particles could damage it (support.apple.com, cbsnews.com 2024). Honey in a closed jar keeps (smithsonianmag.com).
// Cattle do not see red as we do; the moving cloth makes the bull charge (ohioline.osu.edu/factsheet/1029). Diamond is pure carbon and burns in air from about 850 °C (wtamu.edu/~cbaird).
// Pictures: our own models (real.py: Blender, light and wood: Poly Haven, CC0). Closed jar and hot stone = the same camera, another state.
{const IM=f=>'../episodes/086-unen-khudal/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,{RV,OKI}=QUIZ,PY=1500;
// a whole picture: w = width, (x, y) = its middle, h = height / width
const PIC=(f,w,h,x,y,css='')=>`<img src="${IM(f)}" style="position:absolute;left:${f1(x-w/2)}px;top:${f1(y-w*h/2)}px;width:${f1(w)}px;${css}">`;
// the two buttons; r = seconds since the answer
const PICK=(t,r,ok)=>['Үнэн','Худал'].map((w,j)=>{const k=spr(t-.1-j*.08,.6,10),on=r>=0&&(j===0)===ok,off=r>=0&&!on,z=on?spr(r,.42,11):0,g=on?clamp(r/.18):0,x=540+(j?1:-1)*(300-30*g);if(k<=0)return '';
 return `<div class="tag ${on?'o':'d'}" style="left:${f1(x)}px;top:${PY}px;width:${f1(344+62*g)}px;padding:.34em 0 .4em;display:flex;align-items:center;justify-content:center;box-sizing:border-box;font-size:74px;white-space:nowrap;opacity:${f3(clamp(k*2)*(off?1-.62*clamp(r/.25):1))};transform:translate(-50%,-50%) translateY(${f1((1-k)*120)}px) scale(${f3((.6+.4*k)*(1+.10*z)*(off?1-.06*clamp(r/.25):1))})">${on?OKI:''}${w}</div>`;}).join('');
const GLOW=(x,y,w,h,c,o)=>o<=0?'':`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;opacity:${f3(o)};background:radial-gradient(closest-side,${c},rgba(0,0,0,0))"></div>`;
const IN=t=>spr(t-.02,.72,7);
// 1 the phone in the bowl of rice: it is the picture of the first frame; w in px
const RICE=(t,w,y,r=-1)=>{const s=r>=0?Math.sin(r*62)*9*Math.exp(-r*4.5):0;return PIC('rice.webp',w,1,540+s,y+Math.sin(t*1.4)*3,'');};
const SHOW=[
 (t,r)=>{const e=eio(clamp(t/.55));return RICE(t,lerp(860,775,e),lerp(1246,1184,e),r);},
 (t,r)=>{const e=IN(t),y=1164+(1-e)*1000,c=clamp(r/.16),b=1+.13*spr(r,.5,10);
  return GLOW(500,1180,900,620,'rgba(255,190,80,.42)',e*(.35+.65*clamp(r/.5)))+(c<1?PIC('honey.webp',620,1000/1100,606,y,`opacity:${f3(r<0?1:1-c)}`):'')+(r>=0?`<div class="a" style="inset:0;transform-origin:540px 1436px;transform:scale(${f3(b)})">${PIC('honey2.webp',620,1000/1100,606,y,`opacity:${f3(eo(clamp(r/.12)))}`)}</div>`:'');},
 (t,r)=>{const e=IN(t),e2=spr(t-.14,.72,7),f=Math.floor(t*(r<0?7:11))%8,sw=Math.sin(t*(r<0?2.2:3.4))*(r<0?3:5),q=clamp(r/.5),go=r<0?0:34*eo(clamp(r/.35))*Math.exp(-Math.max(0,r-.35)*1.2);
  const cl=(css)=>`<div style="position:absolute;left:${f1(722+(1-e2)*700)}px;top:862px;width:330px;height:${f1(330*700/520)}px;transform-origin:50% 14%;transform:rotate(${f1(sw)}deg);background:url(${IM('cloth.webp')}) ${f1(f%4/3*100)}% ${Math.floor(f/4)*100}%/400% 200%;${css}"></div>`;
  return PIC('bull.webp',780,960/1200,388-(1-e)*1000+go,1168)+cl('')+(r>.9?cl(`filter:hue-rotate(215deg) brightness(1.25) saturate(.75);opacity:${f3(eio(clamp((r-.9)/.4)))}`):'');},
 (t,r)=>{const e=IN(t),y=1118+(1-e)*1000+Math.sin(t*1.5)*7,h=eio(clamp((r-.05)/.7)),fl=.86+.14*Math.sin(t*17)*Math.sin(t*7.3+1);
  return GLOW(540,y+40,1180,760,'rgba(255,96,24,.62)',h*fl)+PIC('diamond.webp',900,.8,540,y,h>0?`opacity:${f3(1-clamp((h-.4)/.6))}`:'')+(h>0?PIC('dhot.webp',900,.8,540,y,`opacity:${f3(eo(h))}`):'')
   +(h>0?`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;opacity:${f3(h)}">${Array.from({length:26},(_,i)=>{const p=(t*(.34+.3*rnd(i))+rnd(i+40))%1,x=540+(rnd(i+80)-.5)*560+Math.sin(t*2.2+i)*16,yy=y+150-p*430;return `<circle cx="${f1(x)}" cy="${f1(yy)}" r="${f1((2.2+3.4*rnd(i+9))*(1-.55*p))}" fill="${i%3?'#FFB45A':'#FF7A33'}" opacity="${f3(Math.sin(Math.PI*p))}"/>`;}).join('')}</svg>`:'');},
];
const Q=[['Норсон утсыг\nбудаа хатаана',0,'Apple өөрөө «бүү хий» гэдэг'],['Зөгийн бал\nмууддаггүй',1,'Битүү таглавал муудахгүй'],['Улаан өнгө бухыг\nуурлуулдаг',0,'Хөдөлгөөн нь уурлуулдаг'],['Алмаз\nшатдаг',1,'Цэвэр нүүрстөрөгч тул']];
window.EP=()=>QUIZREEL({ask:[['Норсон утсыг будаа хатаана'],['Үнэн үү?',1],['Худал уу?',1]],hs:166,cy:PY,teasey:1590,askend:'Үнэн үү?',max:215,
hero:a=>(t,st)=>RICE(t,860,1246),
hook:{pop:[],hit:[]},
rounds:a=>Q.map(([s,ok,f],i)=>({q:[s,'Үнэн үү, худал уу?'],qmax:138,a:[ok?'Үнэн':'Худал',f],c:(t,r)=>SHOW[i](t,r)+PICK(t,r,!!ok)}))})();}
