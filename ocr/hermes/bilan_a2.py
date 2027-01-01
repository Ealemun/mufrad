# bilan_a2.py — complément A : (1) causes des refus « prévus » (règles JS anciennes),
# (2) statistiques des images attachées du prep (pour comparer au rendu ocrAttaches du JS).
# Les stats retournées sont des agrégats (aucune image ne quitte le pod B).
import json, re, numpy as np

PREP = "/home/onyxia/work/ocr/prep"
JEUX = ["ahawp32", "hmbd32", "hijja32"]
FUSION = {"noon_begin": "beh_begin", "yaa_begin": "beh_begin",
          "noon_middle": "beh_middle", "yaa_middle": "beh_middle",
          "qaf_begin": "feh_begin", "qaf_middle": "feh_middle"}
RENOMMER = {"hmbd32": {"tah_middle": "tah_end"}}
EXCLURE = {"hmbd32": {"lam_alif", "lam_alif_end", "lam_alif_hamza", "lam_alif_hamza_end",
                      "lam_alif_madda", "lam_alif_madda_end"}}
SUFFIXE = re.compile(r"_(regular|begin|middle|end)$")
def decouper(nom):
    mt = SUFFIXE.search(nom)
    return (nom[:mt.start()], mt.group(1)) if mt else (nom, "regular")
HAMZA_BASES = {"hamza", "alif_hamza", "alif_hamza_below", "waw_hamza", "yeh_hamza"}

# mêmes règles que bilan_a.py (anciennes, avant correctif hamza)
def lettre_regle_ancienne(groupe, forme, haut, bas):
    reg = forme == "isolee" or forme == "fin"
    cle = ("beh_r" if reg else "beh_m") if groupe == "beh" else groupe
    T = {("alif", (0, 0)): "ا", ("beh_r", (0, 1)): "ب", ("beh_r", (2, 0)): "ت", ("beh_r", (3, 0)): "ث",
         ("beh_m", (0, 1)): "ب", ("beh_m", (2, 0)): "ت", ("beh_m", (3, 0)): "ث", ("beh_m", (1, 0)): "ن",
         ("beh_m", (0, 2)): "ي", ("noon", (1, 0)): "ن", ("yaa", (0, 2)): "ي",
         ("jeem", (0, 0)): "ح", ("jeem", (0, 1)): "ج", ("jeem", (1, 0)): "خ",
         ("dal", (0, 0)): "د", ("dal", (1, 0)): "ذ", ("raa", (0, 0)): "ر", ("raa", (1, 0)): "ز",
         ("seen", (0, 0)): "س", ("seen", (3, 0)): "ش", ("sad", (0, 0)): "ص", ("sad", (1, 0)): "ض",
         ("tah", (0, 0)): "ط", ("tah", (1, 0)): "ظ", ("ain", (0, 0)): "ع", ("ain", (1, 0)): "غ",
         ("feh", (1, 0)): "ف", ("feh", (2, 0)): "ق", ("heh", (0, 0)): "ه", ("kaf", (0, 0)): "ك",
         ("lam", (0, 0)): "ل", ("meem", (0, 0)): "م", ("waw", (0, 0)): "و"}
    return T.get((cle, (haut, bas)), "")
GROUPES = {"alif": "alif", "alif_hamza": "alif", "alif_hamza_below": "alif", "alif_maqsura": "alif_maqsura",
 "heh": "heh", "kaf": "kaf", "lam": "lam", "meem": "meem", "waw": "waw", "waw_hamza": "waw",
 "hamza": "hamza", "lam_alif": "lam_alif",
 "beh": "beh", "teh": "beh", "theh": "beh", "noon": "noon", "yaa": "yaa", "yeh_hamza": "yaa",
 "jeem": "jeem", "hah": "jeem", "khah": "jeem", "dal": "dal",
 "thal": "dal", "raa": "raa", "zain": "raa", "seen": "seen", "sheen": "seen", "sad": "sad",
 "dad": "sad", "tah": "tah", "zah": "tah", "ain": "ain", "ghain": "ain", "feh": "feh", "qaf": "feh"}
