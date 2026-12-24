# MÉLANGE FINAL. python studio/melange.py vo/vo.wav build/fx.wav build/amb.wav build/mix.wav
# fx = bruitages, amb = ambiances. Aucune musique. Résultat : -14 LUFS, crêtes sous -1,5 dB.
import subprocess, json, sys, os
FF = os.environ.get("FFMPEG", "ffmpeg"); vo, fx, amb, sortie = sys.argv[1:5]
duree = json.load(open("times.json"))["DUR"]
G = ("[0]aresample=48000,aformat=channel_layouts=stereo,apad=pad_dur=4,asplit[v][k];"
     "[1]aresample=48000,aformat=channel_layouts=stereo,volume=0.72[f0];"
     # les bruitages baissent tout seuls quand quelqu'un parle
     "[f0][k]sidechaincompress=threshold=0.05:ratio=2.4:attack=12:release=180[f];"
     "[2]aresample=48000,aformat=channel_layouts=stereo[a];"
     "[v][f][a]amix=inputs=3:duration=first:normalize=0,atrim=0:%.3f" % duree)
E = ["-i", vo, "-i", fx, "-i", amb]; N = ",loudnorm=I=-14:TP=-1.5:LRA=11"
r = subprocess.run([FF, "-hide_banner", "-y"]+E+["-filter_complex", G+N+":print_format=json",
                   "-f", "null", "-"], capture_output=True, text=True, encoding="utf8").stderr
m = json.loads(r[r.rindex("{"):r.rindex("}")+1])
N += (":linear=true:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s"
      % tuple(m[k] for k in ("input_i", "input_tp", "input_lra", "input_thresh", "target_offset")))
subprocess.run([FF, "-v", "error", "-y"]+E+["-filter_complex", G+N+",aresample=48000", sortie], check=True)
print("mélange", sortie, {k: m[k] for k in ("input_i", "input_tp", "input_lra")})
