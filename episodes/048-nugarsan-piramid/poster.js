// 048 Нугарсан пирамид: how the Egyptians learned to build a smooth pyramid. Photos from L036.
const PI='../episodes/L036-piramid/img/';
const CB='Ivrienen · CC BY 3.0',CJ='Jerzy Strzelecki · CC BY-SA 3.0',CR0='Middle East Minorities · CC BY 4.0',CK='Douwe C. van der Zee · CC BY-SA 4.0';
window.EP=PHOTOREEL({q:'Энэ пирамид яагаад',h:'Нугарсан?',cred:CB,
hero:a=>(t,st)=>a.PC(PI+'bent.jpg',t,{st0:st,at:'50% 60%',z0:1.12,z1:1.24}),
tags:(t,at,st0)=>TG('≈ 4600 жил',250,1665,56,'d',t,at,{st0,ph:1})+TG('Алдаа юу?',820,1665,56,'o',t,at+(st0?0:.05),{st0,ph:2}),
hook:{},
scenes:a=>[
a.Z('s1',{pop:[a.W('s1','зургаан')]},t=>a.HD(t,[[0,'Анхных нь','Жосер хааны пирамид'],[a.W('s1','зургаан')-.08,'6 давхар','Гөлгөр биш, шат шиг']])+a.PC(PI+'djoser.jpg',t,{at:'52% 60%',z0:1.12,z1:1.3,po:'52% 60%'})+CRED(CJ)),
a.Z('s2',{},t=>a.HD(t,[[0,'Снофру','Хуфугийн аав'],[a.W('s2','гөлгөр')-.08,'Гөлгөр','Шинэ зорилго']])+SVG((()=>{const k=eio((t-.15)/1.1),g=eio((t-a.W('s2','гөлгөр'))/.9),st=Array.from({length:6},(_,i)=>{const w=820*(1-i/6.4),y=1410-(i+1)*96;return `<rect x="${f1(540-w/2)}" y="${y}" width="${f1(w)}" height="98" rx="8" fill="#FFB58F" opacity="${f3(clamp(k*7-i)*(1-g*.72))}"/>`;}).join('');return st+`<path d="M540 806L${f1(540+470*g)} 1410H${f1(540-470*g)}Z" fill="url(#pg)" opacity="${f3(g)}"/><defs><linearGradient id="pg" x1="0" x2="1"><stop offset=".3" stop-color="#FFF1E8"/><stop offset=".75" stop-color="#FF9A6B"/></linearGradient></defs>`;})(),'filter:drop-shadow(0 40px 40px rgba(20,4,8,.5))')),
a.Z('s3',{hit:[a.W('s3','суужээ')],pop:[a.W('s3','налууг')]},t=>{const b=a.W('s3','суужээ')-.08,n=a.W('s3','налууг')-.08,q=eio((t-n)/.8);return a.HD(t,[[0,'Голд нь','Барилга хүрээд ирэхэд'],[b,'Суужээ','Байгууламж'],[n,'Налууг','Огцом багасгав']])+a.PC(PI+'bent.jpg',t,{at:'50% 60%',z0:1.2,z1:1.34,po:'50% 60%'})+(q>0?TG('Доод тал: эгц',280,1665,52,'d',t,n+.2,{ph:1})+TG('Дээд тал: налуу',780,1665,52,'o',t,n+.5,{ph:2}):'')+CRED(CB);}),
a.Z('s4',{},t=>a.HD(t,[[0,'Өнөөдөр ч','Тийм болохоор'],[a.W('s4','нугарсан')-.08,'Нугарсан','Одоо ч ингэж харагддаг']])+a.PC(PI+'bent.jpg',t,{at:'60% 40%',z0:1.5,z1:1.75,po:'64% 34%',ph:1})+CRED(CB)),
a.Z('s5',{pop:[a.W('s5','улаан')]},t=>a.HD(t,[[0,'Болов!','Дараагийн оролдлого'],[a.W('s5','улаан')-.08,'Улаан','Анхны жинхэнэ гөлгөр пирамид']])+a.PC(PI+'red.jpg',t,{at:'45% 60%',z0:1.1,z1:1.3,po:'45% 60%'})+CRED(CR0)),
a.Z('s6',{hit:[a.W('s6','их')]},t=>a.HD(t,[[0,'Хүү нь','Тэр туршлага дээр'],[a.W('s6','их')-.08,'Их пирамид','Хуфу хаан']])+a.PC(PI+'khufu.jpg',t,{at:'50% 60%',z0:1.05,z1:1.25,po:'50% 50%'})+TG('146 м',540,1665,62,'o',t,a.W('s6','их')+.2)+CRED(CK)),
]});
