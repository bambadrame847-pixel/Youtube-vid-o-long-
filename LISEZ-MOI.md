# Fabriquer la vidéo sur votre ordinateur
1. Installez **Node.js LTS** (nodejs.org) et **Google Chrome**.
2. Sur la page GitHub du projet, choisissez la branche `ccr-2fff82e6-7qdx29`, puis **Code → Download ZIP**. Décompressez le dossier. Gardez au moins 8 Go libres (20 conseillés) et branchez le chargeur.
3. **Windows** : double-cliquez sur `RENDRE-WINDOWS.bat`. **Mac** : clic droit sur `RENDRE-MAC.command`, puis Ouvrir. La première fois, il télécharge ses outils.
4. Un pourcentage et le temps restant s'affichent. Vous pouvez fermer et relancer plus tard : ce qui est déjà calculé est gardé.
5. À la fin, la vidéo est dans `livraison/01-steal-talent/`, à côté des miniatures et du fichier `titre-description-tags.txt`.

**Si le message « CARTE LENTE » apparaît**, Chrome n'utilise pas la carte graphique. Sous Windows : Paramètres → Affichage → Graphismes → Google Chrome → Hautes performances, puis relancez.
**Si l'ordinateur rame**, ouvrez un terminal dans le dossier et lancez `A_LA_FOIS=1 node rendre.mjs` (Mac), ou `set A_LA_FOIS=1` puis `node rendre.mjs` (Windows).
