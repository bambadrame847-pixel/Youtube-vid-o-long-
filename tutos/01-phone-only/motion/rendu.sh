#!/bin/bash
# ./rendu.sh debut fin : suite.html en tranches de 30 s, 60 i/s → out/seg/NNNN.mp4 (tranches déjà faites conservées)
cd "$(dirname "$0")"; mkdir -p out/seg
python3 - "$1" "$2" <<'P' | while read a b n; do [ -s out/seg/$n.mp4 ] && continue; PAGE=suite.html DIR=fr node render.mjs video $a $b 60 >out/rendu.log 2>&1 </dev/null || { echo "ECHEC $n"; cat out/rendu.log; exit 1; }; ffmpeg -nostdin -v error -y -framerate 60 -i out/fr/%05d.jpg -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -g 120 -colorspace bt709 -color_primaries bt709 -color_trc bt709 out/seg/t.mp4 && mv out/seg/t.mp4 out/seg/$n.mp4; echo "$n $(tail -1 out/rendu.log) $(date +%T)"; done
import sys
a,b=map(float,sys.argv[1:]); i=0
while a<b-1e-6:
    e=min(a+30,b); print(f'{a:.4f} {e:.4f} {i:04d}'); a=e; i+=1
P
