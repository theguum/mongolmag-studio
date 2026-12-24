// YouTube banner 2560×1440: computers show the middle strip y 508–932, phones its middle 1546 px (x 507–2053), TVs everything
const PIC=n=>`${ROOT}brand/v8/img/${n}`;
const ART={w:2560,h:1440,html:()=>MESH(2560,1440,2)+WAVE(2560,1440)+RAY(2050,300,1700,22,-18,.5)+blob(1930,800,1300,1300,'#F9572F',.55)+LOGO(1280,528,92)
+TX('Өдөр бүр нэг',1280,642,60,'sm')+TX('шинэ мэдлэг',1280,712,178,'big')
+OBJ(PIC('khuur.png'),575,440,460,-7)+OBJ(PIC('earth.png'),2050,484,470,0)
+TAG('Түүх',290,626,50,'o')+TAG('Намтар',214,790,46,'d')+TAG('21 аймаг',2400,630,50,'o')+TAG('Шинжлэх ухаан',2360,836,42,'d')};
