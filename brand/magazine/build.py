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

# ---- second colour (chosen 12/25): blue sky ground, orange 3D ----
SKY='radial-gradient(90% 70% at 30% 18%,#8CCBF5 0%,#4C9DE6 50%,#2A74CC 100%)';ORA='radial-gradient(90% 70% at 30% 18%,#FFA25A 0%,#F8743A 48%,#E9552F 100%)'
blue=lambda h: h.replace(ORA,SKY).replace('num-128.png','num-128-orange.png')
def tx(l,t,s,fs,al='left',w=700,wt=700): return f'<div class="a i" style="{al}:{l}px;top:{t}px;width:{w}px;text-align:{al};font-weight:{wt};font-size:{fs}px;letter-spacing:-.02em">{s}</div>'
SR='filter:drop-shadow(0 -4px 16px rgba(10,30,70,.22));'
out={}
out['blue-cover-1080x1350']=blue(cover);out['blue-thumb-1280x720']=blue(thumb)
out['blue-profile-1080x1080']=blue(page(1080,1080,img('logo3d-orange.png',-179,195,1467,'','monmag')))
out['blue-facebook-1640x924']=blue(page(1640,924,img('logo3d-orange.png',404,105,849,'','monmag')+img('herd-row.webp',-236,312,2112,SR,'Монгол адуу')+scrim(330,.75)+tx(300,790,'Өдөр бүр нэг шинэ мэдлэг',34)+tx(300,790,'@mongolmag',34,'right')+tx(60,890,'Bfreeproductions · CC BY-SA 4.0',14,'right',500,500)))
out['blue-youtube-2560x1440']=blue(page(2560,1440,img('logo3d-orange.png',958,512,656,'','monmag')+img('herd-row.webp',0,528,2560,SR,'Монгол адуу')+scrim(560,.8)+tx(540,524,'Өдөр бүр нэг шинэ мэдлэг',32)+tx(540,524,'@mongolmag',32,'right')+tx(540,1380,'Bfreeproductions · CC BY-SA 4.0',18,'right',500,500)))
out['blue-reel-1080x1920']=blue(page(1080,1920,img('logo-plum-accent.svg',430,262,220,'','monmag')+tx(56,280,'№ 22',27)+tx(56,280,'2026 · 12-р сар',27,'right')
 +img('num-128.png',-62,392,1204,FD,'128')+img('herd-cut.webp',-34,588,1214,SH,'Монгол адуу')+'<div class="a" style="left:0;right:0;top:1720px;bottom:0;background:#16090E"></div><div class="a" style="left:0;right:0;top:1000px;height:721px;background:linear-gradient(to top,#16090E 4%,rgba(22,9,14,.72) 42%,rgba(22,9,14,0))"></div>'
 +'<h1 class="a i h" style="left:52px;top:1322px;font-size:160px;white-space:nowrap">Монгол морь</h1>'+tx(58,1476,'Жижигхэн мөртлөө дэлхийг яаж эзэлсэн бэ?',37,'left',960)+tx(58,1560,'Bfreeproductions · CC BY-SA 4.0',18,'left',500,500)
 +'<div class="a" style="right:44px;top:736px;padding:13px 26px 15px;border-radius:40px;background:#1A0C12;color:#FFF6EC;font-weight:800;font-size:32px;letter-spacing:-.02em;box-shadow:0 16px 30px -8px rgba(40,12,8,.55)">см өндөр</div>'))
for k,v in out.items(): open(O+k+'.html','w').write(v)
open(O+'cover-1080x1350.html','w').write(cover);open(O+'thumb-1280x720.html','w').write(thumb)
