#!/bin/bash
# ./voir.sh colonnes t1,t2,… : planche contact de la suite
cd "$(dirname "$0")"; PAGE=suite.html node render.mjs still "$2" && ffmpeg -v error -y -i out/stills/%05d.jpg -vf "scale=$((1920/$1)):-1,tile=$1x$(( ($(ls out/stills | wc -l)+$1-1)/$1 ))" -frames:v 1 out/planche.jpg
