// L005s — 9:16 summary of "Монголчууд яагаад цөөхүүлээ вэ?"
{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='ТОВЧ · БҮТНЭЭР YOUTUBE-Д';};}
const RED='#FF1F1F',GREEN='#3BD16F',GOLD='#FFD21A',BLU='#4FB6FF';
const CARD=(x,y,w,h,k,inner,r=30,extra='')=>`<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;${extra};${ap(k)}">${inner}</div>`;
const EMO=(x,y,s,e,k=1,extra='')=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1;${extra};${ap(k)}">${e}</div>`;
const NUM=n=>Math.round(n).toLocaleString('en').replace(/,/g,' ');
const ICARD=(x,y,w,h,e,l,s,k,col='#fff')=>CARD(x,y,w,h,k,`<div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:110px;line-height:1">${e}</div><div class="bd" style="position:absolute;left:10px;right:10px;bottom:62px;text-align:center;font-size:38px;color:${col}">${l}</div><div style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:26px;opacity:.7">${s}</div>`,30);
function VBARS(t,x,y,h,rows,max){ // rows [[label,value,disp,col,at]]
  return rows.map(([l,v,disp,col,at],i)=>{const k=eo((t-at)/1.2),bh=Math.max(8,h*v/max*k);
    return `<div class="a" style="left:${x+i*300}px;top:${y}px;width:240px;height:${h+120}px;${ap((t-at+0.2)/0.4)}">
     <div class="bd" style="position:absolute;left:-30px;right:-30px;top:${h-bh-70}px;text-align:center;font-size:52px;color:${col}">${disp(k)}</div>
     <div style="position:absolute;left:0;right:0;top:${h-bh}px;height:${bh}px;border-radius:18px;background:${col};box-shadow:0 0 40px ${col}88"></div>
     <div class="bd" style="position:absolute;left:-30px;right:-30px;top:${h+20}px;text-align:center;font-size:36px">${l}</div></div>`;}).join('');
}


