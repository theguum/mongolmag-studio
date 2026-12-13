"""Facebook 4:5 cut of a long video: picks chapters, crops captions off the 16:9 video,
places it in a 1080x1350 branded frame and burns big captions (current word red).
usage: python3 fbcut.py <ep> <chapter,idx,list>"""
import json, sys, subprocess, os, re
ep, chs = sys.argv[1], [int(x) for x in sys.argv[2].split(',')]
T = json.load(open(f"{ep}/timing.json")); S = json.load(open(f"{ep}/script.json"))
C = T["chapters"]; sc = T["scenes"]
segs = []
for i in chs:
    a = C[i]["start"]; b = C[i+1]["start"] - 0.5 if i+1 < len(C) else T["duration"] + 0.6
    for s in sc:  # drop the brand sting from the hook
        if s["k"].endswith("b1") and s["k"].startswith(f"c{i}b") and i == 0: b = s["start"]
    segs.append((a, b))
# captions remapped to cut timeline
def ts(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h}:{m:02d}:{s:05.2f}"
ev, off = [], 0.0
words = T["words"]
for a, b in segs:
    ws = [w for w in words if a <= w["s"] < b]
    line, lines, ln = [], [], 0
    for j, w in enumerate(ws):
        line.append(w); ln += len(w["w"]) + 1
        nx = ws[j+1] if j+1 < len(ws) else None
        if re.search(r"[.?!]$", w["w"]) or (nx and nx["s"] - w["e"] > 0.5) or not nx or ln + (len(nx["w"]) if nx else 0) > 30:
            lines.append(line); line, ln = [], 0
    for L in lines:
        for k, w in enumerate(L):
            st = w["s"] - a + off; en = (L[k+1]["s"] if k+1 < len(L) else min(L[-1]["e"] + 0.4, b)) - a + off
            txt = " ".join(("{\\c&H303BFF&}" + x["w"] + "{\\c&HFFFFFF&}") if x is w else x["w"] for x in L)
            ev.append(f"Dialogue: 0,{ts(st)},{ts(en)},Cap,,0,0,0,,{txt.upper()}")
    off += b - a
ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1350
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Inter ExtraBold,64,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,0,3,8,70,70,950,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + "\n".join(ev) + "\n"
open(f"{ep}/.fb.ass", "w").write(ass)
# frame background
bg = f"{ep}/.fbframe.png"
html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://{os.path.abspath('../../brand/v2/v2.css')}">
<style>html,body{{width:1080px;height:1350px}}body{{background:#040404}}.a{{position:absolute}}</style></head><body>
<div class="a" style="inset:0;background:radial-gradient(70% 30% at 50% 0%,rgba(140,0,0,.35),transparent 70%),radial-gradient(70% 25% at 50% 100%,rgba(120,0,0,.3),transparent 70%)"></div>
<img class="a logo" src="file://{os.path.abspath('../../brand/v2/logo.jpg')}" style="left:70px;top:56px;height:62px">
<div class="a meta" style="right:70px;top:76px;font-size:20px">Бүтэн хувилбар YouTube-д</div>
<div class="a bd" style="left:70px;right:70px;top:170px;font-size:66px;line-height:1.02">{S['title']}</div>
<div class="a" style="left:70px;right:70px;top:1250px;height:3px;background:rgba(255,255,255,.12)"></div>
<div class="a meta" style="left:70px;top:1270px;font-size:20px">МонголМааг · дагаарай</div>
</body></html>"""
open(f"{ep}/.fbframe.html", "w").write(html)
subprocess.run(["node", "-e", f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});await p.goto('file://{os.path.abspath(ep)}/.fbframe.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({{path:'{bg}'}});await b.close()}})()"""], check=True)
# cut segments one by one (low memory), then concat + compose
parts = []
for i, (a, b) in enumerate(segs):
    d = b - a; out = f"{ep}/.fbseg{i}.mp4"; parts.append(out)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-t", str(d), "-i", f"{ep}/{os.environ.get('SRC', 'youtube.mp4')}",
        "-vf", f"crop=1920:940:0:0,scale=1080:-2,fade=in:0:8,fade=out:st={d-0.25}:d=0.25",
        "-af", f"afade=in:d=0.15,afade=out:st={d-0.25}:d=0.25", "-c:v", "libx264", "-crf", "16", "-preset", "fast",
        "-c:a", "aac", "-b:a", "192k", out], check=True)
lst = f"{ep}/.fbsegs.txt"; open(lst, "w").write("".join(f"file '{os.path.abspath(x)}'\n" for x in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-loop", "1", "-i", bg, "-filter_complex",
    f"[1:v][0:v]overlay=0:400:shortest=1,ass={ep}/.fb.ass:fontsdir=/usr/share/fonts/opentype/inter[ov]",
    "-map", "[ov]", "-map", "0:a", "-c:v", "libx264", "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", "30",
    "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", f"{ep}/" + ("facebook-final.mp4" if os.environ.get("SRC") else "facebook.mp4")], check=True)
for x in parts + [lst]: os.remove(x)
print("facebook.mp4", round(off, 1), "s", [(round(a,1), round(b,1)) for a, b in segs])
