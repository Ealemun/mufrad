# Evaluation du moteur sur 11216 mots manuscrits REELS (Egyptian-Handwriting, CC BY 4.0).
# Pipeline : binarisation -> segmentation par vallées du profil -> corps/petits ->
# rendu 128 -> 32 (conventions prep : encre claire sur fond sombre, cadre 84, /4) ->
# CNN ref_doux_3jeux -> classe -> lettre (préfixe de classe, comme le metric "lettre").
# Les donnees restent sur le pod B.
import io, sys, time
import numpy as np
import torch, torch.nn as nn
import pyarrow.parquet as pq
from PIL import Image

DEV = "cuda" if torch.cuda.is_available() else "cpu"
# Modele evalue : argv[2] (nom dans candidats/), defaut ref_doux_3jeux.pt.
_MODELE = sys.argv[2] if len(sys.argv) > 2 else "ref_doux_3jeux.pt"
D = torch.load("/home/onyxia/work/ocr/hermes/candidats/" + _MODELE, map_location="cpu", weights_only=False)
CLASSES = D["classes"]
ARCH = D["arch"]

class Reseau(nn.Module):
    # Reproduction exacte de entrainer3.py (imbrication Sequential pour les cles etat identiques).
    def __init__(self, n):
        super().__init__()
        canaux = ARCH["canaux"]
        pool_apres = set(ARCH.get("pool_apres", []))
        caches = ARCH.get("dense", [])
        def bloc(a, b):
            return nn.Sequential(nn.Conv2d(a, b, 3, padding=1, bias=False), nn.BatchNorm2d(b), nn.ReLU())
        blocs = []
        c_in = 1
        dim = 32
        for i, c_out in enumerate(canaux):
            blocs.append(bloc(c_in, c_out))
            if (i + 1) in pool_apres:
                blocs.append(nn.MaxPool2d(2))
                dim //= 2
            c_in = c_out
        self.c = nn.Sequential(*blocs)
        fd = [nn.Flatten(), nn.Dropout(0.3)]
        entree = c_in * dim * dim
        for j, h in enumerate(caches):
            fd += [nn.Linear(entree, h), nn.ReLU(), nn.Dropout(0.2 if j == 0 else 0.1)]
            entree = h
        fd += [nn.Linear(entree, n)]
        self.f = nn.Sequential(*fd)
    def forward(self, x):
        return self.f(self.c(x))

M = Reseau(len(CLASSES))
M.load_state_dict(D["etat"])   # strict=True : verifie la concordance des cles
M.to(DEV)
M.eval()

def image_vers_32(ink):
    # ink bool HxW -> 32x32 uint8 (encre claire sur fond sombre), cadre 84 (ajust allowed), /4.
    ys, xs = np.nonzero(ink)
    if len(ys) == 0:
        return None
    y0, y1, x0, x1 = int(ys.min()), int(ys.max()), int(xs.min()), int(xs.max())
    crop = Image.fromarray((ink[y0:y1 + 1, x0:x1 + 1] * 255).astype(np.uint8))
    l, h = crop.size
    e = 84.0 / max(l, h)
    nw, nh = max(1, round(l * e)), max(1, round(h * e))
    crop = crop.resize((nw, nh), Image.BILINEAR)
    canvas = np.zeros((128, 128), dtype=np.uint8)
    oy, ox = (128 - nh) // 2, (128 - nw) // 2
    canvas[oy:oy + nh, ox:ox + nw] = np.array(crop)
    return canvas.reshape(32, 4, 32, 4).mean(axis=(1, 3)).astype(np.uint8)

def composantes(ink):
    # Composantes 4-voisins (BFS iteratif). Retourne la liste des dicts.
    H, W = ink.shape
    lab = np.zeros((H, W), dtype=np.int32)
    comps = []
    cur = 0
    for y0 in range(H):
        for x0 in range(W):
            if ink[y0, x0] and lab[y0, x0] == 0:
                cur += 1
                lab[y0, x0] = cur
                pile = [(y0, x0)]
                pts = []
                while pile:
                    cy, cx = pile.pop()
                    pts.append((cy, cx))
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < H and 0 <= nx < W and ink[ny, nx] and lab[ny, nx] == 0:
                            lab[ny, nx] = cur
                            pile.append((ny, nx))
                ys = [p[0] for p in pts]
                xs = [p[1] for p in pts]
                comps.append({"n": len(pts), "y0": min(ys), "y1": max(ys),
                              "x0": min(xs), "x1": max(xs), "lab": cur})
    return comps, lab

