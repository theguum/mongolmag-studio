// 081 «Алтан гадас яагаад байрнаасаа хөдөлдөггүй вэ?» Story structure (engine/storyreel.js). Film: L033.
// Polaris stands about 0.6° from the point to which the Earth's axis leads, so it draws one small circle a day (its width is a little more than two Moons); in about 12 000 years the axis will point near Vega (earthsky.org, space.com).
// Pictures: a ger at night, a golden stake with a tethered felt horse, the turning Earth (real.py: Blender; Earth: NASA Blue Marble, public domain; light: Poly Haven, CC0); full moon (Gregory H. Revera, CC BY-SA 3.0).
// The sky is drawn from the real places of the bright stars round the pole, as it stands over Mongolia on a January evening, looking north: it turns to the left above the pole.
{const IM=f=>'../episodes/081-altan-gadas/img/'+f,CD=()=>T.end-T.scenes.find(x=>x.k==='cta').start+.05,REV='NASA · Gregory H. Revera (CC BY-SA 3.0)';
const CW=1000,CH0=600,CY=1138,PX=500,PY=128,NIGHT='background:linear-gradient(180deg,#050A1C,#0D1B40 48%,#24406F 82%,#3A5C8E)';
const ABS=(x,y,w,h,css='',q='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;${css}">${q}</div>`;
const CARD=(x,y,w,h,inner,tf='none',css='')=>`<div class="a" style="left:${f1(x-w/2)}px;top:${f1(y-h/2)}px;width:${f1(w)}px;height:${f1(h)}px;border-radius:56px;overflow:hidden;transform:${tf};box-shadow:0 50px 90px rgba(20,4,8,.6),0 0 0 2px rgba(255,226,210,.22);${css}">${inner}</div>`;
const PILL=(tx,x,y,fs,k,c)=>k<=0?'':`<div class="tag ${c}" style="left:${f1(x)}px;top:${f1(y)}px;font-size:${fs}px;padding:.42em .74em .46em;white-space:nowrap;transform:translate(-50%,-50%) translateY(${f1((1-k)*40)}px) scale(${f3(.5+.5*k)});opacity:${f3(clamp(k*2))}">${tx}</div>`;
const STRIP=(f,cols,rows,i,w,h,x,y,css='')=>`<div class="a" style="left:${f1(x)}px;top:${f1(y)}px;width:${f1(w)}px;height:${f1(h)}px;background:url(${IM(f)}) ${f1(-(i%cols)*w)}px ${f1(-(i/cols|0)*h)}px/${f1(w*cols)}px ${f1(h*rows)}px no-repeat;${css}"></div>`;
const TIP=(tx,x,y,tx2,ty2,k,fs=46,c='d')=>k<=0?'':`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;opacity:${f3(clamp(k*2))}"><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(lerp(x,tx2,clamp(k)))}" y2="${f1(lerp(y,ty2,clamp(k)))}" stroke="#FFF3E6" stroke-width="5" stroke-linecap="round"/><circle cx="${f1(tx2)}" cy="${f1(ty2)}" r="${f1(11*clamp(k))}" fill="#FFF3E6"/></svg>`+PILL(tx,x,y,fs,k,c);
const GLOW=(x,y,r,c='255,236,196',o=1)=>`<div class="a" style="left:${f1(x-r*4)}px;top:${f1(y-r*4)}px;width:${f1(r*8)}px;height:${f1(r*8)}px;opacity:${f3(o)};background:radial-gradient(closest-side,#fff 0,#fff 9%,rgba(${c},.85) 14%,rgba(${c},.28) 34%,rgba(${c},.08) 62%,transparent)"></div>`;
// bright stars: [hour angle on the sky (RA, hours), declination, size]; J2000
const ST=[[11.062,61.75,5],[11.031,56.38,4.4],[11.897,53.69,4.4],[12.257,57.03,3.4],[12.9,55.96,5],[13.399,54.93,4.6],[13.792,49.31,4.8],[14.845,74.16,4.4],[15.345,71.83,3.6],[16.292,75.76,2.2],[15.734,77.79,2.4],[16.766,82.04,2.4],[17.537,86.59,2.4],
[.153,59.15,4.2],[.675,56.54,4.4],[.945,60.72,4.4],[1.43,60.24,3.9],[1.907,63.67,3.2],[21.31,62.59,4],[21.478,70.56,3.2],[23.656,77.63,3.2],[22.828,66.2,2.9],[22.181,58.2,2.9],[18.616,38.78,6.4],[20.69,45.28,5.2],[5.278,46,6.4],[5.992,44.95,4.6],[17.943,51.49,4.2],[17.507,52.3,3.6],[14.073,64.38,3],[16.4,61.51,3.6],[17.146,65.71,3],[19.209,67.66,3],[18.351,72.73,2.8],[12.558,69.79,2.6],[15.415,58.97,3],[16.031,58.57,2.4],[11.523,69.33,2.6],[19.803,70.27,2.6],[3.405,49.86,4.2],[3.08,53.51,3.2],[9.525,63.06,2.8],[8.504,60.72,2.8],[8.987,48.04,3],[10.285,42.91,3],[14.535,38.31,2.8]]
.concat(Array.from({length:150},(_,i)=>[rnd(i,1)*24,90-Math.sqrt(rnd(i,2))*52,.9+rnd(i,3)*1.3]));
const DIP=[6,5,4,3,0,1,2,3];
// the sky round the pole: turn = degrees it has turned, trail = length of the traces in degrees, s = pixels for one degree
const SKY=(turn,trail,s=13,o=1,ln=.3)=>{const P=(ra,dec,a)=>{const H=(4.6-ra)*Math.PI/12+a*Math.PI/180,r=(90-dec)*s;return [PX-r*Math.sin(H),PY-r*Math.cos(H),r];};let h='';
 ST.forEach(([ra,dec,z],i)=>{const q=P(ra,dec,turn),c=['#FFFFFF','#DCE8FF','#FFE9CF'][i%3],b=P(ra,dec,turn-trail);if(q[2]>760)return;
  if(trail>.3)h+=`<path d="M${f1(b[0])} ${f1(b[1])}A${f1(q[2])} ${f1(q[2])} 0 ${trail>180?1:0} 0 ${f1(q[0])} ${f1(q[1])}" fill="none" stroke="${c}" stroke-width="${f1(z*.62)}" stroke-linecap="round" opacity="${z>2.1?.5:.26}"/>`;
  h+=`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(z)}" fill="${c}"/>`;});
 if(ln>0)h+=`<polyline points="${DIP.map(i=>P(ST[i][0],ST[i][1],turn)).map(q=>f1(q[0])+','+f1(q[1])).join(' ')}" fill="none" stroke="#DCE8FF" stroke-width="2.4" opacity="${f3(ln)}"/>`;
 return `<svg width="${CW}" height="${CH0}" style="position:absolute;left:0;top:0;opacity:${f3(o)}">${h}</svg>`;};
const POLE=(r=9)=>GLOW(PX,PY,r,'255,214,130');
const RG=(x,y,r,q,w=6,c='#FFC861')=>q<=0?'':`<svg width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${f1(2*Math.PI*r*clamp(q))} 9999" transform="rotate(-90 ${f1(x)} ${f1(y)})"/></svg>`;
const NIGHTC=(turn,trail,x='')=>`<div class="a" style="inset:0;${NIGHT}"></div>`+SKY(turn,trail)+POLE()+`<img src="${IM('night.webp')}" style="position:absolute;left:0;top:0;width:${CW}px">`+x;
// the Earth: lean = degrees its axis leans to the right; (x,y) = its middle; gives the picture and the place of the axis' tip
const GW=448,GH=608,GCY=.5235,TIPR=292;
const EARTH=(t,lean,x,y,s=1)=>STRIP('globe.webp',6,5,((Math.floor(t*9)%30)+30)%30,GW*s,GH*s,x-GW*s/2,y-GH*s*GCY,`transform:rotate(${f1(lean)}deg);transform-origin:50% ${f1(GCY*100)}%`);
const TOP=(lean,x,y,k=1)=>[x+Math.sin(lean*Math.PI/180)*TIPR*k,y-Math.cos(lean*Math.PI/180)*TIPR*k];
const DASH=(a,b,k)=>`<svg width="1080" height="1920" style="position:absolute;left:0;top:0"><line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(lerp(a[0],b[0],k))}" y2="${f1(lerp(a[1],b[1],k))}" stroke="#FFC861" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/></svg>`;
const HORSE=(q,css='')=>STRIP('stake.webp',8,8,((Math.floor(q)%60)+60)%60,1080,648,0,800,css);
window.EP=()=>STORYREEL({ask:[['Алтан гадас яагаад'],['Хөдөлдөггүй',1],['вэ?']],pin:'Алтан гадас яагаад байрнаасаа хөдөлдөггүй вэ?',hs:210,
hero:a=>(t,st)=>{const g=t-CD(),q=st?t:g,w=W('hook','байрнаасаа')-.1;return CARD(540,CY,CW,CH0,NIGHTC(q*7,18+Math.max(0,q)*6))+RG(40+PX,CY-300+PY,44,st?eo(clamp((t-W('hook','Алтан')-.1)/.5)):clamp((g+.6)/.5)*0,6);},
hook:{pop:[W('hook','Алтан')+.1],hit:[W('hook','хөдөлдөггүй')]},
beats:a=>{const te=W('a','тэнхлэгийн')-.1,uz=W('a','үзүүрт')-.1,ty=W('s1','Тэнхлэгийн')-.1,ba=W('s1','байрандаа')-.1,al=W('s2','алтан')-.1,bu=W('s2','Бусад')-.05,ad=W('s2','адуу')-.1,od=W('s3','Өдөрт')-.05,zu=W('s3','тойрог')-.1,ve=W('s4','Вега')-.15,or=W('s4','оронд')-.1;
const EX=540,EY=1196,LN=23.4;
return [
// the answer: the axis of the Earth leads to that star
a.B('a',{x:'none',pop:[.15,uz+.1],hit:[uz+.3]},t=>{const k=spr(t+.02,.74,7),tp=TOP(LN,EX,EY),s=TOP(LN,EX,EY,1.19),q=clamp((t-te)/.5);
 return a.HD(t,[[0,'Тэнхлэг дээр',a.CH('Хариулт')+'Дэлхийн эргэдэг']],{max:215})+(t<.5?CARD(540,CY+eio(clamp(t/.4))*1000,CW,CH0,NIGHTC(20+t*7,36)):'')+`<div class="a" style="inset:0;transform:translateY(${f1((1-k)*900)}px)">`+DASH(tp,s,q)+EARTH(t,LN,EX,EY)+GLOW(s[0],s[1],13,'255,214,130',clamp((t-uz+.25)/.3))+'</div>'+TIP('алтан гадас',884,930,s[0]+34,s[1]+8,spr(t-uz-.05,.5,9),50,'o')+TIP('тэнхлэг',250,960,(tp[0]+EX)/2+8,(tp[1]+EY)/2-96,spr(t-te,.5,9),50);}),
// 1: the sky turns, one star stays
a.B('s1',{x:'none',pop:[.15,ty+.1],hit:[ba+.1]},t=>{const k=spr(t+.02,.72,7),z=1+.34*eio(clamp((t-ty)/.9));
 return a.HD(t,[[-9,'Тэнхлэг дээр','Дэлхийн эргэдэг'],[0,'Од тойрно',a.CH('1')+'Дэлхий эргэхэд бүх'],[ty,'Нэг нь зогсоно','Тэнхлэгийн үзүүрт байгаа']],{max:215})+(t<.5?EARTH(t,LN,EX,EY+eio(clamp(t/.4))*900):'')
 +CARD(540,CY+(1-k)*1000,CW,CH0,`<div class="a" style="inset:0;transform:scale(${f3(z)});transform-origin:${PX}px ${PY}px">`+NIGHTC(t*16,Math.min(150,8+t*16))+'</div>')+RG(40+PX,CY-300+PY,50,eo(clamp((t-ba)/.5)),7);}),
// 2: the golden stake and the horse
a.B('s2',{x:'none',pop:[.15,al+.1,ad+.1],hit:[bu+.15]},t=>{const k=clamp(t/.35),q=t*11,an=2*Math.PI*(Math.floor(q)%60)/60-Math.PI/2,hx=540+Math.cos(an)*300,hy=1206-Math.sin(an)*118,u=spr(t-ad,.5,9);
 return a.HD(t,[[-9,'Нэг нь зогсоно','Тэнхлэгийн үзүүрт байгаа'],[0,'Алтан гадас',a.CH('2')+'Монголчууд нэрлэхдээ'],[bu,'Уясан адуу шиг','Бусад од тойрдог нь']],{max:210})+(k<1?CARD(540,CY,CW,CH0,NIGHTC(100,150),`scale(${f3(1+.1*k)})`,`opacity:${f3(1-k)}`):'')+HORSE(q,`opacity:${f3(k)}`)
 +TIP('алтан гадас',196,930,500,988,spr(t-al,.5,9)*(1-clamp((t-bu)/.25)),48,'o')+PILL('од',hx,hy-190,48,u,'d');}),
// 3: it does move a little
a.B('s3',{x:'none',pop:[.15,od+.1],hit:[zu+.3]},t=>{const k=spr(t+.02,.72,7),R=176,cx=356,cy=300,an=-t*50-60,q=clamp((t-od)/(T.scenes.find(x=>x.k==='s4').start-T.scenes.find(x=>x.k==='s3').start-od-.5)),A=(-60-Math.max(0,360*eio(q)))*Math.PI/180,x=cx+R*Math.cos(A),y=cy+R*Math.sin(A),L=360*eio(q);
 const tr=L<1?'':L>=359.5?`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#FFC861" stroke-width="7"/>`:`<path d="M${f1(cx+R*Math.cos(-Math.PI/3))} ${f1(cy+R*Math.sin(-Math.PI/3))}A${R} ${R} 0 ${L>180?1:0} 0 ${f1(x)} ${f1(y)}" fill="none" stroke="#FFC861" stroke-width="7" stroke-linecap="round"/>`;
 return a.HD(t,[[-9,'Уясан адуу шиг','Бусад од тойрдог нь'],[0,'Бага зэрэг',a.CH('3')+'Үнэндээ хөдөлдөг ч'],[od,'Жижиг тойрог','Өдөрт ердөө нэг']],{max:210})+(t<.5?HORSE(t*11+40,`opacity:${f3(1-clamp(t/.3))}`):'')
 +CARD(540,CY+(1-k)*1000,CW,CH0,`<div class="a" style="inset:0;background:linear-gradient(180deg,#060C22,#14264F)"></div><svg width="${CW}" height="${CH0}" style="position:absolute;left:0;top:0">`+Array.from({length:46},(_,i)=>`<circle cx="${f1(rnd(i,5)*1000)}" cy="${f1(rnd(i,6)*600)}" r="${f1(.8+rnd(i,7)*1.6)}" fill="#DCE8FF" opacity=".7"/>`).join('')+`<path d="M${cx-20} ${cy}h40M${cx} ${cy-20}v40" stroke="#FFF3E6" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#FFC861" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round" opacity=".6"/>${tr}</svg>`+GLOW(x,y,15,'255,214,130')+`<img src="${IM('moon.webp')}" style="position:absolute;left:${f1(760-74)}px;top:${f1(cy-74)}px;width:148px;border-radius:50%">`)
 +PILL('тэнхлэг',40+cx,CY-300+cy+66,38,spr(t-.5,.5,9),'d')+PILL('сар ийм том',800,CY-300+cy+122,42,spr(t-zu,.5,9),'d')+CRED(REV);}),
// 4: the axis itself leans round: in 12 000 years it leads to Vega
a.B('s4',{x:'none',pop:[.15,ve+.1],hit:[or+.3]},t=>{const k=spr(t+.02,.74,7),q=eio(clamp((t-.45)/Math.max(.8,ve+.35))),lean=LN*Math.cos(Math.PI*q),tp=TOP(lean,EX,EY),s0=TOP(LN,EX,EY,1.19),s1=TOP(-LN,EX,EY,1.19),yr=Math.round(12*q)*1000;
 return a.HD(t,[[-9,'Жижиг тойрог','Өдөрт ердөө нэг'],[0,'Дараагийнх нь',a.CH('4')+'12 000 жилийн дараа'],[ve,'Вега од','Алтан гадасны оронд']],{max:215})+(t<.5?CARD(540,CY+eio(clamp(t/.4))*1000,CW,CH0,'','none','background:linear-gradient(180deg,#060C22,#14264F)'):'')
 +`<div class="a" style="inset:0;transform:translateY(${f1((1-k)*900)}px)">`+DASH(tp,TOP(lean,EX,EY,1.16),1)+EARTH(t,lean,EX,EY)+GLOW(s0[0],s0[1],12,'255,214,130',1-.72*clamp((q-.15)/.4))+GLOW(s1[0],s1[1],9+8*clamp((t-ve)/.4),'190,214,255',.35+.65*clamp((q-.5)/.5))+'</div>'
 +TIP('алтан гадас',884,930,s0[0]+34,s0[1]+8,spr(t-.4,.5,9),46)+TIP('Вега',196,930,s1[0]-36,s1[1]+8,spr(t-ve,.5,9),56,'o')+PILL('+'+(yr>=1000?String(yr/1000)+' 000':'0')+' жил',846,1380,50,spr(t-.5,.5,9),'d');}),
];}})();}
