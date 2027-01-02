#!/bin/sh
# Entrainement hamza3_reel = ref_doux + crops REELS de hamzas EGY (CC BY 4.0, pod B).
# 105 classes (pas de nouvelles classes) : alif_hamza +602, alif_hamza_below +139,
# yeh_hamza_middle +12, waw_hamza +10, yeh_hamza_end +1 (764 crops, prep/hamza-reel.npz).
# Log : hamza3_reel.log ; marqueur de fin de chaine : HAMZA3_FINI.
set -e
cd ~/work/ocr
/opt/python/bin/python3 -I hermes/entrainer3.py hermes/candidats/hamza3_reel corps '{"canaux":[16,32,64,96],"pool_apres":[2,3,4],"dense":[64]}' '{"aspect":0.25,"aspect_y":0.15,"elastic":0.03,"epaissir":0.15}' 50 prep/ahawp32.npz prep/hmbd32.npz prep/hijja32.npz prep/hamza-reel.npz > hermes/logs/hamza3_reel.log 2>&1
/opt/python/bin/python3 -I hermes/exporter2.py hermes/candidats/hamza3_reel.pt hermes/candidats/hamza3_reel.bin
echo HAMZA3_FINI