# Fabrique les quatre copies de Scheherazade New Bold (SIL, licence OFL : outils/sources/OFL-Scheherazade.txt) qui écrivent
# les pages du livre (js/lecture/graphies.js). Son dessin est bien plus proche de celui du livre qu'Amiri Quran : trait épais,
# voyelles posées près des lettres, kasra sous la shadda, soukoun en tête de خ. Seul le madd (ٓ) est allongé, comme dans le livre.
# - css/polices/mufrad-livre.woff2 (« Mufrad Livre ») : la police, réduite aux lettres arabes, sous un autre nom
#   (la licence réserve le nom « Scheherazade » à la version d'origine) ;
# - css/polices/mufrad-lettres.woff2 (« Mufrad Lettres ») : la même, dont les signes (voyelles, madd, petits alifs… :
#   la classe « mark » de la table GDEF) n'ont plus de dessin, sauf la hamza qui fait partie de la lettre (أ إ ؤ ئ).
#   Chasses et règles de mise en forme identiques : un mot écrit avec cette copie tombe exactement sur le même mot écrit
#   avec « Mufrad Livre », sans ses signes. Sert à colorier les signes à part (grMot). Les petits wāw et yā' (ۥ ۦ) sont vidés aussi ;
# - css/polices/mufrad-petits.woff2 (« Mufrad Petits ») : la même, qui garde le petit alif, le petit wāw et le petit yā',
#   et la shadda, pour les colorier autrement que la lettre et sa voyelle (leçons 7 et 12).
# - css/polices/mufrad-alif.woff2 (« Mufrad Alif ») : rien que l'alif de لا, pour le colorier autrement que le lam.
# « Mufrad Livre » a aussi une forme que Scheherazade n'a pas : le mim de fin posé sur la ligne (réglage ss01), à côté de
# celui dont la barre descend, car le livre et le Coran écrivent les deux.
# Les signes doubles de la police (shadda + fatha, hamza + damma…) sont faits de deux morceaux : vider un signe vide aussi
# ce morceau-là dans les signes doubles, l'autre morceau reste.
# Usage : python outils/police_lettres.py   (demande fontTools et brotli : pip install fonttools brotli)
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools import subset

racine = Path(__file__).resolve().parent.parent
polices = racine / "css" / "polices"
source = racine / "outils" / "sources" / "ScheherazadeNew-Bold.ttf"


def renommer(f, nom):
    # Version modifiée : un autre nom, comme le demande la licence (famille, nom complet, nom PostScript)
    t = f["name"]
    for i in (16, 17):
        t.removeNames(nameID=i)
    for r in t.names:
        if r.nameID in (1, 3, 4):
            r.string = nom
        elif r.nameID == 6:
            r.string = nom.replace(" ", "")
        elif r.nameID == 2:
            r.string = "Regular"


def reduire(chemin):
    # Seulement l'arabe (et l'espace, les liants invisibles, le rond pointillé) : la police d'origine couvre bien d'autres
    # écritures. Toutes les règles de mise en forme sont gardées, et les noms des glyphes pour la suite.
    o = subset.Options()
    o.layout_features = ["*"]
    o.glyph_names = True
    o.name_IDs = ["*"]
    o.name_languages = ["*"]
    o.notdef_outline = True
    o.hinting = False
    f = TTFont(chemin)
    s = subset.Subsetter(o)
    s.populate(unicodes=[0x20, 0xA0, 0x25CC, *range(0x200C, 0x2010), *range(0x600, 0x700), *range(0x750, 0x780),
                         *range(0x8A0, 0x900), *range(0xFB50, 0xFE00), *range(0xFE70, 0xFF00)])
    s.subset(f)
    return f


def bords(f):
    glyf = f["glyf"]
    res = {}
    for n in f.getGlyphOrder():
        g = glyf[n]
        g.recalcBounds(glyf)
        res[n] = getattr(g, "xMin", None)
    return res


def caler(f, avant, sauf=()):
    # Un glyphe composé qui perd un morceau change de bord gauche. Les navigateurs placent le dessin d'après ce bord
    # et l'approche gauche (hmtx) : on décale l'approche d'autant, sinon le reste du glyphe se déplacerait.
    glyf, hmtx = f["glyf"], f["hmtx"]
    for n in f.getGlyphOrder():
        if n in sauf:
            continue
        g = glyf[n]
        g.recalcBounds(glyf)
        x = getattr(g, "xMin", None)
        if x is not None and avant[n] is not None and x != avant[n]:
            largeur, approche = hmtx[n]
            hmtx[n] = (largeur, approche + x - avant[n])


