# Mode d'emploi du moteur (à lire en entier par Claude avant d'écrire les plans)

## Fichiers
| Fichier | Rôle |
|---|---|
| `assets/config.js` | langue, chaîne, prénom et apparence du héros, personnages en plus, textes visibles à l'image |
| `assets/shots.js` | l'épisode : un plan par ligne, avec la phrase dite |
| `assets/episode.js` | décors, objets, dessins et monstre propres à l'épisode |
| `assets/affiches.js` | scènes des miniatures |
| `outils/miniature.py` | composition des miniatures (liste `MINIATURES` en bas du fichier) |
| `assets/ep.js`, `engine.js`, `town.js`, `sets.js`, `cast.js`, `char.js`, `sb.js`, `world.js`, `collide.js` | moteur : ne modifier que pour réparer un bug |

## Écrire un plan
```js
s("Phrase dite.", "decor lumiere cadre:cibles options", (t, d) => { mise en scène }, camera, reglages);
```
- **Un plan = une seule ligne**, qui commence par `s("` en début de ligne. Texte et réglages entre guillemets droits doubles. Pas de guillemet double dans la phrase : utiliser « » ou l'apostrophe.
- `t` = secondes depuis le début du plan, `d` = durée du plan. Tout objet et personnage est caché au début de chaque plan : il faut placer tout ce qu'on veut voir.
- **cadre** : `cu` très gros plan, `mcu` gros plan, `ms` taille, `fs` en pied, `ws` large ; cibles séparées par des virgules : `ms:heros,rival`. La caméra se place seule et évite les meubles.
- **yaw=0.3** : angle de la caméra autour du sujet, en radians. Négatif = de l'autre côté.
- **x** : caméra choisie à la main, avec en 4e argument `[camX, camY, camZ, regardX, regardY, regardZ, angle]`.
- **dessin:nom** : plein écran sur un dessin (aucun personnage à placer).
- **old** : souvenir sépia. **shake** : la caméra tremble. **fx=nom,nom2@1.2** : bruitages, `@` = retard en secondes.
- Réglage `{ touch: 1 }` en 5e argument : les personnages ont le droit de se toucher (câlin).

## Décors (x vers la droite, z vers la caméra, sol à y = 0)
| Nom | Limites utiles | Repères |
|---|---|---|
| `street` | rue entière | trottoir z 0 à 4, route z 5 à 19, maisons z < -6, centrées en x = -54, -36, -18, 0, 18, 36, 54 |
| `house` | x ±14, z ±11 | table au centre, cuisine contre z = -10, canapé x 6 z 4, télé x 14 |
| `class` | x ±13, z ±11 | tableau z = -12, bureau du maître z = -7, élèves x -8, 0, 8 et z 0.5 ou 6.5 |
| `bed` | x ±8, z ±7 | lit x -4 z -3, porte rouge x = -8.9 z = 4.6, bureau x 7 z 2.4, table de nuit x 0.6 z -7 |
| `hall` | x ±5, z de 13 à -112 | couloir infini, une porte tous les 7 de chaque côté, horloge géante au fond |
| `salle` | x ±16, z ±13 | grande salle d'enfants, lits au fond, cubes, dessins aux murs |
| les tiens | `decor(...)` dans `episode.js` | exemple fourni : `grenier` |

Lumières : `street` → day, morning, night, dark. `house`, `class`, `bed` → day, night, dark. `hall` → couloir, noir. `salle` et tes décors → jour, couloir, noir.

## Personnages `C.nom`
heros, rival, maman, maman2, mamie, soeur, petite, garcon, facteur, maitresse, agent, maire, kid1 à kid3 (élèves), ob1 à ob5 (autres enfants), plus ceux de `PERSOS` dans `config.js`.

```js
p(heros, x, z, angle, "action", "visage", { s: taille, y: hauteur, nx: tête baissée, fade: transparence })
```
Angle : 0 = face à la caméra, `PI/2` = vers la droite, `-PI/2` = vers la gauche, `PI` = de dos.

- **Actions** (se combinent avec +, ex. `talk+hips`) : idle, talk, walk, run, hips, wave, point, show, hold, up, call, shield, reach, push, brace, shoulder, cheek, mouth, open, hug, wall, sword, balance, kneel, sitg (assis par terre), fly, fige, lie (couché, dans `bed` seulement).
- `walk` et `run` animent les jambes : il faut aussi faire avancer x ou z avec `t`.
- **Visages** : ok, grin, rire, doux, smirk, blase, triste, larme, pleure, pleureR (pleure de joie), peur, choc, o, cri, colere, decide, pense, dort, etoile.
- `cls(["kid1", "heros"], "ok")` : assoit les élèves en classe (kid1, kid2, kid3, heros, rival).
- `kids(t, "joue")` ou `kids(t, "fige")` : les cinq enfants de la salle ; `loin()` ajoute la foule du fond.

