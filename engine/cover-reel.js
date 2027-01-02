// Cover of a reel: its designed first scene without captions. node engine/still.js <ep> engine/cover-reel.js <out.png> --tall   (photo credit: put window.COVCR='…' before it in a copy)
window.ART=()=>{const s=window.EPOLD()[0],f=x=>typeof x==='function'?x:()=>x||'';return {light:f(s.l)(.02,30),html:f(s.c)(.02,30)+(window.COVCR?CRED(window.COVCR):'')};};
