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
# « Mufrad Livre » a aussi des formes que Scheherazade n'a pas, décalquées dans le livre (outils/decalque.py) : le mim de fin
# posé sur la ligne (réglage ss01, ou un anti-liant après lui), à côté de celui dont la barre descend, car le livre et le Coran
# écrivent les deux ; et les cinq لا de la page 7, chacun de son dessin, choisi par un sélecteur de variante après l'alif
# (لا suivi de U+FE01 à U+FE05, voir variante_la).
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


def madd_livre(f):
    # Le madd (ٓ) du livre, décalqué (outils/decalques/madd.json) : plus fin et plus court que celui de la police. Il prend la
    # place du dessin de la police (« _madda », que reprennent ٓ et آ), centré au même endroit et posé à la même hauteur.
    import json
    glyf = f["glyf"]
    avant = bords(f)
    vieux = glyf["_madda"]
    vieux.recalcBounds(glyf)
    d = json.loads((racine / "outils" / "decalques" / "madd.json").read_text(encoding="utf-8"))
    g = dessin(d["contours"])
    g.recalcBounds(glyf)
    g.coordinates.translate((round((vieux.xMin + vieux.xMax) / 2), vieux.yMin - g.yMin))
    g.recalcBounds(glyf)
    glyf["_madda"] = g
    caler(f, avant)


def ajouter_forme(f, nom, modele, remplace=None, reglage=None):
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
    if not reglage:   # la forme est choisie autrement (anti_liant)
        return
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


