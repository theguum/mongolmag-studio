const RED='#FF1F1F',GOLD='#FFD23F',GREEN='#3BD16F',BLU='#4FB6FF',INK='#F4F4F6';
const POP=k=>(ap(k,0),'');
const O=k=>eo(k).toFixed(3);
const LBL=(tx,fs=22)=>`<div class="meta" style="position:absolute;left:40px;top:28px;font-size:${fs}px">${tx}</div>`;
const BIG=(tx,y,fs,col,op=1)=>`<div class="bd" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;line-height:1;white-space:nowrap;color:${col};opacity:${op}">${tx}</div>`;
const SUB=(tx,y,fs=30,op=1)=>`<div class="lt" style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:${fs}px;white-space:nowrap;opacity:${op}">${tx}</div>`;
const SVG=(h,inner)=>`<svg style="position:absolute;left:0;top:0;overflow:visible" width="912" height="${h}" viewBox="0 0 912 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const TXT=(x,y,tx,fs=34,col='#fff',op=1,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}" stroke="none" opacity="${op}" font-family="inherit">${tx}</text>`;
const NT='text-transform:none;';

// ---- v5 (12/19): том карт, тод хүрээ, карт доторх тайлбар мөр, хадмал доор — идэвхтэй үг улаан дэвсгэртэй
document.head.insertAdjacentHTML('beforeend',`<style>
#cap{top:1296px;font-size:68px;line-height:1.22;text-shadow:0 4px 18px rgba(0,0,0,.7)}
#cap .on{color:#fff;background:#FF1F1F;box-shadow:0 0 0 12px #FF1F1F;border-radius:6px;text-shadow:none}
#cap .up{opacity:.4}
</style>`);
const P5='overflow:hidden;background:linear-gradient(180deg,rgba(22,22,28,.92),rgba(10,10,13,.94));border:2px solid rgba(255,255,255,.16);box-shadow:0 30px 80px rgba(0,0,0,.55);backdrop-filter:none';
const FOOT=(tx,k,col=GOLD)=>`<div style="position:absolute;left:0;right:0;bottom:0;height:104px;border-top:2px solid rgba(255,255,255,.12);background:rgba(255,255,255,.045);display:flex;align-items:center;gap:20px;padding:0 44px;font-size:40px;font-weight:600;white-space:nowrap"><i style="width:18px;height:18px;border-radius:50%;background:${col};display:block;flex:none"></i><span style="opacity:${(0.4+0.6*O(k)).toFixed(3)}">${tx}</span></div>`;
// CARD5: 912×610 карт (y 630–1240). inner нь 506px өндөр талбайд багтана
const CARD5=(k,inner,foot,fk,fcol)=>V.card(84,630,912,610,k,inner+FOOT(foot,fk,fcol),44,P5);

const YTBTN=(x,y,w,k,txt)=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:110px;border-radius:999px;background:#FF0000;display:flex;align-items:center;justify-content:center;gap:22px;font-size:46px;font-weight:800;color:#fff;box-shadow:0 0 50px rgba(255,0,0,.5);${ap(k)}"><svg width="64" height="46" viewBox="0 0 64 46"><rect width="64" height="46" rx="12" fill="#fff"/><path d="M26 13L44 23L26 33Z" fill="#FF0000"/></svg>${txt}</div>`;
const CONF=(t)=>{let h='';for(let i=0;i<30;i++){const r=V.rnd(i),r2=V.rnd(i+77),x=60+r*792,y0=-40-r2*300,y=y0+Math.max(0,t-0.9)*(260+r*220),rot=(t*200*(r-.5)).toFixed(0),c=[GOLD,RED,'#fff',BLU][i%4];h+=`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="14" height="26" rx="3" fill="${c}" stroke="none" opacity="${t>0.9?(0.9*Math.max(0,1-(t-2.4)/0.8)).toFixed(2):0}" transform="rotate(${rot} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;}return h;};
Object.assign(scenes,{
hook(t,d,si){
  const k=Math.max(0,Math.min(1,(t-0.4)/1.6)),n=Math.round(100*(1-Math.pow(1-k,3)));
  let h=TITLE(t+0.4,84,330,[['Баярлалаа!','lt',64,'',0.05],['100 дагагч','bd',140,`color:${GOLD}`,0.2]]);
  let g=CONF(t)+TXT(456,330,String(n),300,n>=100?GOLD:'#fff',1,800)+TXT(456,420,'YouTube дагагч',52,'rgba(255,255,255,.8)',O((t-0.6)/0.4),600);
  h+=CARD5((t+0.6)/0.5,SVG(506,g),'МонголМааг · YouTube',(t-1.2)/0.4,RED)+POP((t-2)/0.3);
  return h;
},
s1(t,d,si){
  const tm=W(si,'мянга');
  let g=TXT(456,150,'100',120,GOLD,1,800)+`<path d="M220 240H692" stroke="rgba(255,255,255,.2)" stroke-width="10" stroke-linecap="round"/><path d="M220 240H${(220+472*0.1*Math.min(1,Math.max(0,(t-0.3)/0.8))).toFixed(0)}" stroke="${GOLD}" stroke-width="10" stroke-linecap="round"/>`+TXT(456,400,'1 000',170,'#fff',O((t-tm)/0.4),800)+TXT(456,460,'дараагийн зорилго',40,'rgba(255,255,255,.75)',O((t-tm)/0.4),500);
  let h=TITLE(t+0.25,84,330,[['Өдөр бүр нэг шинэ мэдлэг','lt',56,'',0.05],['Зорилго: 1 000','bd',112,`color:${GOLD}`,0.2]]);
  h+=CARD5((t+0.1)/0.5,SVG(506,g),'Хамтдаа мянга хүрье',(t-tm)/0.4)+POP((t-tm)/0.3);
  return h;
},
cta(t,d,si){return CTA(t,si,['YouTube дээр','урт бичлэгүүд','МонголМааг']);},
});
['hook','s1'].forEach(k=>{scenes[k].mood='#FFD23F';scenes[k].moodOp=.08;});
