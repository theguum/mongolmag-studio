// YouTube channel banner, 2560×1440. Computers show the middle strip 2560×423, phones only its middle 1546×423, TVs everything.
const BG=()=>`<div class="a" style="inset:0;background:radial-gradient(75% 75% at 50% 44%,#2f2d2d 0%,#161515 56%,#0b0b0b 100%)"></div>${BEAM(-700,250,2300,460,-52,.75,100)}${BEAM(1250,600,2300,460,-52,.55,100,1)}${BEAM(500,-700,2000,360,-52,.35,100)}${AIR(1280,930,900,170,.13)}`;
// topic plates left and right of the main one (computers and TVs); x,y,w,h, lit side
const TOP=[['Намтар',146,638,232,146,50,180],['Түүх',402,638,256,146,60,180],['Байгаль',280,810,500,170,76,180],['Дизайн',2170,638,284,146,60,0],['21 аймаг',2430,638,212,146,46,0],['Шинжлэх ухаан',2282,810,508,170,64,0]];
const ART={w:2560,h:1440,html:()=>BG()
 +`<div class="a" style="inset:0;opacity:.75">${DIAL(1280,1780,1500,4,{deg:1.5,len:52,span:40,nd:0,nu:0,needle:0,dot:80})}</div>`
 +TOP.map(([t,x,y,w,h,fs,a])=>P({x,y,w,h,r:.5,a,p:.95,th:1.1,t:1},{run:0,u:1.7,frost:true,c:COL(LN(t,fs,'g'))})).join('')
 +HERO({x:1280,y:720,w:1440,h:360,r:.5,a:90,p:1.2,th:1.25,t:1.15},BG(),{run:0,u:1.25,c:`<div class="col" style="justify-content:flex-end;padding-bottom:58px">${LN('Өдөр бүр нэг шинэ мэдлэг',102,'g')}</div>`})
 +LOGO(1280,580,126)};
