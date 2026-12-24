// L039 cover in the v8 look: the Earth alone, cut out of a NASA photo
window.ART=()=>({light:blob(1500,640,1500,1250,'#F9572F',.95)+RAY(1500,260,1200,18,-22,.5),
 html:THING('earth.webp',1500,150,840,1,{sh:.65})+[['Бид',165,560,300],['ганцаараа',440,960,280],['юу?',690,560,300]].map(([s,y,w,m])=>BIG(s,70+w/2,y,FITW(s,w,m))).join('')
  +TG('Нэг дохио хариултгүй үлдсэн',1370,940,52,'o',9,0,{st0:1,r:-2})+'<div class="a n" style="left:74px;bottom:20px;font-size:21px;color:rgba(255,226,210,.8)">Зураг: NASA</div>'});
