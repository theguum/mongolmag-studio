// №003 Яагаад өөрийгөө гижигдэж чаддаггүй вэ?
const FEATHER = `<svg viewBox="0 0 200 520" width="100%" height="100%" style="overflow:visible;filter:drop-shadow(0 0 30px rgba(255,255,255,.25))">
 <defs><linearGradient id="fv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfcfcf"/></linearGradient></defs>
 <path d="M100 10 C170 80 190 210 150 340 C130 400 112 430 104 450 L96 450 C70 400 30 330 28 230 C26 130 60 60 100 10Z" fill="url(#fv)" opacity=".92"/>
 ${[...Array(18).keys()].map(i => { const y = 60 + i * 21; return `<path d="M100 ${y} Q${140 + i} ${y - 12} ${170 - i * 1.5} ${y - 30}" stroke="rgba(0,0,0,.18)" stroke-width="2" fill="none"/><path d="M100 ${y} Q${62 - i} ${y - 12} ${36 + i * 1.2} ${y - 30}" stroke="rgba(0,0,0,.18)" stroke-width="2" fill="none"/>` }).join('')}
 <path d="M100 14 L100 510" stroke="#FF1F1F" stroke-width="5" stroke-linecap="round"/></svg>`;

// side view of the brain; cerebellum glows red with `hot` 0..1
const BRAIN = (hot, pulse = 0) => `<svg viewBox="0 0 600 460" width="100%" height="100%" style="overflow:visible">
 <defs><radialGradient id="bg1" cx=".4" cy=".35"><stop offset="0" stop-color="rgba(255,255,255,.22)"/><stop offset="1" stop-color="rgba(255,255,255,.05)"/></radialGradient>
 <radialGradient id="cb" cx=".4" cy=".35"><stop offset="0" stop-color="#FF8A7A"/><stop offset="1" stop-color="#B00000"/></radialGradient></defs>
 <path d="M90 250 C60 160 120 60 240 40 C340 20 460 40 520 120 C570 190 560 280 500 320 C470 340 430 330 400 320 C360 350 300 360 250 345 C190 360 120 330 90 250Z" fill="url(#bg1)" stroke="rgba(255,255,255,.85)" stroke-width="3"/>
 <g fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-linecap="round">
  <path d="M150 150 C190 120 220 170 260 140 S330 110 360 150"/><path d="M120 220 C170 200 200 250 250 220 S330 200 380 230 S450 210 500 240"/>
  <path d="M200 90 C230 110 270 80 300 100 S370 80 410 110"/><path d="M160 290 C200 270 240 300 280 285"/><path d="M420 160 C450 140 480 170 510 160"/>
  <path d="M300 60 C310 120 290 180 320 240 C340 280 330 310 340 330"/></g>
 <path d="M330 330 C335 380 330 420 320 450 L355 450 C362 410 366 370 360 330Z" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" stroke-width="2.5"/>
 <g style="filter:drop-shadow(0 0 ${10 + 40 * hot}px rgba(255,40,20,${0.3 + 0.6 * hot}))">
  <ellipse cx="450" cy="355" rx="${92 + pulse * 6}" ry="${58 + pulse * 4}" fill="${hot > 0.02 ? 'url(#cb)' : 'rgba(255,255,255,.1)'}" opacity="${0.35 + 0.65 * hot}" stroke="rgba(255,255,255,.8)" stroke-width="2.5"/>
  ${[...Array(5).keys()].map(i => `<path d="M${375 + i * 4} ${325 + i * 14} Q450 ${318 + i * 15} ${525 - i * 4} ${325 + i * 14}" stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none"/>`).join('')}</g></svg>`;

