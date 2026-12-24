// Profile picture (Facebook, YouTube and Instagram show it as a circle): the glass plate with the logo in the middle.
const BG=()=>`<div class="a" style="inset:0;background:radial-gradient(75% 75% at 50% 44%,#2f2d2d 0%,#161515 56%,#0b0b0b 100%)"></div>${BEAM(-460,-40,1600,300,-52,.8)}${BEAM(120,760,1500,300,-52,.55,72,1)}${AIR(540,990,420,200,.16)}`;
const ART={w:1080,h:1080,html:()=>BG()+HERO({x:540,y:540,w:856,h:856,r:.5,a:90,p:1.25,th:1.5,t:1.15},BG(),{run:0})+LOGO(540,540-226,452,'filter:drop-shadow(0 6px 30px rgba(0,0,0,.45))')};
