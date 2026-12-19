// Анхны баркод — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const BW=[3,1,2,1,1,3,2,2,1,1,3,1,2,3,1,1,2,1,3,2,1,2,1,1,3,1,2,2,1,3,1,1,2,3,1,2,1,1,3,2,1,1,2,1,3];
const BARS=(x,y,w,h,col='#fff',op=1,gr=1,hl=0)=>{const tot=BW.reduce((a,b)=>a+b,0),u=w/tot;let s='',p=x;BW.forEach((b,i)=>{if(i%2==0)s+=`<rect x="${p.toFixed(1)}" y="${y}" width="${(b*u).toFixed(1)}" height="${(h*gr).toFixed(1)}" fill="${hl&&i<hl?GOLD:col}" stroke="none"/>`;p+=b*u;});return `<g opacity="${op}">${s}</g>`;};
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Анхны баркодтой бараа','lt',56,'',0.05],['Нэг боодол','bd',104,'',0.2],['бохь','bd',150,`color:${GOLD}`,0.35]]);
  h+=V.card(84,830,912,400,(t+0.6)/0.5,SVG(400,BARS(156,60,600,250)+TXT(456,365,'0 12345 67890 5',34,'#fff',.8,500)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Бараа бүр дээр байдаг зураас',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tu=W(si,'үнэ'),ta=W(si,'америкийн');
  let c=LBL('Анхны уншуулалт')+BIG('1974',90,190,GOLD)+SUB('АНУ · Охайо муж · нэг дэлгүүр',300,36,O((t-ta)/0.4))+BIG('67 цент',370,84,'#fff',O((t-tu)/0.4));
  let h=TITLE(t+0.25,84,330,[['Анх уншуулсан он','lt',58,'',0.05],['1974','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,500,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Нэг боодол бохь: 67 цент',(t-tu)/0.4,GOLD,40)+POP((t-tu)/0.3);
  return h;
},
s2(t,d,si){
  const tm=W(si,'морзын'),tt=W(si,'татахад'),k=Math.max(0,Math.min(1,(t-tt)/1.0)),hh=14+250*k*k*(3-2*k);
  const M=[[0,14],[40,50],[120,14],[160,14],[210,50],[290,50],[370,14],[410,50],[490,14]];
  let g=M.map(([x,w])=>`<rect x="${196+x}" y="110" width="${w}" height="${hh.toFixed(1)}" rx="5" fill="${GOLD}" stroke="none" opacity="${O((t-tm)/0.4)}"/>`).join('');
  g+=TXT(456,80,'Морзын цэг, зураас',32,'#fff',O((t-tm)/0.4),400)+`<path d="M60 420Q250 395 456 420T852 420" stroke="rgba(255,255,255,.3)" stroke-width="3"/>`;
  let h=TITLE(t+0.25,84,330,[['Санаа нь төрсөн газар','lt',56,'',0.05],['Далайн эрэг','bd',116,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Элсэн дээр хуруугаараа доош татсан',(t-tt)/0.4,GOLD,40)+POP((t-tm)/0.3)+POP((t-tt-1)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'доор'),to=W(si,'орчуулга');
  let g=BARS(126,50,660,270)+TXT(456,385,'8 650000 12345 6',44,GOLD,O((t-td)/0.4),700);
  let h=TITLE(t+0.25,84,330,[['Зураасын өргөн','lt',58,'',0.05],['Нэг тоо','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'13 оронтой тоо = зураасуудын орчуулга',(t-td)/0.4,GOLD,38)+POP((t-td)/0.3)+POP((t-to)/0.3);
  return h;
},
s4(t,d,si){
  const tm=W(si,'монголын'),ts=W(si,'дэлгүүрт');
  let g=BARS(126,40,660,200,'#fff',1,1,7)+`<text x="456" y="300" text-anchor="middle" font-size="44" font-weight="700" stroke="none" font-family="inherit"><tspan fill="${GOLD}">865</tspan><tspan fill="#fff" opacity=".6"> 0000 12345 6</tspan></text>`;
  let c=SVG(330,g)+BIG('865 = Монгол',340,84,GOLD,O((t-tm)/0.4));
  let h=TITLE(t+0.25,84,330,[['Эхний гурван орон','lt',58,'',0.05],['Улсын код','bd',124,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Дэлгүүрт нэг шалгаад үзээрэй',(t-ts)/0.4,GOLD,40)+POP((t-tm)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ түүх','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