Object.assign(scenes, {
hook(t, d, si) {
  const tb = W(si, 'бүтэхгүй'), tr = W(si, 'буруутан'), tt = W(si, 'тархи');
  const wig = Math.sin(t * 9) * 14 * (1 - eo((t - tb) / 0.6)) + Math.sin(t * 1.5) * 4;
  return `<div class="a" style="left:400px;top:${340 + Math.sin(t * 2) * 10}px;width:280px;height:600px;${ap(t / 0.6, 40)}"><div style="width:100%;height:100%;transform:rotate(${32 + wig}deg)">${FEATHER}</div></div>
  ${TITLE(t, 84, 980, [['Өөрийгөө', 'lt', 90, '', 0], ['Гижигдээд', 'bd', 136, '', 0.5], ['үз', 'bd', 136, 'color:#FF1F1F', 0.8]])}
  ${pill(84, 1420, 'Бүтэхгүй байгаа биз?', (t - tb + 0.1) / 0.5)}
  <div class="a" style="left:84px;top:1530px;${ap((t - tr + 0.1) / 0.5, 30)}"><div class="lt" style="font-size:48px">Буруутан нь</div><div class="bd red" style="font-size:110px;line-height:1;margin-top:6px;${ap((t - tt + 0.1) / 0.4, 30)}">Таны тархи</div></div>`;
},
s1(t, d, si) {
  const tb = W(si, 'бага'), tc = W(si, 'тооцоолдог');
  const hot = eo((t - tb) / 0.6), pulse = Math.max(0, Math.sin((t - tc) * 6)) * (t > tc ? 1 : 0);
  let rings = '';
  if (t > tc) for (let k = 0; k < 3; k++) { const p = ((t - tc) * 0.9 + k / 3) % 1; rings += `<div class="a" style="left:${728 - 120 * p - 60}px;top:${905 - 80 * p - 40}px;width:${120 + 240 * p}px;height:${80 + 160 * p}px;border-radius:50%;border:3px solid rgba(255,60,40,${(1 - p) * 0.7})"></div>`; }
  return `${TITLE(t, 84, 330, [['Тархины арын хэсэг', 'lt', 60, '', 0]])}
  <div class="a" style="left:150px;top:500px;width:780px;height:600px;${ap(t / 0.6, 30)}">${BRAIN(hot, pulse)}</div>${rings}
  <div class="lg pg" style="left:620px;top:440px;${ap((t - tb) / 0.5)}"><i></i>Бага тархи</div>
  ${pill(84, 1500, 'Хөдөлгөөн бүрийг урьдчилан тооцоолно', (t - tc) / 0.5)}`;
},
s2(t, d, si) {
  const th = W(si, 'хөдөлгөх'), tm = W(si, 'мэдрэмж'), tk = W(si, 'мэдчихсэн');
  const pa = eio((t - th + 0.2) / 1.2), pb = eio((t - tm) / 1.2);
  const wave = (k, dy = 0) => { let p = ''; for (let i = 0; i <= 100 * k; i++) { const x = i / 100, y = Math.exp(-Math.pow((x - 0.5) / 0.12, 2)) * (0.8 + 0.2 * Math.sin(x * 40)); p += `${i ? 'L' : 'M'}${60 + x * 780} ${330 - y * 240 + dy}`; } return p; };
  return `${TITLE(t, 84, 330, [['Тархи урьдчилан', 'lt', 60, '', 0], ['Мэдчихсэн', 'bd', 140, '', tk]])}
  <div class="lg a" style="left:84px;top:640px;width:912px;height:440px;border-radius:40px;${ap(t / 0.5)}">
   <svg class="a" style="left:0;top:0" width="912" height="440">
    <line x1="60" y1="330" x2="852" y2="330" stroke="rgba(255,255,255,.2)" stroke-width="2"/>
    <path d="${wave(pa)}" stroke="#FF1F1F" stroke-width="7" fill="none" stroke-dasharray="18 12" stroke-linecap="round"/>
    <path d="${wave(pb, 4)}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>
   <div class="a" style="left:40px;top:30px;display:flex;gap:30px;font-size:30px;font-weight:500">
    <span style="${ap((t - th) / 0.4)}"><b style="color:#FF1F1F">- - -</b> Таамаг</span><span style="${ap((t - tm) / 0.4)}"><b>━</b> Мэдрэмж</span></div>
   <div class="a bd" style="right:40px;top:24px;font-size:44px;color:#4CD964;${ap((t - tk) / 0.4)}">✓ ТААРЛАА</div></div>`;
},
s3(t, d, si) {
  const ts = W(si, 'сулруулж');
  const lv = lerp(100, 18, eio((t - ts + 0.2) / 1.4));
  return `${TITLE(t, 84, 330, [['Өөрийн хүрэлт', 'lt', 60, '', 0], ['Сулардаг', 'bd', 140, '', ts]])}
  <div class="lg a" style="left:84px;top:640px;width:912px;height:440px;border-radius:40px;${ap(t / 0.5)}">
   <div class="a meta" style="left:44px;top:40px;font-size:24px">Мэдрэмжийн хүч</div>
   <div class="a bd" style="left:40px;top:90px;font-size:200px;line-height:1;color:${lv < 50 ? 'rgba(255,255,255,.55)' : '#fff'}">${Math.round(lv)}%</div>
   <div class="a" style="left:44px;right:44px;bottom:50px;height:26px;border-radius:13px;background:rgba(255,255,255,.12)"><div style="width:${lv}%;height:100%;border-radius:13px;background:linear-gradient(90deg,#FF1F1F,#FF7A66)"></div></div></div>`;
},
s4(t, d, si) {
  const tw = W(si, 'хэзээ'), tl = W(si, 'инээлгэдэг');
  let dots = '';
  for (let i = 0; i < 9; i++) {
    const at = tw + i * 0.45; if (t < at) continue;
    const k = eo((t - at) / 0.3);
    dots += `<div class="a" style="left:${150 + rnd(i + 3) * 700}px;top:${660 + rnd(i + 11) * 360}px;width:${70 * k}px;height:${70 * k}px;margin:${-35 * k}px;border-radius:50%;background:radial-gradient(circle,#FF7A66,rgba(255,31,31,.15));box-shadow:0 0 30px rgba(255,40,20,.6)"></div>
      <div class="a bd" style="left:${150 + rnd(i + 3) * 700 - 20}px;top:${660 + rnd(i + 11) * 360 - 110}px;font-size:56px;opacity:${k * (1 - eo((t - at - 0.8) / 0.5))}">?</div>`;
  }
  const lg = eo((t - tl) / 0.4), bounce = Math.abs(Math.sin((t - tl) * 8)) * 18 * lg;
  return `${TITLE(t, 84, 330, [['Бусдын хүрэлтийг', 'lt', 60, '', 0], ['Таах боломжгүй', 'bd', 92, '', tw + 0.6]])}
  <div class="lg a" style="left:84px;top:620px;width:912px;height:460px;border-radius:40px;overflow:hidden">${dots.replace(/left:(\d+\.?\d*)px;top:(\d+\.?\d*)px/g, (m, x, y) => `left:${x - 84}px;top:${y - 620}px`)}</div>
  <div class="a bd red" style="left:84px;top:${1480 - bounce}px;font-size:140px;${ap((t - tl) / 0.4, 30)}">ХА ХА ХА</div>`;
},
s5(t, d, si) {
  const th = W(si, 'хувцас'), tu = W(si, 'үс'), tg = W(si, 'гар');
  const chip = (x, y, tx, at) => { const k = eo((t - at) / 0.5), bx = Math.max(0, Math.sin((t - at) * 3)) * 30 * k; return `<div class="lg pg" style="left:${x}px;top:${y}px;transform:translateX(${bx}px);opacity:${k}"><i style="background:#888;box-shadow:none"></i>${tx}</div>`; };
  return `${TITLE(t, 84, 330, [['Энэ систем биднийг', 'lt', 60, '', 0], ['Хамгаалдаг', 'bd', 124, '', 0.6]])}
  <div class="a" style="left:330px;top:640px;width:420px;height:480px;${ap(t / 0.6, 30)}"><svg viewBox="0 0 200 230" width="100%" height="100%" style="filter:drop-shadow(0 0 40px rgba(255,40,20,.45))">
   <defs><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7A66"/><stop offset="1" stop-color="#9E0000"/></linearGradient></defs>
   <path d="M100 8 L182 38 C182 120 160 180 100 222 C40 180 18 120 18 38Z" fill="url(#sh)" stroke="rgba(255,255,255,.8)" stroke-width="3"/>
   <path d="M62 112 L90 140 L142 84" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
  ${chip(84, 700, 'Хувцас', th)}${chip(760, 820, 'Үс', tu)}${chip(84, 960, 'Гар', tg)}`;
},
cta(t, d, si) {
  return CTA(t, si, ['Сонгино хэрчихэд яагаад', 'нулимс гардаг вэ?']);
},
});