def madd_long(f, facteur=1.5):
    # Le madd (ٓ) du livre est une longue barre au-dessus de l'alif, qui s'étend vers la gauche, vers la lettre suivante.
    # Celui de la police est court : on étire son dessin (« _madda », que reprennent ٓ et آ) vers la gauche, bord droit fixe.
    glyf = f["glyf"]
    avant = bords(f)
    g = glyf["_madda"]
    g.recalcBounds(glyf)
    droite = g.xMax
    g.coordinates.scale((facteur, 1))
    g.coordinates.translate((droite - droite * facteur, 0))
    g.recalcBounds(glyf)
    caler(f, avant)


def ajouter_forme(f, nom, modele, remplace, reglage):
    # Une forme de lettre que la police n'a pas, faite d'un dessin qu'elle a déjà (« modele »), avec sa chasse et ses points
    # d'accroche des voyelles. Elle prend la place de « remplace » quand le mot demande le réglage « reglage » (ss01…) :
    # le livre écrit la même lettre de plusieurs façons, comme dans le Coran, et chaque case choisit la sienne.
    from copy import deepcopy
    from fontTools.ttLib.tables import otTables
    from fontTools.otlLib.builder import buildSingleSubstSubtable, buildLookup
    ordre = f.getGlyphOrder()
    f.setGlyphOrder(ordre + [nom])   # en dernier : les listes triées par numéro de glyphe restent triées
    f["glyf"].glyphs[nom] = deepcopy(f["glyf"][modele])   # une copie du dessin, pas un renvoi
    f["glyf"].glyphOrder = f.getGlyphOrder()
    f["hmtx"][nom] = f["hmtx"][modele]
    f["GDEF"].table.GlyphClassDef.classDefs[nom] = f["GDEF"].table.GlyphClassDef.classDefs.get(modele, 1)
    # Accroche des voyelles : celle du modèle
    for L in f["GPOS"].table.LookupList.Lookup:
        for st in L.SubTable:
            st = st.ExtSubTable if L.LookupType == 9 else st
            if type(st).__name__ == "MarkBasePos" and modele in st.BaseCoverage.glyphs:
                i = st.BaseCoverage.glyphs.index(modele)
                st.BaseCoverage.glyphs.append(nom)
                st.BaseArray.BaseRecord.append(deepcopy(st.BaseArray.BaseRecord[i]))
                st.BaseArray.BaseCount = len(st.BaseArray.BaseRecord)
    # Le réglage : une substitution simple, en dernier, après les formes de début, milieu et fin
    gsub = f["GSUB"].table
    gsub.LookupList.Lookup.append(buildLookup([buildSingleSubstSubtable({remplace: nom})]))
    gsub.LookupList.LookupCount = len(gsub.LookupList.Lookup)
    fr = otTables.FeatureRecord()
    fr.FeatureTag, fr.Feature = reglage, otTables.Feature()
    fr.Feature.FeatureParams, fr.Feature.LookupListIndex = None, [len(gsub.LookupList.Lookup) - 1]
    fr.Feature.LookupCount = 1
    anciens = gsub.FeatureList.FeatureRecord + [fr]
    tries = sorted(range(len(anciens)), key=lambda i: anciens[i].FeatureTag)   # la liste reste dans l'ordre alphabétique
    place = {a: n for n, a in enumerate(tries)}
    gsub.FeatureList.FeatureRecord = [anciens[i] for i in tries]
    gsub.FeatureList.FeatureCount = len(anciens)
    for s in gsub.ScriptList.ScriptRecord:
        for ls in [s.Script.DefaultLangSys] + [r.LangSys for r in s.Script.LangSysRecord]:
            if ls is None:
                continue
            ls.FeatureIndex = sorted([place[i] for i in ls.FeatureIndex] + [place[len(anciens) - 1]])
            ls.FeatureCount = len(ls.FeatureIndex)
            if ls.ReqFeatureIndex != 0xFFFF:   # le réglage obligatoire de la langue suit lui aussi sa nouvelle place
                ls.ReqFeatureIndex = place[ls.ReqFeatureIndex]


