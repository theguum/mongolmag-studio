# МонголМааг — өдөр тутмын үйлдвэрлэлийн заавар (автомат session-д)

Хэрэглэгчтэй ЗӨВХӨН монгол кириллээр харилц. Бүх видео AI-аар хийгдэнэ. Хуваарь: `SCHEDULE.md`. Пост бичих хэв маяг: `CAPTION_STYLE.md`. Эрх: `RIGHTS.md`. Урт сэдвүүд: `episodes/content-plan-long.md`.

## 0. Орчин бэлдэх (шинэ session бүрт)
```
cd engine/long && npm i && node mkgeo.js && cd ../..     # geo.js (gitignored)
```
Playwright/Chromium суусан. ffmpeg, python3 бэлэн. ElevenLabs: `api.elevenlabs.io` прокси түлхүүр тавьдаг (`xi-api-key: proxy-injected`).
Git: `git -c user.name="mongolmag-bot" -c user.email="noreply@anthropic.com" commit` → `git -c push.negotiate=true push -q origin main`. mp4, frames, .tts, sfx.wav, geo.js — gitignored.

## 1. Урт бичлэг (16:9, **6–7 минутаас багагүй, ≈6 000 тэмдэгт** — 2026-12-15-ны хэрэглэгчийн шийдвэр, L006-аас; L001–L005 хэвээр) — `episodes/L0NN-<slug>/`
1. **Скрипт** `script.md` — L001-ийн бүтцийг дага (`episodes/L001-dalai-garts/script.md`): 8 бүлэг (0 hook … 7 дүгнэлт), `[Дүрс: ...]` тэмдэглэгээ.
   - Hook-ийн төгсгөлд НЭГ удаа: «Эхлээд нэг хүсэлт: бичлэг таалагдвал лайк дарж, сувгийг маань субскрайб хийгээрэй.»
   - Төгсгөл: «… Биднийг дагаарай.» («МонголМааг» гэж ХЭЛҮҮЛЭХГҮЙ — TTS буруу дууддаг).
   - **Баримт бүрийг WebSearch-ээр шалга**; маргаантай/баталгаагүй тоог хасах эсвэл «ойролцоогоор» гэх. Эх сурвалжаа posts.json-д бич.
   - Тоог үгээр бичих шаардлагагүй — `parse_md.py` NUM орлуулалт хийнэ; шинэ тоо гарвал NUM-д нэм.
2. `python3 engine/long/parse_md.py <ep>` → script.json; `python3 engine/long/tts_long.py <ep>` → voice.mp3 + timing.json; `python3 engine/long/fix_caps.py <ep>`.
3. **Дүрс** `scenes.js` — L001-ийнхийг загвар болго (SC={c0b0:…}, helpers MAP/PT/LBL/LINE/POLY, W(si,'үг') = үгийн цаг). c7b1 = CTA (@mongolmag · ДАГААРАЙ товч + лого).
4. Урьдчилан харах: `cd engine/long && node render_long.js ../../<ep> --preview 10,60,...` → PNG-үүдийг хараад давхцал, тасархай текстийг зас.
5. `engine/finalize.sh <L0NN-slug>` (≈25–30 мин; render → events → sfx → music → youtube-final.mp4). Хэрэв зөвхөн render хийгээд зогсвол үлдсэнийг гараар: `node engine/events.js <ep> --long --tail 20; python3 engine/sfx.py <ep>; python3 engine/music.py <ep>/youtube.mp4 brand/sound/loop-C.mp3 -21 <ep>/youtube-final.mp4 <ep>/sfx.wav`.
6. Thumbnail 1280×720 (дизайн v3): `engine/long/thumbs.js`-д `'<L0NN-slug>': {…}` загвар нэм (L003/L004-ийг жишээ болго) → `node engine/emoji_sync.js && node engine/long/thumb.js episodes/<ep> --sheet preview/thumbs/check.jpg` → `<ep>/thumbnail.png`.
   - Дүрэм: зүүн талд ≤5 том үг (гол үг өнгөтэй), баруун талд НЭГ гол дүрс, pill-д нэг баримт, лого зүүн дээд буланд; баруун доод буланд чухал зүйл бүү тавь (YouTube хугацааг тэнд бичдэг).
   - Үг, тоо бүр бичлэгт хэлэгдсэн зүйл байх ёстой. Бичвэр дүрстэй давхцаагүй, 336px өргөнд уншигдаж байгааг нүдээр шалга. Файл 2 MB-аас бага байх ёстой.
   - Buffer YouTube-ийн thumbnail тавьж чаддаггүй — хэрэглэгч YouTube Studio-д гараар оруулна (файлыг нь илгээ).
