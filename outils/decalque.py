# Décalque une lettre du livre (al-Qāʿida an-Nūrāniyya) pour en faire un glyphe de nos polices (outils/police_lettres.py).
# Le livre écrit chaque lettre d'un mot dans sa couleur : on garde les points de la page de la couleur de la lettre, on suit
# le bord de cette tache, on le lisse en gardant les pointes (bout de la queue, coins du trou), et on l'écrit en courbes.
# L'échelle se prend de deux façons :
# - une lettre attachée à celle d'avant (le mim de يم) : le trait de liaison du livre prend l'épaisseur de celui de la police
#   (275 unités), son bas tombe sur la ligne (y = 0), et la chasse s'arrête à ce raccord, où la lettre d'avant vient s'accrocher ;
# - une lettre seule (les لا) : l'alif seul de la même page prend la hauteur de celui de la police, et son bas donne la ligne.
#   Les traits du livre sont plus fins que ceux de la police : à la même hauteur, la lettre décalquée paraît plus légère.
# Pour لا, le lam et l'alif ont chacun leur couleur : le glyphe garde les deux, et « alif » garde l'alif seul, que les pages
# posent par-dessus dans sa couleur.
# Le résultat va dans outils/decalques/<nom>.json : la fabrication des polices le lit sans avoir besoin du livre.
# Usage : python outils/decalque.py livre.pdf
#   (demande PyMuPDF, numpy, scipy, fontTools : pip install pymupdf numpy scipy fonttools)
import json
import sys
from pathlib import Path

import fitz
import numpy as np
from scipy import ndimage
from fontTools.cu2qu import curve_to_quadratic

racine = Path(__file__).resolve().parent.parent
sortie = racine / "outils" / "decalques"
DPI = 600
TRAIT = 275        # épaisseur du trait de liaison dans la police
MARGE = 40         # approche gauche du glyphe
# Le scan a fait trembler les bords, que le dessin du livre a nets : on lisse sur LISSAGE pas du bord (un pas = un demi-point
# à 600 ppp), et on ne garde que les points qui s'écartent de plus de ECART points du livre du bord lissé
LISSAGE = 20
ECART = 1.5

ALIF = 1418        # hauteur de l'alif seul (uni0627) dans la police
BAS_ALIF = -8      # et son bas


def case(x0, y0, x1, y1):
    # Une case du tableau, sans ses traits
    return (x0 + 15, y0 + 15, x1 - 15, y1 - 15)


# Les lettres à décalquer : page du livre (= page du PDF), case (x0, y0, x1, y1 en points à 600 ppp) et couleur ; pour une
# lettre seule, « alif » : la case de l'alif seul qui donne l'échelle et la ligne (sur la même rangée du tableau, ou une
# rangée de même hauteur)
LETTRES = {
    # Mim de fin posé sur la ligne, à la longue queue en biais (يم, page 7)
    "mim_ligne": {"page": 7, "case": (2340, 4350, 2940, 4860), "couleur": "rouge"},
    # Les cinq لا de la page 7, lam rouge et alif noir, chacun de son dessin
    "la_1": {"page": 7, "case": case(2938, 1064, 3568, 1610), "couleur": "rouge", "deux": "noir", "alif": case(3568, 1064, 4193, 1610)},
    "la_2": {"page": 7, "case": case(2310, 1064, 2938, 1610), "couleur": "rouge", "deux": "noir", "alif": case(3568, 1064, 4193, 1610)},
    "la_3": {"page": 7, "case": case(1051, 1064, 1679, 1610), "couleur": "rouge", "deux": "noir", "alif": case(3568, 1064, 4193, 1610)},
    "la_4": {"page": 7, "case": case(3568, 1610, 4193, 2156), "couleur": "rouge", "deux": "noir", "alif": case(3568, 1064, 4193, 1610)},
    "la_5": {"page": 7, "case": case(2310, 1610, 2938, 2156), "couleur": "rouge", "deux": "noir", "alif": case(3568, 1064, 4193, 1610)},
}


def teinte(img, couleur):
    # Part de la couleur de la lettre dans chaque point, de 0 à 1 : les bords adoucis du livre donnent des valeurs entre deux
    r, g, b = (img[..., i].astype(float) for i in range(3))
    if couleur == "rouge":
        s = r - (g + b) / 2
    elif couleur == "bleu":
        s = b - r
    elif couleur == "vert":
        s = g - (r + b) / 2
    else:   # noir
        s = 255 - np.maximum(np.maximum(r, g), b) - 60
    return np.clip((s - 50) / 80, 0, 1)


def liaison(masque, encre):
    # Raccord avec la lettre d'avant, à droite : l'encre d'une autre couleur qui touche la lettre. Renvoie la colonne où
    # elles se touchent, le haut et le bas du trait de liaison de la lettre d'avant, mesurés un peu plus à droite
    contact = encre & ndimage.binary_dilation(masque, iterations=3)
    ys, xs = np.nonzero(contact)
    x = int(np.median(xs))
    col = encre[:, x + 12]
    y0 = int(np.median(ys))
    haut = bas = y0
    while col[haut - 1]:
        haut -= 1
    while col[bas + 1]:
        bas += 1
    return x, haut, bas


