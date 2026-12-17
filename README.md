# mongolmag-studio

AI-аар mongolmag сувгийн видео үйлдвэрлэх хэрэгсэл.

- `episodes/<id>/script.json` — скрипт (үзэгдэл бүрээр), эх сурвалж
- `engine/tts.py <episodeDir>` — ElevenLabs (Ariunaa, multilingual_v2) хоолой + цаг хугацааны тэмдэглэгээ → `voice.mp3`, `timing.json`
- `engine/render.js <episodeDir> [fps] [--preview t1,t2]` — хөдөлгөөнт график (1080×1920) → `short.mp4`
- `engine/poster/` — эвентийн постер (4:5, 1:1, 9:16 зураг) хийх хэрэгсэл: `engine/poster/README.md`
