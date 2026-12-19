// №019 Bluetooth бол викинг хааны нэр — design v4 (эможигүй, зураасан дүрс)
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';
const SYM=(cx,cy,H,col,sw,op=1)=>{const w=H*.3,q=H*.25;return `<path d="M${cx-w} ${cy-q}L${cx+w} ${cy+q}L${cx} ${cy+H/2}V${cy-H/2}L${cx+w} ${cy-q}L${cx-w} ${cy+q}" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`};
const HAG=(cx,cy,H,col,sw,op=1)=>{const w=H*.22;return `<path d="M${cx} ${cy-H/2}V${cy+H/2}M${cx-w} ${cy-w}L${cx+w} ${cy+w}M${cx+w} ${cy-w}L${cx-w} ${cy+w}" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`};
const BJA=(cx,cy,H,col,sw,op=1)=>{const w=H*.3,q=H*.25;return `<path d="M${cx} ${cy-H/2}V${cy+H/2}M${cx} ${cy-H/2}L${cx+w} ${cy-q}L${cx} ${cy}L${cx+w} ${cy+q}L${cx} ${cy+H/2}" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`};

Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Утасны чинь Bluetooth','lt',56,'',0.05],['Викинг хааны','bd',106,`color:${GOLD}`,0.2],['нэр','bd',70,'',0.35]]);
  h+=V.card(84,770,912,420,(t+0.6)/0.5,SVG(420,`<circle cx="456" cy="210" r="170" stroke="rgba(79,182,255,.35)" stroke-width="3"/>`+SYM(456,210,250,'#fff',14)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Мянган жилийн өмнөх түүх',(t-1.2)/0.4,BLU,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tx=W(si,'хөх'),tb=W(si,'блютүүт');
  let h=TITLE(t+0.25,84,330,[['X зуун · Дани улс','lt',56,'',0.05],['Харальд хаан','bd',104,`color:${GOLD}`,0.2]]);
  const cr=`<path d="M346 160V80L401 122L456 62L511 122L566 80V160Z" stroke="${GOLD}" stroke-width="7"/><path d="M346 186H566" stroke="${GOLD}" stroke-width="7"/>`;
  h+=V.card(84,640,912,460,(t+0.1)/0.5,LBL('Хоч нь')+SVG(460,cr)+BIG('ХӨХ ШҮДЭТ',230,96,'#fff',O((t-tx+0.2)/0.4))+SUB('англиар: <b style="font-weight:800;color:'+BLU+'">Bluetooth</b>',350,48,O((t-tb+0.2)/0.4)),44,'overflow:hidden');
  h+=V.chip(84,1388,'≈958–986 онд хаан суусан',(t-tb-0.6)/0.4,GOLD,40)+POP((t-tx)/0.3);
  return h;
},
s2(t,d,si){
  const tn=W(si,'нэгтгэсэн'),k=eo((t-tn+0.4)/1.0);let g='';
  const P=[[130,90],[300,330],[180,240],[760,80],[640,320],[800,250],[456,60],[470,360]];
  P.forEach(([x,y],i)=>{const X=lerp(x,456+70*Math.cos(i*.785),k),Y=lerp(y,210+70*Math.sin(i*.785),k);
    g+=`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="26" fill="${i%2?'rgba(255,255,255,.9)':'rgba(255,31,31,.9)'}" stroke="none"/>`});
  g+=`<circle cx="456" cy="210" r="130" stroke="${GREEN}" stroke-width="6" opacity="${O((t-tn-0.5)/0.4)}"/>`;
  let h=TITLE(t+0.25,84,330,[['Дайтдаг овгуудыг','lt',56,'',0.05],['Нэгтгэсэн','bd',120,`color:${GREEN}`,(tn>0?tn:1)-0.3]]);
  h+=V.card(84,640,912,420,(t+0.1)/0.5,SVG(420,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Дани, Норвегийг нэгтгэсэн хаан',(t-tn)/0.4,GREEN,40)+POP((t-tn)/0.3);
  return h;
},
s3(t,d,si){
  const tc=W(si,'холбох'),tt=W(si,'түр'),tk=W(si,'хааны'),a=O((t-tc)/0.5);
  let g=`<rect x="170" y="70" width="140" height="250" rx="22" stroke="#fff" stroke-width="6"/><path d="M220 290H260" stroke="#fff" stroke-width="6"/>`;
  g+=`<rect x="560" y="100" width="230" height="160" rx="12" stroke="#fff" stroke-width="6"/><path d="M520 290H830" stroke="#fff" stroke-width="6"/>`;
  g+=`<path d="M340 195H530" stroke="${BLU}" stroke-width="6" stroke-dasharray="4 20" opacity="${a}"/>`+SYM(435,195,90,BLU,7,O((t-tk)/0.4));
  let h=TITLE(t+0.25,84,330,[['1997 он','lt',58,'',0.05],['Төхөөрөмжийг','bd',88,`color:${GOLD}`,0.2],['нэгтгэх технологи','bd',62,'',0.35]]);
  h+=V.card(84,690,912,440,(t+0.1)/0.5,SVG(440,g)+SUB('Түр нэр → үүрд үлдсэн',350,44,O((t-tt)/0.4)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хааны нэрээр нэрлэсэн',(t-tk)/0.4,BLU,40)+POP((t-tc)/0.3)+POP((t-tk)/0.3);
  return h;
},
s4(t,d,si){
  const ta=W(si,'харальд'),tb=W(si,'блютүүт'),td=W(si,'давхарлаж');
  let g=HAG(170,190,220,GOLD,10,O((t-ta)/0.4))+TXT(170,370,'H · Харальд',32,'#fff',O((t-ta)/0.4));
  g+=TXT(300,205,'+',70,'#fff',O((t-tb)/0.4),300);
  g+=BJA(410,190,220,GOLD,10,O((t-tb)/0.4))+TXT(440,370,'B · Bluetooth',32,'#fff',O((t-tb)/0.4));
  g+=TXT(590,205,'=',70,'#fff',O((t-td)/0.4),300);
  g+=SYM(750,190,220,BLU,12,O((t-td)/0.4));
  let h=TITLE(t+0.25,84,330,[['Тэмдэг нь ч хааных','lt',56,'',0.05],['Хоёр руни үсэг','bd',96,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,SVG(440,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Эртний викинг бичиг',(t-td)/0.4,GOLD,40)+POP((t-ta)/0.3)+POP((t-tb)/0.3)+POP((t-td)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ түүх','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#2F8CFF';scenes[k].moodOp=.12;});
