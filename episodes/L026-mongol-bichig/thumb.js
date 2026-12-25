// L026 cover in the v8 look: the word «босоо» stands upright beside the real letter of Arghun Khan (1289, public domain), whose lines run the same way
const COLUMN=(tx,x,y,fs,step)=>[...tx].map((c,i)=>BIG(c,x,y+i*step,fs)).join('');
window.ART=()=>({light:blob(700,520,1700,1300,'#FF7A2E',1)+blob(250,420,900,900,'#FF9A48',.75)+blob(1000,560,700,1300,'#E8481F',.9)+blob(300,900,1200,700,'#F9572F',.9),
 html:`<div class="a" style="left:1150px;top:-60px;width:900px;height:1200px;transform:rotate(3deg);box-shadow:-40px 30px 90px rgba(20,4,8,.6),-3px 0 0 rgba(255,240,214,.8);overflow:hidden"><img src="${PIC('arghun-seal.jpg')}" class="a" style="left:0;top:0;width:900px;height:1200px;object-fit:cover"><div class="a" style="inset:0;background:linear-gradient(90deg,rgba(90,30,10,.34),rgba(255,255,255,.1) 9%,rgba(255,255,255,0) 40%,rgba(90,30,10,.2))"></div></div>`
 +BIG('Яагаад',440,330,FITW('Яагаад',700,300))+COLUMN('БОСОО',985,150,215,168)+TG('Монгол бичгийн нууц',435,740,62,'d',9,0,{st0:1,r:-2})
 +CRED('Аргун хааны захидал, 1289 он').replace('class="crd"','class="crd" style="right:auto;left:64px;text-align:left"')});
