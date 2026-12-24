#!/bin/bash
# Full render of an episode: 4 parallel slices, concat, then sound mix.  usage: engine/build.sh episodes/<slug>
set -e
E=$1
seq 0 3 | OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 xargs -P4 -I{} python3 engine/render.py "$E" --part {} 4
for i in 0 1 2 3; do echo "file part_$i.mp4"; done > "$E/parts.txt"
ffmpeg -v error -y -f concat -i "$E/parts.txt" -c copy "$E/render_video.mp4"
python3 engine/mix.py "$E" --replan
