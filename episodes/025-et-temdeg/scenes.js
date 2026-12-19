// @ тэмдгийн түүх — design v4
const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

const AT=(x,y,fs,col,op=1,w=912)=>`<div class="bd" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;text-align:center;font-size:${fs}px;line-height:1;text-transform:none;color:${col};opacity:${op}">@</div>`;
const WORD=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;text-transform:none;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
Object.assign(scenes,{
hook(t,d,si){
  let h=TITLE(t+0.4,84,330,[['Имэйлээс өмнө','lt',60,'',0.05],['400 жил','bd',150,`color:${GOLD}`,0.2],['хэрэглэж байсан','bd',70,'',0.35]]);
  h+=V.card(84,810,912,420,(t+0.6)/0.5,AT(0,70,280,GOLD),44,'overflow:hidden');
  h+=V.chip(84,1388,'Худалдаачдын тэмдэг',(t-1.2)/0.4,GOLD,40)+POP((t-1.6)/0.3);
  return h;
},
s1(t,d,si){
  const ta=W(si,'арван'),tt=W(si,'тус');
  let c=LBL('Худалдаачны тэмдэглэл')+WORD('10 ширхэг <span style="color:'+GOLD+'">@</span> 2 зоос',150,96,'#fff',O((t-ta)/0.4))+SUB('тус бүр нь 2 зоос гэсэн үг',300,40,O((t-tt)/0.4));
  let h=TITLE(t+0.25,84,330,[['Үнэ бичдэг тэмдэг','lt',58,'',0.05],['Тус бүр','bd',140,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,420,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'1500-аад оны Итали',(t-tt)/0.4,GOLD,40)+POP((t-ta)/0.3);
  return h;
},
s2(t,d,si){
  const tn=W(si,'нэр'),tg=W(si,'гар');
  let c=LBL('Анхны имэйл хаяг')+WORD('нэр <span style="color:'+GOLD+'">@</span> компьютер',150,92,'#fff',O((t-tn)/0.4))+SUB('Гар дээр бараг хэрэглэгддэггүй тэмдэг',300,38,O((t-tg)/0.4));
  let h=TITLE(t+0.25,84,330,[['Анхны имэйл','lt',60,'',0.05],['1971','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,420,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Рэй Томлинсон сонгосон',(t-tg)/0.4,GOLD,40)+POP((t-tn)/0.3);
  return h;
},
s3(t,d,si){
  const a=[W(si,'оросууд'),W(si,'италичууд'),W(si,'голландчууд')],n=[['Орос','нохой'],['Итали','эмгэн хумс'],['Голланд','сармагчны сүүл']];
  let c=n.map(([u,w],i)=>`<div style="position:absolute;left:60px;right:60px;top:${50+i*135}px;height:110px;display:flex;align-items:center;justify-content:space-between;border-bottom:${i<2?'2px solid rgba(255,255,255,.15)':'none'};opacity:${O((t-a[i])/0.4)}"><span class="lt" style="font-size:44px">${u}</span><span class="bd" style="font-size:56px;color:${GOLD}">${w}</span></div>`).join('');
  let h=TITLE(t+0.25,84,330,[['Улс бүр өөрөөр','lt',58,'',0.05],['Нэрлэдэг','bd',130,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Нэг тэмдэг, олон нэр',(t-a[2])/0.4,GOLD,40)+a.map(x=>POP((t-x)/0.3)).join('');
  return h;
},
s4(t,d,si){
  const tu=W(si,'утга'),tx=W(si,'хэн');
  let c=AT(0,40,190,GOLD)+WORD('at = хаана',250,84,'#fff',O((t-tu)/0.4))+SUB('хэн @ хаана',360,44,O((t-tx)/0.4));
  let h=TITLE(t+0.25,84,330,[['Англиар зүгээр л','lt',58,'',0.05],['Эт','bd',150,`color:${GOLD}`,0.2]]);
  h+=V.card(84,640,912,470,(t+0.1)/0.5,c,44,'overflow:hidden');
  h+=V.chip(84,1388,'Хэн, хаана гэдгийг заана',(t-tx)/0.4,GOLD,40)+POP((t-tu)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['Өдөр бүр','нэг шинэ түүх','МонголМааг']);},
});
['hook','s1','s2','s3','s4'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.1;});
