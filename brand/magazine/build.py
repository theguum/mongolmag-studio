# magazine covers: one real photo, one 3D number, big type. build.py <asset base> <out dir> -> cover-1080x1350.html, thumb-1280x720.html
import sys
B,O=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
CSS="""<style>@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800;900&display=swap&subset=cyrillic');
*{box-sizing:border-box;margin:0;font-family:'Inter Tight',sans-serif}.a{position:absolute}.i{color:#FFF6EC}.h{font-weight:900;letter-spacing:-.045em;line-height:.86}</style>"""
def page(w,h,x): return f'<!DOCTYPE html><html lang="mn"><head><meta charset="UTF-8"><script src="https://cdn.tailwindcss.com"></script>{CSS}</head><body><div style="position:relative;width:{w}px;height:{h}px;overflow:hidden;background:radial-gradient(90% 70% at 30% 18%,#FFA25A 0%,#F8743A 48%,#E9552F 100%)">{x}</div></body></html>'
def img(n,l,t,w,st='',alt=''): return f'<img class="a" src="{B}{n}" alt="{alt}" style="left:{l}px;top:{t}px;width:{w}px;max-width:none;height:auto;{st}">'
def line(l,t,b,s,al='left',fs=30,w=300): return f'<div class="a i" style="{"left" if al=="left" else "right"}:{l}px;top:{t}px;width:{w}px;text-align:{al};line-height:1.12"><div style="font-weight:900;font-size:{fs*1.5:.0f}px;letter-spacing:-.03em">{b}</div><div style="font-weight:600;font-size:{fs}px;letter-spacing:-.015em;margin-top:6px">{s}</div></div>'
FD='-webkit-mask-image:linear-gradient(to bottom,#000 78%,transparent 99%);mask-image:linear-gradient(to bottom,#000 78%,transparent 99%);'
scrim=lambda h,k: f'<div class="a" style="left:0;right:0;bottom:0;height:{h}px;background:linear-gradient(to top,rgba(22,9,14,{k}),rgba(22,9,14,{k*.62:.2f}) 45%,rgba(22,9,14,0))"></div>'
SH='filter:drop-shadow(0 -6px 26px rgba(70,20,8,.28));'
cover=page(1080,1350,
 '<div class="a i" style="left:56px;right:56px;top:58px;display:flex;justify-content:space-between;font-weight:700;font-size:25px;letter-spacing:-.01em"><span>№ 22</span><span>2026 · 12-р сар</span></div>'
 +img('logo-plum-accent.svg',430,44,220,'','monmag')
 +img('num-128.png',-62,160,1204,FD,'128')
 +img('herd-cut.webp',-34,352,1214,SH,'Монгол адуу')
 +scrim(560,.94)
 +'<h1 class="a i h" style="left:52px;top:1052px;font-size:160px;white-space:nowrap">Монгол морь</h1>'
 +'<div class="a i" style="left:58px;top:1208px;font-weight:700;font-size:37px;letter-spacing:-.02em">Жижигхэн мөртлөө дэлхийг яаж эзэлсэн бэ?</div>'
 +'<div class="a i" style="left:58px;right:58px;top:1290px;display:flex;justify-content:space-between;font-weight:600;font-size:21px;opacity:.72"><span>@mongolmag</span><span style="font-weight:500">Bfreeproductions · CC BY-SA 4.0</span></div>'
 +'<div class="a" style="right:44px;top:500px;padding:13px 26px 15px;border-radius:40px;background:#1A0C12;color:#FFF6EC;font-weight:800;font-size:32px;letter-spacing:-.02em;box-shadow:0 16px 30px -8px rgba(40,12,8,.55)">см өндөр</div>')
thumb=page(1280,720,
 img('num-128.png',520,40,800,FD,'128')
 +'<h1 class="a i h" style="left:42px;top:118px;font-size:146px;text-shadow:0 8px 26px rgba(90,25,10,.28)">Монгол<br>морь</h1>'
 +img('herd-cut.webp',-44,-34,1360,SH,'Монгол адуу')
 +scrim(110,.7)
 +img('logo-plum-accent.svg',586,18,108,'','monmag')
 +'<div class="a" style="left:1046px;top:372px;padding:9px 22px 12px;border-radius:40px;background:#1A0C12;color:#FFF6EC;font-weight:800;font-size:38px;letter-spacing:-.02em;box-shadow:0 16px 30px -8px rgba(40,12,8,.55)">см өндөр</div>'
 +'<div class="a i" style="left:46px;top:692px;font-weight:600;font-size:13px;opacity:.85">Bfreeproductions · CC BY-SA 4.0</div>')
open(O+'cover-1080x1350.html','w').write(cover);open(O+'thumb-1280x720.html','w').write(thumb)