## Monstre
`conc(x, z, angle, "idle | walk | run | count | reach | keys | arms")` : grande silhouette noire à chapeau, yeux blancs, trousseau de clés. Pour un autre monstre, redéfinir `O.conc` dans `episode.js` (exemple n° 4). Cacher les clés : `P.clesC.visible = false` après `conc(...)`.

## Lumière, effets, objets
- `glow(x, y, z, puissance, "#couleur")` : lampe colorée, une par plan. `torche("heros")` : lampe torche (heros, rival, maman, facteur, maitresse).
- `door(0 à 1.7)` ouvre la porte rouge de la chambre. `portes(0 à 1)` ouvre toutes celles du couloir. `aiguille(angle)` tourne l'horloge géante.
- `clock("23:59", x, y, z)` réveil. `sheet("lune", x, y, z, rotation, taille)` dessin posé au sol. `tenir("lune")` dessin tenu par le héros. `feu(x, y, z, t)` étincelles.
- `beast("chien" | "chat" | "pigeon", x, z, angle, t)` animaux.
- Dessins : famille, lune, elephant, nuage, avion, reste, plus `DESSINS.nom` dans `episode.js`. Ajouter `L` au nom écrit la première lettre par-dessus (`luneL` → L).
- Objets `P.nom.visible = true` : fente (lumière sous la porte), ombreP (ombre de pieds sous la porte), main (main sous la porte), ours, toise, assiette4, assiette5, assiette6, gateau, bougies, parts, skate, skateK (cassé), torcheS, barrettes, feutreV, plaque, plaqueM, pluie (pluie de clés), echasses, manteau, rideau, fleches, tas.
- Objets déjà dans les mains ou sur la tête : scie (agent), bague (maitresse), perruque et chapeau (maire), casque et skateH (rival), epee (ob3), poupee (ob2), feutre (soeur), trousseau (garcon), cadre (maman).
- Objet maison : `add("nom", groupe)` dans `episode.js`, puis `P.nom.visible = true` dans le plan.

## Temps et mouvement
`seg(t, début, durée)` va de 0 à 1 ; `eio` = départ et arrivée doux ; `eout` = arrivée douce ; `lerp(a, b, u)`. Exemple : `x = lerp(-4, 0, eio(seg(t, 0.2, 1.1)))`.

## Bruitages `fx=`
tick, boom, rewind, saw, clac, door, creak, slam, ding, bark, pop, whoosh, plate, rire, foule, paper, keys, heart, tap, souffle, slow, scratch, echo, choeur, off, bell, lettres, cri, memoire, crash, tonnerre, pluie, splash, bravo. Les pas sont ajoutés seuls avec `run` et `walk`. Un fichier `sfx/verre.mp3` devient `fx=verre`.

## Commandes (depuis le dossier du kit ; `python3` sur Mac)
```
python outils/verifier.py                                      contrôle de l'installation
python outils/texte.py                                         script + parties de voix + durée estimée
python outils/rendu.py "sheet=P1&a=0&b=72&col=9&w=236"         planche de contrôle des plans 0 à 71 -> test/P1.jpg
python outils/rendu.py "sheet=Z&ids=3,8,11&col=3&w=620&f=0.9"  plans précis, en grand, vers la fin du plan
python outils/voix.py                                          blancs coupés + calage exact de chaque plan
python outils/sons.py                                          bande-son sans musique
python outils/rendu.py tout                                    rendu complet, reprend où il s'est arrêté
python outils/rendu.py refaire 12,45                           efface les images de ces plans (relancer ensuite « tout »)
python outils/rendu.py vider                                   efface toutes les images (nouvel épisode)
python outils/montage.py nom-du-fichier                        sous-titres + vidéo finale + contrôles
python outils/rendu.py "affiche=scene;scene:heros;scene:conc&n=20"   images des miniatures
python outils/miniature.py                                     miniatures + planche en petit format
```
Les lignes `AVIS` du rendu signalent un sujet caché ou une caméra gênée : regarder ces plans en premier.
**Nouvel épisode** : travailler sur une copie du kit, ou vider `frames/`, `vo/`, `build/`, `test/` (en gardant les fichiers finis de `renders/`).
Si la voix change, supprimer `vo/words.json` ou lancer `python outils/voix.py re`.

## Miniatures
`affiches.js` contient trois scènes modèles : `porte` (monstre dans une porte lumineuse), `couloir` (deux enfants poursuivis), `oubliee` (famille joyeuse, enfant en larmes). `visage(perso, "peur-cri")` dessine un visage exagéré : `peur` ou `triste`, plus `-cri`, `-L` (larmes), `-G` / `-D` (regard). `efface: "nom"` dans une scène indique quel personnage retirer pour l'image `:sans`.
Découpes : `scene:heros` ou `scene:heros,soeur` (personnages), `scene:conc` (monstre), `scene:sans` (décor sans la victime). Dans `miniature.py`, `perso` s'écrit `heros-soeur`.

## Licences
Moteur three.js : licence MIT. Meubles 3D Kenney : CC0. Police Montserrat : licence OFL.
