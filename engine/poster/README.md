# Эвентийн постер — `engine/poster/`

Клубын flyer хэв маягийн постер: голд өнгөт гол дүр, эргэн тойронд 2–3 өнгийн үрэлтэй «тамга» зочид,
том налуу гарчиг + гарын үсгэн бичиг, доор зочид · огноо · захиалга · хаяг · лого.
HTML → Chromium (Playwright) → JPEG. Нэг `poster.js`-ээс 4:5, 1:1, 9:16 бүгд гарна.

| Файл | Үүрэг |
|---|---|
| `cutout.py` | Хүнийг дэвсгэрээс нь салгана (BiRefNet ONNX) → `cut/<нэр>.png` |
| `prep.py` | «Тамга» давхарга (улаан / хар-цагаан), логог тунгалаг дэвсгэртэй болгоно → `layers/` |
| `poster.html` | Kit: дэвсгэр, цэгэн растр, үрэл, гарчгийн блок, зочид, огноо, хөл + загвар `collage`, `lineup` |
| `render.js` | Рендер → `out/[<name>-]<variant>.jpg` (2× = 2160px өргөн, 4:4:4 JPEG) |
| `fonts/` | Archivo, Bebas Neue, Antonio, Whisper — SIL OFL 1.1 (`fonts/licenses/`) |
| `example/` | `poster.js`, `prep.json`-ийн загвар (4:5 улаан, 4:5 хар-цагаан, 1:1, 9:16) |

## Алхам

```bash
# 0. Орчин (session бүрт нэг удаа; загвар ≈1 GB — репод хадгалахгүй, scratchpad-д татна)
python3 -m venv --system-site-packages $SCRATCH/venv && $SCRATCH/venv/bin/pip install -q onnxruntime
curl -L -o $SCRATCH/birefnet.onnx https://github.com/danielgatis/rembg/releases/download/v0.0.0/BiRefNet-general-epoch_244.onnx

# 1. Эх материал: posters/<event>/src/hero.jpg, g1.jpg … , logo-*.png
# 2. Хүмүүсийг салгах — нэг процесст НЭГ зураг (олныг зэрэг өгвөл санах ой дуусна)
for f in posters/<event>/src/{hero,g1,g2}.jpg; do $SCRATCH/venv/bin/python engine/poster/cutout.py $SCRATCH/birefnet.onnx posters/<event>/cut $f; done

# 3. «Тамга» давхарга + лого
cp engine/poster/example/prep.json posters/<event>/      # засаад:
python3 engine/poster/prep.py posters/<event>            # эсвэл зөвхөн зарим нь: … posters/<event> g3 sponsor1

# 4. Байрлал, агуулга → рендер
cp engine/poster/example/poster.js posters/<event>/
node engine/poster/render.js posters/<event> --scale 1   # ноорог (хурдан) — нүдээр шалгаж засна
node engine/poster/render.js posters/<event>             # эцсийн 2×
```

## `prep.json`

- `people.<нэр>` — `stamp()`-ийн тохиргоо. Нүүр хэт бараан гарвал `gamma`-г бууруулж (0.55–0.8), `flat`-ыг өсгөнө (0.6–1.2), шаардлагатай бол `thr` 0.44. `fade` / `fade_at` — доод хэсгийг үрэлтэй уусгана.
- `logos.<нэр>.mode` — `luma` (хар дэвсгэр дээрх өнгөт/хром лого; `close` нь үсгийн доторх бараан судлыг битүүлнэ), `luma-flat` (нэг өнгөөр будна), `dark-flat` (цагаан дэвсгэр дээрх лого), `keep` (байгаагаар нь). `lo`/`hi` босгыг логоны хүрээ бүтэн үлдэхээр сонгоно — 2× дээр томруулж шалга.

## `poster.js`

`const POSTER = { name, content, heads, variants }`.
- `heads.<id> = {x, y, h}` — толгойн төв ба өндөр (тасдсан зургийн өргөн/өндрийн хувь). `lineup` загвар зурвас бүрт толгойг голлуулахад хэрэглэнэ.
- `variants.<нэр>` — `template: 'collage' | 'lineup'`, `w`, `h`, `tone: 'red' | 'mono'`, дараа нь байрлалууд (1080px өргөнтэй зохиомжийн px):
  `people[{id,x(төв),y(дээд),h}]`, `hero{x,y,h}`, `fade` (доод хар градиент), `shade[{x,y,w,h,op}]` (гарчгийн арын зөөлөн хар толбо),
  `lock{x,y,w,script{font,dy,color},sub{…}}`, `guests`, `date`, `info`, `logos[{name,x,y,h,center,filter}]`; `lineup`-д `strip{x0,y,h,gap,slant,head,hy,items[]}`.

## Дүрэм, туршлага

- **`posters/` нь git-д орохгүй.** Репо нийтийнх тул захиалагчийн зураг, лого, бэлэн постерыг commit хийхгүй; хэрэглэгч зөвшөөрвөл л хувийн газар хадгална.
- Постер дээрх мэдээлэл (огноо, утас, хаяг, нэрс) зөвхөн захиалагчийн өгснөөр. Цаг, үнэ, нас зэргийг таамгаар нэмэхгүй.
- Зураг дээрх хүнийг нүүрээр нь таних оролдлого хийхгүй. Нэрийг нүүртэй нь холбох бол «аль зураг хэн бэ» гэдгийг захиалагчаас асууна; үгүй бол нэрсийг жагсаалтаар тавина.
- Улаан дэвсгэр дээрх улаан гарын үсэг уншигдахгүй: дэвсгэрийн тэр хэсгийг харлуулах (`under` градиент) эсвэл бичгийг хар болгох (`script.color`).
- Цайвар (mono) дэвсгэр дээр цагаан гарчиг унавал `shade` нэмнэ; хром логог `filter:'brightness(0)'`-оор хар болгоно.
- 9:16 story: дээд, доод ~250px-д бичвэр, лого тавихгүй (платформын товч, нэр тэнд гарна).
- Эцсийн 2× рендерийг заавал томруулж шалга: гарчиг, хөлийн жижиг бичвэр, лого, нүүрнүүд, зүсэлтийн ирмэг.
- JPEG-ийг 4:4:4-өөр гаргадаг (`render.js`): 4:2:0 дээр улаан/хар нарийн үрэл бүдгэрч бараан болдог.
