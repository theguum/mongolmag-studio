// №005 Тэмээний бөхөнд юу байдаг вэ?
// side-view camel silhouette; `sag` 0..1 droops the humps
const CAMEL = (sag = 0, fat = 0) => { const h = 1 - 0.55 * sag;
  return `<svg viewBox="0 0 600 440" width="100%" height="100%" style="overflow:visible;filter:drop-shadow(0 0 40px rgba(255,170,60,.3))">
 <defs><linearGradient id="cm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B36A"/><stop offset="1" stop-color="#9A6428"/></linearGradient>
 <radialGradient id="ft" cx=".5" cy=".6"><stop offset="0" stop-color="#FFF4C2"/><stop offset="1" stop-color="#FFD23F"/></radialGradient></defs>
 <g fill="url(#cm)" stroke="rgba(255,255,255,.7)" stroke-width="3">
  <path d="M120 250 C120 200 150 ${200 - 90 * h} 210 ${190 - 90 * h} C260 ${185 - 90 * h} 270 ${210 - 40 * h} 290 215 C310 ${210 - 40 * h} 330 ${185 - 90 * h} 380 ${190 - 90 * h} C${440 + 20 * sag} ${200 - 80 * h} 450 210 460 240 L470 250 C480 240 500 160 520 120 C530 100 560 95 575 110 C585 120 580 135 565 135 L548 140 C535 180 520 240 500 275 C480 300 450 300 430 300 L150 300 C125 300 120 280 120 250Z"/>
  ${[160, 210, 390, 440].map(x => `<rect x="${x}" y="290" width="24" height="130" rx="10"/>`).join('')}</g>
 ${fat > 0 ? `<ellipse cx="210" cy="${215 - 60 * h}" rx="${48 * fat}" ry="${44 * fat * h}" fill="url(#ft)" opacity=".9"/><ellipse cx="380" cy="${215 - 60 * h}" rx="${48 * fat}" ry="${44 * fat * h}" fill="url(#ft)" opacity=".9"/>` : ''}
 <circle cx="560" cy="117" r="5" fill="#222"/></svg>`; };
const CELL = (x, y, r, oval, burst = 0) => `<div class="a" style="left:${x - r}px;top:${y - r * (oval ? .6 : 1)}px;width:${2 * r}px;height:${2 * r * (oval ? .6 : 1)}px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#FF8A7A,#B00000);box-shadow:0 0 30px rgba(255,30,20,.5),inset 0 0 0 3px rgba(255,255,255,.5);transform:scale(${1 + burst * .5});opacity:${1 - burst}"></div>`;

