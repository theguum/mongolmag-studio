// L002s — 9:16 summary of "Мөнгө хэвлээд ядуурлыг арилгаж болохгүй гэж үү?"
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',MN='496',ZW='716';
const bbx=([[a,b],[c,d]])=>({type:'Feature',geometry:{type:'MultiPoint',coordinates:[[a,b],[c,d],[a,d],[c,b]]}});
function MAP(box,rect,fills){
  const P=d3.geoMercator().fitExtent([[rect[0],rect[1]],[rect[0]+rect[2],rect[1]+rect[3]]],bbx(box)),path=d3.geoPath(P);let s='',top='';
  for(const f of C50){const st=fills[f.id],d=path(f);if(!d)continue;
    if(st)top+=`<path d="${d}" fill="${RED}" fill-opacity="${st.op??1}" stroke="#fff" stroke-width="2" style="filter:drop-shadow(0 0 ${st.glow||0}px ${RED})"/>`;
    else s+=`<path d="${d}" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.22)" stroke-width=".8"/>`;}
  return {P,svg:`<svg class="a" style="left:0;top:0;clip-path:inset(${rect[1]}px ${1080-rect[0]-rect[2]}px ${1920-rect[1]-rect[3]}px ${rect[0]}px round 40px)" width="1080" height="1920">${s+top}</svg>`};
}
const NOTE=(x,y,w,rot=0,op=1,lbl='₮')=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${w*.46}px;transform:rotate(${rot}deg);opacity:${op};border-radius:${w*.04}px;background:linear-gradient(135deg,#f3efe6,#cfc6b4);box-shadow:0 8px 24px rgba(0,0,0,.45),inset 0 0 0 ${w*.02}px rgba(160,20,20,.55);display:flex;align-items:center;justify-content:center;color:#9e1010;font-weight:800;font-size:${w*.22}px">${lbl}</div>`;
const BREAD=(x,y,s,op=1)=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1;opacity:${op}">🍞</div>`;
const BIG=(t,x,y,txt,fs,c='#fff')=>`<div class="a bd" style="left:${x}px;top:${y}px;font-size:${fs}px;line-height:1;color:${c};${ap(t/0.4)}">${txt}</div>`;

Object.assign(scenes,{
hook(t,d,si){
  const ts=W(si,'сая'),ty=W(si,'ядуурал');let h='';
  for(let i=0;i<12;i++){const p=((t*0.3+i/12)%1);h+=NOTE(80+((i*197)%760),lerp(1380,1780,p),230,Math.sin(i*1.7+t)*28,Math.sin(p*Math.PI)*.85*eo(t/0.8));}
  h+=TITLE(t,84,330,[['Хүн бүрт','lt',64,'',0.1],['САЯ ₮','bd',170,`color:${RED}`,ts-0.3],['хэвлээд өгвөл?','lt',64,'',ts+0.4]]);
  if(ty)h+=pill(84,930,'Ядуурал алга болох уу?',(t-ty)/0.4);
  return h;
},
paper(t,d,si){
  const te=W(si,'эрхийн');
  let h=TITLE(t,84,330,[['Мөнгө','lt',64,'',0],['БАЯЛАГ БИШ','bd',130,'',0.4]]);
  h+=NOTE(300,640,460,-6,eo((t-0.6)/0.5));
  if(te)h+=`<div class="a" style="left:84px;top:950px;${ap((t-te)/0.4)}"><span class="lt" style="font-size:52px">= </span><span class="bd" style="font-size:84px;color:${RED}">ЭРХИЙН БИЧИГ</span></div>`;
  [['🍞',0],['🏠',1],['💊',2]].forEach(([e,i])=>h+=`<div class="a" style="left:${200+i*240}px;top:1380px;font-size:130px;line-height:1;${ap((t-te-0.5-i*0.2)/0.4)}">${e}</div>`);
  return h;
},
double(t,d,si){
  const tn=W(si,'нэг'),ti=W(si,'инфляц');let h='';
  h+=`<div class="a bd" style="left:84px;top:330px;font-size:96px;line-height:1.1;${ap(t/0.4)}">2× МӨНГӨ</div>`;
  for(let i=0;i<20;i++)h+=NOTE(84+(i%5)*186,470+Math.floor(i/5)*100,160,0,eo((t-0.2-i*0.03)/0.4),'1000');
  h+=`<div class="a bd" style="left:84px;top:880px;font-size:96px;line-height:1.1;${ap((t-tn+0.5)/0.4)}">1× ТАЛХ</div>`;
  for(let i=0;i<10;i++)h+=BREAD(84+i*92,1015,70,eo((t-tn+0.3-i*0.05)/0.4));
  if(ti)h+=`<div class="a bd" style="left:0;right:0;text-align:center;top:1400px;font-size:150px;color:${RED};${ap((t-ti)/0.4)}">ИНФЛЯЦ</div>`;
  return h;
},
zim(t,d,si){
  const m=MAP([[10,-36],[52,12]],[60,520,960,600],{[ZW]:{op:.95,glow:24*eo((t-0.6)/1)}});
  return TITLE(t,84,330,[['2008','lt',64,'',0],['ЗИМБАБВЕ','bd',130,'',0.4]])+m.svg+
    pill(84,1320,'Мөнгө хэвлэсэн',(t-1.4)/0.4);
},
zim2(t,d,si){
  const g=eio((t-0.4)/2.2);
  let h=`<div class="a lt" style="left:84px;top:330px;font-size:44px;opacity:.75;${ap(t/0.4)}">Нэг сарын инфляц · 2008.11</div>`;
  h+=`<div class="a bd" style="left:84px;top:420px;font-size:200px;line-height:1;color:${RED};${ap(t/0.4)}">${(79.6*g).toFixed(1)}</div><div class="a bd" style="left:84px;top:640px;font-size:90px;${ap(t/0.4)}">ТЭРБУМ %</div>`;
  h+=`<div class="a" style="left:84px;top:880px;width:912px;padding:30px 36px;border-radius:28px;background:linear-gradient(135deg,#f3efe6,#cfc6b4);box-shadow:inset 0 0 0 8px rgba(160,20,20,.55);color:#9e1010;${ap((t-1.2)/0.5)}"><div class="bd" style="font-size:30px">RESERVE BANK · ZIMBABWE</div><div class="bd" style="font-size:78px;line-height:1.25">100 000 000 000 000</div><div class="bd" style="font-size:30px;text-align:right">DOLLARS · 2009</div></div>`;
  return h;
},
ger(t,d,si){
  const g=eio((t-0.8)/2.6),n=Math.round(4.2e12*g);
  let h=TITLE(t,84,330,[['Герман · 1923','lt',64,'',0],['1 $ =','bd',140,'',0.3]]);
  h+=`<div class="a bd" style="left:0;right:0;text-align:center;top:760px;font-size:118px;color:${RED};${ap((t-0.6)/0.4)}">${n.toLocaleString('en').replace(/,/g,' ')}</div><div class="a lt" style="left:0;right:0;text-align:center;top:910px;font-size:56px;${ap((t-0.6)/0.4)}">марк</div>`;
  for(let i=0;i<8;i++)h+=NOTE(140+(i%4)*200,1400+Math.floor(i/4)*120+Math.sin(i)*10,190,(i*17)%30-15,eo((t-1.4-i*0.12)/0.4),'М');
  return h;
},
mn(t,d,si){
  const tm=W(si,'монголд'),tg=W(si,'гурван'),g=eio((t-tg)/1.6);
  const m=MAP([[86,40],[121,53]],[60,330,960,520],{[MN]:{op:.9,glow:20*eo((t-tm)/0.8)}});
  let h=m.svg+`<div class="a lt" style="left:84px;top:880px;font-size:56px;${ap(t/0.4)}">Монгол · 1992 · нэг жилд</div>`;
  if(tg)h+=`<div class="a bd" style="left:84px;top:945px;font-size:180px;line-height:1;color:${RED};${ap((t-tg)/0.4)}">${Math.round(325*g)}%</div><div class="a lt" style="left:84px;top:1380px;font-size:52px;${ap((t-tg)/0.4)}">үнийн өсөлт</div>`;
  return h;
},
prod(t,d,si){
  const tu=W(si,'үйлдвэрлэл');
  let h=TITLE(t,84,330,[['Улсыг баяжуулдаг нь','lt',60,'',0],['<s style="opacity:.5">МӨНГӨ</s>','bd',120,'',0.6]]);
  if(tu){h+=`<div class="a bd" style="left:84px;top:640px;font-size:120px;color:#2F8CFF;text-shadow:0 0 30px rgba(47,140,255,.6);${ap((t-tu)/0.4)}">ҮЙЛДВЭРЛЭЛ</div>`;
    [['🏭','Үйлдвэр'],['🌾','Ферм'],['🎓','Боловсрол'],['💻','Технологи']].forEach(([e,n],i)=>h+=`<div class="lg a" style="left:${84+i*232}px;top:880px;width:210px;height:230px;border-radius:30px;text-align:center;${ap((t-tu-0.3-i*0.15)/0.4)}"><div style="font-size:90px;margin-top:28px;line-height:1">${e}</div><div class="bd" style="font-size:24px;margin-top:20px">${n.toUpperCase()}</div></div>`);}
  return h;
},
end(t,d,si){
  const tj=W(si,'жинхэнэ');
  let h=TITLE(t,84,330,[['Мөнгө бол зөвхөн','lt',64,'',0],['ТОО.','bd',200,`color:${RED}`,0.5]]);
  if(tj)h+=TITLE(t-tj,84,800,[['Жинхэнэ баялаг бол','lt',60,'',0],['БИДНИЙ','bd',120,'',0.3],['БҮТЭЭЖ БУЙ ЗҮЙЛ','bd',96,'',0.6]]);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 3 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);}
});
