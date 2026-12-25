#!/bin/bash
# ./voir.sh "plan images" …   → rendu d'essai en parallèle puis planche out/planche.png
cd "$(dirname "$0")"; rm -rf out/essai; for s in "$@"; do set -- $s; timeout 100 /root/blender-env/bin/python film.py $1 ${Q:-.28} ${N:-6} $2 > out/f-$1.log 2>&1 & done; wait
grep -hE "Error|film.py|image" out/f-*.log | grep -v "Fra:" | tail -${L:-6}; n=$(ls out/essai/*.png | wc -l); c=${C:-4}; ffmpeg -v error -y -pattern_type glob -i 'out/essai/*.png' -vf "tile=${c}x$(( (n+c-1)/c )):padding=4" -frames:v 1 out/planche.png; ls out/essai | tr '\n' ' '