def shadda_sur_madd(f, marge=60):
    # Une lettre étroite suivie de آ (إِنَّآ, ٱلطَّآمَّةُ) : sa shadda, plus large qu'elle, déborde sur le madd de l'alif. Le livre
    # la monte au-dessus du madd. Pour chaque lettre où ça touche, une copie de la shadda (seule ou avec sa voyelle), accrochée
    # plus haut, la remplace quand l'alif à madd suit. La hauteur est celle qui laisse « marge » entre les deux.
    from copy import deepcopy
    from fontTools.ttLib.tables import otTables
    from fontTools.otlLib.builder import buildSingleSubstSubtable, buildLookup
    glyf, hmtx = f["glyf"], f["hmtx"]
    classes = f["GDEF"].table.GlyphClassDef.classDefs
    attaches = []   # (sous-table MarkBasePos, …) : pour trouver où une voyelle s'accroche sur une lettre
    marques = []    # toutes les sous-tables où une voyelle est rangée
    for L in f["GPOS"].table.LookupList.Lookup:
        for st in L.SubTable:
            st = st.ExtSubTable if L.LookupType == 9 else st
            nom = type(st).__name__
            if nom == "MarkBasePos":
                attaches.append(st)
            if nom in ("MarkBasePos", "MarkMarkPos", "MarkLigPos"):
                marques.append(st)

    def accroche(base, marque):
        # Où tombe l'origine de « marque » posée sur « base » (depuis l'origine de la base)
        for st in attaches:
            if base in st.BaseCoverage.glyphs and marque in st.MarkCoverage.glyphs:
                r = st.MarkArray.MarkRecord[st.MarkCoverage.glyphs.index(marque)]
                a = st.BaseArray.BaseRecord[st.BaseCoverage.glyphs.index(base)].BaseAnchor[r.Class]
                if a is not None:
                    return a.XCoordinate - r.MarkAnchor.XCoordinate, a.YCoordinate - r.MarkAnchor.YCoordinate
        return None

    def boite(n):
        g = glyf[n]
        g.recalcBounds(glyf)
        return (g.xMin, g.yMin, g.xMax, g.yMax) if hasattr(g, "xMin") else None

    # Le madd sur l'alif de fin, et آ de fin dessiné d'un bloc : jusqu'où il va à droite, et en haut
    alif = "uni0627.fina"
    madds = []
    for m in ("uni0653", "uni0653.small"):
        o, b = accroche(alif, m), boite(m)
        if o and b:
            madds.append((o[0] + b[2], o[1] + b[1], o[1] + b[3]))
    droite = max([x for x, _, _ in madds] + [boite("uni0622.fina")[2]])   # آ d'un bloc : son madd, même hauteur
    dessous, haut = min(y for _, y, _ in madds), max(y for _, _, y in madds)
    shaddas = [n for n in f.getGlyphOrder() if n.startswith("uni0651") and classes.get(n) == 3 and boite(n)]
    bases = [n for n in f.getGlyphOrder() if n.endswith((".init", ".medi")) and classes.get(n) == 1]
    chasse = hmtx[alif][0]
    montees = {}   # (shadda, montée arrondie) -> lettres
    for s in shaddas:
        xm, ym, _, yM = boite(s)
        for b in bases:
            o = accroche(b, s)
            if not o:
                continue
            gauche, bas = chasse + o[0] + xm, o[1] + ym   # la lettre est à droite de l'alif, à « chasse » de son origine
            if gauche < droite + marge and bas < haut + marge and o[1] + yM > dessous - marge:
                monte = -(-(haut + marge - bas) // 20) * 20
                montees.setdefault((s, monte), []).append(b)
    if not montees:
        return 0
    # Les copies montées : même dessin, accroche plus basse sur la voyelle, donc le dessin plus haut
    copies = {}
    for (s, monte) in sorted(montees):
        nom = f"{s}.haut{monte}"
        if nom in copies.values():
            continue
        f.setGlyphOrder(f.getGlyphOrder() + [nom])   # en dernier : les listes triées par numéro de glyphe restent triées
        glyf.glyphs[nom] = deepcopy(glyf[s])
        glyf.glyphOrder = f.getGlyphOrder()
        hmtx[nom] = hmtx[s]
        classes[nom] = 3
        for st in marques:
            nom_st = type(st).__name__
            listes = [("MarkCoverage", "MarkArray", "MarkRecord", "MarkAnchor")] if nom_st != "MarkMarkPos" else \
                [("Mark1Coverage", "Mark1Array", "MarkRecord", "MarkAnchor")]
            for cov, arr, rec, anc in listes:
                c = getattr(st, cov)
                if s in c.glyphs:
                    r = deepcopy(getattr(getattr(st, arr), rec)[c.glyphs.index(s)])
                    getattr(r, anc).YCoordinate -= monte
                    c.glyphs.append(nom)
                    getattr(getattr(st, arr), rec).append(r)
                    setattr(getattr(st, arr), "MarkCount", len(getattr(getattr(st, arr), rec)))
            if nom_st == "MarkMarkPos" and s in st.Mark2Coverage.glyphs:   # une voyelle posée sur la shadda la suit
                st.Mark2Coverage.glyphs.append(nom)
                r = deepcopy(st.Mark2Array.Mark2Record[st.Mark2Coverage.glyphs.index(s)])
                st.Mark2Array.Mark2Record.append(r)
                st.Mark2Array.Mark2Count = len(st.Mark2Array.Mark2Record)
        copies[(s, monte)] = nom
    # La règle : lettre + shadda, puis l'alif et son madd (ou آ d'un bloc) ; la shadda prend sa copie montée
    gsub = f["GSUB"].table
    remplacer = {}
    for (s, monte), nom in copies.items():
        gsub.LookupList.Lookup.append(buildLookup([buildSingleSubstSubtable({s: nom})]))
        remplacer[(s, monte)] = len(gsub.LookupList.Lookup) - 1

    def couverture(glyphes):
        c = otTables.Coverage()
        ordre = f.getGlyphOrder()
        c.glyphs = sorted(set(glyphes), key=ordre.index)
        return c

    sous_tables = []
    for (s, monte), lettres in montees.items():
        for suite in ([[alif], ["uni0653", "uni0653.small"]], [["uni0622.fina"]]):
            st = otTables.ChainContextSubst()
            st.Format = 3
            st.BacktrackCoverage = [couverture(lettres)]
            st.InputCoverage = [couverture([s])]
            st.LookAheadCoverage = [couverture(g) for g in suite]
            st.BacktrackGlyphCount, st.InputGlyphCount, st.LookAheadGlyphCount = 1, 1, len(suite)
            rec = otTables.SubstLookupRecord()
            rec.SequenceIndex, rec.LookupListIndex = 0, remplacer[(s, monte)]
            st.SubstLookupRecord, st.SubstCount = [rec], 1
            sous_tables.append(st)
    regle = otTables.Lookup()
    regle.LookupType, regle.LookupFlag, regle.SubTable, regle.SubTableCount = 6, 0, sous_tables, len(sous_tables)
    gsub.LookupList.Lookup.append(regle)
    gsub.LookupList.LookupCount = len(gsub.LookupList.Lookup)
    for r in gsub.FeatureList.FeatureRecord:
        if r.FeatureTag == "liga":
            r.Feature.LookupListIndex.append(gsub.LookupList.LookupCount - 1)
            r.Feature.LookupCount = len(r.Feature.LookupListIndex)
    return {k: len(v) for k, v in montees.items()}


def dessin(contours):
    # Un glyphe fait des contours d'un décalque : points [x, y, sur la courbe], courbes du second degré
    stylo = TTGlyphPen(None)
    for c in contours:
        depart = next(i for i, p in enumerate(c) if p[2])
        c = c[depart:] + c[:depart]
        stylo.moveTo(tuple(c[0][:2]))
        attente = []
        for x, y, sur in c[1:]:
            if not sur:
                attente.append((x, y))
                continue
            stylo.qCurveTo(*attente, (x, y)) if attente else stylo.lineTo((x, y))
            attente = []
        stylo.qCurveTo(*attente, tuple(c[0][:2])) if attente else stylo.lineTo(tuple(c[0][:2]))
        stylo.closePath()
    return stylo.glyph()


def decalque(f, nom, fichier, modele):
    # Le dessin d'une lettre décalquée dans le livre (outils/decalque.py, outils/decalques/*.json) remplace celui de « nom ».
    # Chasse : celle du décalque (jusqu'au raccord avec la lettre d'avant pour le mim). Les voyelles s'accrochent comme sur « modele », déplacées avec le
    # trou de la boucle (pour le mim) : au-dessus et au-dessous de la boucle du livre.
    import json
    d = json.loads((racine / "outils" / "decalques" / fichier).read_text(encoding="utf-8"))
    glyf = f["glyf"]
    g = dessin(d["contours"])
    g.recalcBounds(glyf)
    glyf[nom] = g
    f["hmtx"][nom] = (d["chasse"], g.xMin)
    if not d["trou"]:
        # Sans boucle : l'accroche garde sa place dans la largeur de la lettre, et monte (ou descend) d'autant que le dessin du
        # livre dépasse celui du modèle à cet endroit. Sinon le madd des lettres détachées (leçon 3) tombe sur le ص, le mim…
        m = glyf[modele]
        m.recalcBounds(glyf)
        def extreme(gl, x, signe):
            ys = [p[1] for p in gl.getCoordinates(glyf)[0] if abs(p[0] - x) < 200]
            return signe * max(signe * y for y in ys) if ys else (gl.yMax if signe > 0 else gl.yMin)
        for L in f["GPOS"].table.LookupList.Lookup:
            for st in L.SubTable:
                st = st.ExtSubTable if L.LookupType == 9 else st
                if type(st).__name__ == "MarkBasePos" and nom in st.BaseCoverage.glyphs:
                    for a in st.BaseArray.BaseRecord[st.BaseCoverage.glyphs.index(nom)].BaseAnchor:
                        if a is None:
                            continue
                        x = a.XCoordinate
                        if m.xMax > m.xMin:
                            a.XCoordinate = round(g.xMin + (x - m.xMin) * (g.xMax - g.xMin) / (m.xMax - m.xMin))
                        if a.YCoordinate > 0:
                            a.YCoordinate += max(0, extreme(g, a.XCoordinate, 1) - extreme(m, x, 1))
                        else:
                            a.YCoordinate -= max(0, extreme(m, x, -1) - extreme(g, a.XCoordinate, -1))
        if d.get("madd"):
            # Le madd tombe où le livre le pose : le milieu de son bas sur le point relevé au décalque
            md = glyf["uni0653"]
            md.recalcBounds(glyf)
            for L in f["GPOS"].table.LookupList.Lookup:
                for st in L.SubTable:
                    st = st.ExtSubTable if L.LookupType == 9 else st
                    if (type(st).__name__ == "MarkBasePos" and nom in st.BaseCoverage.glyphs
                            and "uni0653" in st.MarkCoverage.glyphs):
                        r = st.MarkArray.MarkRecord[st.MarkCoverage.glyphs.index("uni0653")]
                        a = st.BaseArray.BaseRecord[st.BaseCoverage.glyphs.index(nom)].BaseAnchor[r.Class]
                        a.XCoordinate = round(d["madd"][0] + r.MarkAnchor.XCoordinate - (md.xMin + md.xMax) / 2)
                        a.YCoordinate = round(d["madd"][1] + r.MarkAnchor.YCoordinate - md.yMin)
        return
    co, fins, _ = glyf[modele].getCoordinates(glyf)
    trou = co[fins[0] + 1:fins[1] + 1]
    dx = d["trou"][0] - round(sum(p[0] for p in trou) / len(trou))
    glyf[modele].recalcBounds(glyf)
    dy = g.yMax - glyf[modele].yMax   # le haut de la boucle
    for L in f["GPOS"].table.LookupList.Lookup:
        for st in L.SubTable:
            st = st.ExtSubTable if L.LookupType == 9 else st
            if type(st).__name__ == "MarkBasePos" and nom in st.BaseCoverage.glyphs:
                for a in st.BaseArray.BaseRecord[st.BaseCoverage.glyphs.index(nom)].BaseAnchor:
                    if a is not None:
                        a.XCoordinate += dx
                        if a.YCoordinate > 0:
                            a.YCoordinate += dy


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


def selecteur(n):
    # Le sélecteur de variante n : U+FE00 à U+FE0F pour 0 à 15, puis U+E0100 et suivants (jusqu'à 255)
    return 0xFE00 + n if n < 16 else 0xE0100 + n - 16


def variante_la(f, la, autres=()):
    # Choisir un dessin de لا : « alif + sélecteur de variante n » (U+0627 U+FE00+n) donne un alif à part, uni0627.fina.la{n},
    # par la table des suites à variante (cmap 14, que les navigateurs appliquent avant toute règle : une règle qui regarderait
    # le sélecteur ne le verrait pas, il est sauté comme les autres caractères invisibles). Puis, dans « liga » après la
    # règle qui assemble لا, le lam suivi de cet alif devient le dessin décalqué. « la » : n → (lam, dessin).
    # « autres » : (lettre, n, dessin) pour les autres lettres décalquées, que le sélecteur n donne directement ; le dessin
    # garde la forme (début, fin) du décalque, les règles de forme de la police ne le connaissent pas et le laissent.
    from fontTools.ttLib.tables._c_m_a_p import CmapSubtable
    from fontTools.otlLib.builder import buildLigatureSubstSubtable, buildLookup
    table = CmapSubtable.newSubtable(14)
    table.platformID, table.platEncID, table.language, table.cmap = 0, 5, 0xFF, {}
    table.uvsDict = {}
    regles = {}
    for n, (lam, nom) in la.items():
        alif = f"uni0627.fina.la{n}"
        ajouter_forme(f, alif, "uni0627.fina")
        table.uvsDict[selecteur(n)] = [(0x0627, alif)]
        regles[(lam, alif)] = nom
    for lettre, n, nom in autres:
        table.uvsDict.setdefault(selecteur(n), []).append((lettre, nom))
    f["cmap"].tables.append(table)
    f["cmap"].tables.sort(key=lambda t: (t.platformID, t.platEncID))
    gsub = f["GSUB"].table
    gsub.LookupList.Lookup.append(buildLookup([buildLigatureSubstSubtable(regles)], flags=8))   # 8 : sauter les voyelles
    gsub.LookupList.LookupCount = len(gsub.LookupList.Lookup)
    for r in gsub.FeatureList.FeatureRecord:
        if r.FeatureTag == "liga":
            r.Feature.LookupListIndex.append(gsub.LookupList.LookupCount - 1)
            r.Feature.LookupCount = len(r.Feature.LookupListIndex)


f = reduire(source)
madd_livre(f)
# Mim de fin posé sur la ligne, sa queue en biais vers la gauche (يم, ثم, لم, تم dans le livre), avec le réglage ss01
# ou un anti-liant après lui. Sans eux, le mim de fin garde sa barre qui descend (حم, م).
ajouter_forme(f, "uni0645.fina.ligne", "uni0645.medi", "uni0645.fina", "ss01")
decalque(f, "uni0645.fina.ligne", "mim_ligne.json", "uni0645.medi")
anti_liant(f, "uni0645.fina.ligne", "uni0645.fina")
# Les cinq لا de la page 7 : لا suivi du sélecteur de variante n (U+FE00 + n) prend le dessin de la_n ; le 4e est attaché à la
# lettre d'avant (ـلا)
LA = {n: ("uni0644.medi" if n == 4 else "uni0644.init", f"uni06440627{'.fina' if n == 4 else ''}.la{n}") for n in range(1, 6)}
for n, (lam, nom) in LA.items():
    modele = "uni06440627.fina" if n == 4 else "uni06440627"
    ajouter_forme(f, nom, modele)
    decalque(f, nom, f"la_{n}.json", modele)
# Les lettres que le livre dessine autrement dans une suite (outils/decalque.py, SUITES), choisies par le sélecteur n après
# la lettre : le kaf long et plat de كا et كب (1) et le kaf court et penché (2), le lam réduit à un trait et le ح de لح empilé
# Les autres cases décalquées lettre par lettre (outils/decalque.py, SUITES) : chaque lettre devient la forme n de sa lettre,
# que le sélecteur de variante n choisit dans les pages
import json
AUTRES = []
for chemin in sorted((racine / "outils" / "decalques").glob("p*c*_*.json")):
    d = json.loads(chemin.read_text(encoding="utf-8"))
    if d.get("unicode"):
        modele = f"uni{d['unicode']:04X}" + ("" if d["forme"] == "isol" else f".{d['forme']}")
        AUTRES.append((d["unicode"], d["n"], f"{modele}.v{d['n']}", modele, chemin.name))
for lettre, n, nom, modele, fichier in AUTRES:
    ajouter_forme(f, nom, modele)
    decalque(f, nom, fichier, modele)
variante_la(f, LA, [(lettre, n, nom) for lettre, n, nom, _, _ in AUTRES])
print("shaddas montées au-dessus du madd :", shadda_sur_madd(f))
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
    import json
    for n in ligatures:   # les morceaux de l'alif doivent garder leur dessin, les glyphes qui s'en servent ailleurs non
        g = glyf[n]
        if not g.isComposite():   # un لا décalqué : son alif seul, décalqué à part
            v = next(k for k, (_, nom) in LA.items() if nom == n)
            d = json.loads((racine / "outils" / "decalques" / f"la_{v}.json").read_text(encoding="utf-8"))
            glyf[n] = dessin(d["alif"])
            glyf[n].recalcBounds(glyf)
            f["hmtx"][n] = (f["hmtx"][n][0], glyf[n].xMin)   # même origine que le dessin entier
            continue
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
