// 044 Морин хуур: two strings of horse hair that neigh. Photos from L030 and L022.
const MK='../episodes/L030-morin-khuur/img/',H='../episodes/L022-mongol-mori/img/';
window.EP=PHOTOREEL({q:'Морь шиг',h:'Янцгаана',cred:'MN5 · CC0',
hero:a=>(t,st)=>a.FADE(a.CUT(H+'khuur.webp',1.3096,t,{st0:st,w:660,x:520,yb:1590,noshadow:1,sw:1.2})),
tags:(t,at,st0)=>TG('2 утас',230,1130,60,'o',t,at,{st0,ph:1})+TG('1 нум',860,1290,60,'d',t,at+(st0?0:.05),{st0,ph:2}),
hook:{},hookc:(a,t,d,first)=>{const g=a.W('hook','гэтэл')-.08;if(t<g)return first();const q=t-g,z=a.W('hook','давхиж')-.08-g;return a.HD(q,[[0,'Янцгаадаг','Морь шиг'],[z,'Давхидаг','Морь шиг']])+(q<z?a.PC(MK+'head.jpg',q,{at:'50% 30%'}):a.RAYS(540,1060,t,.5)+a.DUST(t,330,1380)+a.GAL(t,540,1390,960))+(q<z?CRED('MN5 · CC0'):CRED('E. Muybridge, 1878 · нийтийн өмч'));},
scenes:a=>[
a.Z('s1',{},t=>a.HD(t,[[0,'Морины сүүл','Утас нь юу вэ?'],[a.W('s1','хялгас')-.08,'Хялгас','Морины сүүлний']])+a.PC(H+'leo.jpg',t,{at:'0% 50%',z0:1.3,z1:1.5,po:'8% 70%'})+CRED('Brücke-Osteuropa · CC0')),
a.Z('s2',{pop:[a.W('s2','зуун'),a.W('s2','зуун',1)]},t=>{const A1=a.W('s2','зуун')-.08,e=a.W('s2','нарийн')-.08,B1=a.W('s2','зуун',1)-.08,S=(x,n,w,at,c)=>{const k=eio((t-at)/.9);if(k<=0)return '';return SVG(Array.from({length:n},(_,i)=>{const u=(i/(n-1)-.5)*w,v=(rnd(i,3)-.5)*22+a.sw(t,5,1.6,i*.4);return `<path d="M${f1(x+u*.35)} 775Q${f1(x+u*1.5+v)} ${f1(1050)} ${f1(x+u*.55)} ${f1(775+660*k)}" fill="none" stroke="${i%3?c:'#fff'}" stroke-width="2.6" opacity=".82"/>`;}).join(''),'filter:drop-shadow(0 22px 18px rgba(20,4,8,.5))');};
 return a.HD(t,[[0,'2 утас','Уламжлалаар'],[A1,'130 хялгас','Бүдүүн, эр утас'],[e,'Эм утас','Нарийн'],[B1,'105 хялгас','Нарийн, эм утас']])+S(320,130,330,.2,'#FFD9C2')+S(770,105,220,e-.1,'#FFB899')+TG('Эр · 130',320,1665,56,'o',t,A1+.2,{ph:1})+TG('Эм · 105',770,1665,56,'d',t,B1+.2,{ph:2});}),
a.Z('s3',{pop:[a.W('s3','янцгаана')]},t=>a.HD(t,[[0,'Огцом татна','Нумаа'],[a.W('s3','морь')-.08,'Янцгаана','Морь шиг']])+a.PC(MK+'khuur-full.jpg',t,{at:'60% 85%',z0:1.05,z1:1.25,po:'60% 80%'})+CRED('MN5 · CC0')),
a.Z('s4',{},t=>a.HD(t,[[0,'Богино цохилт','Жигд давтахад'],[a.W('s4','морины')-.08,'Төвөргөөн','Морины']])+a.PC(H+'gallop-photo.jpg',t,{at:'50% 60%',z0:1.35,z1:1.6,po:'46% 60%'})+CRED('John Pannell · CC BY 2.0')),
a.Z('s5',{},t=>a.HD(t,[[0,'Салхи','Исгэрэх'],[a.W('s5','тэмээ')-.08,'Тэмээ','Буйлах']])+(t<a.W('s5','тэмээ')-.08?a.PC(H+'steppe-khangai.jpg',t,{z1:1.3})+CRED('Asienreisender · CC BY-SA 4.0'):a.RAYS(540,1060,t,.6)+a.CUT('../episodes/A004-umnugovi/img/camel.webp',1.0011,t,{at0:a.W('s5','тэмээ')-.1,w:690,yb:1440})+CRED('Rob Oo · CC BY 2.0'))),
a.Z('s6',{hit:[a.W('s6','хөгжим')]},t=>a.HD(t,[[0,'Хүн ба морь','Энэ хоёрын холбоо'],[a.W('s6','хөгжим')-.08,'Хөгжим','Морь, хүн хоёрын']])+a.PC(H+'herders.jpg',t,{at:'40% 50%',z0:1.3,z1:1.5,po:'38% 50%'})+CRED('Sergio Tittarini · CC BY 2.0')),
]});
