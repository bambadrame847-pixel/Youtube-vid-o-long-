#!/bin/bash
# monter.sh <images> <son.wav> <sortie.mp4>
ffmpeg -v error -y -framerate 30 -i "$1/%05d.jpg" -i "$2" -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$3"
