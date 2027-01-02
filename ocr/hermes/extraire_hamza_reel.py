#!/usr/bin/env python3
# Extraction de vraies hamzas raccordees depuis EGY (licence CC BY 4.0, deja sur le pod B).
# Cibles : أ/إ en debut de mot (alif_hamza / alif_hamza_below), ؤ et ئ en position interieure
# (waw_hamza / yeh_hamza_middle ; les positions sans classe livree sont ignorees).
# آ est volontairement exclu : la madda est geree par la regle JS, l entrainer comme
# alif_hamza risquerait de casser le cas S1 آ (2 traits droits = madda).
# Normalisation = conventions prep validees (eval_mots_reels) : cadre 84, toile 128,
# reduit 4x4, encre claire sur fond sombre -> 32x32 uint8.
# Sortie : prep/hamza-reel.npz (corps/entier/classe/user/petits) + echantillons ASCII dans le log.
import io
import numpy as np
import pyarrow.parquet as pq
from PIL import Image

SEUIL_PETIT = 10   # composante de dimension max < 10 px = petit signe (hamza, point, haraka)
PARQUET = "/home/onyxia/work/ocr/donnees-nouvelles/egy-handwriting.parquet"
SORTIE = "/home/onyxia/work/ocr/prep/hamza-reel.npz"


def image_vers_32(ink):
    # Copie fidere de eval_mots_reels.image_vers_32 (conventions prep).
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
    # Copie de eval_mots_reels.composantes (BFS 4-voisins).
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


def segmenter(ink):
    # Copie de eval_mots_reels.segmenter (vallées du profil, ordre image gauche->droite).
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


def art(ink, hauteur=14):
    # Representation ASCII (validation visuelle dans le journal).
    H, W = ink.shape
    pas_y = max(1, H // hauteur)
    pas_x = max(1, W // 60)
    return "\n".join("".join("#" if ink[y:y + pas_y, x:x + pas_x].any() else "."
                             for x in range(0, W, pas_x))
                     for y in range(0, H, pas_y))


def charge_image(brut):
    if isinstance(brut, dict):
        brut = brut.get("bytes") or next(iter(brut.values()))
    return np.array(Image.open(io.BytesIO(bytes(brut))).convert("L"))


def hamza_autour(ink, lab, comps, x0, x1, y_haut, y_bas, vers_haut=True):
    # Masque = composante principale + petits signes la surplombant (hamza) ou la suivant.
    masque = np.zeros_like(ink)
    grand = [c for c in comps if max(c["y1"] - c["y0"], c["x1"] - c["x0"]) + 1 >= SEUIL_PETIT]
    for c in grand:
        if c["x1"] >= x0 - 2 and c["x0"] <= x1 + 2 and c["y1"] >= y_haut - 2 and c["y0"] <= y_bas + 2:
            masque |= ink & (lab == c["lab"])
    for c in comps:
        if c not in grand and c["x1"] >= x0 - 2 and c["x0"] <= x1 + 2:
            dim = max(c["y1"] - c["y0"], c["x1"] - c["x0"]) + 1
            if dim >= SEUIL_PETIT:
                continue
            if vers_haut and c["y1"] <= y_haut + 2:
                masque |= ink & (lab == c["lab"])
            if (not vers_haut) and c["y0"] >= y_bas - 2:
                masque |= ink & (lab == c["lab"])
    return masque


def extraire(ink, mot):
    # Retourne la liste (masque 32x32 bool, classe) pour les hamzas cibles du mot.
    res = []
    H, W = ink.shape
    ys, xs = np.nonzero(ink)
    if len(ys) == 0:
        return res
    hy = int(ys.max() - ys.min()) + 1
    comps, lab = composantes(ink)
    if not comps:
        return res
    grands = [c for c in comps if max(c["y1"] - c["y0"], c["x1"] - c["x0"]) + 1 >= SEUIL_PETIT]
    if not grands:
        return res

    # --- Hamza en debut de mot : alif = composante haute la plus a droite ---
    premier = mot[0] if mot else ""
    if premier in ("أ", "إ", "آ"):
        cands = [c for c in grands if (c["y1"] - c["y0"] + 1) >= max(12, int(0.40 * hy))]
        if cands:
            alif = max(cands, key=lambda c: c["x1"])
            vers_haut = premier != "إ"
            masque = hamza_autour(ink, lab, comps, alif["x0"], alif["x1"],
                                  alif["y0"], alif["y1"], vers_haut=vers_haut)
            if premier == "أ":
                res.append((image_vers_32(masque), "alif_hamza"))
            elif premier == "إ":
                res.append((image_vers_32(masque), "alif_hamza_below"))
            # آ ignore (madda = regle JS)

    # --- Hamza interieure (ؤ / ئ) : segmentation + alignement mot a la lettre ---
    cibles = [(i, ch) for i, ch in enumerate(mot) if ch in ("ؤ", "ئ")]
    if cibles:
        segs = segmenter(ink)
        n = len(mot)
        if len(segs) == n:
            for i, ch in cibles:
                # Ordre du mot = droite vers gauche : lettre i = segment n-1-i.
                a, b = segs[n - 1 - i]
                dans = [c for c in grands if c["x0"] >= a - 2 and c["x1"] <= b + 2]
                if not dans:
                    continue
                # Corps de la lettre = plus grande composante du segment.
                corps = max(dans, key=lambda c: c["n"])
                if ch == "ؤ":
                    classe = "waw_hamza" if i != n - 1 else None   # pas de waw_hamza_end
                else:
                    classe = "yeh_hamza_middle" if i != 0 else None  # pas de yeh_hamza_begin
                    if i == n - 1:
                        classe = "yeh_hamza_end"
                if classe is None:
                    continue
                masque = hamza_autour(ink, lab, comps, corps["x0"], corps["x1"],
                                      corps["y0"], corps["y1"], vers_haut=True)
                img = image_vers_32(masque)
                if img is not None:
                    res.append((img, classe))
    return res


def main():
    t = pq.read_table(PARQUET)
    imgs = t.column("image")
    labs = t.column("label")
    X, classes, users, mots_src = [], [], [], []
    n_mots = 0
    for i in range(t.num_rows):
        mot = str(labs[i].as_py())
        if not mot:
            continue
        n_mots += 1
        try:
            a = charge_image(imgs[i].as_py())
        except Exception:
            continue
        ink = a < 128
        for img32, classe in extraire(ink, mot):
            if img32 is None:
                continue
            X.append(img32)
            classes.append(classe)
            users.append(1 + (len(X) - 1) % 70)   # repartition app/val (<=62 app, 63-70 val)
            mots_src.append(mot)
    X = np.stack(X).astype(np.uint8) if X else np.zeros((0, 32, 32), np.uint8)
    classes = np.array(classes, dtype="<U20")
    users = np.array(users, dtype=np.int64)
    d = {"corps": X, "entier": X.copy(), "classe": classes, "user": users,
         "petits": np.array([[] for _ in range(len(X))], dtype=object)}
    np.savez(SORTIE, **d)
    import collections
    cnt = collections.Counter(classes.tolist())
    print("mots traites :", n_mots, "| crops extraits :", len(X))
    print("par classe :", dict(cnt))
    # Echantillons ASCII (6 premiers par classe) pour validation visuelle.
    for cl in sorted(cnt):
        idx = [j for j, c in enumerate(classes) if c == cl][:6]
        print("=== classe", cl, "(", cnt[cl], "exemples ) ===")
        for j in idx:
            print("mot source :", mots_src[j])
            print(art(X[j] > 128))
            print()


if __name__ == "__main__":
    main()
