#!/bin/sh
# Entrainement hamza4_cursif = hamza3 + crops de LETTRES dans du vrai cursif EGY (11371 crops,
# 2142 mots alignes). Objectif : ameliorer la LECTURE DE MOTS (le goulot est la segmentation du
# cursif ; ce dataset donne au modele de vrais corps de lettres cursifs). 105 classes (inchangees).
# Log : hamza4_cursif.log ; marqueur de fin de chaine : HAMZA4_FINI.
set -e
cd ~/work/ocr
/opt/python/bin/python3 -I hermes/entrainer3.py hermes/candidats/hamza4_cursif corps '{"canaux":[16,32,64,96],"pool_apres":[2,3,4],"dense":[64]}' '{"aspect":0.25,"aspect_y":0.15,"elastic":0.03,"epaissir":0.15}' 50 prep/ahawp32.npz prep/hmbd32.npz prep/hijja32.npz prep/hamza-reel.npz prep/cursif-reel.npz > hermes/logs/hamza4_cursif.log 2>&1
/opt/python/bin/python3 -I hermes/exporter2.py hermes/candidats/hamza4_cursif.pt hermes/candidats/hamza4_cursif.bin
echo HAMZA4_FINI