7. Шалгах: дуу −15…−16 LUFS, хэдэн кадр нүдээр.

## 2. Товч хувилбар 9:16 (~40–55 сек) — `episodes/L0NNs-<slug>-9x16/` — **ElevenLabs ЗАРЦУУЛАХГҮЙ**
script.json-ийн scene бүрийн `text` = урт бичлэгийн яриан дахь ДАРААЛСАН үгс (яг хуулж ав; hook + 4–6 гол өгүүлбэр), сүүлийн scene `{"k":"cta"}`.
`python3 engine/clip_voice.py episodes/L0NN-<slug> <ep>` → урт бичлэгийн дуунаас voice.mp3 + timing.json (CTA «Бүтэн бичлэгийг Ютюб дээрээс үзээрэй. Биднийг дагаарай.» бэлэн клип). TTS бүү дууд. Дараа нь scenes.js, `CTA(t,si,['Бүтэн N минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар'])`, `engine/finalize.sh <ep>` → short-final.mp4.

## 3. Тусдаа Shorts (~35–45 сек) — `episodes/0NN-<slug>/`
Скриптүүд 004–008 бэлэн (week1-scripts.md); 009-өөс шинээр бич (Яагаад? цуврал, баримт шалгаж). `python3 engine/tts.py`, scenes.js (003/004/005 загвар), `engine/finalize.sh <ep>`. CTA дараагийн Shorts-ыг заана.

