// Profile picture (Facebook, YouTube and Instagram show it as a circle): the glass plate with the logo in the middle.
const BG=()=>`<div class="a" style="inset:0;background:linear-gradient(180deg,#1b1b1b 0%,#111111 60%,#0c0c0c 100%)"></div>${BEAM(-460,-40,1600,300,-52,.8)}${BEAM(120,760,1500,300,-52,.55,72,1)}${AIR(540,990,420,200,.16)}`;
const ART={w:1080,h:1080,html:()=>BG()+HERO({x:540,y:540,w:800,h:800,r:.5,a:90,p:1.25,th:1.5,t:1.15},BG(),{run:0})+LOGO(540,540-218,436)};
