// №002 Ангараг дээр нар жаргалт яагаад цэнхэр вэ?
// Mars sky card: day = butterscotch sky, sunY 0..1 (0 = high, 1 = on the horizon), halo 0..1
const MARS_SKY = (x, y, w, h, sunY, halo, extra = '') => {
  const sy = lerp(h * 0.28, h * 0.70, sunY), dusk = clamp(sunY);
  const top = `rgb(${lerp(150, 40, dusk)},${lerp(105, 22, dusk)},${lerp(70, 18, dusk)})`;
  const mid = `rgb(${lerp(205, 120, dusk)},${lerp(150, 80, dusk)},${lerp(95, 60, dusk)})`;
  const hr = 160 + 260 * halo;
  let dust = '';
  for (let i = 0; i < 26; i++) {
    const dx = (rnd(i) * w + GT * 14 * (0.5 + rnd(i + 50))) % w, dy = rnd(i + 9) * h * 0.75;
    dust += `<i style="position:absolute;left:${dx}px;top:${dy}px;width:${3 + 4 * rnd(i + 3)}px;height:${3 + 4 * rnd(i + 3)}px;border-radius:50%;background:rgba(255,220,180,${0.10 + 0.18 * rnd(i + 7)})"></i>`;
  }
  return `<div class="lg a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:44px;overflow:hidden;${extra}">
   <div style="position:absolute;inset:0;background:linear-gradient(180deg,${top},${mid} 78%)"></div>
   <div style="position:absolute;left:${w / 2 - hr}px;top:${sy - hr}px;width:${hr * 2}px;height:${hr * 2}px;border-radius:50%;background:radial-gradient(closest-side,rgba(150,205,255,${0.95 * halo}),rgba(80,150,255,${0.6 * halo}) 38%,rgba(60,120,255,0) 72%)"></div>
   <div style="position:absolute;left:${w / 2 - 22}px;top:${sy - 22}px;width:44px;height:44px;border-radius:50%;background:#F6FBFF;box-shadow:0 0 ${30 + 50 * halo}px ${halo > .2 ? '#CFE8FF' : '#FFE7C2'}"></div>
   ${dust}
   <svg style="position:absolute;left:0;bottom:0" width="${w}" height="${h * 0.34}" viewBox="0 0 912 300" preserveAspectRatio="none"><path d="M0 150 L120 120 L210 145 L330 100 L450 130 L560 90 L690 130 L800 110 L912 140 L912 300 L0 300Z" fill="#2A140A"/><path d="M0 210 L160 190 L300 215 L470 185 L640 212 L780 195 L912 210 L912 300 L0 300Z" fill="#160A05"/></svg>
  </div>`;
};

