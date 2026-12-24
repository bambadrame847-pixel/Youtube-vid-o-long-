#!/bin/bash
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Installez d'abord Node.js LTS depuis nodejs.org, puis relancez ce fichier."; read -r; exit 1; }
[ -d node_modules/ffmpeg-static ] || npm install
node rendre.mjs
read -r -p "Appuyez sur Entrée pour fermer."
