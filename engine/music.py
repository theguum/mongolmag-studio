"""Lay the brand loop under a finished video's narration (ducked), writing <name>-music.mp4.
usage: python3 music.py <video.mp4> <loop.mp3> [bed_db=-20] [out] [sfx.wav] [--alone]
--alone = a reel without narration (engine/quiz.py): the music carries it, quietly (about -19 LUFS); the one spoken line at the end lowers it. No loudness lifting, only a limiter."""
import sys, subprocess
ALONE = '--alone' in sys.argv; sys.argv = [a for a in sys.argv if a != '--alone']
v, loop = sys.argv[1], sys.argv[2]; bed = float(sys.argv[3]) if len(sys.argv) > 3 else -20
out = sys.argv[4] if len(sys.argv) > 4 else v.replace(".mp4", "-music.mp4")
sfx = sys.argv[5] if len(sys.argv) > 5 else None
d = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",v]))
fc = (f"[1:a]aloop=loop=-1:size=2e9,atrim=0:{d},volume={bed}dB,afade=in:d=1.5,afade=out:st={d-2.5}:d=2.5[m];"
      f"[0:a]asplit[vo][sc];[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=600[md];"
      + (f"[2:a]volume=0.7,apad[sx];[vo][md][sx]amix=inputs=3:duration=first:normalize=0," if sfx else "[vo][md]amix=inputs=2:normalize=0,") + f"loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]")
if ALONE:
    fc = (f"[1:a]aloop=loop=-1:size=2e9,atrim=0:{d},volume={bed}dB,afade=in:d=0.4,afade=out:st={d-1.2}:d=1.2[m];[0:a]asplit[vo][sc];[m][sc]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=600[md];"
          f"[2:a]volume=0.7,apad[sx];[vo][md][sx]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.84:level=false,aresample=44100[a]")
subprocess.run(["ffmpeg","-v","error","-y","-i",v,"-stream_loop","-1","-i",loop] + (["-i", sfx] if sfx else []) + ["-filter_complex",fc,"-map","0:v","-map","[a]",
                "-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart","-t",str(d),out], check=True)
print(out)
