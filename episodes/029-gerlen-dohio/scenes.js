// Гэрлэн дохионы гурван өнгө — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const TLT=(cx,y,s,on,op=1)=>{const c=[RED,GOLD,GREEN];return `<g opacity="${op}"><rect x="${cx-70*s}" y="${y}" width="${140*s}" height="${380*s}" rx="${40*s}" stroke="#fff" stroke-width="5" fill="rgba(255,255,255,.05)"/>${c.map((col,i)=>`<circle cx="${cx}" cy="${y+(70+i*120)*s}" r="${46*s}" fill="${on.includes(i)?col:'rgba(255,255,255,.08)'}" stroke="${on.includes(i)?col:'rgba(255,255,255,.3)'}" stroke-width="3" ${on.includes(i)?`style="filter:drop-shadow(0 0 18px ${col})"`:''}/>`).join('')}</g>`;};
const DOT=(cx,cy,r,col,op=1)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" stroke="none" opacity="${op}" style="filter:drop-shadow(0 0 20px ${col})"/>`;
Object.assign(scenes,{
hook(t,d,si){
  const n=Math.floor(t/0.7)%3;
  let h=TITLE(t+0.4,84,330,[['Гэрлэн дохио яагаад','lt',58,'',0.05],['Улаан, шар','bd',120,`color:${GOLD}`,0.2],['ногоон бэ?','bd',100,'',0.35]]);
  h+=V.card(84,810,912,430,(t+0.6)/0.5,SVG(430,TLT(456,25,1,[n])),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хариулт нь төмөр замд',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tm=W(si,'манан'),ta=W(si,'аюулын');
  let g=DOT(170,210,70,RED)+`<path d="M260 210H820" stroke="${RED}" stroke-width="10" opacity=".9"/><path d="M800 190L830 210L800 230" stroke="${RED}" stroke-width="10"/>`;
  g+=`<g opacity="${O((t-tm)/0.4)}">`+[0,1,2,3,4,5].map(i=>`<ellipse cx="${330+i*85}" cy="${210+(i%2?18:-18)}" rx="70" ry="40" fill="rgba(255,255,255,.13)" stroke="none"/>`).join('')+`</g>`+TXT(540,360,'манан, тоос дундуур нэвтэрнэ',34,'#fff',O((t-tm)/0.4),400);
  let h=TITLE(t+0.25,84,330,[['Улаан гэрэл','lt',60,'',0.05],['Хамгийн холоос','bd',100,`color:${RED}`,0.2]]);
  h+=V.card(84,640,912,420,(t+0.1)/0.5,SVG(420,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Тиймээс аюулын өнгө болсон',(t-ta)/0.4,RED,40)+POP((t-tm)/0.3);
  return h;
},
s2(t,d,si){
  const to=W(si,'одны'),tx=W(si,'осол');
  let g=DOT(456,300,56,'#fff')+TXT(456,410,'«яв» гэсэн дохио',34,'#fff',1,500);
  g+=`<g opacity="${O((t-to)/0.4)}">`+[[130,90,10],[260,150,7],[640,80,9],[780,170,12],[560,160,6],[330,60,8]].map(([x,y,r])=>DOT(x,y,r,'#fff',.9)).join('')+TXT(456,40,'од уу, дохио юу?',32,GOLD,1,500)+`</g>`;
  let h=TITLE(t+0.25,84,330,[['Анх «яв» дохио нь','lt',58,'',0.05],['Цагаан','bd',150,'',0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Одтой андуурч осол гарсан',(t-tx)/0.4,RED,40)+POP((t-to)/0.3);
  return h;
},
s3(t,d,si){
  const tu=W(si,'улаанаас');
  let g=DOT(250,210,100,'#fff',.25)+`<path d="M170 130L330 290M330 130L170 290" stroke="${RED}" stroke-width="12"/>`+TXT(456,230,'→',80,'#fff',1,300)+DOT(662,210,100,GREEN)+TXT(250,380,'цагаан',36,'#fff',.7,500)+TXT(662,380,'ногоон',36,GREEN,1,700);
  let h=TITLE(t+0.25,84,330,[['Явах дохиог','lt',60,'',0.05],['Ногоон','bd',150,`color:${GREEN}`,0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,SVG(440,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Улаанаас хамгийн амархан ялгарна',(t-tu)/0.4,GREEN,40)+POP((t-tu)/0.3);
  return h;
},
s4(t,d,si){
  const ta=W(si,'анхааруулга'),tz=W(si,'зуун');
  let g=TLT(250,25,1,[1])+TXT(620,150,'Шар',90,GOLD,1,800)+TXT(620,220,'анхааруулга',40,'#fff',O((t-ta)/0.4),500)+TXT(620,330,'1920 он',60,'#fff',O((t-tz)/0.4),800)+TXT(620,385,'машины замд',34,'#fff',O((t-tz)/0.4),400);
  let h=TITLE(t+0.25,84,330,[['Улааны дараа орох','lt',58,'',0.05],['Шар','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,430,(t+0.1)/0.5,SVG(430,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Төмөр замаас машины замд',(t-tz)/0.4,GOLD,40)+POP((t-ta)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#3BD16F';scenes[k].moodOp=.1;});
