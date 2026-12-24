#!/bin/bash
# bash <skill>/tools/setup.sh <project-folder>   Creates a ready-to-render project.
set -e
here="$(cd "$(dirname "$0")/.." && pwd)"; dir="${1:?project folder}"
[ -e "$dir/story" ] && { echo "$dir/story already exists: nothing changed"; exit 1; }
mkdir -p "$dir"; cp -r "$here/engine" "$here/tools" "$dir/"; cp -r "$here/template" "$dir/story"; rm -f "$dir/tools/setup.sh"; cd "$dir"
printf 'node_modules/\nout/\n' > .gitignore; echo '{"private":true,"type":"module"}' > package.json
npm i --silent three@0.170 @fontsource/montserrat@5
pip_() { python3 -m pip install -q "$@" 2>/dev/null || python3 -m pip install -q --break-system-packages "$@"; }
python3 -c 'import numpy' 2>/dev/null || pip_ numpy
python3 -c 'import pocketsphinx' 2>/dev/null || pip_ pocketsphinx
command -v ffmpeg >/dev/null || { pip_ imageio-ffmpeg; mkdir -p "$HOME/.local/bin"; ln -sf "$(python3 -c 'import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())')" "$HOME/.local/bin/ffmpeg"; echo 'ffmpeg installed in ~/.local/bin: make sure it is on PATH'; }
echo "Ready: $dir  (try: cd $dir && node tools/render.mjs still 0.5,2,3.5,5)"
