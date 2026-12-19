// Wi-Fi гэдэг үг — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const ARC=(cx,cy,r,col,op=1,sw=20)=>{const s=r*.707;return `<path d="M${cx-s} ${cy-s}A${r} ${r} 0 0 1 ${cx+s} ${cy-s}" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`;};
const WIFI=(cx,cy,col,n=3,op=1,sc=1)=>`<g opacity="${op}"><circle cx="${cx}" cy="${cy}" r="${16*sc}" fill="${col}" stroke="none"/>${[1,2,3].map(i=>ARC(cx,cy,i*62*sc,i<=n?col:'rgba(255,255,255,.2)',1,20*sc)).join('')}</g>`;
const WORD=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;text-transform:none;color:${col};opacity:${op}">${tx}</div>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Wi-Fi гэдэг үг','lt',60,'',0.05],['Товчлол','bd',150,`color:${GOLD}`,0.2],['биш','bd',110,'',0.35]]);
  h+=V.card(84,830,912,400,(t+0.6)/0.5,SVG(400,WIFI(456,310,GOLD)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Өдөр бүр хэлдэг үг',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tu=W(si,'үнэндээ'),k=O((t-tu)/0.3);
  let c=LBL('Олон хүний боддог нь')+WORD('Wireless Fidelity',130,84,'#fff')+`<div style="position:absolute;left:90px;right:90px;top:172px;height:8px;border-radius:4px;background:${RED};opacity:${k}"></div>`+BIG('Утгагүй, зохиомол нэр',300,60,GOLD,O((t-tu-0.3)/0.4));
  let h=TITLE(t+0.25,84,330,[['Товчлол гэж боддог','lt',56,'',0.05],['Үгүй','bd',150,`color:${RED}`,(tu>0?tu:2)-0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Ямар ч үгийн товчлол биш',(t-tu)/0.4,RED,40)+POP((t-tu)/0.3);
  return h;
},
s2(t,d,si){
  const tn=W(si,'тоо'),tx=W(si,'хэн');
  let c=LBL('Жинхэнэ нэр нь')+WORD('IEEE 802.11b',120,110,'#fff',O((t-tn)/0.4))+WORD('Direct Sequence',250,64,'rgba(255,255,255,.6)',O((t-tn-0.4)/0.4))+SUB('Хэн ч тогтоож чадахгүй',370,38,O((t-tx)/0.4));
  let h=TITLE(t+0.25,84,330,[['Анхны нэр нь','lt',58,'',0.05],['1999','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Тоо, үсэг холилдсон нэр',(t-tn)/0.4,GOLD,40)+POP((t-tn)/0.3);
  return h;
},
s3(t,d,si){
  const th=W(si,'хай'),tw=W(si,'вай');
  let c=LBL('Нэр зохиодог компани')+WORD('Hi-Fi',110,130,'#fff',O((t-th)/0.4))+SUB('хөгжмийн чанартай дуу',250,32,O((t-th-0.3)/0.4))+WORD('Wi-Fi',300,150,GOLD,O((t-tw)/0.4));
  let h=TITLE(t+0.25,84,330,[['Адил сонсогдуулах гэж','lt',54,'',0.05],['Зохиосон','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,490,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Hi-Fi → Wi-Fi',(t-tw)/0.4,GOLD,40)+POP((t-th)/0.3)+POP((t-tw)/0.3);
  return h;
},
s4(t,d,si){
  const tx=W(si,'хэдэн');
  let g=WIFI(170,300,'#fff',1,1,.8)+WIFI(456,300,'#fff',2,O((t-0.5)/0.4),.8)+WIFI(742,300,GOLD,3,O((t-tx)/0.4),.8);
  g+=TXT(170,390,'сул',36,'#fff',1,500)+TXT(456,390,'дунд',36,'#fff',O((t-0.5)/0.4),500)+TXT(742,390,'хүчтэй',36,GOLD,O((t-tx)/0.4),700);
  let h=TITLE(t+0.25,84,330,[['Тэмдгийн нум бол','lt',58,'',0.05],['Долгион','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Олон нум = хүчтэй сүлжээ',(t-tx)/0.4,GOLD,40)+POP((t-tx)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#4FB6FF';scenes[k].moodOp=.1;});
