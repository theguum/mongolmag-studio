window.ART=()=>{const stars=SVG(Array.from({length:120},(_,i)=>`<circle cx="${f1(rnd(i,1)*VW)}" cy="${f1(Math.pow(rnd(i,2),1.4)*VH*.62)}" r="${f1(1+3*rnd(i,3))}" fill="#fff" opacity="${f3(.25+.7*rnd(i,4))}"/>`).join('')),
 ger=o=>GLS(G=>{G.put('ger',{ord:'XYZ',...o}).userData.set({cover:1,rope:1,urh:1,open:.95,stove:1});},'filter:drop-shadow(0 40px 44px rgba(20,4,8,.6));'),
 glow=(x,y,k=1)=>`<div class="a" style="inset:0;mix-blend-mode:screen">${blob(x,y,430*k,460*k,'#FF8A2A',1)}${blob(x,y,210*k,260*k,'#FFDf9A',.9)}</div>`;
 if(LONG)return {light:stars+blob(960,760,1900,900,'#F9572F',.85)+RAY(1540,300,1200,18,-22,.55),
  html:TX('Монгол гэр',960,148,64,'sm')+BIG('Яагаад дугуй вэ?',960,208,FITW('Яагаад дугуй вэ?',1790,320))+ger({x:960,y:836,s:1.6,rx:10,ry:-17})+glow(836,900,.8)
   +TG('0 хадаас',300,700,78,'o',9,0,{st0:1,r:-5})+TG(ARR+'2 цагт босдог',1560,640,66,'d',9,0,{st0:1,r:4})};
 return {light:stars+blob(540,1250,1500,1200,'#F9572F',.9)+RAY(860,520,1300,18,-26,.55),
  html:TX('Хадаасгүй байшингийн нууц',540,430,52,'sm')+BIG('Монгол',540,500,FITW('Монгол',980,330))+BIG('гэр',540,745,330)+ger({x:540,y:1540,s:1.55,rx:11,ry:-17})+glow(420,1530,.8)
   +TG('0 хадаас',200,1225,56,'o',9,0,{st0:1,r:-5})+TG(ARR+'−40°-д ч дулаан',800,1190,50,'d',9,0,{st0:1,r:4})+TD('2 ЦАГ','босгоод л болоо',540,1800,54,9,0,{st0:1})};};