function PEOPLE(t,x,y,cols,rows,sz,gap,colorFn,k0){
  let s='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,k=eo((t-k0-i*0.02)/0.3),col=colorFn(i);
    s+=`<svg class="a" style="left:${x+c*(sz+gap)}px;top:${y+r*(sz*1.6+gap)}px;opacity:${k}" width="${sz}" height="${sz*1.6}" viewBox="0 0 10 16"><circle cx="5" cy="3" r="2.6" fill="${col}"/><path d="M1 16V9a4 4 0 0 1 8 0v7z" fill="${col}"/></svg>`;}
  return s;
}
Object.assign(scenes,{
hook(t,d,si){
  const tg=W(si,'гэтэл'),tr=W(si,'ердөө');
  let h=TITLE(t,84,360,[['Их Британи + Франц + Герман','lt',46,'',0.1],['220 САЯ','bd',150,`color:${BLU}`,0.5]]);
  const A=1-eo((t-tg+0.3)/0.4);
  if(A<1)h=`<div class="a" style="left:0;top:0;opacity:${A}">${h}</div>`+TITLE(t-tg+0.15,84,360,[['Тэднээс ТОМ газартай','lt',46,'',0],['МОНГОЛД','bd',140,'',0.2],[`${(3.5*eo((t-tr)/0.8)).toFixed(1)} САЯ`,'bd',150,`color:${RED}`,tr-tg]]);
  h+=`<div class="a" style="left:140px;top:1060px;width:800px;height:640px;border-radius:26px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35);background:rgba(255,255,255,.03);${ap((t-0.4)/0.5)}"><div class="meta" style="position:absolute;left:26px;top:22px;font-size:24px">1 КМ² · МОНГОЛ</div></div>`;
  h+=PEOPLE(t,360,1450,1,1,60,0,()=>'#fff',tr||5)+PEOPLE(t,700,1220,1,1,60,0,()=>RED,(tr||5)+0.3);
  return h;
},
monks(t,d,si){
  const tz=W(si,'зуун'),tg=W(si,'гуравны');
  let h=TITLE(t,84,360,[['XX зууны эхэн','lt',58,'',0],['~100 000','bd',150,`color:${RED}`,tz||0.4],['ЛАМ','bd',150,'',(tz||0.4)+0.3]]);
  h+=PEOPLE(t,120,1380,9,3,60,36,i=>t>tg&&i%3==0?RED:'rgba(255,255,255,.75)',0.3);
  if(tg)h+=pill(84,1340-80,'Эрэгтэйчүүдийн ~1/3 нь лам',(t-tg)/0.4);
  return h;
},
census(t,d,si){
  const tz=W(si,'зургаан');
  let h=TITLE(t,84,360,[['1918 оны тооллого','lt',58,'',0],[NUM(647500*eo((t-tz)/1.2)),'bd',150,`color:${RED}`,tz||0.5],['Монгол хүн','lt',58,'',(tz||0.5)+0.3]]);
  h+=VBARS(t,240,1380,380,[['1918',647500,k=>'0.65 сая',RED,tz||1],['УБ одоо',1680000,k=>'1.68 сая','rgba(255,255,255,.55)',(tz||1)+1]],1700000);
  return h;
},
disease(t,d,si){
  const tt=W(si,'тэмбүү');
  let h=TITLE(t,84,360,[['Эмнэлэг бараг байгаагүй','lt',52,'',0],['ӨВЧИН','bd',160,`color:${RED}`,0.4]]);
  for(let i=0;i<6;i++)h+=EMO(120+(i%3)*300,1380+Math.floor(i/3)*230+Math.sin(t*2+i)*8,150,'🦠',(t-tt-i*0.12)/0.4,'filter:hue-rotate(90deg) drop-shadow(0 0 20px rgba(255,31,31,.5))');
  return h;
},
purge(t,d,si){
  const tl=W(si,'лам');
  let h=`<div class="a" style="inset:0;background:radial-gradient(60% 50% at 50% 50%,rgba(80,0,0,.4),transparent 70%)"></div>`;
  h+=TITLE(t,84,360,[['1937–1939','lt',64,'',0],['ИХ','bd',150,`color:${RED}`,0.2],['ХЭЛМЭГДҮҮЛЭЛТ','bd',90,`color:${RED}`,0.4]]);
  const k=eo((t-0.3)/1.4);h+=`<div class="a bd" style="left:84px;top:1380px;font-size:120px;line-height:1">${NUM(20000*k)}–<br>${NUM(35000*k)}</div><div class="a lt" style="left:88px;top:1640px;font-size:48px">хүн цаазлагдсан</div>`;
  if(tl)h+=pill(560,1650,'Олонх нь лам',(t-tl)/0.4);
  return h;
},
growth(t,d,si){
  const tt=W(si,'тав');
  let h=TITLE(t,84,360,[['Өнөөдөр','lt',58,'',0],['3.5 САЯ','bd',150,'',0.3],['×5','bd',160,`color:${GREEN}`,tt||3]]);
  h+=VBARS(t,240,1380,380,[['1918',0.65,k=>'0.65 сая','rgba(255,255,255,.55)',0.3],['2024',3.5,k=>'3.5 сая',GREEN,0.9]],3.6);
  return h;
},
china(t,d,si){
  const tz=W(si,'зургаан');
  let h=TITLE(t,84,360,[['Хятадад амьдардаг','lt',58,'',0],['6.3 САЯ','bd',150,`color:${GOLD}`,tz||0.5],['Монгол','lt',58,'',(tz||0.5)+0.3]]);
  h+=VBARS(t,240,1380,380,[['Монгол Улс',3.5,k=>'3.5 сая',RED,0.3],['Хятадад',6.3,k=>'6.3 сая',GOLD,tz||1]],6.5);
  return h;
},
q(t,d,si){
  let h=TITLE(t,84,420,[['Цөөхүүлээ байх нь','lt',58,'',0],['СУЛ ТАЛ УУ,','bd',120,'',0.4],['ДАВУУ ТАЛ УУ?','bd',120,`color:${RED}`,1.4]]);
  h+=EMO(400,1420,240,'💬',(t-2)/0.5);
  return h;
},
cta(t,d,si){return CTA(t,si,['Бүтэн 3.5 минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар']);}
});
