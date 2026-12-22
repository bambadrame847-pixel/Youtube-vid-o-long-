# Vidéos « Et si… » (style animation 2D façon TOI)

Répondre en français. Le propriétaire n'est pas développeur : montrer des vidéos et des images, pas du code.

## Règles créatives
- Le **personnage principal de toutes les vidéos** est celui de `assets/personnage/reference_2d.jpg` (tête ronde blanche, lunettes, blouson rouge à épaules noires, cargo gris, baskets montantes rouges). Il est programmé dans `src/perso.js` (`HEROS`). Ne pas en changer.
- Personnages **2D** encrés (contour épais, aplats, ombre simple) sur décors 3D éclairés par Blender, avec flou d'arrière-plan. Pas de personnages 3D.
- Plans très courts (1 à 2,5 s), une idée visuelle par phrase de la voix off, gags visuels, chute à la fin.

## Épisodes longs (modèle à suivre : `sommeil`, 15 min)
Langue de l'épisode = celle demandée (le propriétaire a demandé l'**anglais** à partir de `sommeil`) ; toujours lui parler en français. Miniature : un prompt JSON dans `miniatures/`.
1. `episodes/<nom>/script.txt` : une ligne = une idée visuelle. Voix Fish Audio par chapitre dans `episodes/<nom>/voix/` (narrateur « Sawyer » `fa4c9eb3dccc4806b382b40d61c6b10a`, Lune « Peggy » `84cd18b98d5440e6a63c9c9fa1673231`, modèle s3-pro ; 1 crédit par octet).
2. `python3 episodes/<nom>/aligne.py` → `voix.wav` (non versionné) et `temps.json` (temps de chaque mot).
3. Décors : modèles `decors/modeles2.js`, vues dans `decors/vues.json` (`"ep": "<nom>"`), rendu comme ci-dessous.
4. Plans : un fichier par chapitre `src/<nom>/chNN.js`, écrits avec la boîte à outils `src/ep.js` : `p('02.05@nine', dessin, incrustation, 'pop@.1')` se cale sur la phrase 02.05, au mot « nine ». Accessoires et animaux : `src/objets2.js`. Vérifier les ancres : `node tools/ancres.mjs`.
5. Contrôle : `node tools/render.mjs --plans --film <nom> --ch 02 --cols 7` → `out/planche02.jpg` (une vignette par plan).
6. Son : `node tools/evts.mjs <nom>` (liste des bruitages) puis `python3 tools/son_episode.py <nom>` → `assets/audio/<nom>.wav`. Bruitages `tools/bruits.py` (synthèse + bibliothèque gratuite Fish listée dans `tools/sons.json`, téléchargée dans `out/sons`), moteur `tools/musique.py`, partition `episodes/<nom>/musique.py` (une séquence musicale par climat).
7. Rendu : `node tools/render.mjs --film <nom>` (≈ 1 h pour 15 min) ; `--de 0 --a 60 --sortie extrait` pour un extrait.

## Fabrication (pilote court)
1. Voix off (français) → `assets/audio/voix.mp3`, puis noter les temps de chaque phrase.
2. Décors : modèles `decors/modeles.js` → `node decors/export.mjs` → `python3 decors/rendu.py [nom] [--brouillon]` (Blender : `pip install bpy`). Caméras dans `decors/vues.json`, images dans `assets/decors/`. Compter 2 à 6 min par décor final ; tester d'abord en `--brouillon`.
3. Épisode : `src/pilote.js` (liste de plans : temps de début, cadrage, poses). Personnage et poses : `src/perso.js` ; accessoires : `src/objets.js` ; montage, gel du temps, flou : `src/film.js`.
4. Son : `python3 tools/son.py` (numpy, scipy) → `assets/audio/pilote.wav` (non versionné).
5. Contrôle : `node tools/render.mjs --still --w 960 --cols 4 1.5 7.6 12.8` → `out/planche.jpg`.
6. Rendu : `node tools/render.mjs` → `out/pilote.mp4` (1080p, 24 i/s).

Pièges connus : deux faces superposées dans un décor deviennent noires dans Blender ; le reflet du miroir doit lever la main opposée ; un cadrage `x`/`y` trop près du bord montre le vide (garder `x ± 0,5/z` entre 0 et 1).

Épisodes : un élément graphique dessiné par-dessus une caméra zoomée se fait après `ecran()` ; un texte ne doit jamais couvrir un visage ; les ancres de mots s'écrivent sans apostrophe et en minuscules.
