// №018 QR кодын гурван дөрвөлжин — design v4 (эможигүй, зураасан дүрс)
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
const QR=(cx,cy,S,o={})=>{const u=S/21;let r='';for(let y=0;y<21;y++)for(let x=0;x<21;x++){const f=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);let on;
  if(f){const lx=x>13?x-14:x,ly=y>13?y-14:y;on=lx==0||lx==6||ly==0||ly==6||(lx>=2&&lx<=4&&ly>=2&&ly<=4)}
  else if((x==7&&(y<8||y>12))||(y==7&&(x<8||x>12))||(x==13&&y<8)||(y==13&&x<8))on=false;
  else on=((x*73+y*151+x*y*7+(x^y)*13)%5)<2;
  if(!on||(o.skip&&o.skip(x,y)))continue;
  r+=`<rect x="${(cx-S/2+x*u).toFixed(1)}" y="${(cy-S/2+y*u).toFixed(1)}" width="${(u+.6).toFixed(1)}" height="${(u+.6).toFixed(1)}" fill="${f?(o.fc||'#fff'):(o.mc||'rgba(255,255,255,.82)')}" stroke="none"/>`}
  return `<g transform="rotate(${(o.rot||0).toFixed(2)} ${cx} ${cy})">${r}${o.extra||''}</g>`};

Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['QR кодын буланд','lt',58,'',0.05],['3 дөрвөлжин','bd',124,`color:${RED}`,0.2],['яагаад байдаг вэ?','bd',66,'',0.35]]);
  h+=V.card(84,770,912,420,(t+0.6)/0.5,SVG(420,QR(456,210,340,{fc:RED,mc:'rgba(255,255,255,.55)'})),44,'overflow:hidden');
  h+=V.chip(84,1388,'QR код · 1994 он',(t-1.2)/0.4,RED,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tu=W(si,'уншихаа'),th=W(si,'хазайлгасан'),td=W(si,'доош');
  let h=TITLE(t+0.25,84,330,[['Тэр гурав бол','lt',58,'',0.05],['Луужин','bd',130,`color:${GOLD}`,0.2]]);
  const rot=lerp(0,28,eo((t-th)/0.6))+lerp(0,152,eo((t-td)/0.9));
  h+=V.card(84,640,912,480,(t+0.1)/0.5,LBL('Утас кодыг ингэж олдог')+SVG(480,QR(456,255,300,{fc:GOLD,mc:'rgba(255,255,255,.5)',rot})),44,'overflow:hidden');
  h+=V.chip(84,1388,'Аль ч талаас нь уншина',(t-tu)/0.4,GOLD,40)+POP((t-th)/0.3)+POP((t-td)/0.3);
  return h;
},
s2(t,d,si){
  const td=W(si,'дээд'),u=300/21,x0=456-150+14*u,y0=255-150+14*u,p=.6+.4*Math.sin(t*5);
  let h=TITLE(t+0.25,84,330,[['Дөрөв дэх буланд','lt',56,'',0.05],['Байхгүй','bd',120,`color:${RED}`,0.2]]);
  const ex=`<rect x="${x0-6}" y="${y0-6}" width="${7*u+12}" height="${7*u+12}" rx="10" fill="rgba(20,8,8,.92)" stroke="${RED}" stroke-width="5" stroke-dasharray="14 12" opacity="${(O((t-0.6)/0.4)*p).toFixed(3)}"/>`;
  h+=V.card(84,640,912,480,(t+0.1)/0.5,LBL('Санаатайгаар хоосон үлдээсэн')+SVG(480,QR(456,255,300,{fc:GOLD,mc:'rgba(255,255,255,.5)',extra:ex})),44,'overflow:hidden');
  h+=V.chip(84,1388,'Дээд, доод тал ингэж ялгардаг',(t-td)/0.4,RED,40)+POP((t-0.6)/0.3);
  return h;
},
s3(t,d,si){
  const tg=W(si,'го');let g='';const S=320,x0=456-S/2,y0=80,u=S/8;
  for(let i=0;i<9;i++)g+=`<path d="M${x0+i*u} ${y0}V${y0+S}M${x0} ${y0+i*u}H${x0+S}" stroke="rgba(255,255,255,.35)" stroke-width="2.5"/>`;
  const st=[[1,1,1],[2,1,0],[2,2,1],[3,2,0],[5,1,1],[6,2,0],[1,5,0],[2,6,1],[3,5,1],[4,4,0],[5,5,1],[6,6,0],[6,5,1],[4,6,0],[5,3,0],[7,7,1]];
  st.forEach(([x,y,w],i)=>g+=`<circle cx="${x0+x*u}" cy="${y0+y*u}" r="${u*.42}" fill="${w?'#fff':'#0b0b10'}" stroke="#fff" stroke-width="2.5" opacity="${O((t-tg+0.5-i*0.05)/0.25)}"/>`);
  let h=TITLE(t+0.25,84,330,[['Япон · Хара Масахиро','lt',52,'',0.05],['1994 он','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,480,(t+0.1)/0.5,LBL('Го тоглоомын хөлөг')+SVG(480,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Санааг го тоглоомоос авсан',(t-tg)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
s4(t,d,si){
  const tu=W(si,'уншигддаг'),k=eo((t-0.5)/0.6),u=300/21,X=x=>456-150+x*u,Y=y=>255-150+y*u;
  let h=TITLE(t+0.25,84,330,[['30% нь урагдсан ч','lt',56,'',0.05],['Уншигдана','bd',120,`color:${GREEN}`,(tu>0?tu:2)-0.3]]);
  const ex=`<path d="M${X(21.4)} ${Y(4.6)}L${X(17)} ${Y(9.6)}L${X(15.6)} ${Y(9)}L${X(11)} ${Y(15)}L${X(9.6)} ${Y(14.6)}L${X(4.6)} ${Y(21.4)}" stroke="${RED}" stroke-width="5" stroke-dasharray="14 12" opacity="${k.toFixed(3)}"/>`;
  h+=V.card(84,640,912,480,(t+0.1)/0.5,LBL('Гэмтсэн код')+SVG(480,QR(456,255,300,{fc:GOLD,mc:'rgba(255,255,255,.5)',skip:(x,y)=>k>.5&&x+y>=26,extra:ex})),44,'overflow:hidden');
  h+=V.chip(84,1388,'30% хүртэл гэмтсэн ч зүгээр',(t-tu)/0.4,GREEN,40)+POP((t-0.5)/0.3)+POP((t-tu)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FF3B30';scenes[k].moodOp=.1;});
