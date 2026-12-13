"""Lay the brand loop under a finished video's narration (ducked), writing <name>-music.mp4.
usage: python3 music.py <video.mp4> <loop.mp3> [bed_db=-20] [out]"""
import sys, subprocess
v, loop = sys.argv[1], sys.argv[2]; bed = float(sys.argv[3]) if len(sys.argv) > 3 else -20
out = sys.argv[4] if len(sys.argv) > 4 else v.replace(".mp4", "-music.mp4")
d = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",v]))
fc = (f"[1:a]aloop=loop=-1:size=2e9,atrim=0:{d},volume={bed}dB,afade=in:d=1.5,afade=out:st={d-2.5}:d=2.5[m];"
      f"[0:a]asplit[vo][sc];[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=600[md];"
      f"[vo][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]")
subprocess.run(["ffmpeg","-v","error","-y","-i",v,"-stream_loop","-1","-i",loop,"-filter_complex",fc,"-map","0:v","-map","[a]",
                "-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart","-t",str(d),out], check=True)
print(out)
