// L049 cover: a felt figure of today looks into the mirror and sees the old portrait (real.py: cover, real light; the 14th-century painting itself is unchanged, only the mirror's shape cuts its edges)
window.ART=()=>{const X=66,W=800,L=[['Та Чингис',128],['хааны',294],['удам уу?',585]];
 return {light:blob(1420,540,1700,1250,'#F9572F',.95)+RAY(1500,260,1200,18,-22,.5),
  html:`<div class="a" style="inset:0;z-index:1">`+THING('cover.webp',1395,-10,1030,1.1,{sh:.5})+`</div>`
   +`<div class="a" style="inset:0;z-index:3">`+L.map(([s,y])=>BIG(s,X+W/2,y,FITW(s,W,300))).join('')+TG('Дэлхийд 16 сая?',440,930,84,'o',9,0,{st0:1,r:-2})
   +`<div class="a" style="left:64px;top:1040px;width:640px;font-size:22px;color:rgba(255,236,226,.72)">Зураг: Чингис хааны хөрөг, XIV зуун</div></div>`};};
