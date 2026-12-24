// Profile picture (Facebook, YouTube and Instagram show it as a circle): the glass plate with the logo in the middle.
const BG=()=>`<div class="a" style="inset:0;background:#0a0809"></div>`+AUR(600,640,1700,1400,.95);
const ART={w:1080,h:1080,html:()=>BG()+HERO({x:540,y:540,w:800,h:800,r:.5,a:90,p:1.25,th:1.5,t:1.15},BG(),{run:0})+LOGO(540,540-218,436)};
