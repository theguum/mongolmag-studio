# МонголМааг: эх загвар (master look)

**Төлөв:** санал. 2026-12-25-нд жишээ кадруудыг үзүүлсэн, хэрэглэгчийн зөвшөөрлийг хүлээж байна.
Бэлэн болсон видеонууд (v8 «улбар шар») хэвээр гарна. Энэ загвар зөвхөн шинэ видеонд (L045-аас) хамаарна.

## Яагаад
v8-ийн 28 урт видеоны 737 кадрын 597-д (81 %) 3D эд зүйл байсан: гялгар, сүүдэргүй, агаарт хөвсөн.
Бүх кадр нэг жороор (зүүнд үг, баруунд эд зүйл, ард нь тод улбар шар долгион) явдаг, амсхийх кадр байгаагүй.

## Дүрэм
1. **Нэг гэрэл.** Үргэлж зүүн дээд, урд талаас. Эд зүйл, карт бүхэн баруун доош зөөлөн сүүдэр унагана.
2. **3D цөөн, жинхэнэ шиг.** Нэг бүлэгт нэг л эд зүйл (кадрын ≈20 %). Өөрийн өнгө, материалтай (цаас, чулуу, гууль, паалан).
   Улбар шар зөвхөн жижиг онцлол (секундын зүү гэх мэт). Гялгар лак, улбар шар «тоглоом» хийхгүй.
3. **Дөрвөн төрлийн кадр ээлжилнэ:** бодит зураг (дэлгэц дүүрэн) ≈35 % · зөвхөн үг ≈30 % · эд зүйл ≈20 % · тоо баримт ≈15 %.
4. **Дэвсгэр тайван.** Бараан хана (#190B11), улбар шар нь гол зүйлийн ард гэрэл шиг тусна. Долгион, цацраг, шуугиан байхгүй.
5. **Үсэг.** Inter Display 800, цагаан. Тогтсон хэмжээ: том 160–216, дунд 112, жижиг мөр 40–44 (үгийн уртаар сунгаж агшаахгүй).
   Зөвхөн үгтэй кадр голлоно, бусад нь зүүн захаас (x = 112).
6. **Тоо баримт** = булангаа дугуйлсан хавтгай картууд (цаасан цагаан #F4ECE4, бараан #2B161D), онцлох тоо улбар шар дэвсгэртэй.
7. **Хэвээр:** лого дээд голд, хадмал доод голд (бараан дугуй хайрцаг), бүлгийн дугаар зүүн дээд буланд.
8. **Хөдөлгөөн тайван.** Нэг удаад нэг л зүйл хөдөлнө, ирээд тогтоно.
9. Бодит зураг өөрийн өнгөөрөө, эх сурвалжийн мөр баруун доод буланд.

## Files
- `engine/gl9.js`: the lighting. Loaded after `engine/gl.js` by `engine/poster9.html`; replaces the renderer inside `GL` (same API), leaves every v8 file untouched.
  One soft key light (az −40°, el 44°), a weak sky light, shadow catchers on a wall behind the objects or on a floor under them (`G.put(name,{fl:true})`),
  every frame = average of `window.GLN` jittered renders (16 by default; 32 for stills). `G.light({az,el,soft,key,sky,env,ks,ss,dark})`, `G.wall(z|false)`.
  Lacquer of the old objects is toned down to satin; a material with `userData.keep = true` is left as it is.
- `engine/poster9.html` = `engine/poster.html` + `gl9.js`. `engine/still9.js` = `engine/still.js` for that page (`--n <samples>`).
- `brand/master/kit9.js`: colours, type helpers (`BL`, `BC`, `SL`, `SC`), backdrop `BG9`, caption/chapter mock-ups, cards `CARD9`, objects `CLOCK9`, `SUNDIAL9`.
- `brand/master/frames/*.js` + `brand/master/render.sh <frame> <out.png>`: the sample frames. `brand/master/samples/`: the rendered samples.

## Not done yet
- Film rendering with gl9 (an `"engine": "v9"` switch in the render scripts); ≈4–6 s per 3D frame at 16 samples on the software renderer,
  so hold frames should reuse the previous picture.
- Cover (thumbnail) template in this look.