### 9:16 дизайн v3 (2026-12-15 — туршилт; хэрэглэгч зөвшөөрсний дараа л нийтлэгдэнэ)
- `engine/short3.html` — урт бичлэгийн v3 харагдацын 9:16 хувилбар: сансрын дэвсгэр + гарагийн хаяа, 3D emoji, градиент гарчиг, шилэн карт, scene бүрээр хуваагдсан progress, шинэ CTA (од + лого зэрэгцээ, том).
- script.json-д `"engine":"v3"` гэж бичвэл `render.js` / `events.js` энэ engine-ийг авна; бичээгүй бол хуучин `short.html`. `finalize.sh` хэвээр.
- Scene API хуучинтай ижил (TITLE, CTA, pill, W, ap…), тиймээс хуучин scenes.js өөрчлөлтгүй ажиллана (дэвсгэр, emoji, гарчиг, хадмал, CTA автоматаар шинэчлэгдэнэ). Шинээр бичихдээ `V` багц: `V.card / V.chip / V.emo / V.txt / V.tint`; scene-ийн өнгө `scenes.<k>.mood='#hex'` (+ `.moodOp`), хадмалгүй scene `.nocap=true`.
- Байрлал (1080×1920): гарчиг y 330–560 · гол дүрс 560–1110 · хадмал 1150–1310 · chip ≈1388. y>1500 болон доод хагасын баруун захын ~150px-д чухал зүйл бүү тавь (платформын товч, тайлбар тэнд гарна). Том гарчгийн өргөн ≤ ~890px. Emoji-г SVG дотор биш HTML div-д тавь (3D зураг болж солигдоно).
- CTA: `CTA(t,si,[нимгэн мөр, тод мөр, шошго?, teaser emoji?])`.
- Жишээ: `episodes/003-gijig`, `004-songino`, `005-temee`, `L003s-dopamin-9x16`, `L004s-singapur-9x16`, `L005s-tsuuhun-9x16` (`scenes.js`; өмнөх загвар нь `scenes-v1.js`). Урьдчилан харах: кадруудыг нүдээр шалгаж, давхцал/тасарсан үгийг зас.
- Дууны дохио: pop дуу нь `ap()`-ийн аргумент 0-ээс эерэг болоход бичигдэнэ. `ap()` ашигладаггүй элементэд (✗/✓ тэмдэг, багана, цэг) `const POP=k=>(ap(k,0),'');` → `h+=POP(k)` гэж дохио нэм. Кадр бүрт `ap()` дуудлагын тоо, дараалал ижил байх ёстой — `if` дотор `ap()`/`TITLE()`/`POP()` бүү дууд (харагдахыг нь opacity-тай боодлоор удирд).
- Гарчиг солигдох бол давхцуулж биш дараалуулж сольно (эхнийх нь бүдгэрч дууссаны дараа дараагийнх нь гарна); нимгэн мөр хэвээр үлдэх бол түүнийг тусад нь `TITLE`-ээр, тод мөрүүдийг `['&nbsp;','lt',…]` хоосон мөртэй блокоор зурна.
- Тод гарчгийн Й/Ё-ийн тэмдэг дээд мөрөнд хүрдэг байсныг engine (`TITLE`) өөрөө зай нэмж засдаг болсон.
- Газрын зураг (9:16): `episodes/L005s-tsuuhun-9x16/mkshapes.js` — улсуудыг НЭГ масштабаар (тэнцүү талбайн проекц) тойм + «1 цэг = 1 сая хүн» цэгүүд болгож `scenes.js`-ийн төгсгөлийн `GEO` тогтмолыг үүсгэнэ. Хадмалгүй нээлтийн scene-д гол дүрс хадмалын бүсийг ашиглаж y≈1470 хүртэл сунаж болно.
- Хүний дүрс/цэгээр тоо харуулахдаа script-д байхгүй харьцаа битгий зур (жишээ нь «олонх нь» гэдгийг тодорхой хувь мэт будахгүй) — зөвхөн хэлсэн тоо, харьцааг дүрсэл.
- Туршлага: гол дүрс том байх (emoji ≥ 330–400px, карт 912px өргөн); дараалсан хоёр scene-д нэг компонентыг ижил байрлалд ашиглавал (004-ийн «Сонгины эс» карт) шилжилт тасралтгүй харагдана; хий/гэрлийн үүл бүдэг гарвал голын alpha-г .8 болгож, тод ногоон/цагаан өнгө өг; хөдөлдөг цэгүүдийг шошгоны дээгүүр бүү явуул.

## 4. Buffer (org `6b0af779f4da1c7ddff0ecba`)
- YouTube `6b1ed69fce80d47a499fdfcb`, Facebook `6b1ed5f6ce80d47a499fd84a`. Цагийн бүс +08:00.
- `upload_asset` (file name+size) → буцсан URL руу `curl --fail-with-body -X PUT --data-binary @file "<url>"` (uploads.buffer.com зөвшөөрөгдсөн).
- Shorts: YouTube `{type:short, categoryId:"27", isAiGenerated:true, madeForKids:false}` + Facebook `{type:reel}`.
- Урт: YouTube `{type:regularVideo, categoryId:"27", isAiGenerated:true}`; тайлбарт бүлгийн цаг (timing.json chapters), эх сурвалж, «👍 лайк, субскрайб», @mongolmag, сувгийн линк.
- **Урт гарсны дараа** (19:00-ийн дараа): `get_post` → `externalLink` (youtube.com/watch?v=…) → Facebook `{type:post, linkAttachment:{url}}` албан бус тексттэй.
- Үнэгүй багц 10 хуваарьт пост хязгаартай; create_post хязгаарт тулбал үлдсэнийг дараагийн ажиллагаанд үлдээгээд мэдэгд.

