// 045 Ингэ хөөслөх: the fiddle that softens a camel. Photos from A004, L030, L034.
const MK='../episodes/L030-morin-khuur/img/',CM='../episodes/A004-umnugovi/img/camel.webp',H='../episodes/L022-mongol-mori/img/';
window.EP=PHOTOREEL({q:'Хуурын аянд',h:'Уярдаг ингэ',cred:'Rob Oo · CC BY 2.0',
hero:a=>(t,st)=>a.CUT(CM,1.0011,t,{st0:st,w:735,yb:1445}),
tags:(t,at,st0)=>TG('Говийн зан үйл',330,1665,54,'d',t,at,{st0,ph:1})+TG('ЮНЕСКО',820,1665,60,'o',t,at+(st0?0:.05),{st0,ph:2}),
scenes:a=>[
a.Z('s1',{pop:[a.W('s1','голсон')]},t=>a.HD(t,[[0,'Говийн малчид','Тэд нэг арга мэднэ'],[a.W('s1','ботгоо')-.08,'Ботгоо голно','Зарим ингэ']])+a.PC('../episodes/L034-bagiin-dursamj/img/camel.jpg',t,{at:'60% 60%',z0:1.2,z1:1.4,po:'64% 60%'})+CRED('Pauloleong2002 · CC BY-SA 4.0')),
a.Z('s2',{},t=>a.HD(t,[[0,'Ингэ хөөслөх','Энэ зан үйлийн нэр']])+a.CUT(CM,1.0011,t,{w:690,yb:1440})+CRED('Rob Oo · CC BY 2.0')),
a.Z('s3',{pop:[a.W('s3','уярч')]},t=>{const u=a.W('s3','ингэ')-.08,b=a.W('s3','ботгоо')-.08,n=a.W('s3','нулимс')-.08;return a.HD(t,[[0,'Дуу, хуур','Аялгуулан'],[u,'Уярна','Ингэ'],[b,'Ботгоо авна','Тэгээд'],[n,'Нулимс','Унагадаг ч гэж ярьдаг']])+(t<u?a.FADE(a.CUT(H+'khuur.webp',1.3096,t,{w:620,yb:1570,noshadow:1,sw:1.6}))+CRED('MN5 · CC0'):a.FADE(a.CUT(CM,1.0011,t,{at0:u,w:lerp(690,1040,eio((t-n)/1.2)),x:lerp(540,400,eio((t-n)/1.2)),yb:lerp(1440,1800,eio((t-n)/1.2))}),1350,1450)+CRED('Rob Oo · CC BY 2.0'));}),
a.Z('s4',{hit:[a.W('s4','юнеско')]},t=>a.HD(t,[[0,'2015 он','Бүртгэгдсэн нь'],[a.W('s4','юнеско')-.08,'ЮНЕСКО','2015 онд бүртгэсэн'],[a.W('s4','яаралтай')-.08,'Яаралтай','Хамгаалах өв']])+a.PC(MK+'camels-move.jpg',t,{w:1000,h:667,z0:1,z1:1})+CRED('DAriunbolor · CC BY-SA 4.0')),
a.Z('s5',{},t=>{const z=a.W('s5','залуу')-.08;return a.HD(t,[[0,'Мотоцикл','Тэмээг орлож байна'],[z,'Хот руу','Залуу малчид']])+a.PC('../episodes/L034-bagiin-dursamj/img/camel.jpg',t,{at:'60% 40%',z0:1.02,z1:1.12})+a.PC('../episodes/L029-ub-nuudel/img/ub-downtown.jpg',t,{at0:z,ph:1})+(t<z?CRED('Pauloleong2002 · CC BY-SA 4.0'):CRED('Zazaa Mongolia · CC BY-SA 4.0'));}),
]});
