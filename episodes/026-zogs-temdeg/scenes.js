// Зогс тэмдэг яагаад найман өнцөгт — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const OCT=(cx,cy,r,col,fill,op=1,sw=8)=>{let p=[];for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1));}return `<polygon points="${p.join(' ')}" stroke="${col}" stroke-width="${sw}" fill="${fill}" opacity="${op}"/>`;};
const STOP=(cx,cy,r,fill=RED,op=1,tx='STOP')=>`<g opacity="${op}">${OCT(cx,cy,r,'#fff',fill,1,r*.07)}${tx?TXT(cx,cy+r*.17,tx,r*.5,'#fff',1,800):''}</g>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Зогс тэмдэг яагаад','lt',58,'',0.05],['8 өнцөгт','bd',150,`color:${GOLD}`,0.2],['вэ?','bd',90,'',0.35]]);
  h+=V.card(84,810,912,430,(t+0.6)/0.5,SVG(430,STOP(456,215,160)),44,'overflow:hidden');
  h+=V.chip(84,1388,'Шалтгаан нь ар талд нь',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const ta=W(si,'ар'),te=W(si,'эсрэг');
  let g=STOP(250,200,140)+TXT(250,400,'урд тал',36,'#fff',1,500)+`<g opacity="${O((t-te)/0.4)}">${OCT(662,200,140,'#fff','rgba(255,255,255,.12)',1,10)}${TXT(662,400,'ар тал',36,GOLD,1,700)}</g>`;
  let h=TITLE(t+0.25,84,330,[['Ийм хэлбэртэй тэмдэг','lt',54,'',0.05],['Ганцхан','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Ар талаас нь ч танина',(t-ta)/0.4,GOLD,40)+POP((t-te)/0.3);
  return h;
},
s2(t,d,si){
  const tb=W(si,'бичээс'),k=Math.max(0,Math.min(1,(t-0.4)/1.2));
  let g=STOP(456,210,150)+`<g opacity="${(k*.92).toFixed(2)}">${OCT(456,210,146,'none','#E9EEF5',1,0)}</g>`+OCT(456,210,150,'#fff','none',1,10);
  let h=TITLE(t+0.25,84,330,[['Цас бүрхсэн ч','lt',60,'',0.05],['Танигдана','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,430,(t+0.1)/0.5,SVG(430,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Бичээсгүй ч хэлбэрээр нь мэднэ',(t-tb)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s3(t,d,si){
  const td=W(si,'дугуй'),tn=W(si,'найман',1)>0?W(si,'найман',1):W(si,'найман');
  let g=`<g opacity="${O((t-td)/0.4)}"><circle cx="200" cy="190" r="110" stroke="#fff" stroke-width="9" fill="rgba(255,255,255,.08)"/>${TXT(200,370,'төмөр зам',34,'#fff',1,500)}${TXT(200,415,'хамгийн аюултай',26,'#fff',.7,400)}</g>`;
  g+=`<g opacity="${O((t-tn)/0.4)}">${OCT(456,190,115,GOLD,'rgba(255,210,63,.15)',1,9)}${TXT(456,370,'зогс',34,GOLD,1,700)}</g>`;
  g+=`<g opacity="${O((t-tn-0.5)/0.4)}"><polygon points="712,90 812,190 712,290 612,190" stroke="#fff" stroke-width="9" fill="rgba(255,255,255,.08)"/>${TXT(712,370,'анхаар',34,'#fff',1,500)}</g>`;
  let h=TITLE(t+0.25,84,330,[['Өнцөг олон байх тусам','lt',54,'',0.05],['Аюул их','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,460,(t+0.1)/0.5,SVG(460,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'1923 оны дүрэм, АНУ',(t-td)/0.4,GOLD,40)+POP((t-td)/0.3)+POP((t-tn)/0.3);
  return h;
},
s4(t,d,si){
  const tu=W(si,'мянга');
  let g=STOP(250,200,135,'#E8B800',1)+TXT(250,395,'анх: шар',36,GOLD,1,600)+TXT(456,215,'→',70,'#fff',O((t-tu)/0.4),300)+STOP(662,200,135,RED,O((t-tu)/0.4))+TXT(662,395,'1954 оноос: улаан',36,'#fff',O((t-tu)/0.4),600);
  let h=TITLE(t+0.25,84,330,[['Анх ямар өнгөтэй байсан','lt',52,'',0.05],['Шар','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,450,(t+0.1)/0.5,SVG(450,g),44,'overflow:hidden');
  h+=V.chip(84,1388,'Бүдгэрдэггүй улаан будаг байгаагүй',(t-tu)/0.4,RED,38)+POP((t-tu)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ нууц','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FF1F1F';scenes[k].moodOp=.1;});
