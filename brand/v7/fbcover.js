// Facebook cover, 1640×924. Computers show the middle strip 1640×607 (y 158–766), phones everything; the profile picture covers the lower left corner.
const BG=()=>`<div class="a" style="inset:0;background:#0a0809"></div>`+AUR(820,690,1800,760,.8)+AUR(820,-90,1600,460,.4)+GHOST([[230,800,420,190,-10,14,.5],[1430,110,420,190,10,14,.5],[1390,840,380,170,8,17,.4],[250,120,380,170,-9,17,.4]],0);
const TOP=[['Түүх',214,352,226,122,52,180],['Байгаль',188,506,278,146,50,180],['Дизайн',1438,340,250,122,50,0],['Шинжлэх<br>ухаан',1460,506,284,172,44,0]];
const ART={w:1640,h:924,html:()=>BG()
 +`<div class="a" style="inset:0;opacity:.75">${DIAL(820,1200,1096,4,{deg:1.8,len:40,span:32,needle:0,dot:64})}</div>`
 +TOP.map(([t,x,y,w,h,fs,a])=>P({x,y,w,h,r:.5,a,p:.95,th:1.1,t:1},{run:0,u:1.7,frost:true,c:COL(LN(t,fs,'g'),'line-height:1')})).join('')
 +HERO({x:820,y:462,w:940,h:520,r:.5,a:90,p:1.2,th:1.3,t:1.15},BG(),{run:0,u:1.1,c:`<div class="col" style="justify-content:flex-end;padding-bottom:82px">${LN('Өдөр бүр',96,'g')}${LN('нэг шинэ мэдлэг',96,'g')}</div>`})
 +LOGO(820,250,124)};
