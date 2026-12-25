#!/bin/bash
# tout le début en petit, pour juger le mouvement
cd "$(dirname "$0")"; rm -rf out/brouillon; f() { /root/blender-env/bin/python film.py $1 .25 4 tout out/brouillon > out/b-$1.log 2>&1; }
(f joue) & (f ville; f poignee) & (f bisou; f zero) & (f medailles; f maire) & wait; ls out/brouillon | wc -l