def bords(m):
    # Bords de la tache, en suivant les côtés des points (la tache à gauche du sens de marche) : un contour par bord fermé
    h, w = m.shape
    p = np.pad(m, 1)
    suivant = {}
    for y, x in zip(*np.nonzero(p[1:-1, 1:-1] != p[:-2, 1:-1])):   # côtés horizontaux, haut du point (y, x)
        dedans = p[y + 1, x + 1]
        a, b = ((x + 1, y), (x, y)) if dedans else ((x, y), (x + 1, y))
        suivant.setdefault(a, []).append(b)
    for y, x in zip(*np.nonzero(p[1:-1, 1:-1] != p[1:-1, :-2])):   # côtés verticaux, gauche du point (y, x)
        dedans = p[y + 1, x + 1]
        a, b = ((x, y), (x, y + 1)) if dedans else ((x, y + 1), (x, y))
        suivant.setdefault(a, []).append(b)
    contours = []
    while suivant:
        depart = next(iter(suivant))
        c, q = [], depart
        while True:
            c.append(q)
            n = suivant[q].pop()
            if not suivant[q]:
                del suivant[q]
            q = n
            if q == depart:
                break
        contours.append(np.array(c, float))
    return contours


def pointes(c, w=8, seuil=75):
    # Points où le bord tourne d'un coup (plus de « seuil » degrés sur w pas de chaque côté) : on ne les arrondit pas
    av, ap = c - np.roll(c, w, 0), np.roll(c, -w, 0) - c
    a = np.degrees(np.abs(np.arctan2(av[:, 0] * ap[:, 1] - av[:, 1] * ap[:, 0], (av * ap).sum(1))))
    res = []
    for i in np.argsort(-a):
        if a[i] < seuil:
            break
        if all(min(abs(i - j), len(c) - abs(i - j)) > 2 * w for j in res):
            res.append(i)
    return sorted(res)


def lisser(c, coins, sigma):
    # Lisse le bord en escalier ; chaque morceau entre deux pointes est lissé seul, ses bouts restent en place
    if not coins:
        return [ndimage.gaussian_filter1d(c, sigma, axis=0, mode="wrap")], False
    morceaux = []
    for k, i in enumerate(coins):
        j = coins[(k + 1) % len(coins)]
        m = np.concatenate([c[i:], c[:j + 1]]) if j <= i else c[i:j + 1]
        l = ndimage.gaussian_filter1d(m, sigma, axis=0, mode="nearest")
        poids = np.minimum(1, np.minimum(np.arange(len(m)), np.arange(len(m))[::-1]) / (2 * sigma))[:, None]
        morceaux.append(m * (1 - poids) + l * poids)
    return morceaux, True


def simplifier(p, tol):
    # Douglas-Peucker : garde les points qui s'écartent de plus de « tol » de la corde
    if len(p) < 3:
        return p
    a, b = p[0], p[-1]
    d = b - a
    n = np.hypot(*d)
    if n < 1e-6:   # un bord qui revient à son départ : coupé en deux au point le plus loin
        i = int(np.argmax(np.hypot(*(p - a).T)))
        return np.concatenate([simplifier(p[:i + 1], tol)[:-1], simplifier(p[i:], tol)])
    e = np.abs(d[0] * (p[:, 1] - a[1]) - d[1] * (p[:, 0] - a[0])) / n
    i = int(e.argmax())
    if e[i] <= tol:
        return np.array([a, b])
    return np.concatenate([simplifier(p[:i + 1], tol)[:-1], simplifier(p[i:], tol)])


def courbes(pts, ferme):
    # Courbes passant par les points (Catmull-Rom), écrites en courbes du second degré comme dans la police
    n = len(pts)
    res = []
    for i in range(n if ferme else n - 1):
        p0 = pts[(i - 1) % n] if ferme or i > 0 else pts[0]
        p1, p2 = pts[i], pts[(i + 1) % n]
        p3 = pts[(i + 2) % n] if ferme or i + 2 < n else pts[-1]
        res.append(curve_to_quadratic([tuple(p1), tuple(p1 + (p2 - p0) / 6), tuple(p2 - (p3 - p1) / 6), tuple(p2)], 1.5))
    return res


def rendre(pdf, page, case):
    doc = fitz.open(pdf)
    pix = doc[page].get_pixmap(dpi=DPI, clip=fitz.Rect(*case) * (72 / DPI))
    return np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n)[..., :3]


def tache(t, part=0.02):
    # Les points de la couleur, sans les poussières : les taches d'au moins « part » de la plus grande
    m = ndimage.binary_opening(t > 0.5, iterations=1)
    lab, n = ndimage.label(m)
    tailles = np.bincount(lab.ravel())[1:]
    return np.isin(lab, np.nonzero(tailles >= part * tailles.max())[0] + 1)


