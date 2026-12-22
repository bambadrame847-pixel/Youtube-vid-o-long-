# Vidéos « Et si… » (style animation 2D façon TOI)

Répondre en français. Le propriétaire n'est pas développeur : montrer des vidéos et des images, pas du code.

## Règles créatives
- Le **personnage principal de toutes les vidéos** est celui de `assets/personnage/reference_2d.jpg` (tête ronde blanche, lunettes, blouson rouge à épaules noires, cargo gris, baskets montantes rouges). Il est programmé dans `src/perso.js` (`HEROS`). Ne pas en changer.
- Personnages **2D** encrés (contour épais, aplats, ombre simple) sur décors 3D éclairés par Blender, avec flou d'arrière-plan. Pas de personnages 3D.
- Plans très courts (1 à 2,5 s), une idée visuelle par phrase de la voix off, gags visuels, chute à la fin.

## Fabrication
1. Voix off (français) → `assets/audio/voix.mp3`, puis noter les temps de chaque phrase.
2. Décors : modèles `decors/modeles.js` → `node decors/export.mjs` → `python3 decors/rendu.py [nom] [--brouillon]` (Blender : `pip install bpy`). Caméras dans `decors/vues.json`, images dans `assets/decors/`. Compter 2 à 6 min par décor final ; tester d'abord en `--brouillon`.
3. Épisode : `src/pilote.js` (liste de plans : temps de début, cadrage, poses). Personnage et poses : `src/perso.js` ; accessoires : `src/objets.js` ; montage, gel du temps, flou : `src/film.js`.
4. Son : `python3 tools/son.py` (numpy, scipy) → `assets/audio/pilote.wav` (non versionné).
5. Contrôle : `node tools/render.mjs --still --w 960 --cols 4 1.5 7.6 12.8` → `out/planche.jpg`.
6. Rendu : `node tools/render.mjs` → `out/pilote.mp4` (1080p, 24 i/s).

Pièges connus : deux faces superposées dans un décor deviennent noires dans Blender ; le reflet du miroir doit lever la main opposée ; un cadrage `x`/`y` trop près du bord montre le vide (garder `x ± 0,5/z` entre 0 et 1).
