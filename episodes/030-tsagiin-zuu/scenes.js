// Цагийн зүү яагаад баруун тийш эргэдэг — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const CLK=(cx,cy,r,ang,col='#fff',op=1,dir=1)=>{let tk='';for(let i=0;i<12;i++){const a=i*Math.PI/6;tk+=`<path d="M${(cx+r*.86*Math.sin(a)).toFixed(1)} ${(cy-r*.86*Math.cos(a)).toFixed(1)}L${(cx+r*.96*Math.sin(a)).toFixed(1)} ${(cy-r*.96*Math.cos(a)).toFixed(1)}" stroke="${col}" stroke-width="5" opacity=".6"/>`;}const a=ang*dir*Math.PI/180;return `<g opacity="${op}"><circle cx="${cx}" cy="${cy}" r="${r}" stroke="${col}" stroke-width="7" fill="rgba(255,255,255,.05)"/>${tk}<path d="M${cx} ${cy}L${(cx+r*.72*Math.sin(a)).toFixed(1)} ${(cy-r*.72*Math.cos(a)).toFixed(1)}" stroke="${GOLD}" stroke-width="10"/><circle cx="${cx}" cy="${cy}" r="10" fill="${GOLD}" stroke="none"/></g>`;};
const ARCARR=(cx,cy,r,col,dir=1,op=1)=>`<g opacity="${op}" transform="translate(${cx} ${cy}) scale(${dir} 1)"><path d="M${-r*.5} ${-r*.87}A${r} ${r} 0 0 1 ${r*.87} ${-r*.5}" stroke="${col}" stroke-width="7"/><path d="M${r*.87-26} ${-r*.5-8}L${r*.87} ${-r*.5}L${r*.87+10} ${-r*.5-28}" stroke="${col}" stroke-width="7"/></g>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Цагийн зүү яагаад','lt',60,'',0.05],['Баруун тийш','bd',116,`color:${GOLD}`,0.2],['эргэдэг вэ?','bd',96,'',0.35]]);
  h+=V.card(84,810,912,430,(t+0.6)/0.5,SVG(430,CLK(456,215,165,t*70)+ARCARR(456,215,195,GOLD)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хариулт нь тэнгэрт',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const tg=W(si,'газарт'),a=(-50+t*14)*Math.PI/180;
  let g=`<ellipse cx="456" cy="330" rx="330" ry="70" stroke="rgba(255,255,255,.5)" stroke-width="4" fill="rgba(255,255,255,.04)"/><path d="M456 330V130" stroke="#fff" stroke-width="12"/><path d="M456 330L${(456+250*Math.sin(a)).toFixed(1)} ${(330+52*Math.cos(a)).toFixed(1)}" stroke="rgba(0,0,0,.75)" stroke-width="16"/><path d="M456 330L${(456+250*Math.sin(a)).toFixed(1)} ${(330+52*Math.cos(a)).toFixed(1)}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 10"/>`;
  g+=`<circle cx="${(456-300*Math.sin(a)).toFixed(1)}" cy="70" r="36" fill="${GOLD}" stroke="none" style="filter:drop-shadow(0 0 26px ${GOLD})"/>`+TXT(456,440,'модны сүүдэр цаг заана',34,'#fff',O((t-tg)/0.4),400);
  let h=TITLE(t+0.25,84,330,[['Анхны цаг бол','lt',60,'',0.05],['Нарны цаг','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Сүүдэр = цагийн зүү',(t-tg)/0.4,GOLD,40)+POP((t-tg)/0.3);
  return h;
},
s2(t,d,si){
  const ts=W(si,'сүүдэр'),k=Math.max(0,Math.min(1,(t-0.5)/(d-1.2))),sa=Math.PI*(1-k),sx=456+330*Math.cos(sa),sy=250-200*Math.sin(sa);
  const hx=456-(sx-456)*.55,hy=330+ (60*Math.sin(sa));
  let g=`<path d="M126 250A330 200 0 0 1 786 250" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="8 10"/><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="34" fill="${GOLD}" stroke="none" style="filter:drop-shadow(0 0 26px ${GOLD})"/>`;
  g+=`<path d="M456 330V230" stroke="#fff" stroke-width="10"/><path d="M456 330L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="${GOLD}" stroke-width="8"/>`+TXT(126,300,'зүүн',32,'#fff',.8,500)+TXT(786,300,'баруун',32,'#fff',.8,500)+TXT(456,40,'өмнөд тэнгэр',30,'#fff',.6,400)+ARCARR(456,360,90,GOLD,1,O((t-ts)/0.4));
  let h=TITLE(t+0.25,84,330,[['Дэлхийн хойд хагаст','lt',58,'',0.05],['Сүүдэр эргэнэ','bd',110,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,SVG(470,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Яг цагийн зүү шиг чиглэлд',(t-ts)/0.4,GOLD,40)+POP((t-ts)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'дуурайсан');
  let g=CLK(456,215,165,t*60)+ARCARR(456,215,195,GOLD);
  let h=TITLE(t+0.25,84,330,[['Механик цаг','lt',60,'',0.05],['Дуурайсан','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,430,(t+0.1)/0.5,SVG(430,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Хүмүүсийн дассан чиглэл',(t-td)/0.4,GOLD,40)+POP((t-td)/0.3);
  return h;
},
s4(t,d,si){
  const te=W(si,'эсрэг');
  let g=CLK(250,200,140,t*60)+TXT(250,400,'хойд хагас',34,'#fff',1,500)+CLK(662,200,140,t*60,'#fff',O((t-0.5)/0.4),-1)+ARCARR(662,200,168,RED,-1,O((t-te)/0.4))+TXT(662,400,'өмнөд хагас',34,RED,O((t-0.5)/0.4),700);
  let h=TITLE(t+0.25,84,330,[['Өмнөд хагаст зохиосон бол','lt',52,'',0.05],['Эсрэг тийш','bd',124,`color:${RED}`,0.2]]);
  h+=V.card(84,640,912,440,(t+0.1)/0.5,SVG(440,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Бүх цаг эсрэг эргэх байлаа',(t-te)/0.4,RED,40)+POP((t-te)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
