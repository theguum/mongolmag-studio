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
  every frame = average of `window.GLN` jittered renders (16 by default; 32 for stills and for films: at 12 the soft shadow shows steps).
  `G.light({az,el,soft,key,sky,env,ks,ss,dark})`, `G.wall(z|false)`.
  Lacquer of the old objects is toned down to satin; a material with `userData.keep = true` is left as it is.
  A layer in which nothing changed is not drawn again: the picture is held (`window.GLHOLD=false` switches that off, `userData.dyn=true` on an object = always draw).
- `engine/poster9.html`: the film page of this look (`"engine": "v9"` in `script.json`; `engine/long/render_long.js` and `engine/events.js` pick it, the rest of the pipeline is the v8 one).
  Calm wall, a glow that glides to the next main thing and dims on the way, dissolves between beats, caption pill, chapter chip, credit line.
  Beat fields: `k, w, n, off`, `g` glow `{x,y,w,k}` (presets `G9.obj/type/data/card/mid/none`), `l(t,d)` photo layer over the whole stage, `c(t,d)` content,
  `fd`, `xd`, `nocap, nochap, nologo, cta`, sound times `pop/hit/keys/clank/ding`.
- `engine/still9.js`: stills on that page (`--n <samples>`, `--tall`, `--scale`). Preview of a film: `node engine/long/render_long.js <ep> --preview t1,t2`.
- `brand/master/kit9.js` (loaded by the page): colours, type (`BL`, `BC`, `SL`, `SC`), backdrop `BG9`, cards `CARD9`, objects `CLOCK9`, `SUNDIAL9`, and the film pieces:
  `HEAD9` words at the left, `TYPE9` words alone in the middle, `PHOTO9` photo over the whole stage, `PCARD9` photo as a card, `OBJ9` a 3D object that arrives as a held picture,
  `LBL9`, `NUM9`, `PILL9`, `TAG9`, `LIKE9` like + follow, `STING9` the logo, `END9` the end screen. An episode file must not declare a top-level name that the kit or the engine already uses.
- `brand/master/frames/*.js` + `brand/master/render.sh <frame> <out.png>`: the sample frames. `brand/master/samples/`: the rendered samples.
- First film in this look: `episodes/L045-tsag-hugatsaa/` (`poster.js` scenes, `thumb.js` cover).

## Cost of 3D in a film (software renderer, 32 samples)
≈6 s per drawn frame for wall objects, ≈11 s with a floor. Keep objects still and move one thing at a time: a clock whose second hand jumps once a second is drawn once a second;
an object arrives by `OBJ9` (the held picture fades in), a slow light sweep can be drawn 15 times a second.

## Maps and the globe (added with L046)
- A map is a data frame: one flat paper card (`CARD9`, 876×640 at x=932, y=214) with the land in a soft clay tone and the one region that matters in orange. No relief, no rainbow: regions of one whole are tones of the same orange family, with paper lines between them.
- One equal-area view (`LAEA9`) stays in place through every map frame of a chapter; only what lies on it changes (a route, today's borders, names). The frame before it leaves at once (`x:'none'`) and the next one starts with the same card, so the map never blinks.
- Names on a map are dark pills that arrive on the spoken word; the heading with the number stands left of the card as in every other frame.
- Two outlines compared by size are drawn at one scale in two cards of the same size, name and number under each card.
- The globe (`GLOBE9`) is the object for «the whole world» frames: matt paper seas, clay land, one region in orange, a brass dish, the brand light. It turns once and then rests (one drawing, then a held picture).
- Kit: `MGL1294` (the empire about 1294, rough), `KHAN1294` (the four uluses), `LAEA9`, `LAND9`, `RING9`, `ONLAND9`, `IMG9` (a canvas drawn once, used as a picture), `GLOBE9`.
- Second film in this look: `episodes/L046-ezent-guren-unuudur/`.

## Time on screen (checked on every film before the render)
- Print each beat with its word times and read how long the last thing to arrive stays: a new line of type or a number rests at least 1.5 s, a chart at least 1.5 s after its last row has grown, names on a map at least 2 s after the last one landed.
- When the sentence that names things comes late in a beat, the picture leads the voice: the rows or names start with the sentence (up to about a second before their own word), not on the word itself.
- Nothing lies on anything else: the note line (top 902–926, right) and the caption pill stay clear of objects, cut-outs and cards; name pills on a map never touch.
- A change after the render costs only its own 10-second pieces: delete `episodes/<ep>/.segs/sNNN.mp4` for the changed seconds and run the renderer again with `--resume`, then the sound steps.
