// A005 «Баян-Өлгий» cover: the real golden eagle (Altaihunters, CC BY-SA 3.0, Wikimedia Commons: cut out of the sky and mirrored only) above the Tavan Bogd massif (real.py: bogd, KIND=bare, real heights, real light)
window.ART=()=>{const L=[['Та',230],['Баян-Өлгийг',190],['хэр сайн',190],['мэдэх вэ?',190]],X=66,I='../episodes/A005-bayan-ulgii/img/';
 return {light:blob(1420,560,1600,1300,'#F9572F',.95)+RAY(1500,260,1200,18,-22,.5),
  html:`<div class="a" style="left:862px;top:176px;width:1630px;height:749px;background:url(${I}eagle-photo.webp) center/100% 100% no-repeat;filter:drop-shadow(0 34px 34px rgba(20,4,8,.5));z-index:1"></div><div class="a" style="left:738px;top:572px;width:1500px;height:1003px;background:url(${I}${window.BARE||'bogd-bare.webp'}) center/100% 100% no-repeat;z-index:2"></div>`
   +`<div class="a" style="inset:0;z-index:3">`+L.map(([s,m],i)=>{const w=[240,800,745,800][i],fs=FITW(s,w,m);return BIG(s,X+w/2,[128,358,503,693][i],fs);}).join('')
   +TG('Хамгийн өндөр оргил энд',462,968,58,'o',9,0,{st0:1,r:-2})+`<div class="a" style="left:66px;top:1040px;width:620px;font-size:22px;color:rgba(255,236,226,.72)">Зураг: Altaihunters · CC BY-SA 3.0</div></div>`};};
