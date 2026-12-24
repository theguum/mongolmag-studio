// shared pieces of the v8 look (stills and films)
const f1=x=>(+x).toFixed(1);
const blob=(x,y,w,h,c,o=1)=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;opacity:${o};background:radial-gradient(closest-side,${c} 0%,color-mix(in srgb,${c} 78%,transparent) 26%,color-mix(in srgb,${c} 40%,transparent) 54%,color-mix(in srgb,${c} 12%,transparent) 80%,transparent 100%)"></div>`;
// the light: dark at the top right, burning at the lower left; t moves it slowly
const MESH=(w,h,t=0,k=1)=>{const s=Math.sin(t*.5),c=Math.cos(t*.4);return `<div class="a" style="inset:0;background:#1A0C12"></div>`
 +blob(w*.42,h*(.86+.02*s),w*2.5,h*1.35,'#6D261F',1)+blob(w*(.02+.04*c),h*(.62+.03*s),w*1.5,h*1.0,'#F9572F',1*k)+blob(w*(.30+.05*s),h*1.06,w*1.9,h*.72,'#F9572F',1*k)+blob(w*(-.02+.03*c),h*(.80+.02*s),w*1.0,h*.62,'#FF9B77',.8*k)+blob(w*1.05,h*(.95+.02*c),w*.9,h*.5,'#F15A3A',.55*k);};
// two wide soft waves
const WAVE=(w,h,t=0)=>{const q=Math.sin(t*.45)*h*.015;return `<svg class="a" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="left:0;top:0"><defs><linearGradient id="w1" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#1A0C12" stop-opacity=".5"/><stop offset="1" stop-color="#1A0C12" stop-opacity=".05"/></linearGradient><linearGradient id="w2" x1="1" y1="0" x2="0" y2=".6"><stop offset="0" stop-color="#FF9B77" stop-opacity=".34"/><stop offset="1" stop-color="#F15A3A" stop-opacity="0"/></linearGradient></defs>
 <path fill="url(#w2)" d="M0 ${h*.56+q}C${w*.25} ${h*.5} ${w*.45} ${h*.66-q} ${w*.7} ${h*.56}S${w} ${h*.42} ${w} ${h*.42+q}V${h*.62}C${w*.8} ${h*.62} ${w*.6} ${h*.76+q} ${w*.38} ${h*.68}S0 ${h*.66} 0 ${h*.66}Z"/>
 <path fill="url(#w1)" d="M0 ${h*.70-q}C${w*.2} ${h*.82} ${w*.42} ${h*.72+q} ${w*.62} ${h*.78}S${w} ${h*.92} ${w} ${h*.80}V${h*.9}C${w*.8} ${h*1.0} ${w*.5} ${h*.86-q} ${w*.3} ${h*.89}S0 ${h*.80} 0 ${h*.80}Z"/></svg>`;};
// a thin blurred ray of light
const RAY=(x,y,len,th,rot,o=1)=>`<div class="a" style="left:${f1(x-len/2)}px;top:${f1(y-th/2)}px;width:${f1(len)}px;height:${f1(th)}px;transform:rotate(${rot}deg);opacity:${o};filter:blur(${f1(th*.35)}px);border-radius:50%;background:linear-gradient(90deg,transparent,#F15A3A 25%,#FFE2D2 55%,#FF9B77 70%,transparent)"></div>`;
const TX=(s,x,y,fs,cls='',st='')=>`<div class="a n ${cls}" style="left:${x}px;top:${y}px;font-size:${fs}px;transform:translateX(-50%);${st}">${s}</div>`;
const TAG=(s,x,y,fs,cls='d',st='')=>`<div class="tag ${cls}" style="left:${x}px;top:${y}px;font-size:${fs}px;padding:.62em .95em .66em;${st}">${s}</div>`;
// [LABEL | value] capsule
const DUO=(a,b,x,y,fs)=>`<div class="tag l" style="left:${x}px;top:${y}px;font-size:${fs}px;padding:.24em;border-radius:.8em;background:rgba(26,12,18,.55)"><span style="background:linear-gradient(180deg,#FF7650,#E4482A);border-radius:.6em;padding:.46em .75em .5em;color:#fff">${a}</span><span style="padding:0 .7em 0 .2em">${b}</span></div>`;
const ARR=`<svg width=".82em" height=".82em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" style="flex:none"><path d="M4 20L20 4M7 4h13v13"/></svg>`;
const OBJ=(src,x,y,w,rot=0,st='')=>`<img src="${src}" class="a" style="left:${x}px;top:${y}px;width:${w}px;transform:translateX(-50%) rotate(${rot}deg);filter:drop-shadow(0 40px 50px rgba(20,4,8,.55)) ${st}">`;
const LOGO=(x,y,h)=>`<img src="${ROOT}brand/logo/logo-mark-orange.svg" class="a" style="left:${x}px;top:${y}px;height:${h}px;transform:translateX(-50%)">`;
