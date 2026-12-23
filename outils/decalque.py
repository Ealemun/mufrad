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
# Les suites (SUITES) sont coupées entre leurs lettres, chacune devenant un glyphe à part : chacune garde sa couleur.
# Usage : python outils/decalque.py livre.pdf
#   (demande PyMuPDF, numpy, scipy, fontTools, uharfbuzz, Pillow : pip install pymupdf numpy scipy fonttools uharfbuzz pillow)
import json
import re
import sys
from pathlib import Path

import fitz
import numpy as np
from scipy import ndimage
from fontTools.cu2qu import curve_to_quadratic

racine = Path(__file__).resolve().parent.parent
sortie = racine / "outils" / "decalques"
DPI = 300          # la résolution du scan dans le PDF : au-delà, le livre n'a pas plus de détail
GRILLE = 4         # le scan est agrandi quatre fois (en courbes) avant d'être suivi : les bords passent entre ses points
TRAIT = 275        # épaisseur du trait de liaison dans la police
MARGE = 40         # approche gauche du glyphe
# Le scan a fait trembler les bords, que le dessin du livre a nets : on lisse sur LISSAGE pas du bord (un pas = un quart de
# point du scan), et on ne garde que les points qui s'écartent de plus de ECART pas du bord lissé
LISSAGE = 10
ECART = 0.5

ESPACE = 0         # chasse de l'espace dans la police (lue dans la police source, plus bas)
ALIF = 1418        # hauteur de l'alif seul (uni0627) dans la police
BAS_ALIF = -8      # et son bas

# Le tableau de la page 7, en points à 600 ppp : bords des colonnes (de gauche à droite) et des rangées
COLS = [421, 1051, 1679, 2310, 2938, 3568, 4193]
RANGS = [1064, 1610, 2156, 2699, 3244, 3788, 4333, 4874, 5413, 5952]


def case(x0, y0, x1, y1):
    # Une case du tableau, sans ses traits
    return (x0 + 15, y0 + 15, x1 - 15, y1 - 15)


def case_p7(i):
    # La case i de la page 7, comptée de droite à gauche puis de haut en bas
    r, c = divmod(i, 6)
    return case(COLS[5 - c], RANGS[r], COLS[6 - c], RANGS[r + 1])


# Les cinq لا de la page 7, lam rouge et alif noir, chacun de son dessin (cases 1, 2, 4, 8, 6)
LA = {1: 1, 2: 2, 3: 4, 4: 6, 5: 8}
ALIF_P7 = case_p7(0)

# Les pages décalquées (la leçon 2) : chaque case de plusieurs lettres du tableau y est décalquée, lettre par lettre.
PAGES = (7, 8, 9)
GRAPHIES = racine / "js" / "lecture" / "graphies.js"
COULEURS = {"r": "rouge", "g": "vert", "b": "bleu", "n": "bleu", "k": "noir"}
SIGNES = set(chr(c) for c in list(range(0x064B, 0x0660)) + [0x0670] + list(range(0x06D6, 0x06EE)))
SANS_LIEN = set("اأإآٱدذرزوؤةء")   # lettres qui ne s'attachent jamais à la suivante


def traits(m, axe, mini):
    # Les traits du tableau : les lignes (axe 0) ou colonnes (axe 1) dont la plus longue suite de points sombres dépasse mini
    v = m if axe == 0 else m.T
    long = np.zeros(len(v), int)
    for i, l in enumerate(v):
        d = np.diff(np.concatenate([[0], l.astype(int), [0]]))
        long[i] = (np.nonzero(d == -1)[0] - np.nonzero(d == 1)[0]).max(initial=0)
    lab, n = ndimage.label(long >= mini)
    return [(int(np.nonzero(lab == j)[0].min()), int(np.nonzero(lab == j)[0].max())) for j in range(1, n + 1)]


