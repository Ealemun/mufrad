# Fabrique les deux copies d'Amiri Quran (licence OFL) qui écrivent les pages du livre (js/lecture/graphies.js) :
# - css/polices/amiri-quran-livre.woff2 (« Mufrad Livre ») : Amiri Quran, mais la kasra de ح خ ع غ se pose sous la lettre,
#   comme dans le livre, au lieu de se loger dans sa boucle, et le madd (ٓ) s'allonge vers la gauche, comme la barre du livre, sans toucher la voyelle de la lettre d'avant ;
# - css/polices/amiri-quran-lettres.woff2 (« Mufrad Lettres ») : la même, dont les signes (voyelles, madd, petits alifs… :
#   la classe « mark » de la table GDEF) n'ont plus de dessin, sauf la hamza qui fait partie de la lettre (أ إ ؤ ئ).
#   Chasses et règles de mise en forme identiques : un mot écrit avec cette copie tombe exactement sur le même mot écrit
#   avec « Mufrad Livre », sans ses signes. Sert à colorier les signes à part (grMot). Les petits wāw et yā' (ۥ ۦ) sont vidés aussi ;
# - css/polices/amiri-quran-petits.woff2 (« Mufrad Petits ») : la même, qui garde le petit alif, le petit wāw et le petit yā',
#   et la shadda, pour les colorier autrement que la lettre et sa voyelle (leçons 7 et 12).
# Usage : python outils/police_lettres.py   (demande fontTools et brotli : pip install fonttools brotli)
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen

polices = Path(__file__).resolve().parent.parent / "css" / "polices"


def renommer(f, nom):
    # Version modifiée : un autre nom, comme le demande la licence
    noms = {1: nom, 3: nom, 4: nom, 6: nom.replace(" ", ""), 16: nom}
    for r in f["name"].names:
        if r.nameID in noms:
            r.string = noms[r.nameID]


def kasra_sous_la_boucle(f):
    # Ancre de la kasra (ligne 21 de la table GPOS, signes sous la lettre) : pour ح خ ع غ seules ou en fin de mot,
    # Amiri Quran la met dans la boucle ; on la descend sous le bas de la lettre, à l'écart que garde ج.
    glyf, cmap, gsub = f["glyf"], f.getBestCmap(), f["GSUB"].table
    lettres = {cmap[u] for u in (0x62D, 0x62E, 0x639, 0x63A)}
    formes = set(lettres)
    for lk in gsub.LookupList.Lookup:
        for st in lk.SubTable:
            st = getattr(st, "ExtSubTable", st)
            if lk.LookupType in (1, 7) and hasattr(st, "mapping"):
                formes |= {b for a, b in st.mapping.items() if a in lettres}
    for s in f["GPOS"].table.LookupList.Lookup[21].SubTable:
        st = getattr(s, "ExtSubTable", s)
        signes = st.MarkCoverage.glyphs
        if "uni0650" not in signes:
            continue
        cl = st.MarkArray.MarkRecord[signes.index("uni0650")].Class
        for i, b in enumerate(st.BaseCoverage.glyphs):
            if b not in formes:
                continue
            g = glyf[b]
            g.recalcBounds(glyf)
            a = st.BaseArray.BaseRecord[i].BaseAnchor[cl]
            if a.YCoordinate > g.yMin:   # ancre dans l'encre de la lettre (formes seule et finale)
                a.YCoordinate = g.yMin - 29


def madd_long(f, facteur=1.4):
    # Le dessin du madd étiré en largeur vers la gauche seulement : comme dans le livre, il part du haut de l'alif et file vers
    # la lettre suivante, sans déborder sur la voyelle de la lettre d'avant. Son approche gauche suit son nouveau bord.
    glyf, hmtx = f["glyf"], f["hmtx"]
    # Bords de chaque glyphe avant : un glyphe composé qui contient le madd (آ) change de bord gauche
    avant = {}
    for n in f.getGlyphOrder():
        glyf[n].recalcBounds(glyf)
        avant[n] = getattr(glyf[n], "xMin", None)
    g = glyf["uni0653"]
    droite = g.xMax
    g.coordinates.scale((facteur, 1))
    g.recalcBounds(glyf)
    g.coordinates.translate((droite - g.xMax, 0))
    g.recalcBounds(glyf)
    # Le navigateur cale le dessin d'après l'approche gauche : elle doit rester égale au bord gauche, sinon tout le آ glisse
    for n in f.getGlyphOrder():
        h = glyf[n]
        h.recalcBounds(glyf)
        x = getattr(h, "xMin", None)
        if x is not None and avant[n] is not None and x != avant[n]:
            largeur, approche = hmtx[n]
            hmtx[n] = (largeur, approche + x - avant[n])


f = TTFont(polices / "amiri-quran.woff2")
kasra_sous_la_boucle(f)
madd_long(f)
renommer(f, "Mufrad Livre")
f.flavor = "woff2"
f.save(polices / "amiri-quran-livre.woff2")

def vider(nom, garder=(), en_plus=()):
    # Copie de « Mufrad Livre » dont les signes (classe 3 de GDEF) n'ont plus de dessin, sauf ceux de « garder »,
    # plus les glyphes de « en_plus ». Chasses et règles inchangées : le mot tombe exactement sur celui de « Mufrad Livre ».
    f = TTFont(polices / "amiri-quran-livre.woff2")
    glyf, hmtx = f["glyf"], f["hmtx"]
    signes = [g for g, c in f["GDEF"].table.GlyphClassDef.classDefs.items() if c == 3 and g not in garder] + list(en_plus)
    # Un glyphe composé (آ : alif + madda) perd une partie de son encre : son bord gauche bouge. Les navigateurs placent le dessin
    # d'après ce bord et l'approche gauche (hmtx) : on décale l'approche d'autant, sinon le reste de la lettre se déplacerait.
    avant = {}
    for n in f.getGlyphOrder():
        g = glyf[n]
        g.recalcBounds(glyf)
        avant[n] = getattr(g, "xMin", None)
    for n in signes:
        glyf[n] = TTGlyphPen(None).glyph()
    for n in f.getGlyphOrder():
        g = glyf[n]
        g.recalcBounds(glyf)
        x = getattr(g, "xMin", None)
        if n not in signes and x is not None and avant[n] is not None and x != avant[n]:
            largeur, approche = hmtx[n]
            hmtx[n] = (largeur, approche + x - avant[n])
    renommer(f, nom)
    return f, len(signes)


# La hamza fait partie de la lettre (أ إ ؤ ئ) : elle garde toujours son dessin
hamzas = {"uni0654", "uni0655", "glyph01157"}
# Petits alif (ٰ), wāw (ۥ) et yā' (ۦ), shadda (ّ) : les leçons 7 et 12 les colorent à part, dans « Mufrad Petits » ;
# « Mufrad Lettres » les vide
petits = {"uni0670", "glyph01153", "uni0651"}
petites_lettres = ["uni06E5", "uni06E6"]

f, n = vider("Mufrad Lettres", hamzas, petites_lettres)
f.save(polices / "amiri-quran-lettres.woff2")
print(n, "signes vidés")
f, n = vider("Mufrad Petits", hamzas | petits)
f.save(polices / "amiri-quran-petits.woff2")
print(n, "signes vidés (petits gardés)")
