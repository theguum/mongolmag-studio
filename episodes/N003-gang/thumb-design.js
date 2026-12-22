// N003 thumbnail — Ганг: Трэш метал хамтлагийн гитарчин яаж «Халамцуу салхи»-ыг бичсэн бэ? | Намтар №3
// Right: his own photo (img/gang-full.jpg, given by the user on 2026-12-22), full-bleed like the other long-video thumbnails; no retouching,
// only a dark fade under the text.  The photo is not in the public repo, so the result is written to out/N003/thumbnail-gang.jpg (git-ignored).
// The earlier version without a photo of him (a credited stock guitar) is thumbnail.png; its design is in git history (9012e8c).
// words: «НАМТАР №3» badge · «Ганг» · «Халамцуу салхи» · pill: «Метал гитарчнаас ая зохиогч»
(() => { const { COL, LOGO, PILL } = __TH;
const SEP = '#D9B57A', SERIES = { name: 'НАМТАР', no: 3, acc: SEP };
THUMBS['N003-gang'] = { planet: false, mood: [SEP, .2, '74% 44%'], html: () => `
   <img class="a" src="../../episodes/N003-gang/img/gang-full.jpg" style="left:570px;top:-24px;width:1800px;height:1198px">
   <div class="a" style="inset:0;background:radial-gradient(62% 80% at 76% 40%,transparent 46%,rgba(10,9,8,.5) 100%)"></div>
   <div class="a" style="inset:0;background:linear-gradient(90deg,#0c0a09 0%,#0c0a09 30.5%,rgba(12,10,9,.86) 38%,rgba(12,10,9,.34) 47%,transparent 56%)"></div>
   <div class="a" style="left:0;right:0;bottom:0;height:300px;background:linear-gradient(0deg,rgba(10,9,8,.55),transparent)"></div>
   ${LOGO}
   ${V.badge(92, 208, 27, SERIES)}
   ${COL(86, 306, [['Ганг', 280, SEP, 0], ['Халамцуу салхи', 84, null, 16]])}
   ${PILL(92, 790, 'Метал гитарчнаас ая зохиогч', 40, SEP)}` };
})();
