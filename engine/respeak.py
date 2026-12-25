"""Say one scene again with new words and join it into the old take.
usage (from the repo root): python3 engine/respeak.py <episodeDir> <sceneKey> "<new text>" <workDir>"""
import json,base64,subprocess,urllib.request,urllib.error,sys
sys.path.insert(0,'engine'); import el_usage
ep,k,new,O=sys.argv[1:5]
s=json.load(open(ep+'/script.json'));t=json.load(open(ep+'/timing.json'))
i=[x['k'] for x in s['scenes']].index(k);old=s['scenes'][i]['text'];a=t['scenes'][i]['start'];b=t['scenes'][i+1]['start']
ws=t['words'];pre=[w for w in ws if w['s']<a-1e-6];post=[w for w in ws if w['s']>=b-1e-6];mid=[w for w in ws if a-1e-6<=w['s']<b-1e-6]
el_usage.charge(len(new),ep)
body=json.dumps({"text":new,"model_id":s["model_id"],"previous_text":s['scenes'][i-1]['text'],"next_text":s['scenes'][i+1]['text'],"voice_settings":s["voice_settings"]}).encode()
def call(b): return json.load(urllib.request.urlopen(urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{s['voice_id']}/with-timestamps?output_format=mp3_44100_128",data=b,headers={"xi-api-key":"proxy-injected","Content-Type":"application/json"})))
try: r=call(body)
except urllib.error.HTTPError as e:
    print(e.read()[:300]); d=json.loads(body); d.pop('previous_text');d.pop('next_text'); r=call(json.dumps(d).encode())
open(O+'/mid.mp3','wb').write(base64.b64decode(r['audio_base64']))
al=r['alignment'];ch,st,en=al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']
nw=[];cur='';p0=0
for j,c in enumerate(ch+[' ']):
    if c.isspace():
        if cur:nw.append([cur,s0,en[j-1],p0]);cur=''
    else:
        if not cur:s0=st[j];p0=j
        cur+=c
c0=(pre[-1]['e']+mid[0]['s'])/2; c1=(mid[-1]['e']+post[0]['s'])/2
m0=max(0,nw[0][1]-.04); m1=min(nw[-1][2]+.06,float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',O+'/mid.mp3']))-.03); off=c0+.04-m0; sh=(c0+.04+(m1-m0)+.04)-c1
print('mid',m0,m1,'shift',sh,nw)
json.dump(dict(c0=c0,c1=c1,m0=m0,m1=m1),open(O+'/cut.json','w'))
f=lambda x:round(x,3)
nw=[dict(w=w,s=f(x+off),e=f(y+off),i=mid[0]['i']+p) for w,x,y,p in nw]
di=len(new)-len(old)
for w in post: w['s']=f(w['s']+sh);w['e']=f(w['e']+sh);w['i']+=di
for x in t['scenes'][i+1:]: x['start']=f(x['start']+sh)
t['scenes'][i]['start']=nw[0]['s'];t['words']=pre+nw+post;t['duration']=f(t['duration']+sh);s['scenes'][i]['text']=new
subprocess.run(['cp',ep+'/voice.mp3',O+'/voice.old.mp3'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',O+'/voice.old.mp3','-i',O+'/mid.mp3','-filter_complex',
f"[0:a]asplit[x][y];[x]atrim=0:{c0},asetpts=N/SR/TB,afade=t=out:st={c0-.03:.3f}:d=0.03,apad=pad_dur=0.04[a];[1:a]aresample=44100,atrim={m0}:{m1},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={m1-m0-.03:.3f}:d=0.03,apad=pad_dur=0.04[b];[y]atrim={c1},asetpts=N/SR/TB,afade=t=in:d=0.03[c];[a][b][c]concat=n=3:v=0:a=1",'-b:a','128k',ep+'/voice.mp3'],check=True)
json.dump(s,open(ep+'/script.json','w'),ensure_ascii=False,indent=2);json.dump(t,open(ep+'/timing.json','w'),ensure_ascii=False,indent=1)
