# МонголМааг — өдөр тутмын үйлдвэрлэлийн заавар (автомат session-д)

Хэрэглэгчтэй ЗӨВХӨН монгол кириллээр харилц. Бүх видео AI-аар хийгдэнэ. Хуваарь: `SCHEDULE.md`. Пост бичих хэв маяг: `CAPTION_STYLE.md`. Эрх: `RIGHTS.md`. Урт сэдвүүд: `episodes/content-plan-long.md`.

## 0. Орчин бэлдэх (шинэ session бүрт)
```
cd engine/long && npm i && node mkgeo.js && cd ../..     # geo.js (gitignored)
```
Playwright/Chromium суусан. ffmpeg, python3 бэлэн. ElevenLabs: `api.elevenlabs.io` прокси түлхүүр тавьдаг (`xi-api-key: proxy-injected`).
Git: `git -c user.name="mongolmag-bot" -c user.email="noreply@anthropic.com" commit` → `git -c push.negotiate=true push -q origin main`. mp4, frames, .tts, sfx.wav, geo.js — gitignored.

## 1. Урт бичлэг (16:9, **~5–6 мин, ≈4 500 тэмдэгт** — ElevenLabs Creator квотод багтаах) — `episodes/L0NN-<slug>/`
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
- **ElevenLabs Creator ≈100k тэмдэгт/сар.** tts.py / tts_long.py нь `usage/elevenlabs-YYYY-MM.json`-д тоолж, 95 000 давахаар `ELEVENLABS_BUDGET` алдаагаар зогсоно. Өдрийн төсөв ≈5 000: урт ≈4 500 + Shorts ≈500 (товч хувилбар 0). `python3 engine/el_usage.py` — үлдэгдэл. `usage/` фолдерыг заавал commit хий.
  Квот хүрэлцэхгүй бол: урт бичлэгийг тэр өдөр алгасаад (Shorts-оо гаргаад) хэрэглэгчид мэдэгд; сар шинэчлэгдэхэд үргэлжлүүл. Өөр дуу хоолой/үйлчилгээ бүү ашигла.
- **Buffer үнэгүй: нэг дор 10 хуваарьт пост.** Нэг ажиллагаанд ЗӨВХӨН нэг өдрийн 4 пост (Shorts YT+FB, урт YT, товч FB) хуваарьла. **YouTube-д Buffer-ээр өдөрт хамгийн ихдээ 2 пост** — товч хувилбар YouTube-д орохгүй (L020-ийн дараа нөөцөөс оруулна); дараагийн өдрийнхийг файл хэлбэрээр бэлдэж болно, хуваарьлахгүй.
- API түлхүүрийг хэзээ ч чатанд асуухгүй, файлд бичихгүй.
- Хүний нэр, логог зураг болгон ашиглахгүй; Natural Earth газрын зураг, өөрсдийн хөгжим (loop-C) л.

## 2026-12-14 шинэчлэл: 3 суваг (YouTube · Facebook · Instagram)
- Buffer хязгаар: 10 товлосон пост **суваг тус бүрт** (нийт биш).
- Өдрийн дараалал: 12:00 богино → YT Shorts + FB Reel + IG Reel · 19:00 урт → YT · 19:30 товч хувилбар → FB Reel + IG Reel.
- Тайлбар минимал: 1 мөр асуулт + emoji / хоосон мөр / «Өдөр бүр нэг шинэ мэдлэг · @mongolmag» (товч хувилбарт «Бүтэн бичлэг YouTube-д · @mongolmag») / 3 хаштаг (+#shorts YT-д).
- Урт YT тайлбар: 1 мөр + бүлгүүд + нэг мөр эх сурвалж + дагах мөр + 3 хаштаг.
- Instagram холбоход Buffer-ийн товлосон постууд устсан (12/14) — суваг нэмсний дараа заавал list_posts шалгах.