def corps_du_segment(ink, seg_lab, comps, seuil_petit):
    # corps = composantes assez grandes pour etre un corps de lettre ; petits = points/diacritiques.
    masque = np.zeros_like(ink)
    grand = False
    for c in comps:
        if c["lab"] not in seg_lab:
            continue
        dim = max(c["y1"] - c["y0"], c["x1"] - c["x0"]) + 1
        if dim >= seuil_petit:
            grand = True
            masque[(ink) & (seg_lab == c["lab"])] = True
    if not grand:
        return ink.copy(), False   # segment entier = probablement un petit signe (hamza...)
    return masque, True

# Lettre arabe -> groupe de classes (prefixe avant "_", comme le metric "lettre").
# Les formes de hamza tombent sur leur famille : alif_hamza -> alif, waw_hamza -> waw,
# yeh_hamza_* -> yeh, alif_maqsura -> alif, lam_alif -> lam.
GRUPPO = {
    "ا": "alif", "أ": "alif", "إ": "alif", "آ": "alif", "ٱ": "alif", "ى": "alif",
    "ء": "hamza",
    "ب": "beh", "پ": "beh", "ت": "teh", "ث": "theh",
    "ج": "jeem", "چ": "jeem", "ح": "hah", "خ": "khah",
    "د": "dal", "ذ": "thal", "ر": "raa", "ز": "zain", "ژ": "zain",
    "س": "seen", "ش": "sheen", "ص": "sad", "ض": "dad", "ط": "tah", "ظ": "zah",
    "ع": "ain", "غ": "ghain", "ف": "feh", "ق": "qaf", "ك": "kaf", "ک": "kaf", "گ": "kaf",
    "ل": "lam", "م": "meem", "ن": "noon", "ه": "heh", "ة": "heh",
    "و": "waw", "ؤ": "waw", "ي": "yaa", "ی": "yaa", "ئ": "yeh",
}

# Lettres qui ne joignent jamais a la lettre suivante (formes end/regular uniquement).
NON_JOIGNANT = set("ادذرزوأةإآءىة")

def attendu_groupes(mot):
    # Groupe attendu par lettre, EN COMPTE LA POSITION : dans la variante corps,
    # le corps de ن/ي en début/milieu de mot est fondu dans beh et celui de ق dans feh
    # (carte FUSION de entrainer3.py) ; en fin de mot ils restent distingues.
    n = len(mot)
    out = []
    for i, c in enumerate(mot):
        g = GRUPPO[c]
        if c in "نيق" and i < n - 1 and mot[i + 1] not in NON_JOIGNANT:
            g = "beh" if c in "ني" else "feh"
        out.append(g)
    return out