def tracer(m, vers_police):
    # Les bords de la tache, lissés et simplifiés, en unités de police
    f = ndimage.gaussian_filter(m.astype(float), 1.0)   # bords plus fins : la teinte lissée, agrandie deux fois,
    f = ndimage.zoom(f, 2, order=1) > 0.5               # puis coupée à mi-hauteur
    res = []
    for c in bords(f):
        c = c / 2
        if len(c) < 40:
            continue
        coins = pointes(c * 2)
        morceaux, ouvert = lisser(c, coins, LISSAGE)
        if not ouvert:   # un bord sans pointe : fermé sur son premier point
            morceaux = [np.concatenate([morceaux[0], morceaux[0][:1]])]
        pts = np.concatenate([simplifier(mo, ECART)[:-1] for mo in morceaux])
        res.append(vers_police(pts))
    return res


def aire(u):
    return 0.5 * np.sum(u[:, 0] * np.roll(u[:, 1], -1) - np.roll(u[:, 0], -1) * u[:, 1])


def ecrire(contours):
    # Les bords suivis tournent tous dans un sens, les trous dans l'autre ; la police veut les tours extérieurs dans le sens
    # des aiguilles d'une montre : on retourne tout si le plus grand tour (forcément extérieur) va dans l'autre sens
    sens = aire(max(contours, key=lambda u: abs(aire(u)))) > 0
    res = []
    for u in contours:
        segs = courbes(u[::-1] if sens else u, True)
        c = []
        for s in segs:
            c.append([round(s[0][0]), round(s[0][1]), 1])
            c += [[round(p[0]), round(p[1]), 0] for p in s[1:-1]]
        res.append(c)
    return res


def decalquer(pdf, nom, page, case, couleur, deux=None, alif=None):
    img = rendre(pdf, page, case)
    t = teinte(img, couleur)
    if deux:
        t = np.maximum(t, teinte(img, deux))
    m = tache(t, 0.02 if deux else 1)   # une lettre seule d'une couleur : sa plus grande tache
    if alif:
        a = tache(teinte(rendre(pdf, page, alif), "noir"), 1)
        ys = np.nonzero(a.any(1))[0]
        k = ALIF / (ys[-1] - ys[0] + 1)          # unités de police par point du livre
        bas = ys[-1] + 1 + BAS_ALIF / k          # la ligne, à la même hauteur de case
        x = np.nonzero(m.any(0))[0][-1] + 1      # le bord droit de la lettre
    else:
        autre = (np.max(img, axis=2) < 150) | (np.ptp(img.astype(int), axis=2) > 80)   # encre d'une autre couleur
        autre &= t < 0.2
        x, haut, bas = liaison(m, autre)
        k = TRAIT / (bas - haut + 1)
        bas += 1
    # En unités de police : y vers le haut, la ligne à y = 0, le bord droit (ou le raccord) à x = 0
    vers = lambda pts: np.column_stack([(pts[:, 0] - x) * k, (bas - pts[:, 1]) * k])
    glyphe = tracer(m, vers)
    xmin = min(u[:, 0].min() for u in glyphe)
    decale = lambda us: [u + [MARGE - xmin, 0] for u in us]
    glyphe = decale(glyphe)
    sens = aire(max(glyphe, key=lambda u: abs(aire(u)))) > 0
    trous = [u for u in glyphe if (aire(u) > 0) != sens]
    centre = (np.mean([u[:, 0].mean() for u in trous]), np.mean([u[:, 1].mean() for u in trous])) if trous else None
    res = {
        "source": f"al-Qāʿida an-Nūrāniyya, page {page}, case {list(case)} à {DPI} ppp, couleur {couleur}" + (f" et {deux}" if deux else ""),
        "echelle": round(k, 3),
        # la chasse s'arrête où la lettre touche celle d'avant ; une lettre seule garde la même approche des deux côtés
        "chasse": round(MARGE - xmin + (MARGE if alif else 0)),
        "contours": ecrire(glyphe),
        "trou": [round(centre[0]), round(centre[1])] if centre else None,
    }
    if deux:
        # L'alif seul, posé par-dessus dans sa couleur : grossi d'un point du livre pour couvrir le bord du dessin entier
        a = ndimage.binary_dilation(tache(teinte(img, deux)), iterations=1)
        res["alif"] = ecrire(decale(tracer(a, vers)))
    sortie.mkdir(exist_ok=True)
    (sortie / f"{nom}.json").write_text(json.dumps(res, ensure_ascii=False), encoding="utf-8")
    print(nom, "échelle", res["echelle"], "chasse", res["chasse"], "contours", [len(c) for c in res["contours"]],
          "alif", [len(c) for c in res.get("alif", [])])


if __name__ == "__main__":
    for nom, l in LETTRES.items():
        decalquer(sys.argv[1], nom, **l)