## 5. Үнэгүй/хямд эрхэд багтаах (хэрэглэгчийн шийдвэр)
- **ElevenLabs Creator ≈100k тэмдэгт/сар.** tts.py / tts_long.py нь `usage/elevenlabs-YYYY-MM.json`-д тоолж, 95 000 давахаар `ELEVENLABS_BUDGET` алдаагаар зогсоно. Урт бичлэг бүр ≈6 000 + Shorts ≈500 (товч хувилбар 0) — сарын квот ≈14 урт бичлэгт л хүрнэ; дуусвал сар шинэчлэгдэхийг хүлээнэ. `python3 engine/el_usage.py` — үлдэгдэл. `usage/` фолдерыг заавал commit хий.
  Квот хүрэлцэхгүй бол: урт бичлэгийг тэр өдөр алгасаад (Shorts-оо гаргаад) хэрэглэгчид мэдэгд; сар шинэчлэгдэхэд үргэлжлүүл. Өөр дуу хоолой/үйлчилгээ бүү ашигла.
- **Buffer үнэгүй: суваг тус бүрт нэг дор 10 товлосон пост.** FB + IG-д өдөрт 4 пост гардаг тул дараалал ≈2.5 өдрийг л багтаана — өдөр бүр нөхөж товлоно (доорх «2026-12-16 шинэчлэл»). **YouTube-д Buffer-ээр өдөрт 1 пост** (19:00-ийн урт бичлэг); Shorts, товч, клип YouTube-д орохгүй. Файл 100 MB-аас том бол `ffmpeg -crf 23`-аар `youtube-buffer.mp4` болгож оруулна.
- API түлхүүрийг хэзээ ч чатанд асуухгүй, файлд бичихгүй.
- Хүний нэр, логог зураг болгон ашиглахгүй; Natural Earth газрын зураг, өөрсдийн хөгжим (loop-C) л.