FORME_DE_POS = {"regular": "isolee", "begin": "debut", "middle": "milieu", "end": "fin"}

def points_de(petit):
    if petit is None or len(petit) == 0: return []
    premier = np.asarray(petit[0], dtype=float).ravel()
    if premier.size >= 2:
        return [np.asarray(x, dtype=float).ravel() for x in petit]
    a = np.asarray(petit, dtype=float).ravel()
    return [a[i:i + 2] for i in range(0, a.size - 1, 2)]

causes = {}
stats_pos = {}   # (jeu, position) -> [couverture, hauteur, largeur, centroide_x, centroide_y] par image
for jeu in JEUX:
    d = np.load(f"{PREP}/{jeu}.npz", allow_pickle=True)
    X = d["corps"].astype(np.float32) / 255.0
    noms = np.array([FUSION.get(str(c), str(c)) for c in d["classe"]])
    if jeu in RENOMMER:
        noms = np.array([RENOMMER[jeu].get(c, c) for c in noms])
    garde = np.array([c not in EXCLURE.get(jeu, set()) for c in noms])
    X, noms, petits = X[garde], noms[garde], d["petits"][garde]
    for i in range(len(noms)):
        base, pos = decouper(str(noms[i]))
        forme = FORME_DE_POS[pos]
        pts = points_de(petits[i])
        yy, _ = np.nonzero(X[i] > 0.12)
        if len(yy):
            milieu = (yy.min() + yy.max()) / 2.0
            haut = sum(1 for p in pts if p[1] * 32.0 < milieu)
        else:
            haut = 0
        bas = len(pts) - haut
        g = GROUPES.get(base, base)
        attendu = lettre_regle_ancienne(g, forme, haut, bas)
        if attendu == "":
            if base in HAMZA_BASES: cause = "hamza"
            elif base == "lam_alif": cause = "lam_alif"
            elif base == "alif_maqsura": cause = "alif_maqsura"
            elif g == "alif": cause = "alif_avec_points"
            else: cause = "autre_avec_points"
            causes[cause] = causes.get(cause, 0) + 1
        # stats d'image par groupe de position
        grp = "attachee" if pos in ("begin", "middle", "end") else "isolee"
        cle = (jeu, grp)
        if len(yy):
            xx, _ = np.nonzero(X[i] > 0.12)
            cov = float((X[i] > 0.12).mean())
            s = stats_pos.setdefault(cle, [0, 0.0, 0.0, 0.0, 0.0, 0.0])
            s[0] += 1
            s[1] += cov
            s[2] += (yy.max() - yy.min() + 1) / 32.0
            s[3] += (xx.max() - xx.min() + 1) / 32.0
            s[4] += xx.mean() / 32.0
            s[5] += yy.mean() / 32.0
    print(jeu, "fait", flush=True)

total = sum(causes.values())
print("\n=== Causes de refus « prévu » (règles anciennes, TOUTES images) ===")
for c, n in sorted(causes.items(), key=lambda kv: -kv[1]):
    print(f"{c}: {n} ({round(100.0 * n / total, 1)} % de {total})")
print("\n=== Stats images (couverture, hauteur, largeur, centroïde x/y — moyennes sur 32 px) ===")
for (jeu, grp), s in sorted(stats_pos.items()):
    n = s[0]
    print(f"{jeu} {grp}: n={n} couverture={round(s[1]/n, 4)} hauteur={round(s[2]/n, 2)}"
          f" largeur={round(s[3]/n, 2)} cx={round(s[4]/n, 2)} cy={round(s[5]/n, 2)}")
json.dump(dict(causes=causes, stats={f"{j}|{g}": [s[0]] + [round(v/s[0], 4) for v in s[1:]]
               for (j, g), s in stats_pos.items()}),
          open("/home/onyxia/work/ocr/hermes/candidats/bilan_a2.json", "w"), ensure_ascii=False, indent=1)
print("JSON saved")