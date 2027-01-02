#!/usr/bin/env python3
# Construit prep/cursif-reel.npz : crops de LETTRES dans du vrai cursif (EGY), alignees strictement
# (nb segments == nb lettres). Etiquetage : groupe (GRUPPO) + position (regle standard du cursif
# arabe) + FUSION corps. Rendu : image_vers_32 (comme hamza-reel.npz, qui a entraine sans souci).
import io, sys
import numpy as np, pyarrow.parquet as pq
from PIL import Image

sys.argv = [sys.argv[0], "0", "hamza3_reel.pt"]   # l'exec d'eval charge un modele (non utilise ici)
src = open("/home/onyxia/work/ocr/hermes/eval_mots_reels.py").read()
ns = {}
exec(src.replace('if __name__ == "__main__":', 'if False:'), ns)
segmenter = ns["segmenter"]; image_vers_32 = ns["image_vers_32"]; composantes = ns["composantes"]
GRUPPO = ns["GRUPPO"]; NON_JOIGNANT = ns["NON_JOIGNANT"]; attendu_groupes = ns["attendu_groupes"]
CLASSES = set(ns["CLASSES"])

FUSION = {"noon_begin": "beh_begin", "yaa_begin": "beh_begin",
          "noon_middle": "beh_middle", "yaa_middle": "beh_middle",
          "qaf_begin": "feh_begin", "qaf_middle": "feh_middle"}

def classe_positionnelle(mot, i):
    """Classe (groupe+position) de la lettre i (ordre logique, 0 = plus a droite) du mot `mot`."""
    n = len(mot)
    g = GRUPPO.get(mot[i])
    if g is None:
        return None
    def joint(c):
        return c not in NON_JOIGNANT
    if n == 1:
        suffixe = "regular"
    else:
        avant = (i < n - 1) and joint(mot[i])        # se joint a la lettre suivante (a gauche)
        arriere = (i > 0) and joint(mot[i - 1])       # la precedente (a droite) se joint a elle
        if avant and not arriere:
            suffixe = "begin"
        elif avant and arriere:
            suffixe = "middle"
        elif not avant and arriere:
            suffixe = "end"
        else:
            suffixe = "regular"
    cl = g + "_" + suffixe
    cl = FUSION.get(cl, cl)                            # fusion corps (points retires)
    if cl not in CLASSES:                              # repli si la classe positionnelle n'existe pas
        for alt in (g + "_end", g + "_regular"):
            if alt in CLASSES:
                cl = FUSION.get(alt, alt)
                break
        else:
            return None
    return cl

f = pq.ParquetFile("/home/onyxia/work/ocr/donnees-nouvelles/egy-handwriting.parquet")
rows = f.read().to_pylist()

corps_l, entier_l, classe_l, user_l, petits_l = [], [], [], [], []
mots_ok = 0; crops = 0; sans_classe = 0
import collections
par_groupe = collections.Counter()
apercu = []

for idx, row in enumerate(rows):
    label = "".join(c for c in row["label"] if c in GRUPPO)
    attendu = attendu_groupes(label)
    if not attendu:
        continue
    brut = row["image"]; raw = brut["bytes"] if isinstance(brut, dict) else brut
    a = np.array(Image.open(io.BytesIO(bytes(raw))).convert("L"))
    ink = a < 128
    if ink.sum() < 20:
        continue
    ys, xs = np.nonzero(ink)
    hauteur_mot = float(ys.max() - ys.min() + 1)
    seuil_petit = 0.25 * hauteur_mot
    segs = segmenter(ink)
    if len(segs) != len(attendu):        # alignement strict uniquement
        continue
    mots_ok += 1
    n = len(attendu)
    for i in range(n):                    # i = ordre logique (0 = droite) ; segment = segs[n-1-i]
        cl = classe_positionnelle(label, i)
        if cl is None:
            sans_classe += 1
            continue
        x0, x1 = segs[n - 1 - i]          # segment image (tri x) correspondant a la lettre i
        sub = ink[:, x0:x1]
        comps, lab = composantes(sub)
        masque = np.zeros_like(sub); grand = False
        for c in comps:
            dim = max(c["y1"] - c["y0"], c["x1"] - c["x0"]) + 1
            if dim >= seuil_petit:
                grand = True; masque[sub & (lab == c["lab"])] = True
        if not grand:
            masque = sub
        r = image_vers_32(masque)
        if r is None:
            sans_classe += 1
            continue
        corps_l.append(r)
        entier_l.append(r)
        classe_l.append(cl)
        # Un « pseudo-scripteur » par mot (idx du parquet) : le decoupage app/val/test d'entrainer3
        # se fait par scripteur ; avec un seul user, app/val etaient vides -> labels en float64.
        # Ici chaque mot est son propre user, donc val/test rezervent des mots entiers (pas de fuite).
        user_l.append(idx)
        petits_l.append(np.zeros_like(r))
        par_groupe[cl.split("_")[0]] += 1
        crops += 1
        if len(apercu) < 6:
            apercu.append((label, i, cl, r))

X = np.stack(corps_l).astype(np.uint8)
E = np.stack(entier_l).astype(np.uint8)
cl = np.array(classe_l)
us = np.array(user_l)
pt = np.stack(petits_l).astype(np.uint8)
np.savez_compressed("/home/onyxia/work/ocr/prep/cursif-reel.npz",
                    corps=X, entier=E, classe=cl, user=us, petits=pt)
print(f"cursif-reel.npz : {len(X)} crops ({X.shape[1]}x{X.shape[2]}), {mots_ok} mots alignes, {sans_classe} sans classe")
print("repartition par groupe :", par_groupe.most_common(30))
print()
print("=== APERCU (label, index, classe) ===")
for label, i, c, r in apercu:
    print(f"--- {label} lettre {i} -> {c}")
    for row in r[::3]:
        print("   " + "".join("#" if v > 110 else ("+" if v > 50 else ".") for v in row[::3]))
