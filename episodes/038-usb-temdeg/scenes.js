// USB тэмдэг юу гэсэн үг вэ — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

// USB тэмдэг: босоо, төвтэй (cx, cy = доод дугуйны төв), s = масштаб. hl = [дугуй, гурвалжин, дөрвөлжин] тодруулах өнгө
const USB=(cx,by,s,col='#fff',hl=[null,null,null],op=1)=>{const c0=hl[0]||col,c1=hl[1]||col,c2=hl[2]||col,sw=12*s;return `<g opacity="${op}" stroke-width="${sw}">
<circle cx="${cx}" cy="${by}" r="${26*s}" fill="${col}" stroke="none"/>
<path d="M${cx} ${by}V${by-250*s}" stroke="${col}"/>
<path d="M${cx-28*s} ${by-250*s}L${cx} ${by-310*s}L${cx+28*s} ${by-250*s}Z" fill="${c1}" stroke="${c1}" stroke-width="${4*s}"/>
<path d="M${cx} ${by-70*s}L${cx-80*s} ${by-130*s}V${by-190*s}" stroke="${col}"/>
<circle cx="${cx-80*s}" cy="${by-205*s}" r="${22*s}" fill="${c0}" stroke="none"/>
<path d="M${cx} ${by-120*s}L${cx+80*s} ${by-170*s}V${by-215*s}" stroke="${col}"/>
<rect x="${cx+60*s}" y="${by-255*s}" width="${40*s}" height="${40*s}" fill="${c2}" stroke="none"/></g>`;};
const TRI=(cx,by,s,col,op=1)=>`<g opacity="${op}" stroke="${col}" stroke-width="${12*s}"><path d="M${cx} ${by}V${by-300*s}M${cx-80*s} ${by-300*s}V${by-180*s}Q${cx-80*s} ${by-120*s} ${cx} ${by-120*s}Q${cx+80*s} ${by-120*s} ${cx+80*s} ${by-180*s}V${by-300*s}"/><path d="M${cx-18*s} ${by-292*s}L${cx} ${by-330*s}L${cx+18*s} ${by-292*s}M${cx-98*s} ${by-292*s}L${cx-80*s} ${by-330*s}L${cx-62*s} ${by-292*s}M${cx+62*s} ${by-292*s}L${cx+80*s} ${by-330*s}L${cx+98*s} ${by-292*s}"/></g>`;
Object.assign(scenes,{
hook(t,d,si){
  const tg=W(si,'гурван'),pu=1+0.03*Math.sin(t*5);
  let h=TITLE(t+0.4,84,330,[['USB залгуур бүр дээр','lt',56,NT,0.05],['Энэ тэмдэг','bd',124,`color:${GOLD}`,0.2],['юу гэсэн үг вэ?','bd',84,'',0.35]]);
  h+=V.card(84,830,912,400,(t+0.3)/0.5,`<div style="position:absolute;inset:0;transform:scale(${pu.toFixed(3)})">`+SVG(400,USB(456,365,1.05,GOLD))+`</div>`,44,'overflow:hidden');
  h+=V.chip(84,1388,'Гурван салаа тэмдэг',(t-tg)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
s1(t,d,si){
  const tn=W(si,'Нептуны'),tj=W(si,'жаднаас');
  let g=TRI(250,400,1.05,BLU,O((t-tn)/0.4))+TXT(250,440,'Нептуны жад',34,BLU,O((t-tn)/0.4),600)
    +TXT(456,240,'→',80,'#fff',O((t-tj)/0.4),300)
    +USB(662,385,1.05,GOLD,[null,null,null],O((t-tj)/0.4))+TXT(662,440,'USB',34,GOLD,O((t-tj)/0.4),700);
  let h=TITLE(t+0.25,84,330,[['Далайн бурхан','lt',60,'',0.05],['Нептуны жад','bd',104,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Гурван салаа жаднаас санаа авсан гэдэг',(t-tj)/0.4,GOLD,34)+POP((t-tn)/0.3)+POP((t-tj)/0.3);
  return h;
},
s2(t,d,si){
  const a=[W(si,'дугуй'),W(si,'гурвалжин'),W(si,'дөрвөлжин')];
  const on=i=>t>=a[i]?[GOLD,GREEN,BLU][i]:null;
  let g=USB(240,410,1.2,'rgba(255,255,255,.85)',[on(0),on(1),on(2)])
    +`<g opacity="${O((t-a[0])/0.3)}"><circle cx="470" cy="110" r="26" fill="${GOLD}" stroke="none"/>${TXT(660,126,'дугуй',44,GOLD,1,700)}</g>`
    +`<g opacity="${O((t-a[1])/0.3)}"><path d="M442 250L470 196L498 250Z" fill="${GREEN}" stroke="none"/>${TXT(660,246,'гурвалжин',44,GREEN,1,700)}</g>`
    +`<g opacity="${O((t-a[2])/0.3)}"><rect x="445" y="316" width="50" height="50" fill="${BLU}" stroke="none"/>${TXT(660,360,'дөрвөлжин',44,BLU,1,700)}</g>`;
  let h=TITLE(t+0.25,84,330,[['Үзүүр бүр өөр','lt',60,'',0.05],['Гурван хэлбэр','bd',98,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Дугуй · гурвалжин · дөрвөлжин',(t-a[2])/0.4,GOLD,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
s3(t,d,si){
  const a=[W(si,'хэвлэгч'),W(si,'хулгана'),W(si,'гар')],to=W(si,'Өмнө');
  const pins=(cx,cy,n,dx)=>Array.from({length:n},(_,i)=>`<circle cx="${cx+(i-(n-1)/2)*dx}" cy="${cy}" r="6" fill="#fff" stroke="none"/>`).join('');
  let g=TXT(456,70,'нэг залгуур — олон төхөөрөмж',40,GOLD,O((t-0.2)/0.4),600)+USB(456,415,0.95,GOLD,[null,null,null],(O((t-0.2)/0.4)*(1-O((t-to)/0.3))).toFixed(3))
    +`<g opacity="${O((t-a[0])/0.3)}"><path d="M70 170H330L305 260H95Z" stroke="${RED}" stroke-width="5" fill="rgba(255,31,31,.08)"/>${pins(200,200,9,24)}${pins(200,232,8,24)}${TXT(200,320,'хэвлэгч',40,'#fff',1,600)}</g>`
    +`<g opacity="${O((t-a[1])/0.3)}"><circle cx="456" cy="215" r="58" stroke="${RED}" stroke-width="5" fill="rgba(255,31,31,.08)"/>${pins(456,196,3,26)}${pins(456,236,3,26)}${TXT(456,320,'хулгана',40,'#fff',1,600)}</g>`
    +`<g opacity="${O((t-a[2])/0.3)}"><circle cx="712" cy="215" r="70" stroke="${RED}" stroke-width="5" fill="rgba(255,31,31,.08)"/>${pins(712,190,2,60)}${pins(712,222,3,34)}${TXT(712,320,'гар',40,'#fff',1,600)}</g>`
    +TXT(456,400,'төхөөрөмж бүр өөр залгуур',36,RED,O((t-W(si,'залгууртай'))/0.4),600);
  let h=TITLE(t+0.25,84,330,[['Өмнө нь','lt',60,'',0.05],['Залгуур бүр өөр','bd',84,`color:${RED}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хэвлэгч · хулгана · гар',(t-a[2])/0.4,RED,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
s4(t,d,si){
  const tn=W(si,'нэг'),tb=W(si,'бүгдийг');
  let g=`<g opacity="${O((t-tn)/0.4)}"><rect x="90" y="150" width="300" height="150" rx="14" stroke="${GOLD}" stroke-width="6" fill="rgba(255,210,63,.08)"/><rect x="120" y="205" width="240" height="40" rx="6" fill="${GOLD}" stroke="none" opacity=".85"/><path d="M90 190H50M90 260H50" stroke="${GOLD}" stroke-width="6"/></g>`
    +TXT(650,235,'1996',150,GOLD,1,800)+TXT(650,300,'USB 1.0',44,'#fff',1,600)+TXT(456,400,'Universal Serial Bus — нэг стандарт',36,'#fff',O((t-tb)/0.4),500);
  let h=TITLE(t+0.25,84,330,[['Нэг стандарт','lt',60,'',0.05],['Бүгдийг орлосон','bd',84,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Нэг залгуур бүгдэд',(t-tb)/0.4,GOLD,40)+POP((t-tn)/0.3)+POP((t-tb)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
