// Ctrl+C, Ctrl+V яагаад яг эдгээр үсэг вэ — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const KEY=(x,y,w,tx,col='#fff',op=1,h=120,fs=60)=>`<g opacity="${op}"><rect x="${x}" y="${y+8}" width="${w}" height="${h}" rx="20" fill="rgba(0,0,0,.45)" stroke="none"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${col=='#fff'?'rgba(255,255,255,.07)':'rgba(79,182,255,.16)'}" stroke="${col}" stroke-width="5"/>${TXT(x+w/2,y+h/2+fs*0.35,tx,fs,col,1,800)}</g>`;
const PLUS=(x,y,op=1)=>TXT(x,y,'+',60,'rgba(255,255,255,.6)',op,400);
const SCIS=(cx,cy,op)=>`<g opacity="${op}" stroke="${GOLD}" stroke-width="8"><path d="M${cx-60} ${cy-70}L${cx+40} ${cy+40}M${cx+60} ${cy-70}L${cx-40} ${cy+40}"/><circle cx="${cx-58}" cy="${cy+62}" r="26"/><circle cx="${cx+58}" cy="${cy+62}" r="26"/></g>`;
Object.assign(scenes,{
hook(t,d,si){
  const tc=W(si,'си'),tv=W(si,'ви');
  let g=KEY(120,40,230,'Ctrl','#fff',O((t-tc+0.3)/0.3))+PLUS(400,125,O((t-tc+0.3)/0.3))+KEY(450,40,130,'C',BLU,O((t-tc)/0.3))+TXT(700,125,'хуулах',44,'#fff',O((t-tc)/0.3),500)
    +KEY(120,220,230,'Ctrl','#fff',O((t-tv+0.3)/0.3))+PLUS(400,305,O((t-tv+0.3)/0.3))+KEY(450,220,130,'V',BLU,O((t-tv)/0.3))+TXT(700,305,'буулгах',44,'#fff',O((t-tv)/0.3),500);
  let h=TITLE(t+0.4,84,330,[['Ctrl + C · Ctrl + V','lt',58,NT,0.05],['Яагаад яг','bd',124,'',0.2],['эдгээр үсэг вэ?','bd',84,`color:${GOLD}`,0.35]]);
  h+=V.card(84,830,912,400,(t+0.3)/0.5,SVG(400,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хариулт нь 1970-аад онд',(t-W(si,'яагаад'))/0.4,GOLD,40)+POP((t-tc)/0.3)+POP((t-tv)/0.3);
  return h;
},
s1(t,d,si){
  const tl=W(si,'Ларри'),tz=W(si,'зохио');
  const sel=O((t-0.3)/0.4),pas=O((t-W(si,'буулгах')-0.3)/0.4);
  let g=TXT(456,70,'Cut · Copy · Paste',40,'rgba(255,255,255,.75)',1,500)
    +`<rect x="70" y="120" width="330" height="110" rx="16" fill="rgba(79,182,255,${(0.35*sel).toFixed(2)})" stroke="${BLU}" stroke-width="4"/>`+TXT(235,195,'Сайн уу',56,'#fff',1,700)
    +TXT(456,200,'→',70,'#fff',pas,300)
    +`<g opacity="${pas}"><rect x="512" y="120" width="330" height="110" rx="16" fill="rgba(255,210,63,.14)" stroke="${GOLD}" stroke-width="4"/>${TXT(677,195,'Сайн уу',56,'#fff',1,700)}</g>`
    +TXT(235,280,'хуулна',34,BLU,sel,500)+TXT(677,280,'буулгана',34,GOLD,pas,500)
    +TXT(456,390,'Ларри Теслер · Тим Мотт',44,'#fff',O((t-tl)/0.4),700);
  let h=TITLE(t+0.25,84,330,[['1970-аад он · Xerox PARC','lt',52,NT,0.05],['Ларри Теслер','bd',104,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хуулж буулгахыг зохиосон',(t-tz)/0.4,GOLD,40)+POP((t-tl)/0.3)+POP((t-tz)/0.3);
  return h;
},
s2(t,d,si){
  const tk=W(si,'копи'),tx=W(si,'Икс'),th=W(si,'хайч');
  let g=KEY(110,60,170,'C',BLU,1,170,96)+`<text x="330" y="180" font-size="84" font-weight="800" stroke="none" font-family="inherit" opacity="${O((t-tk)/0.4)}"><tspan fill="${BLU}">C</tspan><tspan fill="#fff">opy</tspan></text>`+`<text x="335" y="235" font-size="36" font-weight="400" fill="#fff" stroke="none" font-family="inherit" opacity="${O((t-tk)/0.4)}">хуулах</text>`
    +KEY(110,270,170,'X',GOLD,O((t-tx)/0.3),170,96).replace('rgba(79,182,255,.16)','rgba(255,210,63,.12)')+SCIS(400,345,O((t-th)/0.4))+`<text x="520" y="375" font-size="48" font-weight="700" fill="#fff" stroke="none" font-family="inherit" opacity="${O((t-th)/0.4)}">хайч → таслах</text>`;
  let h=TITLE(t+0.25,84,330,[['C ба X','lt',60,NT,0.05],['Үсэг бүр утгатай','bd',80,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'C = Copy · X = хайч',(t-th)/0.4,GOLD,40)+POP((t-tk)/0.3)+POP((t-tx)/0.3);
  return h;
},
s3(t,d,si){
  const tg=W(si,'Гурвуулаа'),te=W(si,'энд');
  let g=KEY(80,40,150,'V',BLU,1,150,90)
    +`<g opacity="${O((t-te)/0.4)}">`+TXT(430,120,'энд',50,'#fff',1,600)+TXT(700,120,'оруул',50,'#fff',1,600)+`<path d="M520 60L560 130L600 60" stroke="${BLU}" stroke-width="9"/>`+TXT(560,185,'засварын тэмдэг',30,BLU,1,500)+`</g>`
    +`<g opacity="${O((t-tg)/0.4)}">`+['Z','X','C','V','B'].map((k,i)=>KEY(96+i*148,270,128,k,(i>0&&i<4)?GOLD:'rgba(255,255,255,.35)',1,128,64).replace('rgba(79,182,255,.16)',(i>0&&i<4)?'rgba(255,210,63,.12)':'rgba(255,255,255,.03)')).join('')+`</g>`;
  let h=TITLE(t+0.25,84,330,[['V = энд оруул','lt',60,NT,0.05],['Зэрэгцээ гурав','bd',90,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Гарын зүүн доод буланд',(t-tg)/0.4,GOLD,40)+POP((t-te)/0.3)+POP((t-tg)/0.3);
  return h;
},
s4(t,d,si){
  const tb=W(si,'баруун');
  let g=`<rect x="60" y="110" width="540" height="230" rx="24" stroke="rgba(255,255,255,.6)" stroke-width="5" fill="rgba(255,255,255,.04)"/>`
    +[0,1,2].map(r=>[0,1,2,3,4,5,6,7].map(c=>`<rect x="${88+c*62+r*10}" y="${136+r*64}" width="48" height="48" rx="10" fill="${(r==2&&c>=1&&c<=3)?GOLD:'rgba(255,255,255,.14)'}" stroke="none"/>`).join('')).join('')
    +`<rect x="88" y="264" width="52" height="48" rx="10" fill="${BLU}" stroke="none" opacity="0"/>`
    +TXT(330,400,'зүүн гар · товч',34,GOLD,1,600)
    +`<g opacity="${O((t-tb)/0.4)}"><rect x="690" y="100" width="150" height="240" rx="75" stroke="${BLU}" stroke-width="6" fill="rgba(79,182,255,.10)"/><path d="M765 100V190M690 190H840" stroke="${BLU}" stroke-width="5"/>${TXT(752,400,'баруун гар',34,BLU,1,600)}</g>`;
  let h=TITLE(t+0.25,84,330,[['Нэг гар товч дээр','lt',60,'',0.05],['Нөгөө нь хулгана','bd',80,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Зүүн гар товч · баруун гар хулгана',(t-tb)/0.4,GOLD,40)+POP((t-tb)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#4FB6FF';scenes[k].moodOp=.1;});