def queue_mim(f, nom):
    # Mim de fin posé sur la ligne, dessiné d'après le livre (يم, ثم page 7) : la boucle du mim du milieu de mot, dont le
    # trait de liaison vers la gauche devient une queue fine qui part du bas de la boucle et descend en biais jusqu'à une
    # pointe. Les courbes suivent la queue relevée dans le livre, à l'échelle de l'épaisseur du trait de liaison.
    from fontTools.pens.ttGlyphPen import TTGlyphPen
    from fontTools.cu2qu import curve_to_quadratic
    glyf = f["glyf"]
    c, fins, drap = glyf["uni0645.medi"].getCoordinates(glyf)
    tour = [(tuple(c[i]), drap[i] & 1) for i in range(fins[0] + 1)]
    trou = [(tuple(c[i]), drap[i] & 1) for i in range(fins[0] + 1, fins[1] + 1)]
    bas, haut = tour.index(((660, -27), 1)), tour.index(((376, 437), 1))   # le bas de la boucle, le haut de son flanc gauche
    pointe, creux = (-800, -480), (140, 70)
    courbes = [((660, -27), (500, -27), (-330, -440), pointe),   # dessous de la queue, presque à plat vers la pointe
               (pointe, (-420, -300), (-30, -20), creux),         # dessus, jusqu'au creux sous la boucle
               (creux, (90, 210), (260, 400), (376, 437))]        # flanc gauche de la boucle, arrondi comme dans le livre
    stylo = TTGlyphPen(None)
    def suivre(points):
        attente = []
        for p, sur in points:
            if not sur:
                attente.append(p)
                continue
            stylo.qCurveTo(*attente, p) if attente else stylo.lineTo(p)
            attente = []
        return attente
    stylo.moveTo(tour[0][0])
    suivre(tour[1:bas + 1])
    for cb in courbes:
        stylo.qCurveTo(*curve_to_quadratic(cb, 1.0)[1:])
    reste = suivre(tour[haut + 1:])
    stylo.qCurveTo(*reste, tour[0][0]) if reste else stylo.lineTo(tour[0][0])
    stylo.closePath()
    stylo.moveTo(trou[0][0])
    reste = suivre(trou[1:])
    stylo.qCurveTo(*reste, trou[0][0]) if reste else stylo.lineTo(trou[0][0])
    stylo.closePath()
    g = stylo.glyph()
    # La queue passe loin à gauche : la lettre s'élargit d'autant, tout glisse vers la droite (le raccord avec la lettre
    # d'avant reste au même endroit par rapport à la chasse), avec les accroches des voyelles
    g.recalcBounds(glyf)
    d = 40 - g.xMin
    g.coordinates.translate((d, 0))
    g.recalcBounds(glyf)
    glyf[nom] = g
    f["hmtx"][nom] = (f["hmtx"]["uni0645.medi"][0] + d, g.xMin)
    for L in f["GPOS"].table.LookupList.Lookup:
        for st in L.SubTable:
            st = st.ExtSubTable if L.LookupType == 9 else st
            if type(st).__name__ == "MarkBasePos" and nom in st.BaseCoverage.glyphs:
                for a in st.BaseArray.BaseRecord[st.BaseCoverage.glyphs.index(nom)].BaseAnchor:
                    if a is not None:
                        a.XCoordinate += d


def anti_liant(f, nom, remplace):
    # Le canevas qui mesure les mots (graphies.js) n'applique pas les réglages comme ss01 : la même forme s'obtient aussi
    # quand un anti-liant (U+200C) suit la lettre, par une règle des ligatures obligatoires, toujours appliquées
    from fontTools.ttLib.tables import otTables
    from fontTools.otlLib.builder import buildSingleSubstSubtable, buildLookup, buildCoverage
    gsub = f["GSUB"].table
    simple = len(gsub.LookupList.Lookup)
    gsub.LookupList.Lookup.append(buildLookup([buildSingleSubstSubtable({remplace: nom})]))
    st = otTables.ChainContextSubst()
    st.Format = 3
    st.BacktrackGlyphCount, st.BacktrackCoverage = 0, []
    st.InputGlyphCount, st.InputCoverage = 1, [buildCoverage([remplace], f.getReverseGlyphMap())]
    st.LookAheadGlyphCount, st.LookAheadCoverage = 1, [buildCoverage(["uni200C"], f.getReverseGlyphMap())]
    sl = otTables.SubstLookupRecord()
    sl.SequenceIndex, sl.LookupListIndex = 0, simple
    st.SubstCount, st.SubstLookupRecord = 1, [sl]
    gsub.LookupList.Lookup.append(buildLookup([st]))
    gsub.LookupList.LookupCount = len(gsub.LookupList.Lookup)
    for r in gsub.FeatureList.FeatureRecord:
        if r.FeatureTag == "rlig":
            r.Feature.LookupListIndex.append(simple + 1)
            r.Feature.LookupCount = len(r.Feature.LookupListIndex)


