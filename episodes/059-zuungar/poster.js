// 059 Why the Zuungar ("left hand") state lay in the west. Voice from L016. The state's area is a soft glow, not a border.
{const M9=MAPREEL({zg:[83,45.6],hh:[103.5,47.4]}),RL9='Газрын зураг: Natural Earth, SRTM · байршил ойролцоо';
const ZC=[592,470,1.04],BASE9=(c,t,o=.75)=>M9.map(c)+M9.glow(c,'zg',225,o*(1.05+.12*Math.sin(t*2.2)),'255,138,60');
const ARW=(x0,x1,y,q,col)=>{if(q<=0)return '';const e=eo(clamp(q)),x=lerp(x0,x1,e),s=Math.sign(x1-x0);return `<g stroke="${col}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M${f1(x0)} ${y}H${f1(x)}M${f1(x-s*42)} ${y-42}L${f1(x)} ${y}L${f1(x-s*42)} ${y+42}"/></g>`;};
window.EP=()=>PHOTOREEL({q:'«Зүүн гар» улс яагаад',h:'Баруун талд?',hs:230,cred:RL9,
hero:a=>(t,st)=>{const c=ZC;return BASE9(c,t+1)+SVG(M9.dot(c,'zg',st?t+9:t,0,1))+M9.lb(c,'zg','Зүүнгар',0,-92,'o',t,0,{st0:1,fs:56})+M9.lb(c,'hh','Халх Монгол',0,0,'d',t,0,{st0:1,ph:1,fs:50});},
tags:()=>'',
scenes:a=>[
a.Z('s1',{pop:[a.W('s1','мандах'),a.W('s1','жаргах')]},t=>{const z=a.W('s1','зүүн')-.1,b=a.W('s1','баруун')-.1;
 // seen from behind, facing south: the left hand points east, so on this south-up view the sun rises on the left
 return a.HD(t,[[0,'Урагшаа хар','Монгол хүн зүгээ ингэж олдог'],[z,'Зүүн гар','Нар мандах зүг: дорно'],[b,'Баруун гар','Нар жаргах зүг: өрнө']],{max:250})+a.PC('../episodes/L022-mongol-mori/img/steppe-khangai.jpg',t,{z0:1.04,z1:1.1,over:`<div class="a" style="inset:0;background:linear-gradient(90deg,rgba(255,176,70,${f3(.62*clamp((t-z)/.4)*(1-.55*clamp((t-b)/.4)))}),transparent 48%,transparent 52%,rgba(228,64,28,${f3(.66*clamp((t-b)/.4))}))"></div>`})
 +SVG(ARW(470,150,1080,(t-z)/.5,'#FFE1A8')+ARW(610,930,1080,(t-b)/.5,'#FF8A5C')+`<g stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${f3(clamp(t/.4))}"><path d="M540 1010V${f1(1010-150*eo(clamp((t-.15)/.5)))}"/>${t>.5?'<path d="M498 902L540 860L582 902"/>':''}</g><circle cx="540" cy="1080" r="34" fill="#fff"/><circle cx="540" cy="1080" r="17" fill="#E4401C"/>`,'filter:drop-shadow(0 12px 12px rgba(20,4,8,.6))')+TG('Урд',670,900,46,'d',t,.4,{r:0})+TG('Зүүн гар',220,1220,54,'o',t,z+.25,{r:0,ph:1})+TG('Баруун гар',850,1220,54,'d',t,b+.25,{r:0,ph:2})+CRED('Asienreisender · CC BY-SA 4.0');}),
a.Z('s2',{pop:[a.W('s2','зүүн'),a.W('s2','зүүнгар')]},t=>{const n=a.W('s2','зүүн')-.1,g=a.W('s2','зүүнгар')-.1,c=M9.go(ZC,M9.cam('zg',1.32,150,10),t/1.4);
 return a.HD(t,[[0,'Ойрад','Баруун Монголчуудын холбоо'],[n,'Зүүн гар','Ойрадын холбооны'],[g,'Зүүнгар','Тиймээс нэр нь']],{max:260})+BASE9(c,t)+SVG(M9.dot(c,'zg',t+9,0,1))+M9.lb(c,'zg',t<g?'Ойрад':'Зүүнгар',0,-92,'o',t,0,{st0:1,fs:60})+CRED(RL9);}),
a.Z('s3',{pop:[a.W('s3','халхаас')],hit:[a.W('s3','таарна')]},t=>{const h=a.W('s3','халхаас')-.1,m=a.W('s3','таарна')-.7,c=M9.go(M9.cam('zg',1.32,150,10),ZC,t/1.4);
 return a.HD(t,[[0,'Баруун тал','Ойрадууд амьдардаг газар'],[a.W('s3','зүүн')-.08,'Зүүн гар нь','Тиймээс Ойрадын'],[h,'Халхаас харахад','Гэтэл'],[m,'Баруун талд','Яг л']],{max:230})+BASE9(c,t)+SVG(M9.ln(c,'hh','zg',t<h?0:(t-h)/.9,'#FFD23F',13)+M9.dot(c,'zg',t+9,0,1)+M9.dot(c,'hh',t,h-.1))+M9.lb(c,'zg','Зүүнгар',0,-92,'o',t,0,{st0:1,fs:56})+M9.lb(c,'hh','Халх Монгол',10,86,'d',t,.6,{ph:1,fs:50})+CRED(RL9);}),
]})();}