def segmenter(ink):
    # Vallées du profil vertical d encre : on ne coupe QUE dans les creux presques nuls
    # (veritables espaces <= 0.10 du max, sur au moins 2 colonnes consecutives), car
    # l encre cursive ondoyee cree des creux peu profonds qui decoupaient les lettres.
    H, W = ink.shape
    prof = ink.sum(axis=0).astype(float)
    prof = np.convolve(prof, np.ones(3) / 3.0, mode="same")
    mx = prof.max()
    if mx <= 0:
        return []
    seuil = 0.10 * mx
    cuts = []
    x = 1
    while x < W - 1:
        if prof[x] <= seuil and prof[x + 1] <= seuil:
            a = x
            while x < W - 1 and prof[x] <= seuil:
                x += 1
            b = x - 1
            if b - a + 1 >= 2:
                cuts.append((a + b) // 2)
        else:
            x += 1
    fusion = []
    for c in cuts:
        if fusion and c - fusion[-1] < 5:
            if prof[c] < prof[fusion[-1]]:
                fusion[-1] = c
        else:
            fusion.append(c)
    segs = []
    for a, b in zip([0] + fusion, fusion + [W]):
        if b - a < 5:
            continue
        if ink[:, a:b].sum() == 0:
            continue
        segs.append((a, b))
    return segs

def art(ink, hauteur=16):
    # Representation ASCII d un mot (pour montrer des exemples concrets dans les journaux).
    H, W = ink.shape
    pas_y = max(1, H // hauteur)
    pas_x = max(1, W // 72)
    lignes = []
    for y in range(0, H, pas_y):
        ligne = "".join("#" if ink[y:y + pas_y, x:x + pas_x].any() else "." for x in range(0, W, pas_x))
        lignes.append(ligne)
    return "\n".join(lignes)

def evaluer(n_max, graine=0):
    f = pq.ParquetFile("/home/onyxia/work/ocr/donnees-nouvelles/egy-handwriting.parquet")
    lignes = f.read().to_pylist()
    if n_max > 0:
        rng = np.random.default_rng(graine)
        idx = rng.permutation(len(lignes))[:n_max]
        lignes = [lignes[i] for i in sorted(idx)]
    stats = {"mots": 0, "skip_label": 0, "mots_parsfaits": 0, "longueur_ok": 0,
             "lettres_ok": 0, "lettres_total": 0, "segments_ok": 0, "sans_segment": 0,
             "segments_refuses": 0}
    confusions = {}
    exemples = []
    for row in lignes:
        label = "".join(c for c in row["label"] if c in GRUPPO)
        # ATTENTION ORIENTATION : l'ordre du mot est logique (index 0 = lettre la plus A DROITE,
        # 1re ecrite) ; les segments du segmenteur sont tries par x (la plus A GAUCHE d'abord).
        # On inverse l'attendu pour comparer dans le meme ordre image (pred[i] <-> attendu[i]).
        # Sans cet inversse, on comparait la segmente gauche a la lettre droite -> presque tout faux.
        attendu = attendu_groupes(label)[::-1]
        if not attendu:
            stats["skip_label"] += 1
            continue
        img = row["image"]
        brut = img["bytes"] if isinstance(img, dict) else img
        im = Image.open(io.BytesIO(brut)).convert("L")
        a = np.array(im)
        ink = a < 128
        if ink.sum() < 20:
            stats["sans_segment"] += 1
            continue
        ys, xs = np.nonzero(ink)
        hauteur_mot = float(ys.max() - ys.min() + 1)
        seuil_petit = 0.25 * hauteur_mot
        segs = segmenter(ink)
        images, classes = [], []
        for (x0, x1) in segs:
            sub = ink[:, x0:x1]
            ys2, xs2 = np.nonzero(sub)
            h_seg = float(ys2.max() - ys2.min() + 1) if len(ys2) else 0.0
            l_seg = float(x1 - x0)
            # Garde géométrique du moteur réel (ocr-mots.js, peutEtreUneLettre) :
            # un segment plus large que 1.7x sa hauteur ne peut pas etre une lettre ;
            # on refuse plutot que de produire une lecture fausse.
            if l_seg > 1.7 * max(h_seg, 1e-9):
                stats["segments_refuses"] = stats.get("segments_refuses", 0) + 1
                continue
            comps, sub_lab = composantes(sub)
            masque = np.zeros_like(sub)
            grand = False
            for c in comps:
                dim = max(c["y1"] - c["y0"], c["x1"] - c["x0"]) + 1
                if dim >= seuil_petit:
                    grand = True
                    masque[sub & (sub_lab == c["lab"])] = True
            if not grand:
                masque = sub
            r = image_vers_32(masque)
            if r is None:
                continue
            images.append(r)
        if not images:
            stats["sans_segment"] += 1
            pred_groups = []
        else:
            X = torch.tensor(np.stack(images)).unsqueeze(1).float().to(DEV) / 255.0
            with torch.no_grad():
                p = M(X).argmax(1).cpu().numpy()
            pred_groups = [CLASSES[i].split("_")[0] for i in p]
        stats["mots"] += 1
        n_ok = sum(1 for g, e in zip(pred_groups, attendu) if g == e)
        stats["lettres_ok"] += n_ok
        stats["lettres_total"] += len(attendu)
        if len(pred_groups) == len(attendu):
            stats["longueur_ok"] += 1
            if pred_groups == attendu:
                stats["mots_parsfaits"] += 1
        if len(pred_groups) == len(attendu):
            stats["segments_ok"] += 1
        for g, e in zip(pred_groups, attendu):
            if g != e:
                cle = e + " lu " + g
                confusions[cle] = confusions.get(cle, 0) + 1
        if len(exemples) < 4:
            exemples.append((row["label"], art(ink), attendu, pred_groups))
    return stats, confusions, exemples

def lab_of(comps, c):
    return c["lab"]

if __name__ == "__main__":
    import json
    t0 = time.time()
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
    stats, conf, ex = evaluer(n)
    print("=== STATS (" + str(n) + " mots demandes, " + str(round(time.time() - t0, 1)) + " s) ===")
    for k, v in stats.items():
        print(" ", k, ":", v)
    if stats["lettres_total"]:
        print("  precision lettre (position) :", round(stats["lettres_ok"] / max(1, stats["lettres_total"]), 4))
        print("  mots parfaits :", round(stats["mots_parsfaits"] / max(1, stats["mots"]), 4))
    print("=== TOP 15 CONFUSIONS (attendu lu obtenu) ===")
    for k, v in sorted(conf.items(), key=lambda kv: -kv[1])[:15]:
        print("  ", v, "x", k)
    print("=== EXEMPLES CONCRETS ===")
    for label, a, attendu, preds in ex:
        print("--- label :", label)
        print(a)
        print("    attendu :", attendu)
        print("    obtenu  :", preds)
    with open("/home/onyxia/work/ocr/hermes/logs/eval_mots_reels.json", "w") as fh:
        json.dump({"stats": stats, "confusions": conf}, fh, ensure_ascii=False, indent=1)
    print("RESULTATS ECrits dans hermes/logs/eval_mots_reels.json")