f = reduire(source)
madd_long(f)
# Mim de fin posé sur la ligne, sa queue en biais vers la gauche (يم, ثم, لم, تم dans le livre), avec le réglage ss01
# ou un anti-liant après lui. Sans eux, le mim de fin garde sa barre qui descend (حم, م).
ajouter_forme(f, "uni0645.fina.ligne", "uni0645.medi", "uni0645.fina", "ss01")
queue_mim(f, "uni0645.fina.ligne")
anti_liant(f, "uni0645.fina.ligne", "uni0645.fina")
renommer(f, "Mufrad Livre")
f.flavor = "woff2"
f.save(polices / "mufrad-livre.woff2")


def vider(nom, garder=(), en_plus=()):
    # Copie de « Mufrad Livre » dont les signes (classe 3 de GDEF) n'ont plus de dessin, sauf ceux de « garder »,
    # plus les glyphes de « en_plus ». Chasses et règles inchangées : le mot tombe exactement sur celui de « Mufrad Livre ».
    f = TTFont(polices / "mufrad-livre.woff2")
    glyf = f["glyf"]
    signes = [g for g, c in f["GDEF"].table.GlyphClassDef.classDefs.items() if c == 3 and g in glyf and g not in garder] + list(en_plus)
    avant = bords(f)
    for n in signes:
        glyf[n] = TTGlyphPen(None).glyph()
    caler(f, avant, signes)
    renommer(f, nom)
    return f, len(signes)


ordre = TTFont(polices / "mufrad-livre.woff2").getGlyphOrder()
# La hamza fait partie de la lettre (أ إ ؤ ئ) : elle garde toujours son dessin, même collée à une voyelle (son morceau « _hamza »)
hamzas = {n for n in ordre if n.startswith(("uni0654", "uni0655"))}
# Petits alif (ٰ), wāw (ۥ) et yā' (ۦ), shadda (ّ), seuls ou collés à une voyelle : les leçons 7 et 12 les colorent à part,
# dans « Mufrad Petits » ; « Mufrad Lettres » les vide
petits = {n for n in ordre if n.startswith(("uni0651", "uni0670"))}
petites_lettres = [n for n in ordre if n.startswith(("uni06E5", "uni06E6"))]

f, n = vider("Mufrad Lettres", hamzas, petites_lettres)
f.save(polices / "mufrad-lettres.woff2")
print(n, "signes vidés")
f, n = vider("Mufrad Petits", hamzas | petits)
f.save(polices / "mufrad-petits.woff2")
print(n, "signes vidés (petits gardés)")


def alif_seul():
    # « Mufrad Alif » : rien que l'alif de لا. La police écrit لا d'un seul glyphe (alif et lam assemblés), que le navigateur
    # colore tout entier comme le lam ; le livre, lui, montre le lam et l'alif de deux couleurs. Cette copie n'a plus d'autre
    # dessin que l'alif de ces glyphes, posé à sa place : une couche de plus par-dessus le mot, dans la couleur de l'alif (grMot).
    f = TTFont(polices / "mufrad-livre.woff2")
    glyf = f["glyf"]
    ligatures = [n for n in f.getGlyphOrder() if n.startswith("uni06440627")]
    garder = set()
    for n in ligatures:   # les morceaux de l'alif doivent garder leur dessin, les glyphes qui s'en servent ailleurs non
        g = glyf[n]
        g.components = [c for c in g.components if not c.glyphName.startswith("_lamar")]
        garder |= {c.glyphName for c in g.components}
    avant = bords(f)
    vides = [n for n in f.getGlyphOrder() if n not in garder and n not in ligatures and n != ".notdef"]
    for n in vides:
        glyf[n] = TTGlyphPen(None).glyph()
    caler(f, avant, vides)
    renommer(f, "Mufrad Alif")
    return f, len(ligatures)


f, n = alif_seul()
f.save(polices / "mufrad-alif.woff2")
print(n, "لا gardés pour l'alif")