## 2026-12-14 шинэчлэл: 3 суваг (YouTube · Facebook · Instagram)
- Buffer хязгаар: 10 товлосон пост **суваг тус бүрт** (нийт биш).
- Өдрийн дараалал: 12:00 богино → YT Shorts + FB Reel + IG Reel · 19:00 урт → YT · 19:30 товч хувилбар → FB Reel + IG Reel.
- Тайлбар минимал: 1 мөр асуулт + emoji / хоосон мөр / «Өдөр бүр нэг шинэ мэдлэг · @mongolmag» (товч хувилбарт «Бүтэн бичлэг YouTube-д · @mongolmag») / 3 хаштаг (+#shorts YT-д).
- Урт YT тайлбар: 1 мөр + бүлгүүд + нэг мөр эх сурвалж + дагах мөр + 3 хаштаг.
- Instagram холбоход Buffer-ийн товлосон постууд устсан (12/14) — суваг нэмсний дараа заавал list_posts шалгах.

## 2026-12-16 шинэчлэл: Facebook + Instagram-д өдөрт 4 пост (хэрэглэгчийн шийдвэр)
YouTube-д зөвхөн 19:00-ийн урт бичлэг. FB + IG-д: **09:00 баримт карт · 12:00 тусдаа Shorts · 19:30 товч хувилбар · 21:30 клип** (хуваарь, төлөв: SCHEDULE.md). Нэг урт бичлэгээс 3 пост (карт, товч, клип) ElevenLabs зарцуулахгүйгээр гарна.

### Баримт карт (carousel) — `episodes/L0NN-<slug>/cards.js`
- Рендер: `node engine/cards.js episodes/L0NN-<slug>` → `cards/01.jpg…06.jpg` (1080×1350, 4:5) + `cards/sheet.jpg` (нүдээр шалгах). `cards/` git-д орохгүй — дахин рендерлэхэд гарна.
- Бүтэц 6 зураг: нүүр («… тухай 4 баримт» + chip «Өнөө орой 19:00 · бүтэн бичлэг YouTube-д») → 4 баримт → төгсгөл (`C.end({kicker,title,sub,src})`, эх сурвалжийн мөртэй).
- **Баримт бүр урт бичлэгийн `script.md`-д хэлэгдсэн, шалгагдсан зүйл байна** — шинэ тоо, баримт бүү нэм. Эх сурвалжийг картын доор жижгээр («Schultz нар · 1997», «MPA Singapore · 2024»).
- Kit (`engine/cards.html`, глобал `C`): `C.title(y,[[текст,'lt'|'bd',fs,өнгө?]])`, `C.p(x,y,w,html,fs)` (`<b>` = тод), `C.card(x,y,w,h,inner)`, `C.chip`, `C.emo(x,y,s,emoji,glow)`, `C.meta`, `C.badge`, `C.txt`, `C.end`. Өнгө: RED, GOLD, BLU, GREEN, ICE. Slide: `{mood:'#hex',moodOp,html:()=>…}`.
- Загвар: `episodes/L004-singapur/cards.js` (`FACT(n,нимгэн,тод,fs,өнгө,emoji,glow,текст,эх сурвалж)` туслах), `episodes/L003-dopamin/cards.js` (диаграммтай хувилбар).
- Хэмжээ: тод гарчиг ≤ 912px өргөн (том үсэг ≈ 0.66×fs/тэмдэгт); баримтын текст fs 43-т **4 мөрөөс хэтрэхгүй** (≈115 тэмдэгт) — хэтэрвэл эх сурвалжийн мөртэй давхцана.
- Buffer: зураг бүрийг `upload_asset` → PUT; FB `{facebook:{type:"post"}}`, IG `{instagram:{type:"post",shouldShareToFeed:true,isAiGenerated:true}}`, 6 зураг `assets`-д дарааллаар нь, зураг бүрт `altText`.
- Тайлбар: «<Сэдэв>-ийн тухай 4 баримт 🧠 / (хоосон мөр) / Бүтэн бичлэг өнөө орой 19:00 YouTube-д · @mongolmag / (хоосон мөр) / 3 хаштаг».

### Клип (21:30) — `episodes/L0NNc-<slug>-9x16/`
- Товч хувилбар (`L0NNs`) бүх бичлэгийн гол өгүүлбэрүүдийг түүдэг бол **клип нь НЭГ бүлгийн түүхийг** (туршилт, түүхэн үйл явдал, жишээ) эхнээс нь дуустал өгүүлнэ. Товчтой давхцахгүй бүлгийг сонго.
- `script.json`: `"engine":"v3"`, scene бүрийн `text` = урт бичлэгийн тэр бүлгийн ДАРААЛСАН үгс, сүүлд `{"k":"cta"}`. `python3 engine/clip_voice.py episodes/L0NN-<slug> episodes/L0NNc-…` (TTS дуудахгүй, 0 тэмдэгт). 45–55 сек.
- `scenes.js`-ийн эхэнд толгойн шошгыг солино: `{const _s=window.setup;window.setup=(a,b)=>{_s(a,b);document.getElementById('meta').textContent='КЛИП · БҮТНЭЭР YOUTUBE-Д';};}`; CTA `CTA(t,si,['Бүтэн N минутын бичлэг','YouTube-д · МонголМааг','Бүтэн хувилбар'])`.
- `bash engine/finalize.sh <ep>` (хавтасны нэр `L0NNc-…` нь `^L[0-9]+-` загварт таарахгүй тул богино бичлэг болж рендерлэгдэнэ). Загвар: `episodes/L003c-harh-9x16`.
- Тайлбар: «<асуулт> 🐀 / Бүтэн бичлэг YouTube-д · @mongolmag / 3 хаштаг». FB `{type:"reel"}`, IG `{type:"reel",shouldShareToFeed:true,isAiGenerated:true}`.

### Дарааллыг өдөр бүр нөхөх
1. `list_posts` (FB суваг, `status:["scheduled"]`, `first:10`) — хариу том тул шүүлтийг нарийн тавь. Сул зай = 10 − товлосон тоо (IG ижил байх ёстой).
2. Ойрын өдрөөс эхлэн дутууг товло. Эрэмбэ: тэр өдрийн 19:30 товч → 12:00 Shorts → 09:00 карт → 21:30 клип.
3. `create_post` 502/503 буцаавал шууд давтахгүй — эхлээд `list_posts`-оор үүссэн эсэхийг шалга (давхар пост гарахаас сэргийлнэ).
4. Товлосон бүрийг `episodes/buffer-live.json` болон SCHEDULE.md-ийн хүснэгтэд (✅) тэмдэглэ.

