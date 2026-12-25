# Atelier « pâte à modeler »

Tout est fabriqué par du code avec Blender (module Python `bpy`), sans jamais ouvrir le logiciel.

- `textures.py` : empreintes digitales, main de la mère, traces de doigts dans la pâte → `tex/`
- `pate.py` : formes, matière, empreintes, mains, visages, personnages, lumière, rendu
- `distribution.py` : Otis, la fille, le maire, le boulanger, les habitants
- `decor.py` : maisons, pavés, arbres, nuages, ciel
- `images.py` : les trois images de référence

Installation : `uv venv -p 3.11 /root/blender-env && uv pip install -p /root/blender-env/bin/python bpy==4.5.18 pillow`

Rendu : `python textures.py` puis `python images.py personnages|ville|revelation [échelle] [échantillons]` → `out/`
