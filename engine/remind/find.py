"""Pick the moment for the corner reminder: the emptiest 6 s of the top right corner near 57 % of the video -> <ep>/remind.json
usage: python3 engine/remind/find.py <ep dir>   (needs youtube.mp4 and timing.json)"""
import json, subprocess, sys, numpy as np
d = sys.argv[1]; D = json.load(open(d + '/timing.json'))['duration']; a, b = D * .5, D * .66; W, H = 190, 44
raw = subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',d+'/youtube.mp4','-vf',f'fps=2,crop=570:132:1326:26,scale={W}:{H}:flags=neighbor,format=gray','-f','rawvideo','-'],capture_output=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(float)
e = np.array([np.percentile(np.abs(np.diff(f, axis=1)), 98) + np.percentile(np.abs(np.diff(f, axis=0)), 98) for f in F]); n = 13
s = [(max(e[i:i+n]), a + i / 2) for i in range(len(e) - n)]; m = min(s)[0]
t = min((x for v, x in s if v <= m + 1.5), key=lambda x: abs(x - D * .57))
json.dump({"t": round(t, 2), "score": round(float(m), 1)}, open(d + '/remind.json', 'w')); print(d, 'remind', round(t, 1), 'score', round(float(m), 1))