def cellules(pdf, page):
    # Les cases des tableaux de la page, rangée après rangée, de droite à gauche, en points à 600 ppp (trouvées à 150 ppp :
    # les traits du tableau sont sombres et sans couleur)
    pix = fitz.open(pdf)[page].get_pixmap(dpi=150)
    img = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n)[..., :3].astype(int)
    sombre = (img.max(2) < 150) & (np.ptp(img, 2) < 60)
    H, W = sombre.shape
    hs = traits(ndimage.binary_dilation(sombre, np.ones((3, 1))), 0, W * 0.25)
    rangs = []
    for (a0, a1), (b0, b1) in zip(hs, hs[1:]):
        if b0 - a1 < 40:
            continue
        vs = traits(ndimage.binary_dilation(sombre[a1 + 3:b0 - 2], np.ones((1, 3))), 1, (b0 - a1) * 0.85)
        rangs.append(((a0 + a1) // 2, (b0 + b1) // 2, [(v0 + v1) // 2 for v0, v1 in vs]))
    pleines = [xs for *_, xs in rangs if len(xs) >= 3]
    gauche, droite = int(np.median([xs[0] for xs in pleines])), int(np.median([xs[-1] for xs in pleines]))
    res = []
    for y0, y1, xs in rangs:
        if not xs:
            continue
        if xs[0] > gauche + 30:   # le trait du bord, caché par le cadre décoré
            xs.insert(0, gauche)
        if xs[-1] < droite - 30:
            xs.append(droite)
        if len(xs) == 2:   # un bandeau ou un texte, pas une rangée de cases
            continue
        res += [case(4 * a, 4 * y0, 4 * b, 4 * y1) for a, b in reversed(list(zip(xs, xs[1:])))]
    return res


def cases_js(page):
    # Les cases des tableaux de la page dans js/lecture/graphies.js, dans l'ordre : (début, fin, [mot, couleurs, …]) ;
    # les blocs en lignes de mots ne sont pas des cases du tableau
    js = GRAPHIES.read_text(encoding="utf-8")
    res = []
    for m in re.finditer(r"\{ page: %d, cols: \d+, cases: \[" % page, js):
        i, prof = m.end(), 1
        while prof:
            prof += {"[": 1, "]": -1}.get(js[i], 0)
            i += 1
        for c in re.finditer(r'\[("[^"]*"(?:,\s*"[^"]*")*)\]', js[m.end():i - 1]):
            res.append((m.end() + c.start(), m.end() + c.end(), json.loads(c.group(0))))
    return res


def formes(ls):
    # La forme de chaque lettre d'un mot : attachée à celle d'avant, à celle d'après, aux deux, ou seule
    res = []
    for i, l in enumerate(ls):
        avant = i > 0 and ls[i - 1] not in SANS_LIEN
        apres = i < len(ls) - 1 and l not in SANS_LIEN and ls[i + 1] != "ء"
        res.append({(1, 1): "medi", (0, 1): "init", (1, 0): "fina"}.get((avant, apres), "isol"))
    return res


def a_decalquer(page):
    # Les cases de plusieurs lettres, chaque lettre d'une autre couleur que sa voisine (la coupe se fait au changement de
    # couleur) ; pas les لا, décalqués à part, ni les cases de texte
    res = []
    for numero, (_, _, c) in enumerate(cases_js(page)):
        t = c[0].replace("~", "")
        ls = [x for x in t if x not in SIGNES]
        cs = c[1] if len(c) > 1 else ""
        mots = (c[3] if len(c) > 3 else "").split()
        if (len(ls) < 2 or " " in t or "لا" in t or len(cs) != len(ls) or any(x.startswith("la") or x == "texte" for x in mots)
                or any(x not in COULEURS for x in cs) or any(cs[i] == cs[i + 1] for i in range(len(cs) - 1))):
            continue
        res.append((numero, ls, cs))
    return res


def teinte(img, couleur):
    # Part de la couleur de la lettre dans chaque point, de 0 à 1 (sert à trouver la couleur pure de chaque lettre)
    r, g, b = (img[..., i].astype(float) for i in range(3))
    if couleur == "rouge":
        s = r - (g + b) / 2
    elif couleur == "bleu":
        s = b - r
    elif couleur == "vert":   # le vert du livre est pâle : son écart aux deux autres est plus petit que celui du rouge
        s = (g - (r + b) / 2) * 1.6
    else:   # noir
        s = 255 - np.maximum(np.maximum(r, g), b) - 60
    return np.clip((s - 50) / 80, 0, 1)


def rendre(pdf, page, case):
    # La case à la résolution du scan, agrandie GRILLE fois en courbes (les bords adoucis du scan restent adoucis)
    doc = fitz.open(pdf)
    pix = doc[page].get_pixmap(dpi=DPI, clip=fitz.Rect(*case) * (72 / 600))
    img = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n)[..., :3].astype(float)
    return np.clip(ndimage.zoom(img, (GRILLE, GRILLE, 1), order=3), 0, 255)


def lettres(img, couleurs):
    # Chaque point est un mélange du papier et de la couleur d'une lettre (ou de deux, à leur frontière). Pour chaque couleur :
    # sa part dans le point (0 sur le papier, 1 dans la lettre) et l'écart du point à ce mélange. Le point va à la lettre dont
    # le mélange l'explique le mieux, et il est encré quand sa part passe la moitié : le bord tombe au milieu du dégradé du
    # livre, et la coupe entre deux lettres là où leur couleur change.
    clair = (img.min(2) > 200) & (np.ptp(img, axis=2) < 40)
    papier = np.median(img[clair], axis=0)
    parts, ecarts = [], []
    for c in couleurs:
        t = teinte(img, c)
        pur = np.median(img[t >= (0.95 if (t >= 0.95).sum() > 50 else 0.8)], axis=0) - papier
        d = img - papier
        a = np.clip((d @ pur) / (pur @ pur), 0, 2)
        parts.append(a)
        ecarts.append(np.linalg.norm(d - a[..., None] * pur, axis=2))
    lab = np.argmin(ecarts, axis=0)
    encre = np.take_along_axis(np.stack(parts), lab[None], 0)[0] > 0.5
    if len(couleurs) > 1:   # quelques points isolés d'une autre couleur dans une lettre : rendus à leur voisinage
        lab = ndimage.median_filter(lab, size=9)
    masques = [encre & (lab == i) for i in range(len(couleurs))]
    # sans les poussières : les taches de moins d'un centième de la plus grande (les points des lettres restent)
    etiquettes = [ndimage.label(m) for m in masques]
    plus = max(np.bincount(l.ravel())[1:].max() for l, n in etiquettes if n)
    masques = [np.isin(l, np.nonzero(np.bincount(l.ravel())[1:] >= plus / 100)[0] + 1) for l, n in etiquettes]
    # sans le trait en biais qui ferme les coins du tableau : une petite tache qui touche le bord de la case n'est pas une lettre
    for i, m in enumerate(masques):
        l, n = ndimage.label(m)
        tailles = np.bincount(l.ravel())
        bord = set(l[0]) | set(l[-1]) | set(l[:, 0]) | set(l[:, -1])
        masques[i] = m & ~np.isin(l, [j for j in bord if j and tailles[j] < plus / 8])
    if len(masques) > 1:
        # Le livre laisse un mince filet blanc entre deux couleurs : il est rendu aux deux lettres, chacune jusqu'à son milieu
        R = 6 * GRILLE
        loin = np.stack([ndimage.distance_transform_edt(~m) for m in masques])
        tout = np.logical_or.reduce(masques)
        ferme = ndimage.distance_transform_edt(ndimage.distance_transform_edt(~tout) <= R) > R
        proche = np.argmin(loin, axis=0)
        deux = np.sort(loin, axis=0)[1] <= R   # près d'au moins deux lettres
        filet = ferme & ~tout & deux
        masques = [m | (filet & (proche == i)) for i, m in enumerate(masques)]
    return masques


def echelle(pdf, page, alif, _memoire={}):
    if (page, alif) not in _memoire:
        _memoire[(page, alif)] = _echelle(pdf, page, alif)
    return _memoire[(page, alif)]


def _echelle(pdf, page, alif):
    # L'alif seul prend la hauteur de celui de la police : unités de police par pas de la grille, et la ligne (son bas)
    a = lettres(rendre(pdf, page, alif), ["noir"])[0]
    lab, _ = ndimage.label(a)
    a = lab == np.argmax(np.bincount(lab.ravel())[1:]) + 1
    ys = np.nonzero(a.any(1))[0]
    k = ALIF / (ys[-1] - ys[0] + 1)
    return k, ys[-1] + 1 + BAS_ALIF / k


def bords(m):
    # Bords de la tache, en suivant les côtés des points (la tache à gauche du sens de marche) : un contour par bord fermé
    h, w = m.shape
    p = np.pad(m, 1)
    suivant = {}
    for y, x in zip(*np.nonzero(p[1:, 1:-1] != p[:-1, 1:-1])):   # côtés horizontaux, haut du point (y, x), jusqu'au bas de la case
        dedans = p[y + 1, x + 1]
        a, b = ((x + 1, y), (x, y)) if dedans else ((x, y), (x + 1, y))
        suivant.setdefault(a, []).append(b)
    for y, x in zip(*np.nonzero(p[1:-1, 1:] != p[1:-1, :-1])):   # côtés verticaux, gauche du point (y, x), jusqu'au bord droit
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


def pointes(c, w=12, seuil=70):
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


def tracer(m, vers_police):
    # Les bords de la tache, lissés et simplifiés, en unités de police. Deux points qui ne se touchent que par un coin sont
    # d'abord reliés : le bord passerait deux fois par ce coin
    m = m.copy()
    while True:
        a, b, c, d = m[:-1, :-1], m[:-1, 1:], m[1:, :-1], m[1:, 1:]
        un, deux = a & d & ~b & ~c, b & c & ~a & ~d
        if not (un.any() or deux.any()):
            break
        m[:-1, 1:] |= un
        m[:-1, :-1] |= deux
    res = []
    for c in bords(m):
        if len(c) < 40:
            continue
        coins = pointes(c)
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


def glyphe_json(contours, k, chasse, source, **plus):
    sens = aire(max(contours, key=lambda u: abs(aire(u)))) > 0
    trous = [u for u in contours if (aire(u) > 0) != sens]
    centre = (np.mean([u[:, 0].mean() for u in trous]), np.mean([u[:, 1].mean() for u in trous])) if trous else None
    return {"source": source, "echelle": round(k, 3), "chasse": round(chasse), "contours": ecrire(contours),
            "trou": [round(centre[0]), round(centre[1])] if centre else None, **plus}


def ecrire_json(nom, res):
    sortie.mkdir(exist_ok=True)
    (sortie / f"{nom}.json").write_text(json.dumps(res, ensure_ascii=False), encoding="utf-8")
    print(nom, "échelle", res["echelle"], "chasse", res["chasse"], "contours", [len(c) for c in res["contours"]],
          "alif", [len(c) for c in res.get("alif", [])])


def coupe(gauche, droite):
    # La colonne de la frontière entre deux lettres voisines : le milieu des points de l'une qui touchent l'autre
    # (deux lettres qui ne se touchent pas : le milieu de l'espace entre elles)
    xs = np.nonzero(droite & ndimage.binary_dilation(gauche, iterations=2))[1]
    if len(xs):
        return float(np.median(xs))
    return (np.nonzero(gauche.any(0))[0].max() + np.nonzero(droite.any(0))[0].min()) / 2


def decalquer_la(pdf, n, numero, page=7):
    # Un لا : le lam et l'alif ne font qu'un glyphe ; « alif » garde l'alif seul, que les pages posent par-dessus dans sa
    # couleur (grossi d'un demi-point du scan pour couvrir le bord du dessin entier)
    k, bas = echelle(pdf, page, ALIF_P7)
    lam, alif = lettres(rendre(pdf, page, case_p7(numero)), ["rouge", "noir"])
    tout = lam | alif
    x = np.nonzero(tout.any(0))[0][-1] + 1
    vers = lambda pts: np.column_stack([(pts[:, 0] - x) * k, (bas - pts[:, 1]) * k])
    g = tracer(tout, vers)
    xmin = min(u[:, 0].min() for u in g)
    decale = lambda us: [u + [MARGE - xmin, 0] for u in us]
    res = glyphe_json(decale(g), k, MARGE - xmin + MARGE,
                      f"al-Qāʿida an-Nūrāniyya, page {page}, case {numero}, rouge et noir")
    res["alif"] = ecrire(decale(tracer(ndimage.binary_dilation(alif, iterations=2), vers)))
    ecrire_json(f"la_{n}", res)


def separer(masques, cs):
    # Une couleur revient deux fois dans le mot (تحت, bleu vert bleu) : ses taches vont à l'une ou l'autre lettre, du côté des
    # lettres d'autre couleur qui les séparent (le milieu de celles-ci)
    uniques = list(dict.fromkeys(cs))
    centre = lambda m: np.nonzero(m.any(0))[0].mean()
    res = [None] * len(cs)
    for u, m in zip(uniques, masques):
        ou = [i for i, c in enumerate(cs) if c == u]
        if len(ou) == 1:
            res[ou[0]] = m
            continue
        bornes = [np.mean([centre(masques[uniques.index(cs[j])]) for j in range(a + 1, b)]) for a, b in zip(ou, ou[1:])]
        lab, n = ndimage.label(m)
        xs = ndimage.center_of_mass(m, lab, range(1, n + 1))
        rang = [sum(x < b for b in bornes) for _, x in xs]   # 0 : à droite de toutes les bornes, la première de ces lettres
        for r, i in enumerate(ou):
            res[i] = np.isin(lab, [j + 1 for j in range(n) if rang[j] == r])
    return res


def decalquer_madd(pdf, cellule):
    # Le madd rouge d'une lettre seule de la leçon 3 (صٓ) : plus fin et plus court que celui de la police. Origine au milieu de
    # son bas : la police le pose à la place de son propre madd.
    k, bas = echelle(pdf, 7, ALIF_P7)
    rouge = lettres(rendre(pdf, 9, cellule), ["noir", "rouge"])[1]
    lab, _ = ndimage.label(rouge)
    rouge = lab == np.argmax(np.bincount(lab.ravel())[1:]) + 1
    xs, ys = np.nonzero(rouge.any(0))[0], np.nonzero(rouge.any(1))[0]
    x0, y0 = (xs[0] + xs[-1] + 1) / 2, ys[-1] + 1
    vers = lambda pts: np.column_stack([(pts[:, 0] - x0) * k, (y0 - pts[:, 1]) * k])
    g = tracer(rouge, vers)
    ecrire_json("madd", glyphe_json(g, k, 0, "al-Qāʿida an-Nūrāniyya, page 9, madd rouge de صٓ"))


def par_police(encre, mot, k, bas):
    # Un mot d'une seule couleur (leçon 3) : pas de changement de couleur où couper. La police écrit le même mot, à l'échelle
    # du livre, posé au mieux sur son encre ; chaque point d'encre va à la lettre de la police la plus proche. Rend un masque
    # par lettre du mot, de droite à gauche.
    import uharfbuzz as hb
    from fontTools.ttLib import TTFont
    from fontTools.pens.basePen import BasePen
    from PIL import Image, ImageDraw, ImageChops

    class Plat(BasePen):   # le contour en segments
        def __init__(s, gs):
            super().__init__(gs)
            s.c, s.cur = [], []
        def _moveTo(s, p):
            s.cur = [p]
        def _lineTo(s, p):
            s.cur.append(p)
        def _curveToOne(s, a, b, c):
            p0 = s.cur[-1]
            s.cur += [tuple((1 - t) ** 3 * np.array(p0) + 3 * (1 - t) ** 2 * t * np.array(a) + 3 * (1 - t) * t * t * np.array(b)
                            + t ** 3 * np.array(c)) for t in np.linspace(0.1, 1, 10)]
        def _qCurveToOne(s, a, c):
            p0 = s.cur[-1]
            s.cur += [tuple((1 - t) ** 2 * np.array(p0) + 2 * (1 - t) * t * np.array(a) + t * t * np.array(c))
                      for t in np.linspace(0.1, 1, 10)]
        def _closePath(s):
            s.c.append(s.cur)
            s.cur = []

    chemin = racine / "outils" / "sources" / "ScheherazadeNew-Bold.ttf"
    f = TTFont(chemin)
    gs = f.getGlyphSet()
    font = hb.Font(hb.Face(chemin.read_bytes()))
    buf = hb.Buffer()
    buf.add_str(mot)
    buf.guess_segment_properties()
    hb.shape(font, buf)
    H, W = encre.shape
    glyphes, x = {}, 0
    for i, p in zip(buf.glyph_infos, buf.glyph_positions):
        pen = Plat(gs)
        gs[font.glyph_to_string(i.codepoint)].draw(pen)
        glyphes.setdefault(i.cluster, []).extend(
            [[(x + p.x_offset + a, p.y_offset + b) for a, b in c] for c in pen.c])
        x += p.x_advance
    # les lettres dans l'ordre du mot (la première, à droite, a le plus grand x)
    ordre = sorted(glyphes)
    ordre = [c for c in ordre if glyphes[c]]   # l'espace n'a pas de dessin
    def masque(polys, dx, dy, e=1.0, r=1):
        # « r » : le masque r fois plus petit (pour chercher vite)
        w, h = -(-W // r), -(-H // r)
        m = Image.new("1", (w, h), 0)
        for P in polys:
            t = Image.new("1", (w, h), 0)
            ImageDraw.Draw(t).polygon([((dx + e * a / k) / r, (dy + bas - e * b / k) / r) for a, b in P], fill=1)
            m = ImageChops.logical_xor(m, t)
        return np.array(m)
    e4 = encre[::4, ::4]
    recouvre = lambda m: (m & e4).sum() / max((m | e4).sum(), 1)
    # calage du mot entier : échelle (les lettres de la police sont plus grasses que celles du livre), puis place
    tout = [P for c in ordre for P in glyphes[c]]
    meilleur = (-1,)
    for e in (0.8, 0.85, 0.9, 0.95, 1.0, 1.05):
        droite = max(a for P in tout for a, _ in P) * e / k
        dx0 = np.nonzero(encre.any(0))[0].max() - droite
        for dy in range(-160, 161, 16):
            for dx in range(-160, 161, 16):
                s = recouvre(masque(tout, dx0 + dx, dy, e, 4))
                if s > meilleur[0]:
                    meilleur = (s, dx0 + dx, dy, e)
    _, dx, dy, e = meilleur
    # puis chaque lettre un peu déplacée, pour tomber sur la sienne
    places = []
    for c in ordre:
        mieux = (-1e9, 0, 0)
        for ddy in range(-64, 65, 8):
            for ddx in range(-96, 97, 8):
                m = masque(glyphes[c], dx + ddx, dy + ddy, e, 4)
                s = (m & e4).sum() - 2 * (m & ~e4).sum()
                if s > mieux[0]:
                    mieux = (s, ddx, ddy)
        places.append((dx + mieux[1], dy + mieux[2]))
    distances = np.stack([ndimage.distance_transform_edt(~masque(glyphes[c], x, y, e)) for c, (x, y) in zip(ordre, places)])
    plus_pres = np.argmin(distances, axis=0)
    return [encre & (plus_pres == j) for j in range(len(ordre))]


def decalquer_suite(pdf, page, cellule, numero, lettres_case, noms=None, trait=False, sans=(), masques=None, madds={},
                    espace=()):
    # Toutes les lettres d'une case, coupées à leur changement de couleur. Chaque lettre a son origine à sa frontière gauche
    # (la dernière, à MARGE de son bord) et sa chasse va jusqu'à sa frontière droite (la première, à MARGE de son bord) :
    # posées côte à côte par la police, elles se touchent exactement là où le livre change de couleur.
    # L'échelle et la ligne sont celles de l'alif seul de la page 7 : toutes les cases du livre ont la même taille, et le
    # mot y est posé à la même hauteur.
    # « trait » (le mim) : l'échelle vient de l'épaisseur du trait de liaison de la première lettre (celle qui reste de la police)
    # « sans » : des couleurs de la case qui ne sont pas des lettres (le madd rouge de la leçon 3) ; séparées des lettres,
    # elles ne sont pas décalquées
    # « masques » : les lettres déjà coupées (un mot d'une seule couleur, par_police)
    # « madds » : lettre → le milieu du bas de son madd dans le livre (points de la case), que la police pose là
    # « espace » : les lettres qui suivent une espace ; la police ajoute la sienne, que leur chasse ne compte donc pas
    cs = [c for c, *_ in lettres_case]
    if masques is None:
        masques = separer(lettres(rendre(pdf, page, cellule), list(dict.fromkeys(cs)) + list(sans)), cs)
    coupes = [coupe(masques[i], masques[i + 1]) for i in range(len(masques) - 1)]
    k, bas = echelle(pdf, 7, ALIF_P7)
    if trait:
        col = masques[0][:, int(coupes[0]) + 6 * GRILLE]   # un peu à droite du raccord, sans les points de la lettre
        y = int(np.median(np.nonzero(masques[0] & ndimage.binary_dilation(masques[1]))[0]))
        haut = bas = y
        while col[haut - 1]:
            haut -= 1
        while col[bas + 1]:
            bas += 1
        k, bas = TRAIT / (bas - haut + 1), bas + 1
    # la lettre de droite passe un peu sous celle de gauche, posée après elle : pas de fente entre les deux couleurs
    for i in range(len(masques) - 1):
        masques[i] = masques[i] | (ndimage.binary_dilation(masques[i], iterations=8) & masques[i + 1])
    for i, ((couleur, *quoi), m) in enumerate(zip(lettres_case, masques)):
        nom = noms[i] if noms else f"p{page}c{numero}_{i + 1}"
        if not nom:
            continue
        xs = np.nonzero(m.any(0))[0]
        origine = coupes[i] if i < len(coupes) else xs[0] - MARGE / k
        fin = coupes[i - 1] if i > 0 else None
        vers = lambda pts: np.column_stack([(pts[:, 0] - origine) * k, (bas - pts[:, 1]) * k])
        g = tracer(m, vers)
        chasse = (fin - origine) * k if fin is not None else max(u[:, 0].max() for u in g) + MARGE
        plus = dict(zip(("unicode", "forme", "n"), quoi)) if quoi and quoi[0] else {}
        if i in espace:
            chasse -= ESPACE
        if i in madds:
            plus["madd"] = [round((madds[i][0] - origine) * k), round((bas - madds[i][1]) * k)]
        res = glyphe_json(g, k, chasse, f"al-Qāʿida an-Nūrāniyya, page {page}, case {numero}, {couleur}", **plus)
        if not trait:   # seul le mim garde sa boucle, où s'accrochent les voyelles
            res["trou"] = None
        ecrire_json(nom, res)


def jetons(cl, ns):
    # Les réglages d'une case dans graphies.js : « vI-N » pour chaque lettre décalquée, sans « pile » ni « mligne », que le
    # décalque remplace
    garde = [x for x in (cl or "").split() if x not in ("pile", "mligne") and not re.fullmatch(r"v[0-9]+-[0-9]+", x)]
    return " ".join(garde + [f"v{i + 1}-{n}" for i, n in enumerate(ns)])


if __name__ == "__main__":
    pdf = sys.argv[1]
    from fontTools.ttLib import TTFont
    ESPACE = TTFont(racine / "outils" / "sources" / "ScheherazadeNew-Bold.ttf")["hmtx"]["space"][0]
    for n, numero in LA.items():
        decalquer_la(pdf, n, numero)
    # Mim de fin posé sur la ligne, à la longue queue en biais (يم, case 38) : il s'accroche au ي de la police
    decalquer_suite(pdf, 7, case_p7(38), 38, [("noir",), ("rouge",)], noms=[None, "mim_ligne"], trait=True)
    # Les cases de plusieurs lettres. Chaque lettre décalquée devient le dessin n de sa lettre, que la page choisit par le
    # sélecteur de variante n après la lettre. Le sélecteur ne voit que la lettre, pas sa forme : chaque dessin d'une même
    # lettre a son n, compté sur toutes les pages (l'alif commence à 6 : 1 à 5 sont les لا)
    for vieux in sortie.glob("p*c*_*.json"):
        vieux.unlink()
    compte = {0x0627: 5}
    js = GRAPHIES.read_text(encoding="utf-8")
    remplacer = []
    for page in PAGES:
        cells, cases = cellules(pdf, page), cases_js(page)
        assert len(cells) == len(cases), (page, len(cells), len(cases))
        for numero, ls, cs in a_decalquer(page):
            ns = []
            for l in ls:
                compte[ord(l)] = compte.get(ord(l), 0) + 1
                ns.append(compte[ord(l)])
            decalquer_suite(pdf, page, cells[numero], numero,
                            [(COULEURS[c], ord(l), f, n) for c, l, f, n in zip(cs, ls, formes(ls), ns)])
            debut, fin, c = cases[numero]
            c = (c + ["", "", ""])[:max(len(c), 4)]
            c[3] = jetons(c[3], ns)
            remplacer.append((debut, fin, json.dumps(c, ensure_ascii=False).replace(", ", ",")))
    # Leçon 3 (bas de la page 9) : chaque mot est d'une seule couleur, sans changement de couleur où couper. La police écrit
    # le même mot posé sur celui du livre, et chaque point d'encre va à la lettre la plus proche (par_police) ; le madd rouge
    # est mis à part, il devient celui de la police (decalquer_madd). Le mot remis bout à bout redonne celui du livre.
    # La tatwil (ـ) a son dessin elle aussi.
    cells, cases = cellules(pdf, 9), cases_js(9)
    k, bas = echelle(pdf, 7, ALIF_P7)
    decalquer_madd(pdf, cells[22])
    for numero, (debut, fin, c) in enumerate(cases):
        if numero < 13:
            continue
        madd = "\u0653" in c[0]
        groupes = [x for x in c[0] if x not in SIGNES]           # une lettre, la tatwil ou l'espace : un groupe chacun
        ls = [x for x in groupes if x != " "]
        fs = [f for mot in "".join(ls if " " not in groupes else groupes).split(" ") for f in formes(list(mot))]
        fs = ["isol" if l == "\u0640" else f for l, f in zip(ls, fs)]
        ns = []
        for l in ls:
            compte[ord(l)] = compte.get(ord(l), 0) + 1
            ns.append(compte[ord(l)])
        couches = lettres(rendre(pdf, 9, cells[numero]), ["noir"] + (["rouge"] if madd else []))
        encre = couches[0]
        masques = [encre] if len(ls) == 1 else par_police(encre, "".join(groupes), k, bas)
        # les madds du livre, de droite à gauche, vont aux lettres qui en ont un, dans l'ordre
        avec = [j for j, x in enumerate([x for x in re.findall(r".[\u064B-\u065F\u0670]*", c[0]) if x[0] != " "])
                if "\u0653" in x]
        madds = {}
        if madd:
            lab, nb = ndimage.label(couches[1])
            taches = [np.nonzero(lab == j) for j in range(1, nb + 1)]
            taches = sorted([t for t in taches if len(t[0]) > 400], key=lambda t: -t[1].mean())
            assert len(taches) == len(avec), (numero, len(taches), len(avec))
            madds = {j: ((t[1].min() + t[1].max() + 1) / 2, t[0].max() + 1) for j, t in zip(avec, taches)}
        espace = {sum(1 for x in groupes[:g] if x != " ") for g, x in enumerate(groupes) if x == " "}
        decalquer_suite(pdf, 9, cells[numero], numero, [("noir", ord(l), f, n) for l, f, n in zip(ls, fs, ns)],
                        masques=masques, madds=madds, espace=espace)
        c = (c + ["", "", ""])[:max(len(c), 4)]
        garde = jetons(c[3], []).split()
        i = iter(ns)
        c[3] = " ".join(garde + [f"v{j + 1}-{next(i)}" for j, x in enumerate(groupes) if x != " "])
        remplacer.append((debut, fin, json.dumps(c, ensure_ascii=False).replace(", ", ",")))
    for debut, fin, texte in sorted(remplacer, reverse=True):
        js = js[:debut] + texte + js[fin:]
    GRAPHIES.write_text(js, encoding="utf-8")
    print("dessins par lettre :", {chr(l): n for l, n in compte.items()})
