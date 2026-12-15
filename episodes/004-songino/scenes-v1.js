// №004 Сонгино хэрчихэд яагаад нулимс гардаг вэ?
// onion cross-section; `cut` 0..1 opens a slice gap
const ONION = (cut = 0) => `<svg viewBox="0 0 400 440" width="100%" height="100%" style="overflow:visible;filter:drop-shadow(0 0 40px rgba(255,60,120,.35))">
 <defs><radialGradient id="on" cx=".45" cy=".45"><stop offset="0" stop-color="#f6e6f0"/><stop offset=".6" stop-color="#c9628f"/><stop offset="1" stop-color="#6e1d44"/></radialGradient></defs>
 <path d="M200 30 C210 60 240 80 300 120 C380 180 380 330 300 390 C250 425 150 425 100 390 C20 330 20 180 100 120 C160 80 190 60 200 30Z" fill="url(#on)" stroke="rgba(255,255,255,.7)" stroke-width="3"/>
 ${[0.78, 0.58, 0.4, 0.22].map(s => `<ellipse cx="200" cy="270" rx="${150 * s}" ry="${140 * s}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>`).join('')}
 <path d="M200 30 L200 5" stroke="#9bd17a" stroke-width="8" stroke-linecap="round"/>
 ${cut > 0 ? `<rect x="${200 - 6 * cut}" y="0" width="${12 * cut}" height="440" fill="#0b0b0d"/>` : ''}</svg>`;
const EYE = (tear = 0, red = 0) => `<svg viewBox="0 0 400 260" width="100%" height="100%" style="overflow:visible">
 <path d="M20 130 C110 20 290 20 380 130 C290 240 110 240 20 130Z" fill="rgba(255,${255 - 120 * red},${255 - 140 * red},.95)" stroke="rgba(255,255,255,.9)" stroke-width="4"/>
 <circle cx="200" cy="130" r="70" fill="#3a6ea5"/><circle cx="200" cy="130" r="34" fill="#0a0a0a"/><circle cx="178" cy="108" r="14" fill="#fff" opacity=".9"/>
 ${[0, 1, 2].map(k => { const p = (tear * 1.4 + k / 3) % 1; return tear > 0 ? `<path d="M${330 - k * 8} ${170 + p * 120} c-14 22 -14 40 0 40 c14 0 14 -18 0 -40z" fill="#8fd3ff" opacity="${1 - p}"/>` : '' }).join('')}</svg>`;

Object.assign(scenes, {
hook(t, d, si) {
  const tu = W(si, 'уйлдаг'), tz = W(si, 'зэвсэг');
  return `<div class="a" style="left:300px;top:${360 + Math.sin(t * 2) * 8}px;width:480px;height:530px;${ap(t / 0.6, 40)}">${ONION(0)}</div>
  ${TITLE(t, 84, 980, [['Сонгино', 'lt', 90, '', 0], ['Яагаад', 'bd', 136, '', tu - 0.2], ['уйлуулдаг вэ?', 'bd', 96, 'color:#FF1F1F', tu]])}
  ${pill(84, 1440, 'Сонгины хамгаалах зэвсэг 🛡', (t - tz + 0.2) / 0.5)}`;
},
s1(t, d, si) {
  const th = W(si, 'хүхэр'), tf = W(si, 'фермент'), tt = W(si, 'тусдаа');
  const box = (x, lbl, col, at) => `<div class="lg a" style="left:${x}px;top:640px;width:400px;height:380px;border-radius:36px;${ap((t - at) / 0.5, 30)}">
    <div style="position:absolute;left:0;right:0;top:60px;text-align:center;font-size:120px">${col}</div>
    <div class="bd" style="position:absolute;left:0;right:0;bottom:50px;text-align:center;font-size:50px">${lbl}</div></div>`;
  return `${TITLE(t, 84, 330, [['Сонгины эс бүрт', 'lt', 60, '', 0], ['Хоёр нууц', 'bd', 124, '', 0.4]])}
  ${box(84, 'Хүхрийн бодис', '🟡', th)}${box(596, 'Фермент', '🔴', tf)}
  ${pill(84, 1430, 'Тусдаа хадгалагддаг', (t - tt) / 0.5)}`;
},
s2(t, d, si) {
  const th = W(si, 'хэрчих'), tx = W(si, 'холилдоно');
  const c = eo((t - th) / 0.4), m = eo((t - tx) / 0.8);
  const knifeY = lerp(520, 860, eio((t - th + 0.3) / 0.5));
  let dots = '';
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 40 + (i * 37) % 140; const side = i % 2 ? 1 : -1;
    const x0 = 540 + side * (120 + r * 0.5), y0 = 860 + Math.sin(a) * r * 0.6, x1 = 540 + Math.cos(a) * r * 0.6, y1 = 860 + Math.sin(a) * r * 0.5;
    dots += `<div class="a" style="left:${lerp(x0, x1, m) - 14}px;top:${lerp(y0, y1, m) - 14}px;width:28px;height:28px;border-radius:50%;background:${i % 2 ? '#FFD23F' : '#FF1F1F'};box-shadow:0 0 14px ${i % 2 ? '#FFD23F' : '#FF1F1F'};opacity:${c}"></div>`; }
  return `${TITLE(t, 84, 330, [['Хутга орох мөчид', 'lt', 60, '', 0], ['Эс хагарна', 'bd', 124, '', th]])}
  <div class="a" style="left:300px;top:620px;width:480px;height:530px;opacity:${1 - 0.6 * m}">${ONION(c)}</div>
  <div class="a" style="left:520px;top:${knifeY - 300}px;font-size:200px;transform:rotate(135deg);opacity:${1 - m}">🔪</div>${dots}
  ${pill(84, 1430, 'Бодисууд холилдоно', (t - tx) / 0.5)}`;
},
s3(t, d, si) {
  const tg = W(si, 'хий'), ta = W(si, 'агаарт');
  let gas = '';
  for (let i = 0; i < 16; i++) { const p = ((t - tg) * 0.35 + i / 16) % 1; if (t < tg) break;
    const x = 540 + Math.sin(i * 3.1 + t) * 220 * p, y = 900 - p * 340, s = 60 + 100 * p;
    gas += `<div class="a" style="left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle,rgba(200,255,120,.45),rgba(200,255,120,0) 70%);opacity:${(1 - p) * eo((t - tg) / 0.5)}"></div>`; }
  return `${TITLE(t, 84, 330, [['Химийн урвал', 'lt', 60, '', 0], ['Цочроох хий', 'bd', 124, 'color:#C8FF78', tg]])}
  <div class="a" style="left:340px;top:620px;width:400px;height:440px;opacity:.6">${ONION(1)}</div>${gas}
  ${pill(84, 1430, 'Агаарт хөөрч нүд рүү', (t - ta) / 0.5, '#C8FF78')}`;
},
s4(t, d, si) {
  const tm = W(si, 'мэдрэл'), tn = W(si, 'нулимс');
  const red = eo((t - tm) / 0.6), tear = t > tn ? (t - tn) : 0;
  return `${TITLE(t, 84, 330, [['Нүд хамгаалалтаа', 'lt', 60, '', 0], ['Нулимсаар угаана', 'bd', 86, '', tn]])}
  <div class="a" style="left:190px;top:640px;width:700px;height:455px;${ap(t / 0.5, 30)}">${EYE(tear, red)}</div>
  ${pill(84, 1430, '⚡ Мэдрэл дохио өгнө', (t - tm) / 0.5)}`;
},
s5(t, d, si) {
  const tk = W(si, 'хөргөгчинд'), th = W(si, 'хурц'), tb = W(si, 'бага');
  const tip = (y, ic, a, b, at) => `<div class="lg a" style="left:84px;top:${y}px;width:912px;height:190px;border-radius:34px;display:flex;align-items:center;gap:36px;padding:0 44px;box-sizing:border-box;${ap((t - at) / 0.5, 30)}">
    <div style="font-size:96px">${ic}</div><div><div class="lt" style="font-size:40px">${a}</div><div class="bd" style="font-size:62px">${b}</div></div></div>`;
  return `${TITLE(t, 84, 330, [['Зөвлөгөө', 'bd', 124, 'color:#FF1F1F', 0]])}
  ${tip(560, '❄️', 'Хөргөгчинд', 'Хүйтэн сонгино', tk)}${tip(790, '🔪', 'Хурц хутгаар', 'Цөөн эс хагарна', th)}
  ${pill(84, 1430, 'Нулимс хамаагүй бага 😌', (t - tb) / 0.5)}`;
},
cta(t, d, si) {
  return CTA(t, si, ['Тэмээний бөхөнд', 'юу байдаг вэ?']);
},
});