Object.assign(scenes, {
hook(t, d, si) {
  const tu = W(si, 'үгүй'), to = W(si, 'өөх');
  const water = 1 - eo((t - tu) / 0.4);
  return `<div class="a" style="left:110px;top:${380 + Math.sin(t * 2) * 6}px;width:860px;height:630px;${ap(t / 0.6, 40)}">${CAMEL(0, eo((t - to) / 0.5))}</div>
  <div class="a" style="left:330px;top:400px;font-size:110px;opacity:${water};transform:translateY(${(1 - water) * -40}px)">💧</div>
  <div class="a bd red" style="left:560px;top:400px;font-size:120px;${ap((t - tu) / 0.3)}">✕</div>
  ${TITLE(t, 84, 1000, [['Тэмээний бөхөнд', 'lt', 80, '', 0], ['Ус биш —', 'bd', 120, '', tu], ['ӨӨХ!', 'bd', 150, 'color:#FFD23F', to]])}`;
},
s1(t, d, si) {
  const tk = W(si, 'килограмм');
  const kg = Math.round(36 * eo((t - tk + 0.4) / 1.2));
  return `${TITLE(t, 84, 330, [['Бөхөндөө хадгалдаг', 'lt', 60, '', 0]])}
  <div class="a" style="left:110px;top:480px;width:860px;height:630px;${ap(t / 0.5, 30)}">${CAMEL(0, 1)}</div>
  <div class="a" style="left:84px;top:1420px;${ap((t - tk + 0.4) / 0.5, 30)}"><span class="bd" style="font-size:150px;color:#FFD23F">${kg}</span><span class="lt" style="font-size:56px"> хүртэл кг өөх</span></div>`;
},
s2(t, d, si) {
  const te = W(si, 'эрчим'), ts = W(si, 'сулраад');
  const sag = eio((t - ts) / 1.2), fat = 1 - 0.7 * eo((t - te) / 1.5);
  return `${TITLE(t, 84, 330, [['Өлсөхөд', 'lt', 60, '', 0], ['Өөх → эрчим хүч', 'bd', 96, '', te]])}
  <div class="a" style="left:110px;top:520px;width:860px;height:630px">${CAMEL(sag, fat)}</div>
  <div class="a" style="left:820px;top:${560 - 80 * eo((t - te) / 1)}px;font-size:100px;${ap((t - te) / 0.4)}">⚡</div>
  ${pill(84, 1430, 'Бөх нь сулраад хазайна', (t - ts) / 0.5)}`;
},
s3(t, d, si) {
  const tc = W(si, 'цусанд'), tz = W(si, 'зууван'), th = W(si, 'хагардаггүй');
  const bH = eo((t - th) / 0.8);
  return `${TITLE(t, 84, 330, [['Усны нууц —', 'lt', 60, '', 0], ['Цусанд', 'bd', 124, 'color:#FF1F1F', tc]])}
  <div class="lg a" style="left:84px;top:600px;width:440px;height:500px;border-radius:36px;${ap((t - tz + 0.4) / 0.5, 30)}"><div class="lt" style="position:absolute;top:30px;width:100%;text-align:center;font-size:36px">Хүний эс</div></div>
  <div class="lg a" style="left:556px;top:600px;width:440px;height:500px;border-radius:36px;${ap((t - tz) / 0.5, 30)}"><div class="bd" style="position:absolute;top:30px;width:100%;text-align:center;font-size:36px;color:#FFD23F">Тэмээний эс</div></div>
  ${t > tz - 0.4 ? CELL(304, 860, 110, false, bH) : ''}${t > tz ? CELL(776, 860, 140, true, 0) : ''}
  ${t > th ? `<div class="a bd" style="left:250px;top:${960}px;font-size:80px;opacity:${bH}">💥</div><div class="a bd" style="left:740px;top:960px;font-size:80px;opacity:${bH}">✓</div>` : ''}
  ${pill(84, 1430, 'Зууван эс — их ус уухад хагардаггүй', (t - th) / 0.5)}`;
},
s4(t, d, si) {
  const tm = W(si, 'минутад'), tl = W(si, 'литр');
  const L = Math.round(100 * eo((t - tl + 0.6) / 1.6)), fill = L / 100;
  return `${TITLE(t, 84, 330, [['~10 минутад', 'lt', 60, '', 0]])}
  <div class="lg a" style="left:300px;top:520px;width:480px;height:640px;border-radius:40px;overflow:hidden;${ap(t / 0.5, 30)}">
   <div style="position:absolute;left:0;right:0;bottom:0;height:${fill * 100}%;background:linear-gradient(#5fb8ff,#1f6fe0);box-shadow:0 0 60px rgba(60,160,255,.6)"></div></div>
  <div class="a" style="left:84px;top:1420px;${ap((t - tl + 0.6) / 0.5, 30)}"><span class="bd" style="font-size:150px;color:#5fb8ff">${L}+</span><span class="lt" style="font-size:56px"> литр ус</span></div>
  ${pill(600, 400, '⏱ 10 мин', (t - tm) / 0.5, '#5fb8ff')}`;
},
s5(t, d, si) {
  const tu = W(si, 'уурыг'), th = W(si, 'хэмнэдэг');
  let st = '';
  for (let i = 0; i < 10; i++) { const p = ((t - tu) * 0.6 + i / 10) % 1; if (t < tu) break;
    const x = lerp(540 + 300, 540 + 60, p), y = 800 + Math.sin(p * 6 + i) * 30;
    st += `<div class="a" style="left:${x}px;top:${y}px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle,rgba(160,210,255,.8),rgba(160,210,255,0) 70%);opacity:${Math.sin(p * Math.PI)}"></div>`; }
  return `${TITLE(t, 84, 330, [['Амьсгалаас ч', 'lt', 60, '', 0], ['Ус хэмнэнэ', 'bd', 124, '', th]])}
  <div class="lg a" style="left:84px;top:620px;width:912px;height:440px;border-radius:40px;${ap(t / 0.5, 30)}"><div style="position:absolute;left:90px;top:70px;font-size:240px">🐪</div></div>${st}
  ${pill(84, 1430, 'Хамраараа уурыг буцааж шингээнэ', (t - tu) / 0.5, '#9fd0ff')}`;
},
cta(t, d, si) {
  return CTA(t, si, ['Далай яагаад', 'давстай вэ?']);
},
});