Object.assign(scenes, {
hook(t, d, si) {
  const tn = W(si, 'нар'), tc = W(si, 'цэнхэр'), ty = W(si, 'яагаад');
  const z = 1 + t * 0.012;
  return `<img class="a" src="assets/limb-v.png" style="left:0;top:0;width:1080px;height:1920px;transform:scale(${z});transform-origin:50% 57%;opacity:${eo(t / 0.6)}">
  ${TITLE(t, 84, 360, [['Ангараг дээр', 'lt', 84, '', 0], ['нар жаргахад', 'lt', 84, '', tn], ['тэнгэр нь', 'lt', 84, 'margin-top:40px;opacity:.7', tc - 0.4], ['Цэнхэр', 'bd', 210, BLUE, tc]])}
  ${pill(84, 1500, 'Улаан биш. Яагаад?', (t - ty + 0.1) / 0.5)}`;
},
s1(t, d, si) {
  const tp = W(si, 'зургийг'), yr = Math.round(lerp(1997, 2015, eio(t / 1.4)));
  const flash = clamp(1 - Math.abs(t - tp) / 0.25);
  return `${TITLE(t, 84, 330, [['NASA · Curiosity', 'lt', 56, 'opacity:.8', 0]])}
  <div class="a bd" style="left:76px;top:410px;font-size:250px;line-height:1;letter-spacing:-.04em">${yr}</div>
  ${MARS_SKY(84, 700, 912, 420, 0.72, 0.85, ap((t - tp + 0.2) / 0.5, 40))}
  <div class="a" style="left:84px;top:700px;width:912px;height:420px;border-radius:44px;background:#fff;opacity:${flash * 0.8}"></div>
  ${pill(110, 726, 'Ангараг · жинхэнэ зураг, 2015', (t - tp) / 0.5, '#4FB6FF')}`;
},
s2(t, d, si) {
  const ts = W(si, 'шингэн'), tt = W(si, 'тоос');
  const g = eio((t - 0.3) / 1.2), dz = eo((t - tt) / 0.8);
  let dust = '';
  for (let i = 0; i < 90; i++) {
    const x = 84 + rnd(i) * 912, y = 380 + ((rnd(i + 20) * 760 + t * 30 * (0.4 + rnd(i + 5))) % 760);
    dust += `<i class="a" style="left:${x}px;top:${y}px;width:${4 + 6 * rnd(i + 2)}px;height:${4 + 6 * rnd(i + 2)}px;border-radius:50%;background:rgba(230,150,100,${(0.25 + 0.4 * rnd(i + 8)) * dz})"></i>`;
  }
  const bar = (x, lab, h, col, val) => `<div class="lg a" style="left:${x}px;top:520px;width:300px;height:520px;border-radius:30px;overflow:hidden">
     <div style="position:absolute;left:0;right:0;bottom:0;height:${h}px;background:${col}"></div></div>
     <div class="a lt" style="left:${x}px;top:1060px;width:300px;text-align:center;font-size:40px">${lab}</div>
     <div class="a bd" style="left:${x}px;top:${Math.min(1040 - h - 80, 950)}px;width:300px;text-align:center;font-size:56px">${val}</div>`;
  return `${TITLE(t, 84, 330, [['Агаар мандлын нягт', 'lt', 60, '', 0]])}
  ${bar(150, 'Дэлхий', 500 * g, 'linear-gradient(180deg,#8FD3FF,#2F8CFF)', '100%')}
  ${bar(630, 'Ангараг', 6 * g, '#FF1F1F', '&lt;1%')}
  <div class="a bd red" style="left:560px;top:620px;width:440px;text-align:center;font-size:84px;${ap((t - ts + 0.2) / 0.4, 30)}">×100+<div class="lt" style="color:#fff;font-size:40px;margin-top:6px">шингэн</div></div>
  ${dust}
  ${pill(84, 1140 + 0 * dz, 'Гэхдээ нарийн тоосоор дүүрэн', (t - tt) / 0.5, '#E89A64')}`;
},
s3(t, d, si) {
  const tb = W(si, 'цэнхэр'), tf = W(si, 'урагш');
  const SX = 160, SY = 760, EX = 950;
  let ph = '';
  for (let i = 0; i < 70; i++) {
    const blue = i % 2 == 0, life = 2.2, st = rnd(i) * life, k = ((t + st) % life) / life;
    const ang = blue ? (rnd(i + 3) - 0.5) * 0.35 : (rnd(i + 3) - 0.5) * 2.6;
    const r = k * 820, x = SX + 60 + Math.cos(ang) * r, y = SY + Math.sin(ang) * r;
    const on = blue ? eo((t - tb) / 0.6) : 1;
    if (x > 1060 || y < 330 || y > 1120) continue;
    ph += `<i class="a" style="left:${x}px;top:${y}px;width:12px;height:12px;border-radius:50%;background:${blue ? '#6FC0FF' : '#FF7A4A'};box-shadow:0 0 14px ${blue ? '#4FB6FF' : '#FF5A2A'};opacity:${(1 - k) * on}"></i>`;
  }
  let dust = '';
  for (let i = 0; i < 14; i++) dust += `<i class="a" style="left:${380 + rnd(i + 40) * 420}px;top:${SY - 160 + rnd(i + 60) * 320}px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F2C29A,#8A4A26)"></i>`;
  return `${TITLE(t, 84, 330, [['Тоос цэнхэр гэрлийг', 'lt', 60, '', 0], ['Урагш', 'bd', 150, BLUE, tf]])}
  <div class="a" style="left:${SX - 70}px;top:${SY - 70}px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,#FFF,#FFE3B0 40%,rgba(255,170,80,0) 70%)"></div>
  ${dust}${ph}
  <div class="lg a" style="left:${EX - 50}px;top:${SY - 50}px;width:100px;height:100px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:52px">👁</div>
  ${pill(84, 1000, 'Нарны чиглэлд', (t - tf) / 0.5, '#4FB6FF')}`;
},
s4(t, d, si) {
  const tn = W(si, 'нар'), td = W(si, 'өдрийн');
  const halo = eo((t - tn) / 1.0) * (1 - 0.7 * eo((t - td) / 0.8));
  return `${TITLE(t, 84, 330, [['Нарыг тойрсон', 'lt', 60, '', 0], ['Цэнхэр туяа', 'bd', 120, BLUE, tn + 0.3]])}
  ${MARS_SKY(84, 600, 912, 500, 0.35, halo)}
  ${pill(84, 1500, 'Нарны эргэн тойрон · цэнхэр', (t - tn - 0.6) / 0.5, '#4FB6FF')}
  ${pill(84, 1600, 'Өдрийн тэнгэр · шаргал хүрэн', (t - td) / 0.5, '#D9A066')}`;
},
s5(t, d, si) {
  const tz = W(si, 'урт'), tb = W(si, 'тод');
  const sun = eio(t / (d * 0.9)), halo = 0.35 + 0.65 * sun;
  return `${TITLE(t, 84, 330, [['Хаяанд ойртох тусам', 'lt', 60, '', 0], ['Улам тод', 'bd', 130, BLUE, tb]])}
  ${MARS_SKY(84, 600, 912, 500, sun, halo)}
  <div class="lg a" style="left:84px;top:1500px;width:912px;height:110px;border-radius:30px;padding:26px 30px;${ap((t - tz) / 0.5)}">
   <div class="lt" style="font-size:30px">Гэрлийн туулах зам</div>
   <div style="position:absolute;left:30px;right:30px;bottom:22px;height:10px;border-radius:5px;background:rgba(255,255,255,.15)"><div style="width:${20 + 80 * sun}%;height:100%;border-radius:5px;background:linear-gradient(90deg,#FF1F1F,#4FB6FF)"></div></div></div>`;
},
cta(t, d, si) {
  return CTA(t, si, ['Яагаад бид өөрийгөө', 'гижигдэж чаддаггүй вэ?']);
},
});
